# What changed around 24 October 2026, and does it explain the indexing deterioration?

**Site:** https://clickmastersblockchaintechnologies.com/
**Date of investigation:** 15 December 2026
**Mode:** read-only. No code, content, metadata, URLs or configuration were changed. Nothing was deployed, committed or pushed. One old sitemap was regenerated from a `git archive` export in a temporary folder outside the repository (§5).

**GSC figures used** (supplied in the brief; not independently verified):

| Date | Crawled – currently not indexed | Not found (404) |
|---|---|---|
| 18 Sep | 4 | 136 |
| 5 Oct | 59 | – |
| 13 Oct | 99 | – |
| 20 Oct | 116 | – |
| 23 Oct | 116 | – |
| 24 Oct | **239** | 143 |
| 14 Nov / 17 Nov | 295 | 145 |
| 11 Dec | 253 | 145 |

**Not available:** GSC URL-level exports (example URLs for each status), GSC Crawl stats, server or PM2 deploy logs. Without them, no specific URL can be proven to sit in the "Crawled – currently not indexed" bucket, and no deploy date can be proven. Every statement below says whether it is confirmed or inferred.

---

## 1. Short answer

**No Git change happened anywhere near 24 October.** There are no commits on any branch, local or remote, between **29 Sep 2026 13:06** and **4 Nov 2026 16:40**. The site's content (the `data/` files) was identical from 5 Sep to 14 Nov. Production in October therefore ran the 29 Sep code or something older. The only exception would be a change made directly on the server, and there is no evidence of one.

The jump from 116 to 239 is therefore **not explained by a publishing batch**. The best-supported explanation, ranked in §8:

1. **Google gradually evaluating a large, stable pool of thin, templated pages, with GSC reporting the result in steps.**
   - In October the site was entirely the legacy template version. The rewrite began on 27 Nov.
   - Unique text was about 250–600 words per page.
   - About 500 real content URLs were in the sitemap.
   - Google had crawled few of them by mid-September (4 "crawled not indexed").
   - By 14 Nov it had classified about 295, roughly half the content pool, as not worth indexing yet.
   - The unchanged 116 on 20 and 23 Oct followed by 239 on 24 Oct looks like a **report refresh that delivered several days of accumulated classifications at once**, rather than a single-day event. Inferred; check the GSC chart.
2. **The 29 Sep URL restructuring** (`1ddfcef`, `3b83656`) gave Google about 100 new listing URLs to crawl in October:
   - category filter pages and paginated pages moved from `?category=` / `?page=` to path URLs
   - about 20 of them were self-canonical duplicates of their hub page, with the same title
   - The timing fits the October rise. This **can explain part of the growth, not all of it.**
3. **The sitemap generator** listed **123 URLs that never existed**. This **explains the 404 report** (136–145), confirmed structurally. It does not explain the not-indexed count directly, but it shows a weak sitemap signal throughout the period.

The **November rise to 295** also has no matching Git change before the data date. The Nov 4–14 commits came too late to show up in a 14 Nov report. It continues the same trend.

The **December fall to 253** follows the content rebuild (from 27 Nov) and about 80 redirects/merges (from 1 Dec). That is consistent with, but not proof of, explanation 1.

---

## 2. Commit history, 15 Sep – 15 Nov 2026 (all branches)

Command: `git log --all --since=2026-09-10 --until=2026-11-16`.

| Date (author time, +05:00) | Commit | Author | Message | What it changed |
|---|---|---|---|---|
| 23 Sep 18:07 | `f04d610` (+ merge `b08b19f`) | maybeadeel / Syed Adeel Shah | Form Updated | `app/actions/sendMail.ts`, 2 lines. No SEO effect. |
| **29 Sep 11:49** | **`1ddfcef`** | saqibharoon786 | Update project | 118 files: **new `middleware.ts`** (filter/pagination URL scheme), **`lib/pagination.ts`** rewrite, security headers in `next.config.mjs`, mass **`<h3>`→`<h2>`** on listing and detail templates, pagination components |
| **29 Sep 13:06** | **`3b83656`** | saqibharoon786 | Update project | **`app/robots.ts` added**; `public/media/robots.txt` lost its `Disallow: /admin, /api, /login`; `/resources` redirects `?page>1` to page 1 |
| — | — | — | **No commits 29 Sep 13:06 → 4 Nov 16:40** | — |
| 4 Nov | `d846ce2` (+ merges #25, #26) | ClickMaster | ServicePageSkeleton / ContentLibraryPage | `app/service/[slug]` → `app/service/[...slug]` (nested service paths, `/service/resources/blockchain-content-library`) |
| 5 Nov | `c2f62f0` | ClickMaster | RelatedLinks component | **First contextual cross-linking** between detail pages (32 files) |
| 5–7 Nov | `2d5613f`, `ad3565b`, `c4834eb`, `3c12040`, `5a81a51`, `8defc87` | ClickMaster | updated / fixes | 152 + 74 files of template and content edits |
| 13 Nov | `2ec0ef2` | ClickMaster | updated | **ERP/CMS catch-all `app/[...slug]`** and ISR overlay (about 505 pages now revalidate) |
| 13 Nov | `68b795f` | ClickMaster | Refactor… | `data/consulting.ts` added; services/faqs data edits |
| 14 Nov | `de99a9e`, `cb5c436` | ClickMaster | Refactor scripts / updated | 303 files (+43,511/−32,978); `md-services.js` rewritten |

**Confirmed:**
- Nothing was created, updated, removed or renamed in Git between 20 and 25 October.
- The last code before the spike is `3b83656` (29 Sep).

**Not confirmable:** when `1ddfcef`/`3b83656` actually reached production. The repo has no deploy workflow, PM2 ecosystem file or deploy log. The live site uses the path-based filter scheme today, so it was deployed at some point.

---

## 3. Content volume did not change in the window

The `data/` files contain one `slug` entry per page. Counted at three commits:

| Commit | Date | `slug` entries across `data/*` | `data/` diff vs previous |
|---|---|---|---|
| `ce072e5` | 5 Sep | 689 | – |
| `3b83656` | 29 Sep | 689 | **none** (`git diff --stat ce072e5 3b83656 -- data` is empty) |
| `1038686` | 14 Nov | 689 | edits only (rewrites in `services.ts`, `faqs.js`, `md-services.js`) |

Content packages (`content/*-seo/`, the rebuilt pages) were first committed on **27 Nov 2026**: 25 in November and 174 in December. **Every page Google evaluated in October was the legacy template version.**

Approximate unique text per page in October, measured on string literals in the data at `3b83656` (excludes template boilerplate, so the rendered pages were longer but no more unique):

| Data file | Entries | Median words of unique text |
|---|---|---|
| `locations.js` | 20 | ~250 |
| `hire.js` | 30 | ~340 |
| `faqs.js` | 20 | ~350 |
| `services.ts` | 162 | ~360 |
| `news.js` | 35 | ~410 |
| `comparisons.js` | 70 | ~450 |
| `howtos.js` | 44 | ~600 |
| `md-services.js` | 101 | ~1,560 (but **not routed**; see §5) |

Most of each rendered page was shared template copy: hero, process, CTA, FAQ and sidebar components common to a section. The current crawl shows the same pattern on legacy pages that were never rebuilt: the 21 `/locations/*` pages share about 50% of their 5-word phrase sequences (5-gram Jaccard 0.50, see `BLOCKCHAIN_SEO_ROOT_CAUSE_AUDIT.md`).

---

## 4. The 29 September URL restructuring (`1ddfcef`, `3b83656`)

### 4.1 What changed

Before 29 Sep, listing filters and pagination were query strings (`/tools?category=Checklist&page=2`). `lib/pagination.ts` built them with `URLSearchParams`.

After 29 Sep:
- **`getPageHref`** builds path URLs: `/tools/category/checklist/page/2`, `/glossary/letter/a`, `/tools/search/<term>`.
- **`middleware.ts`** does three things:
  - 301s any `?page`/`?category`/`?letter`/`?search` URL to the path form
  - rewrites path forms internally back to query params
  - 301s any uppercase path to lowercase
- **Every listing hub** links to the new URLs through `<Link href={getPageHref(...)}>`: category chips and pagination. This was confirmed in `app/tools/page.tsx` (chips, lines 345–360) and the same helper is used on 9 listing pages and 5 pagination components.

**Effect:** every previously crawled `?page=`/`?category=` URL became a redirect, and a new set of path URLs became discoverable. All of this happened at once, with no content added.

### 4.2 How many new listing URLs, and were they indexable?

Canonical logic at `3b83656` (`path:` passed to `createMetadata`). Nothing set `noIndex` on these pages.

| Listing | Canonical of a category URL | Category values in data | Verdict at the time |
|---|---|---|---|
| `/tools` | **self** (`category` and `search` included in path) | 7 | Self-canonical duplicates of the hub with the same title ("Blockchain Tools") |
| `/templates` | **self** | 11 | Same |
| `/resources` | **self** (category, search) | 3 | Same |
| `/glossary` | **self** (letter, search) | letter chips **not** rendered as links | Not discoverable via links |
| `/comparison`, `/news`, `/listicles`, `/hire`, `/case-studies`, `/service`, `/howto`, `/industries`, `/faqs` | hub (`getPageHref("/x", page)`, no category) | 11, 15, 17, 8, 3, 6, 1, 1, 7 | Canonicalized to the hub page; Google may or may not honour this |
| All listings | `/x/page/N` | – | **New** self-canonical path URLs replacing the old `?page=N` ones (today there are 18) |

**Estimate** (from data, not a crawl of the September build):
- about **21 self-canonical category URLs**
- about **20–30 new pagination URLs**
- about **70 hub-canonicalized category URLs**

That is roughly 110 new listing URLs discovered over October.

**Behaviour today, confirmed live on 15 Dec:**

| URL | Status | Canonical | Robots |
|---|---|---|---|
| `/comparison/category/zzqq-not-real` (made-up value) | 200 | `/comparison` | `index, follow` |
| `/news/page/99` (page that cannot exist) | 200 | `/news/page/2` | `index, follow` |
| `/tools/search/anything-at-all` | 200 | self | `noindex, follow` (added later, December) |
| `/tools/category/checklist` | 200 | self | `index, follow` |

So the URL space is still **unbounded**. Made-up filter and page values return 200 instead of 404.

### 4.3 Does it explain the spike?

- **Timing:** consistent. Deployed after 29 Sep, the new URLs would be discovered and crawled through October.
- **Magnitude:** partial. Only about 40–50 of the new URLs were self-canonical and indexable. Hub-canonicalized ones normally land in "Alternate page with proper canonical tag" or "Duplicate, Google chose different canonical", not in "Crawled – currently not indexed".
- **Confidence:** the change is **confirmed**. Its share of the 239 is **unverified**: it needs the GSC example-URL export for "Crawled – currently not indexed", filtered for `/category/`, `/page/` and `/search/`.

---

## 5. Sitemap and URL discovery

### 5.1 How the sitemap was produced in October

- `package.json` at `3b83656`: `"postbuild": "node scripts/generate-sitemaps.cjs"`. The sitemap generator was added on 24 Jul (`2289004`) and not changed until 4 Nov.
- It regex-extracts `slug`/`url` fields from the `data/` files and writes `public/sitemap*.xml`.
- **`public/sitemap*.xml` is gitignored.** The files exist only on the server, from the last build. The same mechanism explains why production still serves sitemaps dated 28 Nov today: stale `public/` files override the newer route-handler sitemaps.

### 5.2 What the October sitemap contained

The generator at `3b83656` was re-run on a `git archive` export of `data/` and the script, in a temporary folder outside the repository. It produced **22 sitemaps with 639 URLs**:

| Group | URLs | Problem |
|---|---|---|
| Section URLs (`/service/*`, `/comparison/*`, etc.) | about 500 | Valid content pages (the pool Google was evaluating) |
| `sitemap-md-services.xml` | **93** | All at the domain root (`/asset-tokenization-platform`, `/blockchain-development-company-greensboro`, …). `data/md-services.js` was **not imported by any route** at `3b83656`, so every one returned 404. |
| `sitemap-calculators.xml` | **14** | Root-level `/tools-<name>` URLs: no route |
| `sitemap-costs.xml` | **10** | Root-level URLs: no route |
| `sitemap-main.xml` | 7 root items | `/pricing`, `/testimonials`, `/projects`, `/solutions`, `/faq`… with no route |
| `sitemap-schemas.xml` | 6 | `/schema/*`, `/to_50_schema_pages`: no route |

**Live check (15 Dec):** all **123** of those non-hub root/odd URLs return **404 today**.

**Conclusion (strong structural evidence):** the 404 report's 136–145 URLs very probably consist mostly of these 123 sitemap URLs. That would explain why the 404 count was already 136 on 18 Sep and barely moved. To confirm, compare the GSC "Not found (404)" example export against `/asset-tokenization-platform`, `/tools-ethereum-gas-calculator`, `/pricing` and similar.

### 5.3 Effect on "Crawled – currently not indexed"

The sitemap added no new content URLs in October. Its main effect was to send Google to about 123 dead URLs alongside about 500 real ones, which wastes crawl budget and weakens the sitemap's trustworthiness. It is a contributing factor, not the cause of the 24 Oct step.

---

## 6. Internal linking at the time

- Before **5 Nov** (`c2f62f0`, RelatedLinks), detail pages had **no contextual cross-links** to other detail pages. They were reachable mainly through hub listing cards and paginated listing pages, plus navigation and footer.
- Many detail pages were therefore several clicks deep, behind `/x/page/N`. Those pagination URLs themselves changed form on 29 Sep.
- No internal links were added to any pages in the September–October window. Pages crawled in October therefore carried weak internal-link signals, which is consistent with Google crawling them and then declining to index them. Inferred; it cannot be measured retroactively.

---

## 7. Other technical factors checked

| Check | Finding | Relevant to 24 Oct? |
|---|---|---|
| `noindex` | None in code at `3b83656` (`createMetadata` defaults `noIndex = false`, no caller set it) | No |
| robots.txt | `app/robots.ts` added 29 Sep: `Allow: /`. The old `public/media/robots.txt` was not served at `/robots.txt`. | No (nothing blocked) |
| Canonicals | Detail pages self-canonical since 18 Jul (`7d05bd5` "Canonical Added"). Listing filter behaviour as in §4.2. | Partly (§4) |
| Rendering | `app/service/[slug]/loading.tsx` (since 11 Jun, `6865b8a`) and `app/industries/[slug]/loading.tsx` (since 22 Jul, `f9b334e`) streamed page content into `<div hidden id="S:0">` behind a skeleton. Removed 8 Dec. | **Persistent factor, not a step change.** It affected about 146 service/industry pages throughout the whole period, so it cannot explain a jump on one date. It may have contributed to those pages being judged low-value. Verify with URL Inspection's rendered HTML on a service URL (historical render not available). |
| Headings | 29 Sep mass `<h3>`→`<h2>` (card titles became H2) | Unlikely to affect indexing |
| Deploys / outages | No deploy records in the repo. Known outages (build-while-serving) were documented on 1 Dec and in mid-November, not October. | **Unknown.** Needs GSC Crawl stats (host status, response-time chart) around 20–24 Oct. |
| CMS pages | The catch-all `app/[...slug]` (ERP/CMS pages) did not exist until 13 Nov | No: no CMS pages could have been published in October |

---

## 8. Explanations ranked by evidence

| Rank | Explanation | Evidence | Confidence | What would confirm it |
|---|---|---|---|---|
| **1** | **Google progressively crawled and evaluated a stable pool of about 500 thin, templated legacy pages on a five-month-old domain, and declined to index about half. GSC reported the result in steps; the 24 Oct jump is a report refresh delivering accumulated classifications.** | No content or code change from 29 Sep to 4 Nov. Content identical from 5 Sep to 14 Nov. Legacy pages with about 250–600 words of unique text and heavy shared template copy. Monotonic rise from 4 to 295 while nothing changed. Flat 116 → 116 then 239. Decline to 253 only after the content rebuild and merges in December. | **Strong** for "no batch caused it". **Medium** for the refresh-step mechanism (inferred). | GSC "Crawled – currently not indexed" example URLs (expect mostly `/service/*`, `/comparison/*`, `/news/*`, `/hire/*`, `/locations/*`, `/faqs/*`); the "Last crawled" dates on those examples (expect them spread over weeks, not clustered on 23–24 Oct); the report's daily chart |
| **2** | **The 29 Sep URL restructuring created about 110 new listing URLs, about 40–50 of them self-canonical, near-duplicate hub pages with identical titles.** | `1ddfcef` `middleware.ts` + `lib/pagination.ts`; canonical table §4.2; live 200s for made-up filter values | Change **confirmed**; contribution **partial and unverified** | Count `/category/`, `/page/`, `/search/` URLs in the GSC example export; URL Inspection on `/tools/category/checklist` and `/templates/category/<x>` |
| **3** | **A dirty sitemap**: 123 never-existing URLs listed since July, with about 500 real ones | Regenerated October sitemap; 123/123 return 404 today | **Strong** as the explanation of the **404 report**. **Weak** as a cause of the not-indexed jump. | Compare the GSC 404 example URLs against §5.2. GSC Sitemaps report: "discovered" counts per sitemap. |
| 4 | Hidden-streamed rendering on service/industry pages | `loading.tsx` from June/July until 8 Dec | Persistent factor; **cannot explain a one-day step** | GSC example URLs: are `/service/*` and `/industries/*` over-represented? |
| 5 | Deployment or server instability around 20–24 Oct | None found | **Unverified / no evidence** | GSC Crawl stats: host status and response codes, 15–25 Oct; server logs |

**Not supported by evidence:** that a Git commit, content batch, `noindex`, robots or canonical change made on or around 24 October caused the spike. There was none.

---

## 9. October 24 vs the November increase (239 → 295)

- **The Nov 14 data point predates the November code changes' effect.** The Nov 4–14 commits (service catch-all, RelatedLinks, template edits, ERP/ISR overlay on 13 Nov) landed too late. GSC classifications lag crawling by days to weeks, so a 14 Nov report reflects crawls from late October and early November.
- **Most of the +56 therefore accrued with the same code as October**, which is consistent with Explanation 1 continuing.
- Changes from 4 Nov onward that may have added to it after 14 Nov:
  - `d846ce2` enabled nested `/service/<a>/<b>` paths
  - `2ec0ef2` made about 505 pages ISR, and the build-while-serving instability followed (documented in `deploy-build-while-serving-502` notes)
  - Neither can be tied to specific URLs without GSC.
- **Fall to 253 by 11 Dec:** this follows:
  - the content rebuilds (from 27 Nov)
  - 79 redirects that removed or merged URLs (from 1 Dec; moved URLs leave this bucket for "Page with redirect")
  - removal of the hidden-streaming `loading.tsx` (8 Dec)

  It is consistent with Explanations 1 and 4, but the timing is too close to separate the effects.

---

## 10. Confirmed vs needs GSC URL-level validation

**Confirmed (from Git, code and the live site):**
- There are no commits on any branch between 29 Sep 13:06 and 4 Nov 16:40.
- `data/` content was unchanged 5 Sep → 29 Sep and kept the same slug set until 14 Nov. The rebuilt content arrived only from 27 Nov.
- On 29 Sep the listing URL scheme changed from query strings to paths. Old forms 301. Tools, templates and resources category pages were self-canonical; others canonicalized to their hub.
- Made-up filter and page URLs return 200 today.
- The October sitemap generator listed 639 URLs, including 123 that had no route. All 123 are 404 today.
- `public/sitemap*.xml` is gitignored and build-generated, which is the mechanism behind stale production sitemaps.
- `loading.tsx` hidden streaming existed on service and industry pages from June/July to 8 Dec.
- No `noindex` or robots blocking at the time.

**Requires GSC URL-level validation:**
- Which URLs make up the 239 and 295 (export "Crawled – currently not indexed" examples with Last crawled dates).
- Whether listing filter and pagination URLs are among them.
- Whether the 404 report's URLs are the 123 sitemap URLs listed in §5.2.
- Whether the 24 Oct step is a report refresh (check the daily chart granularity and "Last updated" of the report).
- Crawl stats and host status for 15–25 Oct.
- Which sitemaps were submitted and what each one's "discovered" count was.
- When the 29 Sep commits were deployed (server/PM2 history, not in the repo).

---

## Answer

Nothing in the codebase changed around 24 October. The jump from 116 to 239 lines up with **no Git commit, content batch, or routing, canonical, noindex or rendering change**. The site's code and content were frozen from 29 Sep to 4 Nov.

The evidence points instead to Google working through a stable pool of about 500 thin, templated legacy pages that had sat on a young domain since July–September. Over October–November it declined to index roughly half of them, and GSC reported the result in steps. The 29 Sep listing-URL restructuring added about 110 new listing URLs to crawl in the same period and probably contributed tens of URLs. The long-standing sitemap defect accounts for the separate, stable 404 count.

Proving which pages make up the 239 needs the GSC example-URL export for the "Crawled – currently not indexed" status.
