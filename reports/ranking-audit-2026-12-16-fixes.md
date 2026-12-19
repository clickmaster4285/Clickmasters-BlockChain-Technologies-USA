# Ranking audit (16 Dec 2026): ticket-by-ticket verification and fixes, blockchain site

**Date:** 19 Dec 2026
**Scope:** clickmastersblockchaintechnologies.com only
**Source of truth:** `ranking-audit-2026-12-16.xlsx` (Tickets and Checks sheets)

## How to read this report

- **What was skipped, per the user's instruction ("ignore server and git ons"):**
  - server work (PF-01 TLS/nginx; BCT-02 latency and edge cache);
  - git operations: nothing was committed.
- **Nothing was deployed.**
- **"Live" means production** at https://clickmastersblockchaintechnologies.com, which still runs an older build.
- **"Local" means the current source:** production build (`npm run build` + `next start -p 3110`).
- **A local PASS is not a production PASS.** Production passes only after the deploy listed in `reports/OWNER-DECISIONS.md` §1.

## Tools used

The crawls use scratchpad scripts, which are not part of the repo:
- **`audit2.cjs`** reads the sitemap and fetches all 553 URLs. For each it records bytes, title, description, H1s, FAQPage question counts, Article fields, main-content words and internal links.
  - Its link regex was fixed during this pass: links with a `#hash` had been dropped.
- **`a2sum.cjs`** summarises the crawl.
- **`ldcheck.cjs`** checks JSON-LD, FAQ, canonical and sitemap.
- **Image-size scripts** fetch every `<img src>` and `srcset` URL.
- **Puppeteer** with Chrome at 375×812 and 1440×900.

## Results

| ID | Audit claim | Live check command | Actual result | Action taken | Re-check result | PASS/FAIL |
|---|---|---|---|---|---|---|
| PF-01 | `www` TLS certificate invalid | `curl -sI https://www.clickmastersblockchaintechnologies.com`; `curl -skI …` | Certificate verification fails; with `-k`: 200, nginx/1.24.0; `http://www` 301 → `https://www` | None: server item, skipped per user | Same | **FAIL** (server; owner decision 2) |
| BCT-01 | Mobile first screen is a "Welcome to… / Where decentralization begins" splash; H1 and CTAs hidden | Puppeteer 375×812 at 1 s and 10 s, live vs local; `curl -s … \| grep "Welcome to"` | Live: splash text in HTML, first screen blank or splash at 1 s. Local: no splash in HTML or source; H1 and both CTAs visible at 1 s | None (already fixed in source) | Local screenshot shows H1 and CTAs at 1 s | **PASS local / FAIL live** (needs deploy) |
| PF-02 | Organization schema incomplete (no parent, sameAs, address); old logo | Organization JSON-LD extraction, live vs local | Live: name, phone, email, foundingDate 2022; no parent; old logo. Local adds `parentOrganization` Clickmasters (founder Amjad Khan) and the blockchain logo; no sameAs or address (no verified profiles or address) | None this pass (entity work done 19 Dec) | Same | **PARTIAL**: sameAs and address are owner decision 4 |
| PF-03 | 130 pages >300 KB; max 786 KB | `node audit2.cjs <base> out.json` + summary | Live: 130/552 (23.6%) >300 KB, 29 >400 KB, max /services 786 KB. Local first crawl: 29 (5.2%) >300 KB, **1 >400 KB** (homepage 448 KB, grown by the new SecurityTesting, Evidence and NetworkChoice sections) | Homepage: 7 server sections made client components (their markup was sent twice, as HTML and in the RSC payload). SecurityTesting and NetworkChoice take the server-only `Figure` as a prop from `app/page.tsx`. Visible HTML unchanged: 17 H2s, 3,810 words, 123 links, 15 FAQ Q&As | Local: 25/553 (4.5%) >300 KB, **0 >400 KB**, max 390 KB; homepage 459 → 362 KB; no hydration or console errors | **PASS local / FAIL live** |
| BCT-02 | Slow TTFB, no edge cache | — | — | Skipped per user (server) | — | **NOT DONE** (server) |
| BCT-03 | 77 of 130 image files >100 KB (largest `dapp-blockchain-network-comparison-1920.webp` 210 KB) | Fetch every `<img src>` and `srcset` URL from all 553 pages; on-disk sizes | Live: full-size WebP files of 200 KB or more served. Local: `<img src>` fine, but `srcset` still listed `-1920.webp` and 3840-px masters: 1,638 of 4,245 files (38.6%) >100 KB | `Figure` (`components/content-page/Blocks.tsx`), `CaseStudyCover.tsx`, `BlogPost.tsx`: when AVIF copies exist, the WebP `<img>` uses only the 1280-px copy (all 864 are <100 KB); the 1920-px and master WebPs are no longer referenced | 0 of 2,960 image URLs >100 KB (AVIF/WebP accept); 6 of 377 `next/image` URLs >100 KB only for clients that accept neither AVIF nor WebP (0.2% of all image URLs); images render at 375 and 1440, 0 broken | **PASS local / FAIL live** |
| BCT-04 | /comparison: phrase not in H1, no direct answer, counter "57" vs 23 linked, not in nav, no ItemList | Fetch /comparison; parse title, H1, text after H1, guide links, JSON-LD; compare with sitemap | Local: title "Blockchain Comparison Guides \| Clickmasters" (43); H1 "Blockchain Comparison: Choose the Right Platform, Network and Tools" (67); about 50-word answer under the H1; links all 58 sitemap guides; counter "46 guides" = 46 head-to-head cards = ItemList `numberOfItems`; BreadcrumbList + CollectionPage/ItemList present; in the "Plan & Compare" mega-menu (built on open) and the footer on every page | None (already fixed in source) | Same | **PASS local** (H1 and title FAIL live) |
| BCT-05 | /services/smart-contract-development: phrases missing from headings, 422 KB | Fetch page; check 8 phrases in title, H1, H2s and first 100 words; bytes | Local: 7 of 8 phrases placed; "smart contract development service provider" only in body; 325 KB | Intro sentence now opens "As a smart contract development service provider, …" (md source + rebuilt JSON; only that JSON changed, diff checked) | All 8 phrases pass; homepage anchor "smart contract development company" present; **321 KB** (with the BCT-03 srcset change) | **PARTIAL**: size FAIL; cutting copy is owner decision 8 |
| PF-04 | Titles >60, H1 >70, descriptions >155 | Crawl summary; `npm run check:titles` | Live: 82 H1s >70. Local: 0 titles >60 (0 >561 px), 0 H1s >70, 0 descriptions >155 | None | Same | **PASS local / FAIL live** |
| PF-05 / S13 | Article pages lack named author and image; few dates | Crawl: Article/BlogPosting fields; visible `<time>` and byline in `<main>` | Local: 208 article pages; all have author (Organization), image and datePublished; all 208 show a visible date; 158 show a team byline; 0 name a person | None: named people are owner decision 7 | Same | **FAIL** (owner decision) |
| PF-06 | Illustrative case studies quote precise results | Fetch 20 case studies; search for the audit's figures and other numbers | The audit's examples (1,840 → 8,096, 89%, $28,000, 6.4-month payback) are gone live and local. Remaining numbers are sourced third-party statistics or design parameters; every case study shows "Illustrative"; the homepage counter links /about#check-us | None | Same | **PASS** on figures; evidence-status template is owner decision 3 |
| BCT-06 | FAQPage on pages with fewer than 3 questions | Crawl: FAQPage `mainEntity` counts; `ldcheck.cjs` | 0 pages with <3 questions (live and local); 0 schema/visible-text mismatches | None | Same | **PASS** |
| BCT-07 | Phone not visible as text | Puppeteer `innerText` on sample pages, desktop and mobile | Phone visible in the footer on every page tested, live and local | None | Same | **PASS** |
| BCT-08 | 12 external links 403/429, 2 no response | curl with browser UA on all 110 links to the flagged domains; real Chrome on failures; one fetch from another network | 97 × 200; CoinDesk (4 × 429 Vercel checkpoint) load from another network; NY DFS and OECD load in Chrome; **6 return 403 everywhere** (5 dfpi.ca.gov, 1 cookcountyil.gov) | None (no link confirmed broken). Ronin claim checked: our "$12 million" matches the article | Same | **PARTIAL**: 6 need a manual browser check (owner decision 9) |
| PF-07 | 180 URLs removed from nav and sitemap still 200 | Sitemap vs link graph; all 575 prerendered routes vs sitemap; old-URL probes | Local: 553 sitemap URLs = 553 crawled; 0 linked URLs outside the sitemap; 0 sitemap URLs without an inlink; the 22 extra prerendered routes are XML sitemaps; `/service/*` → 301; unknown slugs → 404. (The audit's 180-URL CSV is not on this machine.) | None | Same | **PASS local** |
| S5 | Thin indexable pages (<200 words) | Crawl: main-content words | Local: /tools/page/2 (139) and /faqs/page/2 (176), each a one-card page 2 | `lib/listing-page-size.ts`: tools 9 → 5 (10 tools = 5 + 5), faqs 12 → 7 (13 hubs = 7 + 6). Same URLs; page 3 still 404 | 0 pages under 200 words | **PASS local** |
| S7 | Pages with fewer than 3 unique inlinks (pagination aside) | Crawl link graph (hash links now counted) | Live: 13 non-pagination pages (e.g. /portfolio, 6 blogs, 3 services). Local: only pagination pages (page 2/3 of listings) | None | Same | **PASS local / FAIL live** |
| G4 | About names no person or location | Fetch /about | Local names founder Amjad Khan; no location. Live names neither | None (location is owner decision 4) | Same | **PARTIAL** |
| G5 | No third-party profiles describe the blockchain practice | — | Off-site | None | — | **FAIL** (owner decision 4) |
| G7 | Counters and claims inconsistent ("57 guides", old logo text, 1,000+ beside illustrative cases) | Crawl + /comparison check + logo check | Local: counter matches; blockchain logo; "1,000+" owner-confirmed and scoped to all Clickmasters practices | None | Same | **PASS local** |
| S10 / S11 | 5 referring domains; 5 ranking keywords | — | Off-site and over time | None (no artificial links) | — | **FAIL** (track weekly) |
| C5 | No named clients, reviews or certifications on the homepage | Homepage text | Evidence section links verifiable material; no named clients (none confirmed) | None | — | **FAIL** (owner decision 3) |

## Files changed in this pass (not committed, not deployed)

- **Homepage weight (PF-03):**
  - `components/landing/SecurityTesting.tsx`, `NetworkChoice.tsx`, `Evidence.tsx`, `TechStack.tsx`, `Benefits.tsx`, `ProductionIntro.tsx`, `Audience.tsx`: now `"use client"`.
  - `app/page.tsx`: passes the two `Figure`s in as props.
- **Image variants (BCT-03):** `components/content-page/Blocks.tsx`, `components/case-studies/CaseStudyCover.tsx`, `components/blog/BlogPost.tsx`.
- **Smart contract page (BCT-05):**
  - `content/smart-contract-development-seo/05-new-smart-contract-development-content.md`;
  - `data/content-pages/smart-contract-development.json` (rebuilt; the only JSON that changed).
- **Listing page sizes (S5):** `lib/listing-page-size.ts`.
- **New reports:** `reports/OWNER-DECISIONS.md` and this report.

## Validation on the final local build

| Check | Result |
|---|---|
| `npx tsc --noEmit` | clean |
| `npm run build` | exit 0 |
| `npm run test:seo` | 1,211 passed, 0 failed |
| `npm run check:titles` | 553 pages: 0 duplicate, missing, >60 characters or >561 px |
| `node scripts/seo-validate.cjs --base http://localhost:3110` | 2,734 passed, 0 failed |
| JSON-LD check | 553 pages, 2,346 blocks, 0 parse errors, 0 FAQ mismatches, 0 bad canonicals, 0 noindex; sitemap 553 = crawl 553 |
| Puppeteer | homepage at 375×812: no console or hydration errors; figures load as AVIF; content, blog and case-study images render at 375 and 1440 |
