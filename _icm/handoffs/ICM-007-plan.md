# ICM-007 plan: search snippets on selected pages (T3, seo-site)

Base `bee73e5`. Nothing built. Search Console figures are the owner's, 2026-12-02 to 12-29.

**Recommendation.** Change the meta description on `/cap-vs-cup/` and `/three-vs-tree/` only. Keep both titles. Leave `/fill-vs-feel/` and `/bit-vs-beat/` alone.

| Page | Impr. / clicks / CTR / position | Decision |
| --- | --- | --- |
| `/fill-vs-feel/` | 2,320 / 2 / 0.09% / 6.0 | Excluded: active `conversion_serp_cta_v1` treatment |
| `/bit-vs-beat/` | 2,127 / 2 / 0.09% / 5.7 | Excluded: same |
| `/cap-vs-cup/` | 1,700 / 0 / 0.00% / 7.0 | Description only |
| `/three-vs-tree/` | 2,525 / 5 / 0.20% / 7.1 | Description only |

**Experiment status.** `src/analytics-content-variants.js` still assigns the variant to both excluded pages, `scripts/conversion-serp-cta.test.mjs` pins their titles, and T-4 in `docs/seo-growth-execution.md` (close as inconclusive) is unapproved. Their titles and descriptions are already the treatment, added 2026-09-01.

**Why not change titles**
- The tracker stopped bare-pair title rewrites (S-10). After the `/man-vs-men/` title test, impressions went 1,633 to 598 and clicks stayed 2 to 2. That is one uncontrolled page, but it is the only direct evidence.
- The two pages already using "Pronunciation: Hear the Difference" have the lowest non-zero CTR of these four. `/live-vs-leave/` keeps the same title format as cap/cup and three/tree and has 0.33% (25 / 7,479). Observational, not proof.
- The current titles already hold the exact pair and "Pronunciation", so they match the query samples.
- The owner's assignment reopens this question, so an owner or reviewer may still prefer candidate A.

**Intent.** The samples are bare pairs: `cap or cup` 186, `cup or cap` 134, `cap vs cup` 121, `cup vs cap` 75; `three or tree` 276, `three vs tree` 169, `tree vs three` 112, `three and tree` 80. They do not say whether the searcher wants meaning or sound. The tracker judges bare-pair searches mostly meaning-seeking and often answered by an AI Overview. Expect a small effect at best.

**Live results, 2027-01-01.** Checked with a web search tool, not Google's own page, so no positions or snippets are claimed. "cap vs cup pronunciation" and "three vs tree pronunciation" returned pronunciation videos, dictionaries and single-word audio pages. "cap or cup" and "three or tree" returned encyclopedias, dictionaries and shopping pages, which fits mixed intent. Soundwise did not appear in any of the four lists.

**What the pages offer [checked].** Both pairs are in `CONTRAST_CATALOG`, both pages mount that exercise, and recorded audio exists for all four words. The learner can play both words, then hears one and chooses. The current descriptions never say there is a test, and "front-vs-central vowel contrast" and "opening cluster" are jargon.

**Current descriptions**
- cap/cup: Can’t hear the difference between “cap” and “cup”? Compare /æ/ and /ʌ/, hear the front-vs-central vowel contrast, and practice with English minimal pairs.
- three/tree: Can’t hear the difference between “three” and “tree”? Compare /θr/ and /tr/, hear how th changes the opening cluster, and practice with English minimal pairs.

**Candidates**

| Page | A: title and description | B: description only (selected) |
| --- | --- | --- |
| cap/cup | "Cap or Cup? Hear Both Words and Test Your Ear" + "Cap has /æ/; cup has /ʌ/. Play each word, then choose the one you hear in a short listening exercise." | Title unchanged. "Hear “cap” /kæp/ and “cup” /kʌp/ one after the other, then test yourself: a word plays and you choose which one it was. Free in your browser." |
| three/tree | "Three vs Tree: Listen to /θr/ and /tr/, Then Test Yourself" + "Three starts with the th sound; tree starts with t. Listen to both and check which one you hear." | Title unchanged. "Was that “three” or “tree”? Play both words, listen for /θr/ against /tr/ at the start, then check your ear with a short listen-and-choose exercise." |

"Free in your browser" describes the web exercise, not the paid app. Drop it if the reviewer thinks it could be read as the app.

**Mechanism.** The snippet promises something an instant answer cannot give: audio and a self-check. **Risks:** Google may ignore the description; clicks may come from people who wanted meanings; tiny counts.

**Change.** `meta description`, `og:description` and `twitter:description` in `content/pairs/cap-vs-cup/index.html` and `content/pairs/three-vs-tree/index.html`. JSON-LD, title, H1, body, links and canonical stay as they are. Other pages checked for overlap: no other page targets either pair; `/cup-vs-cop/`, `/thin-vs-tin/` and the hub target different terms.

**Tests.** New focused test for the two descriptions, single title and description tags, and catalog plus mount support. Compare every built page's head with the baseline: only these two may differ. Then `npm test`, `npm run build` and the AGENTS.md validators.

**Measurement.** Record the deploy date and the recrawl date. At about 7 days check indexing only. At 28 and 56 days compare impressions, clicks, CTR, position, queries, device and country with the prior 28 days and the year's nearest comparable window if one exists. References: `/live-vs-leave/` and unchanged pair pages, as context and not as controls. Split out Google Classroom referrals, which used `/cap-vs-cup/` in October. ICM-006 also touches both pages, after the click, so search metrics stay separable but on-page App Store intent does not.
- Retain: position within 1 place and CTR not worse at 56 days.
- Investigate: impressions down 30% or more while reference pages are steady.
- Revert: position worse by more than 3 places for two windows, or a wrong claim.
- No success claim from a few extra clicks.

**Rollback.** Revert the single ICM-007 commit, then wait for a recrawl.
