# Database migration governance

## Source of truth and approval

GitLab is the single source of truth for database schema changes. Preserve remotes, branch names and CI/CD configuration. Review changes using existing GitLab commit and merge-request practices; never bypass protected-branch rules or force-push. This foundation does not create or modify pipelines.
GitHub is the single source of truth for database schema changes. Preserve branch names and CI/CD configuration. Review changes using existing GitHub commit and pull-request practices; never bypass protected-branch rules or force-push. This foundation does not create or modify pipelines.
This phase authorizes documentation and repository safeguards only. The first SQL migration, identity/organization schema, RLS, authentication, storage and any Supabase settings change require separate explicit approval.
## Review checklist

Each migration uses a unique UTC timestamp and one logical schema change. Review purpose, data compatibility, tenant-aware constraints, RLS and explicit grants, indexes, locking/downtime, runtime, reversibility and recovery steps. Include no credentials or real customer data. Lovable's migration tool manages SQL files; applied files are immutable.
Each migration uses a unique UTC timestamp and one logical schema change. Review purpose, data compatibility, tenant-aware constraints, RLS and explicit grants, indexes, locking/downtime, runtime, reversibility and recovery steps. Include no credentials or real customer data. Applied migration files are immutable.
Each migration uses a unique UTC timestamp and one logical schema change. Review purpose, data compatibility, tenant-aware constraints, RLS and explicit grants, indexes, locking/downtime, runtime, reversibility and recovery steps. Include no credentials or real customer data. Lovable's migration tool manages SQL files; applied files are immutable.

## Development-first promotion
1. Obtain approval for the specific database phase and proposed change.
2. Produce a reviewable migration through the managed workflow and record it in GitLab.
3. Review it before applying to the explicitly verified development project; test with synthetic data and retain results.
4. Test tenant/client isolation, authorized and unauthorized operations, existing application behavior and migration history.
5. Complete repository review/merge. If a protected branch requires a merge request, do not push directly to it.
6. For future production, obtain separate approval and promote the same migration files through GitLab-controlled deployment, supplying environment-specific secrets securely.
2. Author and commit the migration SQL directly to a feature branch in GitHub.
3. Open a pull request for review and merge after approval.
4. Apply the migration to the explicitly verified development project; test with synthetic data and retain results.
3. Review it before applying to the explicitly verified development project; test with synthetic data and retain results.
6. For production, obtain separate approval and promote the same migration files through GitHub-controlled deployment, supplying environment-specific secrets securely.

Prefer forward fixes. Destructive down migrations can lose evidence and historical executions/sign-offs; rollback is not automatically safe. Prefer expand-and-contract changes where appropriate: add compatible structures, migrate data with a reviewed plan, switch readers/writers, and remove obsolete structures in a later approved migration.

Before production deployment, establish retention, recovery point/time objectives, a tested restore procedure, a verified backup and a recovery owner. Confirm actual Supabase plan backup and point-in-time-recovery capabilities; do not assume Free development offers production recovery guarantees. Protect evidence objects too: a database backup alone does not restore stored files. Secure backups outside GitLab and restrict access.
Before production deployment, establish retention, recovery point/time objectives, a tested restore procedure, a verified backup and a recovery owner. Confirm actual Supabase plan backup and point-in-time-recovery capabilities; do not assume Free development offers production recovery guarantees. Protect evidence objects too: a database backup alone does not restore stored files. Secure backups outside GitHub and restrict access.
A failed transaction may roll back automatically; verify its state before retrying. Non-transactional or partially applied changes need an explicit recovery plan and history reconciliation. Backup restore requires approval and accounting for subsequent writes.
Before production deployment, establish retention, recovery point/time objectives, a tested restore procedure, a verified backup and a recovery owner. Confirm actual Supabase plan backup and point-in-time-recovery capabilities; do not assume Free development offers production recovery guarantees. Protect evidence objects too: a database backup alone does not restore stored files. Secure backups outside GitLab and restrict access.







