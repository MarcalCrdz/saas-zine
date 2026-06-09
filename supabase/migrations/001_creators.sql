-- ============================================================
-- 001_creators.sql
-- Tabela de criadores (usuários autenticados da plataforma)
-- ============================================================

create table if not exists public.creators (
  id         uuid primary key default gen_random_uuid(),
  email      text unique not null,
  name       text not null,
  slug       text unique not null,  -- URL pública ex: /pedro-zine
  bio        text,
  created_at timestamptz not null default now()
);

-- RLS: criador só vê e edita seus próprios dados
alter table public.creators enable row level security;

create policy "creators: leitura própria"
  on public.creators for select
  using (auth.uid() = id);

create policy "creators: atualização própria"
  on public.creators for update
  using (auth.uid() = id);

create policy "creators: inserção própria"
  on public.creators for insert
  with check (auth.uid() = id);

-- Slug público para a página do zine (anon pode ler)
create policy "creators: slug público"
  on public.creators for select
  using (true);
