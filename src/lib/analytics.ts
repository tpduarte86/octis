import { captureEvent, isAnalyticsDisabledHost } from './posthog';

export const GA_MEASUREMENT_ID = 'G-YP4FJP88RB';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getGtag(): ((...args: unknown[]) => void) | null {
  if (isAnalyticsDisabledHost()) return null;
  if (typeof window.gtag === 'function') return window.gtag;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  return window.gtag;
}

export type LeadMethod =
  | 'whatsapp'
  | 'email'
  | 'contact_form'
  | 'building_inquiry'
  | 'office_simulator';

export interface LeadTrackingParams {
  method: LeadMethod;
  pagePath?: string;
  linkUrl?: string;
  mandateType?: string;
  buildingSlug?: string;
  buildingName?: string;
  assetType?: 'office' | 'logistics';
  deliveryChannel?: string;
}

/**
 * Fires the `qualify_lead` conversion event to both GA4 (using sendBeacon
 * transport for mobile handoff reliability) and PostHog.
 */
export function trackLeadEvent({
  method,
  pagePath,
  linkUrl,
  mandateType,
  buildingSlug,
  buildingName,
  assetType,
  deliveryChannel,
}: LeadTrackingParams): void {
  if (isAnalyticsDisabledHost() || deliveryChannel === 'ignored_internal') return;
  const resolvedPath =
    pagePath || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const pageTitle = typeof document !== 'undefined' ? document.title : '';

  const sharedParams: Record<string, string> = {
    method,
    lead_channel: method,
    page_path: resolvedPath,
    page_title: pageTitle,
    ...(linkUrl ? { link_url: linkUrl } : {}),
    ...(mandateType ? { mandate_type: mandateType } : {}),
    ...(buildingSlug ? { building_slug: buildingSlug } : {}),
    ...(buildingName ? { building_name: buildingName } : {}),
    ...(assetType ? { asset_type: assetType } : {}),
    ...(deliveryChannel ? { delivery_channel: deliveryChannel } : {}),
  };

  const gtag = getGtag();
  if (gtag) {
    gtag('event', 'qualify_lead', {
      send_to: GA_MEASUREMENT_ID,
      transport_type: 'beacon',
      ...sharedParams,
    });
  }

  captureEvent('qualify_lead', sharedParams);
}

/**
 * Sends a GA4 `page_view` event for client-side SPA navigations after SEOHead
 * has updated `document.title`, using beacon transport for mobile reliability.
 */
export function trackGaPageView(pageLocation: string, pagePath: string): void {
  if (isAnalyticsDisabledHost()) return;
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
