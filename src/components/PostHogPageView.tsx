import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { capturePageView } from '../lib/posthog';
import { trackGaPageView, trackLeadEvent } from '../lib/analytics';

export function PostHogPageView() {
  const location = useLocation();
  const lastTrackedUrl = useRef<string | null>(null);
  const isFirstGaLoad = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUrl = window.location.href;
    if (lastTrackedUrl.current === currentUrl) return;
    lastTrackedUrl.current = currentUrl;
    capturePageView(currentUrl);

    // GTM-MFLVBM43 already dispatches the initial page_view on document load.
    // On subsequent SPA navigations, wait briefly so lazy chunks + SEOHead update document.title.
    if (isFirstGaLoad.current) {
      isFirstGaLoad.current = false;
      return;
    }

    const pagePath = `${location.pathname}${location.search}`;
    const timer = window.setTimeout(() => {
      trackGaPageView(window.location.href, pagePath);
    }, 200);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, location.hash]);

  // Global delegated click tracking for WhatsApp and mailto links across all pages
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/') || href.includes('api.whatsapp.com/')) {
        trackLeadEvent({
          method: 'whatsapp',
          linkUrl: anchor.href,
        });
      } else if (href.toLowerCase().startsWith('mailto:')) {
        trackLeadEvent({
          method: 'email',
          linkUrl: href.split('?')[0],
        });
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => document.removeEventListener('click', handleDocumentClick, { capture: true });
  }, []);

  return null;
}
