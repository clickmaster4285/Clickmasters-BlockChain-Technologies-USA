# Methodology and coverage

## Scope

- **URL inventory.**
  - Source: the live sitemap index at clickmastersblockchaintechnologies.com, with 21 child sitemaps, all of which returned HTTP 200.
  - Result: 534 URLs.
  - Cross-check: the local production build's sitemaps produce the identical 534-URL set.
- **Rendered content.**
  - Every URL was fetched from the local production build of the current source (Next.js `next start`, branch `updated-pages`, build matching the working tree) and from the live site.
  - All 534 returned 200 in both. The robots directive was `index, follow` throughout.
  - The text audited is the visible main content of the rendered HTML. Global header, footer and navigation were removed. Headings, tables, FAQs, link lists and JSON-LD types were kept as metadata.
- **What was scored.** The local build, which is the current source. 315 live pages differ from it (`live-vs-local.csv`):
  - all 18 rebuilt hire pages, which are not deployed;
  - some location and partner pages, whose deployed version is older;
  - about 290 pages where only related-link cards or titles differ.

  The scores therefore describe the site as it will be when the current branch is deployed. For hire pages, the live site still shows the older, weaker versions.
- **Excluded:** nothing. URLs not audited: none.

## How each URL was reviewed

1. **Measured, by script.** For each page:
   - status, title, meta description, canonical, robots, H1;
   - heading structure;
   - main-content word count;
   - estimated page-unique words;
   - 5-word phrase (shingle) overlap with every other page and the closest page;
   - internal links in main content;
   - JSON-LD types.

   A regex scan flagged candidate company claims, stale years, outdated tools and testnets, dollar figures and certification or award words. Each hit was shown with ±160 characters of context.
2. **Candidate cannibalization.** Title-term Jaccard ≥ 0.34, combined with content overlap, produced 197 candidate pairs. These were given to reviewers as leads, not conclusions.
3. **Read and judged in full.** The 534 pages were split into 20 batches of 13–52 pages. Each batch was read in full by a separate AI reviewer (Claude Sonnet) working from a shared brief. The brief contained:
   - the company facts;
   - the rubric;
   - the problem categories;
   - a list of known 2025–26 changes;
   - a limit of 6 web searches per batch.

   For every URL the reviewer recorded:
   - intent, primary and secondary keyword, audience and funnel stage;
   - whether the intent is satisfied;
   - the 8 sub-scores and total;
   - band, main issues, factual status and notes;
   - duplication and cannibalization;
   - recommended action;
   - quoted evidence;
   - how facts were checked.

   All 534 rows are present, each marked `audited: true`, and every total equals the sum of its sub-scores.
4. **Competitor gaps.** Two reviewers covered 16 keywords (see `04-competitor-gaps.md`).
5. **Synthesis.** The lead auditor merged the results, re-ran the sitewide pattern counts on all 534 pages, and verified several disputed points:
   - **Solidity 0.9.0:** released 8 Dec 2026.
   - **OpenZeppelin Contracts:** 5.7.0 is out.
   - **L2BEAT:** renamed ETHBEAT on 4 Nov 2026.
   - **Location pages:** no office claims. The "headquartered" hits are third-party companies, and "office in New York" is an explicit "No" answer.
   - **"2014" and "Clutch" hits:** genuine citations, not company claims.
   - **The Fabric hire page legacy block:** traced to `data/keyword-supplements.json`.

## Scoring rubric

| Dimension | Points |
|---|---|
| Search intent | 20 |
| Accuracy | 15 |
| Depth | 15 |
| Originality | 15 |
| Expertise and trust | 15 |
| Keyword usage | 10 |
| Readability | 5 |
| Internal linking | 5 |

Bands: 85–100 Strong; 70–84 Good; 50–69 Needs meaningful improvement; 30–49 Weak; 0–29 Critical.

## Measured vs inferred

| Data | Type |
|---|---|
| URL list, HTTP status, titles, H1, meta, canonical, robots, word counts, phrase overlap, closest page, link counts, JSON-LD types, live-vs-local differences, sitewide pattern counts | **Measured** (columns prefixed `measured_` in `url-audit.csv`) |
| Search intent, primary and secondary keyword, audience, funnel stage, intent satisfied, all scores, issues, factual status, recommended action | **Inferred** by reviewers from the full page text |
| Search volume, keyword difficulty, CPC, rankings, traffic, backlinks | **Not available. Not estimated.** The Ubersuggest connector was not signed in and no Search Console export was supplied. Keywords in the CSV are inferred targets, not measured demand. |
| Competitor SERP order | Observed in the search tool's results on 15 Dec 2026; not verified Google positions |

## Fact-checking limits (read before acting on a factual flag)

- Reviewers used at most 6 web searches per batch; 10 batches used none, and 17 searches were used in total. Most factual judgements rest on reviewer knowledge plus internal consistency (arithmetic, cross-page contradictions, the page's own sources).
- Many pages cite October–December 2026 events (SEC, CFTC, OCC and FinCEN actions; protocol upgrades; incidents). Reviewers could not verify most of these. They are marked **unverifiable claims** (178 pages), not errors. That label means "confirm before relying on it", not "wrong".
- Items marked [verified] in `03-critical-issues.md` were checked against an external source during the audit. Everything else should be confirmed by the editor before rewriting.
- Twenty reviewers scored different batches. The shared rubric and brief limit drift, but expect a few points of calibration variance between batches. Compare sections by their patterns, not by one or two points.
- Quoted text comes from the extracted page text. Several reviewers saw table header cells or link text missing in extraction (for example empty anchors and unlabeled table rows). These are flagged as "check rendering", not confirmed defects.

## Read-only confirmation

No project source, content, metadata, link, sitemap, redirect or indexing directive was changed. The only additions to the repository are the files in `content/full-site-audit/`. Working files (crawl JSON, extracted text, scripts) were kept outside the project in a temporary folder. No commit, push, deploy or branch switch was made.
