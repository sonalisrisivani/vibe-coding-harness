# Vibe Coding Harness

Describe an idea. Refine it with your coding agent. Build a small, tested product one sprint at a time — with a clean Next.js frontend, managed Supabase, useful notes and readable Git history.

This repository contains a working static Next.js starter **and** an agent workflow. Markdown does not run an agent by itself: use Codex, Claude Code, Cursor, Copilot, or another coding agent with filesystem/terminal access. Tool availability and permissions determine which cloud actions it can perform.

## Before you share your idea

Paste this into a coding agent with terminal/filesystem access from a workspace where you want the new project. You do not need to clone anything yourself. It asks for a project name first, prepares a fresh repository, then asks for your idea.

```text
Set up a new project using this GitHub template:
https://github.com/sonalisrisivani/vibe-coding-harness

Before asking for my idea, ask only what to name the project if I have not
already supplied a name. Default the new repository to private unless I
request public. Use my connected GitHub account or authenticated GitHub CLI;
if authentication is missing, guide me through sign-in without asking me to
paste credentials into chat.

Create a NEW repository from the template's default branch, then clone that
new repository into a new folder in my workspace. Preserve existing folders
and never push project work to the template repository. Verify that origin
points to my new repository. If the name already exists, ask whether to resume
that project or choose another name; do not overwrite it.

Inside the clone, read AGENTS.md and docs/STATE.md. Follow the harness setup,
install the locked dependencies, run doctor, initialize the project name,
and create the local notebook. Record the verified repository and setup
status in the project docs, and commit setup changes on a setup branch.
Do not create a Supabase project, deploy, or implement product features yet.
If a tool or permission is missing, explain the exact blocker; never claim
to have created or cloned something that you could not verify.

When setup is ready, tell me the repository URL and local folder, then ask:
“What is your project idea?” Wait for my answer. After I share it, refine it
with me, suggest useful improvements, agree on the MVP, and follow the
harness to plan and build one sprint at a time.
```

Creating from the template and cloning the new repository keeps each project's history and remote separate. The manual alternative is below.

## Start your next project manually

1. Click **Use this template → Create a new repository** on GitHub. Choose only the default branch. This gives each project its own history. Clone the new repository, not the reusable template itself.
2. Open the clone in your coding agent. Paste the prompt below with your idea.
3. Answer the short refinement questions and approve the MVP. The agent handles setup, planning, implementation and verification within your authorized scope.

```text
Read AGENTS.md and start this project.
My idea: [describe it in your own words].
Refine it with me, suggest worthwhile improvements, and ask for my opinion
before locking the MVP. Then build it sprint by sprint using this harness.
Use connected GitHub and Supabase tools when available. Keep project notes,
the scratchpad, tests, focused commits and sprint branches up to date.
```

For a fresh chat later:

```text
Read AGENTS.md and docs/STATE.md. Inspect Git, then continue the next
unfinished task in the active sprint. Tell me if an actual decision is needed.
```

If your agent does not auto-read its adapter file, explicitly ask it to read AGENTS.md. Adapters point back to one canonical rulebook; they are not independent copies.

## Run locally

Use Node 24 LTS and npm. Node runs development/build tools; there is no deployed custom Node backend.

```sh
npm ci
npm run doctor
npm run project:init -- my-project
npm run dev
```

Open http://localhost:3000. The starter needs no credentials. When the product needs Supabase, the agent configures `.env.local` using `.env.example`, creates the approved schema/migrations and tests access rules. The landing page is a placeholder for your actual product, not an implemented login/data flow.

```sh
npm run check                         # guard + tests + lint + types + static build
npm run sprint:start -- 01 first-slice # clean main required; does not fetch/pull
npm run build                         # static output in out/
```

Do not use `next start` for this static export. Deploy `out/` to a static host when ready. Hosting authentication, custom domains, email providers or other services may need additional setup; GitHub and Supabase credentials cannot authorize unrelated services.

## What the harness maintains

| File | Purpose |
| --- | --- |
| `AGENTS.md` | Canonical agent behavior and architecture boundaries |
| `docs/BRIEF.md` | Refined idea, approved MVP and exclusions |
| `docs/PLAN.md` + sprint records | Sequential work with observable acceptance criteria |
| `docs/STATE.md` | Small portable handoff for a new chat or machine |
| `docs/PROJECT_LOG.md` | What changed, how to try it, costs, limitations and owner decisions |
| `docs/DECISIONS.md` | Durable technical/product decisions and tradeoffs |
| `.agent/notebook.txt` | Ignored, disposable model scratchpad; created by project:init |
| `docs/CONNECTIONS.md` | Verified targets and setup status without secrets |
| `docs/RELEASE.md` | Real verification, deployment and recovery record |

The notebook stores brief working facts/TODOs, not a reasoning transcript. It is capped at 120 lines / 8 KB, may be edited or cleared, and stays local. Durable state lives in tracked docs. This helps keep context small; it cannot guarantee a particular token saving.

## Git history

Use one branch per sprint, focused commits per completed step, and a merge commit per PR. No permanent develop branch is needed for a solo project.

```text
main      A----------------M----------------N
                         / \              /
sprint/00   B---C---D-----/   \            /
sprint/01                     E---F-------/
```

CI runs checks on pull requests and pushes to main. Make CI a required check in each project's GitHub settings where available. Workflow files do not create branch protection automatically. PR merge permissions remain separate from writing code; the agent follows your existing authorization.

## Stack boundaries

- Next.js App Router, TypeScript, plain CSS to start. Add UI tools only when useful.
- Static frontend + Supabase Auth/Postgres/Storage/Realtime as needed.
- No Express, Flask, API handlers, Server Actions, request-time SSR, middleware or custom backend.
- Private API keys, payment webhooks and privileged jobs need a scope change or an explicitly approved managed server-side exception. Never place secret keys in browser code.
- RLS and database grants enforce access. A hidden button or client-side route guard does not.

The guard catches common architecture drift and oversized scratchpads. It is a heuristic, not a complete security scanner. Product tests, browser checks and real database access tests must be added as the product is built. The starter's tests validate the harness utilities, not a product that does not exist yet.

## Improvements built into this version

1. **Agree on exclusions:** keep tempting extras in a Later backlog.
2. **Build one real user journey early:** prove persistence/auth before polishing every screen.
3. **Require evidence:** distinguish implemented, tested, blocked and deployed.
4. **Separate durable memory from scratch notes:** resume cheaply without losing decisions.
5. **Keep development away from production data:** use replayable migrations and two-user access tests.
6. **Record costs and recovery:** avoid surprise services and irreversible data changes.

Upgrade the harness intentionally between projects; don't auto-overwrite a working project's rules. Record reviewed template upgrades in its decision log. Package versions are pinned with a lockfile; review updates against current official docs when starting a later project, rather than blindly upgrading during a sprint.

## References

- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports)
- [Supabase API access controls](https://supabase.com/docs/guides/api/securing-your-api)
- [GitHub template repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

See `docs/TEMPLATE_VALIDATION.md` for the actual starter checks performed. No Supabase project or hosting deployment is created by cloning this repository.
