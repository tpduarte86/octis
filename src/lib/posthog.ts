import type { PostHog } from 'posthog-js';

const viteEnv =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const POSTHOG_PROJECT_TOKEN =
  viteEnv.VITE_POSTHOG_KEY ||
  'phc_m5GLytbYznFio3zS44b46bWAtbjEJYDLnnjPYJZRjkC8';

export const POSTHOG_API_HOST =
  viteEnv.VITE_POSTHOG_HOST || 'https://us.i.posthog.com';

export const POSTHOG_PROJECT_ID =
  viteEnv.VITE_POSTHOG_PROJECT_ID || '484121';

export const POSTHOG_ORG_ID =
  viteEnv.VITE_POSTHOG_ORG_ID || '019ef986-cb3c-0000-3670-d18894c49271';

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

let clientPromise: Promise<PostHog | null> | null = null;

export function initPostHog(): Promise<PostHog | null> {
  if (isAnalyticsDisabledHost() || !POSTHOG_PROJECT_TOKEN) {
    return Promise.resolve(null);
  }

  if (!clientPromise) {
    clientPromise = import('posthog-js')
      .then(({ default: posthog }) => {
        posthog.init(POSTHOG_PROJECT_TOKEN, {
          api_host: POSTHOG_API_HOST,
          person_profiles: 'identified_only',
          capture_pageview: false,
          capture_pageleave: true,
          autocapture: true,
        });
        return posthog;
      })
      .catch(() => null);
  }

  return clientPromise;
}

export function capturePageView(url: string): void {
  if (isAnalyticsDisabledHost()) return;
  void initPostHog().then((client) => {
    client?.capture('$pageview', { $current_url: url });
  });
}

export function captureEvent(
  eventName: string,
  properties?: Record<string, unknown>
): void {
  if (isAnalyticsDisabledHost()) return;
  void initPostHog().then((client) => {
    client?.capture(eventName, properties);
  });
}
