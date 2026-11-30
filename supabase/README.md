# Supabase workflow

No project, tables or migrations are provisioned by this template. Choose the schema from the approved product brief; do not ship a generic notes/tasks database into every project.

Use connected tools first; otherwise discover current Supabase CLI commands with `--help`. Initialize configuration using the installed CLI (do not hand-copy an outdated config format). Record project ref and environment in docs/CONNECTIONS.md, without secrets. Check current Supabase documentation/changelog for the feature being implemented.

## Schema changes
Develop on a disposable/local database or designated development project. Iterate there, review SQL, then generate a migration with current CLI tooling (`supabase migration new <name>` for a new authored migration). Commit SQL before deployment. Never edit a migration already applied to shared environments; add a new one. Replay all migrations on a clean disposable database before promoting. Review remote migration history and exact target before applying. Record advisor results and data/rollback impact. Use local fixtures with no real personal data.

## Access rules
Enable RLS on every exposed table and grant only required operations to the intended roles. Grants and RLS solve different problems. Policies must match ownership/membership, not merely `TO authenticated`. For updates use SELECT and UPDATE policies with both USING and WITH CHECK. Never authorize from user-editable metadata. Prefer security-invoker functions/views; review any privilege escalation explicitly. Storage needs its own bucket/object policies and upload limits. Use constraints for invariants and transactions/RPC for atomic database operations when appropriate.

Use publishable keys in the browser, never a secret/service-role key. Generate TypeScript types after schema changes and apply `Database` to the client. Don't fabricate generated types. Check and handle Supabase response errors; a successful HTTP request isn't proof a row changed.

## Required access-control evidence when adding data
Create two test users A and B plus an anonymous client. Verify A can perform allowed operations on A's rows; B cannot read/update/delete A's rows; A cannot insert/reassign ownership to B; anonymous access matches the intended policy. Check storage and shared/team cases separately. Verify with user-session clients, not an admin key that bypasses RLS. Include these automated tests in CI when introducing the schema, with test-only credentials stored as secrets and a disposable target. Never point CI at production.

Official references:
- https://supabase.com/docs/guides/api/securing-your-api
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- https://supabase.com/changelog.md
