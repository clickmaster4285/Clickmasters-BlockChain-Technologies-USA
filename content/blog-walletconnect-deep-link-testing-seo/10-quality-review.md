# 10 · Quality review and validation (16 Dec 2026, local only)
| Check | Result |
|---|---|
| `npx tsc --noEmit -p .` | Passed |
| `npx next build` (twice; second after splitting a section) | Exit 0; 557/557 pages |
| `npm run check:titles` | 0 duplicates/missing/over 60; 5 pre-existing WIDE location titles |
| ESLint pages.mjs | 233 = existing baseline; image script 0 |
| Page /blogs/walletconnect-deep-link-testing | 200; title 46; meta 151; self canonical; index, follow; 1 H1; 17 H2 after split |
| JSON-LD | Organization, WebSite, BreadcrumbList, BlogPosting, FAQPage (7) |
| Internal links | 51 unique, all 200 |
| External links | 17 unique, all 200 |
| Images | hero + diagram 200; OG in og:image |
| Sitemap / /blogs listing | present |
| Mobile section heights (390×844) | first pass 5,371px (handoff section) → split; now max 4,218px |
| Horizontal overflow at 390px | none (scrollWidth 390) |
| Screenshots mobile/desktop | hero, RN section render correctly |
| Service page / existing blogs modified | No (git status) |
Not done: no tests in the matrix were executed (it is a design); no deploy; no keyword metrics.
