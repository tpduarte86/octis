export const GA_MEASUREMENT_ID = 'G-YP4FJP88RB';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getGtag(): ((...args: unknown[]) => void) | null {
  if (typeof window === 'undefined') return null;
  if (typeof window.gtag === 'function') return window.gtag;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  return window.gtag;
}

export type LeadMethod = 'whatsapp' | 'email' | 'contact_form';

export interface LeadTrackingParams {
  method: LeadMethod;
  pagePath?: string;
  linkUrl?: string;
  mandateType?: string;
}

/**
 * Fires the GA4 `qualify_lead` key event using sendBeacon transport so
 * outbound mobile handoffs (WhatsApp / mailto) are delivered reliably.
 */
export function trackLeadEvent({
  method,
  pagePath,
  linkUrl,
  mandateType,
}: LeadTrackingParams): void {
  const gtag = getGtag();
  if (!gtag) return;

  const resolvedPath =
    pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/');

  gtag('event', 'qualify_lead', {
    send_to: GA_MEASUREMENT_ID,
    transport_type: 'beacon',
    method,
    lead_channel: method,
    page_path: resolvedPath,
    page_title: typeof document !== 'undefined' ? document.title : '',
    ...(linkUrl ? { link_url: linkUrl } : {}),
    ...(mandateType ? { mandate_type: mandateType } : {}),
  });
}

/**
 * Sends a GA4 `page_view` event for client-side SPA navigations after SEOHead
 * has updated `document.title`, using beacon transport for mobile reliability.
 */
export function trackGaPageView(pageLocation: string, pagePath: string): void {
  const gtag = getGtag();
  if (!gtag) return;

  gtag('event', 'page_view', {
    send_to: GA_MEASUREMENT_ID,
    transport_type: 'beacon',
    page_location: pageLocation,
    page_path: pagePath,
    page_title: typeof document !== 'undefined' ? document.title : '',
  });
}
