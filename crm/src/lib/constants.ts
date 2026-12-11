import type {
  AssetClass,
  DealStage,
  EmailClassification,
  InvestorType,
  OperationType,
  OriginType,
  RegionOption,
  RoadshowStatus,
  TaskType,
} from '../types/crm';

export const OPERATION_TYPE_LABELS: Record<OperationType, string> = {
  cri_obras: 'CRI — Financiamento de Obras',
  cri_recebiveis: 'CRI — Antecipação de Recebíveis',
  sale_leaseback: 'Sale & Leaseback (SLB)',
  built_to_suit: 'Built to Suit (BTS)',
  equity_permuta: 'Equity / Parceria & Permuta',
  compra_venda: 'Compra & Venda de Imóveis',
  locacao_corporativa: 'Locação Corporativa (Escritórios)',
  locacao_logistica: 'Locação Logística (Galpões)',
  renegociacao: 'Renegociação de Contrato',
  outro: 'Outra Estrutura',
};

export const OPERATION_SHORT_LABELS: Record<OperationType, string> = {
  cri_obras: 'CRI Obras',
  cri_recebiveis: 'CRI Recebíveis',
  sale_leaseback: 'Sale & Leaseback',
  built_to_suit: 'Built to Suit',
  equity_permuta: 'Equity / Permuta',
  compra_venda: 'Compra & Venda',
  locacao_corporativa: 'Escritórios',
  locacao_logistica: 'Galpões',
  renegociacao: 'Renegociação',
  outro: 'Outro',
};

export const ASSET_CLASS_LABELS: Record<AssetClass, string> = {
  residencial: 'Residencial / Incorporação',
  loteamento: 'Loteamento / Urbanização',
  galpao_logistico: 'Galpão Logístico',
  escritorio_corporativo: 'Escritório Corporativo',
  industrial: 'Planta Industrial',
  varejo_renda: 'Varejo / Imóvel de Renda',
  terreno_gleba: 'Terreno / Gleba',
  hospital_educacao: 'Hospital / Educação',
  misto: 'Uso Misto / Multi-ativo',
};

export const ORIGIN_TYPE_LABELS: Record<OriginType, string> = {
  proprietario: 'Proprietário',
  incorporador: 'Incorporador / Loteador',
  lead_site: 'Lead do Site Octis',
  corretor_parceiro: 'Corretor / Parceiro',
  investidor: 'Investidor',
  outro: 'Outro',
};

export const DEAL_STAGES: Array<{
  id: DealStage;
  label: string;
  shortLabel: string;
  dotColor: string;
}> = [
  { id: 'novo_lead', label: 'Novo Lead', shortLabel: 'Novo Lead', dotColor: 'bg-sky-500' },
  { id: 'triagem', label: 'Triagem & Qualificação', shortLabel: 'Triagem', dotColor: 'bg-indigo-500' },
  {
    id: 'documentacao_teaser',
    label: 'Documentação & Teaser',
    shortLabel: 'Doc & Teaser',
    dotColor: 'bg-amber-500',
  },
  {
    id: 'matching_roadshow',
    label: 'Matching & Roadshow',
    shortLabel: 'Roadshow',
    dotColor: 'bg-[#c59b27]',
  },
  { id: 'term_sheet_dd', label: 'Term Sheet & DD', shortLabel: 'Term Sheet', dotColor: 'bg-emerald-500' },
  { id: 'fechado', label: 'Fechado / Liquidado', shortLabel: 'Fechado', dotColor: 'bg-[#0a1d37]' },
];

export const INVESTOR_TYPE_LABELS: Record<InvestorType, string> = {
  fii: 'Fundo Imobiliário (FII)',
  securitizadora: 'Securitizadora',
  fundo_credito: 'Fundo de Crédito Estruturado',
  private_equity: 'Private Equity Imobiliário',
  family_office: 'Family Office / Capital Privado',
  incorporadora_parceira: 'Incorporadora Parceira',
  banco_gestora: 'Banco / Gestora Institucional',
};

export const ROADSHOW_STATUS_LABELS: Record<RoadshowStatus, string> = {
  sugerido: 'Match Sugerido',
  teaser_enviado: 'Teaser Enviado',
  em_analise: 'Em Análise',
  comite: 'Em Comitê',
  term_sheet: 'Term Sheet Emitido',
  recusado: 'Declinado',
};

export const EMAIL_CLASSIFICATION_LABELS: Record<
  EmailClassification,
  { label: string; badgeClass: string }
> = {
  proprietario_credito: {
    label: 'Proprietário • Crédito',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  incorporador: {
    label: 'Incorporador / Obra',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  lead_site: {
    label: 'Lead do Site Octis',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  investidor: {
    label: 'Investidor / Tese',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  cliente_ativo: {
    label: 'Cliente Ativo',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-200',
  },
  irrelevante: {
    label: 'Baixa Relevância',
    badgeClass: 'bg-gray-100 text-gray-500 border-gray-200',
  },
};

export const TASK_TYPE_LABELS: Record<TaskType, string> = {
  follow_up: 'Follow-up',
  responder_email: 'Responder E-mail',
  enviar_teaser: 'Enviar Teaser',
  reuniao: 'Reunião / Call',
  analise_doc: 'Analisar Documentos',
  outro: 'Outro',
};

export const REGION_OPTIONS: RegionOption[] = [
  'SP Capital',
  'Interior SP',
  'RJ',
  'MG',
  'Sul',
  'Nordeste',
  'Centro-Oeste',
  'Norte',
  'Brasil',
];

export function formatCurrencyBRL(value?: number | null): string {
  if (!value || Number.isNaN(value)) return 'A definir';
  if (value >= 1_000_000_000) {
    return `R$ ${(value / 1_000_000_000).toLocaleString('pt-BR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    })}B`;
  }
  if (value >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString('pt-BR', {
      minimumFractionDigits: value % 1_000_000 === 0 ? 0 : 1,
      maximumFractionDigits: 1,
    })}M`;
  }
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export function formatRelativeDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'agora';
  if (diffMins < 60) return `há ${diffMins} min`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `há ${diffHours}h`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'ontem';
  if (diffDays < 7) return `há ${diffDays} dias`;
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function formatShortDate(dateStr?: string): string {
  if (!dateStr) return 'Sem data';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}`;
  }
  const d = new Date(dateStr);
  return Number.isNaN(d.getTime())
    ? dateStr
    : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
