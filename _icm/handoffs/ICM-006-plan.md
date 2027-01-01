# ICM-006 plan: desktop QR option (T3, seo-site)

Base `bee73e5`. Nothing built. Evidence marked [measured] came from the baseline build or a scratch prototype outside the repo.

**Problem.** 20 of 31 `app_store_click` events (2026-12-02 to 12-29) were on desktop. The app runs on iPhone and iPad. The site has no QR code [measured].

**Current state [measured, 81 built pages with store links]**

| Surface | Pages | Store links | Campaign today |
| --- | --- | --- | --- |
| Homepages, en / localized | 1 / 14 | nav, exercise summary, final CTA | `web-home` / none |
| Hubs, en / localized | 2 / 28 | nav, article CTA, footer | `web-mpphub` on one; the rest UTM only, except the `/th/english-ear-training/` defect below |
| Pair pages, en / localized | 21 / 14 | nav, most have hero, article CTA, footer | `web-bitbeat`, `web-fillfeel`, `web-shipsheep`; rest UTM only |
| 404 | 1 | 2 links | none; excluded (utility page) |

Every hub and pair page has exactly one `.seo-cta` with one store link. Every homepage has one `.final-cta`. Dynamic in-exercise CTAs copy the page's first store href.

**Approach**
1. Commit one static file, `public/app-store-qr.svg`. All pages share it. Payload:
   `https://apps.apple.com/app/apple-store/id6753882308?pt=128210308&ct=web-qr&mt=8`
   Generate once with `qrcode@1.5.4` (MIT) run outside the repo: level M, margin 4, black on white. No dependency is added. Output is deterministic, 2,402 bytes, SHA-256 `577f86ee1b126721774e0a10e88fd913e7fbf5d96534950d1e7f3c28123e84aa`.
2. `src/app-store-qr.js`: eligibility, URL constant (reusing the app ID and provider token), and a pure HTML transform that adds one `<figure class="store-qr">` after the link in `.seo-cta`. Register it in `vite.config.js` after the campaign-link plugin.
3. Homepages: put the same figure in `index.html` after `#final-app-store-cta`, using `data-i18n`, then regenerate. English runtime language switching then works as it does for other copy.
4. Caption for 15 locales in the supplemental translations; the SEO transform reads the same key. English: "Scan with your iPhone or iPad to open Soundwise in the App Store." No price or "free" wording. Draft translations are below.
5. CSS: hidden by default; shown at `(min-width: 768px) and (hover: hover) and (pointer: fine)`. 148 px image, fixed size, `loading="lazy"`. No user-agent checks, no JavaScript.
6. The figure is not a link, so it cannot fire `app_store_click`. The existing button stays above it and is the fallback.

**Exclusions.** `/bit-vs-beat/`, `/fill-vs-feel/`, `/ship-vs-sheep/`, `/live-vs-leave/`, `/sit-vs-seat/`. `conversion_serp_cta_v1` is still registered and its closure (T-4) is unapproved; a second store path would change its outcome metric. They held 5 of the 20 desktop clicks. Localized ship/sheep pages are not in the experiment and are included. Eligible total: 75 pages (15 homepages, 30 hubs, 16 English and 14 localized pair pages).

**Attribution.** One token, `web-qr`. Apple allows 30 characters and shows a campaign only after first-time downloads from at least five users, credited within 24 hours ([Apple](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/)). At about 20 desktop clicks per 28 days, per-page tokens would stay below that. Cost: no page or locale breakdown. No new GA4 event: a page cannot see a scan, and an always-visible image has no interaction to record.

**Prototype [measured, 3 pages, Chromium, scratch copy]:** visible at 1440 and 768 px with a mouse; hidden, with no QR request, at 375 px and on an emulated 1024 px touch tablet; no horizontal overflow. Screenshots of all three pages decoded to the exact payload with ZXing, a separate decoder.

**Files.** New: `public/app-store-qr.svg`, `src/app-store-qr.js`, `scripts/app-store-qr.test.mjs`. Edit: `vite.config.js`, `index.html`, `src/landing-supplement-translations.js`, `src/style.css`, `docs/analytics-and-attribution.md`, `docs/seo-growth-execution.md`.

**Tests.** Pinned SVG hash; one figure per eligible built page, none on excluded pages; caption per locale; QR absent from every `<a>`; existing hrefs, GA4 events and head metadata identical to baseline. Then `npm test`, `npm run build`, AGENTS.md validators, decode of built-page screenshots, Chromium plus WebKit if available at 375/390/768/1024/1440, keyboard, RTL, completion state and failed-image fallback.

**Risks.** (1) Reach: on desktop the block sits about 2,700 px down `/three-vs-tree/` and 5,100 px down `/ar/` [measured]; many clicks happen in the nav or hero first. (2) The `/de/`, `/fr/`, `/es/` and `/it/` App Store storefronts had no listing on 2026-11-14 (tracker D4); a QR does not fix that. (3) A tablet with a trackpad may show the QR. (4) Scanning on a physical phone is untested.

**Measurement.** Day 0 is the deploy date (not set). At about 7 days check function only; at 28 and 56 days compare `web-qr` downloads if Apple reports them, desktop `app_store_click` sessions by page and locale, and desktop sessions, against the prior 28 days. Read clicks and QR downloads together: fewer clicks can mean substitution. Keep if nothing regresses; investigate if clicks fall at least 30% with no `web-qr` data at 56 days; revert on any broken destination, event or layout.

**Rollback.** Revert the single ICM-006 commit. No data or settings to undo.

**Draft captions**
ja iPhoneまたはiPadで読み取ると、App StoreのSoundwiseが開きます。 · zh 用 iPhone 或 iPad 扫码，在 App Store 中打开 Soundwise。 · yue 用 iPhone 或 iPad 掃描，在 App Store 開啟 Soundwise。 · ko iPhone 또는 iPad로 스캔하면 App Store에서 Soundwise가 열립니다. · es Escanea con tu iPhone o iPad para abrir Soundwise en App Store. · pt Escaneie com seu iPhone ou iPad para abrir o Soundwise na App Store. · vi Quét bằng iPhone hoặc iPad để mở Soundwise trên App Store. · th สแกนด้วย iPhone หรือ iPad เพื่อเปิด Soundwise ใน App Store · id Pindai dengan iPhone atau iPad untuk membuka Soundwise di App Store. · tr Soundwise’ı App Store’da açmak için iPhone veya iPad’inizle tarayın. · ru Отсканируйте камерой iPhone или iPad, чтобы открыть Soundwise в App Store. · ar امسح الرمز بجهاز iPhone أو iPad لفتح Soundwise في App Store. · fa با iPhone یا iPad اسکن کنید تا Soundwise در App Store باز شود. · hi-ur (Hindi) Soundwise को App Store में खोलने के लिए iPhone या iPad से स्कैन करें।

**Found, not in scope.** `/th/english-ear-training/` uses provider token `127297995`; every other campaign link uses `128210308`. Its downloads may not be credited to this account. Needs its own row.
