import { handleLeadRequest, type LeadEnv } from './lead';

export async function onRequestPost(context: {
  request: Request;
  env: LeadEnv;
}): Promise<Response> {
  return handleLeadRequest(context, 'office_simulator');
}
