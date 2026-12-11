import { handleTriageEmailRequest } from '../../../api-core/ai';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestPost(context: { request: Request; env: CrmApiEnv }) {
  return handleTriageEmailRequest(context.request, context.env);
}
