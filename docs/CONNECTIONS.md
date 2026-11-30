# Connections and environment

Record identifiers/status here; never credentials.

| Integration | Account / project identifier | Environment | Status |
| --- | --- | --- | --- |
| GitHub | choose generated project repository | development | not configured |
| Supabase | choose project ref | development | not configured |
| Hosting | choose only when publishing is requested | preview / production | not configured |

1. Discover connected GitHub/Supabase tools first. Verify identity and selected target with a read-only call. Having the plugin installed does not prove a connection or permission exists.
2. Prefer OAuth. If using CLI, discover current commands with `--help`, authenticate interactively and keep secrets in the OS credential store. Never ask the owner to paste a password/PAT in chat. A GitHub connection does not authenticate Supabase or hosting.
3. Reuse the intended Supabase project only after confirming its purpose. If several projects or organizations are possible, ask which. Before creating paid resources, resolve region and budget. Do not create a database merely to run this starter.
4. Put public browser config in ignored `.env.local` using `.env.example`. Obtain the URL and publishable key through the connected tool/dashboard. These values are bundled in the frontend; service-role/secret keys never belong here.
5. Use development data while building. Separate production when the project needs it; log any billing implications. Never reset a remote database as a routine debugging step.
6. Hosting needs its own authentication and target. GitHub + Supabase alone do not authorize a hosting provider. Choose a static host at release; it serves `out/`. Public environment values must be set at build time, then rebuild when changed.

Connection checks are capability-specific: read access does not imply create, push, migration or deployment access. Log blockers and continue independent work. No generated project may commit credentials or reuse the template owner's project identifiers.
