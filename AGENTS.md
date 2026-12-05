<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## UAT Portal
- Demo content lives only in src/lib/demo-data.ts and is labelled "Demo data" in the header; why: no database yet, and demo must never look like production.
- Shared UI building blocks live in src/components/app/ui-kit.tsx; why: consistent pages.
- Test status colours use tokens pass/fail/blocked/notrun in src/styles.css; why: one accessible palette everywhere.
- Disabled buttons mark features not built yet; never fake their behaviour.
- Project list search, status, client and view state live in URL search parameters and use src/lib/project-filters.ts for both views; why: navigation preserves filters and results stay consistent.
- Demo test cases carry explicit projectId foreign-key equivalents and portals resolve only by that ID; why: prevent cross-project content and prepare relational mapping.

## Database development
- GitLab is the authoritative source of truth for schema changes; preserve remotes, branches and existing CI/CD configuration so changes remain reviewable.
- Never expose service-role or secret keys in browser code; they bypass normal data access controls.
- Never bypass RLS for convenience; it is the tenant and client authorization boundary.
- Represent every schema change with a reviewed, timestamped migration managed through Lovable's migration tool; applied migrations are immutable and corrections use forward migrations.
- Never make unreviewed production schema changes; test in development and obtain separate production approval before deployment.
- Keep Supabase configuration minimal and credential-free; environment-specific linkage and secrets stay outside GitLab.
- Preserve existing frontend functionality and demo data until replacement is explicitly approved; scaffolding does not authorize tables, RLS, authentication or settings changes.
