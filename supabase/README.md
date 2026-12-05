# Supabase foundation

This directory holds the UAT Portal database configuration and development guidance. It does not connect the demo frontend to database tables. No application SQL migration, table, policy, authentication change or storage bucket is included in this foundation.

## Existing development environment

- Project name: `uat-portal-dev` (founder-provided).
- Project reference: `grsimlwdclmdsnmvpxvl`.
- Region: Frankfurt, Germany (`eu-central-1`, founder-provided).
- Plan: Free (founder-provided; confirm current limits before implementation).

`config.toml` retains the existing minimal Supabase CLI configuration: `project_id` identifies this checkout for local CLI use. It contains no credentials or invented service settings. A matching project ID alone does **not** establish a verified CLI link to the hosted project.

## Migration workflow

GitLab is authoritative for reviewed schema changes. Follow [migration conventions](../docs/database/migration-conventions.md) and [database governance](../docs/database/migration-governance.md). Review and obtain explicit phase approval before creating the first SQL migration. Lovable's migration tool manages SQL migration files; do not hand-write or edit tool-managed SQL.

Conceptually, the Supabase CLI authenticates the developer, links a checkout to an explicitly selected development project, lists migration history, and applies reviewed pending migrations. Check the installed CLI version and help before running commands. Linkage belongs in ignored `supabase/.temp/`, not GitLab. Listing history is distinct from applying it: linking, pushing or resetting a database is **not** part of this task. Local resets are destructive and must never target hosted customer data.

## Development versus production

Use this existing development project for initial testing, with synthetic fixtures only. A future production environment must be separate, with its own credentials, approved region, deployment approval and recovery arrangements. Do not create production now. Commit the same reviewed migration sequence to GitLab and promote it from development to production; do not copy development data or credentials. Keep environment-specific settings and secrets out of source control.

The frontend continues to use its existing, clearly labelled demo data. Replacing it, adding authentication, implementing permissions, or creating database objects requires separate explicit approval.

## Platform-protected files

Lovable refused edits to `.gitignore` and any file under `supabase/migrations/`, including a documentation-only README. The conventions are therefore recorded at `docs/database/migration-conventions.md`; the repository owner must add the requested `supabase/migrations/README.md` in GitLab. See [repository safety actions](../docs/database/repository-safety.md) for the ignore rules that also require an owner action. No SQL workaround is authorized.