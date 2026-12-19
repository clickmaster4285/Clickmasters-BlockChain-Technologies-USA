# SERP and AI Overview gap fixes: "blockchain development company"

**Site:** clickmastersblockchaintechnologies.com · **Market:** United States · **Date:** 19 December 2026

**Status: implemented in the repository and validated on a local production build only. Nothing has been deployed.**

## 1. What I checked, and what I could not

- **Live SERP, 19 Dec 2026:** one US search. It returned three kinds of page:
  - vendor service pages: SoluLab `/blockchain-development-company/`, Unicsoft, 10Pearls;
  - vendor homepages: Blaize, BlockchainX;
  - directories and lists: Clutch `/developers/blockchain`, GoodFirms, ScienceSoft's "top 10" list.

  This matches the 29 Nov observation (vendors, Clutch, GoodFirms and list pages). My search tool does not return rank positions, so the brief's positions are not re-verified.
- **AI Overview:** I could not see the AI Overview itself; no tool here renders it. The sources a general search returns for "what a blockchain development company does / how to choose" are Clutch's buyer guide and vendor guides (PixelPlex). They cover:
  - services;
  - industry experience;
  - security practice;
  - compliance;
  - pricing transparency;
  - post-launch support.

  I used these as the target topics. Nothing on the site claims that structured data earns AI Overview placement.
- **Competitor pages read in full or in part:** SoluLab, PixelPlex, Aetsoft (homepage), Blaize, Unicsoft, 10Pearls.
  - ScienceSoft `/blockchain`, Appinventiv and EffectiveSoft returned 404 at the URLs tried, so they are not covered.
  - No keyword volume or Search Console data was available; none is invented.

## 2. Pages inspected and the intent each one owns

| Intent | Page | Decision |
|---|---|---|
| "blockchain development company" (primary) | `/` (homepage) | Keep as the primary. Its title is already "Blockchain Development Company \| Clickmasters", the H1 leads with the phrase, and vendor homepages rank for this query. |
| "blockchain development services" | `/services/blockchain-development-services` | Unchanged. Its title and H1 target "services". It holds the long-form detail (stack, stages, engagement models). |
| Enterprise blockchain solutions | `/services/enterprise-blockchain-solutions` | Title changed so it no longer competes for "development company" (section 4). |
| Blockchain consulting | `/services/blockchain-consulting` | Unchanged: feasibility and vendor decisions. |
| Smart contract development | `/services/smart-contract-development` | Unchanged: Solidity and Rust engineering, testing, audit readiness. |
| Web3 development | `/services/web3-development-company` | Unchanged: full-stack dApps. |
| Industry pages | `/industries/*` | Unchanged; linked from the homepage industry cards. |
| City pages | `/services/blockchain-development-company-<city>` | Unchanged. They target the city-qualified query, a different intent. |
| "How to choose…" and "best…companies" | `/blogs/how-to-choose-a-blockchain-development-company`, `/listicles/best-blockchain-development-companies` | Informational. They now pass a contextual link to the primary page (section 7). |

**Not inspected:** `/service`, which the brief names. Every `/service/*` URL 301-redirects to `/services/*` (middleware), and `/services` is the hub listing all services.

## 3. Competitor gaps found, and what was done

| Gap (vs ranking pages) | Competitors that cover it | Action |
|---|---|---|
| Public vs permissioned decision | SoluLab (FAQ), PixelPlex, 10Pearls (service split). None gives a decision table. | Homepage: new section with an original diagram and a 6-row comparison table (public L1, L2 rollup, permissioned), plus an FAQ |
| Security and testing method | Only PixelPlex and 10Pearls give method detail | Homepage: new section with the 5 security layers, the original diagram, and links to the audit process, checklist and QA service |
| "When not to use blockchain" | SoluLab, PixelPlex | Homepage FAQ "When is blockchain the wrong choice?" |
| Engagement models | SoluLab (3), Blaize (2) | Homepage FAQ listing the 4 models already on the services page |
| Code and key ownership | SoluLab FAQ | Homepage FAQ "Who owns the code and smart contracts you build?" |
| Timeline guidance | SoluLab, PixelPlex | Homepage FAQ now gives the indicative stage durations already on the services page |
| Proof of experience | All use logo walls, badges and self-reported counts | Homepage: "Evidence You Can Check" block with owner-confirmed facts, named partners, clearly labelled case studies and published methods. No logos, ratings or clients added. |
| Enterprise identity and access (SSO) | Not covered by competitors in depth | Enterprise page: staff sign-in and SSO mapped to ledger identities |
| Enterprise scalability | PixelPlex (uptime claim only) | Enterprise page: new "Planning for Scale and Performance" subsection, with no invented throughput figures |
| Price ranges | SoluLab, PixelPlex | Not added to the homepage. The cost guide (`/cost/blockchain-development-cost`) already has them, and the homepage FAQ points to it, so there is no second copy of the numbers to drift. |

Already covered, so no change: service range (12 service cards), industries, technology stack, the 4-step process, smart contract standards, post-launch support, and the "how to choose" FAQ.

**Not adopted:** ISO and other certification badges, ratings, press logos and headcounts. None is supplied or verified (`config/company.ts`: certifications, awards and named clients are empty). Post-quantum and white-label claims were also not adopted.

## 4. Main landing page (homepage) changes

| Element | Change |
|---|---|
| Title / meta description / H1 | Kept. They already target the query, and title width is within limits (`check:titles` passes). |
| New H2 "How We Test and Secure Blockchain Code Before Launch" | 5 layers: design, secure coding, testing, independent review, operational security. The wording matches the services page. Audits are "recommended, not auto-included". |
| New H2 "Evidence You Can Check Before You Hire Us" | 5 cards:<br>• "Founded in 2022, 1,000+ projects delivered", from `config/company.ts` and stated as company-wide;<br>• the 9 confirmed partners;<br>• illustrative case studies, labelled as such;<br>• the published audit process;<br>• example engagements. |
| New H2 "Public Blockchain, Layer 2 or Permissioned Network?" | Original diagram plus a comparison table, linking to the public vs private guide, the enterprise page and the network-selection blog |
| FAQs (visible and FAQPage JSON-LD, one source) | 10 → 15:<br>• 5 added: public vs permissioned, wrong choice, testing, engagement models, code ownership;<br>• the cost and timeline answers rewritten to match the services page and the cost guide. |

**Owner approval:** "Founded in 2022" and "1,000+ projects" were confirmed by the owner on 15 Dec 2026, and the parent, founder and partners on 19 Dec and 8 Dec. They are recorded in `config/company.ts` and are used through its constants.

**Files:**
- New components: `components/landing/SecurityTesting.tsx`, `components/landing/Evidence.tsx`, `components/landing/NetworkChoice.tsx`.
- Changed: `app/page.tsx` (section order), `data/home-faqs.ts`.

## 5. Enterprise service page changes

**Source:** `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md`, built to `data/content-pages/enterprise-blockchain-solutions.json`.

- **Title:** "Enterprise Blockchain Development Company" → "Enterprise Blockchain Solutions & Development" (renders at 554 px).
- **Description:** now leads with the primary keyword and adds identity, scaling and operations (143 characters, 889 px). Set in `scripts/content-pages/pages.mjs`; the source md's SEO lines match.
- **Security section:** new bullet "Staff sign-in and single sign-on":
  - covers the company identity provider (Entra ID, Okta) over OIDC or SAML;
  - sets out the two ways to map users to ledger identities (per-user certificates or an application service identity) and their audit trade-off.
- **New H3 "Planning for Scale and Performance":** endorsement and consensus cost, state and key design, CouchDB vs LevelDB, off-chain read models, load testing with Hyperledger Caliper before service-level commitments, and member growth. It quotes no throughput numbers.

Nothing existing was removed: the rebuilt JSON adds 15 text strings and removes none.

## 6. Images

- **Reused, not created:** two original diagrams that already exist and were checked visually: `blockchain-network-comparison` and `smart-contract-security-layers`.
- **How they render:** through the shared `Figure` component (AVIF 1280/1920, WebP fallback, width/height 1600×900, lazy loading). They use the same alt text as on the services page.
- **Before this change:** the homepage had no explanatory diagrams, only logos and illustrative concept screens, which are labelled "Illustrative".
- **Not created:** fake screenshots or new diagrams.
- **Other original diagrams that could be placed later** if a page needs them:
  - `public/images/enterprise-blockchain-solutions/`:
    - `enterprise-blockchain-architecture-layers`
    - `blockchain-erp-integration-pattern`
    - `enterprise-blockchain-delivery-process`
  - `public/images/blockchain-development-services/`:
    - `blockchain-development-process`
    - `blockchain-application-architecture`
- **Weight:** the three sections add about 19 KB of HTML to the homepage (about 37 KB raw with the RSC payload; 458 KB raw, 63 KB gzipped in total).

## 7. Internal linking

| From | To | Anchor |
|---|---|---|
| `/blogs/what-is-blockchain-development` | `/` | "the evidence and testing layers we show buyers" |
| `/blogs/how-to-choose-a-blockchain-development-company` | `/` | "Clickmasters home" (Related Guides and Services) |
| Homepage | `/comparison/public-vs-private-blockchain`, `/services/enterprise-blockchain-solutions`, `/blogs/how-to-choose-the-right-blockchain`, `/process/smart-contract-audit-process`, `/tools/smart-contract-security-checklist`, `/services/blockchain-qa-testing-strategy`, `/about#check-us`, `/partners`, `/case-studies`, `/example-engagements` | Descriptive, not exact-match |

- **Starting point:** before this pass, no blog or educational page linked to the homepage in body text.
- **Comparison and listicle pages** (`data/comparisons.js`, `data/listicles.js`) render plain text with no inline links. They keep the automatic Related links module (`lib/related-links.ts`). No change there.

## 8. Structured data and entity

- **No schema type was added or removed.** The homepage FAQPage now carries 15 questions, generated from the same array as the visible FAQ.
- **Organization:** unchanged (2022 founding, parent Clickmasters, no address, empty sameAs).
- **Not invented:** address, certifications, reviews, social profiles.
- **Note:** the new figures render inside landing components, not content-page blocks, so they add no ImageObject. That is deliberate.

## 9. Directory and trust tasks (owner)

Status and the step-by-step listing process are in `reports/owner-and-marketing-pack-blockchain.md` (19 Dec), so they are not repeated here. In short:
- **Clutch:** only the parent's digital-marketing profiles exist. A separate blockchain profile may be refused because "a parent company already has a profile". The options are adding blockchain services to the parent profile or applying with a distinct entity.
- **GoodFirms, Cryptwerk, DesignRush, Crunchbase:** no blockchain-practice profile found. GoodFirms pages were blocked to my fetcher.

**Why directories rank for this query:** it is a vendor-comparison query, and Google surfaces pages that list many vendors with reviews (Clutch, GoodFirms), as well as editorial "top 10" lists. Inclusion is earned, not bought:
- a complete, accurate profile;
- genuine client reviews collected through the directory's own verification;
- documented work.

No reviews, ratings or backlinks have been created.

## 10. Case studies

All 20 case studies are illustrative and labelled so (`config/company.ts` `verifiedCaseStudies` is empty).
- **Structure check:** all 20 have the problem, architecture, process and "what to measure" sections; 16 name a technology stack; none has a deliverables section.
- **Left unchanged:** adding deliverables or results to fictional scenarios would invent project detail.

**Owner action:** supply at least one permission-cleared real project (problem, architecture, stack, deliverables, measured result, client approval). It can then be published as a verified case study and linked from the evidence block.

## 11. Validation (local build only)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| ESLint on changed files | 0 errors. One existing warning on `app/page.tsx` (`react-refresh/only-export-components` on `generateMetadata`). |
| `npm run build` | Exit 0 |
| `npm run test:seo` | 1,211 / 1,211 |
| HTTP SEO validator (`scripts/seo-validate.cjs --base http://localhost:3110`) | 2,734 / 2,734 |
| `npm run check:titles` | 553 pages: 0 duplicates, 0 over 60 characters, 0 over 561 px |
| JSON-LD across 553 pages | 2,346 blocks, 0 parse errors, 0 FAQ schema/visible mismatches, no duplicate FAQPage |
| Canonicals / robots / sitemap | 553/553 self-canonical, 0 noindex, sitemap 553 = crawl 553 |
| Rendered homepage | New H2s present; FAQPage has 15 questions; both diagrams have alt, width and height, and AVIF sources |
| Layout | Desktop 1440 px and mobile 390 px screenshots of the 3 new sections; no horizontal overflow |
| Enterprise page | New title and description render; both new subsections present |
| Forms, CTAs, navigation, analytics | Not modified. Homepage form and CTA components unchanged. |

**After the build:** I changed one sentence in `Evidence.tsx` (removed "technology stack", because 4 case studies don't list one). Type check and lint pass; it is not in the built output yet.

**Content-page rebuild:** `build.mjs` regenerates every content page, so the output was compared file by file. Only the 3 intended pages changed, plus 2 pages whose heading anchor IDs updated to match headings shortened in the previous pass (smart contract development, Columbia SC). Nothing links to the old anchors.

## 12. Exact files changed

- `app/page.tsx`
- `components/landing/SecurityTesting.tsx` (new)
- `components/landing/Evidence.tsx` (new)
- `components/landing/NetworkChoice.tsx` (new)
- `data/home-faqs.ts`
- `content/enterprise-blockchain-solutions-seo/05-new-enterprise-blockchain-content.md`
- `scripts/content-pages/pages.mjs` (enterprise meta only)
- `content/blog-what-is-blockchain-development-seo/11-page-content.md`
- `content/blog-how-to-choose-a-blockchain-development-company-seo/11-page-content.md`
- Built output:
  - `data/content-pages/enterprise-blockchain-solutions.json`
  - `data/content-pages/blog-what-is-blockchain-development.json`
  - `data/content-pages/blog-how-to-choose-a-blockchain-development-company.json`
  - `data/content-pages/smart-contract-development.json` (anchor ID only)
  - `data/content-pages/blockchain-development-company-columbia-sc.json` (anchor ID only)

## 13. Remaining owner-dependent work

1. **Deploy** and then request indexing of `/` and `/services/enterprise-blockchain-solutions` in Search Console. Build on a separate directory or host to avoid the build-while-serving 502s.
2. **Real case study:** at least one permission-cleared project (section 10).
3. **Directory profiles and genuine client reviews:** Clutch through the parent profile, GoodFirms, Crunchbase, DesignRush, Cryptwerk (section 9).
4. **Keyword data:** connect Search Console or a keyword tool so the next pass can measure impressions for "blockchain development company" on `/` against the services page.
5. **Recheck the SERP and AI Overview** 4–6 weeks after deployment, in a browser that shows the AI Overview, and record which sources it cites.
