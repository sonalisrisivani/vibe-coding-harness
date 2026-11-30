# From idea to approved plan

1. Restate the idea, user, and concrete problem in plain language. Identify whether it fits frontend + Supabase. Avoid asking for technical choices the agent can resolve.
2. Ask 1–3 questions with recommended choices: core user journey, must-have outcome, visual direction or constraint. Reuse information already supplied. For missing low-impact details, propose a default.
3. Suggest 2–3 specific improvements with effort/value tradeoffs. Separate essential MVP work from nice-to-have ideas. Explain private-key/webhook/backend constraints early if relevant.
4. Fill `docs/BRIEF.md`: problem, audience, journey, 3–5 outcomes, exclusions, measurable success and assumptions. Present a short refined proposal and ask the owner to approve or adjust it. Do not treat silence as approval. Record their actual choice.
5. Run `npm run project:init -- my-project-slug` once in the generated repository. It personalizes package metadata and creates the local notebook, without replacing product docs. Update STATE and CONNECTIONS with verified facts.
6. Create a project-specific `docs/PLAN.md` and a sprint file from the template for each near-term sprint. Define checks before coding. If the owner has approved building, start S00 immediately after planning.

Do not repeatedly interview the owner after scope is agreed. Surface major tradeoffs at sprint demos; otherwise continue routine work autonomously. A new idea should update the backlog, not silently expand the current sprint.
