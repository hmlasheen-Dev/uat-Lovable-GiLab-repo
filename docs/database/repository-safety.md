# Repository safety: owner actions

Lovable refused changes to its managed `.gitignore` and all files under `supabase/migrations/`. No workaround, SQL migration, pipeline, remote change or history rewrite was attempted.

## Ignore rules to add through GitLab review

Preserve existing ignore rules and append the following. Example files must be reviewed to contain placeholders only.

```gitignore
# Environment and local credentials
.env
.env.*
!.env.example
!.env.*.example
.dev.vars.*
*.pem
*.key
*.p12
*.pfx
.pgpass
.supabase/

# Supabase CLI local state
supabase/.temp/
supabase/.branches/
supabase/.env*
supabase/.cache/

# Real-data backups and dumps (do not ignore SQL migrations)
*.dump
*.backup
*.sql.gz
*.sql.bz2
*.sql.xz
*.sql.zip
backups/
dumps/
supabase/backups/
supabase/dumps/
```

The existing `.env` is tracked. Its inspected contents contain only project identifiers, the public Supabase URL and a browser-publishable key, not a private credential. Do not add private values. The owner must remove this file from tracking through the approved GitLab workflow while retaining the local environment needed by the app. Ignore rules alone are insufficient for already tracked files. Historical private-secret exposure was not audited; rotate any actual private credentials discovered independently.

## Migration README

Add `supabase/migrations/README.md` using the content in `docs/database/migration-conventions.md`; this is documentation only, not approval for SQL or schema changes.

## GitLab verification

The active branch observed in this sandbox is `main`. Visible remotes are Lovable-managed addresses; the external GitLab URL and protected-branch rules cannot be verified here. Confirm in the existing GitLab repository that the saved changes arrive through the expected integration and review path. Do not change remotes, rename branches, create pipelines, or push around merge-request requirements.