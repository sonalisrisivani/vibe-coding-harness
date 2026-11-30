# Release checklist

Status: not released

- [ ] MVP acceptance criteria have evidence; untested/blocked items are explicit.
- [ ] Lint, types, guard, tests and production static build pass.
- [ ] Real user journey verified in browser, including refresh, logout, expired session, failure/empty states and mobile/keyboard use as applicable.
- [ ] Supabase migrations replay on a disposable environment; RLS denies anonymous/cross-user access as designed. Database advisors reviewed.
- [ ] Owner can locate setup instructions, project log, decisions and known limitations.
- [ ] Hosting account/target and publication scope are authorized; public environment config is set at build time.
- [ ] Auth redirect URLs, email configuration, Storage policies and retention match the deployed origin if used.
- [ ] Spending limits, backup/export approach and recovery steps documented as appropriate.
- [ ] Deployment URL, commit, environment, verification date and actual result recorded below.

## Release record
No deployment yet.

## Recovery plan
Code: revert the responsible change and rebuild/redeploy the last known-good release.
Data: review impact and backup first; use a tested forward fix or explicit rollback migration. Do not assume deleting code reverses a migration.
