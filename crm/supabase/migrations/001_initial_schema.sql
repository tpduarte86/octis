-- =============================================================================
-- OCTIS CRM — Schema Inicial (Supabase / PostgreSQL)
-- Execute este script no SQL Editor do seu projeto Supabase.
-- =============================================================================

create extension if not exists "pgcrypto";

-- Função auxiliar para atualizar updated_at automaticamente
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. Conexões Microsoft 365 / Outlook (tokens gerenciados pelo backend)
-- -----------------------------------------------------------------------------
create table if not exists public.outlook_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade unique,
  microsoft_email text not null,
  display_name text,
  tenant_id text,
  access_token text not null,
  refresh_token text,
  expires_at timestamptz not null,
  last_sync_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

alter table public.outlook_connections enable row level security;

-- Usuário só lê metadados da própria conexão; escrita de tokens ocorre via service role
create policy "Users can view own outlook connection"
  on public.outlook_connections for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can delete own outlook connection"
  on public.outlook_connections for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create trigger set_outlook_connections_updated_at
  before update on public.outlook_connections
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 2. Operações / Leads (Pipeline de Originação Imobiliária)
-- -----------------------------------------------------------------------------
create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  contact_name text not null,
  contact_email text not null default '',
  contact_phone text not null default '',
  company text not null default '',
  origin_type text not null default 'proprietario'
    check (origin_type in ('proprietario', 'incorporador', 'lead_site', 'corretor_parceiro', 'investidor', 'outro')),
  operation_type text not null default 'cri_obras'
    check (operation_type in (
      'cri_obras', 'cri_recebiveis', 'sale_leaseback', 'built_to_suit',
      'equity_permuta', 'compra_venda', 'locacao_corporativa', 'locacao_logistica',
      'renegociacao', 'outro'
    )),
  asset_class text not null default 'residencial'
    check (asset_class in (
      'residencial', 'loteamento', 'galpao_logistico', 'escritorio_corporativo',
      'industrial', 'varejo_renda', 'terreno_gleba', 'hospital_educacao', 'misto'
    )),
  stage text not null default 'novo_lead'
    check (stage in (
      'novo_lead', 'triagem', 'documentacao_teaser',
      'matching_roadshow', 'term_sheet_dd', 'fechado', 'perdido'
    )),
  ticket_value numeric(16, 2) not null default 0,
  vgv_or_asset_value numeric(16, 2),
  ltv_pct numeric(5, 2),
  city text not null default '',
  state text not null default 'SP',
  region text not null default 'SP Capital',
  guarantee_type text not null default '',
  target_rate text not null default '',
  priority text not null default 'media' check (priority in ('alta', 'media', 'baixa')),
  next_action text not null default '',
  next_action_date date,
  last_contact_at timestamptz not null default timezone('utc'::text, now()),
  awaiting_reply boolean not null default false,
  summary text not null default '',
  teaser_markdown text not null default '',
  source_email_id text,
  notes text not null default '',
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists deals_user_stage_idx on public.deals(user_id, stage);
alter table public.deals enable row level security;

create policy "Users manage own deals"
  on public.deals for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger set_deals_updated_at
  before update on public.deals
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 3. Investidores, Securitizadoras e Fundos (Teses de Investimento)
-- -----------------------------------------------------------------------------
create table if not exists public.investors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  investor_type text not null default 'fii'
    check (investor_type in (
      'fii', 'securitizadora', 'fundo_credito', 'private_equity',
      'family_office', 'incorporadora_parceira', 'banco_gestora'
    )),
  contact_name text not null default '',
  contact_role text not null default '',
  contact_email text not null default '',
  contact_phone text not null default '',
  min_ticket numeric(16, 2) not null default 5000000,
  max_ticket numeric(16, 2) not null default 100000000,
  operation_types text[] not null default '{}',
  asset_classes text[] not null default '{}',
  target_regions text[] not null default '{Brasil}',
  max_ltv_pct numeric(5, 2) default 65,
  min_rate_desc text not null default '',
  guarantee_requirements text not null default '',
  thesis_notes text not null default '',
  status text not null default 'ativo' check (status in ('ativo', 'pausado', 'em_captacao')),
  last_interaction_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists investors_user_status_idx on public.investors(user_id, status);
alter table public.investors enable row level security;

create policy "Users manage own investors"
  on public.investors for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger set_investors_updated_at
  before update on public.investors
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 4. Roadshow / Apresentações Deal <-> Investidor
-- -----------------------------------------------------------------------------
create table if not exists public.deal_investor_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  deal_id uuid not null references public.deals(id) on delete cascade,
  investor_id uuid not null references public.investors(id) on delete cascade,
  status text not null default 'sugerido'
    check (status in ('sugerido', 'teaser_enviado', 'em_analise', 'comite', 'term_sheet', 'recusado')),
  feedback text not null default '',
  sent_at timestamptz,
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (deal_id, investor_id)
);

create index if not exists deal_investor_matches_user_idx on public.deal_investor_matches(user_id);
alter table public.deal_investor_matches enable row level security;

create policy "Users manage own deal matches"
  on public.deal_investor_matches for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger set_deal_investor_matches_updated_at
  before update on public.deal_investor_matches
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 5. E-mails Outlook Triados por IA
-- -----------------------------------------------------------------------------
create table if not exists public.emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  microsoft_message_id text,
  conversation_id text,
  subject text not null,
  from_name text not null default '',
  from_email text not null,
  received_at timestamptz not null default timezone('utc'::text, now()),
  body_preview text not null default '',
  body_text text not null default '',
  has_attachments boolean not null default false,
  is_read boolean not null default false,
  ai_classification text not null default 'proprietario_credito'
    check (ai_classification in (
      'proprietario_credito', 'incorporador', 'lead_site',
      'investidor', 'cliente_ativo', 'irrelevante'
    )),
  ai_urgency text not null default 'media' check (ai_urgency in ('alta', 'media', 'baixa')),
  ai_summary text not null default '',
  ai_extracted_data jsonb not null default '{}'::jsonb,
  ai_suggested_action text not null default '',
  ai_draft_reply text not null default '',
  triage_status text not null default 'pendente'
    check (triage_status in ('pendente', 'convertido_deal', 'vinculado', 'arquivado')),
  linked_deal_id uuid references public.deals(id) on delete set null,
  linked_investor_id uuid references public.investors(id) on delete set null,
  outlook_draft_id text,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (user_id, microsoft_message_id)
);

create index if not exists emails_user_triage_idx on public.emails(user_id, triage_status, received_at desc);
alter table public.emails enable row level security;

create policy "Users manage own emails"
  on public.emails for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger set_emails_updated_at
  before update on public.emails
  for each row execute function public.handle_updated_at();

-- -----------------------------------------------------------------------------
-- 6. Tarefas & Follow-ups (Organização do Dia a Dia)
-- -----------------------------------------------------------------------------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  due_date date not null default current_date,
  priority text not null default 'media' check (priority in ('alta', 'media', 'baixa')),
  status text not null default 'pendente' check (status in ('pendente', 'concluida')),
  task_type text not null default 'follow_up'
    check (task_type in ('follow_up', 'responder_email', 'enviar_teaser', 'reuniao', 'analise_doc', 'outro')),
  deal_id uuid references public.deals(id) on delete set null,
  investor_id uuid references public.investors(id) on delete set null,
  email_id uuid references public.emails(id) on delete set null,
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists tasks_user_due_idx on public.tasks(user_id, status, due_date);
alter table public.tasks enable row level security;

create policy "Users manage own tasks"
  on public.tasks for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger set_tasks_updated_at
  before update on public.tasks
  for each row execute function public.handle_updated_at();
