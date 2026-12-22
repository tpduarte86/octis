const POSTHOG_API_UPSTREAM = 'https://us.i.posthog.com';
const POSTHOG_ASSETS_UPSTREAM = 'https://us-assets.i.posthog.com';
const PROXY_PREFIX = '/octis-data';

const ALLOWED_METHODS = new Set(['GET', 'POST', 'HEAD', 'OPTIONS']);

function getUpstreamUrl(requestUrl: string): string | null {
  const parsed = new URL(requestUrl);
  let forwardedPath = parsed.pathname;

  if (forwardedPath === PROXY_PREFIX || forwardedPath === `${PROXY_PREFIX}/`) {
    forwardedPath = '/';
  } else if (forwardedPath.startsWith(`${PROXY_PREFIX}/`)) {
    forwardedPath = forwardedPath.slice(PROXY_PREFIX.length);
  } else {
    return null;
  }

  // Prevent path traversal or malformed upstream paths
  if (
    forwardedPath.includes('..') ||
    forwardedPath.includes('\\') ||
    forwardedPath.includes('//')
  ) {
    return null;
  }

  const isStaticAsset = forwardedPath.startsWith('/static/');
  const upstreamOrigin = isStaticAsset
    ? POSTHOG_ASSETS_UPSTREAM
    : POSTHOG_API_UPSTREAM;

  return `${upstreamOrigin}${forwardedPath}${parsed.search}`;
}

export async function onRequest(context: {
  request: Request;
}): Promise<Response> {
  const { request } = context;
  const method = request.method.toUpperCase();

  if (!ALLOWED_METHODS.has(method)) {
    return new Response('Method Not Allowed', { status: 405 });
  }

  if (method === 'OPTIONS') {
    const origin = request.headers.get('origin') || '*';
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept, User-Agent',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  const upstreamUrl = getUpstreamUrl(request.url);
  if (!upstreamUrl) {
    return new Response('Bad Request', { status: 400 });
  }

  const upstreamHeaders = new Headers();
  const forwardableRequestHeaders = [
    'accept',
    'accept-encoding',
    'accept-language',
    'content-type',
    'content-encoding',
    'user-agent',
    'referer',
    'origin',
  ];

  for (const headerName of forwardableRequestHeaders) {
    const value = request.headers.get(headerName);
    if (value) {
      upstreamHeaders.set(headerName, value);
    }
  }

  // Pass real visitor IP so PostHog GeoIP (city/state/country) stays accurate
  const clientIp =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for');
  if (clientIp) {
    upstreamHeaders.set('x-forwarded-for', clientIp);
  }

  const init: RequestInit = {
    method,
    headers: upstreamHeaders,
    redirect: 'manual',
  };

  if (method === 'POST') {
    init.body = request.body;
  }

  try {
    const upstreamResponse = await fetch(upstreamUrl, init);
    const responseHeaders = new Headers(upstreamResponse.headers);

    // Strip upstream cookies and hop-by-hop headers
    responseHeaders.delete('set-cookie');
    responseHeaders.delete('content-security-policy');
    responseHeaders.delete('x-frame-options');

    const isStatic = new URL(request.url).pathname.startsWith(
      `${PROXY_PREFIX}/static/`
    );
    if (!isStatic) {
      responseHeaders.set('Cache-Control', 'no-store');
    }

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch {
    return new Response('Bad Gateway', { status: 502 });
  }
}
