import { handleOutlookAuthUrl } from '../../../api-core/outlook';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestGet(context: { request: Request; env: CrmApiEnv }) {
  return handleOutlookAuthUrl(context.request, context.env);
}
