import { handleOutlookDraft } from '../../../api-core/outlook';
import type { CrmApiEnv } from '../../../api-core/env';

export async function onRequestPost(context: { request: Request; env: CrmApiEnv }) {
  return handleOutlookDraft(context.request, context.env);
}
