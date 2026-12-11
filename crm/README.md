# Octis CRM — Originação, Crédito Imobiliário & Matching de Investidores

CRM institucional desenvolvido sob medida para a **Octis Real Estate**, pronto para rodar localmente ou em produção em `crm.octis.com.br` (Cloudflare Pages + Supabase + Microsoft 365 Graph API + Gemini AI).

## Funcionalidades

1. **Meu Dia (Cockpit Diário)**: Prioridades de hoje, tarefas vencidas, alertas de e-mails sem resposta e resumo de volume ativo no pipeline.
2. **Inbox Outlook + IA**: Conexão oficial via Microsoft Graph API (`@octis.com.br`), leitura de e-mails, classificação automática (Proprietário solicitando crédito, Incorporador, Lead do site, Investidor), extração de dados estruturados (ticket, tipo de operação, ativo, cidade, garantias, lacunas de informação), conversão em operação com 1 clique e geração/salvamento de rascunho de resposta direto no Outlook.
3. **Pipeline Kanban Octis**: Estágios pensados para originação imobiliária (`Novo Lead` → `Triagem` → `Documentação & Teaser` → `Matching & Roadshow` → `Term Sheet & DD` → `Fechado`) cobrindo CRI Obras, CRI Recebíveis, Sale & Leaseback, Built to Suit, Equity/Permuta, Compra & Venda e Locação.
4. **Investidores & Motor de Matching Automático**: Cadastro de FIIs, Securitizadoras, Fundos de Crédito, Private Equity e Family Offices com tese completa (ticket mínimo/máximo, tipos de operação, classes de ativo, regiões, LTV máximo, taxa alvo). Calcula automaticamente a aderência (0–100%) de cada investidor para cada deal e vice-versa, com controle de roadshow.
5. **Gerador de Blind Teaser**: Gera resumos executivos (confidencial/blind ou completo) prontos para envio aos investidores compatíveis, com opção de criar rascunho direto no Outlook.

---

## Como Rodar Localmente

```bash
cd crm
npm install
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3001`.

> Sem configurar Supabase ou Outlook, o CRM abre imediatamente em **Modo Local / Demonstração** (com persistência no `localStorage` e dados realistas da Octis) para você testar todo o fluxo hoje mesmo.

---

## Configuração para Produção (`crm.octis.com.br`)

### 1. Supabase (Banco de Dados + Login)
1. Crie um projeto em [supabase.com](https://supabase.com).
2. Abra o **SQL Editor** e execute o arquivo [`supabase/migrations/001_initial_schema.sql`](./supabase/migrations/001_initial_schema.sql).
3. Em **Authentication → Users**, crie seu usuário (`contato@octis.com.br` ou seu e-mail pessoal) ou habilite login por e-mail/senha.
4. Copie `Project URL`, `anon public key` e `service_role key` para as variáveis de ambiente.

### 2. Microsoft 365 / Outlook (Microsoft Graph API)
1. Acesse [portal.azure.com](https://portal.azure.com) → **Microsoft Entra ID** → **App registrations** → **New registration**.
2. Nome: `Octis CRM`.
3. **Supported account types**: *Accounts in this organizational directory only* (para seu tenant `@octis.com.br`) ou *Multitenant*.
4. **Redirect URI (Web)**:
   - Local: `http://localhost:3001/api/outlook/callback`
   - Produção: `https://crm.octis.com.br/api/outlook/callback`
5. Em **API permissions** → **Add a permission** → **Microsoft Graph** → **Delegated permissions**, adicione:
   - `User.Read`
   - `Mail.Read`
   - `Mail.ReadWrite`
   - `offline_access`
6. Em **Certificates & secrets**, crie um **New client secret** e salve o `Value` em `MICROSOFT_CLIENT_SECRET`.
7. Copie `Application (client) ID` (`MICROSOFT_CLIENT_ID`) e `Directory (tenant) ID` (`MICROSOFT_TENANT_ID`).

### 3. Gemini AI
1. Gere uma chave gratuita/paga em [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Configure `GEMINI_API_KEY`.

### 4. Deploy no Cloudflare Pages (`crm.octis.com.br`)
1. Conecte o repositório no **Cloudflare Pages** com **Root directory**: `crm`.
2. **Build command**: `npm run build` | **Build output directory**: `dist`.
3. Adicione o domínio customizado `crm.octis.com.br`.
4. Configure todas as variáveis de `.env.example` em **Settings → Environment variables**.
