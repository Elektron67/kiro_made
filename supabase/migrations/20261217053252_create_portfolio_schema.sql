-- Jerome's portfolio: per-user schema and row ownership policies.
-- REVIEW ONLY: do not apply until Jerome approves this migration.

create type public.app_role as enum ('admin', 'user');
create type public.entry_section as enum ('project', 'event', 'certification');

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role public.app_role not null default 'user',
  created_at timestamptz not null default now()
);

create table public.site_settings (
  user_id uuid primary key references public.profiles (user_id) on delete cascade,
  owner_name text not null default 'Jerome' check (char_length(owner_name) between 1 and 100),
  tagline text not null default 'Aspiring Developer' check (char_length(tagline) between 1 and 160),
  updated_at timestamptz not null default now()
);

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (user_id) on delete cascade,
  section public.entry_section not null,
  caption text not null check (char_length(caption) between 1 and 200),
  image_url text not null check (char_length(image_url) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Supports owner-scoped section lists ordered newest first.
create index entries_user_section_created_at_idx
  on public.entries (user_id, section, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_site_settings_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

create trigger set_entries_updated_at
before update on public.entries
for each row execute function public.set_updated_at();

-- Auth owns password hashing and sessions. This trigger creates public rows only.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, email)
  values (new.id, coalesce(new.email, ''));

  insert into public.site_settings (user_id)
  values (new.id);

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Backfill accounts that existed before this migration.
insert into public.profiles (user_id, email)
select id, coalesce(email, '')
from auth.users
on conflict (user_id) do nothing;

insert into public.site_settings (user_id)
select user_id
from public.profiles
on conflict (user_id) do nothing;

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.entries enable row level security;

-- Profiles: users can read only their own immutable application profile.
create policy "Users can read own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = user_id);

-- Site settings: users can read and update only their own row.
create policy "Users can read own site settings"
on public.site_settings
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can update own site settings"
on public.site_settings
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- Entries: every operation is restricted to rows owned by the signed-in user.
create policy "Users can read own entries"
on public.entries
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create own entries"
on public.entries
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update own entries"
on public.entries
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete own entries"
on public.entries
for delete
to authenticated
using ((select auth.uid()) = user_id);

-- Explicit grants complement RLS. Anonymous clients receive no table privileges.
revoke all on table public.profiles from anon;
revoke all on table public.site_settings from anon;
revoke all on table public.entries from anon;

revoke all on table public.profiles from authenticated;
revoke all on table public.site_settings from authenticated;
revoke all on table public.entries from authenticated;

grant select on table public.profiles to authenticated;
grant select, update on table public.site_settings to authenticated;
grant select, insert, update, delete on table public.entries to authenticated;

revoke all on function public.set_updated_at() from public;
revoke all on function public.handle_new_user() from public;
