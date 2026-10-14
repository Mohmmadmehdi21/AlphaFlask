create extension if not exists pgcrypto;

create table if not exists public.alphaflask_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null,
  website text,
  startup_stage text not null,
  industry text not null,
  what_building text not null,
  help_needed text[] not null default '{}',
  budget_range text not null,
  timeline text not null,
  submitted_at timestamptz not null default now()
);

create index if not exists alphaflask_leads_submitted_at_idx
  on public.alphaflask_leads (submitted_at desc);
