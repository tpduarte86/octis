import { handleOutlookStatus } from '../../../api-core/outlook';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestGet(context: { request: Request; env: CrmApiEnv }) {
  return handleOutlookStatus(context.request, context.env);
}
