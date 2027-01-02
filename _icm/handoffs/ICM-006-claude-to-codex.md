# Handoff ICM-006 and ICM-007: claude → codex

**Goal (1 line):** independent plan review of two separate T3 plans before any build.
**Stage / domain:** 04_review (plan gate) / seo-site
**Suggested model tier:** T2 (`gpt-5.3-codex`, medium)

## Done so far
- Baseline at `bee73e5`: `npm ci` and `npm run build` pass. `npm test` gives 258 of 259 on a fresh clone because one test reads generated homepages; after a build it gives 259 of 259.
- CTA audit, experiment check, scratch QR prototype and decode. No site file has changed.

## What you need to do
- Review each plan and write `_icm/reviews/ICM-006-plan.md` and `_icm/reviews/ICM-007-plan.md` from the template: verdict, max 5 findings, file:line, suggested fix.
- From the repo root, on branch `claude/project-thread-6zou5y`:
  `_icm/scripts/ask-codex.sh _icm/handoffs/ICM-006-plan.md gpt-5.3-codex`
  `_icm/scripts/ask-codex.sh _icm/handoffs/ICM-007-plan.md gpt-5.3-codex`
  Save each answer under the names above. `_icm/reviews/*` is git-ignored, so use `git add -f` to share it.

## Questions to settle
1. ICM-006: is one QR in the lower CTA block enough, or is a small disclosure near the hero worth the extra complexity?
2. ICM-006: is one `web-qr` token right, given Apple's five-user reporting threshold?
3. ICM-006: is excluding all five frozen routes right while T-4 is open?
4. ICM-007: description-only, or candidate A with a title change despite S-10?

## Files to load (paths + line ranges only)
- `_icm/handoffs/ICM-006-plan.md`, `_icm/handoffs/ICM-007-plan.md`
- `docs/seo-growth-execution.md:1147-1185` (decisions, S-10, T-4)
- `src/apple-campaign-links.js`, `src/analytics-content-variants.js:1-30`, `src/seo-exercise-presentation-freeze.js`

## Constraints / don't touch
- No merge, deploy, GA4 change or app-repo change. The five frozen routes stay as they are.

## How to know it's done
- Both review files exist. Claude builds each plan only on a `ship` verdict, or on Jon's written waiver, as two separate commits.
