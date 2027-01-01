# Board — english-minimal-pairs-landing

| id | task | stage | domain | owner | tier | status |
|----|------|-------|--------|-------|------|--------|
| ICM-003 | Map key files into domains/seo-site/CONTEXT.md | 01_intake | seo-site | claude | T1 | done 2026-12-17 |
| ICM-004 | Review ICM-003 map against the repo; fix gaps (max 20 entries) | 04_review | seo-site | codex | T1 | open |
| ICM-005 | Check ICM routes and stage gates across both repos. Scope includes _icm contracts, path existence and package scripts | 04_review | seo-site | codex | T1 | checked 2026-12-20 |
| ICM-006 | Desktop QR option beside existing App Store CTAs (owner assignment 2027-01-01, workstream A) | 02_plan | seo-site | claude | T3 | plan ready; BLOCKED on Codex plan review |
| ICM-007 | Search snippet changes on selected English contrast pages (owner assignment 2027-01-01, workstream B) | 02_plan | seo-site | claude | T3 | plan ready; BLOCKED on Codex plan review |

Acceptance, ICM-006: one working QR per eligible desktop page; App Store links and events unchanged; QR decodes to one approved URL; hidden on phones and touch tablets; frozen routes untouched.
Acceptance, ICM-007: only approved snippet fields change; canonical, hreflang, sitemap, H1, body, JSON-LD and exercises identical; frozen routes and `/live-vs-leave/` untouched.
Context widened for ICM-006/007: `docs/seo-growth-execution.md`, `docs/growth-portfolio-materials.md`, `docs/contrast-journey-experiment-v1-analysis.md`, `seo/experiment-design-task-intent-2026-09-22.md` (experiment status); `docs/analytics-and-attribution.md` (attribution contract); `docs/messaging-framework.md` (copy); `src/main.js`, `src/style.css`, homepage generator and App Store validators (CTA audit).

## Needs Jon

- ICM-006/007: the plan gate needs a Codex review. Codex is not available in the cloud container. Run the review in `handoffs/ICM-006-claude-to-codex.md`, or waive the gate.
- ICM-006/007: T-4 in `docs/seo-growth-execution.md` (close `conversion_serp_cta_v1`) is still unapproved, so five routes are excluded, including `/bit-vs-beat/` and `/fill-vs-feel/`.
