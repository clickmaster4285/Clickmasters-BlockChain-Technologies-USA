# Final remediation report: content and on-page SEO
**Site:** clickmastersblockchaintechnologies.com · **Repository:** `D:\blockchain tech` (branch `updated-pages`) · **Date:** 19 December 2026

The previous report (technical pass: HTML weight, ERP cache tags, duplicate comparison merges) is archived unchanged at [reports/archive/final-remediation-audit-blockchain-2026-12-19-technical-pass.md](archive/final-remediation-audit-blockchain-2026-12-19-technical-pass.md).

## How to read this report

- **Code-level validation only.** Every "after" number comes from a local production build (`npm run build`, build #15) served with `next start` on port 3110. Nothing was deployed. No production crawl has been run against these changes, and none is claimed to pass.
- **No crawler export was available**, in the repository or elsewhere on the machine. So I did not use the brief's URL counts as a list of URLs. Instead I re-implemented each check (readability, H1/H2 length and duplication, alt text, image size attributes, image bytes, outlinks, description and title pixel widths) and ran it against the local build and the live site (read-only GET requests). Where my reproduced count differs from the brief's count, both are shown.
- **The live site is an older deployment.** Its HTML still has the long H1s, 5 titles over 561 px, 25 descriptions over 985 px and full-size images, all of which are already fixed in source. Most of the crawl findings describe production, not the current code (see H).
- Thresholds used: Flesch Reading Ease (FRE) < 30 = "very difficult", 30–49 = "difficult" (scored on prose only: paragraphs, list items, table cells and captions inside `<main>`, excluding code blocks); low content < 200 words; title limit 561 px (Arial 20 px); description limit 985 px (Arial 14 px), both measured in Chrome canvas.

## A. Executive summary

| Finding (brief) | Brief count | Reproduced before (local) | After (local build #15) | Status |
|---|---|---|---|---|
| Low content | 1 | 3 paginated listings (/locations/page/3, /faqs/page/2, /tools/page/2) | Same 3 | Intentional: pagination pages with card grids. Not padded. |
| Readability, very difficult | 10 URLs | 123 pages < 30 (bottom 10 targeted as "very difficult") | 67 pages < 30; targeted 10: mean FRE 8.8 → 36.3 | Rewritten (see B) |
| Readability, difficult | 46 URLs | 288 pages 30–49 (next 46 lowest targeted) | Targeted 46: mean FRE 18.7 → 38.2 (all 56: 17.0 → 37.8) | Rewritten (see B) |
| H1 duplicate | 4 | 0 locally | 0 | Fixed in an earlier pass; live still differs (82 live pages have an H1 > 70) |
| H1 > 70 | 16 URLs | 0 locally | 0 | Fixed in source earlier; needs deployment |
| H2 duplicate | 135 URLs | 140 pages with an H2 repeated within the page | 0 pages | Fixed in shared components |
| H2 multiple | 217 URLs | 9,084 H2s | 6,846 H2s | Not a defect. Reduced only where H2 was the wrong level (FAQ items, cards, steps, promo boxes) |
| H2 > 70 | 13 | 205 H2s on 122 pages | 35 H2s on 30 pages | Shortened where clarity allowed; the 35 left are deliberate (C3) |
| Alt > 100 | 41 | 0 | 0 | Fixed in an earlier pass (`lib/alt-text.ts`); live server HTML also clean |
| Missing alt | 15 | 0 | 0 | Clean locally and live (rendered DOM, 552 live pages) |
| Missing size attributes | 27 | 0 | 0 | Clean locally and live |
| Images > 100 kB | 77 URLs | 0 transferred locally | 0 | Live: 40 pages still load full-size WebP (older deployment). Needs deployment |
| High external outlinks | 38 URLs | Top page 80 links (39 unique) | Unchanged | Reviewed; links kept (E3) |
| Meta description > 155 chars | 39 | 0 | 0 | Already fixed in source |
| Meta description > 985 px | 9 URLs | 24 pages | 0 pages | Rewritten (F) |
| Title < 30 | 1 | 0 | 0 | Already fixed |
| Title > 561 px | 1 URL | 0 locally (5 live) | 0 | Fixed in source; needs deployment |
| Title same as H1 | 1 | 0 | 0 | Already fixed |
| External 4xx | 12 | 1,916 unique external URLs checked | 0 returned 404 or 410 | 176 × 403 bot protection, 16 × 429 rate limit; links kept (E) |

Validation summary (detail in G): `tsc` clean; `npm run build` exit 0; `npm run test:seo` 1,211/1,211; HTTP SEO validation 2,734/2,734 on the local build (after correcting one stale check); `npm run check:titles` 0 issues on 553 pages; 2,346 JSON-LD blocks all parse; 0 FAQ schema/visible-text mismatches; 553/553 canonicals self-referencing; sitemap and crawl match 553 = 553.

## B. Content remediation

### B1. Method

1. I scored every one of the 553 indexable pages and took the 56 lowest-scoring pages as targets: the bottom 10 as "very difficult" and the next 46 as "difficult", matching the brief's counts. The list was fixed before editing (`read-targets.json`) and was not changed afterwards to improve the results.
2. Each target was traced to its source file. Editors worked to one shared brief:
   - shorter sentences;
   - explain a term (TVL, L2, slashing, MSP, chaincode, sequencer, coretime and so on) the first time it appears;
   - active voice;
   - break list items that stack several clauses.
3. Technical accuracy, every figure, every source link and every claim were kept unless a claim was wrong or unsupported; those cases are listed for the owner in H4 rather than silently changed.
4. No statistics, clients, outcomes or certifications were added. No keywords were inserted.

What changed in numbers: average syllables per word fell from 2.11 to 1.86, while average words per sentence stayed at about 11. The gain comes from plainer wording and definitions, not from chopping sentences to game the formula.

### B2. Why some pages still score below 30

FRE penalises long words. Pages about consensus, tokenization, interoperability and regulation use unavoidable multi-syllable terms ("blockchain", "tokenization", "decentralized", "validator"). Where a page stays below 30 after the rewrite, the remaining difficulty is the subject's vocabulary, not sentence structure. I did not replace precise terms with vague ones to move the score.

- `/services` (16.8) is a hub of service cards (names plus one-line summaries). I left it unchanged on purpose: rewriting card labels would not help readers.
- `/services/hyperledger-fabric-network-setup` (18.5) and `/faqs/blockchain-deployment-automation` (21.6) improved less than the others. Their text is mostly product and component names (Fabric CA, Raft orderer, chaincode lifecycle, Helm, Terraform), which cannot be simplified without losing meaning.

### B3. Per-URL results (56 pages)

"Words" is visible `<main>` text before and after. "Expanded" means the page grew by more than 15%, almost always through added definitions or a short explanation of a step. Several thin comparison pages grew 25–54%. The additions are definitions and explanation of points the page already made; editors were told not to introduce new facts or figures.

| URL | Original category | FRE before → after | Main problem | Source file | Words | Action |
|---|---|---|---|---|---|---|
| /comparison/blockchain-development-manufacturing | Very difficult | 1.7 → 23.3 | very dense terminology | data/comparisons.js | 217 → 257 | Expanded + rewritten |
| /technologies/avalanche-blockchain-development | Very difficult | 7.5 → 41.1 | very dense terminology | data/technologies.ts | 492 → 522 | Rewritten |
| /technologies/hyperledger-development | Very difficult | 7.6 → 43.9 | very dense terminology | data/technology.js | 533 → 595 | Rewritten |
| /tools/blockchain-development-by-industry | Very difficult | 8.3 → 38 | very dense terminology | data/tools.js | 589 → 878 | Expanded + rewritten |
| /services/hyperledger-fabric-network-setup | Very difficult | 8.6 → 18.5 | very dense terminology | data/services.ts | 389 → 427 | Rewritten |
| /comparison/hire-tokenomics-designer | Very difficult | 10 → 40.9 | very dense terminology | data/comparisons.js | 341 → 462 | Expanded + rewritten |
| /listicles/blockchain-news-government-2025 | Very difficult | 10.2 → 38.6 | very dense terminology | data/listicles.js | 540 → 662 | Expanded + rewritten |
| /comparison/blockchain-government-solutions | Very difficult | 11.1 → 31.9 | very dense terminology | data/comparisons.js | 378 → 444 | Expanded + rewritten |
| /technologies/polkadot-development | Very difficult | 11.2 → 48.9 | very dense terminology | data/technologies.ts | 429 → 505 | Expanded + rewritten |
| /glossary/layer2-scaling-glossary | Very difficult | 11.7 → 38 | dense terminology, long sentences | data/glossary.js | 723 → 864 | Expanded + rewritten |
| /technologies/ethereum-blockchain-development | Difficult | 13.5 → 46.8 | very dense terminology | data/technologies.ts | 471 → 535 | Rewritten |
| /faqs/blockchain-deployment-automation | Difficult | 13.8 → 21.6 | very dense terminology | data/faqs.js | 254 → 270 | Rewritten |
| /glossary/security-incident-response-glossary | Difficult | 14 → 33.1 | dense terminology, long sentences | data/glossary.js | 776 → 886 | Rewritten |
| /comparison/best-blockchain-certifications | Difficult | 14.2 → 40.9 | very dense terminology | data/comparisons.js | 402 → 534 | Expanded + rewritten |
| /technologies/arbitrum-development | Difficult | 14.4 → 47.9 | very dense terminology | data/technology.js | 470 → 542 | Expanded + rewritten |
| /services/cross-chain-yield-aggregation | Difficult | 14.7 → 33.5 | very dense terminology | data/services.ts | 311 → 332 | Rewritten |
| /comparison/defi-vs-traditional-finance | Difficult | 14.9 → 31.8 | dense terminology | data/comparisons.js | 742 → 808 | Rewritten |
| /process/enterprise-blockchain-governance | Difficult | 14.9 → 42 | dense terminology | data/process.js | 687 → 795 | Expanded + rewritten |
| /glossary/enterprise-regulatory-glossary | Difficult | 15.3 → 29.1 | dense terminology | data/glossary.js | 1144 → 1302 | Rewritten |
| /services/defi-yield-strategy-optimization | Difficult | 15.6 → 27.7 | dense terminology | data/services.ts | 340 → 374 | Rewritten |
| /news/cross-chain-2025 | Difficult | 15.6 → 42.3 | dense terminology | data/news.js | 480 → 609 | Expanded + rewritten |
| /comparison/defi-vs-traditional-finance-institutional | Difficult | 16.5 → 31.7 | dense terminology | data/comparisons.js | 2494 → 2665 | Rewritten |
| /services | Difficult | 16.8 → 16.8 | dense terminology, card listing | data/services.ts | 2129 → 2129 | Preserved |
| /comparison/blockchain-media-entertainment | Difficult | 17.2 → 32.2 | dense terminology | data/comparisons.js | 319 → 401 | Expanded + rewritten |
| /faqs/enterprise-blockchain-faq | Difficult | 17.4 → 32.4 | dense terminology | data/faqs.js | 419 → 482 | Expanded + rewritten |
| /services/defi-protocol-upgradeability | Difficult | 17.6 → 31.2 | dense terminology | data/services.ts | 387 → 431 | Rewritten |
| /services/enterprise-blockchain-governance | Difficult | 18 → 33.3 | dense terminology | data/services.ts | 394 → 433 | Rewritten |
| /howto/how-to-set-up-hyperledger-fabric | Difficult | 18.1 → 40.5 | dense terminology | data/howtos.js | 244 → 308 | Expanded + rewritten |
| /listicles/us-blockchain-regulations-complete | Difficult | 18.5 → 44.3 | dense terminology | data/listicles.js | 675 → 911 | Expanded + rewritten |
| /templates/smart-contract-specification-template | Difficult | 18.6 → 25.9 | dense terminology | data/templates.js | 397 → 443 | Rewritten |
| /listicles/best-blockchain-use-cases-enterprise | Difficult | 18.8 → 35.9 | dense terminology | data/listicles.js | 507 → 603 | Expanded + rewritten |
| /comparison/blockchain-customer-identity-management | Difficult | 18.9 → 31.7 | dense terminology | data/comparisons.js | 235 → 274 | Expanded + rewritten |
| /technologies/base-blockchain-development | Difficult | 19.1 → 55.4 | dense terminology | data/technologies.ts | 375 → 437 | Expanded + rewritten |
| /technologies/cosmos-blockchain-development | Difficult | 19.2 → 51.2 | dense terminology | data/technology.js | 592 → 641 | Rewritten |
| /technologies/polygon-blockchain-development | Difficult | 19.3 → 52.1 | dense terminology | data/technology.js | 550 → 612 | Rewritten |
| /listicles/best-defi-protocols-study | Difficult | 19.4 → 56.1 | long sentences | data/listicles.js | 826 → 1032 | Expanded + rewritten |
| /services/defi-mev-protection | Difficult | 19.8 → 27.7 | dense terminology | data/services.ts | 415 → 436 | Rewritten |
| /services/private-credit-tokenization | Difficult | 20.1 → 35.4 | dense terminology | data/services.ts | 325 → 353 | Rewritten |
| /faqs/blockchain-glossary-defi-protocol-architecture | Difficult | 20.6 → 41.5 | long sentences | data/faqs.js | 337 → 434 | Expanded + rewritten |
| /howto/how-to-set-up-blockchain-monitoring | Difficult | 20.8 → 49 | dense terminology | data/howtos.js | 274 → 373 | Expanded + rewritten |
| /resources/enterprise-blockchain-vendor-evaluation | Difficult | 20.9 → 48.8 | dense terminology | data/resources.js | 416 → 539 | Expanded + rewritten |
| /comparison/hedera-vs-solana-vs-avalanche | Difficult | 21.1 → 39.1 | undefined terms | data/comparisons.js | 619 → 708 | Rewritten |
| /comparison/blockchain-telecom-5g-networks | Difficult | 21.1 → 36.5 | dense terminology | data/comparisons.js | 245 → 288 | Expanded + rewritten |
| /glossary/cryptography-fundamentals-glossary | Difficult | 21.1 → 42.9 | long sentences | data/glossary.js | 818 → 912 | Rewritten |
| /listicles/best-blockchain-use-cases-supply-chain | Difficult | 21.1 → 48.8 | dense terminology | data/listicles.js | 669 → 831 | Expanded + rewritten |
| /templates/defi-protocol-one-pager | Difficult | 21.1 → 25.8 | dense terminology | data/templates.js | 359 → 394 | Rewritten |
| /services/commodity-tokenization | Difficult | 21.4 → 28 | dense terminology | data/services.ts | 438 → 465 | Rewritten |
| /services/nft-royalty-enforcement-architecture | Difficult | 21.5 → 28.9 | dense terminology | data/services.ts | 388 → 406 | Rewritten |
| /technologies/what-is-blockchain | Difficult | 21.6 → 42.9 | dense terminology | data/technologies.ts | 632 → 672 | Rewritten |
| /templates/smart-contract-templates | Difficult | 21.8 → 40.6 | dense terminology | data/templates.js | 338 → 426 | Expanded + rewritten |
| /news/crypto-mergers-acquisitions-2025 | Difficult | 21.9 → 43 | dense terminology | data/news.js | 481 → 568 | Expanded + rewritten |
| /resources/blockchain-developer-communities | Difficult | 22 → 34.9 | dense terminology | data/resources.js | 274 → 358 | Expanded + rewritten |
| /glossary/solidity-language-glossary | Difficult | 22.1 → 43.8 | long sentences | data/glossary.js | 853 → 953 | Rewritten |
| /services/gamefi-smart-contract-suite | Difficult | 22.2 → 36.3 | dense terminology | data/services.ts | 321 → 373 | Expanded + rewritten |
| /faqs/defi-development-faq | Difficult | 22.4 → 43.5 | undefined terms | data/faqs.js | 591 → 746 | Expanded + rewritten |
| /news/eigenlayer-restaking-analysis | Difficult | 22.7 → 50.8 | undefined terms | data/news.js | 446 → 549 | Expanded + rewritten |
### B4. Shared text fixed once, at the root

- **`data/technologies.ts`:**
  - `makeWhyWeUseIt` repeated one sentence 4 times on every technology page; it now uses 4 distinct `notes` sentences.
  - The fallback texts, considerations, process steps and security items that all 12 technology pages share were rewritten in plain language.
- **`data/technology.js`:** 32 prose rewrites across the what-is-blockchain, Ethereum, Hyperledger, Polygon, Arbitrum, Base, Avalanche, Cosmos and Polkadot entries.
- **`data/resources.js`** (hiring guide): repeated "Required:" / "Strong plus:" pseudo-headings became two subheadings, "Required skills" and "Nice to have". These render as `<h3>` through a new `subheading` block type in `app/resources/[slug]/page.tsx`.

## C. Heading remediation

### C1. Principle

There is one H1 per page, and H2s mark real sections. Multiple H2s are normal and were not reduced for their own sake. What changed is H2s that were the **wrong level**:

- FAQ question items, card titles, step titles and list item titles were H2 siblings of the section that contains them. They became H3.
- Promo boxes, sidebar call-outs, form labels, hero feature tiles and calculator error messages were not section headings at all. They became `<p>` with the same styling, so the page looks the same.
- Compact top-of-page CTAs repeated the closing CTA's H2 word for word, which caused most within-page duplicates. The compact CTA now renders its own short title as `<p>`; the closing CTA keeps the H2.
- Related-links block: one visible H2 "Related pages", with its 5 groups as H3 (cluster, related services, related guides, specialised solutions, also on this topic).

### C2. Shared components changed

| Area | Files | Change |
|---|---|---|
| How-to | `components/howto/HowToCTA.tsx`, `HowToSidebar.tsx`, `HowToFAQ.tsx`, `HowToContent.tsx` | Compact CTA → `<p>` with its own title; sidebar promo → `<p>`; FAQ items and step titles → H3 |
| News, listicles, tools, templates, glossary | `NewsCTA`, `ListicleCTA`, `ToolCTA`, `TemplateCTA`, `GlossaryCTA` | Same compact-CTA pattern |
| Sidebars | `GlossarySidebar`, `NewsSidebar`, `ListicleSidebar`, `ToolSidebar`, `TemplateSidebar` | Promo and "Quick details" headings → `<p>` |
| FAQ items | `NewsFAQ`, `ListicleFAQ`, `GlossaryFAQ`, `ToolFAQ`, `TemplateFAQ`, `CalculatorFaq`, `ComparisonFAQ`, `ComparisonArticle`, `app/faqs/[slug]/page.tsx`, `app/resources/[slug]/page.tsx` | Question items → H3 |
| Comparison | `ComparisonCTA`, `ComparisonSidebar` | Compact CTA and promo → `<p>` |
| Calculators | `app/calculators/[slug]/page.tsx`, `CalculatorHero`, `CalculatorRelated`, `CalculatorContent`, `CalculatorEngineRenderer.tsx`, 7 engine components | FAQ title shortened to "<name> FAQs"; feature tiles → `<p>`; related cards and level-3 headings → H3; panel title uses the short calculator name; "Enter valid values" error states → `<p>` |
| Technologies | `app/technologies/[slug]/page.tsx` | "Technology profile" → `<p>`; benefit, process and security item titles → H3 |
| Tools, templates | `ToolHero`, `ToolContent`, `TemplateHero`, `TemplatePreview`, `TemplateContent` | Tiles → `<p>`; preview repeated the template title as H2 → `<p>`; sub-items → H3 |
| Glossary | `GlossaryContent` | Subheadings, list and step titles → H3 (each glossary term stays H2, because it is a section) |
| Process | `app/process/[slug]/page.tsx`, `ProcessArticleContent`, `ProcessDetailPage` | Sidebar repeat of the H1 → `<p>`; level 3/4 content headings now render H3/H4 |
| Cost | `components/cost/sections/CaseStudy`, `CheckList`, `Comparison`, `FeatureGrid`, `PricingTable`, `CTABand` | Item labels → H3; "Key Insights" → `<p>` |
| Services | `components/content-page/ServiceEnquiryForm.tsx`, `components/service/CaseStudyCarousel.tsx` | Hero form label → `<p>`; carousel slide titles → H3 (source of the long H2s on `/services`) |
| Shared | `components/RelatedLinks.tsx` | One H2 plus H3 groups, `aria-labelledby` |
| Resources, case studies, industries | `ResourceCategories`, `ResourceCollections`, `CaseStudyResults`, `IndustryDetailPage` | Card and stat titles → H3 or `<p>` |

### C3. Results (local build)

| Measure | Before | After |
|---|---|---|
| Pages with more than one H1 | 0 | 0 |
| H1 > 70 characters | 0 | 0 |
| Duplicate H1 across pages | 0 | 0 |
| H2 total | 9,084 | 6,846 |
| H2 > 70 characters | 205 on 122 pages | 35 on 30 pages |
| Pages with an H2 repeated within the page | 140 | 0 |
| H2 texts shared across pages | 324 | 254 |

**Long H2s shortened in data** (all now ≤ 70 characters):
- 22 in `data/costs.ts`;
- 9 question headings and 4 resource-list headings in `data/listicles.js`; any detail dropped from a heading moved into the first line of its body;
- 1 in `data/process.js`;
- 1 in `data/resources.js`;
- 2 in the smart-contract-development content page (JSON and md source);
- 1 in the Columbia, SC content page (JSON and md source).

**The 35 long H2s left in place** are 71–88 characters. Each is a descriptive section heading where shortening would make it vague: blog and service content-page sections, comparison FAQ questions, and keyword-supplement H2s on `/`, `/resources`, `/listicles/best-blockchain-for-finance`, `/howto/how-to-launch-nft-collection` and `/listicles/best-blockchain-development-companies`. They are search-intent headings derived from Search Console queries and were kept on purpose. Length over 70 is a crawler convention, not a Google limit.

**H2 texts shared across pages** are mostly shared-module headings: "Related pages" (351 pages), "Frequently asked questions" (142), "Related services and guides" (132), "At a glance" (120). Using the same label for the same module on every page is correct and was not changed.

## D. Image remediation

No image code changed in this pass. The fixes were made and verified in earlier passes:
- `lib/alt-text.ts` `splitAlt` keeps alt text ≤ 100 characters and moves any longer description into a visually hidden `<figcaption>`.
- Content figures render `<picture>` with AVIF and responsive WebP sources plus explicit `width`/`height`.

Re-verified in this pass with a headless Chrome render (rendered DOM, not only server HTML):

| Check | Local build (553 pages) | Live site (552 pages) |
|---|---|---|
| Alt > 100 characters | 0 | 0 |
| Missing `alt` attribute | 0 | 0 |
| Missing width/height | 0 | 0 |
| Pages transferring an image > 100 kB | 0 | 40 |

**Why live still has large images.** Production runs an older deployment. For example, `/case-studies/case-study-defi-lending-protocol` live loads `case-study-defi-lending-protocol.webp` (178 kB) through a plain `<img>`. The local build serves a `<picture>` with `-1280.avif`/`-1920.avif` and `-1280.webp` for the same image. The same applies to blog hero images (18 pages load 120–127 kB `-1920.webp` heroes live). This clears on deployment; no source change is needed.

The brief's counts (41 alt > 100, 15 missing alt, 27 missing size) could not be reproduced on either the local build or the live site. They most likely come from an earlier production crawl, before the alt-text and `<picture>` fixes were deployed.

**One optional item.** Clients that send `Accept: */*` (some crawlers) receive JPEG fallbacks for 4 decorative full-width backgrounds at w=1920, sized 103–117 kB: services-bg, testimonials-bg, hero, portfolio-bg. Browsers get AVIF/WebP under 100 kB. I left them unchanged: they are decorative, and lowering JPEG quality is a design decision.

## E. Link remediation

### E1. External link check

All 1,916 unique external URLs on the local build were requested with GET, a current Chrome user agent and browser Accept headers, following redirects (`ext-after.json`).

| Result | Count | Meaning |
|---|---|---|
| 2xx/3xx | 1,707 | Working |
| 403 | 176 | Bot protection, not broken. Cloudflare on 168; the rest are Akamai, Sucuri and similar. Mostly theblock.co (51), fatf-gafi.org (7), medium.com (6), dfpi.ca.gov (5), defillama.com (5), codes.findlaw.com (5), coinbase.com (8), w3.org (4), businesswire.com (4). All are major publishers, regulators or standards bodies that open normally in a browser. |
| 429 | 16 | Rate limiting by Vercel-hosted sites (solana.com, coindesk.com, dlapiper.com). Not broken. |
| 404 / 410 | **0** | No genuinely missing pages found |
| 406 | 1 | euronews.com refuses non-browser Accept negotiation. Not broken. |
| 502 / 503 | 3 | worldbank `funds_chain.html`, pria.us, collect.fifa.com blog. Server errors at the time of the check; recheck before acting. |
| No response | 13 | Connection timeouts from this network to US state legislature sites (app.leg.wa.gov ×5, ilga.gov, statutes.capitol.texas.gov, scstatehouse.gov), a TLS chain the remote server sends incompletely (stabletoken.wyo.gov), and resets (ncdoj.gov, pjm.com, maersk.com, eblockchainconvention.com, gaslimit.pics). |

The brief's "12 external 4xx" are consistent with the 403/429 bot-protection responses above. Because no crawl export listing the 12 URLs was available, I cannot say which 12 they were. **No external link was removed or replaced.** Removing citations because a site blocks crawlers would weaken the pages, and the brief forbids inventing replacement URLs.

### E2. Links for a manual browser check (owner)

These are the only destinations where the failure may be real rather than bot blocking:
- `https://gaslimit.pics/`
- `https://eblockchainconvention.com/european-blockchain-convention-13/` (may be a past-edition page)
- `https://ebizprd.worldbank.org/wfa/funds_chain.html`
- `https://www.pria.us/`
- `https://collect.fifa.com/blog/how-fifa-collect-redefined-world-cup-access-via-right-to-buy/`

They appear in:
- `data/industries.js`
- `data/content-pages/resource-top-blockchain-conferences.json`
- `blockchain-development-real-estate.json`
- `blockchain-development-sports.json`
- `blockchain-nonprofit-grant-management.json`
- `blog-blockchain-vs-traditional-software-development.json`

If one is confirmed dead in a browser, replace it with the publisher's own current URL or remove the citation along with the sentence that depends on it.

### E3. High external outlink pages

| Page | External links (unique) | Assessment |
|---|---|---|
| /resources/top-blockchain-conferences | 80 (39) | A conference directory; each event links its name and its website. Kept. |
| /comparison/hardhat-vs-foundry | 57 (35) | Documentation and release-note citations for both toolchains. Kept. |
| /services/hardware-wallet-integration | 46 (44) | SDK, package and vendor documentation references (Ledger, Trezor, WebHID). Kept. |
| /industries/blockchain-development-gaming | 44 (44) | Source citations for incidents, market figures and regulation. Kept. |

These are reference and citation links that support the content, and Google sets no outlink limit. Cutting them would remove sourcing that the earlier passes added on purpose. No change.

## F. Metadata remediation

`config/metadata.ts` `createMetadata` resolves descriptions as `DESCRIPTION_OVERRIDES[path] ?? DESCRIPTION_OVERRIDES_2026[path] ?? normalizeDescription(description)`. So all fixes went into `config/description-overrides.ts`: 17 existing entries updated and 7 added. No route code changed.

| URL | Width before → after (px) | Length before → after (chars) |
|---|---|---|
| /services/healthcare-data-exchange-blockchain | 997 → 932 | 154 → 145 |
| /services/gamefi-development-company | 1000 → 907 | 152 → 138 |
| /services/cosmos-sdk-appchain-development | 1042 → 883 | 155 → 128 |
| /services/blockchain-development-company-fremont | 987 → 913 | 155 → 143 |
| /services/smart-contract-upgrade-patterns | 1001 → 868 | 151 → 130 |
| /services/why-choose-clickmasters | 988 → 914 | 154 → 141 |
| /cost/gamefi-development-cost | 993 → 924 | 154 → 142 |
| /industries/blockchain-development-supply-chain | 1001 → 897 | 152 → 137 |
| /industries/blockchain-development-insurance | 1004 → 920 | 155 → 143 |
| /industries/blockchain-development-gaming | 1028 → 949 | 154 → 141 |
| /locations/blockchain-development-phoenix | 987 → 913 | 154 → 143 |
| /comparison/zksync-vs-polygon-zkevm-vs-scroll | 991 → 957 | 149 → 139 |
| /howto/how-to-launch-defi-protocol | 991 → 875 | 153 → 137 |
| /howto/how-to-create-dao | 986 → 904 | 154 → 141 |
| /listicles/best-blockchain-development-companies | 996 → 905 | 155 → 141 |
| /news/blackrock-buidl-fund-analysis | 992 → 938 | 153 → 144 |
| /news/us-stablecoin-legislation | 1001 → 901 | 153 → 141 |
| /partners/partners-aws-blockchain | 1021 → 922 | 151 → 135 |
| /templates | 990 → 892 | 152 → 137 |
| /templates/smart-contract-templates | 995 → 854 | 153 → 133 |
| /blogs/ethereum-account-abstraction-erc-4337 | 990 → 924 | 152 → 140 |
| /blogs/patient-consent-management-blockchain | 992 → 918 | 153 → 139 |
| /technologies/base-blockchain-development | 1017 → 909 | 154 → 139 |
| /technologies/immutable-x-development | 994 → 942 | 149 → 142 |

All 24 now measure 854–957 px (128–145 characters). Each rewrite keeps the page's primary topic and value, with no keyword stuffing. Two content corrections were made along the way:
- The Immutable X description now reflects the February 2026 shutdown.
- The GameFi description says "ready for audit" instead of "audited before launch", in line with the audit positioning (audits are recommended and priced by the audit firm).

| Metadata check (local, 553 pages) | Result |
|---|---|
| Titles > 561 px | 0 (live: 5 location pages at 562–583 px; local versions are 492–536 px, e.g. "Blockchain Development in Winston-Salem \| Clickmasters", 513 px) |
| Titles < 30 characters | 0 |
| Title same as H1 | 0 |
| Duplicate / missing titles | 0 / 0 (`npm run check:titles`) |
| Descriptions > 155 characters | 0 |
| Descriptions > 985 px | 0 (was 24 locally, 25 live) |
| Descriptions 140–155 characters | 491 of 553 |

## G. Validation results

All results are from the local production build. None are from production.

| Check | Command / method | Result |
|---|---|---|
| Type check | `npx tsc --noEmit -p .` | Pass, 0 errors |
| Production build | `npm run build` (build #15) | Exit 0, 553 indexable pages prerendered |
| Lint (code rules) | `npm run lint:code` | 3 errors, 161 warnings, none from this pass. The 3 errors are in files this pass did not touch (`BlogPost.tsx`, `CaseStudyCover.tsx`, `content-page/Blocks.tsx`): `eslint-disable` comments name `@next/next/no-img-element`, a rule the ESLint config does not load. The warnings are `react-refresh/only-export-components` notices on route files. |
| Lint (full) | `npm run lint` | ~11,000 `prettier/prettier` errors, almost all CRLF line endings across the repo. Existing configuration issue; not reformatted, because mass Prettier rewrites have broken `app/styles.css` and `scripts/content-pages/pages.mjs` before. |
| Static SEO rules | `npm run test:seo` | 1,211 passed, 0 failed |
| HTTP SEO rules | `node scripts/seo-validate.cjs --base http://localhost:3110` | 2,734 passed, 0 failed. The first run had 8 failures: an old audit list still checks `/service/<slug>`, and the validator did not know that `middleware.ts` 301-redirects those to `/services/<slug>`. Fixed in `scripts/seo-validate.cjs`, which now expects that 301 and checks its target. |
| Titles | `npm run check:titles` | 553 pages: 0 duplicate, 0 missing, 0 over 60 characters, 0 over 561 px, 0 without the brand |
| Rendered metadata | Crawl of all 553 URLs (`sf-after2.json`) and Chrome canvas widths | See F: all within limits |
| H1/H2 hierarchy | Same crawl | 1 H1 per page; 0 within-page duplicate H2s; see C3 |
| Images | Headless Chrome rendered DOM, all pages, local and live | See D: clean locally |
| External links | GET of 1,916 unique URLs | 0 × 404/410; see E |
| Structured data | Parsed every `application/ld+json` block on 553 pages | 2,346 blocks, 0 parse errors. Types: Organization, WebSite, BreadcrumbList (552), Service (164), FAQPage (308), Article (134), BlogPosting (41), NewsArticle (33), WebPage (208), CollectionPage/ItemList (7). No page has two FAQPage blocks. |
| FAQ schema vs visible text | Every FAQPage question matched against the page's visible text | 0 mismatches. FAQ items moving from H2 to H3 did not affect schema. |
| Canonicals | Canonical link of every page compared with its own URL | 553/553 self-referencing, 0 noindex |
| Sitemap | `/sitemap.xml` and child sitemaps vs crawl | 553 URLs in the sitemap, 553 crawled, 0 in only one of the two; no `/service/` URLs |
| Status codes | Crawl | 553/553 return 200 |

## H. Remaining issues

### H1. Fixed in source (verified locally)

- Readability rewrites on 56 pages (B).
- Heading-level corrections in about 60 shared components (C).
- 40 long H2s shortened in data and content files, plus the calculator panel titles.
- 24 descriptions over 985 px rewritten (F).
- HTTP validator expects the `/service/` → `/services/` 301 (G).

### H2. Requires deployment

Production is behind the source. Until a new build is deployed, a crawl of production will keep reporting:
- 82 H1s over 70 characters;
- 5 titles over 561 px;
- 25 descriptions over 985 px;
- full-size images over 100 kB on 40 pages;
- the duplicate H2s and the readability scores from before this pass. Live has 261 pages scoring below 30, against 67 on the current build.

Deployment is an owner action. Per the earlier finding, build on a separate directory or host and switch over afterwards, because building in place while serving has caused 502s.

### H3. Requires a fresh external crawl

After deployment, re-run the same crawler that produced the brief's table. Then compare its readability, heading, image, metadata and outlink counts with sections A–F. The crawler's readability scores will not match mine exactly, because it scores the full page text and its own sentence detection; the direction of change should agree. **No production crawl has been run for this pass, and none is claimed to pass.**

### H4. Requires owner approval or fact-checking

**Claims in the content that the editors could not support or found outdated.** These were left as they are, with no wording invented to replace them.

- **Possible own-capability claims needing evidence:**
  - comparison/blockchain-government-solutions: "delivered blockchain engagements for government contractors operating under DFARS 252.204-7012 and ITAR", and the "FedRAMP-ready" and "DFARS and ITAR compliant" labels;
  - comparison/defi-vs-traditional-finance: "We have built permissioned DeFi lending protocols…";
  - the tokenomics comparison: "Proven track record".
- **Unsourced figures:**
  - "47 states";
  - Fabric "40–50%";
  - MEV "$500M+";
  - private credit "$1.7T";
  - PAXG "$1.2B 2024";
  - media market sizes;
  - Tenderly and PagerDuty prices;
  - E&O insurance figures;
  - the one-pager's "$40B" example;
  - EigenLayer "largest staking protocol".
- **Arbitrum value locked:** different pages give $10B+, $15B+, $18B+ and $20B+. None is sourced, and they likely measure different things (DeFi TVL versus total value secured). With one sourced figure, it can be applied everywhere.
- **Code to check:**
  - the ERC-20 template's `Nonces` override may not compile;
  - the NFT royalty FAQ contradicts its code (`approvedMarketplace` is immutable).
- **Outdated or inconsistent:**
  - Kinexys timing;
  - Hedera council and Boeing membership;
  - the certifications page's "previously known as Patrick Collins' FreeCodeCamp course";
  - the M&A news editorial note.
- **Other wording to review:** IOSCO wording, the Fed CBDC line, and the ROI "1 vs 6" example.

**Other owner decisions:**
- 5 external links to check in a browser (E2).
- Optionally, lower the quality of the 4 decorative background JPEG fallbacks (D).
- Whether the 35 remaining long H2s (C3) should be shortened further; I recommend no.

### H4a. Consistency corrections applied (follow-up, 19 December)

Each fact below was corrected in every source file that repeats it, so every page now says the same thing. Where the site already had a page with a cited source for the fact, the other pages were aligned to that page. `data/md-services.js` (unused) and the `content/*-seo` audit notes were not edited.

| Fact | Was | Now | Files |
|---|---|---|---|
| Glossary term counts | Advanced 50, Enterprise 50, DeFi security 40, Ecosystem 40, Regulatory 30, Layer 2 30, Cryptography 30, Protocol-level 50 | Actual counts: 36, 25, 33, 27, 18, 19, 19, 19. Changed in titles, summaries, hero chips, title overrides, the description override and the glossary hub text | `data/glossary.js`, `data/news.js`, `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `app/glossary/hub-view.tsx` |
| Glossary "including:" lists | 10 summaries named terms the page does not define (e.g. FCA, NDA, Reg S, SAR, UCC, UDI on the regulatory glossary) | Each list names only terms the page defines | `data/glossary.js`, `data/news.js` |
| US settlement | T+2 | T+1 for US securities since May 2024 | `data/glossary.js`, `data/services.ts` |
| MSB registration | Renewed every year | Renewed every two years (31 CFR 1022.380; matches the AML compliance page) | `data/listicles.js`, `data/hire.js` |
| CTRs | Any transaction ≥ $10,000, filed within 1 business day | Cash over $10,000, filed within 15 days (matches the AML compliance page) | `data/listicles.js`, `data/services.ts` |
| MediLedger | "Governed by Prescient Designs" | Started by Chronicled; NABP acquired its DSCSA tool in June 2023 (matches the supply chain and healthcare pages) | `data/services.ts` |
| Bitcoin/Ether commodity status | "Courts ruled ETH a commodity" / "designated by multiple federal courts" / "universally recognized" | One wording: the CFTC treats them as commodities, and federal courts have upheld that virtual currencies can be commodities | `data/listicles.js`, `data/news.js`, `data/comparisons.js` |
| Pima County land records pilot | Stated as completed | Removed (unverified, as noted in the government page audit) | `data/listicles.js`, `data/hire.js` |
| Walmart/IBM Food Trust | Presented as a current result | "Walmart reported that in a 2018 pilot…" (matches the supply chain page) | `data/listicles.js` (3 places) |
| Industry index | "12 industries" | 8 industries in depth (the page has 8 sections) | `data/tools.js` |
| Vendor evaluation matrix | "10 criteria", including "financial stability (0–5%)" | 9 criteria, matching the table, whose weights total 100% | `data/resources.js` |
| Fabric how-to comment | "Fabric 3.x has no system channel" while installing 2.5.16 | Says 2.5 uses channel participation and 3.x removes the system channel | `data/howtos.js` |

Checked after the change: `tsc` clean; `npm run build` exit 0; `test:seo` 1,211/1,211; HTTP SEO 2,734/2,734; `check:titles` 0 issues. The rendered pages show the new counts and wording, and none of the old text remains. Not deployed.

### H5. Git and process disclosures

- In line with the standing no-Git instruction, I ran no commits, pushes, branch operations or deployments.
- Read-only exceptions: an earlier pass ran `git diff --stat`, and one helper agent in this pass ran `git status`.
- Commit `e6b7918e` (19 December, 12:28) appeared on HEAD while this pass was in progress. It was not made in this session, and it already includes some of this pass's edits (in `data/tools.js`, `data/howtos.js`, `data/templates.js` and `data/comparisons.js`).
- Files were also being staged outside this session (`listicles.js`, `news.js`, `comparisons.js`, `resources.js`, `services.ts`). Review the working-tree diff as a whole before committing.

### Files changed in this pass

**Data and content:**
- `data/technology.js`, `data/technologies.ts`, `data/costs.ts`, `data/comparisons.js`, `data/comparison-sections-2026-12.json`, `data/services.ts`
- `data/glossary.js`, `data/faqs.js`, `data/listicles.js`, `data/news.js`, `data/process.js`, `data/howtos.js`, `data/templates.js`, `data/resources.js`, `data/tools.js`
- `data/content-pages/smart-contract-development.json` and `content/smart-contract-development-seo/05-new-smart-contract-development-content.md`
- `data/content-pages/blockchain-development-company-columbia-sc.json` and `content/blockchain-development-company-columbia-sc-seo/11-page-content.md`

**Config and scripts:** `config/description-overrides.ts`, `scripts/seo-validate.cjs`.

**Components and routes:** the files listed in C2.
