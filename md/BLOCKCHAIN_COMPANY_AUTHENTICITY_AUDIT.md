# Company Authenticity, Trust & Consistency Audit — clickmastersblockchaintechnologies.com

**Date:** 15 December 2026
**Scope:** every page in the sitemap (534 URLs), rendered from a local production build (`next build` + `next start`), plus the source data in `data/`, `app/`, `components/`, `lib/` and `config/`.
**Status:** changes made in the working tree on branch `updated-pages`. Nothing committed, pushed or deployed.

---

## Update — 15 December 2026: founding year confirmed as 2022

The company has confirmed **Founded in 2022** and **1,000+ projects delivered**. The 2014 founding year used below (from the brand guide) is outdated. Sections 1–8 describe the site as it was before this update.

**Changes in this repo:**
- `config/company.ts`: `foundingYear` is 2022 and `projectsDelivered` is "1,000+", both `status: "verified"`. The Organization schema now emits `foundingDate: "2022"`.
- Stat tiles and copy now read from the config: About (title, description, hero stats, "Who We Are"), locations and partners hubs, comparison and industries hubs, location and partner detail pages, and the blog author box.
- 703 source files rewritten in `data/` (including `data/content-pages/*.json`), `md/`, `content/`, `scripts/`, `app/`, `components/` and `config/`:
  - "since 2014" → "since 2022" (1,350)
  - "Founded 2014" / "founded in 2014" → "Founded in 2022" (40)
  - credibility bullet "Building blockchain systems since 2014" → "Founded in 2022" (162)
  - `foundingDate` "2014" → "2022" (23, in the example and unused schema data)
  - "1,000+ blockchain projects" → "1,000+ projects" (204)
  - "1,000+ production systems" → "1,000+ projects" (10)
  - "11+ years" and "eleven years" claims removed (31)
- Sentences that "since 2022" would have made false were rewritten: "since 2014 — before Ethereum launched its mainnet", "before it was called Web3", "Years in blockchain 11+" table rows, "for over 10 years". The unsupported "zero bad debt events in production" was removed.
- The fixes from sections 1–4 were also applied to the `md/` generation sources, so re-running the converters cannot bring the old claims back.
- `CLICKMASTERS_CONTENT_STYLE_GUIDE.md` §1 now says Founded 2022 and gives the wording rules. The `SERVICE_PAGE_SEO_PROMPT.md` example now reads "Founded in 2022", "1,000+ projects delivered".
- Left unchanged because they are not about the company: regulatory and historical dates (FEC Advisory Opinion 2014-02, FIN-2014, FDA-2014, IRS Notice 2014-21, EU 909/2014 and 2014/65, a 2014 Fortune citation, "tooling has matured significantly since 2014"); competitor figures in `content/*/02-competitor-research.md`; audit notes in `docs/` and the root reports.

**Validation:**
- tsc passes and `npm run build` exits 0.
- ESLint: none of the 23 changed TS/JS files has more errors than at HEAD (2,796 both before and after, all of them already in those files).
- seo-validate: 1,114/0 static, 2,588/0 live.
- JSON-LD on 534 pages: 0 parse errors; Organization `foundingDate` is "2022".
- Rendered crawl: 0 company "2014" claims and 0 "1,000+ blockchain projects". "Since/Founded in 2022" appears on 203 pages and "1,000+" on 206.


---

## 1. Conflicts found

| # | Conflict | Where | Old value | What it conflicts with |
|---|---|---|---|---|
| 1 | Years in business | `data/technology.js` (credibility line, "What Is Blockchain" guide); `data/howtos.js` ("11 years of real projects"); `data/services.ts` ("eleven years of experience", 2×, enterprise blockchain service) | "11 years" / "eleven years" | Founded 2014 → 12 years in Dec 2026. A fixed year count goes stale every January. |
| 2 | Ethereum history | `data/technology.js` (Ethereum page hero + credibility) | "We have been building on Ethereum since 2014" / "Ethereum since 2014" | Ethereum mainnet launched 30 July 2015. |
| 3 | DeFi history | `data/howtos.js`, `data/process.js` | "We have built DeFi protocols since 2014" | DeFi protocols (AMMs, lending) did not exist in 2014. |
| 4 | What started in 2014 | `app/about/page.tsx` | "We started building on public chains in 2014" + stat "Building blockchain systems since 2014" | Brand guide only says "Founded: 2014". Whether blockchain work started that year is not stated. |
| 5 | Company location | `data/templates.js` (about-clickmasters-blockchain template, title + hero) | "US Blockchain Development Since 2014" | No confirmed office address; the sister domains state different locations. Brand guide gives the US as a *market focus*, not a location. |
| 6 | Organization name in schema | `app/hire/[slug]/page.tsx` (Service.provider on 20 hire pages) | "ClickMasters Blockchain Technologies", no `@id` | Every other schema node uses `ClickMasters` with `@id …/#organization`. Two different provider entities. |
| 7 | Audit partners | `data/templates.js` (blockchain-audit-partners template) | Title "Our Smart Contract Audit Partners" listing CertiK, Halborn, Code4rena, Immunefi | Confirmed partners (company, 8 Dec 2026) are Trail of Bits, Certora, Cooley LLP, AWS, Alchemy, Magic & Privy, Fireblocks, Chainlink, OpenZeppelin. CertiK, Halborn, Code4rena and Immunefi are not among them. |
| 8 | Results presented as client work | `data/costs.ts` — 6 cost pages | Case studies such as "How a US Fintech Firm Reduced Its Blockchain Project Cost by 34%", "Institutional Lending Protocol — Economic Model That Prevented a $3.2M Loss", "Web3 Creator Platform — 12,000 Active Users", with no illustrative label | All 20 case studies on /case-studies are labelled illustrative, and so is the asset-tokenization cost example. No verified client case study exists. |
| 9 | Results presented as client work | `data/news.js` (web3-login-integration-case-study) | Credibility line "Documented results"; "$847,000 additional NFT sales" | No documentation or client is named; nothing verifies it. |
| 10 | Results presented as company work | `data/templates.js` (about template) | "reduced closing time from 21 days to 48 hours", "340+ investors", "2,400 TPS tested", "Jumio + Chainalysis", "documented sustainability through the 2022 bear market", "340% repeat visit improvement" | These figures come from the illustrative case studies; here they were presented as the company's own delivered results. |

## 2. Unsupported claims (no evidence in the repo or from the company)

| Claim | Where | Pages | Action |
|---|---|---|---|
| "Every engineer on your project has 5+ years of production blockchain experience. No juniors, no hand-holding." | `app/service/page.tsx` (service hub, all pagination pages) | 5 | Rewritten without the number |
| "We have delivered for … Fortune 500 enterprises, and government agencies" | `data/news.js` (FAQ Q9) | 1 | Rewritten |
| "Our typical accuracy: within 2 weeks of quoted timeline for 80% of projects … (typically 15–25% longer…)" | `data/news.js` (FAQ Q7) | 1 | Statistic removed |
| "inheriting / having inherited dozens of failed builds from other vendors" | `data/listicles.js`, `data/howtos.js` | 3 | Removed |
| "After managing audit engagements for 1,000+ projects" | `data/listicles.js` | 1 | Changed to "After 1,000+ blockchain projects" (the owner-stated figure counts projects, not audits) |
| "…and audited dozens more" | `data/process.js` | 1 | Removed (it also contradicts the site's "we do not audit our own code") |
| "delivering Solana / building on Polygon / Arbitrum / Avalanche since its (mainnet) launch" | `data/technology.js` | 4 | Removed |
| "Global client base" | `data/technology.js` | 1 | Removed |
| "Immunefi — every production protocol we deliver has an Immunefi bug bounty listed. Standard bounty range: $50,000–$500,000" | `data/templates.js` | 1 | Rewritten as a recommendation |
| "Custom Go-based matching engine (our standard — 500–2,400 TPS tested)" | `data/howtos.js` | 1 | Rewritten without the figure |
| "Trusted by blockchain teams." | `components/tools/ToolHero.tsx` | 9 tool pages | Replaced with a descriptive line |

**Left in place but unverified (owner decisions, see §7):**
- "Our minimum engagement size is $40,000" (`data/news.js`)
- "We accept USDC and ETH payment" (`data/news.js`)
- "Most of our clients are in the United States" (`app/about/page.tsx`); consistent with the brand guide's market focus
- "11+ years" lines in `data/services.ts` / `data/costs.ts`: consistent with 2014 but not rendered on any sitemap page (0 hits in the crawl)
- Hire-page schema `areaServed: "Worldwide"` vs Organization `areaServed: "US"`

**Content-generation sources (not rendered, not edited):**
- `md/` (the source files for the `scripts/convert-*.cjs` converters) and `data/md-services.js` still contain the original claims. **Re-running a converter would bring them back.** Fix the sources, or don't re-run the converters, before any regeneration.

## 3. Verified claims and evidence

No company fact could be independently verified from public sources: the domain was registered 9 May 2026, the Wayback Machine has 0 captures, and the Organization has no `sameAs` profiles. What *is* evidenced:

| Fact | Status | Evidence |
|---|---|---|
| Founded 2014 | **Owner-stated, not verified** | `CLICKMASTERS_CONTENT_STYLE_GUIDE.md` §1 Brand Foundation (company's own docx, committed 2 Jul 2026, `d312013`) |
| 1,000+ projects delivered | **Owner-stated, not verified** | Same source; the guide's own voice example is "We have delivered 1,000+ blockchain projects since 2014" |
| Core industries: finance, real estate, enterprise | Owner-stated | Same source |
| Geographic focus: United States (primary) | Owner-stated (a market, not a location) | Same source |
| 9 technology/service partnerships on /partners | Confirmed by the company, 8 Dec 2026 | User confirmation in this project |
| Sales phone +1 (325) 202-4074, sales@ email | Operational | `config/site.ts`; shared with the sister sites |
| No testimonials, ratings, awards or certifications are published | Verified by crawl | 0 rendered; homepage "Testimonials" component shows illustrative scenarios with a disclaimer; no service has `testimonials` data |
| Case studies on /case-studies and homepage "Our Work" are labelled illustrative | Verified by crawl | "The projects below are illustrative examples, not verified client case studies." |

"Since 2014" appears on 215 rendered pages and "1,000+" on 206. Repetition is not evidence. These stay because the company supplied them in writing, but they are flagged for confirmation.

## 4. Changes made

**Source of truth**
- `config/company.ts` (new): company facts with `value`, `status` (`verified` / `owner-stated` / `unverified`) and `source`. Facts the company has not stated (client count, countries, team size, minimum engineer experience, office address, legal name, awards, certifications, named clients, verified case studies) are `null` or empty, and no figure was invented.

**Wired to the source of truth**
- `app/about/page.tsx`: founding year and project count in the hero stats and the "Who We Are" paragraph now read from `config/company.ts`. The stat label "Building blockchain systems since" became "Founded", and "We started building on public chains in 2014" became "The company was founded in 2014 and has since delivered 1,000+ projects".
- `lib/structured-data.ts`: Organization schema emits `foundingDate` **only** when `company.foundingYear.status === "verified"`. Today it is owner-stated, so nothing new is emitted. Set the status to `verified` once confirmed.

**Copy corrections (targeted; no other copy changed)**
- `data/technology.js`: "11 years of enterprise blockchain" → "Founded 2014"; "Global client base" removed; Ethereum hero "We have been building on Ethereum since 2014. 1,000+ projects." → "1,000+ blockchain projects since 2014."; credibility "Ethereum since 2014" → "Ethereum mainnet and L2s"; removed the four "since its launch" sentences (Solana, Polygon, Arbitrum, Avalanche).
- `data/templates.js`:
  - "US Blockchain Development Since 2014" → "Blockchain Development Since 2014"
  - removed the case-study figures from the about template (21 days→48 hours, 340+ investors, 2,400 TPS, Jumio + Chainalysis, 2022 bear market, 340%)
  - audit template title → "Smart Contract Audit Firms — Who We Recommend for Production Deployments"
  - Immunefi line rewritten
  - normalised the file's line endings: 9 LF lines in an otherwise CRLF file had started failing Prettier
- `data/news.js`: FAQ Q7 statistic removed; Q9 "Fortune 500 enterprises, and government agencies" → "We work with funded Web3 startups, pre-revenue protocols and enterprise teams."; web3-login case study now says "Illustrative example: …" in its excerpt and hero, and its credibility line "Documented results / Before/after metrics" became "Illustrative example / Before/after flow".
- `data/listicles.js`, `data/howtos.js`, `data/process.js`: removed "dozens of failed builds", "managing audit engagements", "built DeFi protocols since 2014", "audited dozens more", "11 years of real projects" and the 2,400 TPS figure.
- `data/services.ts`: "eleven years of experience" → "our experience since 2014" (2×).
- `data/costs.ts`: the 6 unlabelled cost-page case studies (blockchain development, crypto exchange, DeFi, GameFi, smart contract, Web3) now carry an "Illustrative Example — " heading prefix and the same disclaimer sentence the asset-tokenization cost page already used. Content and search intent are otherwise unchanged.
- `app/service/page.tsx`: "Every engineer … 5+ years … No juniors" → "Experienced blockchain engineers build and review your project."
- `components/tools/ToolHero.tsx`: "Trusted by blockchain teams." → "Written for founders and engineering teams."

**Schema**
- `app/hire/[slug]/page.tsx`: Service `provider` now references the site Organization (`@id …/#organization`, name from `siteConfig`), and `url` is absolute.

## 5. Source of truth

`config/company.ts`. Rules are in the file header:
- add no number the company has not supplied in writing;
- visible copy may repeat owner-stated facts;
- structured data emits only verified facts.

## 6. Structured data review

- 534 pages, 2,149 JSON-LD blocks, **0 parse errors**.
- **No** `Review`, `AggregateRating`, `LocalBusiness`, `award`, `numberOfEmployees` or `foundingDate` anywhere.
- The `schema: ["LocalBusiness", …]` fields in `data/services.ts` are metadata only and never emitted.
- Organization: name `ClickMasters`, phone, email, ContactPoint (`areaServed: "US"`); no address and no `sameAs`, both correct until confirmed.
- Every Organization node now uses the same name. Before the fix, the 20 hire pages used a second, unlinked name.

## 7. Questions for the company

1. **Founding:** is 2014 the founding year of this blockchain company, of the wider ClickMasters agency, or the year blockchain work started? (The site now says only "Founded 2014".) Is there evidence such as a registration or an early client?
2. **1,000+ projects:** are these blockchain projects only, or all ClickMasters projects (web, apps, marketing)? How are they counted?
3. **Legal entity and office:** what is the legal name and registered address, and which country? (This is needed before any address, LocalBusiness or "US-based" claim. The sister domains currently state different locations.)
4. **Team:** how many engineers, and what experience can be stated truthfully? (The "5+ years, no juniors" claim was removed.)
5. **Clients:** can any client, Fortune 500 or government engagement be named or described with permission?
6. **Case studies:** do any real, permission-cleared projects exist that could replace the illustrative examples?
7. **Audit firms:** are CertiK, Halborn, Code4rena or Immunefi actual partners, or only firms you recommend?
8. **Commercial terms:** is the $40,000 minimum engagement current? Do you accept USDC/ETH?
9. **Profiles:** which official LinkedIn, Clutch, GitHub or X profiles should go in `sameAs` (`config/site.ts`)?
10. **Brand name:** should structured data use "ClickMasters" or "Clickmasters Blockchain Technologies"?

## 8. Build and validation results

| Check | Result |
|---|---|
| `npm run build` (after the final change) | Pass (exit 0) |
| `tsc --noEmit` | Pass |
| ESLint on changed files | 0 new errors. Remaining errors in `data/services.ts` (277), `data/listicles.js` (19), `data/howtos.js` (16), `data/technology.js` (2), `data/process.js` (2) and `app/hire/[slug]/page.tsx` (1, line 605) also exist at HEAD; checked file by file against HEAD. A full `eslint .` also reports thousands of existing Prettier errors in `scripts/content-images/`. |
| `seo-validate --static` | 1,114 passed, 0 failed |
| `seo-validate --base http://localhost:3110` | 2,588 passed, 0 failed |
| JSON-LD validation (534 sitemap pages) | 0 parse errors, 0 forbidden types or properties, one Organization name |
| Re-crawl of the rendered text for the removed claims | 0 hits for each: "11 years", "Ethereum since 2014", "since its (mainnet) launch", "5+ years of production", "US Blockchain Development", "Fortune 500 enterprises", "2 weeks of quoted", "dozens of failed", "audit engagements for", "built DeFi protocols since", "Documented results", "Global client base", "Our Smart Contract Audit Partners", "eleven years" |
| Illustrative labels on cost pages | All 7 cost pages with case studies render the disclaimer |

The remaining "21 days to 48 hours" hit is in a real-estate use-case listicle. It is a general industry statement, not attributed to the company, so it was left.
