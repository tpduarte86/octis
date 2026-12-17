import { markCurrentVisitorAsIgnored } from './posthog';

export type LeadSource = 'contact_form' | 'building_inquiry' | 'office_simulator';

export interface LeadSubmissionInput {
  source: LeadSource;
  subject: string;
  replyTo?: string;
  botcheck?: string;
  lead: {
    name: string;
    email: string;
    company?: string;
    phone?: string;
  };
  fields: Record<string, string>;
  metadata?: Record<string, unknown>;
}

export interface LeadSubmissionResult {
  ok: boolean;
  skipped?: boolean;
  deliveryChannel?: 'server_api' | 'web3forms' | 'webhook' | 'ignored_internal';
  deliveredVia?: string[];
  error?: string;
}

const IGNORED_INTERNAL_EMAILS = new Set(['thiago@octis.com.br']);

export function isIgnoredInternalEmail(email?: string): boolean {
  if (!email) return false;
  return IGNORED_INTERNAL_EMAILS.has(email.trim().toLowerCase());
}

const SERVER_LEAD_ENDPOINT = '/api/lead';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const DEFAULT_WEB3FORMS_PUBLIC_KEY = 'ba233828-7eb6-4308-89d2-daaa5f56ab08';

function getAttributionFields(): {
  pageUrl: string;
  pagePath: string;
  fields: Record<string, string>;
} {
  if (typeof window === 'undefined') {
    return { pageUrl: '', pagePath: '/', fields: {} };
  }

  const pageUrl = window.location.href;
  const pagePath = window.location.pathname;
  const fields: Record<string, string> = {
    'Página de Origem': pageUrl,
  };

  if (typeof document !== 'undefined' && document.referrer) {
    fields['Referrer'] = document.referrer;
  }

  const params = new URLSearchParams(window.location.search);
  const trackingKeys = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
  ];
  const utmSummary = trackingKeys
    .map((key) => {
      const value = params.get(key)?.trim();
      return value ? `${key}=${value}` : null;
    })
    .filter((item): item is string => Boolean(item));

  if (utmSummary.length > 0) {
    fields['Campanha / UTMs'] = utmSummary.join(' | ');
  }

  return { pageUrl, pagePath, fields };
}

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  timeoutMs = 7000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Delivers a lead via the Cloudflare Pages Function (`/api/lead`) first, with
 * automatic fallback to Web3Forms and optional webhook capture so leads are
 * never silently dropped by `mailto:`.
 */
export async function submitLead(
  input: LeadSubmissionInput
): Promise<LeadSubmissionResult> {
  if (
    isIgnoredInternalEmail(input.lead?.email) ||
    isIgnoredInternalEmail(input.replyTo)
  ) {
    markCurrentVisitorAsIgnored();
    return {
      ok: true,
      skipped: true,
      deliveryChannel: 'ignored_internal',
      deliveredVia: [],
    };
  }

  const attribution = getAttributionFields();
  const mergedFields: Record<string, string> = {
    ...input.fields,
    ...attribution.fields,
  };

  const envVars =
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  const web3FormsKey =
    envVars.VITE_WEB3FORMS_ACCESS_KEY?.trim() || DEFAULT_WEB3FORMS_PUBLIC_KEY;
  const webhookUrl = envVars.VITE_LEAD_WEBHOOK_URL?.trim();

  const serverPayload = {
    source: input.source,
    subject: input.subject,
    replyTo: input.replyTo || input.lead.email,
    botcheck: input.botcheck || '',
    pageUrl: attribution.pageUrl,
    pagePath: attribution.pagePath,
    lead: input.lead,
    fields: mergedFields,
    metadata: input.metadata,
  };

  const fireOptionalWebhook = async (): Promise<boolean> => {
    if (!webhookUrl || !webhookUrl.startsWith('https://')) return false;
    try {
      const res = await fetchWithTimeout(
        webhookUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(serverPayload),
        },
        5000
      );
      return res.ok;
    } catch {
      return false;
    }
  };

  // 1. Primary path: server-side Cloudflare Pages Function (/api/lead)
  try {
    const serverRes = await fetchWithTimeout(
      SERVER_LEAD_ENDPOINT,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(serverPayload),
      },
      6500
    );

    if (serverRes.ok) {
      const data = (await serverRes.json().catch(() => null)) as {
        ok?: boolean;
        deliveredVia?: string[];
      } | null;
      if (data?.ok) {
        void fireOptionalWebhook();
        return {
          ok: true,
          deliveryChannel: 'server_api',
          deliveredVia: data.deliveredVia || ['server_api'],
        };
      }
    }
  } catch {
    // Fall through to Web3Forms fallback
  }

  // 2. Resilient fallback: Web3Forms FormData POST (zero CORS preflight)
  if (web3FormsKey) {
    try {
      const formData = new FormData();
      formData.append('access_key', web3FormsKey);
      formData.append('subject', input.subject);
      formData.append(
        'from_name',
        input.lead.company
          ? `${input.lead.name} (${input.lead.company})`
          : input.lead.name
      );
      formData.append('name', input.lead.name);
      formData.append('email', input.lead.email);
      formData.append('replyto', input.replyTo || input.lead.email);
      if (input.botcheck) {
        formData.append('botcheck', input.botcheck);
      }

      Object.entries(mergedFields).forEach(([key, value]) => {
        if (
          value &&
          key !== 'Nome' &&
          key !== 'E-mail' &&
          key !== 'E-mail Corporativo'
        ) {
          formData.append(key, value);
        }
      });

      const w3Res = await fetchWithTimeout(
        WEB3FORMS_ENDPOINT,
        {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        },
        7000
      );

      if (w3Res.ok) {
        const w3Data = (await w3Res.json().catch(() => null)) as {
          success?: boolean;
        } | null;
        if (w3Data?.success !== false) {
          void fireOptionalWebhook();
          return {
            ok: true,
            deliveryChannel: 'web3forms',
            deliveredVia: ['web3forms'],
          };
        }
      }
    } catch {
      // Fall through to webhook-only attempt
    }
  }

  // 3. Final fallback: direct client webhook if configured
  const webhookOk = await fireOptionalWebhook();
  if (webhookOk) {
    return {
      ok: true,
      deliveryChannel: 'webhook',
      deliveredVia: ['webhook'],
    };
  }

  return {
    ok: false,
    error: 'delivery_failed',
  };
}
