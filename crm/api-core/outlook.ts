import {
  getAppUrl,
  getSupabaseUrl,
  jsonResponse,
  resolveUser,
  stripHtmlToText,
  type CrmApiEnv,
} from './env';
import { triageEmailWithAI } from './ai';

interface OutlookConnectionRecord {
  user_id: string;
  microsoft_email: string;
  display_name: string;
  tenant_id: string;
  access_token: string;
  refresh_token: string | null;
  expires_at: string;
  last_sync_at: string | null;
}

// Local-only fallback token store when running dev without Supabase configured
const memoryConnections = new Map<string, OutlookConnectionRecord>();

const GRAPH_SCOPES = 'openid profile email offline_access User.Read Mail.Read Mail.ReadWrite';

function isMicrosoftConfigured(env: CrmApiEnv): boolean {
  return Boolean(env.MICROSOFT_CLIENT_ID && env.MICROSOFT_CLIENT_SECRET);
}

async function getStoredConnection(
  userId: string,
  env: CrmApiEnv
): Promise<OutlookConnectionRecord | null> {
  const supabaseUrl = getSupabaseUrl(env);
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return memoryConnections.get(userId) || null;
  }

  const res = await fetch(
    `${supabaseUrl}/rest/v1/outlook_connections?user_id=eq.${encodeURIComponent(userId)}&select=*`,
    {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
    }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as OutlookConnectionRecord[];
  return rows[0] || null;
}

async function saveConnection(
  record: OutlookConnectionRecord,
  env: CrmApiEnv
): Promise<void> {
  const supabaseUrl = getSupabaseUrl(env);
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    memoryConnections.set(record.user_id, record);
    return;
  }

  await fetch(`${supabaseUrl}/rest/v1/outlook_connections?on_conflict=user_id`, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify(record),
  });
}

async function refreshAccessTokenIfNeeded(
  conn: OutlookConnectionRecord,
  env: CrmApiEnv
): Promise<OutlookConnectionRecord | null> {
  const expiresAtMs = new Date(conn.expires_at).getTime();
  // Still valid for > 2 minutes
  if (expiresAtMs - Date.now() > 120_000) {
    return conn;
  }
  if (!conn.refresh_token || !env.MICROSOFT_CLIENT_ID || !env.MICROSOFT_CLIENT_SECRET) {
    return null;
  }

  const tenant = env.MICROSOFT_TENANT_ID || 'common';
  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: env.MICROSOFT_CLIENT_ID,
        client_secret: env.MICROSOFT_CLIENT_SECRET,
        grant_type: 'refresh_token',
        refresh_token: conn.refresh_token,
        scope: GRAPH_SCOPES,
      }).toString(),
    }
  );

  if (!tokenRes.ok) return null;
  const tokenData = (await tokenRes.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in: number;
  };

  const updated: OutlookConnectionRecord = {
    ...conn,
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token || conn.refresh_token,
    expires_at: new Date(Date.now() + (tokenData.expires_in || 3600) * 1000).toISOString(),
  };
  await saveConnection(updated, env);
  return updated;
}

export async function handleOutlookStatus(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  const user = await resolveUser(request, env);
  const conn = user ? await getStoredConnection(user.id, env) : null;

  return jsonResponse({
    ok: true,
    microsoftConfigured: isMicrosoftConfigured(env),
    geminiConfigured: Boolean(env.GEMINI_API_KEY),
    supabaseConfigured: Boolean(getSupabaseUrl(env) && env.VITE_SUPABASE_ANON_KEY),
    redirectUri: `${getAppUrl(request, env)}/api/outlook/callback`,
    connected: Boolean(conn),
    connection: conn
      ? {
          email: conn.microsoft_email,
          displayName: conn.display_name,
          lastSyncAt: conn.last_sync_at,
        }
      : null,
  });
}

export async function handleOutlookAuthUrl(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  if (!isMicrosoftConfigured(env)) {
    return jsonResponse(
      {
        ok: false,
        error: 'microsoft_not_configured',
        message:
          'Configure MICROSOFT_CLIENT_ID e MICROSOFT_CLIENT_SECRET nas variáveis de ambiente para conectar o Outlook.',
      },
      501
    );
  }

  const user = await resolveUser(request, env);
  if (!user) {
    return jsonResponse({ ok: false, error: 'unauthorized' }, 401);
  }

  const tenant = env.MICROSOFT_TENANT_ID || 'common';
  const redirectUri = `${getAppUrl(request, env)}/api/outlook/callback`;
  const statePayload = btoa(
    JSON.stringify({
      uid: user.id,
      ts: Date.now(),
    })
  );

  const params = new URLSearchParams({
    client_id: env.MICROSOFT_CLIENT_ID!,
    response_type: 'code',
    redirect_uri: redirectUri,
    response_mode: 'query',
    scope: GRAPH_SCOPES,
    state: statePayload,
    prompt: 'select_account',
  });

  const authUrl = `https://login.microsoftonline.com/${encodeURIComponent(
    tenant
  )}/oauth2/v2.0/authorize?${params.toString()}`;

  return jsonResponse({ ok: true, authUrl, redirectUri });
}

export async function handleOutlookCallback(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  const url = new URL(request.url);
  const appUrl = getAppUrl(request, env);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const error = url.searchParams.get('error');

  if (error || !code || !state) {
    return Response.redirect(
      `${appUrl}/?outlook=error&reason=${encodeURIComponent(error || 'missing_code')}`,
      302
    );
  }

  let userId = 'local-demo-user';
  try {
    const decoded = JSON.parse(atob(state)) as { uid?: string };
    if (decoded.uid) userId = decoded.uid;
  } catch {
    return Response.redirect(`${appUrl}/?outlook=error&reason=invalid_state`, 302);
  }

  const tenant = env.MICROSOFT_TENANT_ID || 'common';
  const redirectUri = `${appUrl}/api/outlook/callback`;

  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: env.MICROSOFT_CLIENT_ID || '',
        client_secret: env.MICROSOFT_CLIENT_SECRET || '',
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        scope: GRAPH_SCOPES,
      }).toString(),
    }
  );

  if (!tokenRes.ok) {
    return Response.redirect(`${appUrl}/?outlook=error&reason=token_exchange_failed`, 302);
  }

  const tokenData = (await tokenRes.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in: number;
  };

  // Fetch user's profile from Microsoft Graph
  const meRes = await fetch('https://graph.microsoft.com/v1.0/me?$select=displayName,mail,userPrincipalName', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const me = meRes.ok
    ? ((await meRes.json()) as { displayName?: string; mail?: string; userPrincipalName?: string })
    : {};

  await saveConnection(
    {
      user_id: userId,
      microsoft_email: me.mail || me.userPrincipalName || 'outlook@octis.com.br',
      display_name: me.displayName || 'Octis Microsoft 365',
      tenant_id: tenant,
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token || null,
      expires_at: new Date(Date.now() + (tokenData.expires_in || 3600) * 1000).toISOString(),
      last_sync_at: null,
    },
    env
  );

  return Response.redirect(`${appUrl}/?outlook=connected`, 302);
}

interface GraphMessage {
  id: string;
  conversationId?: string;
  subject?: string;
  receivedDateTime?: string;
  bodyPreview?: string;
  hasAttachments?: boolean;
  isRead?: boolean;
  from?: {
    emailAddress?: {
      name?: string;
      address?: string;
    };
  };
  body?: {
    contentType?: string;
    content?: string;
  };
}

export async function handleOutlookSync(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  const user = await resolveUser(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'unauthorized' }, 401);

  const rawConn = await getStoredConnection(user.id, env);
  if (!rawConn) {
    return jsonResponse(
      {
        ok: false,
        error: 'outlook_not_connected',
        message: 'Conecte sua conta Microsoft 365 primeiro em Integrações.',
      },
      400
    );
  }

  const conn = await refreshAccessTokenIfNeeded(rawConn, env);
  if (!conn) {
    return jsonResponse(
      { ok: false, error: 'token_expired', message: 'Sessão do Outlook expirou. Reconecte sua conta.' },
      401
    );
  }

  let limit = 12;
  let knownIds = new Set<string>();
  try {
    const body = (await request.json()) as { limit?: number; knownMicrosoftIds?: string[] };
    if (body?.limit && body.limit > 0 && body.limit <= 30) limit = body.limit;
    if (Array.isArray(body?.knownMicrosoftIds)) {
      knownIds = new Set(body.knownMicrosoftIds);
    }
  } catch {
    // default params
  }

  const graphUrl =
    `https://graph.microsoft.com/v1.0/me/mailFolders/inbox/messages` +
    `?$top=${limit}&$orderby=receivedDateTime desc` +
    `&$select=id,conversationId,subject,receivedDateTime,bodyPreview,body,from,hasAttachments,isRead`;

  const msgRes = await fetch(graphUrl, {
    headers: {
      Authorization: `Bearer ${conn.access_token}`,
      Prefer: 'outlook.body-content-type="text"',
    },
  });

  if (!msgRes.ok) {
    return jsonResponse(
      { ok: false, error: 'graph_fetch_failed', status: msgRes.status },
      502
    );
  }

  const payload = (await msgRes.json()) as { value?: GraphMessage[] };
  const messages = payload.value || [];
  const newMessages = messages.filter((m) => !knownIds.has(m.id));

  const triaged = [];
  for (const msg of newMessages) {
    const fromName = msg.from?.emailAddress?.name || '';
    const fromEmail = msg.from?.emailAddress?.address || 'desconhecido@externo.com';
    const subject = msg.subject || '(Sem assunto)';
    const rawBody = msg.body?.content || msg.bodyPreview || '';
    const bodyText =
      msg.body?.contentType === 'html' ? stripHtmlToText(rawBody) : rawBody.trim();

    const ai = await triageEmailWithAI(
      { subject, fromName, fromEmail, bodyText },
      env
    );

    triaged.push({
      microsoftMessageId: msg.id,
      conversationId: msg.conversationId || '',
      subject,
      fromName,
      fromEmail,
      receivedAt: msg.receivedDateTime || new Date().toISOString(),
      bodyPreview: msg.bodyPreview || bodyText.slice(0, 180),
      bodyText,
      hasAttachments: Boolean(msg.hasAttachments),
      isRead: Boolean(msg.isRead),
      aiClassification: ai.classification,
      aiUrgency: ai.urgency,
      aiSummary: ai.summary,
      aiExtractedData: ai.extractedData,
      aiSuggestedAction: ai.suggestedAction,
      aiDraftReply: ai.draftReply,
    });
  }

  await saveConnection({ ...conn, last_sync_at: new Date().toISOString() }, env);

  return jsonResponse({
    ok: true,
    totalFetched: messages.length,
    newCount: triaged.length,
    emails: triaged,
    syncedAt: new Date().toISOString(),
  });
}

export async function handleOutlookDraft(
  request: Request,
  env: CrmApiEnv
): Promise<Response> {
  const user = await resolveUser(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'unauthorized' }, 401);

  const rawConn = await getStoredConnection(user.id, env);
  if (!rawConn) {
    return jsonResponse(
      {
        ok: false,
        error: 'outlook_not_connected',
        message: 'Conecte sua conta Microsoft 365 para salvar rascunhos direto no Outlook.',
      },
      400
    );
  }

  const conn = await refreshAccessTokenIfNeeded(rawConn, env);
  if (!conn) {
    return jsonResponse({ ok: false, error: 'token_expired' }, 401);
  }

  let body: {
    microsoftMessageId?: string;
    toEmail?: string;
    subject?: string;
    bodyText?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  if (!body.bodyText) {
    return jsonResponse({ ok: false, error: 'missing_body' }, 400);
  }

  const htmlContent = body.bodyText
    .split('\n')
    .map((line) => (line.trim() ? `<p style="margin:0 0 10px 0;">${line.replace(/</g, '&lt;')}</p>` : '<br/>'))
    .join('');

  // Reply draft to an existing Outlook email
  if (body.microsoftMessageId && !body.microsoftMessageId.startsWith('demo-')) {
    const createReplyRes = await fetch(
      `https://graph.microsoft.com/v1.0/me/messages/${encodeURIComponent(
        body.microsoftMessageId
      )}/createReply`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${conn.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      }
    );

    if (!createReplyRes.ok) {
      return jsonResponse({ ok: false, error: 'graph_create_reply_failed' }, 502);
    }

    const draft = (await createReplyRes.json()) as { id: string; webLink?: string };
    await fetch(`https://graph.microsoft.com/v1.0/me/messages/${encodeURIComponent(draft.id)}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${conn.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        body: {
          contentType: 'HTML',
          content: htmlContent,
        },
      }),
    });

    return jsonResponse({ ok: true, draftId: draft.id, webLink: draft.webLink });
  }

  // Fresh draft (e.g., sending Blind Teaser to a matched investor)
  const createDraftRes = await fetch('https://graph.microsoft.com/v1.0/me/messages', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${conn.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      subject: body.subject || 'Oportunidade Imobiliária — Octis Real Estate',
      body: {
        contentType: 'HTML',
        content: htmlContent,
      },
      toRecipients: body.toEmail
        ? [{ emailAddress: { address: body.toEmail } }]
        : [],
    }),
  });

  if (!createDraftRes.ok) {
    return jsonResponse({ ok: false, error: 'graph_create_draft_failed' }, 502);
  }

  const created = (await createDraftRes.json()) as { id: string; webLink?: string };
  return jsonResponse({ ok: true, draftId: created.id, webLink: created.webLink });
}
