-- Servync baseline schema: profiles, jobs, matches and photo storage.
--
-- The original Supabase project was created through Lovable and its schema was
-- never committed. This file recreates it so a brand-new Supabase project can be
-- set up from the repository alone. Safe to run more than once.

-- ---------------------------------------------------------------------------
-- Profiles: one row per signed-up user, created automatically on sign-up
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  location text,
  avatar_url text,
  user_type text not null default 'customer' check (user_type in ('customer', 'worker')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users read their own profile" on public.profiles;
create policy "Users read their own profile"
  on public.profiles for select to authenticated
  using (id = auth.uid());

drop policy if exists "Users create their own profile" on public.profiles;
create policy "Users create their own profile"
  on public.profiles for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile"
  on public.profiles for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, user_type)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture'),
    case when new.raw_user_meta_data ->> 'user_type' = 'worker' then 'worker' else 'customer' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Jobs posted by customers (workers browse these)
-- ---------------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  category text not null,
  location text,
  price text,
  duration text,
  urgency text,
  date_time text,
  media_urls text[] default '{}',
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists jobs_created_at_idx on public.jobs (created_at desc);

alter table public.jobs enable row level security;

drop policy if exists "Active jobs are visible to everyone" on public.jobs;
create policy "Active jobs are visible to everyone"
  on public.jobs for select
  using (status = 'active' or customer_id = auth.uid());

drop policy if exists "Customers post their own jobs" on public.jobs;
create policy "Customers post their own jobs"
  on public.jobs for insert to authenticated
  with check (customer_id = auth.uid());

drop policy if exists "Customers edit their own jobs" on public.jobs;
create policy "Customers edit their own jobs"
  on public.jobs for update to authenticated
  using (customer_id = auth.uid())
  with check (customer_id = auth.uid());

drop policy if exists "Customers delete their own jobs" on public.jobs;
create policy "Customers delete their own jobs"
  on public.jobs for delete to authenticated
  using (customer_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Matches: job requests between a customer and a worker
-- (access rules are added in the real_workers_reviews migration)
-- ---------------------------------------------------------------------------
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users (id) on delete cascade,
  worker_id uuid not null references auth.users (id) on delete cascade,
  job_title text not null,
  job_description text,
  location text,
  price text,
  status text default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists matches_customer_id_idx on public.matches (customer_id);

alter table public.matches enable row level security;

grant select, insert, update on public.profiles, public.matches to authenticated;
grant select, insert, update, delete on public.jobs to authenticated;
grant select on public.jobs to anon;

-- ---------------------------------------------------------------------------
-- Photo storage
--   avatars/<user id>/avatar.<ext>   profile pictures
--   job-media/jobs/...               photos attached to posted jobs
--   job-media/workers/<user id>/...  photos of a worker's past work
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true), ('job-media', 'job-media', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Users upload their own avatar" on storage.objects;
create policy "Users upload their own avatar"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users replace their own avatar" on storage.objects;
create policy "Users replace their own avatar"
  on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users delete their own avatar" on storage.objects;
create policy "Users delete their own avatar"
  on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Signed-in users upload job and work photos" on storage.objects;
create policy "Signed-in users upload job and work photos"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'job-media'
    and (
      (storage.foldername(name))[1] = 'jobs'
      or ((storage.foldername(name))[1] = 'workers' and (storage.foldername(name))[2] = auth.uid()::text)
    )
  );

drop policy if exists "Users delete their own uploads" on storage.objects;
create policy "Users delete their own uploads"
  on storage.objects for delete to authenticated
  using (bucket_id = 'job-media' and owner = auth.uid());
