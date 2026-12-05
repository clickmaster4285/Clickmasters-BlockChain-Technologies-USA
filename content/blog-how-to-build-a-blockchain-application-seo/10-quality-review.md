# 10 — Quality Review

**Reviewed:** 5 December 2026, on the local build.

## 1. Verification

| Check | Result |
|---|---|
| Build (`node scripts/content-pages/build.mjs`) | 19 sections, 10 FAQs |
| `npx tsc --noEmit -p .` | Pass |
| HTTP status, /blogs/how-to-build-a-blockchain-application | 200 |
| `<title>` / meta description rendered | Match file 09 |
| BlogPosting / FAQPage / BreadcrumbList | 1 / 1 / 1 |
| Six exact service anchors | 1 each, correct targets |
| Internal links (24 unique) | All 200 |
| External links (23) | All 200 |
| Forbidden claims (NDA, fixed-scope, retainer, [CONFIRM]) | 0 |
| Solidity contract and tests | Compile; 2 tests pass, fuzz 256 runs |
| Images | 8 generated (3840 px + 1920 px copies); 6 in-body, matched to H2s; labels checked for overlap |
| Desktop render (1440 px) | Hero, TOC, images, tables and code render correctly |
| Mobile render (390 px) | No horizontal page overflow; code scrolls inside its block |
| Listed on /blogs, linked from earlier posts | Yes |

**Fix made during review:** the monospace font rendered `!=` as a `≠` ligature in code blocks. Ligatures are now turned off for content-page code blocks (`components/content-page/Blocks.tsx`, one class added), so readers see exactly what they copy. This affects every content page with a code block, and only in that way.

## 2. SEO score

Same rubric as file 02 (intent 15 · depth 15 · evidence 15 · freshness 10 · originality 15 · structure 10 · linking 10 · E-E-A-T 10).

| Criterion | Before | This post | Idealogic | Notes |
|---|---|---|---|---|
| Intent match | 0 | 14 | 13 | Steps answer the query directly; the scope note separates "build an app" from "build a chain" |
| Depth | 0 | 14 | 14 | Ten steps, each with decisions and an output; Idealogic is longer |
| Evidence | 0 | 14 | 12 | 23 dated primary sources; tested code |
| Freshness | 0 | 10 | 9 | Dec 2026 tools; retired-tools list |
| Originality | 0 | 14 | 10 | Only ranking page with one worked example and runnable code |
| Structure | 0 | 9 | 9 | Output lines, summary table, TOC; long page |
| Internal linking | 0 | 9 | 9 | Six exact anchors plus 18 contextual links; inbound from 5 posts |
| E-E-A-T | 0 | 8 | 10 | Team byline and verified code; no named author bio |
| **Total** | **0** | **92** | **86** | |

Other competitors: Purrweb 80, Synodus 72, Shakuro 64, Topflight 56, Rock'n'Block 44.

## 3. Open issues (not blocking)

1. **Named author:** a named engineer with a short bio would lift E-E-A-T (also true for the other five posts).
2. **Inbound links from older pages:** `/process` and the two `/howto/` web3 pages should link here (file 09 §5).
3. **Near-duplicate how-to pages:** `/howto/how-to-build-web3-application` and `/howto/how-to-build-web3-app` compete with each other (file 05 §4).
4. **Duplicate slug** `how-to-choose-blockchain-development-company` in `data/howtos.js` (file 05 §4).
5. **`/process` architecture-sprint price** ($8,000–$20,000) is still marked [CONFIRM] on `/process`; if it changes, update Step 3.
6. **Refresh by June 2027:** growthepie L2 share, Safe totals, testnet status and tool versions date quickly.
