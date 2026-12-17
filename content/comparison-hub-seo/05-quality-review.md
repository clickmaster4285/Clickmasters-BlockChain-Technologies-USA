# Quality Review: /comparison

**SEO score: 42 → 88.** It is held back by the thin near-duplicate guides in the library, which need owner decisions based on per-URL data.

## Verification (local production build, port 3110, 11 Dec 2026)

| Check | Result |
|---|---|
| seo-validate --static | 808 passed, 0 failed, 0 warnings |
| check-titles | 0 duplicate, 0 missing, 0 over 60 chars. 5 over 561px, all /services city pages and none from this change |
| tsc --noEmit | Clean |
| eslint (page.tsx, comparison-topics.ts) | 0 errors. 1 warning about `generateMetadata` (fast-refresh), which existed before this change |
| next build | Success |
| /comparison, /page/2, /page/3 | 200, self-canonical, index,follow |
| Title / description (page 1) | 58 / 150 chars |
| JSON-LD page 1 | Organization, WebSite, BreadcrumbList, CollectionPage (ItemList 57/57), FAQPage (6). No Article |
| JSON-LD pages 2–3 | Organization, WebSite, BreadcrumbList |
| H1 | One per page |
| Duplicate ids / broken in-page anchors | None / none |
| Links on page 1 | 101 internal: all 200. 10 source links: all 200 |
| Playwright 390px and 1440px | No horizontal page overflow; the platform table scrolls inside its own card on mobile |
| Console | Only the site-wide GTM CSP block, which happens on every page on localhost |

## Fixed during verification

- The paginated description was cut off ("…with practical decision. Page 2 of 3."). The base string was shortened, so pages 2 and 3 now read "…and enterprise ledgers. Page N of 3."
- Prettier formatting in page.tsx.

## Deviations from the brief

- No consolidation or redirects. The brief requires per-URL GSC, backlink and traffic data first, and only query lists exist. See 02-url-inventory-and-overlaps.md.
- "1,000+ projects since 2022" kept. It is an approved claim on record with the owner.
- Gap topics recommended, not created: interoperability and bridges, data availability, key management and recovery, tokenization architectures.

## Owner items

1. Export GSC Performance → Pages for /comparison/* (16 months) and a backlink list. Then decide the consolidation candidates in 02.
2. Remove "50+ exchange deployments" from crypto-exchange-white-label-vs-custom, or provide evidence for it.
3. Decide whether the industry/use-case guides stay under /comparison.
4. After deploy, request indexing for /comparison in GSC and check that the new OG image shows in a share preview.
