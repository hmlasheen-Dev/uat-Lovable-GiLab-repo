-- =====================================================================
-- Migration 001 — Identity and multi-tenancy foundation
-- Status: PREPARED, NOT APPLIED. Requires separate owner approval.
-- Scope: profiles, organizations, organization_members, authorization
--        helpers, secure onboarding, last-owner protection.
-- Out of scope: clients, projects, invitations, guest testers,
--        client-level access, billing.
-- =====================================================================

-- ---------- Enumerations ---------------------------------------------
-- client_viewer is stored here so a person has one role per organization,
-- but it NEVER grants organization-wide access: is_org_member() and
-- has_org_role() helpers used by org-wide policies exclude it unless a
-- caller names it explicitly. Client-scoped access arrives in a later
-- migration (client_access table keyed by organization_member).
create type public.org_role as enum ('owner', 'admin', 'manager', 'member', 'client_viewer');
create type public.membership_status as enum ('active', 'suspended');
create type public.organization_status as enum ('active', 'suspended');

-- ---------- Shared timestamp trigger ---------------------------------
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ---------- profiles -------------------------------------------------
-- One row per Supabase Auth user. id IS the auth user id.
-- No credentials, no roles, no authorization attributes.
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) between 1 and 100),
  avatar_path text check (avatar_path is null or char_length(avatar_path) <= 500),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Users may change only display_name and avatar_path (column grants).
-- No INSERT/DELETE grant: rows are created by the auth trigger and
-- removed only by auth user deletion (cascade).
revoke all on public.profiles from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, avatar_path) on public.profiles to authenticated;
grant all on public.profiles to service_role;

alter table public.profiles enable row level security;

create policy "Users read own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "Users update own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Profile creation on sign-up. Uses metadata ONLY as an optional display
-- name (cosmetic, trimmed, length-capped). Never creates memberships or
-- roles. Failure here would block sign-up, so it does the minimum and
-- tolerates an existing row.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), 100), '');
begin
  insert into public.profiles (id, display_name)
  values (new.id, v_name)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- organizations (tenant root) ------------------------------
create table public.organizations (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(btrim(name)) between 2 and 100),
  slug       text not null unique
             check (slug ~ '^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])$' and slug !~ '--'),
  status     public.organization_status not null default 'active',
  -- Who created it. Kept for audit; SET NULL so deleting a user account
  -- never deletes the organization.
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index organizations_created_by_idx on public.organizations (created_by);

-- Read-only to signed-in users (further restricted by RLS). Creation goes
-- through create_organization(); update/delete deferred to a later migration.
revoke all on public.organizations from public, anon, authenticated;
grant select on public.organizations to authenticated;
grant all on public.organizations to service_role;

alter table public.organizations enable row level security;

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute function public.set_updated_at();

-- ---------- organization_members -------------------------------------
create table public.organization_members (
  id              uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id         uuid not null references public.profiles(id) on delete cascade,
  role            public.org_role not null,
  status          public.membership_status not null default 'active',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint organization_members_org_user_key unique (organization_id, user_id),
  -- Target for future tenant-safe composite FKs, e.g.
  -- foreign key (organization_id, member_id) references organization_members (organization_id, id)
  constraint organization_members_org_id_key unique (organization_id, id)
);

create index organization_members_user_idx on public.organization_members (user_id);
create index organization_members_active_owner_idx
  on public.organization_members (organization_id)
  where role = 'owner' and status = 'active';

-- Read-only to signed-in users. Every membership write goes through
-- security-definer functions (create_organization now; member management later).
revoke all on public.organization_members from public, anon, authenticated;
grant select on public.organization_members to authenticated;
grant all on public.organization_members to service_role;

alter table public.organization_members enable row level security;

create trigger organization_members_set_updated_at
  before update on public.organization_members
  for each row execute function public.set_updated_at();

-- ---------- Authorization helpers ------------------------------------
-- SECURITY DEFINER so policies can read memberships without recursive RLS.
-- They only ever answer for auth.uid(); they cannot be used to probe
-- other users' memberships.

-- True when the caller is an ACTIVE, NON-client_viewer member of an
-- ACTIVE organization. client_viewer is deliberately excluded.
create function public.is_org_member(_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members m
    join public.organizations o on o.id = m.organization_id
    where m.organization_id = _org_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and o.status = 'active'
      and m.role <> 'client_viewer'
  );
$$;

-- True when the caller holds one of _roles (active membership, active org).
-- client_viewer matches only if a caller lists it explicitly.
create function public.has_org_role(_org_id uuid, _roles public.org_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members m
    join public.organizations o on o.id = m.organization_id
    where m.organization_id = _org_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and o.status = 'active'
      and m.role = any (_roles)
  );
$$;

-- ---------- RLS policies (after helpers exist) -----------------------
create policy "Members read their organizations"
  on public.organizations for select to authenticated
  using ((select public.is_org_member(id)));

-- Own membership rows are always visible (incl. client_viewer and
-- suspended rows, so the app can explain the state to the user).
create policy "Users read own memberships"
  on public.organization_members for select to authenticated
  using (user_id = (select auth.uid()));

-- Owners and admins see the organization's membership list.
create policy "Owners and admins read organization memberships"
  on public.organization_members for select to authenticated
  using ((select public.has_org_role(organization_id, array['owner','admin']::public.org_role[])));

-- ---------- Secure self-service onboarding ---------------------------
create function public.create_organization(_name text, _slug text)
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_uid  uuid := auth.uid();
  v_name text := btrim(coalesce(_name, ''));
  v_slug text := lower(btrim(coalesce(_slug, '')));
  v_org  uuid;
begin
  if v_uid is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if not exists (select 1 from public.profiles where id = v_uid) then
    raise exception 'Profile not found for current user' using errcode = '42501';
  end if;
  if char_length(v_name) not between 2 and 100 then
    raise exception 'Organization name must be 2 to 100 characters' using errcode = '22023';
  end if;
  if v_slug !~ '^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])$' or v_slug ~ '--' then
    raise exception 'Invalid organization slug' using errcode = '22023';
  end if;

  begin
    insert into public.organizations (name, slug, created_by)
    values (v_name, v_slug, v_uid)
    returning id into v_org;
  exception when unique_violation then
    raise exception 'Organization slug is already taken' using errcode = '23505';
  end;

  -- Same transaction as the organization insert: both succeed or neither.
  insert into public.organization_members (organization_id, user_id, role, status)
  values (v_org, v_uid, 'owner', 'active');

  return v_org;
end;
$$;

-- ---------- Membership integrity & last-owner protection -------------
-- Enforced for every writer, including service_role and future functions.
create function public.protect_organization_members()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE'
     and (new.id <> old.id or new.organization_id <> old.organization_id or new.user_id <> old.user_id) then
    raise exception 'Membership ID, organization and user cannot be changed' using errcode = '42501';
  end if;

  if old.role = 'owner' and old.status = 'active'
     and (tg_op = 'DELETE' or new.role <> 'owner' or new.status <> 'active') then
    -- Serialize owner changes per organization to avoid races where two
    -- owners demote each other concurrently. If the organization row is
    -- gone (organization deletion cascade), allow.
    perform 1 from public.organizations where id = old.organization_id for update;
    if found and not exists (
      select 1 from public.organization_members
      where organization_id = old.organization_id
        and id <> old.id
        and role = 'owner'
        and status = 'active'
    ) then
      raise exception 'An organization must keep at least one active owner' using errcode = '23514';
    end if;
  end if;

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create trigger organization_members_protect
  before update or delete on public.organization_members
  for each row execute function public.protect_organization_members();

-- ---------- Function privileges --------------------------------------
revoke execute on function public.set_updated_at() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.protect_organization_members() from public, anon, authenticated;
revoke execute on function public.is_org_member(uuid) from public, anon;
revoke execute on function public.has_org_role(uuid, public.org_role[]) from public, anon;
revoke execute on function public.create_organization(text, text) from public, anon;
grant execute on function public.is_org_member(uuid) to authenticated, service_role;
grant execute on function public.has_org_role(uuid, public.org_role[]) to authenticated, service_role;
grant execute on function public.create_organization(text, text) to authenticated;
