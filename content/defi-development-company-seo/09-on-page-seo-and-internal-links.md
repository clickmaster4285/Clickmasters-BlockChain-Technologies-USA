# 09 — On-Page SEO, Internal Links and Schema

## 1. Metadata

| Element | Value | Notes |
|---|---|---|
| Title | DeFi Development Company \| Clickmasters | 39 chars; existing override in `config/title-overrides-2026.ts` kept (same as the rendered title) |
| Meta description | DeFi development company building DEXs, lending markets, ERC-4626 vaults and perps, with risk modeling, independent audits, launch caps and monitoring. | 151 chars; updated in `config/description-overrides.ts` and in the `pages.mjs` entry |
| H1 | DeFi Development Company: DEXs, Lending, Vaults and Perps | 57 chars; primary keyword first |
| URL | /services/defi-development-company | Unchanged |
| Canonical | Self | Site template |
| Breadcrumb | Home › Services › DeFi Development | From the `pages.mjs` entry |
| OG image | /images/defi-development-company/og-defi-development-company.webp | 1200×630 |
| Hero image | defi-development-company-protocol-stack.webp | Alt text in §4 |

## 2. Heading tree (published)

```
H1 DeFi Development Company: DEXs, Lending, Vaults and Perps
  H2 What Our DeFi Development Services Cover
  H2 The DeFi Market in December 2026
  H2 Build, Fork or Integrate: Start With the License
  H2 How DeFi Protocols Failed in 2025 and 2026
  H2 Three Failure Modes in DeFi Projects
    H3 1. Accounting and rounding errors
    H3 2. Admin keys and bridges
    H3 3. Risk parameters set by guesswork
  H2 What We Build
    H3 AMM DEXs and Uniswap v4 hooks
    H3 Lending and borrowing markets
    H3 ERC-4626 vaults and yield strategies
    H3 Staking and liquid staking
    H3 Perpetuals and derivatives
    H3 Stablecoin mechanisms
  H2 Mechanism Design, Oracles and Simulation
    H3 Economic modeling before code
    H3 Oracle design
    H3 MEV and transaction ordering
  H2 From Specification to Mainnet, Step by Step
  H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
    H3 Admin keys and upgrades
    H3 Launch guardrails
  H2 Choosing a Chain for a DeFi Protocol
  H2 Security: Audits, Contests and Bounties
  H2 US Regulatory and Legal Requirements
    H3 Securities law and front ends
    H3 Perpetuals and the CFTC
    H3 Money transmission and sanctions
    H3 Tax reporting
    H3 Stablecoins
  H2 The CAPITAL Delivery Method
  H2 Cost and Timeline Ranges
  H2 When We Are Not the Right Fit
  H2 Clickmasters Compared With a Typical DeFi Vendor
  H2 Related DeFi Services and Guides
  H2 Frequently Asked Questions (12 H3s)
  H2 Discuss Your DeFi Protocol
```

The render shows 21 H2 and 31 H3 including template elements.

## 3. Snippet and answer-engine targets

| Query | Target block | Format |
|---|---|---|
| what is defi development | At a glance "What it is" | One-sentence definition |
| how much does it cost to build a defi protocol | Cost table; FAQ 1 | Table and 2-sentence answer |
| how long does it take to build a defi protocol | FAQ 2 | 3 sentences |
| can I fork uniswap v4 / aave v3 | License table; FAQ 3 | Table rows |
| how many audits does a defi protocol need | Security table; FAQ 4 | Table and list-style answer |
| defi protocol launch steps | "From Specification to Mainnet" | Numbered list (9) |
| which oracle for defi | FAQ 6 | 3 sentences |
| defi admin key security | FAQ 7 | 2 sentences |
| best chain for defi | Chain table; FAQ 8 | Table |
| does a defi front end need sec registration | FAQ 9 | 4 sentences |
| uniswap v4 hooks development | FAQ 10 | 3 sentences |

Every FAQ answer repeats its subject so it stands alone when quoted.

## 4. Image alt text

The hero and eight section images use the alt text in `scripts/content-images/pages/defi-development-company.mjs`, copied into the `pages.mjs` entry. Each alt states the figures in the image (for example the license terms, incident losses and dates, and the loss-by-cause values), so the data is readable without the image. Full list in `10-images.md`.

## 5. Internal links (all HTTP 200 on the local server and in the sitemap, 4 Dec 2026)

| Destination | Anchor | Section |
|---|---|---|
| /contact | Book a Free Strategy Call ×2; Request a DeFi architecture review | Hero; CTA |
| /cost/defi-development-cost | DeFi development cost guide ×2 | Services intro; cost section |
| /services/defi-perpetuals-architecture | perpetuals architecture ×2 | Intro; Perpetuals H3 |
| /services/defi-stablecoin-mechanisms | stablecoin mechanisms ×2 | Intro; Stablecoin H3 |
| /services/defi-staking-distribution-architecture | staking reward distribution ×2 | Intro; Staking H3 |
| /services/concentrated-liquidity-market-making | concentrated liquidity market making ×2 | Intro; AMM H3 |
| /services/blockchain-development-startups | blockchain development for startups ×2 | Intro; Related |
| /services/defi-protocol-fork-analysis | DeFi protocol fork analysis | License section |
| /services/defi-mev-protection | MEV protection; MEV protection architecture | AMM H3; MEV H3 |
| /services/defi-liquidation-bot-architecture | liquidation bot architecture | Lending H3 |
| /services/defi-yield-strategy-optimization | yield strategy optimization | Vaults H3 |
| /services/flash-loan-attack-simulation | flash loan attack simulation | Economic modeling H3 |
| /process/blockchain-oracle-integration | blockchain oracle integration | Oracle H3 |
| /calculators/defi-launch-checklist | DeFi launch checklist | Launch steps |
| /howto/how-to-build-defi-protocol-step-by-step | building a DeFi protocol step by step | Launch steps |
| /services/defi-protocol-upgradeability | DeFi protocol upgradeability ×2 | Admin keys H3; Related |
| /process/smart-contract-audit-process | smart contract audit process | Security |
| /news/us-stablecoin-legislation | GENIUS Act explainer | Stablecoins H3 |
| /news/defi-regulation-us-2025 | DeFi regulation in the US | Stablecoins H3 |
| /services/crypto-exchange-development | crypto exchange development | Not the right fit |
| /hire/hire-defi-developer | hiring a DeFi developer | Not the right fit |
| /services/smart-contract-development | Smart contract development | Related |
| /case-studies/case-study-defi-lending-protocol | Illustrative DeFi lending protocol case study | Related |
| /templates/defi-tokenomics-modeling-template | DeFi tokenomics model template | Related |

24 unique destinations, 34 body links. External citations: 27 unique URLs (file 10 §2).

## 6. Inbound links to add (not edited in this task)

| From | Anchor | Why |
|---|---|---|
| /cost/defi-development-cost | DeFi development company | The cost guide should point buyers to the service |
| /faqs/defi-development-faq | DeFi development services | Also align its $150K–$400K figure (file 05 §3) |
| /howto/how-to-build-defi-protocol-step-by-step, /calculators/defi-launch-checklist | DeFi protocol development | Informational to commercial path |
| Each DeFi deep-dive service page (perps, stablecoin, staking, CL market making, liquidation bots, MEV, upgradeability, fork analysis, flash-loan simulation) | DeFi development company | Hub-and-spoke |
| /hire/hire-defi-developer | DeFi development team | Hire vs delivery team |
| /services/smart-contract-development | DeFi protocols | Related service |

## 7. Schema

Rendered: Organization, WebSite, Service, BreadcrumbList (two: one from the content page and one from the site template, a known site-wide duplicate), FAQPage with 12 questions, ImageObject. No Review or AggregateRating (no verified reviews).

## 8. Pre-publish checks

- [x] `[CONFIRM]` items stripped from the build (0 in render); resolve them with the company (file 10 §5)
- [x] All internal links 200 and in the sitemap
- [x] External links checked; one 404 (Immunefi) replaced
- [x] Forbidden words and British spellings: 0
- [x] `npx tsc --noEmit`: 0 errors
- [ ] Production build and deploy (not run, per instructions)
- [ ] Search Console URL inspection after deploy
