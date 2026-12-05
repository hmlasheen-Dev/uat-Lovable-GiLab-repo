# UAT Portal tenancy model

## Status

Approved architectural direction for future implementation, not deployed security. The frontend is demo-only and the public schema has no application tables. This phase creates documentation only.

## Shared database, shared schema

Organizations share PostgreSQL and the `public` schema. Every tenant-owned row must carry a non-null organization association. Global identity profiles are the exception, not a place to store organization roles. Database rules enforce organization isolation; selected-organization state, URL parameters and hidden frontend controls do not.

## Membership, ownership and onboarding

A user can belong to several organizations with independent roles in each. Store organization membership and roles in protected, separate records rather than user-editable profiles or authentication metadata. Authorization uses the acting user's verified identity and the target row's organization.

Self-service onboarding must atomically create an organization and assign its authenticated creator the first `org_owner` membership. A narrow verified operation may grant this initial ownership only for the organization it creates; it must not allow callers to join existing organizations as owners. Future ownership transfer/removal must prevent an ownerless organization. Owners and administrators receive organization-wide access according to their approved role capabilities; other roles do not implicitly gain it.

## Strict client confidentiality

An organization manages multiple clients, each with multiple projects. Projects may have no client. Client viewers are read-only and need both an authorized association with their client and explicit project authorization. Organization membership or client association alone does not grant project access. Viewers must not access other clients, unassigned projects, organization administration, or unrelated contacts and branding.

Manager and tester access must be explicitly scoped to authorized work. Broad organization access belongs only to approved roles. Changing a project's client must revalidate viewer access rather than carry incompatible grants forward.

## Tenant-aware relationships

Use composite unique keys and foreign keys that include `organization_id` between tenant records. Conceptually, a project's `(organization_id, client_id)` references the same pair on its client, and a suite/case/assignment/execution carries a tenant-consistent path to its project. Client/project-aware constraints on viewer authorizations must prevent grants pointing at another client. Nullable client association permits clientless projects but never nullable organization ownership.

Constraints prevent invalid cross-tenant references even when application code is wrong. RLS determines who may act on valid records; both are required. Preserve exact case versions and assignments in immutable execution history. Historical sign-offs retain approver, time, decision and comments; deletion rules must not cascade away required history.

## RLS authorization boundary

Enable RLS on every tenant-owned table and explicitly grant only privileges required by its policies. Check verified identity, organization membership, role and applicable client/project scope on reads and writes, including old and new row scope on updates. Protect membership/role modifications from escalation. Permission helpers require narrow privileges and safe search paths; never expose a general service-role shortcut.

Future tests must cover two organizations, two clients in one organization, independently scoped multi-organization users, unauthorized project grants, clientless projects and anonymous access. Query filtering is not a substitute for RLS.

## Secure guest access

Future invitations are secure capabilities, not current demo portal URLs. Use high-entropy tokens stored as hashes, explicit project/assignment scope, configurable expiry (default 14 days), revocation and audit logging. Sensitive projects require email OTP before accessing assigned content. Validate every access and write, including evidence download, against current invitation state. Never grant broad anonymous reads or expose administration to guests.

Evidence must be private, with scoped short-lived access, content/MIME/size validation and configurable retention (default 12 months). Guest sessions must not allow arbitrary project selection or client enumeration. Branding resolves enabled client branding, then organization branding, then UAT Portal defaults; branding never grants data access.