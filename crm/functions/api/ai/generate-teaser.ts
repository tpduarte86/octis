import { handleGenerateTeaserRequest } from '../../../api-core/ai';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestPost(context: { request: Request; env: CrmApiEnv }) {
  return handleGenerateTeaserRequest(context.request, context.env);
}
