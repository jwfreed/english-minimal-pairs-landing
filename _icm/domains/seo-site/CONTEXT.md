# Domain — getsoundwise.co (Vite multi-page static site, GitHub Pages)

The repo contract is AGENTS.md (production invariants, capability-claim rules).
This file is the short map for routine work.

## Strategy (stable)
- Funnel: search query → contrast page → listening exercise → completion → App Store intent.
- Contrast Journey v1 (from ~Jul 27 2026) on /ship-vs-sheep/, /bit-vs-beat/, /fill-vs-feel/,
  /live-vs-leave/, /sit-vs-seat/; marker `content_variant = contrast_journey_v1`.
- When Soundwise is live (paid) on Google Play, the site must be updated to show it.

## Key files (load these instead of exploring)
- `vite.config.js` — what ships (rollup inputs); `src/seo-page-routes.js` — `SEO_PAGE_SLUGS`
- `src/contrast-catalog.js` — `CONTRAST_CATALOG`, authoritative for real exercises
- `src/seo-page.js` — mounts exercises on SEO pages; `src/exercise-engine.js` — exercise logic
- `src/contrast-journey-catalog.js`, `src/seo-contrast-journey.js` — Contrast Journey experiment
- `src/funnel-tracking.js`, `src/analytics-content-variants.js`, `src/app-store-attribution.js`, `src/apple-campaign-links.js` — tracking and App Store links
- `src/app-capability-resolver.js`, `src/seo-capability-cta.js` — what the app is claimed to do
- `content/pairs/` — contrast page content; `content/locales/` — localized pages (homepages are generated: never hand-edit)
- `index.html`, `landing-copy.json`, `src/landing-copy-runtime.js`, `src/i18n.js` — homepage and copy
- `public/sitemap.xml` — indexed pages only; `docs/site-structure.md` — structure rules
- `seo/` — dated SEO audits and measurement plans (read only the one a task names)

## Checks before "done"
- `npm run build` (prebuild/postbuild run the validators) and `npm test`.
- Targeted: `validate:seo-architecture`, `validate:internal-links`, `validate:funnel-tracking`,
  `validate:seo-exercise`, `validate:localized`. Validators are release gates: fix, never bypass.

## Off-limits without Jon
- `npm run deploy`, `CNAME`, GitHub Pages settings

## Local rule files (auto-loaded by Claude; Codex: read the one for the folder you touch)
- `content/locales/AGENTS.md` — generated homepages, route registration, canonical/hreflang, exercise claims
