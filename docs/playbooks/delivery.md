# Deliver a sprint

## Start
Read STATE and active sprint. Inspect actual Git status; preserve unrelated edits. Start from up-to-date `main` after fetching the intended remote. Use `npm run sprint:start -- 01 short-outcome` (requires clean main). One active sprint branch is enough for a solo project; do not create a permanent develop branch.

## Each task
1. Pick the next dependency-ready task and state its acceptance check.
2. Implement the smallest useful change. Use fixtures only when clearly labelled; never call fixture data a working integration.
3. Run relevant checks; test errors, empty states and user boundaries as appropriate. Use real browser verification for user-facing flows when available. For database work follow `supabase/README.md`.
4. Inspect the diff and staged files for accidental secrets/artifacts. Update the task, STATE and owner log when meaningful.
5. Commit a coherent step: `feat(scope): outcome`, `fix(scope): behavior`, `docs(scope): decision`, `test(scope): coverage`, or `chore(scope): setup`. Stage explicit paths. Do not create a commit per command or hide failing checks behind a success message. Never amend/rebase others' published work without authorization.
6. After a commit, record its hash in the next checkpoint if useful; do not try to embed a commit's own hash in itself.

## Sprint finish
Run `npm run check` (guard, harness tests, ESLint, TypeScript, static build), plus meaningful feature and browser tests. Add dedicated feature tests as features are introduced. For Supabase changes include two-user and anonymous access tests; generic lint is insufficient. Record actual evidence and unresolved blockers.

Push the sprint branch and create a PR when GitHub access is available and repository work is authorized. Use `.github/pull_request_template.md`; link the sprint record. Use a **merge commit** to preserve focused task commits and branch topology. Merge only within the owner's existing authorization and after checks/review pass; otherwise leave the ready PR with a precise status. Never self-approve a PR. After merge, update STATE/plan/log on the next working branch with the PR reference. Deleting a merged branch is optional: merge commits preserve topology. Never squash by default when the owner wants per-step history.

Do not claim branch protection is enabled merely because a workflow exists. Recommend making CI required in the generated repository and verify the actual settings if configured. GitHub plan/permissions can affect availability.

## Session end / context limit
Update STATE with next action, branch, touched files, outstanding checks and blockers. Compact the local notebook to <=120 lines / 8 KB. Put durable facts in tracked docs. Report outcome, checks and the next step in plain language. Future chats should resume without rereading all history.

## Release / recovery
Use `docs/RELEASE.md`. Verify the deployed user journey, not just build success. Keep the last known-good release reference. Revert code with a new commit; schema rollback requires a reviewed data-safe plan or forward migration. Never reset/drop production as a rollback shortcut.
