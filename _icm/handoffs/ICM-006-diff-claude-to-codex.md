# Handoff ICM-006 and ICM-007 diff review: claude → codex

**Goal (1 line):** independent diff review of two separate builds before 05_ship.
**Stage / domain:** 04_review (diff gate) / seo-site
**Suggested model tier:** T2

## Done so far
- Base `bee73e5`, branch `claude/project-thread-6zou5y`. Plan reviews: `_icm/reviews/ICM-006-plan.md`, `ICM-007-plan.md`.
- ICM-006 build: `a5132ac`. ICM-007 build: `5a9be10`. Each reverts cleanly on its own.
- Change from plan: the image alt text is "Soundwise", because an existing localization test allows only that or an empty alt on the homepage.

## What you need to do
- `git diff a5132ac~1 a5132ac` and `git diff 5a9be10~1 5a9be10`.
- Write `_icm/reviews/ICM-006-diff.md` and `_icm/reviews/ICM-007-diff.md` from the template (`git add -f`).

## Files to load (paths + line ranges only)
- ICM-006: `src/app-store-qr.js`, `vite.config.js` (`addAppStoreQr`), `src/style.css` (`.store-qr`), `index.html` (`.store-qr`), `scripts/app-store-qr.test.mjs`, `storeQrCaption` in `src/landing-supplement-translations.js`, "Desktop App Store QR" in `docs/analytics-and-attribution.md`, section E2 of `docs/seo-growth-execution.md`
- ICM-007: lines 16-28 of both pair pages, `scripts/seo-snippet-descriptions.test.mjs`, `seo/snippet-descriptions-2027-01-01.md`

## Evidence
- `npm ci && npm run build && npm test`: 270 of 270. Build first: one older test reads generated homepages.
- Passing: `validate:` landing-copy, funnel-tracking, app-store-tracking, seo-conversion-matrix, seo-exercise, seo-architecture, internal-links, localized-homepages, content-routes, breadcrumbs, exercise-engine, faq-parity, word-audio; `validate:localized` on all 14 localized pair pages.
- Built output against base: 132 HTML, XML and text files. With the QR removed, only the six approved description tags differ. Titles, canonical, hreflang, sitemap, JSON-LD and store links are identical.
- Chromium, production build, external requests blocked: 80 of 80 page and width checks pass (10 pages; touch 375, 390, 768, 1024; mouse 700, 768, 1024, 1440). No horizontal overflow or QR layout shift. Touch and 700 px views never request the image.
- All 75 rendered codes decode with ZXing to one URL. The five experiment routes and 404 have none.
- Clicking the QR sends no event; clicking a store button sends one, with its old URL. One exercise start and one completion with stubbed audio. JavaScript off and image blocked: button and caption remain.
- Input emulation: touch-only tablet hidden; touch primary with a secondary trackpad hidden; trackpad primary shown.
- Decode yourself: screenshot `.store-qr` from `npm run preview`, then `pip install zxing-cpp pillow` and `python -c "import zxingcpp,sys;from PIL import Image;print(zxingcpp.read_barcodes(Image.open(sys.argv[1]))[0].text)" shot.png`.

## Not verified
- WebKit and Firefox (not installed here), a physical phone scan, a real screen reader, native-speaker review of the 14 translated captions.

## Constraints / don't touch
- No merge, deploy or GA4 change. ICM-008 (Thai provider token) is separate.

## How to know it's done
- Both diff reviews exist with a verdict. Only `ship` moves a row to 05_ship.
