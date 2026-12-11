# Full-site SEO audit: content, keywords and competitors (11 December 2026)

**Status:** audit only. No page, code, data or production content was changed. The site was crawled from a local production build of the current working tree (branch `updated-pages`, uncommitted work included) on port 3110.

## Executive summary

**Every one of the 522 indexable URLs was audited.** The technical base is clean: all return 200, all are in the sitemap, all are self-canonical and indexable, and each has exactly one H1, unique titles and descriptions, Open Graph, breadcrumbs and alt text.

The ranking problems are in content and structure:

1. **The site has two tiers.** Pages rebuilt from research packages average 3,700–5,400 words, cite primary sources and score 73–88/100. These are the service pillars, industries, case studies, blogs and the new city pages. The legacy template pages do not:
   - `/locations/*`: ~900 words
   - `/hire/*`: ~930 words
   - `/technologies/*`: ~1,000 words
   - short DeFi and exchange service pages: 450–700 words
   - comparisons: average 56/100

   **The biggest commercial gap is `/locations`.** New York, San Francisco, Chicago, Los Angeles and the other large markets get ~900-word template pages. Fort Collins or Laredo get 4,000–6,400 words.
2. **Duplicate topics split rankings.** There are 22 hand-reviewed clusters. The worst cases are three Ethereum-vs-Hyperledger comparisons, five token-launch URLs, three public-vs-private pages, two same-slug "how to choose a blockchain development company" pages and three overlapping hire-developer pages.
3. **Competitor coverage.** Only 144 of 522 URLs had competitor research on file. This pass added live SERP checks for 20 keyword clusters covering 153 URLs. 248 URLs still have no competitor comparison and are listed by name in `03`.

   Where we compete:
   - **Hiring SERPs** are owned by talent marketplaces (Upwork, Toptal, Arc). Our hire pages miss what those pages lead with: vetting, time to hire, trial and engagement model.
   - **City SERPs** are owned by directories (Clutch, DesignRush, GoodFirms). That gives us room to win with real buying guidance.
   - **Some comparison SERPs are stale.** The Ethereum vs Fabric results are mostly 2017–2020 articles, so a current, sourced page has an opening.
4. **One template bug weakens about 4,100 internal links on 388 pages.** Related-link cards put the type label inside the link text, which produces anchors like "Hire Hire DeFi Developer". One change in `components/RelatedLinks.tsx` fixes it.
5. **Claims against house rules remain on template pages:**
   - "24/7 Available" on 10 tools pages
   - an NDA sentence on 5 templates pages
   - "secure, compliant exchange" in an FAQ CTA
   - "11 years" against "since 2014"
   - unsourced ticket percentages on one service page
6. **Sourcing:** 167 editorial and commercial pages cite no external source. 56 of them are comparison pages.
7. **Legacy template structure:**
   - 158 pages mark up card and step titles as H2 (the New York page has 34 H2s across 1,127 words).
   - 82 pages show a FAQ with no FAQPage markup.
   - The 21 location pages have no Service schema.

**Biggest ranking opportunities, in order:**
1. Rebuild the big-city `/locations` pages.
2. Merge and rebuild the hire pages.
3. Settle the comparison duplicates, then make the surviving pages the most current and best-sourced in their SERP.
4. Rebuild or merge the 30 short DeFi and exchange architecture pages.
5. Fix the related-link anchors.

The full order is in `08-roadmap.md`.

## What could not be done, and why

- **Google Search Console:** not connected, so there are no impressions, clicks, CTR, positions or 28-day comparison in this audit, and none were estimated. The 51 `content/gsc-keywords` supplement files (queries the owner supplied earlier) were used as keyword targets, without metrics.
- **Keyword volumes, difficulty and CPC:** the keyword tool is not authorized. No figures are given anywhere.
- **Backlinks and authority:** no data source. Authority is described qualitatively.
- **SERP checks:** 20 clusters, not every URL. The search tool approximates Google results but is not a rank tracker.

## Files

| File | Deliverable |
|---|---|
| [01-url-inventory.csv](01-url-inventory.csv) | 1. Complete URL inventory: 522 URLs, sitemap file, status, indexability, canonical, words, research coverage, audited flag |
| [page-by-page/](page-by-page/) | 2 and 8. Page-by-page audit in the 17-point structure, one file per section, sorted by priority |
| [03-competitor-analysis.md](03-competitor-analysis.md) | 3. Competitors: 20 live SERP clusters (top 5 URLs, what ranks, gaps), 144 URLs with research on file, and the 248 URLs not yet compared |
| [04-keyword-gap.md](04-keyword-gap.md) | 4. Keyword audit and gaps: keyword sources, title/H1 misses with assessments, possible stuffing, missing SERP terms per page, intent mix |
| [05-content-quality-and-on-page.md](05-content-quality-and-on-page.md) | 5. Content quality and on-page audit: technical checks, depth by section, E-E-A-T, verified claims, template defects |
| [06-cannibalization.md](06-cannibalization.md), [06-cannibalization-data.md](06-cannibalization-data.md) | 6. Cannibalization: 22 hand-reviewed clusters with owner and action, plus all detected pairs |
| [07-internal-linking.md](07-internal-linking.md), [07-internal-linking.csv](07-internal-linking.csv) | 7. Internal linking: pages with no contextual inbound links, 81 source→destination recommendations with anchor and reason, exact-match anchor concentration |
| [08-roadmap.md](08-roadmap.md) | 8. Priority roadmap: Critical, High, Medium, Low |
| [09-master-seo-audit.csv](09-master-seo-audit.csv) | 9. Master spreadsheet: one row per URL, 53 columns (metadata, structure, links, keywords, intent, score, issues, every recommendation) |
| README.md | 10. This executive summary |

## Method

- **Crawl:** every URL in `/sitemap.xml` and its section sitemaps, plus every internal link found on those pages (none were outside the sitemap). Measurements use `<main>` only.
- **Primary keyword per page:** taken, in order of preference, from the keyword supplement file, the research package, or the page title. The CSV column `keyword_source` says which.
- **Quality score (0–100):** a transparent heuristic, not a ranking prediction. It adds up:

  | Factor | Points |
  |---|---|
  | Depth against the page-type norm | 20 |
  | Keyword in title, H1, intro and an H2 | 20 |
  | Heading structure | 10 |
  | FAQ | 10 |
  | Title and description length | 10 |
  | Contextual inbound links from non-hub pages, and outbound internal links | 10 |
  | External sources | 10 |

  Penalties: generic phrasing −10 at most, no competitor research −5.
- **Priority:**
  - Critical: cannibalization with a same-intent page, an indexability fault, or a commercial page under 300 words.
  - High: score below 65, a commercial page with no competitor research, or thin content.
  - Medium: score below 80, or more than three issues.
  - Low: everything else, plus the legal and contact pages.
- **Claims:** a pattern scan, then each hit was read in context. The master CSV column is the raw pattern flag; the verified list is in `05`.
- **Scripts** (scratchpad, not in the repo): `crawl.cjs`, `packages.cjs`, `analyze.cjs`, `serp.cjs`, `report.cjs` and `report2.cjs`.
