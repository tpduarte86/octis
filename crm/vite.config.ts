import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import {
  handleOutlookAuthUrl,
  handleOutlookCallback,
  handleOutlookDraft,
  handleOutlookStatus,
  handleOutlookSync,
} from './api-core/outlook';
import { handleGenerateTeaserRequest, handleTriageEmailRequest } from './api-core/ai';
import type { CrmApiEnv } from './api-core/env';

async function readBody(req: IncomingMessage): Promise<string | undefined> {
  if (req.method === 'GET' || req.method === 'HEAD') return undefined;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf-8');
}

function localApiPlugin(apiEnv: CrmApiEnv): Plugin {
  return {
    name: 'octis-crm-local-api',
    configureServer(server) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (!urlPath.startsWith('/api/')) {
          return next();
        }

        const host = req.headers.host || 'localhost:3001';
        const fullUrl = `http://${host}${req.url}`;
        const body = await readBody(req);

        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
          if (typeof v === 'string') headers.set(k, v);
          else if (Array.isArray(v)) headers.set(k, v.join(', '));
        }

        const webRequest = new Request(fullUrl, {
          method: req.method || 'GET',
          headers,
          body: body && body.length > 0 ? body : undefined,
        });

        let response: Response | null = null;
        try {
          if (urlPath === '/api/outlook/status' && req.method === 'GET') {
            response = await handleOutlookStatus(webRequest, apiEnv);
          } else if (urlPath === '/api/outlook/auth-url' && req.method === 'GET') {
            response = await handleOutlookAuthUrl(webRequest, apiEnv);
          } else if (urlPath === '/api/outlook/callback' && req.method === 'GET') {
            response = await handleOutlookCallback(webRequest, apiEnv);
          } else if (urlPath === '/api/outlook/sync' && req.method === 'POST') {
            response = await handleOutlookSync(webRequest, apiEnv);
          } else if (urlPath === '/api/outlook/draft' && req.method === 'POST') {
            response = await handleOutlookDraft(webRequest, apiEnv);
          } else if (urlPath === '/api/ai/triage-email' && req.method === 'POST') {
            response = await handleTriageEmailRequest(webRequest, apiEnv);
          } else if (urlPath === '/api/ai/generate-teaser' && req.method === 'POST') {
            response = await handleGenerateTeaserRequest(webRequest, apiEnv);
          }
        } catch (err) {
          response = new Response(
            JSON.stringify({ ok: false, error: 'internal_error', detail: String(err) }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
          );
        }

        if (!response) {
          return next();
        }

        res.statusCode = response.status;
        response.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        const responseBuffer = Buffer.from(await response.arrayBuffer());
        res.end(responseBuffer);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiEnv: CrmApiEnv = {
    APP_URL: env.APP_URL,
    SUPABASE_URL: env.SUPABASE_URL,
    VITE_SUPABASE_URL: env.VITE_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: env.SUPABASE_SERVICE_ROLE_KEY,
    VITE_SUPABASE_ANON_KEY: env.VITE_SUPABASE_ANON_KEY,
    MICROSOFT_TENANT_ID: env.MICROSOFT_TENANT_ID,
    MICROSOFT_CLIENT_ID: env.MICROSOFT_CLIENT_ID,
    MICROSOFT_CLIENT_SECRET: env.MICROSOFT_CLIENT_SECRET,
    GEMINI_API_KEY: env.GEMINI_API_KEY,
    GEMINI_MODEL: env.GEMINI_MODEL,
  };

  return {
    plugins: [react(), tailwindcss(), localApiPlugin(apiEnv)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
