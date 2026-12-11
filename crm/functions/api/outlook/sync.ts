import { handleOutlookSync } from '../../../api-core/outlook';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestPost(context: { request: Request; env: CrmApiEnv }) {
  return handleOutlookSync(context.request, context.env);
}
