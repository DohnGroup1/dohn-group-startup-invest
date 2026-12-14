-- Dohn Group: contact form table
-- Run once in Supabase → SQL Editor.
-- Row Level Security is ON with no policies, so the public anon key can neither read nor write.
-- Only the website's server function (service_role key, stored in Vercel) can insert.

create table if not exists public.inquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (char_length(email) <= 200),
  company     text check (char_length(company) <= 160),
  website     text check (char_length(website) <= 300),
  type        text not null check (type in ('pitch','partnership','speaking','press','article','other')),
  stage       text check (stage in ('Pre-seed','Seed','Series A','Later / other')),
  message     text not null check (char_length(message) between 20 and 4000),
  consent     boolean not null check (consent),
  status      text not null default 'new' check (status in ('new','in_review','replied','archived')),
  ip_hash     text,
  user_agent  text
);

create index if not exists inquiries_ip_recent_idx on public.inquiries (ip_hash, created_at desc);
create index if not exists inquiries_created_idx  on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;
revoke all on public.inquiries from anon, authenticated;

-- Deck uploads (PDF only, private bucket). Applied 2026-12-14.
-- insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
--   values ('decks','decks',false,20971520,array['application/pdf']);
-- alter table public.inquiries add column deck_path text check (deck_path is null or char_length(deck_path) <= 120);
-- create table public.deck_uploads (id bigint generated always as identity primary key, path text not null unique,
--   ip_hash text not null, created_at timestamptz not null default now());  -- RLS on, no policies
