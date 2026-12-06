import type { PostHog } from 'posthog-js';

const viteEnv =
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};

export const POSTHOG_PROJECT_TOKEN =
  viteEnv.VITE_POSTHOG_KEY ||
  'phc_m5GLytbYznFio3zS44b46bWAtbjEJYDLnnjPYJZRjkC8';

export const POSTHOG_API_HOST =
  viteEnv.VITE_POSTHOG_HOST || 'https://us.i.posthog.com';

export const POSTHOG_PROJECT_ID =
  viteEnv.VITE_POSTHOG_PROJECT_ID || '484121';

export const POSTHOG_ORG_ID =
  viteEnv.VITE_POSTHOG_ORG_ID || '019ef986-cb3c-0000-3670-d18894c49271';

let clientPromise: Promise<PostHog | null> | null = null;

export function initPostHog(): Promise<PostHog | null> {
  if (typeof window === 'undefined' || !POSTHOG_PROJECT_TOKEN) {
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
  if (typeof window === 'undefined') return;
  void initPostHog().then((client) => {
    client?.capture('$pageview', { $current_url: url });
  });
}

export function captureEvent(
  eventName: string,
  properties?: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;
  void initPostHog().then((client) => {
    client?.capture(eventName, properties);
  });
}
