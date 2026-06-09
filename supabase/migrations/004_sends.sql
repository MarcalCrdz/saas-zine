-- ============================================================
-- 004_sends.sql
-- Tabela de envios por edição (analytics)
-- ============================================================

create table if not exists public.sends (
  id            uuid primary key default gen_random_uuid(),
  zine_id       uuid not null references public.zines(id) on delete cascade,
  subscriber_id uuid not null references public.subscribers(id) on delete cascade,
  sent_at       timestamptz not null default now(),
  opened_at     timestamptz,          -- preenchido pelo pixel de rastreamento
  clicked_at    timestamptz,          -- preenchido pelo redirect de clique
  unique(zine_id, subscriber_id)
);

-- RLS
alter table public.sends enable row level security;

-- Criador vê os envios das suas edições (via join)
create policy "sends: criador lê os seus"
  on public.sends for select
  using (
    exists (
      select 1 from public.zines z
      where z.id = sends.zine_id
        and z.creator_id = auth.uid()
    )
  );

-- Indexes
create index sends_zine_id_idx on public.sends(zine_id);
create index sends_subscriber_id_idx on public.sends(subscriber_id);
