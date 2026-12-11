import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  Mail,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  ASSET_CLASS_LABELS,
  formatCurrencyBRL,
  INVESTOR_TYPE_LABELS,
  OPERATION_SHORT_LABELS,
  REGION_OPTIONS,
} from '../lib/constants';
import { matchDealsForInvestor } from '../lib/matching';
import type {
  AssetClass,
  Deal,
  Investor,
  InvestorStatus,
  InvestorType,
  OperationType,
  RegionOption,
} from '../types/crm';

interface InvestorsViewProps {
  investors: Investor[];
  deals: Deal[];
  onCreateInvestor: (inv: Omit<Investor, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Investor>;
  onUpdateInvestor: (id: string, patch: Partial<Investor>) => void;
  onDeleteInvestor: (id: string) => void;
  onOpenDeal: (deal: Deal) => void;
}

const EMPTY_FORM = {
  name: '',
  investorType: 'fii' as InvestorType,
  contactName: '',
  contactRole: '',
  contactEmail: '',
  contactPhone: '',
  minTicketM: '10',
  maxTicketM: '100',
  operationTypes: ['cri_obras', 'cri_recebiveis'] as OperationType[],
  assetClasses: ['residencial', 'galpao_logistico'] as AssetClass[],
  targetRegions: ['SP Capital', 'Interior SP'] as RegionOption[],
  maxLtvPct: '65',
  minRateDesc: '',
  guaranteeRequirements: '',
  thesisNotes: '',
  status: 'ativo' as InvestorStatus,
};

export function InvestorsView({
  investors,
  deals,
  onCreateInvestor,
  onUpdateInvestor,
  onDeleteInvestor,
  onOpenDeal,
}: InvestorsViewProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [opFilter, setOpFilter] = useState('all');
  const [editingInvestor, setEditingInvestor] = useState<Investor | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const filteredInvestors = useMemo(() => {
    const q = search.trim().toLowerCase();
    return investors.filter((inv) => {
      if (typeFilter !== 'all' && inv.investorType !== typeFilter) return false;
      if (opFilter !== 'all' && !inv.operationTypes.includes(opFilter as OperationType)) {
        return false;
      }
      if (!q) return true;
      return (
        inv.name.toLowerCase().includes(q) ||
        inv.contactName.toLowerCase().includes(q) ||
        inv.thesisNotes.toLowerCase().includes(q)
      );
    });
  }, [investors, search, typeFilter, opFilter]);

  function openNewModal() {
    setEditingInvestor(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEditModal(inv: Investor) {
    setEditingInvestor(inv);
    setForm({
      name: inv.name,
      investorType: inv.investorType,
      contactName: inv.contactName,
      contactRole: inv.contactRole,
      contactEmail: inv.contactEmail,
      contactPhone: inv.contactPhone,
      minTicketM: String(Math.round((inv.minTicket / 1_000_000) * 10) / 10),
      maxTicketM: String(Math.round((inv.maxTicket / 1_000_000) * 10) / 10),
      operationTypes: [...inv.operationTypes],
      assetClasses: [...inv.assetClasses],
      targetRegions: [...inv.targetRegions],
      maxLtvPct: inv.maxLtvPct != null ? String(inv.maxLtvPct) : '',
      minRateDesc: inv.minRateDesc,
      guaranteeRequirements: inv.guaranteeRequirements,
      thesisNotes: inv.thesisNotes,
      status: inv.status,
    });
    setShowModal(true);
  }

  function toggleArrayItem<T>(arr: T[], item: T): T[] {
    return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const payload: Omit<Investor, 'id' | 'createdAt' | 'updatedAt'> = {
      name: form.name.trim(),
      investorType: form.investorType,
      contactName: form.contactName.trim(),
      contactRole: form.contactRole.trim(),
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim(),
      minTicket: Math.round((parseFloat(form.minTicketM.replace(',', '.')) || 0) * 1_000_000),
      maxTicket: Math.round((parseFloat(form.maxTicketM.replace(',', '.')) || 0) * 1_000_000),
      operationTypes: form.operationTypes,
      assetClasses: form.assetClasses,
      targetRegions: form.targetRegions.length > 0 ? form.targetRegions : ['Brasil'],
      maxLtvPct: form.maxLtvPct ? Number(form.maxLtvPct) : undefined,
      minRateDesc: form.minRateDesc.trim(),
      guaranteeRequirements: form.guaranteeRequirements.trim(),
      thesisNotes: form.thesisNotes.trim(),
      status: form.status,
    };

    if (editingInvestor) {
      onUpdateInvestor(editingInvestor.id, payload);
    } else {
      await onCreateInvestor(payload);
    }
    setShowModal(false);
  }

  const editingMatches = useMemo(() => {
    if (!editingInvestor) return [];
    return matchDealsForInvestor(editingInvestor, deals);
  }, [editingInvestor, deals]);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0a1d37]">
            Base de Investidores, Fundos & Securitizadoras
          </h2>
          <p className="text-xs text-slate-500">
            Cadastre a tese target (ticket mínimo/máximo, operações, ativos, LTV e taxa) para o motor de matching automático.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar fundo, contato, tese..."
              className="pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-[#0a1d37]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-white text-slate-700"
          >
            <option value="all">Todos Perfis</option>
            {Object.entries(INVESTOR_TYPE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={opFilter}
            onChange={(e) => setOpFilter(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-2.5 py-2 bg-white text-slate-700"
          >
            <option value="all">Qualquer Operação</option>
            {Object.entries(OPERATION_SHORT_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>

          <button
            onClick={openNewModal}
            className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Novo Investidor
          </button>
        </div>
      </div>

      {/* Investor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredInvestors.map((inv) => {
          const matchingDeals = matchDealsForInvestor(inv, deals);
          const strongDeals = matchingDeals.filter((m) => m.score >= 70);

          return (
            <div
              key={inv.id}
              onClick={() => openEditModal(inv)}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#c59b27] hover:shadow-sm transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-[#c59b27]">
                      {INVESTOR_TYPE_LABELS[inv.investorType]}
                    </span>
                    <h3 className="text-base font-bold text-[#0a1d37] leading-snug mt-0.5">
                      {inv.name}
                    </h3>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                      inv.status === 'ativo'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : inv.status === 'em_captacao'
                        ? 'bg-sky-50 text-sky-700 border-sky-200'
                        : 'bg-slate-100 text-slate-500 border-slate-200'
                    }`}
                  >
                    {inv.status === 'ativo'
                      ? 'Ativo'
                      : inv.status === 'em_captacao'
                      ? 'Em Captação'
                      : 'Pausado'}
                  </span>
                </div>

                {/* Financial Mandate Strip */}
                <div className="grid grid-cols-2 gap-2 my-3 bg-slate-50 border border-slate-100 rounded-lg p-3">
                  <div>
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">
                      Faixa de Ticket
                    </div>
                    <div className="text-xs font-bold font-mono text-[#0a1d37] mt-0.5 tabular-nums">
                      {formatCurrencyBRL(inv.minTicket)} – {formatCurrencyBRL(inv.maxTicket)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-400 font-semibold">
                      LTV Máx / Regiões
                    </div>
                    <div className="text-xs font-semibold text-slate-700 mt-0.5 truncate">
                      {inv.maxLtvPct ? `≤ ${inv.maxLtvPct}%` : 'Flexível'} •{' '}
                      {inv.targetRegions.slice(0, 2).join(', ')}
                      {inv.targetRegions.length > 2 ? ` +${inv.targetRegions.length - 2}` : ''}
                    </div>
                  </div>
                </div>

                {/* Operations Chips */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {inv.operationTypes.map((op) => (
                    <span
                      key={op}
                      className="text-[10px] font-semibold bg-[#0a1d37]/5 text-[#0a1d37] px-2 py-0.5 rounded"
                    >
                      {OPERATION_SHORT_LABELS[op]}
                    </span>
                  ))}
                </div>

                {inv.minRateDesc && (
                  <p className="text-xs text-slate-600 mb-2">
                    <strong className="text-slate-800">Retorno alvo:</strong> {inv.minRateDesc}
                  </p>
                )}

                {inv.thesisNotes && (
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {inv.thesisNotes}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="text-xs text-slate-500 truncate flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{inv.contactName || inv.contactEmail || '—'}</span>
                </div>
                {strongDeals.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full shrink-0">
                    <Sparkles className="w-3 h-3" />
                    {strongDeals.length} deal{strongDeals.length > 1 ? 's' : ''} no radar
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 shrink-0">Editar tese →</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Cadastrar / Editar Investidor + Deals Compatíveis */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200 my-8 max-h-[92vh] flex flex-col">
            <div className="bg-[#0a1d37] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#c59b27]" />
                <h3 className="text-sm font-bold">
                  {editingInvestor ? `Tese do Investidor — ${editingInvestor.name}` : 'Cadastrar Novo Investidor / Fundo'}
                </h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 overflow-y-auto flex-1">
              {/* Matched Deals Preview for Existing Investor */}
              {editingInvestor && editingMatches.length > 0 && (
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                  <div className="text-xs font-bold text-emerald-900 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    Operações do seu Pipeline compatíveis com {editingInvestor.name}:
                  </div>
                  <div className="space-y-2">
                    {editingMatches.slice(0, 4).map((m) => (
                      <div
                        key={m.deal.id}
                        onClick={() => {
                          setShowModal(false);
                          onOpenDeal(m.deal);
                        }}
                        className="bg-white border border-emerald-200/80 rounded-lg px-3 py-2 flex items-center justify-between gap-2 hover:border-[#0a1d37] cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {m.deal.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {formatCurrencyBRL(m.deal.ticketValue)} • {m.deal.city || m.deal.region}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-bold font-mono text-emerald-700">
                            {m.score}%
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome do Investidor / Gestora / Securitizadora
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ex: Kinea Crédito Imobiliário"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Perfil</label>
                  <select
                    value={form.investorType}
                    onChange={(e) =>
                      setForm({ ...form, investorType: e.target.value as InvestorType })
                    }
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
                  >
                    {Object.entries(INVESTOR_TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Ticket & LTV & Status */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ticket Mínimo (R$ M)
                  </label>
                  <input
                    type="text"
                    required
                    value={form.minTicketM}
                    onChange={(e) => setForm({ ...form, minTicketM: e.target.value })}
                    placeholder="10"
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Ticket Máximo (R$ M)
                  </label>
                  <input
                    type="text"
                    required
                    value={form.maxTicketM}
                    onChange={(e) => setForm({ ...form, maxTicketM: e.target.value })}
                    placeholder="150"
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    LTV Máximo (%)
                  </label>
                  <input
                    type="number"
                    value={form.maxLtvPct}
                    onChange={(e) => setForm({ ...form, maxLtvPct: e.target.value })}
                    placeholder="65"
                    className="w-full text-sm font-mono border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as InvestorStatus })}
                    className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-2.5 bg-white"
                  >
                    <option value="ativo">Ativo (Alocando)</option>
                    <option value="em_captacao">Em Captação</option>
                    <option value="pausado">Pausado</option>
                  </select>
                </div>
              </div>

              {/* Multi-select: Tipos de Operação Target */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tipos de Operação Target
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(OPERATION_SHORT_LABELS) as Array<[OperationType, string]>).map(
                    ([key, label]) => {
                      const active = form.operationTypes.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              operationTypes: toggleArrayItem(form.operationTypes, key),
                            })
                          }
                          className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                            active
                              ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Multi-select: Classes de Ativo */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Classes de Ativo Aceitas
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.entries(ASSET_CLASS_LABELS) as Array<[AssetClass, string]>).map(
                    ([key, label]) => {
                      const active = form.assetClasses.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              assetClasses: toggleArrayItem(form.assetClasses, key),
                            })
                          }
                          className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                            active
                              ? 'bg-[#c59b27] text-[#061224] border-[#c59b27]'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Multi-select: Regiões */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Regiões / Praças Aceitas
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {REGION_OPTIONS.map((reg) => {
                    const active = form.targetRegions.includes(reg);
                    return (
                      <button
                        key={reg}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            targetRegions: toggleArrayItem(form.targetRegions, reg),
                          })
                        }
                        className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                          active
                            ? 'bg-slate-800 text-white border-slate-800'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {reg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contato Principal & Cargo
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={form.contactName}
                      onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                      placeholder="Nome"
                      className="flex-1 text-sm border border-slate-300 rounded-lg px-3 py-2"
                    />
                    <input
                      type="text"
                      value={form.contactRole}
                      onChange={(e) => setForm({ ...form, contactRole: e.target.value })}
                      placeholder="Cargo"
                      className="w-36 text-xs border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    E-mail & Telefone
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={form.contactEmail}
                      onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                      placeholder="email@fundo.com.br"
                      className="flex-1 text-sm border border-slate-300 rounded-lg px-3 py-2"
                    />
                    <input
                      type="text"
                      value={form.contactPhone}
                      onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                      placeholder="(11) 9..."
                      className="w-32 text-xs border border-slate-300 rounded-lg px-2.5 py-2"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Taxa / Retorno Alvo
                  </label>
                  <input
                    type="text"
                    value={form.minRateDesc}
                    onChange={(e) => setForm({ ...form, minRateDesc: e.target.value })}
                    placeholder="Ex: IPCA + 9% a.a. ou Cap Rate 9,5%"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Exigência de Garantias
                  </label>
                  <input
                    type="text"
                    value={form.guaranteeRequirements}
                    onChange={(e) => setForm({ ...form, guaranteeRequirements: e.target.value })}
                    placeholder="Ex: AF + Cessão de Recebíveis + 30% obra"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notas da Tese / Restrições do Comitê
                </label>
                <textarea
                  rows={3}
                  value={form.thesisNotes}
                  onChange={(e) => setForm({ ...form, thesisNotes: e.target.value })}
                  placeholder="O que o gestor prioriza, prazos de comitê, restrições..."
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                {editingInvestor ? (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteInvestor(editingInvestor.id);
                      setShowModal(false);
                    }}
                    className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Excluir
                  </button>
                ) : (
                  <div />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="text-xs font-semibold text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
                  >
                    {editingInvestor ? 'Salvar Alterações' : 'Cadastrar Investidor'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
