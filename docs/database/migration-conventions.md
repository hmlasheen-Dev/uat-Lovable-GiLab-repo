# Migration conventions

No SQL schema migrations have been applied. Migration 001 has a prepared, unapplied review copy under `docs/database/migration-001/`; Lovable's migration tool must create the canonical migration after separate application approval. This document establishes conventions and is the content intended for `supabase/migrations/README.md`.

- Name each SQL migration `YYYYMMDDHHMMSS_short_snake_case_description.sql`, using a unique UTC creation timestamp. `20300101090000_create_example.sql` is an illustration, not a file to create.
- Use one logical schema change per migration. Include its required grants, constraints, indexes and policies rather than leaving a table insecure between deployments.
- Create SQL through Lovable's migration tool after explicit approval; the tool owns SQL files in the migrations directory.
- Commit migrations to GitLab and review them through normal merge-request practices before applying them.
- Never edit, reorder, rename or remove applied migrations. Use new forward migrations for corrections.
- Test every migration against the development database, including existing-data compatibility, authorization, tenant/client isolation and migration history.
- Production application requires separate approval and deployment, not an automatic consequence of development approval.
- Preserve the same migration sequence and checksums across environments. Verify pending/applied history before deployment; do not silently repair drift.
- Never include passwords, tokens, secret keys, real-data dumps or production customer fixtures.

For every future public-schema table, create the table, explicitly grant only required Data API privileges, enable RLS and then create policies. Policies alone do not grant table access. Prefer transaction-safe changes and plan separately for operations requiring a non-transactional rollout.

See `docs/database/migration-governance.md` at the repository root for review, promotion and recovery requirements.