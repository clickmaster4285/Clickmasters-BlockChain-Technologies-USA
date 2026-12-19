# Final remediation report: clickmastersblockchaintechnologies.com

- **Date:** 19 December 2026
- **Scope:** the Blockchain Technologies site only (repository `D:\blockchain tech`, Next.js 16 App Router).
- **Baseline:** the crawl audit of 16 December 2026, quoted in the brief. That crawl covered 217 pages. The site now has 557 sitemap URLs.
- **Companion file:** `reports/owner-and-marketing-pack-blockchain.md` (directory research, case-study briefs, author request, outreach list).

## How to read this report

**Measurements.** All "after" figures come from a local production build (`npm run build`, then `next start -p 3110`), crawled through all 557 sitemap URLs. "Before (local)" is the same crawl on the build just before this pass. The brief's 16 December figures come from the live site, which runs an **older build** than this repository.

**What was not done:**

- Nothing was deployed. The live site changes only after the owner deploys this code.
- No Git operations, apart from one accidental read-only `git diff --stat` in the previous pass.
- No server, DNS, SSL, PM2 or caching changes.
- No directory submissions or outreach.

**Earlier passes on the same baseline (16–19 Dec).** Three earlier passes in this repository fixed:

- the H1s;
- most of the image weight;
- the external links;
- the comparison hub;
- the Organization entity;
- the GTM and framer-motion JavaScript.

They are summarised where they answer this brief, and are marked "earlier pass".

---

## A. Executive summary

### Fixed and verified on the local build

| Area | Result |
|---|---|
| Titles and descriptions | All 16 listed titles are now specific and at most 60 characters (earlier pass). Site-wide: 0 missing, 0 duplicate, 0 over 60 characters or 561 px. One new meta description was added for the case-study template. |
| H1 headings | 0 of 557 pages have an H1 over 70 characters; every page has exactly one H1 (earlier pass, reverified). |
| HTML size | Pages over 300 KB: **39 → 30** this pass; 54 in the 16 Dec live crawl. Max **409.9 → 395.0 KB** (784.7 KB live). Median **190.7 → 181.7 KB**. Mean saving this pass: **9.5 KB per page**. No content, links or structured data were removed. |
| Templates with placeholder text | No lorem ipsum existed. The bracketed fields are genuine fill-in fields. Both templates now explain how to fill them in. The case-study template gained the missing "Technology stack", "Lessons learned" and "Evidence and approvals" sections that its page promised. An unverified business claim and a payment split presented as fact were corrected. |
| Broken "Download" buttons | 19 templates showed a "Download …" button that led to the /templates index, and no download exists. The button now goes to the on-page template, which has a working copy button, and says so. |
| Internal links | /tools/category/checklist: **2 → 6** unique inlinks. /blogs/how-to-evaluate-rwa-tokenization-platform-provider: **3 → 4**. Content pages with fewer than 3 inlinks: 0. |
| Images | 18 of 927 image sources are over 100 KB, and next/image resizes all 18 to 97 KB or less on delivery (earlier pass, reverified). |
| External links | All 1,915 unique external URLs rechecked. 3 genuinely broken links were replaced. The other failures were bot protection, rate limits or timeouts, and were kept (earlier pass). |
| Organization entity | Parent (Clickmasters), founder, parent sameAs and address, and the sister practices are in the schema and visible on the site, using owner-confirmed facts only (earlier pass). |
| Mobile JavaScript | Lighthouse unused JavaScript is **45 KB** (151 KB on the same local method before GTM was deferred and framer-motion removed from the homepage). |

### Still unresolved

| Item | Status |
|---|---|
| Server response times (42 URLs over 1 s live) | **Not reproducible in the application.** Every listed route renders in 0.030–0.067 s locally. This is a server, hosting or caching issue: owner and server access needed (E1). |
| Redirect time (about 630 ms) | The https apex has no redirect, and internal links never trigger one. The remaining cost is server-level: http→https, www and trailing slash (E2). |
| 30 pages still over 300 KB | They are 6,000–8,700-word pages. About 57% of each page is the React Server Components (RSC) payload, which carries the page's own text a second time (E3). |
| Owner-dependent business information | Address and social profiles for the blockchain practice, authors, case-study evidence, directory profiles, backlinks (section D). |

---

## B. Implementation log

### B1. HTML document size

**Affected:** all 557 pages, and most heavily the 16 pages the brief lists.

**Root cause (traced in the rendered HTML).** I decoded the RSC payload of the heaviest page, /services/asset-tokenization-platform (409.9 KB):

| Component | Size |
|---|---|
| The payload (`self.__next_f`) | 215.8 KB, 51% of the document |
| Text outside scripts (the server-rendered HTML) | 162 KB |
| JSON-LD | 10 KB in the HTML plus 12 KB repeated in the payload |
| Footer | 13.9 KB of HTML |
| Header | 8.5 KB of HTML |
| `className` strings in the payload | 26.4 KB |

The payload is the App Router's serialized copy of every server-rendered element, so page weight grows with content length. The avoidable part was the long utility-class strings repeated many times per page:

| String | Repeats per page | Length | Appears in |
|---|---|---|---|
| Footer link class | 46 | 107 characters | HTML and payload, every page |
| Table header cell class | 44 | 25 characters | — |
| Table wrapper class | 14 | 75 characters | — |
| Diagram figure class | 9 | 122 characters | — |

**Files modified:**

- `app/styles.css`: new component classes `cp-th`, `cp-tbl`, `cp-fig` and `ft-link`, in the existing `@layer components` block. They apply exactly the same utilities as before.
- `components/content-page/Blocks.tsx`: the table, header-cell and figure elements use those classes. `group` stays on the figure.
- `components/landing/Footer.tsx`: the link class constant is now `ft-link`. Prettier also wrapped one existing long line.

**Why this approach:** it is the same pattern the earlier pass used for the `cp-*` section classes. It needs no new dependency and removes no content.

**Validation:**

- Full crawl before and after; see section C.
- The compiled CSS contains the new classes.
- At 390 px and 1280 px, the footer and content tables render as before, with no horizontal page overflow.

**Tried and reverted.** For template pages, I tried two things:

1. passing slimmed objects to the client components (TemplateHero, TemplatePreview);
2. rendering the preview on the server.

Neither helped:

- Rendering the preview on the server **grew** the template pages by about 35–40 KB, because its heavily styled markup then appeared in the payload too.
- Slimmed props made no measurable difference, because the RSC payload already serializes an object shared by several client components only once.

Both changes were fully reverted, so the template renderer files are back to their original code.

### B2. Template pages with placeholder content

**Affected:**

- /templates/blockchain-scope-document-template
- /templates/blockchain-case-study-template

**Root cause:**

- No lorem ipsum exists. The "placeholder" findings are the bracketed fill-in fields (for example `[Company Name]`, `$[X]`), which are the purpose of a template, but the pages never told readers to replace them.
- The case-study template's page advertised "Technology stack" and "Lessons learned", and neither section existed.
- The scope template stated that it "is used in every Clickmasters Blockchain Technologies engagement". That is unverified.
- Its 25% × 4 payment schedule was presented as the template's fixed terms.

**Files modified:**

- `data/templates.js`.
  - **Scope template:**
    - The unverified claim was replaced with "Replace the bracketed fields and the example milestones with your own project's details" in the excerpt and the hero.
    - A "How to use this template" paragraph was added.
    - The payment schedule is labelled as an example.
    - The featured answer no longer states the split as fixed.
  - **Case-study template:**
    - A "How to use this template" paragraph was added. It says to use only sourceable figures, to get written approval, and to delete unsupported rows.
    - New sections: "Solution and technology stack", "Lessons learned" and "Evidence and approvals". All of them are fill-in fields; no business facts were invented.
- `config/description-overrides.ts`: a specific meta description for the case-study template (152 characters). It replaced the generic excerpt.

**Validation:**

- The rendered pages show the new sections.
- The descriptions are unique and at most 155 characters (`check:titles` and the crawl).
- `npm run test:seo` passes.

**Not changed:** /templates/technical-scope-document-template is a second scope-document template with a similar title. Merging it would mean a URL change, so it is listed in E5.

### B3. "Download" buttons that downloaded nothing

**Affected:** the 19 templates whose CTA said "Download the … Template".

**Root cause:** `getTemplateCTA()` in `lib/templates.ts` sent every secondary CTA to `/templates`. No template has a downloadable file.

**Files modified:** `lib/templates.ts`. When the CTA text starts with "Download", the button now:

- reads "View and copy the full template";
- links to `#template`, the on-page preview with its working "Copy Structure" button.

An explicit `secondaryHref` in the data still takes precedence.

**Why:** the button promised a file that does not exist, which is a broken user journey. This fixes it in the one shared function instead of in 19 data entries.

**Validation:** in a headless browser, the button reads "View and copy the full template" and links to "#template" on all 3 template pages tested.

### B4. Internal links for weakly connected pages

| URL | Root cause | Change | Inlinks before → after |
|---|---|---|---|
| /tools/category/checklist | The 5 checklists never linked to their own category page; only /tools and /tools/page/2 did. | `components/tools/ToolSidebar.tsx`: the sidebar's "Category" value links to `/tools/category/<slug>`, but only when that category is in `INDEXABLE_LISTING_CATEGORIES`. Other category URLs 301 to /tools, so the link never points at a redirect. | 2 → **6** (from the 4 legacy checklist pages) |
| /blogs/how-to-evaluate-rwa-tokenization-platform-provider | Only the guides hub, the blog index and one service page linked to it. | `content/real-estate-tokenization-platform-seo/11-page-content.md` and `data/content-pages/real-estate-tokenization-platform.json`: one sentence after "You own the code…", pointing readers who are comparing white-label platforms or build partners to the evaluation guide. Descriptive anchor. | 3 → **4** |
| /resources/blockchain-guides | Linked from 4 hubs (Insights, Research Reports, /resources, /blogs) and from the main menu, whose panels render on hover. | **No change.** It is not a menu heading, so a sitewide footer link would be artificial. 4 contextual hub links are appropriate. | 4 → 4 |
| /tools/page/2 | A legitimate pagination page (tools 7–10), with a self canonical, indexable and linked from /tools. | **No change.** No filler added, as the brief requires. Its 139 words of main content are the tool cards themselves. | 1 → 1 |

**Validation:** full crawl inlink counts (section C), and 0 orphans.

### B5. Titles and meta descriptions (earlier pass, reverified)

All 16 URLs listed in the brief now live under `/services/`. (`/service/*` 301s to `/services/*` in middleware, a redirect made earlier at the owner's request.)

Their titles are specific, lead with the topic, and are at most 60 characters. For example:

- "Crypto Payment Gateway Development | Clickmasters" (49 characters)
- "How to Integrate Ledger & Trezor in Web3 Apps | Clickmasters" (60 characters)

Site-wide: 0 missing, 0 duplicate, 0 over 60 characters or 561 px, and every description is unique and at most 155 characters.

No titles were changed in this pass. None had a clear problem left.

### B6. H1 hierarchy (earlier pass, reverified)

- 0 pages have an H1 over 70 characters.
- Every page has exactly one H1.
- The 16 listed pages have H1s of 58–68 characters, each naming the page topic.

### B7. Images (earlier pass, reverified)

Earlier work:

- `<picture>` sources default to a 1280 px WebP, with a 1280/1920/3840 srcset and AVIF sources.
- 32 AVIF and 12 WebP fallbacks were generated.
- Case-study covers are written as AVIF and WebP.

Current state:

- 18 of 927 unique image sources are over 100 KB, and all 18 are served through next/image. Their delivered bytes were measured at 97 KB or less.
- No image paths changed.

### B8. External links (earlier pass)

All 1,915 unique external URLs were rechecked, first with Node, then with curl using a browser user agent, then with a separate web fetcher.

| Classification | Count | Action |
|---|---|---|
| Redirect with a working final page | 450 | Kept |
| Bot-blocked (Cloudflare or Akamai 403) | 94 | Kept; several confirmed to load |
| Bot-gated redirect (ecfr.gov, federalregister.gov) | — | Kept |
| Rate-limited (coindesk.com, 429) | 4 | Kept |
| Timeout or geo-restricted (state legislature sites, gaslimit.pics, FIFA Collect blog) | 10 | Kept; recheck in January |
| Genuinely broken (soft 404) | 3 | Replaced (below) |

The 3 replacements:

- **mrets.org/hourlydata → cleancounts.org/granular.html.** The energy page's text was corrected to match the new source.
- **sherlock.xyz/solutions/sherlock-shield → sherlock.xyz.** The text now advises confirming current Sherlock coverage before relying on it.
- **docs.safe.global/home/what-is-safe → docs.safe.global/advanced/smart-account-overview.**

### B9. Organization entity (earlier pass)

Files: `config/company.ts`, `lib/structured-data.ts`, `app/about/page.tsx`, `components/landing/Footer.tsx`, `public/llms.txt`.

What is emitted:

- `parentOrganization`: Clickmasters, @id `https://clickmasters.pk#Organization`, with `founder` Amjad Khan.
- The parent's own published sameAs (Facebook, LinkedIn, YouTube, Pinterest) and its Islamabad PostalAddress, attached to the parent node.
- `subOrganization`: the two AI practices, using the @ids their own sites publish.

Every fact is owner-confirmed (19 Dec 2026).

Deliberately left empty:

- The blockchain Organization's own `sameAs` stays empty, because it has no confirmed profiles of its own.
- It has no address, because none is published for this practice.

### B10. Mobile JavaScript and comparison tables (earlier pass)

- `app/layout.tsx`: the GTM library loads on first interaction or 4 s after load. Same container; dataLayer events still push.
- `components/landing/Reveal.tsx`: CSS transitions instead of framer-motion.
- `app/comparison/hub-view.tsx`: unique guide labels.
- `components/content-page/Blocks.tsx`: tables with 5 or more columns get more width below `md`. On mobile, the median row height of the hub table fell from 269 to 197 px.

### B11. Server response times: investigation only

These are the routes the brief prioritised, measured on the local production server with the same crawler:

| Route | Local TTFB |
|---|---|
| /services/crypto-payment-gateway-development | 0.030 s |
| /howto/how-to-integrate-chainlink-vrf | 0.049 s |
| /industries/blockchain-development-media | 0.032 s |
| /blogs/how-to-evaluate-rwa-tokenization-platform-provider | 0.061 s |
| /howto/how-to-launch-a-token | 0.067 s |
| /blogs/integrate-ledger-trezor-web3-app | 0.045 s |
| /services/blockchain-development-services | 0.047 s |

Across all 557 pages: median 0.042 s, max 0.118 s, 0 over 1 s.

What the code shows:

- These pages are statically generated (589 static pages at build).
- There is no database. The only external data is the ERP/CMS API, which is cached (below).
- Middleware only issues 301 redirects and rewrites listing-filter URLs. It makes no network calls.

There is one request-time data path, and it was traced:

- Every page's metadata reads published ERP edits (`createPageMetadata` → `withEditedPageSeo` in `lib/cms/erp-edits.ts`).
- These reads are cached for 86,400 s under **one shared tag**, `erp-edited-pages`.
- `/api/cms-live` is polled by every open visitor tab (`components/cms/ErpPageEdits.tsx`). When the fresh ERP data for the polled path differs from the cached copy, it calls `revalidateTag("erp-edited-pages", { expire: 0 })`.
- So a single ERP publish on any one page expires that tag on every page. Each page is then rendered from scratch on its next request, including an ERP call with a 4-second timeout.

Local test:

1. Pages warm: 15–43 ms.
2. Called `/api/cms-live` for two paths with no ERP edits. It returned `edits: null`, no purge happened, and pages stayed at 7–24 ms.

A real publish could not be triggered locally, so whether this caused the live 1-second responses is **unproven**.

The other likely causes are in the hosting layer: building in place while serving (see E1), cold ISR revalidation, or server resources.

**No application change was made**, because none is supported by measured behaviour. The per-path tag recommendation is in E1.

---

## C. Before-and-after evidence

### C1. HTML size, pages listed in the brief (KB)

| URL | Before (local) | After (local) | Words |
|---|---|---|---|
| /services | 280.0 | 271.0 | 4,002 |
| /services/crypto-wallet-development | 404.2 | 390.1 | 8,472 |
| /services/asset-tokenization-platform | 409.9 | 395.0 | 8,703 |
| /howto/how-to-launch-a-token | 374.1 | 358.7 | 7,688 |
| /services/cosmos-sdk-appchain-development | 388.0 | 374.3 | 8,255 |
| /services/crypto-exchange-development | 336.6 | 324.1 | 6,886 |
| /comparison/hardhat-vs-foundry | 337.8 | 325.1 | 6,548 |
| /services/defi-development-company | 357.5 | 343.5 | 7,657 |
| /process/smart-contract-audit-process | 331.1 | 316.9 | 6,663 |
| /services/nft-development-company | 318.8 | 306.3 | 6,710 |
| /services/blockchain-development-services | 341.0 | 329.0 | 8,289 |
| /services/smart-contract-development | 338.9 | 325.6 | 7,500 |
| /services/dapp-development | 312.0 | **299.1** | 6,068 |
| /services/enterprise-blockchain-solutions | 305.6 | **293.9** | 6,914 |
| /resources/top-blockchain-conferences | 285.6 | 274.6 | 5,111 |
| /industries/blockchain-development-gaming | 310.3 | **297.9** | 7,245 |
| /templates/blockchain-case-study-template | 227.7 | 265.7 | 1,416 (+3 new sections) |

Notes on the table:

- **Bold** marks pages that dropped below 300 KB.
- The case-study template grew because about 580 words were added. The template renderer shows the content twice by design (document plus "Live Preview"), and each copy is also in the payload.
- The 16 Dec live crawl measured /service/* URLs with up to 784.7 KB. Those pages were already 280–410 KB in this repository before this pass, after the earlier `cp-*` class work.

### C2. Site-wide (557 URLs)

| Metric | 16 Dec live baseline | Before this pass (local) | After (local) |
|---|---|---|---|
| Pages over 300 KB | 54 (of 217) | 39 | **30** |
| Median / max HTML | 207.6 / 784.7 KB | 190.7 / 409.9 KB | **181.7 / 395.0 KB** |
| Response over 1 s | 42 | 0 (max 0.112 s) | 0 (max 0.118 s) |
| H1 over 70 characters | 16 | 0 | 0 |
| Title over 60 characters / duplicate / missing | "several long" | 0 / 0 / 0 | 0 / 0 / 0 |
| Pages under 200 words | 1 | 0 | 0 (minimum 445) |
| Content pages with fewer than 3 inlinks | 3+ | 1 (/tools/category/checklist) | **0** (8 pagination pages remain, by design) |
| Images over 100 KB | 77 | 18/927 (all resized by next/image) | 18/927 |
| Orphans / non-200 / non-self canonicals | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Noindex URLs in sitemap | 0 | 0 | 0 |

### C3. Lighthouse 13.9.1 mobile, homepage, local build, 3 runs

| Metric | Brief baseline (PageSpeed, live) | After (local Lighthouse) |
|---|---|---|
| FCP | 1.7 s | 1.77–1.81 s |
| LCP | 1.7 s | 1.77–1.81 s |
| CLS | 0.002 | 0.000 |
| Speed Index | 3.4 s | 3.30–3.55 s |
| TTI | 4.7 s | 4.20–4.26 s |
| TBT | 57 ms | 1,111–1,572 ms (simulated) |
| Unused JavaScript | about 76 KB | **45 KB** |
| Redirect time | about 630 ms | 0 (no redirect on the apex) |

These are **not comparable lab conditions**: local Lighthouse on this machine versus PageSpeed Insights on the live site. Local TBT under simulated throttling has been 1.1–2.7 s on every build, including before any change. It reflects this machine's simulation, not a regression. The unused-JavaScript and redirect figures are directly attributable to the code. Score: 71–74.

**Independent PageSpeed verification on the live site is still needed after deployment.**

### C4. Structured data

| Check | Result |
|---|---|
| JSON-LD parse errors | 0 of 557 pages |
| `npm run test:seo` | 1,197 checks passed, 0 failed, 0 warnings |
| FAQPage | 311 pages; 0 schema questions or answers missing from the visible text |
| Article | 211 pages, all with datePublished |
| BreadcrumbList | Every inner page |
| Organization | Includes parentOrganization with @id, founder, sameAs, address and subOrganization |

### C5. Build and test results (this pass)

| Command | Result |
|---|---|
| `npx tsc --noEmit` | Exit 0 |
| `npm run build` (#8–#11) | Exit 0. Compiled successfully; 589 static pages. |
| `npm run test:seo` | 1,197 passed, 0 failed, 0 warnings |
| `npm run check:titles` | 557 pages: 0 duplicates, missing, over 60 characters, over 561 px or without the brand |
| `npx eslint` on the changed files | No errors on changed lines. Pre-existing: Prettier at `config/description-overrides.ts` lines 147, 148 and 290; the missing `@next/next/no-img-element` rule definition (Blocks.tsx:216); react-refresh warnings. |
| Full crawl (557 URLs) | As in C2 |
| Headless browser, 390 px and 1280 px | No horizontal page overflow. Tables scroll inside their cards. Footer renders. |
| Headless browser, template pages | New sections and CTA verified. The "Copy Structure" clipboard read-back is empty in headless Chrome both before and after (no clipboard access there). The button code is unchanged. |

---

## D. Remaining owner-dependent work

| Item | What is needed | Who |
|---|---|---|
| Verified address | Whether any address should be published for the blockchain practice. Today: none on the site; the parent's Islamabad address sits on the parent node only. Note that directories show conflicting locations: Austin (GoodFirms), Rawalpindi (Clutch) and Islamabad (Crunchbase). | Owner |
| Founder and parent company | **Confirmed by the owner on 19 Dec 2026** (Clickmasters; founder Amjad Khan). Already implemented. Nothing further needed unless it changes. | — |
| Official social profiles | Profiles belonging to the blockchain practice, for its `sameAs`. Only the parent's profiles are used today. | Owner |
| Directory profiles | Clutch, GoodFirms, Crunchbase, DesignRush and Cryptwerk. Decide between separate profiles and the parent's; resolve the founding year (2015/2016 shown versus 2022 confirmed); claim the unclaimed Clutch UK profile; set rates and team size; confirm crypto acceptance. The profile copy is ready in the owner pack. | Owner, then Marketing |
| Case-study evidence | The 20 case studies are labelled illustrative. Three briefs and an evidence checklist are in the owner pack. | Owner |
| Named authors | All 211 articles use the Organization as author. The author request is in the owner pack. | Owner |
| Outreach and backlinks | DA 2; 6 backlinks. 28 researched prospects in the owner pack. A backlink export is needed to classify the existing links. | Marketing |
| Analytics | GTM container GTM-M72R29ZN has no tags, so no data is collected. | Owner or Marketing |

---

## E. Outstanding issues

| # | Issue | Why not fixed | Needs | Exact next action |
|---|---|---|---|---|
| E1 | 42 URLs over 1 s (live). **Code part done (section F1).** | Locally the application renders every route in 0.118 s or less. One code path can make every page render from scratch on the live site: the site-wide ERP-edits purge (B11). It could not be proven without a real ERP publish. | Server access (logs), then developer | 1. Check the server logs: do the slow responses follow ERP publishes or `/api/cms-live` calls, or a build running in place while serving? 2. If they follow ERP activity, give each path its own cache tag (for example `erp-edits:<path>`), so one edit expires only its own page. 3. Check server CPU and memory, and add a CDN or HTTP cache for static HTML. 4. Re-crawl afterwards. |
| E2 | About 630 ms redirect, and the www certificate | The http→https, trailing-slash and www redirects are nginx-level. www serves another site's certificate. | Server access | Install a certificate covering www. 301 www and http to the https apex in a single hop. Add HSTS. |
| E3 | 30 pages still over 300 KB | The remaining weight is the page text, carried in both the HTML and the RSC payload. Cutting it means removing content (not allowed) or a larger refactor. | Developer time | Convert the long static sections of the content-page template to a rendering path that does not duplicate them in the payload (server-only static HTML), and test the hydration impact. Of the 30, 11 are services and 11 are blogs, at 6,000–8,700 words each. |
| E4 | Template pages show their content twice | **Done (section F2).** | — | — |
| E5 | Two scope-document templates | **Resolved without a merge (section F3).** They are complementary, so they were differentiated instead. | — | — |
| E6 | Overlapping comparison guides | **Done (section F3).** 3 guides consolidated with 301s; 1 pair kept and differentiated. | — | — |
| E7 | Live site runs an older build | Deployment is out of scope. | Server access | Deploy this build, then re-run the crawl and PageSpeed on the live site to verify sections C2 and C3 independently. |
| E8 | 10 external links timing out (geo or TLS) | Not proven dead. | Time | Recheck in January and replace any confirmed dead. |
| E9 | Lighthouse TBT under simulation | Hydration cost of the homepage's client sections. | Developer time | Convert Services, Dominate, Comparison, Process and FAQ to server components with small client islands. |

---

## Files changed in this pass

| File | Change |
|---|---|
| `app/styles.css` | Added `cp-th`, `cp-tbl`, `cp-fig` and `ft-link` component classes |
| `components/content-page/Blocks.tsx` | Uses the new classes (Prettier-formatted) |
| `components/landing/Footer.tsx` | `ft-link` (Prettier-formatted) |
| `components/tools/ToolSidebar.tsx` | Category value links to the indexable category page |
| `lib/templates.ts` | "Download" CTA → on-page template |
| `data/templates.js` | Scope and case-study template fixes (B2) |
| `config/description-overrides.ts` | Case-study template description |
| `content/real-estate-tokenization-platform-seo/11-page-content.md`, `data/content-pages/real-estate-tokenization-platform.json` | One contextual link |
| `reports/final-remediation-audit-blockchain.md` | This report |

Unchanged after the reverted experiment (B1): `components/templates/TemplateContent.tsx`, `components/templates/TemplatePreview.tsx`, `components/templates/TemplateCTA.tsx` and `app/templates/[slug]/page.tsx`. TemplatePreview.tsx and TemplateCTA.tsx were run through Prettier once during the experiment.

For the files changed in earlier passes, see the owner pack and the earlier sections summarised above.

---

## F. Follow-up approved by the owner (19 December 2026)

The owner approved E1 (code part), E4, E5 and E6 ("All four").

### F1. Per-page ERP cache tags (E1, code part)

**Problem.** Every cached ERP-edits entry shared one tag. One ERP publish on any page made `/api/cms-live` expire that tag immediately, so every page re-rendered from scratch on its next request.

**Change in `lib/cms/erp-edits.ts`:**

- Each edited page's cache entry now carries its own tag, `erp-edited-page:<path>`.
- The list of edited paths has its own tag, `erp-edited-paths`.
- The shared `erp-edited-pages` tag stays on every entry, for a deliberate full flush.

**Change in `app/api/cms-live/route.ts`:**

- When one page's edits change, only that page's tag is expired.
- When a page joins or leaves the edited list, the list tag is marked stale-while-revalidate (`"max"`), not expired. Other pages keep being served from cache and refresh in the background.

**Verified:**

- Build, `tsc` and lint pass.
- `/api/cms-live` returns 200.
- Pages render with ERP SEO overlays unchanged.

**Still to do (server access):** check the live logs to see whether slow responses followed ERP publishes or builds that ran while serving. A real publish could not be tested locally.

**Known side effect:** a page newly added to the ERP edit list shows its edits after the list's background refresh, usually on the next poll or visit, instead of on the very first refresh.

### F2. Lighter template preview (E4)

`components/templates/TemplatePreview.tsx`: the "Live Preview" now lists only section headings, each with its item count. The full document still renders below it, and "Copy Structure" still copies every field.

Untitled lists now fold into the heading above them. Previously they appeared as bare "Section N" labels.

| Template | Before | After |
|---|---|---|
| Case-study template | 265.7 KB | 256.1 KB |
| Scope template | 285.2 KB | 273.4 KB |
| Project checklist | 313.4 KB | **298.3 KB** |

The saving (3.6–5%) is smaller than the 30% estimated in E4. The preview's data is still serialized for the copy button; only the duplicated rendered markup was removed.

### F3. Duplicate pages (E5, E6)

Each group was compared section by section before any redirect. The rule: merge only when the redirected page holds no unique, sound content that would be lost.

| Group | Decision | Why |
|---|---|---|
| /comparison/public-vs-private-blockchain-enterprise | **301 → /comparison/public-vs-private-blockchain** | A 965-word subset of the 3,762-word guide. Its one unique FAQ, "Can competitors see our data on a public blockchain?", moved to the kept guide. |
| /comparison/proof-of-work-vs-proof-of-stake-enterprise | **301 → /comparison/proof-of-work-vs-proof-of-stake-business** | Same business intent as the kept page. Its unique FAQ about staking rewards moved over. Its energy, security and finality paragraphs were already covered by the business and technical guides. |
| /comparison/blockchain-vs-traditional-database-comprehensive | **301 → /comparison/blockchain-vs-traditional-database** | A shorter duplicate. Not carried over: the cost table with unsourced ranges ("3–10× higher" development cost) and an unsourced "30–40% of projects" FAQ. The hybrid FAQ is covered by the kept page's hybrid section. |
| /comparison/ethereum-vs-solana-dapp | **Kept and differentiated** | Six unique node-operations sections (node requirements, validator vs RPC, client diversity, self-hosted vs provider, operations checklist). A redirect would delete them. New H1: "Ethereum vs Solana for dApps — Chain Choice, Nodes and Operations". New listing title: "…for dApps — Nodes, Operations and Migration". |
| /comparison/proof-of-work-vs-proof-of-stake-detailed | **Kept** | Technical intent (finality, attack costs, validator economics), distinct from the business guide. |
| Both scope templates | **Kept and differentiated** | One is a project and commercial scope (deliverables, change orders, payments). The other is a technical scope (contracts, front end, integrations). The technical template's title and H1 are now "Technical Scope Document Template — Contracts, Front End and Integrations". |

How the consolidation was implemented:

- **Redirects:** `config/content-redirects.json` has 4 new 301s. That includes **/comparison/page/3 → /comparison/page/2**, because the hub now fits on two pages and page 3 would otherwise have returned 404.
- **Listing:** `lib/comparison.tsx` now drops any guide whose URL has a content redirect, instead of one hardcoded slug. Redirected guides are therefore not listed, not prerendered and not in the sitemap.
- **Internal links:** repointed in 36 rendered source files: 14 industry pages (JSON and markdown), `data/industries.js`, `data/hire.js` with `content/hire-seo/pages-3.mjs`, `data/keyword-supplements.json`, the enterprise platforms listicle and the enterprise integration blog.
- **Not changed:** historical audit and planning notes under `content/`.
- **Removed:** the redirected URLs' entries in `config/title-overrides-2026.ts`, `config/topic-clusters.ts`, `lib/comparison-topics.ts` and `data/comparison-sections-2026-12.json`. The last file was reformatted with Prettier.
- **Hub:** the counter and ItemList now say **46** guides. The hub links 59 guide URLs.

Validation:

- `npm run test:seo` passes 1,204 of 1,204 checks, including checks for redirect chains, links to redirected URLs and redirects in the sitemap.
- `check:titles` is clean.
- Full crawl: 553 sitemap URLs, all 200, 0 orphans, 0 non-self canonicals, 0 internal links to redirected URLs, 0 H1s over 70 characters, 0 duplicate titles or descriptions, 0 JSON-LD errors.
- Pages over 300 KB: **29**. Max 395.1 KB.
- All 4 old URLs return a single 301 to their target.

Pre-existing, not introduced here:

- A trailing-slash, mixed-case variant takes two hops. Next.js removes the trailing slash (308) before middleware lowercases the path (301), and that applies to every URL.
- ESLint's Prettier rule reports formatting errors across `data/comparisons.js` that the Prettier CLI accepts (a configuration mismatch).

**Owner follow-up:**

- After deploying, submit the updated sitemap in Search Console.
- Watch the three retired URLs drop out of the index over the following weeks.

**Files changed in F:** `lib/cms/erp-edits.ts`, `app/api/cms-live/route.ts`, `components/templates/TemplatePreview.tsx`, `lib/comparison.tsx`, `lib/comparison-topics.ts`, `config/content-redirects.json`, `config/title-overrides-2026.ts`, `config/topic-clusters.ts`, `data/comparison-sections-2026-12.json`, `data/comparisons.js`, `data/templates.js`, `data/industries.js`, `data/hire.js`, `content/hire-seo/pages-3.mjs`, `data/keyword-supplements.json`, 16 `data/content-pages/*.json` files and their 16 `content/*-seo/11-page-content.md` sources.
