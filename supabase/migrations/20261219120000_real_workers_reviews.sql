-- Servync: real worker profiles, verification status, job requests and reviews.
--
-- What this adds
--   * admins                 – who may verify workers
--   * worker_profiles        – trades, areas, rates, bio, gallery, published flag, verification status
--   * matches (existing)     – status rules: pending -> accepted/declined/cancelled, accepted -> completed/cancelled
--   * reviews                – only the customer of a COMPLETED request can review, once per request
--   * public_workers (view)  – what anyone may browse: published workers + rating + completed jobs
--   * public_reviews (view)  – reviews with the reviewer's first name only
--   * my_matches (view)      – the signed-in user's requests, with the other party's name,
--                              and their phone number only once a request is accepted
--
-- Safe to run more than once.

-- ---------------------------------------------------------------------------
-- Admins
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- No policies: only the dashboard / service role can read or change admins.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- True when the statement comes from the website (anon/authenticated),
-- false for the Supabase dashboard, SQL editor or service role.
create or replace function public.is_app_user()
returns boolean
language sql
stable
as $$
  select current_user in ('anon', 'authenticated');
$$;

-- ---------------------------------------------------------------------------
-- Worker profiles
-- ---------------------------------------------------------------------------
create table if not exists public.worker_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  headline text check (char_length(headline) <= 120),
  bio text check (char_length(bio) <= 2000),
  skills text[] not null default '{}',
  service_areas text[] not null default '{}',
  hourly_rate integer check (hourly_rate is null or hourly_rate between 0 and 1000000),
  rate_unit text not null default 'hour' check (rate_unit in ('hour', 'day', 'job')),
  years_experience integer check (years_experience is null or years_experience between 0 and 80),
  gallery_urls text[] not null default '{}',
  is_published boolean not null default false,
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified', 'pending', 'verified', 'rejected')),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.worker_profiles enable row level security;

drop policy if exists "Published workers are visible to everyone" on public.worker_profiles;
create policy "Published workers are visible to everyone"
  on public.worker_profiles for select
  using (is_published or id = auth.uid() or public.is_admin());

drop policy if exists "Workers create their own profile" on public.worker_profiles;
create policy "Workers create their own profile"
  on public.worker_profiles for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "Workers update their own profile" on public.worker_profiles;
create policy "Workers update their own profile"
  on public.worker_profiles for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- Workers can ask to be verified (-> pending) but only an admin can verify or reject.
create or replace function public.guard_worker_verification()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  if public.is_app_user() and not public.is_admin() then
    if tg_op = 'INSERT' then
      if new.verification_status not in ('unverified', 'pending') then
        new.verification_status := 'unverified';
      end if;
      new.verified_at := null;
    elsif new.verification_status is distinct from old.verification_status then
      if not (new.verification_status = 'pending' and old.verification_status in ('unverified', 'rejected')) then
        new.verification_status := old.verification_status;
      end if;
      new.verified_at := old.verified_at;
    else
      new.verified_at := old.verified_at;
    end if;
  end if;
  if new.verification_status = 'verified' and new.verified_at is null then
    new.verified_at := now();
  elsif new.verification_status <> 'verified' then
    new.verified_at := null;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_worker_verification on public.worker_profiles;
create trigger guard_worker_verification
  before insert or update on public.worker_profiles
  for each row execute function public.guard_worker_verification();

-- ---------------------------------------------------------------------------
-- Matches (job requests from a customer to a worker)
-- ---------------------------------------------------------------------------
alter table public.matches enable row level security;

drop policy if exists "Parties can see their requests" on public.matches;
create policy "Parties can see their requests"
  on public.matches for select to authenticated
  using (customer_id = auth.uid() or worker_id = auth.uid() or public.is_admin());

drop policy if exists "Customers send requests" on public.matches;
create policy "Customers send requests"
  on public.matches for insert to authenticated
  with check (
    customer_id = auth.uid()
    and worker_id <> auth.uid()
    and coalesce(status, 'pending') = 'pending'
    and exists (select 1 from public.worker_profiles w where w.id = worker_id and w.is_published)
  );

drop policy if exists "Parties update their requests" on public.matches;
create policy "Parties update their requests"
  on public.matches for update to authenticated
  using (customer_id = auth.uid() or worker_id = auth.uid() or public.is_admin())
  with check (customer_id = auth.uid() or worker_id = auth.uid() or public.is_admin());

-- Who may move a request to which status.
create or replace function public.guard_match_status()
returns trigger
language plpgsql
as $$
declare
  me uuid := auth.uid();
begin
  if tg_op = 'INSERT' then
    new.status := coalesce(new.status, 'pending');
    return new;
  end if;

  new.updated_at := now();

  if not public.is_app_user() or public.is_admin() then
    return new;
  end if;

  -- The two parties of a request can never be changed from the website.
  if new.customer_id is distinct from old.customer_id or new.worker_id is distinct from old.worker_id then
    raise exception 'Cannot change who a request is between';
  end if;

  if new.status is distinct from old.status then
    if me = old.worker_id and old.status = 'pending' and new.status in ('accepted', 'declined') then
      null;
    elsif me = old.customer_id and old.status in ('pending', 'accepted') and new.status = 'cancelled' then
      null;
    elsif me = old.customer_id and old.status = 'accepted' and new.status = 'completed' then
      null;
    else
      raise exception 'Not allowed to change this request from % to %', old.status, new.status;
    end if;
  end if;

  -- Only the customer can edit the request details, and only while pending.
  if (new.job_title, new.job_description, new.location, new.price)
     is distinct from (old.job_title, old.job_description, old.location, old.price)
     and not (me = old.customer_id and old.status = 'pending') then
    raise exception 'Request details can only be edited by the customer while pending';
  end if;

  return new;
end;
$$;

drop trigger if exists guard_match_status on public.matches;
create trigger guard_match_status
  before insert or update on public.matches
  for each row execute function public.guard_match_status();

-- ---------------------------------------------------------------------------
-- Reviews
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null unique references public.matches (id) on delete cascade,
  worker_id uuid not null references auth.users (id) on delete cascade,
  customer_id uuid not null references auth.users (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  comment text check (char_length(comment) <= 2000),
  created_at timestamptz not null default now()
);

create index if not exists reviews_worker_id_idx on public.reviews (worker_id);
create index if not exists matches_worker_id_status_idx on public.matches (worker_id, status);

alter table public.reviews enable row level security;

drop policy if exists "Parties can see their reviews" on public.reviews;
create policy "Parties can see their reviews"
  on public.reviews for select to authenticated
  using (customer_id = auth.uid() or worker_id = auth.uid() or public.is_admin());

drop policy if exists "Customers review completed jobs" on public.reviews;
create policy "Customers review completed jobs"
  on public.reviews for insert to authenticated
  with check (
    customer_id = auth.uid()
    and exists (
      select 1 from public.matches m
      where m.id = match_id
        and m.customer_id = auth.uid()
        and m.worker_id = reviews.worker_id
        and m.status = 'completed'
    )
  );
-- No update/delete policies: reviews cannot be edited or removed from the website.

-- ---------------------------------------------------------------------------
-- Public read models
-- These views run with the owner's rights on purpose: they expose only safe
-- columns (no phone numbers, no emails, no customer ids).
-- ---------------------------------------------------------------------------
create or replace view public.public_workers as
select
  w.id,
  coalesce(nullif(p.full_name, ''), 'Servync worker') as full_name,
  p.avatar_url,
  coalesce(w.service_areas[1], p.location) as location,
  w.headline,
  w.bio,
  w.skills,
  w.service_areas,
  w.hourly_rate,
  w.rate_unit,
  w.years_experience,
  w.gallery_urls,
  (w.verification_status = 'verified') as is_verified,
  w.created_at as joined_at,
  coalesce(r.avg_rating, 0)::numeric(2, 1) as avg_rating,
  coalesce(r.review_count, 0)::int as review_count,
  coalesce(c.completed_jobs, 0)::int as completed_jobs,
  c.last_completed_at
from public.worker_profiles w
left join public.profiles p on p.id = w.id
left join lateral (
  select round(avg(rating)::numeric, 1) as avg_rating, count(*) as review_count
  from public.reviews where worker_id = w.id
) r on true
left join lateral (
  select count(*) as completed_jobs, max(updated_at) as last_completed_at
  from public.matches where worker_id = w.id and status = 'completed'
) c on true
where w.is_published;

create or replace view public.public_reviews as
select
  r.id,
  r.worker_id,
  r.rating,
  r.comment,
  r.created_at,
  coalesce(nullif(split_part(p.full_name, ' ', 1), ''), 'Customer') as reviewer_name
from public.reviews r
join public.worker_profiles w on w.id = r.worker_id and w.is_published
left join public.profiles p on p.id = r.customer_id;

create or replace view public.my_matches as
select
  m.id,
  m.customer_id,
  m.worker_id,
  m.job_title,
  m.job_description,
  m.location,
  m.price,
  coalesce(m.status, 'pending') as status,
  m.created_at,
  m.updated_at,
  case when m.customer_id = auth.uid() then 'customer' else 'worker' end as my_role,
  coalesce(nullif(case when m.customer_id = auth.uid() then wp.full_name else cp.full_name end, ''), '—') as other_name,
  case when m.customer_id = auth.uid() then wp.avatar_url else cp.avatar_url end as other_avatar_url,
  case
    when coalesce(m.status, 'pending') in ('accepted', 'completed')
      then case when m.customer_id = auth.uid() then wp.phone else cp.phone end
  end as other_phone,
  exists (select 1 from public.reviews r where r.match_id = m.id) as has_review
from public.matches m
left join public.profiles cp on cp.id = m.customer_id
left join public.profiles wp on wp.id = m.worker_id
where auth.uid() is not null
  and (m.customer_id = auth.uid() or m.worker_id = auth.uid());

grant select on public.public_workers, public.public_reviews to anon, authenticated;
grant select on public.my_matches to authenticated;
grant select, insert, update on public.worker_profiles to authenticated;
grant select on public.worker_profiles to anon;
grant select, insert on public.reviews to authenticated;
