import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { capturePageView } from '../lib/posthog';

export function PostHogPageView() {
  const location = useLocation();
  const lastTrackedUrl = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUrl = window.location.href;
    if (lastTrackedUrl.current === currentUrl) return;
    lastTrackedUrl.current = currentUrl;
    capturePageView(currentUrl);
  }, [location.pathname, location.search, location.hash]);

  return null;
}
