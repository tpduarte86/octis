import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Mail,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Deal, EmailItem, IntegrationStatus, Investor, TaskItem } from '../types/crm';

interface IntegrationsViewProps {
  integrationStatus: IntegrationStatus;
  deals: Deal[];
  investors: Investor[];
  emails: EmailItem[];
  tasks: TaskItem[];
  onConnectOutlook: () => void;
  onRefreshStatus: () => void;
  onSeedDemoData: () => void;
}

export function IntegrationsView({
  integrationStatus,
  deals,
  investors,
  emails,
  tasks,
  onConnectOutlook,
  onRefreshStatus,
  onSeedDemoData,
}: IntegrationsViewProps) {
  const [copiedUri, setCopiedUri] = useState(false);

  async function copyRedirectUri() {
    await navigator.clipboard.writeText(integrationStatus.redirectUri);
    setCopiedUri(true);
    setTimeout(() => setCopiedUri(false), 2000);
  }

  function exportJsonBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      deals,
      investors,
      emails,
      tasks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `octis-crm-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0a1d37]">
            Integrações, Outlook Microsoft 365 & Nuvem
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Conecte sua caixa corporativa (@octis.com.br), banco de dados Supabase e IA Gemini para rodar em crm.octis.com.br.
          </p>
        </div>
        <button
          onClick={onRefreshStatus}
          className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer self-start"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reverificar Status
        </button>
      </div>

      {/* 3 Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Microsoft 365 / Outlook */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center">
                <Mail className="w-5 h-5 text-sky-700" />
              </div>
              {integrationStatus.connected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Conectado
                </span>
              ) : integrationStatus.microsoftConfigured ? (
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  Pronto para Login
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
                  <XCircle className="w-3.5 h-3.5" /> Pendente chaves
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-[#0a1d37]">Microsoft 365 / Outlook</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Lê sua caixa de entrada corporativa via Microsoft Graph API e cria rascunhos de resposta e teasers direto nos seus Rascunhos.
            </p>
            {integrationStatus.connection && (
              <div className="mt-3 text-xs bg-emerald-50 text-emerald-900 rounded-lg p-2.5 font-medium">
                {integrationStatus.connection.email}
              </div>
            )}
          </div>
          <button
            onClick={onConnectOutlook}
            className="mt-4 w-full bg-[#0a1d37] hover:bg-[#132c4f] text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {integrationStatus.connected ? 'Reconectar Conta Microsoft' : 'Conectar Outlook (@octis.com.br)'}
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Supabase */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <Database className="w-5 h-5 text-emerald-700" />
              </div>
              {integrationStatus.supabaseConfigured ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ativo na Nuvem
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  Modo Local (Browser)
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-[#0a1d37]">Supabase (PostgreSQL + Auth)</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Armazena operações, investidores, roadshow, tarefas e tokens OAuth com segurança Row-Level Security (RLS).
            </p>
          </div>
          <div className="mt-4 text-[11px] font-mono bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-600">
            SQL pronto em:<br />
            <strong className="text-[#0a1d37]">crm/supabase/migrations/001_initial_schema.sql</strong>
          </div>
        </div>

        {/* Gemini AI */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#c59b27]" />
              </div>
              {integrationStatus.geminiConfigured ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Gemini Ativo
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  Modo Analítico Local
                </span>
              )}
            </div>
            <h3 className="text-sm font-bold text-[#0a1d37]">Gemini AI (Triagem & Teasers)</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Classifica cada e-mail, extrai ticket/LTV/garantias, redige respostas no tom da Octis e escreve Blind Teasers institucionais.
            </p>
          </div>
          <div className="mt-4 text-[11px] font-mono bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-600">
            Variável server-side:<br />
            <strong className="text-[#0a1d37]">GEMINI_API_KEY</strong>
          </div>
        </div>
      </div>

      {/* Step-by-Step Azure Entra ID Guide */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-[#0a1d37]">
          Passo a passo: Conectar seu Microsoft 365 (@octis.com.br) em 5 minutos
        </h3>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Redirect URI para cadastrar no Azure Entra ID
            </div>
            <code className="text-xs font-mono font-bold text-[#0a1d37] break-all">
              {integrationStatus.redirectUri}
            </code>
          </div>
          <button
            onClick={copyRedirectUri}
            className="text-xs font-semibold bg-white border border-slate-300 hover:border-[#0a1d37] px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            {copiedUri ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Copiado
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copiar URI
              </>
            )}
          </button>
        </div>

        <ol className="text-xs text-slate-700 space-y-2.5 list-decimal list-inside leading-relaxed">
          <li>
            Acesse <strong>portal.azure.com</strong> → <strong>Microsoft Entra ID</strong> →{' '}
            <strong>App registrations</strong> → <strong>New registration</strong> (nome:{' '}
            <code>Octis CRM</code>).
          </li>
          <li>
            Em <strong>Redirect URI (Web)</strong>, cole a URI acima (e em produção adicione{' '}
            <code>https://crm.octis.com.br/api/outlook/callback</code>).
          </li>
          <li>
            Em <strong>API permissions</strong> → <strong>Microsoft Graph</strong> →{' '}
            <strong>Delegated permissions</strong>, adicione: <code>User.Read</code>,{' '}
            <code>Mail.Read</code>, <code>Mail.ReadWrite</code> e <code>offline_access</code>.
          </li>
          <li>
            Em <strong>Certificates & secrets</strong>, crie um <em>Client Secret</em> e salve os
            valores em <code>crm/.env.local</code> (local) ou no{' '}
            <strong>Cloudflare Pages Dashboard</strong> (produção).
          </li>
          <li>
            Reinicie o servidor e clique em <strong>Conectar Outlook (@octis.com.br)</strong> acima.
          </li>
        </ol>
      </div>

      {/* Data Tools */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#0a1d37]">Backup & Dados Iniciais</h3>
          <p className="text-xs text-slate-500">
            Exporte seus dados em JSON ou carregue exemplos realistas da Octis para testar o fluxo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportJsonBackup}
            className="text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-[#0a1d37] px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar Backup JSON
          </button>
          <button
            onClick={onSeedDemoData}
            className="text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-3.5 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Carregar Dados de Exemplo Octis
          </button>
        </div>
      </div>
    </div>
  );
}
