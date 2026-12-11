import { useState } from 'react';
import {
  Building2,
  CalendarCheck2,
  Inbox,
  KanbanSquare,
  LogOut,
  Settings2,
  Users,
} from 'lucide-react';
import { AuthGate } from './components/AuthGate';
import { DealDrawer } from './components/DealDrawer';
import { InboxView } from './components/InboxView';
import { IntegrationsView } from './components/IntegrationsView';
import { InvestorsView } from './components/InvestorsView';
import { MeuDiaView } from './components/MeuDiaView';
import { PipelineView } from './components/PipelineView';
import { useCrmStore } from './store/useCrmStore';
import type { ActiveTab } from './types/crm';

export default function App() {
  const store = useCrmStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('meu_dia');
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);

  if (!store.authReady) {
    return (
      <div className="min-h-screen bg-[#061224] text-white flex items-center justify-center text-sm">
        Carregando Octis CRM...
      </div>
    );
  }

  if (store.isSupabaseConfigured && !store.session) {
    return <AuthGate />;
  }

  const pendingEmailsCount = store.emails.filter(
    (e) => e.triageStatus === 'pendente' && e.aiClassification !== 'irrelevante'
  ).length;
  const pendingTasksCount = store.tasks.filter((t) => t.status === 'pendente').length;
  const selectedDeal = store.deals.find((d) => d.id === selectedDealId) || null;

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    icon: typeof CalendarCheck2;
    badge?: number;
  }> = [
    { id: 'meu_dia', label: 'Meu Dia', icon: CalendarCheck2, badge: pendingTasksCount || undefined },
    { id: 'inbox', label: 'Inbox Outlook', icon: Inbox, badge: pendingEmailsCount || undefined },
    { id: 'pipeline', label: 'Pipeline Deals', icon: KanbanSquare, badge: store.deals.length },
    { id: 'investidores', label: 'Investidores', icon: Users, badge: store.investors.length },
    { id: 'integracoes', label: 'Integrações', icon: Settings2 },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#061224] text-white flex flex-col shrink-0 border-r border-slate-800">
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#c59b27]/15 border border-[#c59b27]/50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#c59b27]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#c59b27] font-bold">
                Octis Real Estate
              </div>
              <div className="text-base font-bold leading-tight tracking-tight">Octis CRM</div>
            </div>
          </div>
        </div>

        <nav className="p-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0a1d37] text-white border border-[#c59b27]/40 shadow-xs'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${active ? 'text-[#c59b27]' : 'text-slate-400'}`} />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-[#c59b27] text-[#061224]'
                        : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Status */}
        <div className="hidden md:block p-4 border-t border-white/10 space-y-2.5">
          <div className="bg-white/5 rounded-xl p-3 text-[11px] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Outlook M365</span>
              <span
                className={`font-semibold ${
                  store.integrationStatus.connected ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {store.integrationStatus.connected ? 'Conectado' : 'Preview'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Banco</span>
              <span className="font-semibold text-slate-200">
                {store.isSupabaseConfigured ? 'Supabase Cloud' : 'Local Storage'}
              </span>
            </div>
          </div>

          {store.isSupabaseConfigured && store.session && (
            <button
              onClick={store.signOut}
              className="w-full text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 py-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sair ({store.session.user.email})
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
        {store.loadingData ? (
          <div className="py-20 text-center text-sm text-slate-500">
            Sincronizando dados do Supabase...
          </div>
        ) : (
          <>
            {activeTab === 'meu_dia' && (
              <MeuDiaView
                deals={store.deals}
                investors={store.investors}
                emails={store.emails}
                tasks={store.tasks}
                onToggleTask={store.toggleTask}
                onCreateTask={store.createTask}
                onOpenDeal={(deal) => setSelectedDealId(deal.id)}
                onNavigate={setActiveTab}
                onSelectEmailAndGoInbox={(emailId) => {
                  setSelectedEmailId(emailId);
                  setActiveTab('inbox');
                }}
              />
            )}

            {activeTab === 'inbox' && (
              <InboxView
                emails={store.emails}
                deals={store.deals}
                investors={store.investors}
                integrationStatus={store.integrationStatus}
                initialSelectedEmailId={selectedEmailId}
                onSyncOutlook={store.syncOutlookInbox}
                onIngestManualEmail={store.ingestManualEmail}
                onConvertEmailToDeal={store.convertEmailToDeal}
                onUpdateEmail={store.updateEmail}
                onSaveDraftToOutlook={store.saveDraftToOutlook}
                onOpenDeal={(deal) => setSelectedDealId(deal.id)}
                onGoIntegrations={() => setActiveTab('integracoes')}
              />
            )}

            {activeTab === 'pipeline' && (
              <PipelineView
                deals={store.deals}
                investors={store.investors}
                onOpenDeal={(deal) => setSelectedDealId(deal.id)}
                onMoveStage={store.moveDealStage}
                onCreateDeal={store.createDeal}
              />
            )}

            {activeTab === 'investidores' && (
              <InvestorsView
                investors={store.investors}
                deals={store.deals}
                onCreateInvestor={store.createInvestor}
                onUpdateInvestor={store.updateInvestor}
                onDeleteInvestor={store.deleteInvestor}
                onOpenDeal={(deal) => setSelectedDealId(deal.id)}
              />
            )}

            {activeTab === 'integracoes' && (
              <IntegrationsView
                integrationStatus={store.integrationStatus}
                deals={store.deals}
                investors={store.investors}
                emails={store.emails}
                tasks={store.tasks}
                onConnectOutlook={store.connectOutlook}
                onRefreshStatus={store.refreshIntegrationStatus}
                onSeedDemoData={store.seedDemoDataIntoSupabase}
              />
            )}
          </>
        )}
      </main>

      {/* Global Deal Detail Drawer (accessible from Meu Dia, Inbox, Pipeline & Investors) */}
      <DealDrawer
        deal={selectedDeal}
        investors={store.investors}
        matches={store.matches}
        integrationStatus={store.integrationStatus}
        onClose={() => setSelectedDealId(null)}
        onUpdateDeal={store.updateDeal}
        onDeleteDeal={store.deleteDeal}
        onUpsertMatch={store.upsertDealMatch}
        onGenerateTeaser={store.generateDealTeaser}
        onSaveDraftToOutlook={store.saveDraftToOutlook}
      />

      {/* Toast Notification */}
      {store.toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-xs font-semibold border max-w-md ${
            store.toast.type === 'error'
              ? 'bg-rose-900 text-white border-rose-700'
              : store.toast.type === 'info'
              ? 'bg-[#0a1d37] text-white border-[#c59b27]/50'
              : 'bg-emerald-900 text-white border-emerald-700'
          }`}
        >
          {store.toast.message}
        </div>
      )}
    </div>
  );
}
