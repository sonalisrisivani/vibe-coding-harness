# Template validation

Validated 2026-12-01. This is starter/harness evidence, not evidence for a future product.

- `npm run check`: passed — architecture guard, four utility tests, ESLint, TypeScript and Next.js production static export.
- Utility tests cover architecture violations, version pinning, scratchpad limits, repeatable initialization, preservation of existing notes/product docs, invalid inputs, and safe sprint branch creation.
- Build emitted static home and not-found pages without Supabase credentials.
- Dependency install audit reported zero known vulnerabilities at validation time; this is not a security guarantee.
- React review: semantic page structure, no unnecessary effects/client hydration, no external fonts/assets or data-fetch waterfalls in the placeholder.
- Local runtime: Node 26.8.1. The [clean Node 24 CI run](https://github.com/sonalisrisivani/vibe-coding-harness/actions/runs/46489491308) passed installation, guard, all four tests, lint, type generation/checking and the static production build.
- ESLint 9.39.5 is pinned because the React plugin used by eslint-config-next 16.4.6 declares support through ESLint 9. npm reports ESLint 9 as unsupported. Revisit the toolchain when compatible plugins support a maintained major; do not bypass peer dependency checks silently.

Not tested/configured: live Supabase schema, auth, RLS, Storage, deployment, browser-based product flows, paid resources. The starter does not implement those features. Introduce and verify them for each approved project.

The guard is a transparent heuristic, not a proof of absence of backend code or secrets. CI checks are provided; branch protection is a separate repository setting.
