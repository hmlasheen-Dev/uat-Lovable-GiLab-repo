# Migration 001 design — identity and multi-tenancy

## Status and scope

`20261206093600_001_identity_and_tenancy.sql` is **prepared, locally tested and not applied to Supabase**. The review copy is in `docs/database/migration-001/`; Lovable's migration tool must create the canonical file under `supabase/migrations/` only after separate approval to apply it.

This migration establishes identity profiles, organization tenancy, memberships and secure onboarding. It excludes clients, projects, invitations, guest testers, client/project access, billing, storage, authentication settings and all other business tables.

## Relationships

- `auth.users` 1—1 `profiles`: the profile ID is the Auth user ID; deleting the Auth user cascades to the profile.
- `organizations` 1—many `organization_members`; `profiles` 1—many `organization_members`.
- A unique `(organization_id, user_id)` permits one membership per user per organization, while a user may join many organizations.
- Unique `(organization_id, id)` on memberships supports future composite foreign keys that keep client/project grants inside the same organization.
- `organizations.created_by` references profiles and becomes null if that profile is deleted; organization ownership comes only from memberships.

## Tables

### `profiles`

Columns: `id` (UUID primary key, `auth.users.id`, cascade), optional `display_name` (trimmed trigger input, 1–100 characters when non-null), optional `avatar_path` (maximum 500 characters), `created_at`, `updated_at`.

Users receive only table SELECT and column-level UPDATE on `display_name` and `avatar_path`. RLS limits both operations to their own row. There is no authenticated INSERT or DELETE grant and no role, credential or authorization field. An Auth trigger creates the profile; metadata affects only the cosmetic display name. A trigger failure could block sign-up, so the function does the minimum and tolerates an existing profile.

### `organizations`

Columns: `id` (generated UUID primary key), `name` (2–100 non-blank characters), unique `slug`, `status` (`active` or `suspended`, initially active), nullable `created_by`, `created_at`, `updated_at`.

Slugs are normalized to lowercase by onboarding and constrained to URL-friendly lowercase letters, digits and single hyphens. Authenticated users receive SELECT only, restricted by RLS to active ordinary memberships. Direct INSERT, UPDATE and DELETE are not granted. Creation uses `create_organization`; organization editing and deletion need separately authorized functions in a later migration.

### `organization_members`

Columns: `id` (generated UUID primary key), `organization_id` (cascade), `user_id` (cascade), `role`, `status` (`active` or `suspended`), `created_at`, `updated_at`.

Authenticated users receive SELECT only. They can read their own rows, including suspended and client-viewer rows; active owners/admins can read their organization's membership list. All writes are deferred to secure member-management functions. Cascading organization deletion removes memberships; last-owner protection still applies to user/profile deletion.

## Roles and client-viewer boundary

`org_role` contains `owner`, `admin`, `manager`, `member`, `client_viewer`. A role belongs to a membership, never a profile. `is_org_member` deliberately excludes `client_viewer`; `has_org_role` matches it only when explicitly requested. Consequently a client viewer can see their own membership but cannot infer organization-wide read or administrative access.

A later migration must add client/project-scoped access rows keyed by organization membership and tenant-consistent composite foreign keys. Client viewers will receive only explicitly authorized read-only client project access. This migration creates no such access and no anonymous access.

## Functions

- `set_updated_at()` maintains timestamps; direct execution is revoked from public, anon and authenticated.
- `handle_new_user()` is a narrow `SECURITY DEFINER` Auth trigger that creates only a profile.
- `is_org_member(uuid)` checks the caller's active, non-client-viewer membership and active organization.
- `has_org_role(uuid, org_role[])` checks the caller's active membership against explicit roles and active organization.
- `create_organization(text, text)` validates authentication/profile/name/slug, normalizes input, inserts organization and first owner membership in one transaction, and returns the organization ID. The creator and owner always derive from `auth.uid()`.
- `protect_organization_members()` prevents changing membership organization/user identity and enforces last-active-owner protection on UPDATE/DELETE.

Every `SECURITY DEFINER` function uses `set search_path = ''` and fully qualified object names. Helper execution is revoked from PUBLIC and anon; only authenticated/service-role receive the read-helper grants they need, and onboarding is granted to authenticated. No service-role credential is included.

## RLS policies

1. Profiles: users read own profile.
2. Profiles: users update own profile, with column grants limiting editable fields.
3. Organizations: active ordinary members read their organizations.
4. Memberships: users read own memberships.
5. Memberships: active owners/admins read organization memberships.

RLS is enabled on all three tables. Security-definer membership helpers avoid recursive membership-policy lookups. Grants and RLS together deny direct writes rather than relying on frontend controls.

## Last-owner protection

Before a membership UPDATE or DELETE, the trigger rejects changes to organization/user identity. If the operation removes the last other active owner, it locks the organization row and raises an exception. The lock serializes concurrent owner changes. During organization cascade deletion the organization row is already absent, so deletion is allowed. The rule applies to privileged writers as well as future member-management functions.

## Deferred decisions and dependencies

- Organization update/deletion and member invitation/management require later approved functions and policies.
- Owners/admins currently read membership administration data; managers/members do not.
- Client viewers cannot yet read organization names/branding; that must be narrowly enabled with client/project access rather than widening `is_org_member`.
- Profile avatar storage and retention are not implemented.
- Deleting a sole owner's Auth user is blocked by last-owner protection; account-deletion/ownership-transfer flow needs a later approved design.
- The migration is deterministic for one normal migration application, not an idempotent script to rerun on an existing schema.
