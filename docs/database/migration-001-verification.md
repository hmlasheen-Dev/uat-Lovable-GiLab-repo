# Migration 001 verification

## Result

**Prepared and locally verified; not applied to hosted Supabase.** On 2026-12-07 the complete SQL was executed only in a disposable local PostgreSQL 17.12 database with a minimal synthetic `auth.users`/`auth.uid()` fixture and synthetic UUID users. No hosted connection, migration command or hosted object change was used. Local PostgreSQL is not a substitute for final Supabase integration testing.

## Static and structural checks

- Filename `20261206093600_001_identity_and_tenancy.sql` follows the UTC timestamp convention; one logical identity/tenancy change is included.
- The SQL parsed and ran successfully from a clean local database with `ON_ERROR_STOP=1`.
- Exactly three application tables and five RLS policies were created; RLS is enabled on every table.
- Each table has explicit grants. No anon table grant or policy exists; authenticated writes are limited to own permitted profile columns.
- Five security-definer functions were found, all with a fixed empty `search_path`. Object references are schema-qualified.
- No duplicate object definitions, destructive statements, secrets, service-role values, frontend changes or out-of-scope business tables are present.
- Migration application is single-run through the managed workflow; it is intentionally not idempotent.

## Executed security scenarios

The local assertion suite exercised every required scenario. All assertions passed:

1. **Unauthenticated onboarding denied:** missing identity raised `42501`; anon had no execute privilege.
2. **Authenticated creation allowed:** a user created an organization; name/slug were trimmed/normalized.
3. **First owner assigned:** the creator automatically received the sole active owner membership.
4. **Atomic onboarding:** a synthetic membership-trigger failure after organization insert rolled back both rows; duplicate slug raised `23505` without partial state.
5. **Protected cross-tenant reads denied:** an outsider read neither the other organization nor its memberships.
6. **Self role escalation denied:** an authenticated owner could not directly UPDATE their membership role (`42501`).
7. **Independent tenant authorization:** membership in Organization B did not satisfy owner access in Organization A.
8. **Multiple organizations supported:** one user simultaneously held owner in A and admin in B, not owner in B.
9. **Non-owner owner-management denied:** a manager could neither demote nor delete an owner (`42501`).
10. **Last active owner protected:** even service-role attempts to demote, suspend or delete the sole owner raised `23514`; the owner remained intact.
11. **Profile isolation:** a user could not INSERT another profile, read another profile or change it; own display-name update succeeded.
12. **Client viewer separated:** the viewer read only their own membership, failed `is_org_member`, matched `has_org_role` only when explicitly listed, and could not read organization-wide data.

Additional assertions confirmed Auth-trigger profile creation/trimming, RLS on all tables, fixed search paths and the expected security-definer function count. A failed first harness run was caused by missing test-helper grants and was corrected; the final clean run passed. No negative test is claimed against hosted Supabase.

## Required checks before development application

1. Obtain separate explicit owner approval to apply this exact reviewed SQL to `uat-portal-dev`.
2. Use Lovable's migration tool to create the canonical `supabase/migrations/20261206093600_001_identity_and_tenancy.sql`; compare it byte-for-byte with the review copy. Do not hand-edit tool-managed migrations.
3. Confirm GitLab review, `main` branch status, unchanged remotes, migration history and target project reference `grsimlwdclmdsnmvpxvl` (Frankfurt). Confirm there are no conflicting objects.
4. Record a development backup/recovery check and verify no real customer data is required.
5. Apply only through the approved managed development workflow; never run a production push.
6. Repeat all 12 scenarios using real Supabase Auth JWTs and the actual anon/authenticated/service-role configuration. Test suspended organizations/memberships, concurrent last-owner changes, Auth sign-up behavior, column privileges, anon access and migration history.
7. Verify application demo behavior remains unchanged; frontend replacement/authentication is not authorized by this migration.
8. Record results and any drift. Corrections after application require a new reviewed forward migration; do not edit the applied file.

## Limitations

Local Auth emulation cannot prove Supabase JWT integration or hosted role privileges. No hosted execution was performed or authorized. Organization/member administration, client access, projects, invitations, guest access, evidence storage and production deployment remain future approved phases.
