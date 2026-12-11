# 10 · Quality Review

Reviewed 11 December 2026.

## 1. What was applied

| Change | Files |
|---|---|
| Resource route renders a registered content page before the legacy template (same hook as /listicles, /tools, /howto) | `app/resources/[slug]/page.tsx` |
| Page entry (`schema: "article"`), built JSON, path list | `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/content-pages/resource-top-blockchain-conferences.json`, `data/content-pages/paths.json` |
| Images (hero, calendar timeline, goal chooser, region map, OG) | `scripts/content-images/pages/resource-top-blockchain-conferences.mjs`, `public/images/resources/top-blockchain-conferences/` |
| Title and description overrides | `config/title-overrides-2026.ts`, `config/description-overrides.ts` |
| Hub card title, excerpt, hero title, `dateModified` (sitemap lastmod) | `data/resources.js` |

The GSC keyword supplement (`content/gsc-keywords/resources-top-blockchain-conferences.md`) no longer renders on this URL because ContentPage does not render KeywordSupplement. Its single query (institutional and TradFi teams) is answered in the Institutional H2 and an FAQ. The file was left in place.

## 2. Verification

| Check | Result |
|---|---|
| `node scripts/content-pages/build.mjs` | 13 sections, 10 FAQs; 0 `[CONFIRM]`/`[VERIFY]` in the JSON; calendar section id `blockchain-conferences-2027-calendar` matches the hero "Jump to the 2027 calendar" anchor |
| `node scripts/seo-validate.cjs --static` | 808 passed, 0 failed |
| `node scripts/check-titles.cjs` | New title 49 chars, not flagged; tool still exits non-zero for 5 older city titles (pre-existing) |
| `npx tsc --noEmit -p .` | Pass (`tsconfig.tsbuildinfo` restored) |
| ESLint `app/resources/[slug]/page.tsx` | 1 prettier error on the existing KeywordSupplement line (present before this change), 2 existing react-refresh warnings |
| Tests | The repo has no test script; none run |
| `npm run build` (production) | Exit 0; `/resources/[slug]` SSG |
| `next start -p 3110` render | 200; title "Top Blockchain Conferences in 2027 \| Clickmasters"; description as registered; self-canonical; robots `index, follow`; OG + Twitter image = new OG; one H1 "Top Blockchain Conferences to Attend in 2027"; one `<main>`; no `id="S:0"` |
| Structured data | Organization, WebSite, **Article** (published 2025-06-23, modified 2026-12-11), BreadcrumbList (Home › Resources › Top Blockchain Conferences 2027), FAQPage (10, all visible); **no Service, no Event** |
| Redirect | `/resources/top-blockchain-conferences-2025` → 301 → canonical URL |
| Local sitemap | `sitemap-resources.xml` lists the canonical URL and not the `-2025` redirect source |
| Internal links | 46 unique paths on the rendered page, all 200 |
| External links | 33 unique; 32 return 200 (GET, redirects followed); `solana.com/breakpoint` returns 429 to scripted requests (rate limit), check in a browser |
| Legacy strings | "2026 and 2027 for Business Leaders", "#1" ranking, Cointelegraph / newswire sources absent from the rendered body |
| Responsive | 390px and 1440px: page scrollWidth = viewport; 4 tables scroll inside their wrappers; images load; screenshots checked |
| Server cleanup | Stopped by PID after confirming CommandLine; port 3110 free |

## 3. SEO score

| Criterion | Max | Before | After | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 8 | 18 | 29-row 2027 calendar with status, four audience groups, region view, how to choose, how to get value, cost FAQ; −2 no ticket prices (not published for most 2027 editions) |
| Keyword & on-page | 15 | 6 | 13 | 2027 primary in title, H1, answer, first H2, description; title and H1 now agree; 21 H2 → 13; −2 no volume data, needs yearly roll-over |
| Depth & originality | 15 | 5 | 12 | Selection-by-goal table, constraints, role picks, attendance checklist, status column; −3 no first-hand attendance notes (none documented) |
| E-E-A-T & accuracy | 15 | 5 | 14 | Every 2027 date checked on the organizer's own site on 11 Dec 2026; unannounced dates marked, not guessed; method section; −1 Breakpoint from the foundation release, browser check pending |
| Structure & AEO | 10 | 4 | 9 | Bold answer naming dates and cities, TOC, 4 tables, H3 per event, 10 standalone FAQs; −1 long calendar on mobile (scrolls) |
| Internal linking | 10 | 2 | 8 | 12 contextual destinations with varied anchors; −2 inbound links recommended (file 09), not added |
| Structured data & technical | 5 | 3 | 5 | Article + Breadcrumb + FAQPage, no Event misuse, page OG, canonical, local sitemap correct |
| Conversion | 5 | 3 | 4 | CTA framed around planning before the event; vendor-question step links to evaluation pages; −1 informational by design |
| Freshness | 5 | 1 | 5 | Leads with 2027; 2026 moved to an archive; checked 11 Dec 2026 |
| **Total** | **100** | **37** | **88** | |

No ranking, impression, indexing or click change is claimed from this work.

## 4. Confirmed vs unannounced (as of 11 Dec 2026)

- **Confirmed date and venue or city (19):** CfC St. Moritz, Consensus Hong Kong, Digital Assets Week Dubai, Digital Assets Week Asia (Hong Kong), ETHDenver, Digital Asset Summit NYC, EthCC[10], TOKEN2049 Dubai, Money20/20 Asia, Consensus Miami, Money20/20 Europe, Signal Week, Bitcoin 2027, Solana Breakpoint, Money20/20 Middle East, Sibos, TOKEN2049 Singapore, Devcon IX, Money20/20 USA. Breakpoint is cited from the Solana Foundation release, pending a browser check.
- **Partly announced (4):** Point Zero Forum (dates and city, no venue), European Blockchain Convention 13 (dates and city, no venue), Korea Blockchain Week (city only), Digital Assets Week USA (year only).
- **Not yet announced:** Digital Assets Week London, DAS London and Asia, Devconnect, LF Decentralized Trust events, Permissionless. The page covers Hyperledger through the LF Decentralized Trust row and claims no cancellation.

## 5. Owner to confirm

1. ClickMasters did not attend, speak at or sponsor any listed event in a way the page should mention. The page makes no such claim.
2. No commercial relationship with any listed organizer (CoinDesk, Blockworks, TOKEN2049, Money20/20, SWIFT, Ethereum Foundation, Solana Foundation and others).
3. Whether to add the recommended inbound links in file 09.

## 6. Problems found elsewhere (not changed)

- **Live sitemap:** the production `sitemap-resources.xml` lists `/resources/top-blockchain-conferences-2025` (a 301 source) and not the canonical URL. The local build is correct, so production is likely running a stale build or a CMS overlay. Check after the next deploy and resubmit the sitemap in GSC.
- `app/resources/[slug]/page.tsx`: prettier error on the KeywordSupplement line (pre-existing).
- `scripts/check-titles.cjs`: 5 city titles over 561px (chattanooga, columbia-sc, corpus-christi, west-palm-beach, winston-salem).

## 7. Re-verify cadence

- Monthly until March 2027: TBA rows (DAW London, DAS London/Asia, Devconnect, Permissionless, KBW dates, Point Zero and EBC venues).
- After each event: move it from the calendar to "past" wording.
- November 2027: roll the page to 2028 (title, H1, answer, calendar; 2027 → archive), keeping the URL.
