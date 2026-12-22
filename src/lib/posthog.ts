import type { PostHog } from 'posthog-js';

const viteEnv =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const POSTHOG_PROJECT_TOKEN =
  viteEnv.VITE_POSTHOG_KEY ||
  'phc_m5GLytbYznFio3zS44b46bWAtbjEJYDLnnjPYJZRjkC8';

export const POSTHOG_API_HOST =
  viteEnv.VITE_POSTHOG_HOST || '/octis-data';

export const POSTHOG_UI_HOST = 'https://us.posthog.com';

export const POSTHOG_PROJECT_ID =
  viteEnv.VITE_POSTHOG_PROJECT_ID || '484121';

export const POSTHOG_ORG_ID =
  viteEnv.VITE_POSTHOG_ORG_ID || '019ef986-cb3c-0000-3670-d18894c49271';

export const IGNORED_POSTHOG_IDS = [
  '01a28525-f340-7cb6-8d75-8ed39d116ed2',
  '019ef9a5-f17b-7786-aa97-d3b6581551d6',
  '01a257f6-7e86-7908-ba73-7e340fbf7e90',
] as const;

const IGNORED_POSTHOG_ID_SET = new Set<string>(IGNORED_POSTHOG_IDS);
const ANALYTICS_IGNORE_STORAGE_KEY = 'octis_ignore_analytics';
const GA_DISABLE_FLAG = 'ga-disable-G-YP4FJP88RB';

declare global {
  interface Window {
    __OCTIS_ANALYTICS_BLOCKED__?: boolean;
    [key: string]: unknown;
  }
}

function isIgnoredId(value: unknown): boolean {
  return typeof value === 'string' && IGNORED_POSTHOG_ID_SET.has(value.trim());
}

function hasIgnoredIdInBrowserStorage(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    if (window.localStorage?.getItem(ANALYTICS_IGNORE_STORAGE_KEY) === '1') {
      return true;
    }

    if (typeof document !== 'undefined' && document.cookie) {
      let decodedCookies = document.cookie;
      try {
        decodedCookies = decodeURIComponent(document.cookie);
      } catch {
        // Keep raw cookie string if malformed URI sequence exists
      }
      for (const id of IGNORED_POSTHOG_IDS) {
        if (decodedCookies.includes(id)) {
          return true;
        }
      }
    }

    if (window.localStorage) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i) || '';
        if (key.startsWith('ph_') && key.includes('_posthog')) {
          const val = window.localStorage.getItem(key) || '';
          for (const id of IGNORED_POSTHOG_IDS) {
            if (val.includes(id)) {
              return true;
            }
          }
        }
      }
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }

  return false;
}

let clientPromise: Promise<PostHog | null> | null = null;
let loadedClient: { opt_out_capturing: () => void } | null = null;

export function markCurrentVisitorAsIgnored(): void {
  if (typeof window === 'undefined') return;
  window.__OCTIS_ANALYTICS_BLOCKED__ = true;
  window[GA_DISABLE_FLAG] = true;
  try {
    window.localStorage?.setItem(ANALYTICS_IGNORE_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors
  }
  if (loadedClient) {
    try {
      loadedClient.opt_out_capturing();
    } catch {
      // Ignore opt-out errors
    }
  }
}

export function isIgnoredAnalyticsVisitor(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__OCTIS_ANALYTICS_BLOCKED__ || window[GA_DISABLE_FLAG] === true) {
    return true;
  }
  if (hasIgnoredIdInBrowserStorage()) {
    markCurrentVisitorAsIgnored();
    return true;
  }
  return false;
}

export function isAnalyticsDisabledHost(): boolean {
  if (typeof window === 'undefined') return true;
  const host = (window.location.hostname || '').toLowerCase();
  return (
    host === 'run.app' ||
    host.endsWith('.run.app') ||
    host === 'localhost' ||
    host === '127.0.0.1'
  );
}

export function isAnalyticsDisabled(): boolean {
  return isAnalyticsDisabledHost() || isIgnoredAnalyticsVisitor();
}

export function initPostHog(): Promise<PostHog | null> {
  if (isAnalyticsDisabled() || !POSTHOG_PROJECT_TOKEN) {
    return Promise.resolve(null);
  }

  if (!clientPromise) {
    clientPromise = import('posthog-js')
      .then(({ default: posthog }) => {
        if (isAnalyticsDisabled()) {
          return null;
        }

        const resolvedApiHost =
          POSTHOG_API_HOST.startsWith('http://') ||
          POSTHOG_API_HOST.startsWith('https://')
            ? POSTHOG_API_HOST
            : `${window.location.origin}${
                POSTHOG_API_HOST.startsWith('/') ? '' : '/'
              }${POSTHOG_API_HOST}`;

        posthog.init(POSTHOG_PROJECT_TOKEN, {
          api_host: resolvedApiHost,
          ui_host: POSTHOG_UI_HOST,
          person_profiles: 'always',
          capture_pageview: false,
          capture_pageleave: true,
          autocapture: true,
          before_send: (event) => {
            if (!event) return null;
            const props = event.properties as Record<string, unknown> | undefined;
            if (
              isIgnoredAnalyticsVisitor() ||
              isIgnoredId(props?.distinct_id) ||
              isIgnoredId(props?.$device_id) ||
              isIgnoredId(props?.$user_id)
            ) {
              markCurrentVisitorAsIgnored();
              return null;
            }
            return event;
          },
          loaded: (ph) => {
            loadedClient = ph;
            const distinctId = ph.get_distinct_id?.();
            const deviceId = ph.get_property?.('$device_id');
            const userId = ph.get_property?.('$user_id');
            if (
              isIgnoredAnalyticsVisitor() ||
              isIgnoredId(distinctId) ||
              isIgnoredId(deviceId) ||
              isIgnoredId(userId)
            ) {
              ph.opt_out_capturing();
              markCurrentVisitorAsIgnored();
            }
          },
        });

        loadedClient = posthog;
        return posthog;
      })
      .catch(() => null);
  }

  return clientPromise;
}

export function capturePageView(url: string): void {
  if (isAnalyticsDisabled()) return;
  void initPostHog().then((client) => {
    if (!client || isAnalyticsDisabled()) return;
    client.capture('$pageview', { $current_url: url });
  });
}

export function captureEvent(
  eventName: string,
  properties?: Record<string, unknown>
): void {
  if (isAnalyticsDisabled()) return;
  void initPostHog().then((client) => {
    if (!client || isAnalyticsDisabled()) return;
    client.capture(eventName, properties);
  });
}
