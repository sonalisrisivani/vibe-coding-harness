# Architecture and structure

Browser → Supabase Auth / Data API / Storage. Next.js builds static HTML, CSS and browser JavaScript. Supabase is the managed backend. There is no separate application server.

```text
src/app/                  routes, layouts, global styles
src/components/ui/        shared visual primitives (create when needed)
src/features/<feature>/   feature UI, queries, validation, colocated tests
src/lib/supabase/         browser client, shared integration helpers
src/types/database.ts     generated database types once a schema exists
supabase/migrations/      reviewed, replayable schema changes
supabase/tests/            access-control tests when data is introduced
scripts/                  local development tools, never a deployed backend
docs/                     brief, plan, owner log, decisions and sprint records
.agent/notebook.txt       ignored disposable notes
```

Keep page files focused on composition; feature behavior belongs with its feature. Add directories only when they contain real code. Prefer direct imports, strict types and readable domain names. Do not build generic repositories/services/factories without a concrete need.

Static export constraints: no request-time server secrets, Server Actions, SSR sessions, middleware/proxy or API handlers. Dynamic routes need build-time params; for user-created records prefer a static route with a query parameter and client fetch. Use client-side auth/session UX plus RLS; route guards alone cannot secure data. Choose auth flow and callback behavior explicitly against current Supabase docs before implementation. Never bake per-user data into a static build.

Use responsive semantic HTML, visible keyboard focus, labelled controls, loading/empty/error/success states and retry behavior. Establish design tokens and a small visual reference before building many screens. Avoid adding UI libraries unless the approved design benefits from them.

`npm run guard` catches common violations, not every possible backend or security bug. The build and human/agent review remain required. Private integrations require an approved architecture decision; never smuggle secrets into browser code.
