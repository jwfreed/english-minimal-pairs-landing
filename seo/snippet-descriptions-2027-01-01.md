# Snippet change record: cap/cup and three/tree (ICM-007)

A prospective observational change, not a controlled test. Deployed
2027-01-02T02:31Z (merge `56e0959`, PR 2, build commit `5a9be10`). Recrawl date: not known.
First full day: 2027-01-03. Days 1–28: 2027-01-03 to 01-30. Days 29–56: 2027-01-31 to 02-26.
Baseline: 2026-12-05 to 2027-01-01.

## What changes

Only the meta, Open Graph and Twitter descriptions. Titles, H1, body, JSON-LD,
URLs, canonical and exercises stay the same.

| URL | Before | After |
| --- | --- | --- |
| `/cap-vs-cup/` | Can’t hear the difference between “cap” and “cup”? Compare /æ/ and /ʌ/, hear the front-vs-central vowel contrast, and practice with English minimal pairs. | Listen to “cap” /kæp/ and “cup” /kʌp/. Then try a free listening exercise in your browser and choose the word you hear. |
| `/three-vs-tree/` | Can’t hear the difference between “three” and “tree”? Compare /θr/ and /tr/, hear how th changes the opening cluster, and practice with English minimal pairs. | Was that “three” or “tree”? Play both words, listen for /θr/ against /tr/ at the start, then check your ear with a short listen-and-choose exercise. |

`/fill-vs-feel/` and `/bit-vs-beat/` are unchanged because
`conversion_serp_cta_v1` is still open.

## Why

- **Hypothesis:** the old text used phonetics jargon and never said the page has a
  test. Offering audio and a self-check gives a reason to click that an instant
  answer does not.
- **Evidence, 2026-12-02 to 12-29:** cap/cup 1,700 impressions, 0 clicks, position
  7.0; three/tree 2,525 impressions, 5 clicks, 0.20% CTR, position 7.1. Leading
  sampled queries are bare pairs: "cap or cup" 186, "three or tree" 276.
- **Titles kept:** tracker decision S-10 (the `/man-vs-men/` title test).
- **Risks:** Google may show different text; many searchers may want meanings;
  counts are tiny.

## Measurement

- **Day 7:** check indexing and the displayed snippet only.
- **Days 1–28 and days 29–56, separately,** each against the 28 days before release:
  impressions, clicks, CTR, position, queries, device and country in Search Console.
- **Context, not controls:** `/live-vs-leave/` and unchanged pair pages.
- **GA4 only:** exercise starts and App Store clicks from organic landings. Report
  Google Classroom referrals separately here; they do not affect Search Console.
- **Overlap:** ICM-006 adds a QR to both pages. It acts after the click, so search
  metrics stay readable, but later App Store intent cannot be credited to either change.

| Decision | Rule |
| --- | --- |
| Retain | Position within 1 place of baseline and CTR not worse in days 29–56 |
| Investigate | Impressions fall 30% or more while reference pages hold steady |
| Revert | Position worse by more than 3 places in both windows, or a wrong claim |

Retaining is not a finding of success. A flat zero CTR on cap/cup is no evidence of
improvement, and neither are a few extra clicks.

**Rollback:** `git revert` the ICM-007 build commit, then wait for a recrawl.
