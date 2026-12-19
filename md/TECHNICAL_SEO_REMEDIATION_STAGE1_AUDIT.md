# Technical SEO and Performance Remediation: Stage 1 Audit

**Site:** https://clickmastersblockchaintechnologies.com/ only. The AI Automation and UK sites were not inspected.
**Date:** 18 December 2026
**Scope of this stage:** audit only. No site files, configs or servers were changed. Nothing was deployed, pushed or restarted.

## 1. Method

| Source | What was done |
|---|---|
| Live crawl | Every URL in the 21 live section sitemaps (552) plus 717 candidate URLs rebuilt from data files at commit `341ff1cd` (3 Dec) and today, plus the 11 Dec URL inventory. 765 unique paths, fetched without following redirects. Recorded status, Location, `x-nextjs-cache`, `Cache-Control`, timings, title, description, canonical, robots, H1s, JSON-LD, FAQ questions, article dates and authors, images and internal links. |
| Images | HEAD request for all 960 unique `<img src>` URLs on sitemap pages, then classification by markup (inside `<picture>` with AVIF sources, or bare). |
| Latency | (a) Cold crawl, 4 workers. (b) 40 random sitemap pages, sequential, gzip, one keep-alive connection, to separate server time from network time. (c) The 12 hub pages, the same way. |
| TLS | `openssl s_client` on apex and www, `curl` on all four http/https and apex/www combinations, DNS lookup. |
| Repository | Route files, `lib/sitemap.ts`, `lib/structured-data.ts`, `config/site.ts`, `config/company.ts`, `lib/cms/*`, `next.config.*`, blog, case study and image components, `docs/seo-fix-2026-12/www-tls-runbook.md`. |

**Measurement caveat.** The crawl ran from Pakistan. The round trip to the server is about 250 ms and the TLS handshake about 0.5 s, so absolute load times here are higher than a US crawler sees. Server time is derived from keep-alive measurements (time to first byte minus pre-transfer time, which still includes one round trip).

**Missing input.** `checks\bct_removed_status.csv` is not in the repository or anywhere on this machine (D:\, Downloads, Desktop, Documents and OneDrive were searched). BCT-05 was therefore rebuilt from repository history. See section 4.3.

## 2. Architecture as found

| Layer | Finding | Source |
|---|---|---|
| Web server | `nginx/1.24.0 (Ubuntu)` reverse proxy, gzip on, HSTS `max-age=63072000; includeSubDomains; preload`. The same host (209.145.61.86) also serves the AI company site. | Response headers, DNS, runbook |
| App | Next.js App Router, `next start` (package.json). The PM2 and Nginx configs are not in the repository and were not changed. | package.json, memory of earlier audits |
| Rendering | Detail pages are SSG with ISR. Every page's metadata reads the ERP "edits" overlay through `unstable_cache` with `revalidate: CMS_REVALIDATE_SECONDS`, so that value is each page's ISR interval: 300 s, raised from 60 s on 7 Dec (`0579a7fb`). Publishes are pushed immediately by `/api/cms-live` → `revalidateTag`. | `lib/cms/config.ts:15-30`, `lib/cms/erp-edits.ts:91`, `lib/cms/cms.ts:156-160` |
| Hub pages | All 35 listing and hub pages (`/services`, `/comparison`, `/news`, `/locations`, `/listicles`, `/industries`, `/howto`, `/faqs`, `/glossary`, `/hire`, `/tools`, `/templates`, `/calculators`, `/case-studies`, `/partners`, `/process`, `/resources` and their `/page/N` and `/category/*` variants) render **dynamically on every request** (`Cache-Control: private, no-cache, no-store`). The cause is that they read `searchParams` (for `?page=`), which opts the route out of static rendering. `/<hub>/page/N` and `/<hub>/category/<slug>` are not real routes: `middleware.ts:77-175` redirects query URLs to the path form and rewrites the path form back to `/<hub>?page=N` (header `x-listing-path-rewrite`). | `app/comparison/page.tsx:122-167`, `app/news/page.tsx:24-54`, `app/services/page.tsx:16-31`, `app/locations/page.tsx:55-268` and the other hub `page.tsx` files |
| Sitemap | `/sitemap.xml` index plus 21 `/sitemap-<section>.xml`, built from each route's `generateStaticParams`. Redirects and `noIndex` are excluded. | `lib/sitemap.ts` |
| Robots | `User-Agent: * / Allow: /` plus the sitemap line. | live `/robots.txt` |
| Images | `next.config` uses AVIF and WebP with deviceSizes up to 1920. Content pages use their own `<picture>` (`components/content-page/Blocks.tsx`). Blog cards and case-study covers bypass the optimizer. | `next.config.*:91-125`, section 4.5 |

## 3. Live vs repository: overall health

| Check | Result |
|---|---|
| Sitemap URLs returning 200 | **552 / 552** |
| Indexable 200 pages not in the sitemap | **0** (no 200 page among the 717 history candidates was outside the sitemap) |
| `noindex` pages in the sitemap | 0 |
| Canonical equals its own URL | 552 / 552 |
| Duplicate titles | 0 |
| Pages with exactly one H1 | 552 / 552 |
| Images missing `alt` | 0 of 960 |
| Redirects of retired URLs | 211, of which 206 go to a 200 page in one hop. The other 5 are `/service/page/2…5` (a two-hop chain via `/services/page/N` to `/services`) and the junk path `/service/penultimate` (redirect, then 404). |
| 410 | `/hire/blockchain-faq-defi-investors` (deliberate) |
| JSON-LD on every page | Organization, WebSite and BreadcrumbList (551/552). Also FAQPage 284, Service 164, Article 77, BlogPosting 40, NewsArticle 33, CollectionPage 7, AboutPage 1. No parse errors. |

### Protected fixes (verified, must not regress)

| ID | Fix | Live state on 18 Dec |
|---|---|---|
| BCT-02 | Homepage FAQ answers in server HTML | Present. All 9 FAQPage questions and answers are in the visible HTML; 10 are visible. |
| BCT-03 | Homepage telephone link | `href="tel:+13252024074"` present |
| BCT-04 | All indexable pages in the sitemap | 552/552, with no indexable page outside it |
| BCT-09 | Privacy and terms pages | `/privacy-policy` and `/terms` return 200 and are in the sitemap |

## 4. Findings by issue ID

### 4.1 PF-01: the www hostname presents another site's certificate (OPEN, server only)

**Evidence, today:**
- `www.clickmastersblockchaintechnologies.com:443` presents CN and SAN `clickmastersartificialintelligencecompany.com` (Let's Encrypt YE1, valid to 8 Mar 2027). The browser fails the handshake with a hostname mismatch.
- The apex certificate already lists both the apex and **www** in its SANs.
- `http://www…` returns 301 to `https://www…`, which then fails on TLS. So it is two hops, and the second one is broken.
- With HSTS `includeSubDomains; preload` on the apex, browsers give no "continue anyway" option.

**Root cause:** Nginx. No `listen 443` server block has `server_name www.clickmastersblockchaintechnologies.com`, so Nginx answers with its default HTTPS server, which is the AI company site's block. DNS and the certificate are already correct.

**Affected files:** not in the repository. The fix belongs in the Nginx site config on 209.145.61.86. `middleware.ts` already redirects a `www` Host header to the apex as a fallback, but requests never reach it because TLS fails first.

**Fix ready:** `docs/seo-fix-2026-12/www-tls-runbook.md`. It adds a www 443 server block that uses the **existing** blockchain certificate with a single 301 to the apex, and a one-hop port-80 redirect. Then `nginx -t && systemctl reload nginx`.

**Constraint:** the server is shared with the AI site, so the change must touch only the blockchain blocks and must not alter `default_server`. It needs authorization for server access. I cannot do this from the repository.

### 4.2 PF-02: Organization schema has no `sameAs` or `PostalAddress`; name consistency (OPEN, owner data)

**Evidence:** the live Organization node has `name "ClickMasters"`, url, logo, email, telephone, contactPoint (areaServed US) and foundingDate 2022. It has no `sameAs` and no `address`.

**Root cause (by design, not a bug):**
- `config/site.ts:25-29`: `sameAs: []`. It is emitted only when the owner supplies official profile URLs (`lib/structured-data.ts:38,84`).
- `config/company.ts`: `officeAddress: null`. Structured data only emits facts with status `verified`.
- No official social or profile links appear anywhere on the live homepage either.

**Name consistency (occurrences in live HTML across all 552 pages, including the inline RSC payload):** `ClickMasters` 15,853 times, `Clickmasters` 3,747 (mostly the `| Clickmasters` title suffix and the blog author "Clickmasters Blockchain Team"), `Clickmasters Blockchain Technologies` 166, `Clickmasters Blockchain` 161. Schema uses `ClickMasters`. The casing differs between schema/body and titles/authors.

**What is needed before Stage 2 can act:**
1. The official profile URLs (LinkedIn, X, Clutch, GitHub and so on) that the company owns.
2. Whether a public business address exists and can be published. It must not be invented, and the "no US-based claim" rule applies.
3. A decision on the canonical brand casing: `ClickMasters` vs `Clickmasters`.

`alternateName` for "Clickmasters Blockchain Technologies" can be added safely without new facts.

**Affected files:** `config/site.ts`, `config/company.ts`, `lib/structured-data.ts`, `config/title-overrides-2026.ts` (title suffix), `data/blogs.ts` (author string).

### 4.3 BCT-05: 180 unlinked URLs (NOT REPRODUCED today; probable cause found)

**Today's live link graph** (built from raw server HTML, without running scripts):
- Every one of the 552 sitemap pages has at least one internal link. Click depth from the homepage: 49 pages at depth 1, 468 at depth 2, 33 at depth 3 and 1 at depth 4 (`/portfolio`). Nothing is unreachable.
- Only 10 pages have no inlink from a non-listing page. 8 of them are listing pagination or category pages, which is normal: `/faqs/page/2`, `/glossary/page/2`, `/hire/page/2`, `/howto/page/2`, `/industries/page/2`, `/industries/page/3`, `/templates/page/2`, `/tools/page/2` and `/tools/category/checklist`. The remaining one is `/portfolio`. **No article, service or detail page lacks a contextual inlink.**
- None of the 717 historical candidate URLs is a 200 page outside the sitemap. Every one is a 301 or 308 (211), a 410 (1) or a 404 (1).

**Probable reason the earlier report found 180:**
- The groups it named (38 service, 36 comparison, 34 news, 23 listicle, 22 location) match the children of the hub pages almost exactly: news has 34 pages, listicles 24 (23 of them articles), locations 22.
- Those children are linked mainly from `/services`, `/comparison`, `/news`, `/listicles` and `/locations`. These are exactly the hubs that are rendered **dynamically on every request** (section 2).
- A crawler that timed out on those hubs, got errors from them under load, or capped its depth would see all of their children as unlinked. That fits the earlier latency report too: those hubs are the slowest pages (section 4.4).
- I cannot confirm this without the CSV. If the file can be found, it should be compared against `bct/crawl.json`.

**Root cause to fix:** discovery of about 300 detail pages depends on hubs that are rendered dynamically on every request. `/portfolio` also needs a link closer to the homepage.

**Affected files:** the hub `app/*/page.tsx` files listed in section 2 and `middleware.ts`. Add real `app/<hub>/page/[n]/page.tsx` (and category) routes with `generateStaticParams`, stop reading `searchParams` in the hub index, and replace the middleware rewrite. The public URLs stay the same.

### 4.4 PF-05 / BCT-01: latency (PARTLY FIXED; two causes remain)

**Measured:**
- Cold crawl total time: median 1.69 s, maximum 2.41 s from Pakistan (network included).
- Keep-alive server time (including one round trip of about 0.25 s): median 0.26 s, maximum 0.52 s on 40 random pages. So for a cached HIT the origin is fast, and distance dominates from here.
- Dynamic hubs: 0.29–0.60 s server time (`/comparison` 0.60, `/services` 0.37) against about 0.26 for cached pages. They are rendered on every request.
- **515 of 552 pages answered `x-nextjs-cache: STALE`** on the cold crawl, 2 answered HIT and 35 are dynamic. Any page not visited for more than 5 minutes is served stale **and triggers a background re-render plus ERP calls**. Each crawler hit therefore costs about 3.4× the CPU of a cache hit (the figure from commit `0579a7fb`). On a shared server, that background work is what makes concurrent requests slow, which explains the earlier 42 pages over 1 s.

**HTML weight** (uncompressed, which is what the browser parses):

| Page | Size |
|---|---|
| `/services` | 785 KB (239 KB gzipped) |
| Typical service or blog page | 280–500 KB |
| `/howto/how-to-launch-a-token` | 570 KB |

Much of this is the inline React Server Components payload duplicating the rendered content.

**Root causes and affected files:**
1. `lib/cms/config.ts:26-29`: an ISR interval of 300 s is still short for about 550 mostly static pages. Publishes already revalidate by tag, so the interval is only a fallback. Raising it (for example to 86,400 s through `CMS_REVALIDATE_SECONDS`, no code change) removes almost all background re-renders.
2. The hub pages read `searchParams` and so are dynamic (section 2).
3. `/services` renders the whole catalog on one page.
4. The server side is outside the repository: PM2 instance count and memory, and the risk of building while serving (an earlier finding: `next build` rewrites `.next` while the live process serves from it, causing 502s). These need server access to confirm.

**Already in place:** a 300 s interval (was 60), and `scripts/warm-cache.mjs` (`npm run warm:cache`) to warm the cache after a deploy.

### 4.5 PF-06 / BCT-08: images (OPEN, two components)

**Measured:** 960 unique image `src` URLs, all 200. 885 WebP, 51 AVIF, 24 SVG.

The raw count (819 over 100 KB) **overstates the problem**:
- **829 are fallback `src` values inside `<picture>` with AVIF sources** (content pages). Modern browsers download the AVIF instead. Example: the lifecycle diagram is 21 KB as 1280 AVIF and 34 KB as 1920 AVIF, against 46 KB for the 1920 WebP `src` and 255 KB for the 3840 master.
- Small issue: the smallest candidate is 1280 px (AVIF) or 1920 px (WebP). There are no 640 or 828 variants for phones.

**Real problem: 104 bare `<img>` tags with no srcset. 66 of them are over 100 KB, totalling 9.5 MB.**

| Where | Component | What happens |
|---|---|---|
| `/blogs` index | `components/blog/BlogPost.tsx:473-480` (card) | Every card loads the **1920 px** WebP hero (`-1920.webp`, 100–200 KB each) for a roughly 400 px thumbnail. The page totals about **5 MB** of images. The featured card is eager. |
| `/case-studies/<slug>` hero | `lib/case-study-image.ts` (`"full"` = 3840 px master, `unoptimized: true`), used at `app/case-studies/[slug]/page.tsx:658` | Hero loads the **3840 px master, 170–212 KB, eagerly**. These are the largest images on the site. |
| Case study cards | `CaseStudyCard.tsx:46,163,209`, `CaseStudyLibrary.tsx:93`, `app/case-studies/[slug]/page.tsx:864` | Each card loads the 1920 copy (about 100–190 KB). |

The case-study helper deliberately bypasses the Next optimizer, so that text in the diagrams stays sharp. The fix is to give these images pre-generated responsive variants plus `srcset`/`sizes` (for example 640, 960, 1280 and 1920 AVIF/WebP), not to turn the optimizer back on.

**Affected files:** `components/blog/BlogPost.tsx` (card), `lib/case-study-image.ts`, the case study components above, `scripts/content-images/case-studies.mjs` and the blog image generator (to emit the smaller variants), and `components/content-page/Blocks.tsx` (add 640 and 960 candidates).

### 4.6 PF-07 / BCT-10: article dates and authors (MOSTLY FIXED; authors need owner input)

**Measured on the 150 pages with Article, BlogPosting or NewsArticle schema:**
- 150/150 have `datePublished` and `dateModified` in JSON-LD. None has `dateModified` earlier than `datePublished`.
- 150/150 show a **visible** date; 139 use a `<time dateTime>` element. (Calculators show the date as text.)
- Visible "Updated" date: news 25/33, listicles 14/23, blogs 3/40, howto 3/30, resources 1/12.
- Author in schema: an Organization ("ClickMasters") on all 150. A visible byline is the team or company name: news 33/33, howto 29/30, listicles 21/23, calculators 11/11, resources 11/12. Blogs show "Clickmasters Blockchain Team" in the article header (`BlogPost.tsx:111,344`).
- **No page has a named individual author.** This is correct under the rule "do not invent authors or credentials". `config/company.ts` holds no author data.
- 58 of the 59 comparison pages have no Article schema (only `/comparison/hardhat-vs-foundry` has it), although they show "Published … Updated …" text.

**Root cause of the earlier "18 of 35 dated, 1 byline":** most of this has already been fixed. What remains:
1. Named authors and reviewers need real people, names and credentials from the owner.
2. Comparison pages show dates without Article schema.
3. "Updated" is visible inconsistently across templates.

**Affected files:** `lib/structured-data.ts:148-180` (author), the `app/comparison/[slug]/page.tsx` JSON-LD, and the date line in the blog, howto and resources templates.

### 4.7 BCT-06: H1s over 70 characters (OPEN; 82 found, not 16)

**Measured:** 82 sitemap pages have an H1 over 70 characters.

| Group | Pages | Length | Example |
|---|---|---|---|
| City service pages (`/services/blockchain-development-company-<city>`) | 17 | 91–124 characters | "Blockchain Development Company for Knoxville: Nuclear Supplier Quality Records, Dedication Evidence and Defect Notice Trails" (124) |
| Blogs | 30 | 73–108 characters | |
| Other service pages | 32 | 72–102 characters | |
| `/comparison/page/2` and `/page/3` | 2 | 82 characters | The H1 has a "— Page N of 3" suffix (a valid UTF-8 em dash; checked at byte level) |
| `/comparison/hardhat-vs-foundry` | 1 | 75 characters | |

H1 length is not a ranking rule in itself. The real risks are:
- The 100+ character H1s, which are used as page headlines on mobile.
- The BlogPosting `headline`, which is cut at 110 characters (`lib/structured-data.ts`).

**Root cause:** the headlines are written as full content headlines in the data and content files (`data/services.ts`, `content/*-seo/*.md` → `data/content-pages/*.json`, `data/blogs.ts`). The pagination H1 suffix is built in `app/comparison/page.tsx`.

**Recommendation for Stage 2:**
1. Shorten the 17 city-page H1s to "Blockchain Development Company in <City>" plus a short qualifier. That is a data change; the URLs stay the same.
2. Optionally move "Page N of 3" out of the H1 on comparison pagination.
3. Agree a 70-character target for new content, and shorten other existing H1s only where they exceed about 90 characters.

### 4.8 BCT-07: smart contract keyword targeting (LARGELY ADDRESSED)

**Live state:**
- Title: "Smart Contract Development Services | Clickmasters"
- H1: "Smart Contract Development Services for Products That Hold Real Value"
- Meta: "Smart contract development services for Ethereum, EVM chains and Solana: Solidity and Rust engineering, fuzz and invariant testing, audit-ready delivery."

The head term and "smart contract development service(s)" are in the title, H1 and meta. The variants "blockchain smart contract development services" and "DeFi smart contract development services" appear nowhere on the page or in the source (`content/smart-contract-development-seo/05-*.md`).

**Root cause:** these were content gaps, not technical defects.

**Affected files:** `content/smart-contract-development-seo/05-new-smart-contract-development-content.md`, then rebuild `data/content-pages/smart-contract-development.json`. Add one natural mention of each phrase in the body (for example in a DeFi section heading or paragraph). Do not stuff the title; it already measures within the pixel limit.

### 4.9 BCT-11: FAQPage pages with one or no visible questions (RESOLVED live)

**Measured:**
- 284 pages carry FAQPage, up from 129 at the time of the earlier audit.
- Every one has **2 or more** questions.
- For every page, each JSON-LD question text was matched against the visible `<main>` text. All questions on 283/284 pages are visible.

The remaining differences are text formatting between JSON-LD and the rendered markdown, not hidden FAQs:
- `/services/smart-contract-upgrade-patterns`: the question "Why must I call disableInitializers…" loses the leading underscore of `_disableInitializers` in the visible rendering.
- 8 pages have one answer whose first 80 characters differ in formatting (inline code, `x*y=k`). These are `/blogs/integrate-ledger-trezor-web3-app`, `/comparison/hardhat-vs-foundry`, `/cost/defi-development-cost`, `/listicles/best-blockchain-developer-resources`, `/resources/blockchain-guides`, `/services/hardware-wallet-integration`, `/services/smart-contract-design-patterns` and `/services/web3-mobile-app-development`.

The only action for Stage 2 is low priority: strip markdown from FAQ JSON-LD in the same way as the visible renderer, so the two texts match exactly.

## 5. Other observations (not in the issue list)

| Item | Detail | Severity |
|---|---|---|
| Redirect chains | `/service/page/N` → `/services/page/N` → `/services`, and `/services?page=N` → `/services/page/N` → `/services`. These are two hops; they can be one in `middleware.ts`. | Low |
| `/portfolio` | The only page at click depth 4. | Low |
| Template-wide H2 labels | On technology pages (for example Cosmos), card labels render as H2. Noted in the earlier keyword stage. | Low |
| Over-wide location titles | Chattanooga, Columbia SC, Corpus Christi, West Palm Beach and Winston-Salem titles are wider than 561 px (`check:titles`). | Low |

## 6. Proposed stage plan (for approval, nothing applied)

| Stage | Change | Files | Risk |
|---|---|---|---|
| 2 | Raise the ISR fallback interval through the environment (`CMS_REVALIDATE_SECONDS=86400`). Publishes stay instant through `revalidateTag`. | PM2 env (server) or the `lib/cms/config.ts` default | Low |
| 3 | Make the 35 hub pages static: add real `/page/[n]` and category routes with `generateStaticParams`, replace the middleware rewrite, and keep `?page=N` redirecting as it does today. | Hub `app/*/page.tsx`, new `app/*/page/[n]/page.tsx`, `middleware.ts` | Medium (no URL changes; `?page=` already redirects) |
| 4 | Responsive variants for blog cards and case-study images, plus 640 and 960 candidates for content diagrams. | `BlogPost.tsx`, `lib/case-study-image.ts`, case study components, image scripts | Low |
| 5 | Shorten the 17 city-page H1s (and optionally the pagination H1 suffix). | `app/comparison/page.tsx`, `data/services.ts` / location data | Low |
| 6 | A shallower link to `/portfolio`, and collapse the two redirect chains to one hop. | content data, `middleware.ts` | Low |
| 7 | Article schema on comparison pages, consistent visible "Updated" dates. | `app/comparison/[slug]/page.tsx`, templates | Low |
| 8 | BCT-07 body mentions. | smart contract content md and json | Low |
| 9 | FAQ JSON-LD text normalization. | FAQ schema builder | Low |
| Owner | PF-01 Nginx www block (runbook ready); PF-02 official profile URLs, address yes or no, brand casing; PF-07 named authors, if any. | Server; `config/site.ts`, `config/company.ts` | Needs authorization or data |

Each stage would be verified with `npm run build`, `tsc`, lint on the changed files, a local `next start` on port 3110 with the live-equivalent crawl, and no regression of BCT-02, 03, 04 or 09.

## 7. Evidence files (scratch, regenerable)

All under `C:\Users\pc\AppData\Local\Temp\claude\s\410952627848\scratchpad\bct\`:

| File | Contents |
|---|---|
| `crawl.json` | Per-URL results for all 765 paths |
| `html\` | Saved HTML |
| `imgsizes.txt` | Image sizes |
| `faq.json` | FAQ matches |
| `weak.json` | Pages with only listing-page inlinks |
| `candidates.txt` | Historical URL candidates |

---

# Stage 2: Code-Only Fixes Applied (18 December 2026)

Scope: repository code only. No git commit, no push, no deploy, no server or Nginx change. PF-01 (Nginx www block) and PF-02 (official profiles, address, brand casing) are still waiting on the owner.

## What changed

| Issue | Change | Files |
|---|---|---|
| PF-05 / BCT-01 (ISR) | The fallback interval for the ERP edit overlay and site navigation goes from 300 s to 86,400 s (`CMS_REVALIDATE_SECONDS` default, still overridable by env). ERP edits still go live straight away through `/api/cms-live` tag revalidation. Pages *created* in the ERP keep a 300 s cache (`CMS_PAGE_REVALIDATE_SECONDS`), so a cached 404 cannot hide a new page for a day. Comparison and listicle detail routes follow the same 1-day interval. | `lib/cms/config.ts`, `lib/cms/cms.ts`, `lib/cms/erp-edits.ts` (comment), `components/cms/CmsNavigation.tsx` (comment), `app/comparison/[slug]/page.tsx`, `app/listicles/[slug]/page.tsx` |
| PF-05 / BCT-05 (dynamic hubs) | All 17 hub pages are now static. Each hub's page moved to `app/<hub>/hub-view.tsx` unchanged. New thin routes: `page.tsx` (index), `page/[n]/page.tsx` (pages 2..N pre-built from `listingPageParams`), and `category/[category]/page.tsx` plus `category/[category]/page/[n]/page.tsx` for tools and templates. Letter and search filters stay dynamic through an internal `filter/page.tsx`, which 404s when requested directly. The middleware now sends page/category paths to the static routes in one hop (`?page=N` → `/page/N`, `/page/1` → hub, `/page/02` → `/page/2`), and single-page listings (services, calculators, resources, plus the old `/service/page/N`) go straight to the hub. Public URLs are unchanged. | 17 × `app/<hub>/{hub-view,page}.tsx`, `app/<hub>/page/[n]/page.tsx`, tools/templates category routes, glossary/resources/templates/tools `filter/page.tsx`, `middleware.ts`, `lib/listing-pagination.ts`, `lib/sitemap.ts` (IGNORED_ROUTES) |
| PF-06 / BCT-08 (images) | Blog cards and all case-study images (cards, thumbnails, hero) are now `<picture>` elements serving the existing 1280/1920 AVIF with the WebP as fallback. No new image files were needed. Example: on a phone the /blogs page's images dropped from about 5 MB to about 0.8 MB. | `components/blog/BlogPost.tsx`, new `components/case-studies/CaseStudyCover.tsx`, `CaseStudyCard.tsx`, `CaseStudyLibrary.tsx`, `app/case-studies/[slug]/page.tsx`, `lib/case-study-image.ts` |
| BCT-06 (H1) | 17 city service H1s are now 66–76 characters (were 91–124). The keyword "Blockchain Development Company for <City>" and a short qualifier are kept. | `scripts/content-pages/pages.mjs`, 17 × `content/blockchain-development-company-<city>-seo/{11-page-content,README}.md`, 17 regenerated JSON |
| PF-07 / BCT-10 | The 56 legacy comparison pages now have Article schema (dates and author from the data). The hero shows the published date in `<time>` plus a visible "Updated" date when it is later. | `app/comparison/[slug]/page.tsx`, `components/comparison/ComparisonHero.tsx` |
| BCT-07 | Added one natural mention each of "blockchain smart contract development services" (services intro) and "DeFi smart contract development services" (DeFi section). | `content/smart-contract-development-seo/05-…md`, `data/content-pages/smart-contract-development.json` |
| BCT-11 | `toPlainText` (schema text) now removes only real markdown, so FAQ and Article schema text matches the page (`_disableInitializers`, `x*y=k`, `5 > 3` kept). | `lib/schema-primitives.ts` |
| Internal links | Added "Portfolio" to the footer's Learn column. /portfolio was 4 clicks deep. | `components/landing/Footer.tsx` |

## Verification (local production build, port 3110)

- `npm run build` exit 0, no sitemap warnings. `npx tsc --noEmit` exit 0. `test:seo` static: 1196 passed, 0 failed.
- In the build route table, all hubs are `○`/`●` with a 1-day revalidate. Only the 4 letter/search `filter` routes are `ƒ`.
- All 552 sitemap URLs return 200 locally, with **0 `no-store` pages (live: 35)**. Compared with the live crawl, the only differences are the intended ones: 17 city H1s, Article schema on 56 comparisons, and the earlier keyword-stage title/meta/H1 edits. Canonicals, robots and FAQPage presence are unchanged everywhere.
- Protected fixes are intact: BCT-02 (homepage FAQ in HTML), BCT-03 (`tel:+13252024074`), BCT-04 (sitemap) and BCT-09 (privacy/terms).
- Redirect and 404 matrix tested (pagination, categories, filters, `/blogs/page/2` and `/services/search/x` now 404 instead of serving duplicate 200 copies of the hub).
- Headless Chrome at 390px/DPR3 and 1440px: no horizontal overflow, cards and covers render at the right size, and the 1280 AVIF is the source used.

## Still open

| Item | Owner / note |
|---|---|
| PF-01 www certificate | Server: `docs/seo-fix-2026-12/www-tls-runbook.md` |
| PF-02 sameAs / address / brand casing | Owner data |
| Named authors (PF-07) | Owner data. Team bylines stay until real people are supplied |
| 4–5 location titles over 561px; 3 pagination titles without the brand (`/hire/page/2`, `/industries/page/2`, `/page/3`) | These already existed and are unchanged from live. The pagination ones are now visible to `check:titles` because those pages are pre-rendered |
| ERP navigation edits | Now follow the 1-day interval (no live check). Set `CMS_REVALIDATE_SECONDS` lower on the server if faster nav updates are needed |
| After deploy | Run `npm run warm:cache` so first visits after the deploy land on cached pages |
