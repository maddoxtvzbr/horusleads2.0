-- Horus Leads — schema inicial
-- Execute este script no SQL Editor do Supabase.
-- As tabelas serão populadas/conectadas nas próximas etapas (login, importação, status, observações).

create extension if not exists "pgcrypto";

-- Usuários da aplicação (complementa auth.users do Supabase Auth)
create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  nome text,
  criado_em timestamptz not null default now()
);

-- Empresas encontradas e importadas para a prospecção.
-- cnpj é único: nunca deve haver duas empresas com o mesmo CNPJ.
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  cnpj text not null unique,
  nome_fantasia text not null,
  razao_social text not null,
  cidade text not null,
  estado text not null,
  telefone text,
  whatsapp text,
  email text,
  site text,
  cnae_principal text,
  cnae_descricao text,
  criado_em timestamptz not null default now()
);

-- Controle de prospecção: status e responsável por empresa importada.
create table if not exists public.prospections (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  user_id uuid references public.users (id) on delete set null,
  status text not null default 'novo'
    check (status in (
      'novo',
      'primeiro_contato',
      'aguardando_retorno',
      'orcamento_enviado',
      'negociacao',
      'cliente',
      'perdido'
    )),
  responsavel text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  unique (company_id)
);

-- Histórico de observações de cada prospecção.
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  prospection_id uuid not null references public.prospections (id) on delete cascade,
  usuario text not null,
  texto text not null,
  criado_em timestamptz not null default now()
);

-- Índices de apoio às buscas em Minha Prospecção
create index if not exists idx_companies_cnpj on public.companies (cnpj);
create index if not exists idx_prospections_status on public.prospections (status);
create index if not exists idx_notes_prospection_id on public.notes (prospection_id);
