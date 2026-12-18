# Site structure fix and re-audit: noindex, click depth, internal links, thin content

**Site:** https://clickmastersblockchaintechnologies.com/
**Branch:** `seo-content-architecture-audit`
**Audited:** 1 Dec 2026, against a clean local production build (`next start`, no other server sharing `.next`).
**Status:** fixed and verified locally. **Not committed, pushed or deployed.** The live site keeps showing these issues until this branch is deployed and recrawled.

**Source:** `affected_urls.csv`, 246 rows across 4 issue types.
**Per-URL results:** [structure-audit-results.csv](structure-audit-results.csv). Each row has the issue, URL, the audit's original value, and the measured status, redirect, robots tag, click depth, inbound links and word count after the fix.

## Result

| Issue | Rows | Before | After | Fixed |
| --- | --- | --- | --- | --- |
| `noindex` | 37 | Linked listing pages served `noindex` | 24 indexable with self-canonical; 13 thin categories 301 to their hub; **0 `noindex` pages linked anywhere on the site** | 37 / 37 |
| `depth3` | 120 | Depth 3; 3–73 inbound links (median 8) | 107 live pages all at **depth 2**; 7+ inbound links (median 11); 12 redirected; 1 removed | 120 / 120 |
| `inlinks_le5` | 61 | 3–5 inbound links | 57 live pages have **7+** inbound links (median 10), all at depth 2; 2 redirected; 2 removed | 61 / 61 |
| `under300words` | 28 | 189–287 words | 25 live pages have **413–969** words (median 811); 3 duplicates redirected | 28 / 28 |

Measured strictly. Inbound links count only links from indexable (200, `index`) pages. Click depth is the shortest path from `/` through indexable pages only. Word count covers `<main>` only, excluding navigation, header and footer.

## What was changed

### 1. `noindex` (37)

The site served every listing page 2+ and every category filter as `noindex, follow`, yet linked to them from every hub.

- **Pagination** (`/comparison/page/2` and the 19 other `/x/page/N` URLs) is now indexable. Each page has a self-referencing canonical and a unique branded title, for example "Blockchain Comparisons | Page 2 of 3 | Clickmasters". This follows Google's guidance for paginated series. Three hubs got a shorter title on page 2+ so the brand still fits: industries, locations and services. All titles are ≤561px.
- **Real categories** (3+ items) are indexable landing pages with their own title and description:
  - `/tools/category/checklist`
  - `/templates/category/development`, `/consulting` and `/tokenomics`
- **Thin or retired categories** (0–2 items) are no longer offered as filters. Their URLs, including the old `?category=` form, 301 to the hub in one hop:
  - tools: `analytics`, `comparison`, `cost-guide`, `template`, `index`, `contact`
  - templates: `partner-program`, `legal`, `audit`, `about`, `blockchain-news`, `blockchain-101`, `faq`
- Letter and search views stay `noindex` and are not linked as crawlable pages.

Files:
- `config/listing-categories.ts` (new allow-list and minimum size);
- `config/metadata.ts` (`isIndexableListingPath`);
- `middleware.ts`;
- `lib/tools.ts`, `lib/templates.ts` (filters offer only qualifying categories);
- `app/industries|locations|service/page.tsx` (shorter page-2+ titles).

`scripts/seo-validate.cjs` now fails if the allow-list drifts from the data.

### 2. Click depth (120) and inbound links (61)

- Every hub ends with a complete A–Z index of its section (`components/SectionIndex.tsx`, on 15 hubs). Every indexable item is one click from its hub and two from the homepage.
- The topic-matched related-links graph (`lib/related-links.ts`) now guarantees each page **8** contextual inbound links where topical neighbours exist (it was 3). Each page can carry up to 5 extra links of this kind.
- One narrow topic got a hand-built cluster ("post-launch operations": deployment automation, monitoring, incident response) in `config/topic-clusters.ts`.

### 3. Thin content (28)

- 24 service pages were rewritten with researched, page-specific copy: 19 city pages and 5 topic pages, each with 4–6 sections and 3–4 FAQs. There are no office, client or statistic claims that couldn't be verified, and prices are the site's own indicative ranges. Details and factual corrections are in section 13 of `md/BLOCKCHAIN_SEO_FIX_REPORT.md`.
- The 3 `/faqs/` city duplicates 301 to their `/service/` pages.
- The content-library hub now links to every section it describes. It also gained a "how to use this library" guide and a short FAQ.

## Verification

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | Pass |
| `npm run build` (with sitemap postbuild) | Pass. ERP API timeouts and 429s were logged and fell back safely, as in previous builds. |
| `npm run check:titles` | 485 indexable pages: 0 duplicate, 0 missing, 0 over 60 characters or 561px, 0 without the brand |
| `seo-validate --static` | 560 passed, 0 failed |
| `seo-validate --base http://localhost:3100` | 1838 passed, 0 failed, 0 warnings |
| Full crawl from `/` | 527 URLs; every one of the 246 rows re-measured; **246 / 246 fixed**; 0 linked `noindex` pages |

## After deployment

1. Deploy with the server stopped (stop → build → start), or build into a separate directory. Building while `next start` serves the same `.next` produces stale pages (see the earlier audit, item C1).
2. Resubmit `sitemap.xml` in Search Console.
3. Re-run your crawler against production. You can also run `node scripts/seo-validate.cjs --base https://clickmastersblockchaintechnologies.com`.
4. Google needs time to recrawl the newly indexable pagination pages and to drop the redirected category URLs.
