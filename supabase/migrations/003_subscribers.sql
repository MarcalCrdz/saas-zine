-- ============================================================
-- 003_subscribers.sql
-- Tabela de assinantes por criador
-- ============================================================

create table if not exists public.subscribers (
  id            uuid primary key default gen_random_uuid(),
  creator_id    uuid not null references public.creators(id) on delete cascade,
  email         text not null,
  confirmed     boolean not null default false,
  confirm_token text unique default gen_random_uuid()::text,  -- token para double opt-in
  subscribed_at timestamptz not null default now(),
  unique(creator_id, email)
);

-- RLS
alter table public.subscribers enable row level security;

-- Criador pode ler seus assinantes (dashboard)
create policy "subscribers: criador lê os seus"
  on public.subscribers for select
  using (auth.uid() = creator_id);

-- Anon pode inserir (formulário de assinatura pública) — via service role na Edge Function
-- A Edge Function usa service role key, então não precisa de policy para insert anon

-- Index para busca por creator_id
create index subscribers_creator_id_idx on public.subscribers(creator_id);
create index subscribers_confirm_token_idx on public.subscribers(confirm_token);
