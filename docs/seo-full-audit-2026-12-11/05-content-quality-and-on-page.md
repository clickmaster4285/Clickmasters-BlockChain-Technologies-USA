# Content quality and on-page SEO audit

**Scope:** all 522 indexable URLs, crawled 11 December 2026 from a local production build of the working tree. Body measurements use the `<main>` element only; navigation, header and footer are excluded.

## Technical on-page checks: clean

| Check | Result |
|---|---|
| HTTP status | 522 × 200; no 4xx/5xx |
| In sitemap | 522 / 522; the crawl found no internal URL that is missing from the sitemap |
| Indexable (no `noindex`) | 522 / 522 |
| Self-referencing canonical | 522 / 522 |
| Exactly one H1 | 522 / 522 |
| Titles: missing / duplicate / over 60 characters | 0 / 0 / 0. 5 city titles exceed 561 px (see `scripts/check-titles.cjs`) |
| Meta descriptions: missing / duplicate | 0 / 0. **41 are short (<110 characters)**: 22 service, 4 glossary, 4 resources, 3 templates, home, others |
| Open Graph title and image | 522 / 522 |
| BreadcrumbList | every page except the home page (correct) |
| Images without alt text (in `<main>`) | 0 |
| Invalid JSON-LD | 0 |

The technical base is sound. The ranking problems are **content depth, sourcing, topical overlap and internal linking**, not crawlability.

## Content depth by section

| Section | Pages | Avg. words | Avg. score | Competitor research on file | Thin for type |
|---|---|---|---|---|---|
| industries | 21 | 5,351 | 88 | 19 | 0 |
| blogs | 7 | 4,377 | 82 | 6 | 1 |
| case-studies | 21 | 2,001 | 80 | 21 | 0 |
| service | 118 | 3,737 | 73 | 81 | 30 |
| process | 13 | 2,276 | 71 | 4 | 0 |
| cost | 11 | 2,244 | 69 | **0** | 0 |
| news | 35 | 874 | 64 | 0 | 1 |
| technologies | 13 | 1,008 | 62 | 1 | 9 |
| listicles | 25 | 1,758 | 61 | 2 | 15 |
| templates | 33 | 1,036 | 61 | 0 | — |
| hire | 20 | 934 | 60 | 1 | 16 |
| glossary | 14 | 1,326 | 59 | 0 | 0 |
| howto | 32 | 1,284 | 57 | 1 | 22 |
| comparison | 60 | 1,243 | **56** | **2** | **42** |
| faqs | 15 | 695 | 56 | 0 | 6 |
| locations | 23 | **901** | **54** | **0** | **22** |

"Thin for type" means under the length that comparable pages on this site (and the competitors checked) use for that page type: service/industry 1,500, location/comparison/listicle/blog 1,200, how-to/cost 1,000, hire/technology/process 900. It is a prompt to check coverage, not a word-count target.

### The two-tier site

The pages rebuilt from `content/*-seo` packages (service pillars, industries, case studies, blogs and the 2026 city pages) average 3,700–5,400 words, cite primary sources and have FAQs. The **legacy template pages** do not:

- **`/locations/*` (23 pages, ~900 words, no research).** They cover the biggest markets: New York, San Francisco, Chicago, Los Angeles, Austin, Miami, Seattle, Boston and others. They are thinner and less specific than the new small-city pages (Fort Collins, Laredo, Knoxville: 4,000–6,400 words). This is the largest mismatch between commercial value and content quality on the site.
- **The short DeFi and exchange "architecture" service pages (about 30 pages, 450–700 words).** Examples: `/service/defi-perpetuals-architecture`, `/service/defi-options-protocol-architecture`, `/service/crypto-exchange-cold-storage`, `/service/flash-loan-attack-simulation` and `/service/vetoken-governance-economics`. Competitors on these topics (AWS, QuillAudits, Trail of Bits, Gemini, Cobo) publish deep technical explainers.
- **`/hire/*` (20 pages, ~700 words, one with research).** These pages miss what the hiring SERP leads with: vetting, time to hire, trial period, hourly or engagement model, interview process and freelance-vs-team.
- **`/comparison/*` (60 pages, average score 56).** 42 are thin, **56 cite no external source** and 17 overlap with another comparison page (see the cannibalization report).
- **`/technologies/*` (13 pages, ~1,000 words).** They are short against agency technology pages, and several miss the stack vocabulary the SERP uses (Anchor/Rust/SPL for Solana; chaincode, channels, orderer and MSP for Fabric).

## E-E-A-T and sourcing

- **167 editorial or commercial pages link to no external source** (comparison 56, service 44, howto 31, listicles 22, news 13, blogs 1). That matters most for comparisons and news, where accuracy is the whole value. The rebuilt pages show the house standard: dated "Sources and how we checked" sections.
- Company claims are used consistently ("since 2014", "1,000+ projects") across rebuilt pages.
- Case-study figures: the case-study card on `/case-studies` is labelled "Illustrative". The same card on three other case-study pages shows "$48M TVL, Zero Bad Debt…" **without** that label: `/case-studies/case-study-smart-contract-escrow-real-estate`, `/case-studies/case-study-gamefi-tokenomics-bear-market` and `/case-studies/case-study-stablecoin-payroll-protocol`. This is an existing owner item that should be closed.

## Claims to verify or remove (checked in context)

A pattern scan flagged 23 pages; each was read in context. Pages that use the words safely ("an audit doesn't guarantee security", "No, we don't guarantee returns", factual "24/7 availability" of DeFi markets, "under NDA" describing a supplier's data) are **not** listed.

| Page(s) | Text | Problem |
|---|---|---|
| 10 `/tools/*` pages (template), including `/tools/contact` | "AI Assisted · 24/7 Available · Tool Assistance" | A 24/7 availability claim. It comes from the tools template, so one fix clears all 10 pages |
| `/templates`, `/templates/page/2`, `/templates/category/{development,consulting,tokenomics}` | "An NDA is attached if you need access to our t…" | NDA offer, against house rules |
| `/faqs/crypto-exchange-development-faq` | CTA "Let's build a secure, compliant exchange platform" | "compliant" promise |
| `/technologies/what-is-blockchain` | "11 years of enterprise blockchain implementation" | Inconsistent with "since 2014" (12 years in Dec 2026); use "since 2014" |
| `/service/crypto-exchange-customer-support` | "Deposit not credited (40% of tickets)", "(25%…)", "(15%…)" | Unsourced statistics; remove the percentages or cite a source |

## Generic or AI-style writing

A phrase scan ("in today's", "fast-paced", "seamless", "cutting-edge", "unlock", "harness the power", "revolutionize", "world-class" and others) found **no page with three or more hits**. The legacy pages read as templated rather than as AI filler. The same section skeleton and length repeats across `/locations`, `/hire`, `/technologies` and the short service pages, with little that is specific to the city, chain or role. Repetition and lack of specifics are the problem there, not vocabulary.

## Keyword placement

- The primary keyword is in the title on 501 of 522 pages, and in the H1 on 424. The 21 title misses are listed in `04-keyword-gap.md`; most come from a long-tail query listed first in a keyword supplement file, not from a page fault.
- Possible stuffing, worth a read before changing: `/howto/how-to-conduct-smart-contract-audit` (18 uses per 1,000 words), `/service/defi-impermanent-loss-deep-dive` (16.8), `/news/us-stablecoin-legislation` ("GENIUS Act", 15.6), `/service/commodity-tokenization` (15.1) and `/service/private-credit-tokenization` (12.9).

## Template-level defects (one fix each, many pages)

1. **Related-link anchors repeat their label (about 4,100 links on 388 pages).** [components/RelatedLinks.tsx](../../components/RelatedLinks.tsx) puts the type label from [lib/related-links.ts](../../lib/related-links.ts) (`TYPE_LABELS`) inside the `<a>`. The link text becomes "Hire Hire DeFi Developer", "Service blockchain consulting for banks", "Calculator crypto exchange volume calculator" or "Cost guide defi development cost". Examples: 25 links to `/hire/hire-defi-developer` read "Hire Hire DeFi Developer"; 34 to `/service/cross-chain-yield-aggregation` start with "Service". Move the label outside the link, or mark it `aria-hidden` with an `aria-label` on the link.
2. **The tools template carries the "24/7 Available" badge** (above).
3. **The templates hub and category template carry the NDA sentence** (above).
4. **`/tools/contact` is a second contact page** ("Book a Free Blockchain Strategy Call"). It competes with `/contact`, which has a different title and description. Decide on one; keep `/tools/contact` out of the sitemap if it is meant as a widget.
5. **`/service/resources/blockchain-content-library` (457 words)** is a resource hub sitting under `/service/`. The only links to it are a hub card and nav; no page links to it in its body.

## Heading hierarchy and structured data gaps

- **H2 inflation on 158 pages.** On these pages, card labels, process-step names and related-link titles are marked up as H2. That gives 15 or more H2s, with fewer than 60 words per H2.
  - Example: `/locations/blockchain-development-new-york` has 34 H2s across 1,127 words. "Regional Understanding", "Discovery", "Launch and Scale" and the titles of other city pages are all H2s.
  - Affected sections: templates 23, service 29, locations 20, glossary 12, technologies 12, hire 11, calculators 11, partners 9, tools 8, and others.
  - It is a template issue in the legacy page layouts. Demote card and step titles to H3 or styled text so the H2s outline the real sections.
- **82 pages show a FAQ section with no FAQPage markup.** Example: the New York page has visible BitLicense Q&As and no FAQPage. Add the markup for consistency. Since 2023, Google shows FAQ rich results only for well-known government and health sites, so do not expect a SERP feature.
- **21 location pages have no Service schema.** They carry only Organization, WebSite and BreadcrumbList. Add Service with `provider` and `areaServed` for the city. Do not add LocalBusiness: there is no office in those cities.
- **Location page facts to source:** the New York page says BitLicense approval "typically takes 18–24 months". Cite NYDFS or a law-firm source, or remove the figure. The legacy location template also repeats "Learn through delivery" under every capability card.

## Pages with no contextual inbound link from a non-hub page

Seven pages are reached only through hub listing cards or navigation: `/service/blockchain-development-sports`, `/service/blockchain-development-publishing-ebooks`, `/service/resources/blockchain-content-library`, `/templates/category/tokenomics`, `/templates/category/development`, `/templates/category/consulting` and `/tools/category/checklist`. The first two are full rebuilt service pages and are the ones worth linking to (see `07-internal-linking.md`).
