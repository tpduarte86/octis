export type OriginType =
  | 'proprietario'
  | 'incorporador'
  | 'lead_site'
  | 'corretor_parceiro'
  | 'investidor'
  | 'outro';

export type OperationType =
  | 'cri_obras'
  | 'cri_recebiveis'
  | 'sale_leaseback'
  | 'built_to_suit'
  | 'equity_permuta'
  | 'compra_venda'
  | 'locacao_corporativa'
  | 'locacao_logistica'
  | 'renegociacao'
  | 'outro';

export type AssetClass =
  | 'residencial'
  | 'loteamento'
  | 'galpao_logistico'
  | 'escritorio_corporativo'
  | 'industrial'
  | 'varejo_renda'
  | 'terreno_gleba'
  | 'hospital_educacao'
  | 'misto';

export type DealStage =
  | 'novo_lead'
  | 'triagem'
  | 'documentacao_teaser'
  | 'matching_roadshow'
  | 'term_sheet_dd'
  | 'fechado'
  | 'perdido';

export type PriorityLevel = 'alta' | 'media' | 'baixa';

export type InvestorType =
  | 'fii'
  | 'securitizadora'
  | 'fundo_credito'
  | 'private_equity'
  | 'family_office'
  | 'incorporadora_parceira'
  | 'banco_gestora';

export type InvestorStatus = 'ativo' | 'pausado' | 'em_captacao';

export type RoadshowStatus =
  | 'sugerido'
  | 'teaser_enviado'
  | 'em_analise'
  | 'comite'
  | 'term_sheet'
  | 'recusado';

export type EmailClassification =
  | 'proprietario_credito'
  | 'incorporador'
  | 'lead_site'
  | 'investidor'
  | 'cliente_ativo'
  | 'irrelevante';

export type EmailTriageStatus =
  | 'pendente'
  | 'convertido_deal'
  | 'vinculado'
  | 'arquivado';

export type TaskType =
  | 'follow_up'
  | 'responder_email'
  | 'enviar_teaser'
  | 'reuniao'
  | 'analise_doc'
  | 'outro';

export type RegionOption =
  | 'SP Capital'
  | 'Interior SP'
  | 'RJ'
  | 'MG'
  | 'Sul'
  | 'Nordeste'
  | 'Centro-Oeste'
  | 'Norte'
  | 'Brasil';

export interface Deal {
  id: string;
  title: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  company: string;
  originType: OriginType;
  operationType: OperationType;
  assetClass: AssetClass;
  stage: DealStage;
  ticketValue: number;
  vgvOrAssetValue?: number;
  ltvPct?: number;
  city: string;
  state: string;
  region: RegionOption;
  guaranteeType: string;
  targetRate: string;
  priority: PriorityLevel;
  nextAction: string;
  nextActionDate?: string;
  lastContactAt: string;
  awaitingReply: boolean;
  summary: string;
  teaserMarkdown: string;
  sourceEmailId?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Investor {
  id: string;
  name: string;
  investorType: InvestorType;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  contactPhone: string;
  minTicket: number;
  maxTicket: number;
  operationTypes: OperationType[];
  assetClasses: AssetClass[];
  targetRegions: RegionOption[];
  maxLtvPct?: number;
  minRateDesc: string;
  guaranteeRequirements: string;
  thesisNotes: string;
  status: InvestorStatus;
  lastInteractionAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DealInvestorMatch {
  id: string;
  dealId: string;
  investorId: string;
  status: RoadshowStatus;
  feedback: string;
  sentAt?: string;
  updatedAt: string;
}

export interface ExtractedEmailData {
  ticketValue?: number;
  vgvOrAssetValue?: number;
  operationType?: OperationType;
  assetClass?: AssetClass;
  city?: string;
  state?: string;
  region?: RegionOption;
  company?: string;
  phone?: string;
  guaranteeType?: string;
  missingInfo: string[];
}

export interface EmailItem {
  id: string;
  microsoftMessageId?: string;
  conversationId?: string;
  subject: string;
  fromName: string;
  fromEmail: string;
  receivedAt: string;
  bodyPreview: string;
  bodyText: string;
  hasAttachments: boolean;
  isRead: boolean;
  aiClassification: EmailClassification;
  aiUrgency: PriorityLevel;
  aiSummary: string;
  aiExtractedData: ExtractedEmailData;
  aiSuggestedAction: string;
  aiDraftReply: string;
  triageStatus: EmailTriageStatus;
  linkedDealId?: string;
  linkedInvestorId?: string;
  outlookDraftId?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: PriorityLevel;
  status: 'pendente' | 'concluida';
  taskType: TaskType;
  dealId?: string;
  investorId?: string;
  emailId?: string;
  completedAt?: string;
  createdAt: string;
}

export interface MatchEvaluation {
  investor: Investor;
  score: number;
  tier: 'forte' | 'moderado' | 'parcial';
  matchedCriteria: string[];
  gaps: string[];
}

export interface DealMatchEvaluation {
  deal: Deal;
  score: number;
  tier: 'forte' | 'moderado' | 'parcial';
  matchedCriteria: string[];
  gaps: string[];
}

export interface IntegrationStatus {
  microsoftConfigured: boolean;
  geminiConfigured: boolean;
  supabaseConfigured: boolean;
  redirectUri: string;
  connected: boolean;
  connection: {
    email: string;
    displayName: string;
    lastSyncAt: string | null;
  } | null;
}

export type ActiveTab = 'meu_dia' | 'inbox' | 'pipeline' | 'investidores' | 'integracoes';
