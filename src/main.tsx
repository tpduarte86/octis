import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { preloadRoute } from './App.tsx';
import { initPostHog } from './lib/posthog';
import './index.css';

if (typeof window !== 'undefined') {
  (window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  };
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    origError.apply(console, args);
    const msg = args.map((a) => String(a)).join(' ');
    if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  };
}

void initPostHog();

const rootElement = document.getElementById('root')!;
const prerenderPath = rootElement.getAttribute('data-prerender-path');
const currentPath =
  window.location.pathname === '/'
    ? '/'
    : window.location.pathname.replace(/\/+$/, '');

function mountApp() {
  if (rootElement.hasChildNodes() && prerenderPath === currentPath) {
    hydrateRoot(
      rootElement,
      <StrictMode>
        <App />
      </StrictMode>
    );
  } else {
    if (rootElement.hasChildNodes()) {
      rootElement.innerHTML = '';
    }
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
}

if (currentPath === '/') {
  mountApp();
} else {
  preloadRoute(currentPath).finally(mountApp);
}
