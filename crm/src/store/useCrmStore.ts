import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  SEED_DEALS,
  SEED_EMAILS,
  SEED_INVESTORS,
  SEED_MATCHES,
  SEED_TASKS,
} from '../data/seedData';
import {
  ASSET_CLASS_LABELS,
  formatCurrencyBRL,
  getTodayIsoDate,
  OPERATION_TYPE_LABELS,
} from '../lib/constants';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  Deal,
  DealInvestorMatch,
  DealStage,
  EmailItem,
  EmailTriageStatus,
  IntegrationStatus,
  Investor,
  RoadshowStatus,
  TaskItem,
} from '../types/crm';

const STORAGE_KEY = 'octis_crm_state_v1';

interface LocalState {
  deals: Deal[];
  investors: Investor[];
  matches: DealInvestorMatch[];
  emails: EmailItem[];
  tasks: TaskItem[];
}

function loadLocalState(): LocalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalState>;
      if (Array.isArray(parsed.deals) && Array.isArray(parsed.investors)) {
        return {
          deals: parsed.deals,
          investors: parsed.investors,
          matches: Array.isArray(parsed.matches) ? parsed.matches : SEED_MATCHES,
          emails: Array.isArray(parsed.emails) ? parsed.emails : SEED_EMAILS,
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : SEED_TASKS,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    deals: SEED_DEALS,
    investors: SEED_INVESTORS,
    matches: SEED_MATCHES,
    emails: SEED_EMAILS,
    tasks: SEED_TASKS,
  };
}

function saveLocalState(state: LocalState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Mappers between camelCase TS objects and snake_case Supabase tables
function dealFromDb(row: Record<string, unknown>): Deal {
  return {
    id: String(row.id),
    title: String(row.title || ''),
    contactName: String(row.contact_name || ''),
    contactEmail: String(row.contact_email || ''),
    contactPhone: String(row.contact_phone || ''),
    company: String(row.company || ''),
    originType: (row.origin_type as Deal['originType']) || 'proprietario',
    operationType: (row.operation_type as Deal['operationType']) || 'cri_obras',
    assetClass: (row.asset_class as Deal['assetClass']) || 'residencial',
    stage: (row.stage as Deal['stage']) || 'novo_lead',
    ticketValue: Number(row.ticket_value || 0),
    vgvOrAssetValue: row.vgv_or_asset_value != null ? Number(row.vgv_or_asset_value) : undefined,
    ltvPct: row.ltv_pct != null ? Number(row.ltv_pct) : undefined,
    city: String(row.city || ''),
    state: String(row.state || 'SP'),
    region: (row.region as Deal['region']) || 'SP Capital',
    guaranteeType: String(row.guarantee_type || ''),
    targetRate: String(row.target_rate || ''),
    priority: (row.priority as Deal['priority']) || 'media',
    nextAction: String(row.next_action || ''),
    nextActionDate: row.next_action_date ? String(row.next_action_date) : undefined,
    lastContactAt: String(row.last_contact_at || new Date().toISOString()),
    awaitingReply: Boolean(row.awaiting_reply),
    summary: String(row.summary || ''),
    teaserMarkdown: String(row.teaser_markdown || ''),
    sourceEmailId: row.source_email_id ? String(row.source_email_id) : undefined,
    notes: String(row.notes || ''),
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: String(row.updated_at || new Date().toISOString()),
  };
}

function dealToDb(deal: Deal, userId: string) {
  return {
    id: deal.id,
    user_id: userId,
    title: deal.title,
    contact_name: deal.contactName,
    contact_email: deal.contactEmail,
    contact_phone: deal.contactPhone,
    company: deal.company,
    origin_type: deal.originType,
    operation_type: deal.operationType,
    asset_class: deal.assetClass,
    stage: deal.stage,
    ticket_value: deal.ticketValue,
    vgv_or_asset_value: deal.vgvOrAssetValue ?? null,
    ltv_pct: deal.ltvPct ?? null,
    city: deal.city,
    state: deal.state,
    region: deal.region,
    guarantee_type: deal.guaranteeType,
    target_rate: deal.targetRate,
    priority: deal.priority,
    next_action: deal.nextAction,
    next_action_date: deal.nextActionDate || null,
    last_contact_at: deal.lastContactAt,
    awaiting_reply: deal.awaitingReply,
    summary: deal.summary,
    teaser_markdown: deal.teaserMarkdown,
    source_email_id: deal.sourceEmailId || null,
    notes: deal.notes,
  };
}

function investorFromDb(row: Record<string, unknown>): Investor {
  return {
    id: String(row.id),
    name: String(row.name || ''),
    investorType: (row.investor_type as Investor['investorType']) || 'fii',
    contactName: String(row.contact_name || ''),
    contactRole: String(row.contact_role || ''),
    contactEmail: String(row.contact_email || ''),
    contactPhone: String(row.contact_phone || ''),
    minTicket: Number(row.min_ticket || 0),
    maxTicket: Number(row.max_ticket || 0),
    operationTypes: Array.isArray(row.operation_types)
      ? (row.operation_types as Investor['operationTypes'])
      : [],
    assetClasses: Array.isArray(row.asset_classes)
      ? (row.asset_classes as Investor['assetClasses'])
      : [],
    targetRegions: Array.isArray(row.target_regions)
      ? (row.target_regions as Investor['targetRegions'])
      : ['Brasil'],
    maxLtvPct: row.max_ltv_pct != null ? Number(row.max_ltv_pct) : undefined,
    minRateDesc: String(row.min_rate_desc || ''),
    guaranteeRequirements: String(row.guarantee_requirements || ''),
    thesisNotes: String(row.thesis_notes || ''),
    status: (row.status as Investor['status']) || 'ativo',
    lastInteractionAt: row.last_interaction_at ? String(row.last_interaction_at) : undefined,
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: String(row.updated_at || new Date().toISOString()),
  };
}

function investorToDb(inv: Investor, userId: string) {
  return {
    id: inv.id,
    user_id: userId,
    name: inv.name,
    investor_type: inv.investorType,
    contact_name: inv.contactName,
    contact_role: inv.contactRole,
    contact_email: inv.contactEmail,
    contact_phone: inv.contactPhone,
    min_ticket: inv.minTicket,
    max_ticket: inv.maxTicket,
    operation_types: inv.operationTypes,
    asset_classes: inv.assetClasses,
    target_regions: inv.targetRegions,
    max_ltv_pct: inv.maxLtvPct ?? null,
    min_rate_desc: inv.minRateDesc,
    guarantee_requirements: inv.guaranteeRequirements,
    thesis_notes: inv.thesisNotes,
    status: inv.status,
    last_interaction_at: inv.lastInteractionAt || null,
  };
}

function emailFromDb(row: Record<string, unknown>): EmailItem {
  const extracted = (row.ai_extracted_data as EmailItem['aiExtractedData']) || { missingInfo: [] };
  return {
    id: String(row.id),
    microsoftMessageId: row.microsoft_message_id ? String(row.microsoft_message_id) : undefined,
    conversationId: row.conversation_id ? String(row.conversation_id) : undefined,
    subject: String(row.subject || ''),
    fromName: String(row.from_name || ''),
    fromEmail: String(row.from_email || ''),
    receivedAt: String(row.received_at || new Date().toISOString()),
    bodyPreview: String(row.body_preview || ''),
    bodyText: String(row.body_text || ''),
    hasAttachments: Boolean(row.has_attachments),
    isRead: Boolean(row.is_read),
    aiClassification: (row.ai_classification as EmailItem['aiClassification']) || 'proprietario_credito',
    aiUrgency: (row.ai_urgency as EmailItem['aiUrgency']) || 'media',
    aiSummary: String(row.ai_summary || ''),
    aiExtractedData: {
      ...extracted,
      missingInfo: Array.isArray(extracted.missingInfo) ? extracted.missingInfo : [],
    },
    aiSuggestedAction: String(row.ai_suggested_action || ''),
    aiDraftReply: String(row.ai_draft_reply || ''),
    triageStatus: (row.triage_status as EmailTriageStatus) || 'pendente',
    linkedDealId: row.linked_deal_id ? String(row.linked_deal_id) : undefined,
    linkedInvestorId: row.linked_investor_id ? String(row.linked_investor_id) : undefined,
    outlookDraftId: row.outlook_draft_id ? String(row.outlook_draft_id) : undefined,
  };
}

function emailToDb(email: EmailItem, userId: string) {
  return {
    id: email.id,
    user_id: userId,
    microsoft_message_id: email.microsoftMessageId || null,
    conversation_id: email.conversationId || null,
    subject: email.subject,
    from_name: email.fromName,
    from_email: email.fromEmail,
    received_at: email.receivedAt,
    body_preview: email.bodyPreview,
    body_text: email.bodyText,
    has_attachments: email.hasAttachments,
    is_read: email.isRead,
    ai_classification: email.aiClassification,
    ai_urgency: email.aiUrgency,
    ai_summary: email.aiSummary,
    ai_extracted_data: email.aiExtractedData,
    ai_suggested_action: email.aiSuggestedAction,
    ai_draft_reply: email.aiDraftReply,
    triage_status: email.triageStatus,
    linked_deal_id: email.linkedDealId || null,
    linked_investor_id: email.linkedInvestorId || null,
    outlook_draft_id: email.outlookDraftId || null,
  };
}

function taskFromDb(row: Record<string, unknown>): TaskItem {
  return {
    id: String(row.id),
    title: String(row.title || ''),
    description: String(row.description || ''),
    dueDate: String(row.due_date || getTodayIsoDate()),
    priority: (row.priority as TaskItem['priority']) || 'media',
    status: (row.status as TaskItem['status']) || 'pendente',
    taskType: (row.task_type as TaskItem['taskType']) || 'follow_up',
    dealId: row.deal_id ? String(row.deal_id) : undefined,
    investorId: row.investor_id ? String(row.investor_id) : undefined,
    emailId: row.email_id ? String(row.email_id) : undefined,
    completedAt: row.completed_at ? String(row.completed_at) : undefined,
    createdAt: String(row.created_at || new Date().toISOString()),
  };
}

function taskToDb(task: TaskItem, userId: string) {
  return {
    id: task.id,
    user_id: userId,
    title: task.title,
    description: task.description,
    due_date: task.dueDate,
    priority: task.priority,
    status: task.status,
    task_type: task.taskType,
    deal_id: task.dealId || null,
    investor_id: task.investorId || null,
    email_id: task.emailId || null,
    completed_at: task.completedAt || null,
  };
}

export function useCrmStore() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [loadingData, setLoadingData] = useState(false);

  const [state, setState] = useState<LocalState>(() =>
    isSupabaseConfigured
      ? { deals: [], investors: [], matches: [], emails: [], tasks: [] }
      : loadLocalState()
  );

  const [integrationStatus, setIntegrationStatus] = useState<IntegrationStatus>({
    microsoftConfigured: false,
    geminiConfigured: false,
    supabaseConfigured: isSupabaseConfigured,
    redirectUri: `${window.location.origin}/api/outlook/callback`,
    connected: false,
    connection: null,
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(
    null
  );

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  }, []);

  // Persist to localStorage when in local mode
  useEffect(() => {
    if (!isSupabaseConfigured) {
      saveLocalState(state);
    }
  }, [state]);

  // Listen to Supabase auth session
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const authHeaders = useCallback((): Record<string, string> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (session?.access_token) {
      headers.Authorization = `Bearer ${session.access_token}`;
    }
    return headers;
  }, [session?.access_token]);

  // Fetch integration status from backend
  const refreshIntegrationStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/outlook/status', {
        headers: session?.access_token
          ? { Authorization: `Bearer ${session.access_token}` }
          : undefined,
      });
      if (res.ok) {
        const data = (await res.json()) as IntegrationStatus & { ok?: boolean };
        setIntegrationStatus({
          microsoftConfigured: Boolean(data.microsoftConfigured),
          geminiConfigured: Boolean(data.geminiConfigured),
          supabaseConfigured: Boolean(data.supabaseConfigured || isSupabaseConfigured),
          redirectUri: data.redirectUri || `${window.location.origin}/api/outlook/callback`,
          connected: Boolean(data.connected),
          connection: data.connection || null,
        });
      }
    } catch {
      // ignore if offline
    }
  }, [session?.access_token]);

  useEffect(() => {
    if (authReady) {
      refreshIntegrationStatus();
    }
  }, [authReady, refreshIntegrationStatus]);

  // Load Supabase data when logged in
  const loadSupabaseData = useCallback(async () => {
    if (!supabase || !session?.user) return;
    setLoadingData(true);
    try {
      const [dealsRes, invRes, matchesRes, emailsRes, tasksRes] = await Promise.all([
        supabase.from('deals').select('*').order('updated_at', { ascending: false }),
        supabase.from('investors').select('*').order('name', { ascending: true }),
        supabase.from('deal_investor_matches').select('*'),
        supabase.from('emails').select('*').order('received_at', { ascending: false }).limit(80),
        supabase.from('tasks').select('*').order('due_date', { ascending: true }),
      ]);

      setState({
        deals: (dealsRes.data || []).map((r) => dealFromDb(r as Record<string, unknown>)),
        investors: (invRes.data || []).map((r) => investorFromDb(r as Record<string, unknown>)),
        matches: (matchesRes.data || []).map((r) => ({
          id: String(r.id),
          dealId: String(r.deal_id),
          investorId: String(r.investor_id),
          status: (r.status as RoadshowStatus) || 'sugerido',
          feedback: String(r.feedback || ''),
          sentAt: r.sent_at ? String(r.sent_at) : undefined,
          updatedAt: String(r.updated_at || new Date().toISOString()),
        })),
        emails: (emailsRes.data || []).map((r) => emailFromDb(r as Record<string, unknown>)),
        tasks: (tasksRes.data || []).map((r) => taskFromDb(r as Record<string, unknown>)),
      });
    } catch {
      showToast('Erro ao carregar dados do Supabase.', 'error');
    } finally {
      setLoadingData(false);
    }
  }, [session?.user, showToast]);

  useEffect(() => {
    if (isSupabaseConfigured && session?.user) {
      loadSupabaseData();
    }
  }, [session?.user, loadSupabaseData]);

  // Handle ?outlook=connected callback toast
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const outlookParam = params.get('outlook');
    if (outlookParam === 'connected') {
      showToast('Conta Microsoft 365 / Outlook conectada com sucesso!', 'success');
      refreshIntegrationStatus();
      window.history.replaceState({}, '', window.location.pathname);
    } else if (outlookParam === 'error') {
      const reason = params.get('reason') || 'erro_oauth';
      showToast(`Não foi possível conectar o Outlook (${reason}).`, 'error');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [refreshIntegrationStatus, showToast]);

  // --- CRUD: Deals ---
  const createDeal = useCallback(
    async (partial: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Promise<Deal> => {
      const now = new Date().toISOString();
      const deal: Deal = {
        ...partial,
        id: generateId('deal'),
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({ ...prev, deals: [deal, ...prev.deals] }));

      if (supabase && session?.user) {
        await supabase.from('deals').insert(dealToDb(deal, session.user.id));
      }
      showToast(`Operação "${deal.title}" adicionada ao pipeline.`);
      return deal;
    },
    [session?.user, showToast]
  );

  const updateDeal = useCallback(
    async (id: string, patch: Partial<Deal>) => {
      const now = new Date().toISOString();
      let updatedDeal: Deal | null = null;
      setState((prev) => ({
        ...prev,
        deals: prev.deals.map((d) => {
          if (d.id !== id) return d;
          updatedDeal = { ...d, ...patch, updatedAt: now };
          return updatedDeal;
        }),
      }));

      if (supabase && session?.user && updatedDeal) {
        await supabase
          .from('deals')
          .update(dealToDb(updatedDeal, session.user.id))
          .eq('id', id);
      }
    },
    [session?.user]
  );

  const moveDealStage = useCallback(
    async (id: string, stage: DealStage) => {
      await updateDeal(id, { stage, lastContactAt: new Date().toISOString() });
      showToast('Estágio da operação atualizado.', 'info');
    },
    [updateDeal, showToast]
  );

  const deleteDeal = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        deals: prev.deals.filter((d) => d.id !== id),
        matches: prev.matches.filter((m) => m.dealId !== id),
      }));
      if (supabase && session?.user) {
        await supabase.from('deals').delete().eq('id', id);
      }
      showToast('Operação removida.', 'info');
    },
    [session?.user, showToast]
  );

  // --- CRUD: Investors ---
  const createInvestor = useCallback(
    async (partial: Omit<Investor, 'id' | 'createdAt' | 'updatedAt'>): Promise<Investor> => {
      const now = new Date().toISOString();
      const investor: Investor = {
        ...partial,
        id: generateId('inv'),
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({ ...prev, investors: [investor, ...prev.investors] }));

      if (supabase && session?.user) {
        await supabase.from('investors').insert(investorToDb(investor, session.user.id));
      }
      showToast(`Investidor "${investor.name}" cadastrado.`);
      return investor;
    },
    [session?.user, showToast]
  );

  const updateInvestor = useCallback(
    async (id: string, patch: Partial<Investor>) => {
      const now = new Date().toISOString();
      let updated: Investor | null = null;
      setState((prev) => ({
        ...prev,
        investors: prev.investors.map((inv) => {
          if (inv.id !== id) return inv;
          updated = { ...inv, ...patch, updatedAt: now };
          return updated;
        }),
      }));
      if (supabase && session?.user && updated) {
        await supabase
          .from('investors')
          .update(investorToDb(updated, session.user.id))
          .eq('id', id);
      }
      showToast('Tese do investidor atualizada.');
    },
    [session?.user, showToast]
  );

  const deleteInvestor = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        investors: prev.investors.filter((i) => i.id !== id),
        matches: prev.matches.filter((m) => m.investorId !== id),
      }));
      if (supabase && session?.user) {
        await supabase.from('investors').delete().eq('id', id);
      }
      showToast('Investidor removido.', 'info');
    },
    [session?.user, showToast]
  );

  // --- Roadshow Match Status ---
  const upsertDealMatch = useCallback(
    async (dealId: string, investorId: string, status: RoadshowStatus, feedback?: string) => {
      const now = new Date().toISOString();
      let matchId = generateId('match');
      let finalFeedback = feedback ?? '';
      let finalSentAt: string | undefined =
        status === 'teaser_enviado' ? now : undefined;

      setState((prev) => {
        const existing = prev.matches.find(
          (m) => m.dealId === dealId && m.investorId === investorId
        );
        if (existing) {
          matchId = existing.id;
          finalFeedback = feedback !== undefined ? feedback : existing.feedback;
          finalSentAt = existing.sentAt || (status !== 'sugerido' ? now : undefined);
          return {
            ...prev,
            matches: prev.matches.map((m) =>
              m.id === existing.id
                ? { ...m, status, feedback: finalFeedback, sentAt: finalSentAt, updatedAt: now }
                : m
            ),
          };
        }
        return {
          ...prev,
          matches: [
            ...prev.matches,
            {
              id: matchId,
              dealId,
              investorId,
              status,
              feedback: finalFeedback,
              sentAt: finalSentAt,
              updatedAt: now,
            },
          ],
        };
      });

      if (supabase && session?.user) {
        await supabase.from('deal_investor_matches').upsert(
          {
            id: matchId,
            user_id: session.user.id,
            deal_id: dealId,
            investor_id: investorId,
            status,
            feedback: finalFeedback,
            sent_at: finalSentAt || null,
          },
          { onConflict: 'deal_id,investor_id' }
        );
      }
    },
    [session?.user]
  );

  // --- CRUD: Tasks ---
  const createTask = useCallback(
    async (partial: Omit<TaskItem, 'id' | 'createdAt' | 'status'>) => {
      const task: TaskItem = {
        ...partial,
        id: generateId('task'),
        status: 'pendente',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }));
      if (supabase && session?.user) {
        await supabase.from('tasks').insert(taskToDb(task, session.user.id));
      }
      showToast('Tarefa adicionada ao seu dia.');
    },
    [session?.user, showToast]
  );

  const toggleTask = useCallback(
    async (id: string) => {
      const now = new Date().toISOString();
      let nextStatus: 'pendente' | 'concluida' = 'concluida';
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== id) return t;
          nextStatus = t.status === 'pendente' ? 'concluida' : 'pendente';
          return {
            ...t,
            status: nextStatus,
            completedAt: nextStatus === 'concluida' ? now : undefined,
          };
        }),
      }));
      if (supabase && session?.user) {
        await supabase
          .from('tasks')
          .update({
            status: nextStatus,
            completed_at: nextStatus === 'concluida' ? now : null,
          })
          .eq('id', id);
      }
    },
    [session?.user]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }));
      if (supabase && session?.user) {
        await supabase.from('tasks').delete().eq('id', id);
      }
    },
    [session?.user]
  );

  // --- Emails & Outlook Sync + AI Triage ---
  const updateEmail = useCallback(
    async (id: string, patch: Partial<EmailItem>) => {
      let updated: EmailItem | null = null;
      setState((prev) => ({
        ...prev,
        emails: prev.emails.map((e) => {
          if (e.id !== id) return e;
          updated = { ...e, ...patch };
          return updated;
        }),
      }));
      if (supabase && session?.user && updated) {
        await supabase
          .from('emails')
          .update(emailToDb(updated, session.user.id))
          .eq('id', id);
      }
    },
    [session?.user]
  );

  const ingestManualEmail = useCallback(
    async (input: { fromName: string; fromEmail: string; subject: string; bodyText: string }) => {
      const res = await fetch('/api/ai/triage-email', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(input),
      });
      if (!res.ok) {
        showToast('Erro ao processar e-mail com IA.', 'error');
        return null;
      }
      const data = (await res.json()) as {
        ok: boolean;
        triage: {
          classification: EmailItem['aiClassification'];
          urgency: EmailItem['aiUrgency'];
          summary: string;
          extractedData: EmailItem['aiExtractedData'];
          suggestedAction: string;
          draftReply: string;
          provider: string;
        };
      };

      const email: EmailItem = {
        id: generateId('email'),
        subject: input.subject || '(Sem assunto)',
        fromName: input.fromName || input.fromEmail.split('@')[0],
        fromEmail: input.fromEmail,
        receivedAt: new Date().toISOString(),
        bodyPreview: input.bodyText.slice(0, 160),
        bodyText: input.bodyText,
        hasAttachments: false,
        isRead: false,
        aiClassification: data.triage.classification,
        aiUrgency: data.triage.urgency,
        aiSummary: data.triage.summary,
        aiExtractedData: data.triage.extractedData,
        aiSuggestedAction: data.triage.suggestedAction,
        aiDraftReply: data.triage.draftReply,
        triageStatus: 'pendente',
      };

      setState((prev) => ({ ...prev, emails: [email, ...prev.emails] }));
      if (supabase && session?.user) {
        await supabase.from('emails').insert(emailToDb(email, session.user.id));
      }
      showToast(
        `E-mail triado (${data.triage.provider === 'gemini' ? 'Gemini AI' : 'Análise Inteligente'})!`,
        'success'
      );
      return email;
    },
    [authHeaders, session?.user, showToast]
  );

  const syncOutlookInbox = useCallback(async () => {
    if (!integrationStatus.connected) {
      showToast(
        'Outlook ainda não conectado. Configure em Integrações ou use "Colar E-mail para Triagem IA".',
        'info'
      );
      return 0;
    }

    const knownMicrosoftIds = state.emails
      .map((e) => e.microsoftMessageId)
      .filter((id): id is string => Boolean(id));

    const res = await fetch('/api/outlook/sync', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ limit: 15, knownMicrosoftIds }),
    });

    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { message?: string };
      showToast(err.message || 'Falha ao sincronizar Outlook.', 'error');
      return 0;
    }

    const data = (await res.json()) as {
      newCount: number;
      emails: Array<Omit<EmailItem, 'id' | 'triageStatus'>>;
    };

    if (data.emails.length > 0) {
      const newItems: EmailItem[] = data.emails.map((item) => ({
        ...item,
        id: generateId('email'),
        triageStatus: 'pendente',
      }));
      setState((prev) => ({ ...prev, emails: [...newItems, ...prev.emails] }));

      if (supabase && session?.user) {
        await supabase
          .from('emails')
          .upsert(
            newItems.map((e) => emailToDb(e, session.user.id)),
            { onConflict: 'user_id,microsoft_message_id' }
          );
      }
      showToast(`${newItems.length} novo(s) e-mail(s) sincronizados e triados pela IA!`);
    } else {
      showToast('Caixa de entrada do Outlook já está atualizada.', 'info');
    }

    refreshIntegrationStatus();
    return data.newCount;
  }, [
    integrationStatus.connected,
    state.emails,
    authHeaders,
    session?.user,
    showToast,
    refreshIntegrationStatus,
  ]);

  const convertEmailToDeal = useCallback(
    async (email: EmailItem): Promise<Deal> => {
      const ext = email.aiExtractedData;
      const originMap: Record<EmailItem['aiClassification'], Deal['originType']> = {
        proprietario_credito: 'proprietario',
        incorporador: 'incorporador',
        lead_site: 'lead_site',
        investidor: 'investidor',
        cliente_ativo: 'proprietario',
        irrelevante: 'outro',
      };

      const ticket = ext.ticketValue || 0;
      const vgv = ext.vgvOrAssetValue;
      const ltv = ticket > 0 && vgv && vgv > 0 ? Math.round((ticket / vgv) * 100) : undefined;

      const deal = await createDeal({
        title: email.subject.replace(/^\[Lead Site Octis\]\s*/i, ''),
        contactName: email.fromName || email.fromEmail.split('@')[0],
        contactEmail: email.fromEmail,
        contactPhone: ext.phone || '',
        company: ext.company || email.fromName || '',
        originType: originMap[email.aiClassification] || 'proprietario',
        operationType: ext.operationType || 'cri_obras',
        assetClass: ext.assetClass || 'residencial',
        stage: 'triagem',
        ticketValue: ticket,
        vgvOrAssetValue: vgv,
        ltvPct: ltv,
        city: ext.city || '',
        state: ext.state || 'SP',
        region: ext.region || 'SP Capital',
        guaranteeType: ext.guaranteeType || '',
        targetRate: '',
        priority: email.aiUrgency,
        nextAction: email.aiSuggestedAction || 'Qualificar documentação inicial',
        nextActionDate: getTodayIsoDate(),
        lastContactAt: email.receivedAt,
        awaitingReply: true,
        summary: email.aiSummary || email.bodyPreview,
        teaserMarkdown: '',
        sourceEmailId: email.id,
        notes:
          ext.missingInfo?.length > 0
            ? `Informações pendentes detectadas pela IA:\n• ${ext.missingInfo.join('\n• ')}`
            : '',
      });

      await updateEmail(email.id, {
        triageStatus: 'convertido_deal',
        linkedDealId: deal.id,
        isRead: true,
      });

      await createTask({
        title: `Responder & qualificar: ${deal.company || deal.contactName}`,
        description: email.aiSuggestedAction,
        dueDate: getTodayIsoDate(),
        priority: email.aiUrgency,
        taskType: 'responder_email',
        dealId: deal.id,
        emailId: email.id,
      });

      return deal;
    },
    [createDeal, updateEmail, createTask]
  );

  const saveDraftToOutlook = useCallback(
    async (params: {
      emailId?: string;
      microsoftMessageId?: string;
      toEmail?: string;
      subject?: string;
      bodyText: string;
    }): Promise<boolean> => {
      if (!integrationStatus.connected) {
        try {
          await navigator.clipboard.writeText(params.bodyText);
          showToast(
            'Outlook ainda não conectado — rascunho copiado para sua área de transferência!',
            'info'
          );
        } catch {
          showToast('Conecte o Outlook em Integrações para salvar o rascunho direto lá.', 'info');
        }
        return false;
      }

      const res = await fetch('/api/outlook/draft', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(params),
      });

      if (!res.ok) {
        showToast('Não foi possível criar rascunho no Outlook.', 'error');
        return false;
      }

      const data = (await res.json()) as { draftId?: string };
      if (params.emailId && data.draftId) {
        await updateEmail(params.emailId, { outlookDraftId: data.draftId });
      }
      showToast('Rascunho salvo na pasta Rascunhos do seu Outlook!', 'success');
      return true;
    },
    [integrationStatus.connected, authHeaders, updateEmail, showToast]
  );

  const generateDealTeaser = useCallback(
    async (deal: Deal, options: { blindMode: boolean; investorName?: string }) => {
      const res = await fetch('/api/ai/generate-teaser', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          title: deal.title,
          company: deal.company,
          operationTypeLabel: OPERATION_TYPE_LABELS[deal.operationType],
          assetClassLabel: ASSET_CLASS_LABELS[deal.assetClass],
          ticketFormatted: formatCurrencyBRL(deal.ticketValue),
          vgvFormatted: deal.vgvOrAssetValue ? formatCurrencyBRL(deal.vgvOrAssetValue) : undefined,
          ltvPct: deal.ltvPct,
          city: deal.city,
          state: deal.state,
          region: deal.region,
          guaranteeType: deal.guaranteeType,
          targetRate: deal.targetRate,
          summary: deal.summary,
          notes: deal.notes,
          blindMode: options.blindMode,
          investorName: options.investorName,
        }),
      });
      if (!res.ok) {
        showToast('Erro ao gerar Teaser.', 'error');
        return '';
      }
      const data = (await res.json()) as { teaser: string; provider: string };
      await updateDeal(deal.id, { teaserMarkdown: data.teaser });
      showToast(
        `Teaser gerado (${data.provider === 'gemini' ? 'Gemini AI' : 'Template Institucional Octis'})!`
      );
      return data.teaser;
    },
    [authHeaders, updateDeal, showToast]
  );

  const connectOutlook = useCallback(async () => {
    const res = await fetch('/api/outlook/auth-url', {
      headers: session?.access_token
        ? { Authorization: `Bearer ${session.access_token}` }
        : undefined,
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      authUrl?: string;
      message?: string;
    };
    if (!res.ok || !data.authUrl) {
      showToast(
        data.message || 'Configure MICROSOFT_CLIENT_ID e MICROSOFT_CLIENT_SECRET primeiro.',
        'error'
      );
      return;
    }
    window.location.href = data.authUrl;
  }, [session?.access_token, showToast]);

  const seedDemoDataIntoSupabase = useCallback(async () => {
    if (!supabase || !session?.user) {
      setState({
        deals: SEED_DEALS,
        investors: SEED_INVESTORS,
        matches: SEED_MATCHES,
        emails: SEED_EMAILS,
        tasks: SEED_TASKS,
      });
      showToast('Dados de demonstração da Octis restaurados!', 'info');
      return;
    }

    const uid = session.user.id;
    const invMap = new Map<string, string>();
    const newInvestors = SEED_INVESTORS.map((inv) => {
      const id = generateId('inv');
      invMap.set(inv.id, id);
      return { ...inv, id };
    });
    const dealMap = new Map<string, string>();
    const newDeals = SEED_DEALS.map((d) => {
      const id = generateId('deal');
      dealMap.set(d.id, id);
      return { ...d, id };
    });
    const newEmails = SEED_EMAILS.map((e) => ({ ...e, id: generateId('email') }));
    const newTasks = SEED_TASKS.map((t) => ({
      ...t,
      id: generateId('task'),
      dealId: t.dealId ? dealMap.get(t.dealId) : undefined,
      investorId: t.investorId ? invMap.get(t.investorId) : undefined,
      emailId: undefined,
    }));

    await supabase.from('investors').insert(newInvestors.map((i) => investorToDb(i, uid)));
    await supabase.from('deals').insert(newDeals.map((d) => dealToDb(d, uid)));
    await supabase.from('emails').insert(newEmails.map((e) => emailToDb(e, uid)));
    await supabase.from('tasks').insert(newTasks.map((t) => taskToDb(t, uid)));
    await loadSupabaseData();
    showToast('Dados iniciais da Octis carregados no seu Supabase!');
  }, [session?.user, loadSupabaseData, showToast]);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
      setSession(null);
    }
  }, []);

  return {
    session,
    authReady,
    loadingData,
    isSupabaseConfigured,
    deals: state.deals,
    investors: state.investors,
    matches: state.matches,
    emails: state.emails,
    tasks: state.tasks,
    integrationStatus,
    toast,
    showToast,
    createDeal,
    updateDeal,
    moveDealStage,
    deleteDeal,
    createInvestor,
    updateInvestor,
    deleteInvestor,
    upsertDealMatch,
    createTask,
    toggleTask,
    deleteTask,
    updateEmail,
    ingestManualEmail,
    syncOutlookInbox,
    convertEmailToDeal,
    saveDraftToOutlook,
    generateDealTeaser,
    connectOutlook,
    refreshIntegrationStatus,
    seedDemoDataIntoSupabase,
    signOut,
  };
}
