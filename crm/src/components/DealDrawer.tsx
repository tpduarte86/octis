import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  ASSET_CLASS_LABELS,
  DEAL_STAGES,
  formatCurrencyBRL,
  INVESTOR_TYPE_LABELS,
  OPERATION_TYPE_LABELS,
  REGION_OPTIONS,
  ROADSHOW_STATUS_LABELS,
} from '../lib/constants';
import { matchInvestorsForDeal } from '../lib/matching';
import type {
  AssetClass,
  Deal,
  DealInvestorMatch,
  DealStage,
  IntegrationStatus,
  Investor,
  OperationType,
  RegionOption,
  RoadshowStatus,
} from '../types/crm';

interface DealDrawerProps {
  deal: Deal | null;
  investors: Investor[];
  matches: DealInvestorMatch[];
  integrationStatus: IntegrationStatus;
  onClose: () => void;
  onUpdateDeal: (id: string, patch: Partial<Deal>) => void;
  onDeleteDeal: (id: string) => void;
  onUpsertMatch: (
    dealId: string,
    investorId: string,
    status: RoadshowStatus,
    feedback?: string
  ) => void;
  onGenerateTeaser: (
    deal: Deal,
    options: { blindMode: boolean; investorName?: string }
  ) => Promise<string>;
  onSaveDraftToOutlook: (params: {
    toEmail?: string;
    subject?: string;
    bodyText: string;
  }) => Promise<boolean>;
}

type DrawerTab = 'dados' | 'matching' | 'teaser';

export function DealDrawer({
  deal,
  investors,
  matches,
  integrationStatus,
  onClose,
  onUpdateDeal,
  onDeleteDeal,
  onUpsertMatch,
  onGenerateTeaser,
  onSaveDraftToOutlook,
}: DealDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('matching');
  const [blindMode, setBlindMode] = useState(true);
  const [targetInvestorId, setTargetInvestorId] = useState('');
  const [teaserText, setTeaserText] = useState('');
  const [generatingTeaser, setGeneratingTeaser] = useState(false);
  const [copiedTeaser, setCopiedTeaser] = useState(false);
  const [sendingInvestorId, setSendingInvestorId] = useState<string | null>(null);

  useEffect(() => {
    if (deal) {
      setTeaserText(deal.teaserMarkdown || '');
    }
  }, [deal?.id, deal?.teaserMarkdown]);

  const rankedInvestors = useMemo(() => {
    if (!deal) return [];
    return matchInvestorsForDeal(deal, investors);
  }, [deal, investors]);

  if (!deal) return null;

  const dealRoadshowMap = new Map(
    matches.filter((m) => m.dealId === deal.id).map((m) => [m.investorId, m])
  );

  async function handleGenerateTeaser() {
    if (!deal) return;
    setGeneratingTeaser(true);
    try {
      const inv = investors.find((i) => i.id === targetInvestorId);
      const generated = await onGenerateTeaser(deal, {
        blindMode,
        investorName: inv?.name,
      });
      if (generated) setTeaserText(generated);
    } finally {
      setGeneratingTeaser(false);
    }
  }

  async function handleCopyTeaser() {
    await navigator.clipboard.writeText(teaserText);
    setCopiedTeaser(true);
    setTimeout(() => setCopiedTeaser(false), 2000);
  }

  function handleDownloadTeaser() {
    if (!deal || !teaserText) return;
    const blob = new Blob([teaserText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teaser-${deal.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDraftTeaserForInvestor(inv: Investor) {
    if (!deal) return;
    setSendingInvestorId(inv.id);
    try {
      let body = teaserText;
      if (!body.trim()) {
        body = await onGenerateTeaser(deal, { blindMode: true, investorName: inv.name });
        setTeaserText(body);
      }
      const intro = `Olá ${inv.contactName || 'Equipe'},\n\nTudo bem? Originei diretamente uma oportunidade imobiliária que tem alta aderência à tese da ${inv.name}. Segue abaixo o Blind Teaser executivo para sua avaliação preliminar:\n\n${body}`;
      await onSaveDraftToOutlook({
        toEmail: inv.contactEmail,
        subject: `[Octis Real Estate] Blind Teaser — ${OPERATION_TYPE_LABELS[deal.operationType]} (${formatCurrencyBRL(
          deal.ticketValue
        )})`,
        bodyText: intro,
      });
      onUpsertMatch(deal.id, inv.id, 'teaser_enviado');
    } finally {
      setSendingInvestorId(null);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-[1px]">
      <div className="w-full max-w-3xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="bg-[#0a1d37] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#c59b27] font-semibold">
              <span>{OPERATION_TYPE_LABELS[deal.operationType]}</span>
              <span>•</span>
              <span className="font-mono">{formatCurrencyBRL(deal.ticketValue)}</span>
            </div>
            <h2 className="text-lg font-bold mt-1 leading-snug">{deal.title}</h2>
            <div className="text-xs text-slate-300 mt-1 flex items-center gap-2 flex-wrap">
              <span>{deal.company || deal.contactName}</span>
              <span>•</span>
              <span>
                {deal.city ? `${deal.city}/${deal.state}` : deal.region}
              </span>
              {deal.ltvPct && (
                <>
                  <span>•</span>
                  <span className="font-mono">LTV {deal.ltvPct}%</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={deal.stage}
              onChange={(e) => onUpdateDeal(deal.id, { stage: e.target.value as DealStage })}
              className="text-xs font-semibold bg-white/10 border border-white/20 text-white rounded-lg px-2.5 py-1.5 focus:outline-none [&>option]:text-slate-900"
            >
              {DEAL_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
              <option value="perdido">Perdido / Arquivado</option>
            </select>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 border-b border-slate-200 bg-slate-50 flex items-center gap-1 shrink-0">
          {(
            [
              ['matching', `Matching Investidores (${rankedInvestors.length})`, Users],
              ['teaser', 'Gerador de Blind Teaser', FileText],
              ['dados', 'Dados & Edição', Sparkles],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-4 py-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                activeTab === id
                  ? 'border-[#c59b27] text-[#0a1d37] bg-white'
                  : 'border-transparent text-slate-500 hover:text-[#0a1d37]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'matching' && (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#0a1d37]">
                    Motor de Aderência Octis (Automático)
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Cruzando tipo de operação, faixa de ticket, classe de ativo, região e teto de LTV da sua base de investidores.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('teaser')}
                  className="text-xs font-semibold bg-[#c59b27] hover:bg-[#ad851b] text-[#061224] px-3.5 py-2 rounded-lg shrink-0 cursor-pointer"
                >
                  Preparar Blind Teaser →
                </button>
              </div>

              {rankedInvestors.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl text-sm text-slate-500">
                  Nenhum investidor na base atingiu aderência mínima para esta operação. Cadastre mais investidores ou ajuste ticket/tipo de operação.
                </div>
              ) : (
                <div className="space-y-3">
                  {rankedInvestors.map((ev) => {
                    const roadshow = dealRoadshowMap.get(ev.investor.id);
                    const status: RoadshowStatus = roadshow?.status || 'sugerido';
                    const scoreColor =
                      ev.score >= 80
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : ev.score >= 60
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200';

                    return (
                      <div
                        key={ev.investor.id}
                        className="border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition bg-white"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`text-xs font-bold font-mono px-2.5 py-0.5 rounded-full border ${scoreColor}`}
                              >
                                {ev.score}% Match
                              </span>
                              <h4 className="text-sm font-bold text-[#0a1d37]">
                                {ev.investor.name}
                              </h4>
                              <span className="text-[11px] text-slate-500">
                                {INVESTOR_TYPE_LABELS[ev.investor.investorType]}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              Contato: <strong>{ev.investor.contactName || '—'}</strong> (
                              {ev.investor.contactRole || 'Originador'}) •{' '}
                              {ev.investor.contactEmail}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={status}
                              onChange={(e) =>
                                onUpsertMatch(
                                  deal.id,
                                  ev.investor.id,
                                  e.target.value as RoadshowStatus
                                )
                              }
                              className="text-xs font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                            >
                              {Object.entries(ROADSHOW_STATUS_LABELS).map(([k, label]) => (
                                <option key={k} value={k}>
                                  {label}
                                </option>
                              ))}
                            </select>
                            <button
                              onClick={() => handleDraftTeaserForInvestor(ev.investor)}
                              disabled={sendingInvestorId === ev.investor.id}
                              className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                              title="Cria um rascunho no Outlook com o Blind Teaser endereçado a este investidor"
                            >
                              {sendingInvestorId === ev.investor.id ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Send className="w-3.5 h-3.5" />
                              )}
                              Enviar Teaser
                            </button>
                          </div>
                        </div>

                        {/* Matched Criteria & Gaps */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {ev.matchedCriteria.map((c, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-200/70 px-2 py-0.5 rounded-md"
                            >
                              ✓ {c}
                            </span>
                          ))}
                          {ev.gaps.map((g, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] bg-amber-50 text-amber-800 border border-amber-200/70 px-2 py-0.5 rounded-md"
                            >
                              ! {g}
                            </span>
                          ))}
                        </div>

                        {ev.investor.minRateDesc && (
                          <div className="mt-2.5 text-[11px] text-slate-500">
                            <strong>Taxa alvo do fundo:</strong> {ev.investor.minRateDesc}
                          </div>
                        )}

                        {/* Roadshow Feedback note */}
                        <div className="mt-3 pt-2.5 border-t border-slate-100">
                          <input
                            type="text"
                            defaultValue={roadshow?.feedback || ''}
                            onBlur={(e) => {
                              if (e.target.value !== (roadshow?.feedback || '')) {
                                onUpsertMatch(deal.id, ev.investor.id, status, e.target.value);
                              }
                            }}
                            placeholder="Registrar feedback do comitê / analista deste investidor..."
                            className="w-full text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:bg-white focus:border-[#0a1d37]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'teaser' && (
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0a1d37] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#c59b27]" />
                      Gerador de Teaser Institucional Octis
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Formata os dados do deal num resumo executivo pronto para FIIs e securitizadoras.
                    </p>
                  </div>
                  <button
                    onClick={handleGenerateTeaser}
                    disabled={generatingTeaser}
                    className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                  >
                    {generatingTeaser ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Gerando...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#c59b27]" /> Gerar Teaser com IA
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-200">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={blindMode}
                      onChange={(e) => setBlindMode(e.target.checked)}
                      className="rounded border-slate-300 text-[#0a1d37]"
                    />
                    Modo Blind (Confidencial — omite nome da empresa tomadora)
                  </label>

                  <select
                    value={targetInvestorId}
                    onChange={(e) => setTargetInvestorId(e.target.value)}
                    className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-700"
                  >
                    <option value="">Teaser genérico (todos os investidores)</option>
                    {rankedInvestors.map((ev) => (
                      <option key={ev.investor.id} value={ev.investor.id}>
                        Personalizar para: {ev.investor.name} ({ev.score}%)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0a1d37]">
                    Conteúdo do Teaser (Editável)
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleCopyTeaser}
                      disabled={!teaserText}
                      className="text-xs font-semibold text-slate-600 hover:text-[#0a1d37] flex items-center gap-1 cursor-pointer disabled:opacity-40"
                    >
                      {copiedTeaser ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copiar
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleDownloadTeaser}
                      disabled={!teaserText}
                      className="text-xs font-semibold text-slate-600 hover:text-[#0a1d37] flex items-center gap-1 cursor-pointer disabled:opacity-40"
                    >
                      <Download className="w-3.5 h-3.5" /> Baixar .md
                    </button>
                  </div>
                </div>
                <textarea
                  rows={16}
                  value={teaserText}
                  onChange={(e) => {
                    setTeaserText(e.target.value);
                    onUpdateDeal(deal.id, { teaserMarkdown: e.target.value });
                  }}
                  placeholder='Clique em "Gerar Teaser com IA" acima para montar o Blind Teaser automaticamente a partir dos dados desta operação...'
                  className="w-full p-4 text-xs font-mono text-slate-800 leading-relaxed focus:outline-none"
                />
                {teaserText && (
                  <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {integrationStatus.connected
                        ? 'Pronto para criar rascunho direto no seu Outlook.'
                        : 'Copie ou conecte o Outlook para enviar como rascunho.'}
                    </span>
                    <button
                      onClick={() => {
                        const inv = investors.find((i) => i.id === targetInvestorId);
                        onSaveDraftToOutlook({
                          toEmail: inv?.contactEmail,
                          subject: `[Octis Real Estate] Blind Teaser — ${OPERATION_TYPE_LABELS[deal.operationType]} (${formatCurrencyBRL(
                            deal.ticketValue
                          )})`,
                          bodyText: teaserText,
                        });
                      }}
                      className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Criar Rascunho no Outlook
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'dados' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Título da Operação
                  </label>
                  <input
                    type="text"
                    value={deal.title}
                    onChange={(e) => onUpdateDeal(deal.id, { title: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tipo de Operação
                  </label>
                  <select
                    value={deal.operationType}
                    onChange={(e) =>
                      onUpdateDeal(deal.id, { operationType: e.target.value as OperationType })
                    }
                    className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2.5 bg-white"
                  >
                    {Object.entries(OPERATION_TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Classe do Ativo
                  </label>
                  <select
                    value={deal.assetClass}
                    onChange={(e) =>
                      onUpdateDeal(deal.id, { assetClass: e.target.value as AssetClass })
                    }
                    className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2.5 bg-white"
                  >
                    {Object.entries(ASSET_CLASS_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ticket / Volume (R$)
                  </label>
                  <input
                    type="number"
                    step={500000}
                    value={deal.ticketValue}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      const ltv =
                        deal.vgvOrAssetValue && deal.vgvOrAssetValue > 0
                          ? Math.round((val / deal.vgvOrAssetValue) * 100)
                          : deal.ltvPct;
                      onUpdateDeal(deal.id, { ticketValue: val, ltvPct: ltv });
                    }}
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Valor do Ativo / VGV (R$)
                  </label>
                  <input
                    type="number"
                    step={1000000}
                    value={deal.vgvOrAssetValue || ''}
                    onChange={(e) => {
                      const vgv = e.target.value ? Number(e.target.value) : undefined;
                      const ltv =
                        vgv && vgv > 0 ? Math.round((deal.ticketValue / vgv) * 100) : deal.ltvPct;
                      onUpdateDeal(deal.id, { vgvOrAssetValue: vgv, ltvPct: ltv });
                    }}
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">LTV (%)</label>
                  <input
                    type="number"
                    value={deal.ltvPct ?? ''}
                    onChange={(e) =>
                      onUpdateDeal(deal.id, {
                        ltvPct: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Região</label>
                  <select
                    value={deal.region}
                    onChange={(e) =>
                      onUpdateDeal(deal.id, { region: e.target.value as RegionOption })
                    }
                    className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2.5 bg-white"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Empresa / Tomador
                  </label>
                  <input
                    type="text"
                    value={deal.company}
                    onChange={(e) => onUpdateDeal(deal.id, { company: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contato & Telefone
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={deal.contactName}
                      onChange={(e) => onUpdateDeal(deal.id, { contactName: e.target.value })}
                      className="flex-1 text-sm border border-slate-300 rounded-lg px-3 py-2"
                    />
                    <input
                      type="text"
                      value={deal.contactPhone}
                      onChange={(e) => onUpdateDeal(deal.id, { contactPhone: e.target.value })}
                      placeholder="Telefone"
                      className="w-36 text-xs border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Garantias
                  </label>
                  <input
                    type="text"
                    value={deal.guaranteeType}
                    onChange={(e) => onUpdateDeal(deal.id, { guaranteeType: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Taxa / Retorno Alvo
                  </label>
                  <input
                    type="text"
                    value={deal.targetRate}
                    onChange={(e) => onUpdateDeal(deal.id, { targetRate: e.target.value })}
                    placeholder="Ex: IPCA + 9,5% a.a."
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Próximo Passo & Follow-up
                  </label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={deal.nextAction}
                      onChange={(e) => onUpdateDeal(deal.id, { nextAction: e.target.value })}
                      className="flex-1 text-sm border border-slate-300 rounded-lg px-3 py-2"
                    />
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={deal.awaitingReply}
                        onChange={(e) => onUpdateDeal(deal.id, { awaitingReply: e.target.checked })}
                      />
                      Sem resposta
                    </label>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Resumo Executivo
                  </label>
                  <textarea
                    rows={3}
                    value={deal.summary}
                    onChange={(e) => onUpdateDeal(deal.id, { summary: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Notas Internas / Diligência
                  </label>
                  <textarea
                    rows={3}
                    value={deal.notes}
                    onChange={(e) => onUpdateDeal(deal.id, { notes: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => {
                    onDeleteDeal(deal.id);
                    onClose();
                  }}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Excluir operação
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
