# 10 — Quality review and validation

Run on 16 December 2026 against a local production build (`next build`, then `next start -p 3110`). Nothing was deployed.

| Check | Result |
|---|---|
| `npx tsc --noEmit -p .` | exit 0 |
| `npx next build` | exit 0 on both runs (the second run was after the DOI link fix); `.next/server/app/blogs/offline-blockchain-ticketing.html` generated and contains the DOI link |
| Page status | 200 |
| Title, meta, canonical, OG | As in 09 |
| Headings | 1 H1, 15 H2, 11 H3 |
| JSON-LD | Organization, WebSite, BreadcrumbList, BlogPosting (headline 100 characters), FAQPage (8). Every block parsed with `json.loads` |
| Internal links | 52 unique paths on the page, all 200 |
| Image files | 13 files, all 200; the 3 on-page images have descriptive alt text |
| External links | 200: NU Web Group ×2, Softjourn, Tixr, SimpleTix, pretix, doi.org (resolves to Springer). 203: pubmed.ncbi.nlm.nih.gov (cookie interstitial for automated clients; record confirmed through NCBI E-utilities) |
| Sitemap | Listed in /sitemap-blogs.xml |
| Blog listing | Listed on /blogs |
| `npm run check:titles` | 508 pages: 0 duplicates, 0 missing, 0 over 60 characters. The 5 WIDE titles are all pre-existing location pages; the new title is not flagged |
| ESLint | New image script clean after Prettier; pages.mjs at 233 errors, the HEAD baseline |
| Mobile (390×844 CDP emulation) | scrollWidth 390 = clientWidth 390. The validation comparison table and the test matrix scroll inside their own containers |
| Desktop (1440×900) | Duplicate-entry diagram and table of contents render correctly |
| Line endings | md, blogs.ts, index.ts and md/BlogUrls.md CRLF; pages.mjs LF |

## Editorial review

- **Duplicate entry:** the article never says it can be eliminated offline. Every control in the table lists its limit.
- **Blockchain's role:** the article says it does not coordinate disconnected scanners, recommends against writing every scan on-chain, and does not cite finality figures.
- **Rotating codes:** described as reducing screenshot fraud, not ending it.
- **Vendor behaviour:** attributed to the vendor, never generalised.
- **Hypothetical examples:** all labelled; no statistics, deployments or client stories.
- **Privacy:** scan-level and personal data stay off-chain, and the article covers personal data on lost scanners.
- **Diagram:** shows three separate layers and states that scanners never contact the chain at the gate.

## Fixes during review

- Diagram band labels moved clear of the vertical arrows; the "network down" label moved above the band; a stray arrow removed.
- The SSI paper is now cited in the body as well as in Sources, with the volume and a DOI link.
- The link-check loop now appends a trailing newline, so the last URL in each list is checked.
