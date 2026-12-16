# 10 Quality Review

All checks were run locally on 16 December 2026 against a production build (`npx next build`, then `next start -p 3110`).

| Check | Command or method | Result |
|---|---|---|
| Type check | `npx tsc --noEmit -p .` | Passed |
| Production build | `npx next build` | Exit 0, run twice (before and after the section split); 0 errors in log |
| Page status | curl /blogs/cross-chain-crypto-transfer-reconciliation | 200 |
| Title | Rendered HTML | "Cross-Chain Crypto Transfer Reconciliation \| Clickmasters" (57 chars) |
| Meta description | Rendered HTML | 152 chars |
| Canonical / robots | Rendered HTML | Self canonical; index, follow |
| Headings | Rendered HTML | 1 H1 (101 chars); 19 H2 including template sections; 19 H3 |
| JSON-LD | Rendered HTML | Organization, WebSite, BreadcrumbList, BlogPosting (headline 101 chars), FAQPage (8 Q&A) |
| Tables and code | Rendered HTML | 7 tables (event types, data fields, protocol identifiers, decision table, provenance, 2 matrix tables with 20 cases); 1 ts code block |
| Internal links | curl every internal href on the page | All 200 |
| External sources | curl with browser user agent | All 15 source URLs 200 |
| Images | curl all 9 files | All 200 |
| Sitemap / listing | /sitemap-blogs.xml, /blogs | URL present in both |
| Title widths | `npm run check:titles` | 0 duplicates, 0 over 60; the 5 over 561px are the known pre-existing location pages |
| ESLint | `npx eslint scripts/content-pages/pages.mjs` and the new image script | 233 (unchanged baseline); image script clean |
| Mobile / desktop overflow | CDP 390×844 and 1440 | scrollWidth = clientWidth on both |
| Section reveal | Section heights at 390px | First build: matching section 7,168px (over the ~7,000px limit). After moving the decision table and code to their own H2: tallest section 3,921px; screenshots show content visible |
| Code | tsc 5.9.3 strict + Node 24 (code/*.ts.txt) | Compiles; six decision cases and two rescale checks give the expected outputs |
