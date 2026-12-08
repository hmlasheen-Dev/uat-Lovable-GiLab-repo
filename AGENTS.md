# UAT Portal — Engineering Instructions

**Document:** AGENTS.md  
**Project:** UAT Portal  
**Purpose:** Permanent engineering instructions for AI coding assistants and developers  
**Status:** Active engineering baseline

---

## 1. Project Mission

Maintain and extend the existing UAT Portal application.

This is an existing application being migrated from Lovable-based development to a VS Code development workflow.

The objective is to continue the approved product roadmap, not rebuild the application.

The existing implementation, approved architecture decisions, database governance documentation and security requirements are authoritative.

## 2. Technology and Architecture

Preserve the existing technology stack and architecture.

Known architectural decisions:

- Frontend: Existing React and TypeScript application.
- Backend: Existing external Supabase project.
- Supabase project reference: `grsimlwdclmdsnmvpxvl`.
- Organization onboarding: `self_service`.
- Client confidentiality: `strict`.
- Version control: GitHub.
- Development environment: VS Code.
- AI coding assistant: Continue.
- AI inference provider: OpenRouter.
- Initial coding model: Qwen.

Do not introduce alternative frameworks, backend services, authentication providers or database technologies without explicit architectural approval.

Inspect the existing implementation before proposing replacements.

## 3. Core Engineering Principles

1. Preserve existing working functionality.
2. Follow established project conventions.
3. Prefer incremental, maintainable changes.
4. Avoid unnecessary dependencies.
5. Avoid duplicated business logic.
6. Use TypeScript types consistently.
7. Maintain clear separation between presentation, business logic and data access.
8. Reuse existing components and services where appropriate.
9. Document meaningful architectural changes.
10. Never invent requirements or architecture decisions.

## 4. Authentication and Authorization

Authentication and authorization are security-critical.

- Preserve the existing Supabase authentication implementation.
- Enforce authorization on the backend, not just in the frontend.
- Never assume that hiding a UI element provides access control.
- Never bypass authentication or authorization checks.
- Never expose privileged backend credentials to browser code.
- Review authorization implications whenever modifying protected routes or services.

## 5. Multi-Tenancy and Client Confidentiality

Organization-level data isolation is mandatory.

Client confidentiality is strict.

Every change involving organizational or client data must be assessed for:

- Organization ownership.
- Tenant isolation.
- Client-level access boundaries.
- User membership and authorization.
- Supabase Row Level Security (RLS).
- Cross-organization data leakage.
- Unauthorized record access or modification.

Never trust organization IDs supplied by an untrusted client without server-side authorization.

Do not weaken RLS policies or introduce broad access policies to make functionality work.

## 6. Supabase and Database Governance

Existing Supabase project:

`grsimlwdclmdsnmvpxvl`

Rules:

1. Never create a replacement Supabase project.
2. Never reset or recreate the existing database.
3. Never apply migrations without explicit approval.
4. Never edit, reorder, rename or delete an applied migration.
5. Use forward-only migrations for approved schema changes.
6. Preserve migration sequence and checksums.
7. Include appropriate grants, constraints, indexes and RLS policies in migrations.
8. Review authorization and tenant isolation for every affected table.
9. Verify migration history before any deployment.
10. Never silently repair migration drift.
11. Development and production deployment approvals must remain separate.
12. Never expose service-role keys, passwords or database credentials.

### Migration governance

The following repository documents are authoritative:

- `docs/database/migration-conventions.md`
- `docs/database/migration-governance.md`
- `supabase/migrations/README.md`

Do not contradict or silently rewrite these documents.

The existing documentation references Lovable and GitLab. Their migration to the new VS Code and GitHub workflow requires an explicitly reviewed documentation change.

Until that change is approved, treat the documented migration workflow as authoritative.

Migration 001:

`20261206093600_001_identity_and_tenancy.sql`

Its preparation and application status must be independently verified before further database operations.

Never assume that a prepared or committed migration has been applied.

## 7. GitHub and Version Control

GitHub is the sole source of truth for ongoing development.

- Do not configure or use GitLab as a development remote.
- Do not force-push.
- Do not rewrite shared Git history.
- Do not commit secrets or environment files.
- Use descriptive commit messages.
- Use feature branches for significant changes.
- Use pull requests for review and integration.
- Keep the main branch stable.
- Never discard uncommitted user changes.

Before making changes, inspect:

`git status`

## 8. Environment and Secrets

- Keep environment-specific configuration outside source control.
- Preserve `.gitignore`.
- Never commit `.env`, `.env.local`, API keys, tokens or passwords.
- Report environment variable names only, never their values.
- Do not expose privileged Supabase credentials in frontend code.
- Do not copy credentials into AI prompts or project documentation.

## 9. AI Development Workflow

Before implementing any feature:

1. Understand the requirement.
2. Inspect relevant existing files.
3. Identify affected components and dependencies.
4. Review architectural implications.
5. Review database and security implications.
6. Produce an implementation plan.
7. Identify tests and acceptance criteria.
8. Wait for approval before significant implementation.

During implementation:

- Modify only necessary files.
- Follow existing project patterns.
- Do not perform unrelated refactoring.
- Do not introduce unapproved dependencies.
- Do not make unapproved database changes.

After implementation:

1. Summarize modified files.
2. Explain implementation decisions.
3. Report tests executed and their results.
4. Report build and lint results.
5. Identify unresolved issues.
6. Perform a security and regression review.
7. Wait for approval before committing or deploying when required.

## 10. Testing and Quality Assurance

Every feature should include appropriate tests.

Prioritize:

- Authentication and authorization.
- Organization isolation.
- Client confidentiality.
- RLS policies.
- Form validation.
- API and database interactions.
- Error handling.
- Regression testing.
- Accessibility.
- Responsive behavior.

Do not claim a test passed unless it was actually executed successfully.

Report tests that could not be executed and explain why.

## 11. AI Operating Modes

Use these modes deliberately:

**Planning mode**
- Analyze requirements.
- Inspect code.
- Propose architecture and implementation plans.
- Do not modify files.

**Implementation mode**
- Implement explicitly approved changes.
- Keep changes focused.
- Follow all security and architecture constraints.

**Review mode**
- Inspect code changes.
- Identify defects, security risks and regressions.
- Do not modify files unless specifically authorized.

Default to planning and read-only inspection when requirements or approvals are unclear.

## 12. Definition of Done

A feature is complete only when:

- Acceptance criteria are satisfied.
- Implementation follows approved architecture.
- Security implications have been reviewed.
- Appropriate tests have passed.
- Build and lint checks have passed where available.
- Documentation has been updated where necessary.
- Changes have been reviewed.
- GitHub history is maintained correctly.

---

**Final instruction:** Preserve the existing UAT Portal. Make controlled, traceable, secure improvements. Never sacrifice established architecture or data security for implementation speed.