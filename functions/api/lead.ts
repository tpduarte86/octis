export interface LeadEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  LEAD_TO_EMAIL?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  LEAD_WEBHOOK_URL?: string;
}

export type LeadSource = 'contact_form' | 'building_inquiry' | 'office_simulator';

export interface LeadSubmissionPayload {
  source?: LeadSource;
  subject: string;
  replyTo?: string;
  botcheck?: string;
  pageUrl?: string;
  pagePath?: string;
  lead: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
  };
  fields: Record<string, string>;
  metadata?: Record<string, unknown>;
}

const DEFAULT_TO_EMAIL = 'contato@octis.com.br';
const DEFAULT_FROM_EMAIL = 'Octis Real Estate <onboarding@resend.dev>';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IGNORED_INTERNAL_EMAILS = new Set(['thiago@octis.com.br']);

const SOURCE_LABELS: Record<LeadSource, { badge: string; footer: string }> = {
  contact_form: {
    badge: 'Octis Real Estate • Contato do Site',
    footer: 'Enviado pelo formulário de contato oficial (octis.com.br/contato).',
  },
  building_inquiry: {
    badge: 'Octis Real Estate • Consulta de Imóvel',
    footer: 'Enviado pela página do empreendimento no site oficial da Octis Real Estate.',
  },
  office_simulator: {
    badge: 'Octis Real Estate • Lead do Simulador',
    footer: 'Enviado pelo Simulador de Custos de Escritório (octis.com.br/simulador-escritorio).',
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildHtmlEmail(payload: LeadSubmissionPayload, source: LeadSource): string {
  const labels = SOURCE_LABELS[source] || SOURCE_LABELS.contact_form;
  const rows = Object.entries(payload.fields || {})
    .filter(([key, val]) => !key.startsWith('_') && String(val ?? '').trim() !== '')
    .map(
      ([key, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0a1d37;width:36%;vertical-align:top;background:#f8fafc;">${escapeHtml(key)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#1f2937;vertical-align:top;white-space:pre-line;">${escapeHtml(String(val))}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:680px;margin:0 auto;color:#111827;">
      <div style="background:#0a1d37;color:#ffffff;padding:22px 24px;">
        <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#c59b27;font-weight:700;margin-bottom:6px;">${escapeHtml(labels.badge)}</div>
        <h2 style="margin:0;font-size:20px;font-weight:600;">${escapeHtml(payload.subject)}</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;font-size:14px;">
        <tbody>${rows}</tbody>
      </table>
      <p style="font-size:12px;color:#6b7280;margin-top:16px;">${escapeHtml(labels.footer)}</p>
    </div>
  `;
}

function buildTextEmail(payload: LeadSubmissionPayload): string {
  const lines = Object.entries(payload.fields || {})
    .filter(([key, val]) => !key.startsWith('_') && String(val ?? '').trim() !== '')
    .map(([key, val]) => `${key}: ${val}`);
  return [payload.subject, '', ...lines].join('\n');
}

export async function handleLeadRequest(
  context: { request: Request; env: LeadEnv },
  defaultSource: LeadSource = 'contact_form'
): Promise<Response> {
  const { request, env } = context;
  const jsonHeaders = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  };

  let payload: LeadSubmissionPayload;
  try {
    payload = (await request.json()) as LeadSubmissionPayload;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'invalid_json' }), {
      status: 400,
      headers: jsonHeaders,
    });
  }

  // Honeypot field: silently accept spam bots without delivering or triggering errors
  if (payload?.botcheck && String(payload.botcheck).trim().length > 0) {
    return new Response(JSON.stringify({ ok: true, skipped: 'honeypot' }), {
      status: 200,
      headers: jsonHeaders,
    });
  }

  const name = payload?.lead?.name?.trim() || '';
  const email = payload?.lead?.email?.trim().toLowerCase() || '';
  const replyTo = payload?.replyTo?.trim().toLowerCase() || '';
  const company = payload?.lead?.company?.trim() || '';
  const phone = payload?.lead?.phone?.trim() || '';
  const source: LeadSource = payload?.source || defaultSource;

  if (IGNORED_INTERNAL_EMAILS.has(email) || IGNORED_INTERNAL_EMAILS.has(replyTo)) {
    return new Response(
      JSON.stringify({ ok: true, skipped: 'internal_email', deliveredVia: [] }),
      {
        status: 200,
        headers: jsonHeaders,
      }
    );
  }

  if (!name || !email || !EMAIL_REGEX.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'missing_required_fields' }), {
      status: 400,
      headers: jsonHeaders,
    });
  }

  // Simulator requires company and phone as well
  if (source === 'office_simulator' && (!company || !phone)) {
    return new Response(JSON.stringify({ ok: false, error: 'missing_required_fields' }), {
      status: 400,
      headers: jsonHeaders,
    });
  }

  const subject =
    payload.subject?.trim() || `[Lead Site Octis] ${company || name} (${source})`;
  const normalizedPayload: LeadSubmissionPayload = {
    ...payload,
    source,
    subject,
    replyTo: payload.replyTo?.trim() || email,
    lead: { name, email, company, phone },
    fields: payload.fields || {},
  };

  const toEmail = env.LEAD_TO_EMAIL || DEFAULT_TO_EMAIL;
  const deliveredVia: string[] = [];

  // 1. Resend (recommended direct server-side email delivery to contato@octis.com.br)
  if (env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL,
          to: [toEmail],
          reply_to: normalizedPayload.replyTo,
          subject: normalizedPayload.subject,
          html: buildHtmlEmail(normalizedPayload, source),
          text: buildTextEmail(normalizedPayload),
        }),
      });
      if (resendRes.ok) {
        deliveredVia.push('resend');
      }
    } catch {
      // Fall through to secondary providers
    }
  }

  // 2. Web3Forms server-side delivery (when WEB3FORMS_ACCESS_KEY is configured in Cloudflare)
  if (deliveredVia.length === 0 && env.WEB3FORMS_ACCESS_KEY) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          subject: normalizedPayload.subject,
          from_name: company ? `${name} (${company})` : name,
          replyto: normalizedPayload.replyTo,
          ...normalizedPayload.fields,
        }),
      });
      if (w3Res.ok) {
        const data = (await w3Res.json().catch(() => null)) as { success?: boolean } | null;
        if (data?.success) {
          deliveredVia.push('web3forms');
        }
      }
    } catch {
      // Fall through to webhook
    }
  }

  // 3. Optional server-side webhook (CRM, Make, Zapier, n8n, Slack, Google Apps Script)
  if (env.LEAD_WEBHOOK_URL && env.LEAD_WEBHOOK_URL.startsWith('https://')) {
    try {
      const whRes = await fetch(env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(normalizedPayload),
      });
      if (whRes.ok) {
        deliveredVia.push('webhook');
      }
    } catch {
      // Ignore webhook errors if email already delivered
    }
  }

  if (deliveredVia.length === 0) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'no_mail_provider_configured',
      }),
      { status: 501, headers: jsonHeaders }
    );
  }

  return new Response(JSON.stringify({ ok: true, deliveredVia }), {
    status: 200,
    headers: jsonHeaders,
  });
}

export async function onRequestPost(context: {
  request: Request;
  env: LeadEnv;
}): Promise<Response> {
  return handleLeadRequest(context, 'contact_form');
}
