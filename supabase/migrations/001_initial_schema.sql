-- Archaeological Institute of North America — Supabase Schema & RLS
-- Apply via GitHub Actions (supabase db push) or Supabase SQL Editor

create table if not exists public.admin_users (
  email text primary key,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- Seed initial administrator email
insert into public.admin_users (email, role)
values ('robertsorochan@gmail.com', 'admin')
on conflict (email) do nothing;

create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);

-- Helper check: verifies authenticated user is listed in admin_users
create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;

-- Only admins can view the admin allowlist
drop policy if exists "Admins can read admin_users" on public.admin_users;
create policy "Admins can read admin_users"
  on public.admin_users
  for select
  to authenticated
  using (public.is_site_admin());

-- Public read access for published website content
drop policy if exists "Public read site_content" on public.site_content;
create policy "Public read site_content"
  on public.site_content
  for select
  to anon, authenticated
  using (true);

-- Strict admin-only insert/update/delete
drop policy if exists "Admin insert site_content" on public.site_content;
create policy "Admin insert site_content"
  on public.site_content
  for insert
  to authenticated
  with check (public.is_site_admin());

drop policy if exists "Admin update site_content" on public.site_content;
create policy "Admin update site_content"
  on public.site_content
  for update
  to authenticated
  using (public.is_site_admin())
  with check (public.is_site_admin());

drop policy if exists "Admin delete site_content" on public.site_content;
create policy "Admin delete site_content"
  on public.site_content
  for delete
  to authenticated
  using (public.is_site_admin());

-- Public storage bucket for CMS-uploaded excavation & magazine images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Public view site-media" on storage.objects;
create policy "Public view site-media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Admin upload site-media" on storage.objects;
create policy "Admin upload site-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'site-media' and public.is_site_admin());

drop policy if exists "Admin update site-media" on storage.objects;
create policy "Admin update site-media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'site-media' and public.is_site_admin());

drop policy if exists "Admin delete site-media" on storage.objects;
create policy "Admin delete site-media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'site-media' and public.is_site_admin());
