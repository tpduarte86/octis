import { useMemo, useState, type DragEvent, type FormEvent } from 'react';
import {
  Building2,
  MapPin,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ASSET_CLASS_LABELS,
  DEAL_STAGES,
  formatCurrencyBRL,
  formatShortDate,
  getTodayIsoDate,
  OPERATION_SHORT_LABELS,
  OPERATION_TYPE_LABELS,
  ORIGIN_TYPE_LABELS,
  REGION_OPTIONS,
} from '../lib/constants';
import { matchInvestorsForDeal } from '../lib/matching';
import type {
  AssetClass,
  Deal,
  DealStage,
  Investor,
  OperationType,
  OriginType,
  PriorityLevel,
  RegionOption,
} from '../types/crm';

interface PipelineViewProps {
  deals: Deal[];
  investors: Investor[];
  onOpenDeal: (deal: Deal) => void;
  onMoveStage: (dealId: string, stage: DealStage) => void;
  onCreateDeal: (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Deal>;
}

export function PipelineView({
  deals,
  investors,
  onOpenDeal,
  onMoveStage,
  onCreateDeal,
}: PipelineViewProps) {
  const [search, setSearch] = useState('');
  const [operationFilter, setOperationFilter] = useState<string>('all');
  const [originFilter, setOriginFilter] = useState<string>('all');
  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<DealStage | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);

  // New Deal form state
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [originType, setOriginType] = useState<OriginType>('proprietario');
  const [operationType, setOperationType] = useState<OperationType>('cri_obras');
  const [assetClass, setAssetClass] = useState<AssetClass>('residencial');
  const [ticketMillions, setTicketMillions] = useState('20');
  const [vgvMillions, setVgvMillions] = useState('');
  const [city, setCity] = useState('São Paulo');
  const [stateUf, setStateUf] = useState('SP');
  const [region, setRegion] = useState<RegionOption>('SP Capital');
  const [guaranteeType, setGuaranteeType] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('alta');
  const [summary, setSummary] = useState('');

  const filteredDeals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deals.filter((d) => {
      if (d.stage === 'perdido') return false;
      if (operationFilter !== 'all' && d.operationType !== operationFilter) return false;
      if (originFilter !== 'all' && d.originType !== originFilter) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.company.toLowerCase().includes(q) ||
        d.contactName.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q)
      );
    });
  }, [deals, search, operationFilter, originFilter]);

  function handleDragStart(e: DragEvent, dealId: string) {
    setDraggedDealId(dealId);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDrop(e: DragEvent, stage: DealStage) {
    e.preventDefault();
    if (draggedDealId) {
      onMoveStage(draggedDealId, stage);
    }
    setDraggedDealId(null);
    setDragOverStage(null);
  }

  async function handleCreateSubmit(e: FormEvent) {
    e.preventDefault();
    const ticketVal = Math.round((parseFloat(ticketMillions.replace(',', '.')) || 0) * 1_000_000);
    const vgvVal = vgvMillions
      ? Math.round((parseFloat(vgvMillions.replace(',', '.')) || 0) * 1_000_000)
      : undefined;
    const ltv = ticketVal > 0 && vgvVal && vgvVal > 0 ? Math.round((ticketVal / vgvVal) * 100) : undefined;

    const created = await onCreateDeal({
      title: title.trim() || `${OPERATION_SHORT_LABELS[operationType]} — ${company || city}`,
      company: company.trim(),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      originType,
      operationType,
      assetClass,
      stage: 'novo_lead',
      ticketValue: ticketVal,
      vgvOrAssetValue: vgvVal,
      ltvPct: ltv,
      city: city.trim(),
      state: stateUf.trim().toUpperCase(),
      region,
      guaranteeType: guaranteeType.trim(),
      targetRate: '',
      priority,
      nextAction: 'Fazer triagem inicial e validar garantias',
      nextActionDate: getTodayIsoDate(),
      lastContactAt: new Date().toISOString(),
      awaitingReply: false,
      summary: summary.trim(),
      teaserMarkdown: '',
      notes: '',
    });

    setShowNewModal(false);
    setTitle('');
    setCompany('');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setSummary('');
    setGuaranteeType('');
    onOpenDeal(created);
  }

  const totalPipelineVolume = filteredDeals.reduce((acc, d) => acc + (d.ticketValue || 0), 0);

  return (
    <div className="space-y-4">
      {/* Header & Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0a1d37]">Pipeline de Operações</h2>
          <p className="text-xs text-slate-500">
            {filteredDeals.length} operações visíveis • Volume total:{' '}
            <strong className="text-[#0a1d37] tabular-nums">
              {formatCurrencyBRL(totalPipelineVolume)}
            </strong>{' '}
            • Arraste os cards entre colunas ou clique para ver Matching & Teaser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar operação, empresa, cidade..."
              className="pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-[#0a1d37]"
            />
          </div>

          <select
            value={operationFilter}
            onChange={(e) => setOperationFilter(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-white text-slate-700"
          >
            <option value="all">Todas Operações</option>
            {Object.entries(OPERATION_SHORT_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={originFilter}
            onChange={(e) => setOriginFilter(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-white text-slate-700"
          >
            <option value="all">Todas Origens</option>
            {Object.entries(ORIGIN_TYPE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowNewModal(true)}
            className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Nova Operação
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4 items-start">
        {DEAL_STAGES.map((stage) => {
          const columnDeals = filteredDeals.filter((d) => d.stage === stage.id);
          const colVolume = columnDeals.reduce((sum, d) => sum + (d.ticketValue || 0), 0);
          const isOver = dragOverStage === stage.id;

          return (
            <div
              key={stage.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverStage(stage.id);
              }}
              onDragLeave={() => setDragOverStage(null)}
              onDrop={(e) => handleDrop(e, stage.id)}
              className={`w-[290px] shrink-0 rounded-xl border transition-colors ${
                isOver
                  ? 'bg-[#c59b27]/10 border-[#c59b27]'
                  : 'bg-slate-100/80 border-slate-200/90'
              }`}
            >
              {/* Column Header */}
              <div className="px-3.5 py-3 border-b border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${stage.dotColor}`} />
                  <span className="text-xs font-bold text-[#0a1d37] truncate">
                    {stage.shortLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 px-1.5 py-0.2 rounded-full">
                    {columnDeals.length}
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-slate-600 tabular-nums">
                  {colVolume > 0 ? formatCurrencyBRL(colVolume) : '—'}
                </span>
              </div>

              {/* Cards */}
              <div className="p-2.5 space-y-2.5 min-h-[260px]">
                {columnDeals.length === 0 ? (
                  <div className="text-center py-8 text-[11px] text-slate-400 border border-dashed border-slate-200 rounded-lg">
                    Arraste operações para cá
                  </div>
                ) : (
                  columnDeals.map((deal) => {
                    const topMatches = matchInvestorsForDeal(deal, investors).filter(
                      (m) => m.score >= 70
                    );
                    return (
                      <div
                        key={deal.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, deal.id)}
                        onClick={() => onOpenDeal(deal)}
                        className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs hover:border-[#c59b27] hover:shadow-sm transition cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-[#0a1d37] bg-slate-100 px-2 py-0.5 rounded">
                            {OPERATION_SHORT_LABELS[deal.operationType]}
                          </span>
                          <span className="text-xs font-bold font-mono text-[#0a1d37] tabular-nums">
                            {formatCurrencyBRL(deal.ticketValue)}
                          </span>
                        </div>

                        <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#0a1d37]">
                          {deal.title}
                        </h4>

                        <div className="mt-2 space-y-1 text-[11px] text-slate-500">
                          <div className="flex items-center gap-1.5 truncate">
                            <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="truncate">{deal.company || deal.contactName}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>
                              {deal.city ? `${deal.city}/${deal.state}` : deal.region}
                              {deal.ltvPct ? ` • LTV ${deal.ltvPct}%` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          {topMatches.length > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                              <Sparkles className="w-2.5 h-2.5" />
                              {topMatches.length} match{topMatches.length > 1 ? 'es' : ''}
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400">
                              {ORIGIN_TYPE_LABELS[deal.originType]}
                            </span>
                          )}

                          {deal.awaitingReply ? (
                            <span className="text-[10px] font-semibold text-rose-600">
                              Sem resposta
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400">
                              {deal.nextActionDate ? formatShortDate(deal.nextActionDate) : '—'}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Nova Operação */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 my-8">
            <div className="bg-[#0a1d37] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-sm font-bold">Nova Operação / Lead no Pipeline</h3>
              <button
                onClick={() => setShowNewModal(false)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título da Operação
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: CRI Obras — Residencial Jardins (R$ 30M)"
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tipo de Operação
                  </label>
                  <select
                    value={operationType}
                    onChange={(e) => setOperationType(e.target.value as OperationType)}
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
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
                    Classe de Ativo
                  </label>
                  <select
                    value={assetClass}
                    onChange={(e) => setAssetClass(e.target.value as AssetClass)}
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
                  >
                    {Object.entries(ASSET_CLASS_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Origem</label>
                  <select
                    value={originType}
                    onChange={(e) => setOriginType(e.target.value as OriginType)}
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
                  >
                    {Object.entries(ORIGIN_TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ticket (R$ Milhões)
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketMillions}
                    onChange={(e) => setTicketMillions(e.target.value)}
                    placeholder="25"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ativo / VGV (R$ M)
                  </label>
                  <input
                    type="text"
                    value={vgvMillions}
                    onChange={(e) => setVgvMillions(e.target.value)}
                    placeholder="60"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Cidade</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Região</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as RegionOption)}
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
                  >
                    {REGION_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Empresa / Incorporadora
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome do Contato
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    E-mail / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="email@empresa.com.br"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Garantias / Estrutura
                  </label>
                  <input
                    type="text"
                    value={guaranteeType}
                    onChange={(e) => setGuaranteeType(e.target.value)}
                    placeholder="Ex: AF do imóvel + Cessão de recebíveis + Aval sócios"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Prioridade / UF
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                      className="flex-1 text-xs border border-slate-300 rounded-lg px-2 py-2 bg-white"
                    >
                      <option value="alta">Alta</option>
                      <option value="media">Média</option>
                      <option value="baixa">Baixa</option>
                    </select>
                    <input
                      type="text"
                      maxLength={2}
                      value={stateUf}
                      onChange={(e) => setStateUf(e.target.value)}
                      className="w-14 text-xs text-center uppercase border border-slate-300 rounded-lg px-2 py-2"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Resumo da Operação
                </label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Contexto do ativo, objetivo de caixa, status de vendas/locação..."
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="text-xs font-semibold text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
                >
                  Criar Operação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
