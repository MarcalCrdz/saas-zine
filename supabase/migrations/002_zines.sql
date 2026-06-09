-- ============================================================
-- 002_zines.sql
-- Tabela de edições publicadas
-- ============================================================

create table if not exists public.zines (
  id           uuid primary key default gen_random_uuid(),
  creator_id   uuid not null references public.creators(id) on delete cascade,
  title        text not null,
  description  text,
  cover_url    text,                  -- URL pública do bucket zines-covers
  pdf_path     text,                  -- Caminho no bucket zines-pdf (para signed URL)
  edition      integer not null,      -- Número sequencial da edição
  published_at timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  unique(creator_id, edition)
);

-- RLS
alter table public.zines enable row level security;

-- Criador gerencia suas próprias edições
create policy "zines: criador gerencia"
  on public.zines for all
  using (auth.uid() = creator_id)
  with check (auth.uid() = creator_id);

-- Qualquer pessoa pode ver edições publicadas (página pública)
create policy "zines: leitura pública"
  on public.zines for select
  using (true);

-- Index para busca por slug do criador
create index zines_creator_id_idx on public.zines(creator_id);
