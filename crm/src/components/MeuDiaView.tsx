import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  Inbox,
  Plus,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  EMAIL_CLASSIFICATION_LABELS,
  formatCurrencyBRL,
  formatRelativeDate,
  formatShortDate,
  getTodayIsoDate,
  OPERATION_SHORT_LABELS,
  TASK_TYPE_LABELS,
} from '../lib/constants';
import { matchInvestorsForDeal } from '../lib/matching';
import type {
  ActiveTab,
  Deal,
  EmailItem,
  Investor,
  PriorityLevel,
  TaskItem,
  TaskType,
} from '../types/crm';

interface MeuDiaViewProps {
  deals: Deal[];
  investors: Investor[];
  emails: EmailItem[];
  tasks: TaskItem[];
  onToggleTask: (id: string) => void;
  onCreateTask: (task: Omit<TaskItem, 'id' | 'createdAt' | 'status'>) => void;
  onOpenDeal: (deal: Deal) => void;
  onNavigate: (tab: ActiveTab) => void;
  onSelectEmailAndGoInbox: (emailId: string) => void;
}

export function MeuDiaView({
  deals,
  investors,
  emails,
  tasks,
  onToggleTask,
  onCreateTask,
  onOpenDeal,
  onNavigate,
  onSelectEmailAndGoInbox,
}: MeuDiaViewProps) {
  const today = getTodayIsoDate();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskType, setNewTaskType] = useState<TaskType>('follow_up');
  const [newTaskPriority, setNewTaskPriority] = useState<PriorityLevel>('alta');
  const [newTaskDealId, setNewTaskDealId] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);

  const pendingEmails = emails.filter(
    (e) => e.triageStatus === 'pendente' && e.aiClassification !== 'irrelevante'
  );
  const pendingTasks = tasks.filter((t) => t.status === 'pendente');
  const overdueTasks = pendingTasks.filter((t) => t.dueDate < today);
  const todayTasks = pendingTasks.filter((t) => t.dueDate === today);
  const upcomingTasks = pendingTasks.filter((t) => t.dueDate > today);
  const completedTasks = tasks.filter((t) => t.status === 'concluida');

  const activeDeals = deals.filter((d) => d.stage !== 'fechado' && d.stage !== 'perdido');
  const pipelineVolume = activeDeals.reduce((acc, d) => acc + (d.ticketValue || 0), 0);
  const dealsAwaitingReply = activeDeals.filter((d) => d.awaitingReply);

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  })();

  const todayFormatted = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });

  function handleQuickTask(e: FormEvent) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onCreateTask({
      title: newTaskTitle.trim(),
      description: '',
      dueDate: today,
      priority: newTaskPriority,
      taskType: newTaskType,
      dealId: newTaskDealId || undefined,
    });
    setNewTaskTitle('');
    setNewTaskDealId('');
  }

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <div className="bg-[#0a1d37] text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-72 h-72 bg-[#c59b27]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#c59b27] font-semibold mb-1">
              Cockpit Diário • {todayFormatted}
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              {greeting}, aqui está a prioridade da Octis hoje.
            </h2>
            <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
              Você tem{' '}
              <strong className="text-white">{pendingEmails.length} e-mails</strong> aguardando
              triagem no Outlook,{' '}
              <strong className="text-white">
                {overdueTasks.length + todayTasks.length} ações
              </strong>{' '}
              para hoje e{' '}
              <strong className="text-[#c59b27]">{formatCurrencyBRL(pipelineVolume)}</strong> em
              operações ativas no pipeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('inbox')}
              className="bg-[#c59b27] hover:bg-[#ad851b] text-[#061224] font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition cursor-pointer"
            >
              <Inbox className="w-4 h-4" />
              Triar E-mails ({pendingEmails.length})
            </button>
            <button
              onClick={() => onNavigate('pipeline')}
              className="bg-white/10 hover:bg-white/15 text-white font-medium text-xs px-4 py-2.5 rounded-lg border border-white/15 flex items-center gap-2 transition cursor-pointer"
            >
              Abrir Pipeline
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigate('inbox')}
          className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#c59b27] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>E-mails sem Triagem</span>
            <Inbox className="w-4 h-4 text-[#c59b27]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0a1d37] tabular-nums">
              {pendingEmails.length}
            </span>
            <span className="text-xs text-amber-700 font-medium">
              {pendingEmails.filter((e) => e.aiUrgency === 'alta').length} alta urgência
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Ações Hoje / Atrasadas</span>
            <CalendarClock className="w-4 h-4 text-rose-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0a1d37] tabular-nums">
              {overdueTasks.length + todayTasks.length}
            </span>
            {overdueTasks.length > 0 ? (
              <span className="text-xs text-rose-600 font-semibold">
                {overdueTasks.length} atrasada(s)
              </span>
            ) : (
              <span className="text-xs text-emerald-600 font-medium">Em dia</span>
            )}
          </div>
        </div>

        <div
          onClick={() => onNavigate('pipeline')}
          className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0a1d37] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Volume Ativo em Pipeline</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0a1d37] tabular-nums">
              {formatCurrencyBRL(pipelineVolume)}
            </span>
            <span className="text-xs text-slate-500">{activeDeals.length} operações</span>
          </div>
        </div>

        <div
          onClick={() => onNavigate('investidores')}
          className="bg-white rounded-xl border border-slate-200 p-4 hover:border-[#0a1d37] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Investidores Ativos</span>
            <Users className="w-4 h-4 text-[#0a1d37]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0a1d37] tabular-nums">
              {investors.filter((i) => i.status !== 'pausado').length}
            </span>
            <span className="text-xs text-slate-500">de {investors.length} cadastrados</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Tasks & Follow-ups */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0a1d37]">Agenda & Follow-ups</h3>
                <p className="text-xs text-slate-500">
                  Organize retornos de proprietários, incorporadores e envios de teaser.
                </p>
              </div>
              <button
                onClick={() => setShowCompleted((v) => !v)}
                className="text-xs font-medium text-slate-500 hover:text-[#0a1d37] cursor-pointer"
              >
                {showCompleted
                  ? 'Ocultar concluídas'
                  : `Ver concluídas (${completedTasks.length})`}
              </button>
            </div>

            {/* Quick Add Task */}
            <form
              onSubmit={handleQuickTask}
              className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex flex-col sm:flex-row gap-2"
            >
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Adicionar tarefa ou follow-up para hoje..."
                className="flex-1 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0a1d37]"
              />
              <select
                value={newTaskType}
                onChange={(e) => setNewTaskType(e.target.value as TaskType)}
                className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700"
              >
                {Object.entries(TASK_TYPE_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                value={newTaskDealId}
                onChange={(e) => setNewTaskDealId(e.target.value)}
                className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 max-w-[160px]"
              >
                <option value="">Sem operação</option>
                {activeDeals.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.company || d.title}
                  </option>
                ))}
              </select>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as PriorityLevel)}
                className="text-xs bg-white border border-slate-200 rounded-lg px-2 py-2 text-slate-700"
              >
                <option value="alta">Alta</option>
                <option value="media">Média</option>
                <option value="baixa">Baixa</option>
              </select>
              <button
                type="submit"
                className="bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold px-3.5 py-2 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                Criar
              </button>
            </form>

            {/* Task List */}
            <div className="divide-y divide-slate-100">
              {[...overdueTasks, ...todayTasks, ...upcomingTasks].length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Nenhuma tarefa pendente. Excelente ritmo!
                </div>
              ) : (
                [...overdueTasks, ...todayTasks, ...upcomingTasks].map((task) => {
                  const isOverdue = task.dueDate < today;
                  const isToday = task.dueDate === today;
                  const linkedDeal = deals.find((d) => d.id === task.dealId);

                  return (
                    <div
                      key={task.id}
                      className="px-5 py-3.5 flex items-start gap-3 hover:bg-slate-50/70 transition"
                    >
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className="mt-0.5 text-slate-400 hover:text-emerald-600 transition cursor-pointer"
                        title="Marcar como concluída"
                      >
                        <Circle className="w-5 h-5" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-slate-900">{task.title}</span>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border ${
                              isOverdue
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : isToday
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            {isOverdue
                              ? `Atrasada (${formatShortDate(task.dueDate)})`
                              : isToday
                              ? 'Hoje'
                              : formatShortDate(task.dueDate)}
                          </span>
                          <span className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                            {TASK_TYPE_LABELS[task.taskType]}
                          </span>
                        </div>
                        {task.description && (
                          <p className="text-xs text-slate-500 mt-1">{task.description}</p>
                        )}
                        {linkedDeal && (
                          <button
                            onClick={() => onOpenDeal(linkedDeal)}
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0a1d37] hover:text-[#c59b27] transition cursor-pointer"
                          >
                            <span>
                              {OPERATION_SHORT_LABELS[linkedDeal.operationType]} •{' '}
                              {linkedDeal.company || linkedDeal.title} (
                              {formatCurrencyBRL(linkedDeal.ticketValue)})
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {showCompleted &&
                completedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="px-5 py-3 flex items-center gap-3 bg-slate-50/50 opacity-70"
                  >
                    <button
                      onClick={() => onToggleTask(task.id)}
                      className="text-emerald-600 cursor-pointer"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <span className="text-sm line-through text-slate-500">{task.title}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Deals needing attention */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500" />
                <h3 className="text-sm font-bold text-[#0a1d37]">
                  Radar de Operações (Sem Resposta / Matching Pronto)
                </h3>
              </div>
              <span className="text-xs text-slate-500">{dealsAwaitingReply.length} pendentes</span>
            </div>
            <div className="divide-y divide-slate-100">
              {activeDeals.slice(0, 4).map((deal) => {
                const matches = matchInvestorsForDeal(deal, investors);
                const topMatches = matches.filter((m) => m.score >= 70);
                return (
                  <div
                    key={deal.id}
                    onClick={() => onOpenDeal(deal)}
                    className="px-5 py-3.5 hover:bg-slate-50 transition cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-slate-900 truncate">
                          {deal.title}
                        </span>
                        {deal.awaitingReply && (
                          <span className="text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-full">
                            Aguardando retorno
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[#0a1d37] tabular-nums">
                          {formatCurrencyBRL(deal.ticketValue)}
                        </span>
                        <span>•</span>
                        <span>{deal.nextAction || 'Definir próximo passo'}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {topMatches.length > 0 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                          <Sparkles className="w-3 h-3" />
                          {topMatches.length} investidor(es)
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Ver deal →</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Incoming Outlook AI Triage Feed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0a1d37] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#c59b27]" />
                  Novas Demandas no Outlook
                </h3>
                <p className="text-xs text-slate-500">
                  Classificadas automaticamente por IA para triagem rápida.
                </p>
              </div>
              <button
                onClick={() => onNavigate('inbox')}
                className="text-xs font-semibold text-[#0a1d37] hover:text-[#c59b27] cursor-pointer"
              >
                Ver tudo →
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {pendingEmails.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Inbox zerada! Todos os e-mails relevantes foram triados.
                </div>
              ) : (
                pendingEmails.slice(0, 5).map((email) => {
                  const badge = EMAIL_CLASSIFICATION_LABELS[email.aiClassification];
                  return (
                    <div
                      key={email.id}
                      onClick={() => onSelectEmailAndGoInbox(email.id)}
                      className="p-4 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatRelativeDate(email.receivedAt)}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 line-clamp-1">
                        {email.subject}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {email.fromName || email.fromEmail}
                        {email.aiExtractedData.ticketValue
                          ? ` • ${formatCurrencyBRL(email.aiExtractedData.ticketValue)}`
                          : ''}
                      </div>
                      <p className="text-xs text-slate-600 mt-2 bg-slate-50 border border-slate-100 rounded-lg p-2.5 leading-relaxed">
                        {email.aiSummary}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[#0a1d37]">
                        <span className="truncate pr-2">→ {email.aiSuggestedAction}</span>
                        <span className="text-[#c59b27] shrink-0">Abrir</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
