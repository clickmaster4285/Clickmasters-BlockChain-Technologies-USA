# 10 — Quality review and validation

Run on 16 December 2026 against a local production build (`next build`, then `next start -p 3110`). Nothing was deployed.

| Check | Result |
|---|---|
| `npx tsc --noEmit -p .` | exit 0 |
| `npx next build` | exit 0; `.next/server/app/blogs/loan-tape-data-validation.html` generated |
| Page status | 200 |
| Title, meta, canonical, OG | As in 09: title 59 characters, meta 153 characters, absolute canonical, robots index,follow |
| Headings | 1 H1, 15 H2, 16 H3 |
| JSON-LD | Organization, WebSite, BreadcrumbList, BlogPosting (headline 73 characters, not truncated), FAQPage (8). All blocks parsed with `json.loads` |
| Internal links | 51 unique paths on the page, all 200 |
| Image files | 13 files (webp, 1920 webp, 1280 and 1920 avif, OG), all 200. All three on-page images have descriptive alt text |
| External links | All 200: ECB AQR PDF, eCFR ×5 (each page contains its section), Broadridge |
| Sitemap | Listed in /sitemap-blogs.xml |
| Blog listing | Listed on /blogs |
| `npm run check:titles` | 507 pages: 0 duplicates, 0 missing, 0 over 60 characters. The 5 WIDE titles are all pre-existing location pages |
| ESLint | New image script clean after Prettier. pages.mjs at 233 errors, the HEAD baseline. data/blogs.ts and index.ts clean |
| Mobile (390×844, CDP emulation) | scrollWidth 390 = clientWidth 390. Tables scroll inside their own containers; checked at the error table and the test matrix |
| Desktop (1440×900) | Pipeline diagram and test matrix render correctly; table of contents lists all 14 entries |
| Line endings | md and blogs.ts/index.ts/BlogUrls.md CRLF; pages.mjs LF (existing conventions) |

## Editorial review

- Covers the upstream data problem only. Waterfall mechanics, tranche types and ERC standards are not re-explained.
- Every example uses fictional IDs, and examples are labelled. There are no statistics, loss amounts or client stories.
- The ECB AQR manual, Reg AB and the due-diligence rules are described as benchmarks or context, not as requirements for private deals.
- The article says plainly that a hash proves a file is unchanged, not that it is accurate, and that a contract cannot verify loan records.
- Borrower data is shown off-chain only, with pseudonymous keys in the example.
- The diagram shows validation before calculation, a marked off-chain/on-chain boundary, and the statement that the contract cannot verify the original records.

## Fixes during review

- Replaced eCFR URLs I had guessed with verified `section-` URLs, then confirmed each page contains its section.
- Added the due-diligence context paragraph so the cited rules 240.15Ga-2 and 240.17g-10 appear in the article body.
- Pipeline diagram: moved the arrow and its label so they no longer overlap the calculation box.
- The external-link loop skipped the last URL of each list, because the files had no trailing newline. Rechecked those URLs: all 200. That includes intervasp.org on the Travel Rule article, whose 10-quality-review was updated.
