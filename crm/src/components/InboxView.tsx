import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Archive,
  ArrowRight,
  Check,
  Copy,
  FilePlus2,
  Loader2,
  Mail,
  Paperclip,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ASSET_CLASS_LABELS,
  EMAIL_CLASSIFICATION_LABELS,
  formatCurrencyBRL,
  formatRelativeDate,
  OPERATION_SHORT_LABELS,
} from '../lib/constants';
import { matchInvestorsForDeal } from '../lib/matching';
import type {
  Deal,
  EmailClassification,
  EmailItem,
  IntegrationStatus,
  Investor,
} from '../types/crm';

interface InboxViewProps {
  emails: EmailItem[];
  deals: Deal[];
  investors: Investor[];
  integrationStatus: IntegrationStatus;
  initialSelectedEmailId?: string | null;
  onSyncOutlook: () => Promise<number>;
  onIngestManualEmail: (input: {
    fromName: string;
    fromEmail: string;
    subject: string;
    bodyText: string;
  }) => Promise<EmailItem | null>;
  onConvertEmailToDeal: (email: EmailItem) => Promise<Deal>;
  onUpdateEmail: (id: string, patch: Partial<EmailItem>) => void;
  onSaveDraftToOutlook: (params: {
    emailId?: string;
    microsoftMessageId?: string;
    toEmail?: string;
    subject?: string;
    bodyText: string;
  }) => Promise<boolean>;
  onOpenDeal: (deal: Deal) => void;
  onGoIntegrations: () => void;
}

type FilterMode = 'pendentes' | 'todos' | EmailClassification | 'convertidos';

export function InboxView({
  emails,
  deals,
  investors,
  integrationStatus,
  initialSelectedEmailId,
  onSyncOutlook,
  onIngestManualEmail,
  onConvertEmailToDeal,
  onUpdateEmail,
  onSaveDraftToOutlook,
  onOpenDeal,
  onGoIntegrations,
}: InboxViewProps) {
  const [filter, setFilter] = useState<FilterMode>('pendentes');
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedEmailId || emails[0]?.id || null
  );
  const [syncing, setSyncing] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [converting, setConverting] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [draftText, setDraftText] = useState('');

  // Modal: Colar E-mail Real para Triagem IA
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pasteFromName, setPasteFromName] = useState('');
  const [pasteFromEmail, setPasteFromEmail] = useState('');
  const [pasteSubject, setPasteSubject] = useState('');
  const [pasteBody, setPasteBody] = useState('');
  const [triagingManual, setTriagingManual] = useState(false);

  useEffect(() => {
    if (initialSelectedEmailId) {
      setSelectedId(initialSelectedEmailId);
    }
  }, [initialSelectedEmailId]);

  const filteredEmails = useMemo(() => {
    return emails.filter((e) => {
      if (filter === 'pendentes') return e.triageStatus === 'pendente';
      if (filter === 'convertidos') return e.triageStatus === 'convertido_deal';
      if (filter === 'todos') return e.triageStatus !== 'arquivado';
      return e.aiClassification === filter && e.triageStatus !== 'arquivado';
    });
  }, [emails, filter]);

  const selectedEmail =
    emails.find((e) => e.id === selectedId) || filteredEmails[0] || null;

  useEffect(() => {
    if (selectedEmail) {
      setDraftText(selectedEmail.aiDraftReply || '');
    }
  }, [selectedEmail?.id]);

  // Preview matched investors directly from email AI extraction!
  const previewMatches = useMemo(() => {
    if (!selectedEmail || selectedEmail.aiClassification === 'investidor') return [];
    const ext = selectedEmail.aiExtractedData;
    if (!ext.operationType) return [];
    const syntheticDeal: Deal = {
      id: 'preview',
      title: selectedEmail.subject,
      contactName: selectedEmail.fromName,
      contactEmail: selectedEmail.fromEmail,
      contactPhone: ext.phone || '',
      company: ext.company || '',
      originType: 'proprietario',
      operationType: ext.operationType,
      assetClass: ext.assetClass || 'misto',
      stage: 'novo_lead',
      ticketValue: ext.ticketValue || 0,
      vgvOrAssetValue: ext.vgvOrAssetValue,
      ltvPct:
        ext.ticketValue && ext.vgvOrAssetValue
          ? Math.round((ext.ticketValue / ext.vgvOrAssetValue) * 100)
          : undefined,
      city: ext.city || '',
      state: ext.state || 'SP',
      region: ext.region || 'SP Capital',
      guaranteeType: ext.guaranteeType || '',
      targetRate: '',
      priority: selectedEmail.aiUrgency,
      nextAction: '',
      lastContactAt: selectedEmail.receivedAt,
      awaitingReply: true,
      summary: selectedEmail.aiSummary,
      teaserMarkdown: '',
      notes: '',
      createdAt: selectedEmail.receivedAt,
      updatedAt: selectedEmail.receivedAt,
    };
    return matchInvestorsForDeal(syntheticDeal, investors).slice(0, 3);
  }, [selectedEmail, investors]);

  async function handleSync() {
    setSyncing(true);
    try {
      await onSyncOutlook();
    } finally {
      setSyncing(false);
    }
  }

  async function handleConvert() {
    if (!selectedEmail) return;
    setConverting(true);
    try {
      const deal = await onConvertEmailToDeal(selectedEmail);
      onOpenDeal(deal);
    } finally {
      setConverting(false);
    }
  }

  async function handleSaveDraft() {
    if (!selectedEmail || !draftText.trim()) return;
    setSavingDraft(true);
    try {
      onUpdateEmail(selectedEmail.id, { aiDraftReply: draftText });
      await onSaveDraftToOutlook({
        emailId: selectedEmail.id,
        microsoftMessageId: selectedEmail.microsoftMessageId,
        toEmail: selectedEmail.fromEmail,
        subject: `Re: ${selectedEmail.subject}`,
        bodyText: draftText,
      });
    } finally {
      setSavingDraft(false);
    }
  }

  async function handleCopyDraft() {
    await navigator.clipboard.writeText(draftText);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  }

  async function handleSubmitManualEmail(e: FormEvent) {
    e.preventDefault();
    if (!pasteSubject.trim() && !pasteBody.trim()) return;
    setTriagingManual(true);
    try {
      const created = await onIngestManualEmail({
        fromName: pasteFromName.trim() || 'Remetente Externo',
        fromEmail: pasteFromEmail.trim() || 'cliente@empresa.com.br',
        subject: pasteSubject.trim() || '(Sem assunto)',
        bodyText: pasteBody.trim(),
      });
      if (created) {
        setSelectedId(created.id);
        setFilter('pendentes');
        setShowPasteModal(false);
        setPasteFromName('');
        setPasteFromEmail('');
        setPasteSubject('');
        setPasteBody('');
      }
    } finally {
      setTriagingManual(false);
    }
  }

  const linkedDeal = selectedEmail?.linkedDealId
    ? deals.find((d) => d.id === selectedEmail.linkedDealId)
    : undefined;

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-[#0a1d37]">Inbox Outlook • Triagem IA</h2>
            {integrationStatus.connected ? (
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                Conectado: {integrationStatus.connection?.email}
              </span>
            ) : (
              <button
                onClick={onGoIntegrations}
                className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full hover:bg-amber-100 cursor-pointer"
              >
                Outlook em Modo Preview • Conectar Microsoft 365 →
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Lê seus e-mails, identifica proprietários, incorporadores e leads do site, extrai ticket e gera rascunhos prontos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPasteModal(true)}
            className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-[#0a1d37] px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Colar E-mail para Triagem IA
          </button>
          <button
            onClick={handleSync}
            disabled={syncing}
            className="text-xs font-semibold bg-[#0a1d37] hover:bg-[#132c4f] text-white px-4 py-2 rounded-lg flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Sincronizando...' : 'Sincronizar Outlook'}
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            ['pendentes', `Pendentes (${emails.filter((e) => e.triageStatus === 'pendente').length})`],
            ['proprietario_credito', 'Proprietários / Crédito'],
            ['incorporador', 'Incorporadores'],
            ['lead_site', 'Leads do Site'],
            ['investidor', 'Investidores'],
            ['convertidos', 'Convertidos em Deal'],
            ['todos', 'Todos'],
          ] as Array<[FilterMode, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap transition cursor-pointer ${
              filter === key
                ? 'bg-[#0a1d37] text-white border-[#0a1d37]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Split Pane: List + AI Triage Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Email List */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 max-h-[72vh] overflow-y-auto">
          {filteredEmails.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Nenhum e-mail neste filtro.
            </div>
          ) : (
            filteredEmails.map((email) => {
              const badge = EMAIL_CLASSIFICATION_LABELS[email.aiClassification];
              const isSelected = selectedEmail?.id === email.id;
              return (
                <div
                  key={email.id}
                  onClick={() => {
                    setSelectedId(email.id);
                    if (!email.isRead) onUpdateEmail(email.id, { isRead: true });
                  }}
                  className={`p-4 cursor-pointer transition border-l-4 ${
                    isSelected
                      ? 'bg-[#0a1d37]/[0.04] border-l-[#c59b27]'
                      : 'border-l-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.badgeClass}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {formatRelativeDate(email.receivedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {!email.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#c59b27] shrink-0" />
                    )}
                    <h4 className="text-sm font-semibold text-slate-900 line-clamp-1">
                      {email.subject}
                    </h4>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center justify-between">
                    <span className="truncate">{email.fromName || email.fromEmail}</span>
                    {email.aiExtractedData.ticketValue && (
                      <span className="font-mono font-semibold text-[#0a1d37] ml-2 shrink-0">
                        {formatCurrencyBRL(email.aiExtractedData.ticketValue)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                    {email.aiSummary || email.bodyPreview}
                  </p>
                  {email.triageStatus === 'convertido_deal' && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      <Check className="w-3 h-3" /> Convertido em Operação
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Selected Email + AI Intelligence Panel */}
        <div className="lg:col-span-7 space-y-4">
          {!selectedEmail ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-sm text-slate-500">
              Selecione um e-mail na lista para ver a análise da IA e gerar rascunhos.
            </div>
          ) : (
            <>
              {/* AI Summary & Action Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="bg-[#0a1d37] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#c59b27] font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Triagem Inteligente Octis
                    </div>
                    <h3 className="text-base font-bold mt-0.5">{selectedEmail.subject}</h3>
                    <div className="text-xs text-slate-300 mt-0.5 flex items-center gap-2 flex-wrap">
                      <span>
                        De: <strong>{selectedEmail.fromName}</strong> &lt;{selectedEmail.fromEmail}
                        &gt;
                      </span>
                      {selectedEmail.hasAttachments && (
                        <span className="inline-flex items-center gap-1 text-[#c59b27]">
                          <Paperclip className="w-3 h-3" /> Possui anexos
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {linkedDeal ? (
                      <button
                        onClick={() => onOpenDeal(linkedDeal)}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
                      >
                        Abrir Operação
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={handleConvert}
                        disabled={converting}
                        className="bg-[#c59b27] hover:bg-[#ad851b] text-[#061224] text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <FilePlus2 className="w-4 h-4" />
                        {converting ? 'Criando...' : 'Criar Operação no Pipeline'}
                      </button>
                    )}
                    <button
                      onClick={() =>
                        onUpdateEmail(selectedEmail.id, { triageStatus: 'arquivado' })
                      }
                      title="Arquivar e-mail"
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Extracted Structured Data */}
                <div className="p-5 space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="text-xs font-bold text-[#0a1d37] mb-1">Resumo IA</div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {selectedEmail.aiSummary}
                    </p>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                        <div className="text-[10px] uppercase text-slate-400 font-semibold">
                          Ticket
                        </div>
                        <div className="text-sm font-bold text-[#0a1d37] tabular-nums">
                          {formatCurrencyBRL(selectedEmail.aiExtractedData.ticketValue)}
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                        <div className="text-[10px] uppercase text-slate-400 font-semibold">
                          Operação
                        </div>
                        <div className="text-xs font-semibold text-slate-800 mt-0.5">
                          {selectedEmail.aiExtractedData.operationType
                            ? OPERATION_SHORT_LABELS[selectedEmail.aiExtractedData.operationType]
                            : 'A confirmar'}
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                        <div className="text-[10px] uppercase text-slate-400 font-semibold">
                          Ativo
                        </div>
                        <div className="text-xs font-semibold text-slate-800 mt-0.5">
                          {selectedEmail.aiExtractedData.assetClass
                            ? ASSET_CLASS_LABELS[selectedEmail.aiExtractedData.assetClass]
                            : '—'}
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-lg p-2.5">
                        <div className="text-[10px] uppercase text-slate-400 font-semibold">
                          Localização
                        </div>
                        <div className="text-xs font-semibold text-slate-800 mt-0.5">
                          {selectedEmail.aiExtractedData.city
                            ? `${selectedEmail.aiExtractedData.city}/${selectedEmail.aiExtractedData.state || ''}`
                            : selectedEmail.aiExtractedData.region || 'A confirmar'}
                        </div>
                      </div>
                    </div>

                    {selectedEmail.aiExtractedData.missingInfo?.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200">
                        <div className="text-[11px] font-bold text-amber-800 mb-1">
                          Informações faltantes para qualificar:
                        </div>
                        <ul className="text-xs text-slate-600 space-y-1">
                          {selectedEmail.aiExtractedData.missingInfo.map((item, idx) => (
                            <li key={idx}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Preview Matched Investors right inside Inbox! */}
                  {previewMatches.length > 0 && (
                    <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 mb-2">
                        <Users className="w-4 h-4 text-emerald-700" />
                        Investidores da sua base compatíveis com esta demanda:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {previewMatches.map((m) => (
                          <div
                            key={m.investor.id}
                            className="bg-white border border-emerald-200/80 rounded-lg p-2.5"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-bold text-slate-900 truncate">
                                {m.investor.name}
                              </span>
                              <span className="text-[11px] font-bold text-emerald-700 font-mono">
                                {m.score}%
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {formatCurrencyBRL(m.investor.minTicket)} –{' '}
                              {formatCurrencyBRL(m.investor.maxTicket)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* AI Draft Reply Editor */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0a1d37]">
                        <Mail className="w-3.5 h-3.5 text-[#c59b27]" />
                        Rascunho de Resposta Sugerido (Editável)
                      </div>
                      {selectedEmail.outlookDraftId && (
                        <span className="text-[11px] font-semibold text-emerald-700">
                          ✓ Salvo nos Rascunhos do Outlook
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={8}
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      className="w-full p-4 text-sm text-slate-800 leading-relaxed focus:outline-none resize-y"
                    />
                    <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={handleCopyDraft}
                        className="text-xs font-semibold text-slate-700 hover:text-[#0a1d37] flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" /> Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copiar resposta
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleSaveDraft}
                        disabled={savingDraft}
                        className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {savingDraft
                          ? 'Salvando...'
                          : integrationStatus.connected
                          ? 'Salvar Rascunho no Outlook'
                          : 'Copiar / Salvar Rascunho'}
                      </button>
                    </div>
                  </div>

                  {/* Original Email Body */}
                  <details className="border border-slate-200 rounded-xl overflow-hidden">
                    <summary className="px-4 py-3 bg-slate-50 text-xs font-semibold text-slate-600 cursor-pointer hover:text-[#0a1d37]">
                      Ver e-mail original completo
                    </summary>
                    <div className="p-4 text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-white border-t border-slate-100">
                      {selectedEmail.bodyText}
                    </div>
                  </details>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal: Colar E-mail para Triagem IA */}
      {showPasteModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-200">
            <div className="bg-[#0a1d37] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#c59b27]" />
                <h3 className="text-sm font-bold">Importar / Colar E-mail do Outlook para Triagem IA</h3>
              </div>
              <button
                onClick={() => setShowPasteModal(false)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitManualEmail} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome do Remetente
                  </label>
                  <input
                    type="text"
                    required
                    value={pasteFromName}
                    onChange={(e) => setPasteFromName(e.target.value)}
                    placeholder="Ex: João Silva"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    E-mail do Remetente
                  </label>
                  <input
                    type="email"
                    required
                    value={pasteFromEmail}
                    onChange={(e) => setPasteFromEmail(e.target.value)}
                    placeholder="joao@incorporadora.com.br"
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assunto</label>
                <input
                  type="text"
                  required
                  value={pasteSubject}
                  onChange={(e) => setPasteSubject(e.target.value)}
                  placeholder="Ex: Solicitação de CRI R$ 20M — Loteamento em Sorocaba"
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Conteúdo do E-mail
                </label>
                <textarea
                  rows={6}
                  required
                  value={pasteBody}
                  onChange={(e) => setPasteBody(e.target.value)}
                  placeholder="Cole aqui o texto do e-mail recebido no Outlook..."
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasteModal(false)}
                  className="text-xs font-semibold text-slate-600 px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={triagingManual}
                  className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {triagingManual ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Analisando com IA...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#c59b27]" /> Classificar & Gerar Rascunho
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
