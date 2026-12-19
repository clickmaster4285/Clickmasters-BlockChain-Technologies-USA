# Owner decisions: ranking audit of 16 Dec 2026 (blockchain site)

**Prepared:** 19 Dec 2026, from the ticket-by-ticket check in `reports/ranking-audit-2026-12-16-fixes.md`.

Under the brief's rules, these items are not decided in code. Each one needs an answer from the owner before a developer acts. Nothing here has been deployed.

## 1. Deploy the current build (blocks most live results)

Production still runs an older build, so most of the "FIXED IN SOURCE" results below fail live until the current source is deployed. Examples:
- the splash screen is still live (BCT-01);
- 82 H1s are over 70 characters (PF-04);
- 130 pages are over 300 KB (PF-03);
- full-size images are served (BCT-03).

**Decision needed:** when to deploy. Deploy outside a build-while-serving window: in the past, ISR rewriting `.next` during a build caused 502s.

## 2. TLS certificate on `www` (PF-01: server, not changed)

`curl -sI https://www.clickmastersblockchaintechnologies.com` fails certificate verification. With `-k` it answers 200 (nginx/1.24.0).

**Decision needed:** whoever runs the server should either issue a certificate that covers `www`, or 301 `www` to the apex before TLS is negotiated.

## 3. Case-study evidence status (PF-06, C5)

All 20 case studies are labelled "Illustrative case study". The precise outcome figures the audit quoted have already been removed, live and local; for example, the NFT loyalty page no longer shows 1,840 → 8,096, 89%, $28,000 or the 6.4-month payback. The numbers that remain are:
- sourced third-party statistics, such as FBI IC3, Swift, ChainPlay and Circle;
- design parameters, such as a 2.5× resale cap or a 20/80 royalty split.

**Decision needed:** for each case study, choose verified (named client, with permission), anonymised (real project, client not named) or illustrative.

Once decided, a developer adds the evidence-status badge field and `Review` markup, only where a named client agrees. Until then, C5 (named clients, reviews or certifications on the homepage) cannot pass honestly. `config/company.ts` holds no named clients, certifications or verified case studies, and none will be invented.

## 4. Entity details: sameAs, address, location (PF-02, G4, G5)

Already in source:
- Organization with `parentOrganization` Clickmasters (founder Amjad Khan);
- the blockchain logo;
- /about names the founder.

Still open:
- **sameAs:** there are no blockchain-specific profiles (Clutch, GoodFirms, LinkedIn page). Which profiles should be created or claimed for the blockchain practice?
- **Address / location:** the blockchain Organization has no address, and /about states no location. The parent's Islamabad address is on the parent node only. The sister sites word location differently. Which location statement is correct for this site? A US office must not be claimed.
- **Third-party corroboration (G5):** directory profiles describe "Clickmasters Digital Marketing Agency". The owner or marketing team must decide whether to update them to mention the blockchain practice.

## 5. The 36 comparison guides (BCT-04, PF-07)

This is already resolved in source. Locally:
- /comparison links all 58 guides in the sitemap;
- the counter ("46 guides") counts the 46 head-to-head comparisons and matches the grid and the ItemList;
- the other 12 /comparison/ URLs are listed as related guides.

No URL is retired.

**Decision needed only if** the owner wants to retire some of these guides instead. Each would then need a 301 to the closest live page, or a 410.

## 6. "1,000+ projects" and "Founded 2022" (G7, PF-06)

The owner confirmed both on 15 Dec 2026, with "1,000+" being company-wide.
- Locally the homepage counter sits in the "Evidence" card, which says the count covers all Clickmasters practices and links to /about#check-us.

**Decision needed:** keep (current state) or remove. No change made.

## 7. Named authors (PF-05, S13)

The current state:
- All 208 article-like pages emit Article/BlogPosting schema with author (Organization: ClickMasters), image and datePublished.
- All 208 show a visible date.
- 158 show a team byline.
- None names a person.

The audit's "Done when" test asks for a named author with role, bio page and LinkedIn on every guide, blog post and case study.

**Decision needed:** which real people (name, role, consent, LinkedIn URL) may be shown as authors or reviewers. No author identity will be invented.

## 8. Smart contract page length (BCT-05)

All 8 target phrases now appear in the title, H1, H2s or first 100 words. The page is still **321 KB** against the 300 KB target, with about 7,300 words.

The ticket's own fix is to cut the page to 2,500–3,500 words. That removes more than half of reviewed copy from the site's main smart-contract page.

**Decision needed:** approve a cut, and say which sections may go. Candidates are FAQ answers that repeat body sections (testing, gas, takeover, after-deployment) and the long vulnerability list, which is already covered by the linked checklist. Roughly 1,000 words would bring the page under 300 KB.

## 9. External links that block automated checks (BCT-08)

97 of 110 links to the flagged domains return 200. Two more groups were checked separately:
- **Confirmed working:** the CoinDesk links (a Vercel bot checkpoint stops automated Chrome, but the pages load from another network), and the NY DFS and OECD links (load in Chrome).
- **Still unconfirmed:** these 6 return 403 to every automated client, including real Chrome.
  - Cook County: `/agency/recorder-deeds`
  - DFPI: `/california-financing-law/about-california-financing-law/`
  - DFPI: `/regulated-industries/digital-financial-assets/`
  - DFPI: `/regulated-industries/digital-financial-assets/digital-financial-assets-law-frequently-asked-questions/`
  - DFPI: `/regulated-industries/escrow-law/about-the-escrow-law/`
  - DFPI: `/financial-services/digital-financial-assets-law/`

**Action:** someone opens these 6 in a normal browser once, then dates the review in the workbook.

## 10. Authority and visibility (S10, S11)

These depend on time and off-site work, not code: 5 referring domains, and 5 ranking keywords in Ubersuggest. Track them in Search Console weekly. Fake backlinks and paid editorial placements are excluded.

## 11. Enterprise pricing: minimum engagement vs assessment range (19 Dec 2026)

Two published figures conflict:
- `/cost/enterprise-blockchain-cost` (data/costs.ts) lists a standalone use-case assessment at $15,000–$30,000.
- The pricing FAQ and other pages state a $40,000 minimum engagement.

The enterprise service page now quotes the cost guide's ranges, but starts at the focused pilot ($100,000–$200,000) and leaves out the assessment row until this is settled. **Decision needed:** is a standalone assessment exempt from the minimum, or should the guide's range change?

## 12. Enterprise service page: proof (19 Dec 2026)

The page has no named or anonymized enterprise case study, named architects or certifications, because none exist in the repository. It uses only approved facts (founded 2022, 1,000+ projects, most clients unnamed, one project lead, client owns code and keys). **To add when available:** an anonymized enterprise project with client permission, and a named technical reviewer.

## 13. Company identity details (19 Dec 2026, stabilization brief)

- **Resolved 19 Dec 2026:** the owner confirmed the legal name "ClickMasters" and the office address "4th Floor, Paris Shopping Mall, PWD, Islamabad, Pakistan". Both are set in `config/company.ts`. They are emitted in the Organization schema (`legalName`, `address`) and the address is shown in the footer on every page, on /contact and in `llms.txt`. The postal code (45710) and region are those of the PWD area, matching the parent's published address; correct them in `config/company.ts` if they differ.
- **Founding year:** no "2014" company claim remains in any rendered page. Two "2014" strings are not company claims: an industry sentence in `data/listicles.js` ("tooling has matured since 2014") and IRS Notice 2014-21 in `data/md-services.js`.
- **Binance / OpenSea / Chainlink:** on the homepage these appear only in the logo strip labelled "networks and protocols we build on", not as partners. Chainlink is one of the 9 owner-confirmed partners on /partners; Binance (shown as "BNB Chain") and OpenSea are not partners and are not described as partners. **Confirm** you are comfortable showing the OpenSea and BNB Chain logos in that strip (they are trademarks used to name platforms, sourced from Simple Icons).

## 14. Brand spelling: "ClickMasters" (19 Dec 2026)

Every rendered "Clickmasters" was changed to "ClickMasters" (1,061 replacements in 243 files, including page titles, schema names and `config/company.ts` names for the parent and sister practices). **Confirm** the parent company and the sister sites also use "ClickMasters", because the Organization schema now names them that way. One exception remains on purpose: the 410 "Page removed" page title in `middleware.ts` still says "Clickmasters", because the brief forbids touching the URL migration logic. It is a noindex page; change it whenever middleware edits are allowed.

## 15. Share images and unused originals (19 Dec 2026)

- 340 pages that used the generic site image now have their own 1200×630 title card in `public/og/` (12 MB, 35–48 KB each). They are generated from each page's H1 by `scripts/og-cards/generate.mjs`. Rerun it after adding pages (see the report). **Optional:** replace cards with real artwork for priority pages; a page's own image always wins over its card.
- `public/media` holds about 7.4 MB of original images that no page references (from the 18 Dec image work). **Decide** whether to delete them; they were left in place.
