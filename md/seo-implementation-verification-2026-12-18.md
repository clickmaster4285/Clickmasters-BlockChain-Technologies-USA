# SEO, Performance, Content and Verification Implementation: Final Report

**Site:** https://clickmastersblockchaintechnologies.com/
**Date:** 18 December 2026
**Branch:** `updated-pages` (all changes uncommitted; nothing pushed, deployed or restarted)
**Backup:** `D:\clickmasters-backups\blockchain-2026-12-18-1138\`, made before any change. It contains `tracked-changes.patch`, `untracked-files.tgz`, `git-status.txt`, `diffstat.txt`, `base-commit.txt` and `CinematicEntry.tsx` (the removed component).

## Status key

| Status | Meaning |
|---|---|
| FIXED AND VERIFIED | Changed and checked where it counts (for this report that means only the backup, since nothing is deployed) |
| IMPLEMENTED BUT NOT LIVE-VERIFIED | Changed in code and verified against a local production build (`next build` + `next start`). Live check pending deployment |
| BLOCKED BY OWNER INPUT | Needs data, access or a decision only the owner can give |
| NOT FIXED | Still open; the reason is given |
| NOT APPLICABLE | Does not apply to this site |
| ALREADY RESOLVED | Already correct; verified, no change needed |

All "verified locally" results below come from a production build served on port 3110. Every URL came from the site's own sitemap (553 URLs).

## Summary

| Stage | Item | Status |
|---|---|---|
| 0 | Dated backup before changes | FIXED AND VERIFIED |
| 1 | www hostname serves another site's TLS certificate | BLOCKED BY OWNER INPUT (server access) |
| 2 | Organization schema: `alternateName` | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 2 | Organization schema: `sameAs`, address, legal name, brand casing, logo strapline | BLOCKED BY OWNER INPUT |
| 3 | "180 unlinked URLs" | ALREADY RESOLVED (no orphan 200 pages; hubs now static, see Stage 3) |
| 4 | Homepage splash screen delaying the H1 | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 5 | HTML weight: `/services` | IMPLEMENTED BUT NOT LIVE-VERIFIED (785 KB → 270 KB) |
| 5 | HTML weight: other pages over 300 KB | NOT FIXED for 72 pages (down from 130); see Stage 5 |
| 6 | Images over 100 KB | ALREADY RESOLVED for the images browsers download |
| 7 | H1s over 70 characters | IMPLEMENTED BUT NOT LIVE-VERIFIED (95 shortened; 0 remain) |
| 7 | Titles over 60 characters / metas over 155 / duplicates | ALREADY RESOLVED (0 / 0 / 0) |
| 7 | 5 titles over 561 px; 3 pagination titles without the brand | NOT FIXED (minor, also on live) |
| 8 | Smart contract page: H1, direct answer, phrases, homepage anchor | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 9 | Comparison hub: title, H1, direct answer, counter, ItemList | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 9 | Main-nav link to `/comparison` crawlable in server HTML | NOT FIXED (design trade-off, owner decision) |
| 10 | Case studies: template-level illustrative notice, "Modelled" labels | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 10 | Article dates consistent | ALREADY RESOLVED |
| 10 | Named authors | BLOCKED BY OWNER INPUT |
| 11 | FAQ: at least 3 visible questions wherever FAQPage schema is present | ALREADY RESOLVED |
| 12 | Phone format and header phone visibility | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 12 | Header CTA overflowing the header at 1280–1535 px (also on live) | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 13 | External links: 2 broken | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 13 | External links: 1 source site down (FIFA Collect, 503) | NOT FIXED (recheck; may be temporary) |
| 14 | Build, type check, lint, crawl, screenshots, console | Done locally; see "Final double-check" |

The previous round's code fixes are also still undeployed: 24-hour ISR, static hub pages, `<picture>` images, city H1s, comparison Article schema and the footer Portfolio link (see `md/TECHNICAL_SEO_REMEDIATION_STAGE1_AUDIT.md`). They ship in the same deployment.

---

## Stage 0: Backup

`D:\clickmasters-backups\blockchain-2026-12-18-1138\` holds the full uncommitted state at the start of this brief. To restore: check out `base-commit.txt`, apply `tracked-changes.patch`, then extract `untracked-files.tgz`. The git index was not changed. One accidental `git rm --cached` was undone at once, and `git diff --cached` is empty.

## Stage 1: www TLS certificate (BLOCKED BY OWNER INPUT)

`www.clickmastersblockchaintechnologies.com` presents the certificate of `clickmastersartificialintelligencecompany.com`. The cause is Nginx on the shared server: there is no `listen 443` block for the www name. The fix needs server access and authorization, and it must not touch the AI site's blocks. A ready runbook is at `docs/seo-fix-2026-12/www-tls-runbook.md`. TLS verification was not disabled anywhere.

## Stage 2: Organization data

- **Done:** `alternateName: "Clickmasters Blockchain Technologies"` was added in `lib/structured-data.ts`. That is the site's own name (the domain, and 166 uses in the live copy), not a legal-name claim. Verified in the rendered homepage JSON-LD.
- **Blocked (owner data needed; nothing invented):**
  1. Official profile URLs for `sameAs` (LinkedIn, X, Clutch, GitHub and so on). `config/site.ts` has `sameAs: []`.
  2. Whether a public business address exists and may be published. `config/company.ts` has `officeAddress: null`.
  3. A legal name, if there is one to publish.
  4. Canonical brand casing: `ClickMasters` (schema and body) or `Clickmasters` (title suffix and author string).
  5. The logo image reads "Digital Marketing Agency & Software House". Keeping that on this site is a brand decision.

## Stage 3: "180 unlinked URLs" (ALREADY RESOLVED)

The CSV the earlier report was based on (`checks\bct_removed_status.csv`) is not on this machine, so the set was rebuilt from repository history (717 historical URLs):

- No historical URL is a live 200 page outside the sitemap: 211 are 301/308, 1 is 410 and 1 is 404.
- Every sitemap page has an internal link.
- The likely cause of the "180" count was the dynamically rendered hub pages timing out for the crawler. Those hubs are now static, and their pagination pages are real routes.
- **This round:** the four filter views (`/glossary/filter`, `/resources/filter`, `/templates/filter`, `/tools/filter`) had entered the sitemap and returned 404 when requested directly. They exist only behind the middleware rewrite. They are now excluded in `lib/sitemap.ts`: the sitemap has 553 URLs, all 200.

## Stage 4: Homepage splash (IMPLEMENTED BUT NOT LIVE-VERIFIED)

`<CinematicEntry />` was removed from `app/page.tsx` and the component file was deleted. A copy is in the backup folder. It ran timers of up to 4 seconds and played `/media/intro.mp4` over the page before content appeared.

**Verified locally:** at 375×812, one second after navigation, the H1 ("Blockchain Development Company Building Secure, Scalable Web…") is at y=166 and visible. The "Book a Free Strategy Call" CTA is on screen, no full-screen overlay exists, and the console shows no errors.

`public/media/intro.mp4` is now unused. It was left in place; it is a cleanup candidate.

## Stage 5: HTML weight

**Changes:**
1. **`components/service/ServiceCard.tsx`**
   - It was a client component that received the entire service object, so every card serialized its full page content into the RSC payload. It is now a server component that receives only slug, title, eyebrow and summary.
   - Its classes moved to `svc-*` rules in `app/styles.css`.
   - Its arrow icon is now a CSS mask of the same lucide shape, so it no longer ships as a client component per card.
2. **`components/content-page/Blocks.tsx`**
   - The repeated class strings on paragraphs, links, code, lists and table rows were replaced with short `cp-*` classes. Each class `@apply`s exactly the same utilities.
   - Text nodes no longer get a wrapper `<span>`.
   - Class strings are sent twice (in the HTML and the RSC payload), so this cuts 10–20% from long articles.

**Visual parity check:** computed styles were compared between live and local on three long pages (`/howto/how-to-launch-a-token`, `/services/crypto-wallet-development`, `/blogs/uniswap-v3-price-range`). The check covered 22 properties per element on paragraphs, links, code, strong, list items, numbered markers and table rows and cells: 3,932 checks in all. The only differences were colour values rounded differently in the fifth decimal place, which is invisible. Spacing, font, size and borders are identical.

| Page | Live before | Local after |
|---|---|---|
| `/services` | 785 KB | **270 KB** |
| `/services/smart-contract-development` | 447 KB | 386 KB |
| `/howto/how-to-launch-a-token` | 570 KB | 458 KB |
| Pages over 300 KB | 130 | 72 |
| Pages over 400 KB | 29 | 7 |
| Median page | n/a | 182 KB |

**Not fixed: 72 pages still exceed 300 KB.** The largest are `/services/crypto-wallet-development` (511 KB), `/services/asset-tokenization-platform` (499 KB) and `/services/cosmos-sdk-appchain-development` (478 KB). What remains is mostly:

- **Long articles themselves.** Some are 8,000+ words, and the text is sent twice by the App Router (HTML plus RSC payload).
- **Shared page furniture:** the header, footer and keyword supplement.

Further cuts would mean structural work, such as rendering long content outside the RSC payload or splitting very long pages. Under the brief's "do not cut every page to an arbitrary word count" rule, that is a separate decision.

## Stage 6: Images (ALREADY RESOLVED for served images)

Every responsive variant browsers download is under 100 KB:

| Variant | Files | Over 100 KB | Median | Max |
|---|---|---|---|---|
| AVIF 1280 | 848 | 0 | 27 KB | 49 KB |
| AVIF 1920 | 848 | 0 | 43 KB | 78 KB |
| Open Graph images | 170 | 0 | 23 KB | 33 KB |

**Measured in headless Chrome (scrolled to load lazy images):**

| Page | Width | Images | Total | Any image over 100 KB |
|---|---|---|---|---|
| Homepage | 390 px | 25 | 79 KB | none |
| Homepage | 1440 px | 27 | 82 KB | none |
| `/blogs` | 390 px | 43 | 977 KB | none |
| Smart contract page | 390 px | 10 | 220 KB | none |
| Smart contract page | 1440 px | 10 | 8 KB | none |
| `/case-studies` | 1440 px | 28 | 476 KB | none |
| A case study | 1440 px | 9 | 63 KB | none |

- The WebP 1920 fallbacks (median 132 KB) only reach browsers without AVIF support. The 3840 WebP masters are not loaded by any page.
- **Cleanup candidates (not deleted):** six unreferenced originals in `public/media/`: `cta-bg.png` 2.6 MB, `tools-hero.png` 1.8 MB, `services-bg.jpeg`, `testimonials-bg.jpg`, `dominate-bg.jpeg` and `hero.jpg`, 7.4 MB in total. Only README.md and agent.md mention them, and no page loads them.

## Stage 7: H1s, titles and meta descriptions

**H1s (IMPLEMENTED BUT NOT LIVE-VERIFIED):** 95 H1s over 70 characters were shortened by hand, keeping the main keyword at the front. They break down as:

- 19 case studies
- 31 blogs
- 43 service and location pages
- the smart contract page
- `/comparison/hardhat-vs-foundry`

The comparison pagination pages now read "Blockchain Comparison Guides — Page N of M".

- On case studies, the modelled results were taken out of the H1s (for example "$48M TVL" and "340% More Repeat Visits"), in line with Stage 10.
- Sources were updated in `scripts/content-pages/pages.mjs`, in each package's markdown H1 line and in 68 package READMEs. The content JSON was regenerated only for the affected pages, and unrelated build drift was reverted.
- Result across all 553 URLs: every page has exactly one H1, **0 are over 70 characters** and there are 0 duplicate H1s.

**Titles and metas:** 0 titles over 60 characters, 0 meta descriptions over 155, 0 missing, 0 duplicate titles. `npm run check:titles` lists two minor items, both identical on live:

- 5 location titles are wider than 561 px.
- 3 pagination titles lack the brand suffix: `/hire/page/2`, `/industries/page/2` and `/industries/page/3`.

## Stage 8: Smart contract page (IMPLEMENTED BUT NOT LIVE-VERIFIED)

`/services/smart-contract-development`:

- **H1:** "Smart Contract Development Company: Secure Contracts for Real Value".
- **Direct answer:** a 50-word answer directly under the H1, containing "smart contract development solutions".
- **Enterprise heading:** "Blockchain Smart Contract Development Services for Enterprises". Its only anchor link was the page's own table of contents, which was regenerated.
- **Homepage anchor:** a link with the anchor "smart contract development company" was added in the "Security reviews" pillar of `components/landing/ProductionIntro.tsx`. The main homepage paragraphs carry a "keep the wording" note, so they were left alone.
- **Cost section:** it already lists cost factors only, with no prices, and links to the cost guide.
- **Cannibalization:** the only other "smart contract development company" target is a legacy `data/md-services.js` entry; the registered content page owns the URL.

## Stage 9: Comparison hub

**IMPLEMENTED BUT NOT LIVE-VERIFIED:**

- **Title:** "Blockchain Comparison Guides | Clickmasters".
- **H1:** "Blockchain Comparison: Choose the Right Platform, Network and Tools".
- **Direct answer:** 52 words under the H1. It names Ethereum, Solana, Hyperledger Fabric, Layer 2, wallets and DeFi, all of which have guides.
- **Counter:** "57 guides in the library" matches the CollectionPage ItemList (57 entries, 57 unique). The page links all 57, and all 57 return 200.
- **Schema:** BreadcrumbList is present site-wide.

**NOT FIXED (owner decision):**

- The main nav does list `/comparison` (Insights → Plan & Compare). However, dropdown panels are mounted only on hover or focus, by design: "so their markup isn't shipped in every page's HTML". The server HTML header has only 3 links (logo, phone and CTA).
- Crawlers find `/comparison` through the footer and the Plan & Compare pillar page instead.
- Server-rendering all nav panels would add weight to every page, which works against Stage 5. This is a trade-off to decide, not a defect to patch silently.

## Stage 10: Case studies and article dates

**IMPLEMENTED BUT NOT LIVE-VERIFIED:**

- **Notice under the H1:** every case file (`app/case-studies/[slug]/page.tsx`) now shows a boxed notice directly under the H1: "Illustrative scenario. The client, figures and results in this case file are modelled examples, not verified client results or a named client engagement." It sits above the narrative and the figures. Before, the clear notice was only at the end of the page.
- **Results ledger:** labelled "Modelled figures · not verified client results".
- **Hub cards:** result labels now read "Modelled · …" instead of "Growth Result" or "Growth achieved" (`components/case-studies/CaseStudyCard.tsx`).
- **Schema:** none of the 20 case-study pages has Review or client-related schema. They carry FAQPage, BreadcrumbList and Organization only.

**ALREADY RESOLVED:** all 207 Article, BlogPosting and NewsArticle pages have `datePublished`. None has `dateModified` earlier than `datePublished`, and every visible date matches the schema date. The 11 calculators show "Published …" as text that matches their schema.

**BLOCKED BY OWNER INPUT:** all article authors are the Organization. Named authors need real people and the owner's consent.

## Stage 11: FAQ (ALREADY RESOLVED)

All 285 pages with FAQPage schema have at least 3 questions, and every question in the schema was found in the visible `<main>` text. No questions were added.

## Stage 12: Phone and header (IMPLEMENTED BUT NOT LIVE-VERIFIED)

- **Phone display:** changed to "+1 325 202 4074" (`config/site.ts`). `tel:+13252024074` links are unchanged.
- **Header phone number:** previously visible only at 1536 px and wider. It is now visible at 640–1279 px as well. At 1280–1535 px the desktop menu needs the space, so the phone shows as an icon there. Below 640 px it is an icon too; the number is in the mobile menu ("Call …") and the footer.
- **CTA overflow:**

  | Viewport | CTA right edge, before (live) | Header right edge | CTA right edge, after |
  |---|---|---|---|
  | 1280 px | 1354 px (past the viewport) | 1251 px | 1238 px |
  | 1366 px | 1356 px | 1336 px | 1323 px |

  At 1280–1535 px the button now reads "Book a Call". The wording is neutral on purpose, because the consulting pages must not call the enquiry "free". The full label returns at 1536 px.
- **Tested:** 375, 640, 768, 1024, 1280, 1366 and 1440 px. No horizontal overflow, and the header height is a constant 62 px.

## Stage 13: External links

All 1,913 unique external links found in the rendered pages were checked with a browser user agent. Every link that failed was then opened in headless Chrome.

| Result | Count | Meaning and action |
|---|---|---|
| 200 / 202 / 203 | 1,650 | OK |
| 403 | 193 | Bot protection (sec.gov 55, bls.gov 26, consumerfinance.gov 9, fatf-gafi.org 7, others). Credible sources; kept |
| 429 | 43 | Rate limiting (ecfr.gov 39, coindesk 4); kept |
| FTC "404" (9) and Federal Register (1) | 10 | Chrome shows "The request resembles an abusive automated request": bot blocks, not missing pages; kept |
| Connection timeouts (state legislature sites in WA, IL and TX) | 7 | Not reachable from this machine's location (likely geo-blocking); unverified, kept |
| HTTP/2 errors in headless Chrome (McKinsey, QuickBooks, Nasdaq) | 3 | Bot protection; unverified, kept |
| Errors to the script but load in Chrome (NC DOJ, PJM, FRED, European Blockchain Convention, SC statehouse, PRIA) | 6 | OK |
| **Ronin post-mortem** (`roninchain.com/blog/posts/back-to-building-…`) | 1 | **Broken (real 404).** Ronin's own alternatives also 404. Replaced on `/blogs/blockchain-vs-traditional-software-development` with Chainalysis's report, which states the same three facts (173,600 ETH, 25.5M USDC, five of nine validator keys), checked in Chrome |
| **`kb.etherscan.com`** EIP-7702 article | 1 | **Broken (domain gone).** Replaced on `/services/gamefi-development-company` with the same article at `info.etherscan.com`, checked in Chrome |
| FIFA Collect blog | 1 | 503 "no healthy upstream". NOT FIXED: likely a temporary outage. Recheck before replacing (`/services/blockchain-development-sports`) |

## Stage 14 and final double-check

| Check | Result |
|---|---|
| `npm run build` | Exit 0 (final run after the last change) |
| `npx tsc --noEmit` | Exit 0 |
| ESLint on changed files | 0 new problems. One error predates this work: an `eslint-disable` comment for an unregistered rule in `Blocks.tsx`, also in HEAD. The `react-refresh` warnings are the project norm |
| Prettier on changed files | Pass. `app/styles.css` and `scripts/content-pages/pages.mjs` were already non-Prettier and were deliberately not reformatted, to avoid unrelated churn |
| `npm run test:seo` (static) | 1,196 passed, 0 failed, 0 warnings |
| `npm run check:titles` | 0 duplicates, 0 missing, 0 over 60 characters |
| Local crawl of all 553 sitemap URLs | 553 × 200; 0 `no-store`; 0 noindex; 0 canonical mismatches; exactly one H1 per page, none over 70 characters; 0 duplicate titles or H1s; 0 JSON-LD parse errors |
| Screenshots (headless Chrome) | Homepage at 375×812 after 1 s; header at 375, 640, 768, 1024, 1280, 1366 and 1440 px; `/services`, `/comparison` and a case study at 390 and 1440 px; smart contract page at 1440 px; homepage services intro. No horizontal overflow and no console errors on any of them |
| Live verification | Not possible: nothing is deployed. Every changed item is marked "not live-verified" |

**Rules followed:**

- No URL changes and no deleted pages.
- No invented addresses, profiles, authors, clients, prices or dates. No Review schema.
- No questions added to satisfy schema thresholds.
- No credible source removed for blocking bots.
- No other ClickMasters website inspected or modified.
- No commit, push, deploy or server change.

## After deployment: what to check live

1. Owner: authorize the Nginx www block (Stage 1 runbook), then confirm that `https://www.…` returns a single 301 to the apex.
2. Re-run this crawl against live. Expect 553 × 200, no H1 over 70 characters, `/services` around 270 KB, and the Organization `alternateName` present.
3. On a phone, open the homepage and confirm the H1 shows with no splash.
4. At about 1280 px, confirm "Book a Call" sits inside the header.
5. Open one case study and confirm the illustrative notice sits under the H1.
6. Submit the sitemap in Search Console (the 4 filter URLs are gone from it).

## Files changed in this round

**Code and styles:**
- `app/page.tsx`; `components/landing/CinematicEntry.tsx` (deleted)
- `components/service/ServiceCard.tsx`, `app/services/hub-view.tsx`
- `components/content-page/Blocks.tsx`, `app/styles.css` (`cp-*` and `svc-*` blocks appended)
- `components/landing/Navbar.tsx`, `config/site.ts`
- `components/landing/ProductionIntro.tsx`
- `app/comparison/hub-view.tsx`, `config/title-overrides-2026.ts`
- `app/case-studies/[slug]/page.tsx`, `components/case-studies/CaseStudyCard.tsx`
- `lib/sitemap.ts`, `lib/structured-data.ts`

**Content and data:**
- `scripts/content-pages/pages.mjs` (91 H1 lines)
- H1 lines in 95 `content/*-seo/` source files and 68 READMEs
- `content/smart-contract-development-seo/05-…md`
- Two link fixes, in `content/blog-blockchain-vs-traditional-software-development-seo/11-page-content.md` and `content/gamefi-development-company-seo/11-page-content.md`
- The regenerated JSON for those pages in `data/content-pages/` (96 files)

---

## Follow-up: open items worked on (18 December 2026, second pass)

The request was "fix the still open ones". Each item below was verified against a fresh local production build: all 553 URLs return 200, `test:seo` passes 1,196 checks, and `tsc` and the build succeed. Nothing was deployed or committed.

| Open item | Outcome | Status |
|---|---|---|
| 72 pages over 300 KB | Now **51** (7 → **3** over 400 KB; heaviest 511 → 432 KB; median 184 KB). See below | IMPLEMENTED BUT NOT LIVE-VERIFIED (51 remain, NOT FIXED) |
| Menu links missing from server HTML | Footer now links the 10 pillar hubs the menu headings point to. Each hub links its children, including `/comparison` via Plan & Compare | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 3 pagination titles without the brand | `/hire/page/2` and `/industries/page/2`/`3` now end with "\| Clickmasters" | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 5 titles over 561 px | West Palm Beach fixed (536 px). Chattanooga, Columbia SC, Corpus Christi and Winston-Salem kept on purpose: fitting means dropping "Company" from the target keyword, while today only the trailing brand is clipped by 1–22 px | 1 IMPLEMENTED; 4 kept (decision) |
| FIFA Collect link (503) | FIFA Collect's whole blog backend is down; the site itself works and search still indexes the post (dated 21 July 2026). Credible primary source; kept per the brief's rule. Recheck later | NOT FIXED (temporary outage) |
| Unused media (`intro.mp4` + 6 originals, 7.4 MB) | Deleted from `public/media/`. Copies are in `D:\clickmasters-backups\blockchain-2026-12-18-1138\public-media\`, and git still has them. The stale `CinematicEntry` line in agent.md is marked as removed | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| www TLS certificate | Needs server access and your authorization (runbook ready) | BLOCKED BY OWNER INPUT |
| `sameAs`, address, legal name, brand casing, logo strapline, named authors | Need your data or decisions; nothing invented | BLOCKED BY OWNER INPUT |

**How the weight came down (no visible change):**

- Text runs in content pages render as plain strings (no keyed wrapper per run in the RSC payload).
- List items no longer carry a marker `<span>` and a wrapper `<div>`. The dot and the number are now `::before` boxes placed exactly where the flex layout put them (`.cp-uli`, `.cp-oli` in `app/styles.css`).

**Parity check:** item height, text start position, and marker position, size and colour were compared between live and local for 271 list items on four long pages. Result: **0 differences**.

**Tried and reverted:** server-rendering the header's mega-menu panels so their 90 links are in the HTML. Measured cost: **+129 KB on every page** (`/contact` 58 → 187 KB; pages over 300 KB 72 → 301). The footer hub links above get the same crawl path for about 1 KB.

**Still over 300 KB (51 pages):** these are the longest articles (7,000+ words). The App Router sends their text twice (HTML plus RSC payload). Going further means restructuring or splitting those pages, which is a content decision.

## Third pass: closing the roadmap-audit gaps (18 December 2026)

All of this is local and undeployed. It was verified on a fresh `next build` served with `next start -p 3110`.

| Item | What changed | Verified (local rendered HTML) |
|---|---|---|
| BCT-01 hub | The 12 planning/industry pages that share `/comparison/` are moved out of the grid, counters and ItemList into a linked "Related Planning and Industry Guides" list. Their URLs are unchanged. Pagination counts use the same split (`lib/listing-pagination.ts`). | ItemList 49 = visible count 49; 0 non-comparisons in ItemList; 61 distinct guide links on `/comparison` |
| BCT-02 smart contract | H2s "How to Choose a Top Smart Contract Development Company" and "Why Teams Choose ClickMasters as Their Smart Contract Development Service Provider", plus the H3 "DeFi Smart Contract Development Services". Added a cost-driver table (no prices, so the cost page keeps the price tables) and a phase-duration table built from the page's existing ranges. | All five strings present; no `VERIFY` leak |
| BCT-03 Web3 | USA intro sentence; H2 "Web3 Development Company in the USA: What US Products Need" (SEC/Howey, FinCEN FIN-2019-G001, state MTL, OFAC, GENIUS Act, privacy); a US FAQ in FAQPage schema. Notes are in `content/web3-development-company-seo/12-usa-keyword-serp-notes.md`. No office, address or client claims. | H2, FAQ and schema present |
| BCT-04 homepage | One paragraph using "top blockchain development companies" and "blockchain development company in the USA" | Both phrases present |
| BCT-05 guides | 4 new guides dated 2026-12-18 (`data/comparisons-2026-12.json`): erc-3643-vs-erc-1400, arbitrum-vs-base-vs-optimism-payments, ccip-vs-layerzero-vs-wormhole, erc-4337-vs-eip-7702. Each has 1,214–1,290 words, a table, a "When Neither Fits" section, 6 FAQs and sources from official docs (research notes in `content/<slug>-seo/`). All 44 legacy comparisons plus Hardhat got a "When Neither Fits" section (`data/comparison-sections-2026-12.json`, merged in `lib/comparison.tsx`); the 15 without a table got a table grounded in their own text; every guide now has at least 3 real FAQs. Changed guides carry dateModified 2026-12-18 (schema, hero, sitemap lastmod). | 200 status, self-canonical, Article and FAQPage schema, sitemap lastmod 2026-12-18 |
| Factual fixes | zkSync "same bytecode" claim corrected (zksolc); Polygon zkEVM wind-down noted; garbled Tessera/Besu sentence rewritten; off-topic fintech FAQ removed; "Which approach does Clickmasters use" FAQ made generic; Pyth "Free" cost corrected to a per-update fee | Text in place |
| BCT-06 case study | Arbitrum H1 is now "DeFi Protocol Launch on Arbitrum: An Illustrative Yield Vault Build". The intro is phrased as a modelled scenario and the result figures were removed from the hero alt. | H1 rendered |
| Titles | 4 over-wide location titles changed to "Blockchain Development in <City> \| Clickmasters"; 4 new guide titles fit the brand suffix | `check:titles`: 0 issues of any kind |

**Results:**
- Build: exit 0. tsc: 0. `test:seo`: 1,196 passed.
- Crawl: 557 sitemap URLs, 0 non-200, 0 broken links, 0 redirected links, 0 pages linked but missing from the sitemap.
- Only remaining audit flag: "thin content" on the last page of 4 paginated listings (`/comparison/page/3`, `/locations/page/3`, `/faqs/page/2`, `/tools/page/2`). This is a heuristic on short final pages of listings, not on content pages.

**Not deliberately changed:** legacy word counts (40 guides under 1,200 words, not mechanically padded), `ClickMasters Team` authorship, and original publication dates.

**Still blocked (needs owner or server):**
- TLS and Nginx, deployment and the live re-check: need server access and an explicit go-ahead.
- Owner data: `sameAs`, address, legal name, brand casing, logo strapline, named authors and engineer, case-study evidence.
- FIFA Collect blog outage: recheck later.
