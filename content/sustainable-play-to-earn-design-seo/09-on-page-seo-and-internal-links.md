# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Sustainable Play-to-Earn Game Design \| Clickmasters (51 chars) | `config/title-overrides-2026.ts` (existing entry, unchanged), `pages.mjs` meta.title |
| Description | Sustainable play-to-earn game design: rewards paid from revenue, faucets and sinks, dual-token or no-token models, emission caps and stress tests. (146 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Sustainable Play-to-Earn Game Design: Reward Budgets, Sinks and Tokenomics That Last | `pages.mjs` h1 and file 11 |
| Canonical | /services/sustainable-play-to-earn-design | Route default |
| OG image | og-sustainable-play-to-earn-design.webp (1200×630) | `pages.mjs` og |
| 301 in | /services/blockchain-gaming-economy-design | `config/content-redirects.json` |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Sustainable Play-to-Earn Game Design: Reward Budgets, Sinks and Tokenomics That Last
  - Template: "Discuss your project", "At a glance"
  - H2 What Sustainable Play-to-Earn Design Means
  - H2 Why First-Generation Play-to-Earn Failed
  - H2 From Play-to-Earn to Play-and-Own
  - H2 Faucets, Sinks and the Reward Budget (image; hero CTA anchor `#faucets-sinks-and-the-reward-budget`)
  - H2 Choosing a Currency Model: No Token, Dual Token or Single Token (image)
  - H2 Emission Schedules and Caps
  - H2 The Player Journey From First Session to Ownership
  - H2 Stress-Testing the Economy Before Launch (image)
  - H2 Rules That Shape a Play-to-Earn Design (in-page anchor from the currency section)
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Game Economy
  - Template: "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| GameFi development company | /services/gamefi-development-company | Key points, Related |
| blockchain development for gaming | /industries/blockchain-development-gaming (and `#us-regulatory-and-compliance-requirements`) | Key points, Rules, Related |
| GameFi vs traditional gaming | /comparison/gamefi-vs-traditional-gaming | Key points, Related |
| token burn mechanisms | /services/token-burn-mechanisms | Emission, Related |
| GameFi smart contract suite | /services/gamefi-smart-contract-suite | Emission, Related |
| token economics simulator | /calculators/token-economics-simulator | Stress tests |
| illustrative GameFi tokenomics case study | /case-studies/case-study-gamefi-tokenomics-bear-market | Stress tests (labelled not a client result) |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| GameFi development cost guide | /cost/gamefi-development-cost | Cost |
| NFT game asset royalties | /services/nft-game-asset-royalties | Related |
| How to integrate Chainlink VRF | /howto/how-to-integrate-chainlink-vrf | Related |
| GameFi development FAQ | /faqs/gamefi-development-faq | Related |
| Hire a GameFi developer | /hire/hire-gamefi-developer | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

15 distinct destinations; all exist (`seo-validate --static`: 773 passed, 0 failed). The six dead legacy links of the two old pages are gone.

## External links (sources)

Decrypt (5 February 2022; 26 June 2022), The Block (29 March 2022; 28 September 2022), CoinGecko (29 November 2023), Axie Infinity blog (19 January 2026), SEC Release 33-11412 PDF, Apple App Review Guidelines, Google Play policy, Steamworks onboarding, FTC press release (17 January 2025), NY Senate S5935A. Status in file 06.

## Inbound links

Existing after the merge: `/services/gamefi-development-company` (fit-check table, economy design section), `/industries/blockchain-development-gaming` (failure mode 1, economy design section, Related), `/services` hub card (`blockchain-solutions`), plus the 301 from `/services/blockchain-gaming-economy-design`.

Recommended (not applied): `/cost/gamefi-development-cost` ("tokenomics design") and `/comparison/gamefi-vs-traditional-gaming` ("sustainable play-to-earn design") when those legacy pages are rewritten.

## Schema

Service, FAQPage (10 questions), single BreadcrumbList (Home › Services › page), page OG image; rendered and confirmed.
