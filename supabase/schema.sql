-- Ajmalfy Web — Supabase Schema & RLS Policies
-- Run this once in your Supabase SQL Editor (https://supabase.com/dashboard/project/thhjblrfzotbwxmvgfil/sql)

create extension if not exists pgcrypto;

-- 1. Library Items (AI Tools, Workflows, Prompts, Guides)
create table if not exists public.library_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text not null,
  content text not null default '',
  category text not null default 'AI Tools',
  tags text[] not null default '{}',
  resource_url text,
  thumbnail_url text,
  published boolean not null default true,
  featured boolean not null default false,
  views_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Courses (WhatsApp Checkout / Direct Enrollment)
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text not null,
  price integer not null default 499,
  original_price integer,
  badge text default 'NEW',
  duration text default '4 Weeks',
  level text default 'Beginner to Pro',
  modules text[] not null default '{}',
  thumbnail_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Viewer Accounts (Tracks signed-in viewer accounts for Admin Panel)
create table if not exists public.viewer_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  email text unique not null,
  full_name text,
  source text default 'web',
  total_views integer not null default 1,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 4. Page Views & Traffic Analytics
create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  item_slug text,
  visitor_id text not null,
  user_email text,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.library_items enable row level security;
alter table public.courses enable row level security;
alter table public.viewer_accounts enable row level security;
alter table public.page_views enable row level security;

-- Helper expression: Admin check by email (eduthooo@gmail.com)
-- Library Policies
drop policy if exists "Public can read published library items" on public.library_items;
create policy "Public can read published library items"
  on public.library_items for select
  using (published = true or (auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

drop policy if exists "Admin full access library items" on public.library_items;
create policy "Admin full access library items"
  on public.library_items for all
  using ((auth.jwt() ->> 'email') = 'eduthooo@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

-- Courses Policies
drop policy if exists "Public can read published courses" on public.courses;
create policy "Public can read published courses"
  on public.courses for select
  using (published = true or (auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

drop policy if exists "Admin full access courses" on public.courses;
create policy "Admin full access courses"
  on public.courses for all
  using ((auth.jwt() ->> 'email') = 'eduthooo@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

-- Viewer Accounts Policies
drop policy if exists "Users can upsert own viewer account" on public.viewer_accounts;
create policy "Users can upsert own viewer account"
  on public.viewer_accounts for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own viewer account" on public.viewer_accounts;
create policy "Users can update own viewer account"
  on public.viewer_accounts for update
  using (auth.uid() = user_id);

drop policy if exists "Users can read own or admin reads all viewer accounts" on public.viewer_accounts;
create policy "Users can read own or admin reads all viewer accounts"
  on public.viewer_accounts for select
  using (auth.uid() = user_id or (auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

-- Page Views Policies
drop policy if exists "Anyone can insert page views" on public.page_views;
create policy "Anyone can insert page views"
  on public.page_views for insert
  with check (true);

drop policy if exists "Admin can read all page views" on public.page_views;
create policy "Admin can read all page views"
  on public.page_views for select
  using ((auth.jwt() ->> 'email') = 'eduthooo@gmail.com');

-- Safe view counter increment RPC
create or replace function public.increment_library_view(item_slug_input text)
returns void
language plpgsql
security definer
as $$
begin
  update public.library_items
  set views_count = views_count + 1
  where slug = item_slug_input;
end;
$$;

-- Explicit role grants (required for anon & authenticated access)
grant usage on schema public to anon, authenticated;
grant select on public.library_items, public.courses to anon, authenticated;
grant insert, update, delete on public.library_items, public.courses to authenticated;
grant select, insert, update on public.viewer_accounts to authenticated;
grant insert on public.page_views to anon, authenticated;
grant select on public.page_views to authenticated;
grant execute on function public.increment_library_view(text) to anon, authenticated;
