# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Concentrated Liquidity Market Making Systems \| Clickmasters | 59 chars, 549px (limit 60 / 561px, `scripts/check-titles.cjs` method) |
| Meta description | Concentrated liquidity market making systems: Uniswap v3 and v4 range strategies, LP vaults, rebalancing keepers, liquidity hooks and LVR monitoring. | 149 |
| H1 | Concentrated Liquidity Market Making: Range Strategies, LP Vaults and v4 Hooks | 78 |
| URL | /services/concentrated-liquidity-market-making (unchanged) | — |
| Breadcrumb | Home › Services › Concentrated Liquidity Market Making | — |
| Kicker / navLabel | DeFi Development / Concentrated Liquidity Market Making | — |
| OG image | /images/concentrated-liquidity-market-making/og-concentrated-liquidity-market-making.webp | 1200×630 |
| Body | ~3,900 words + ~640 FAQ words; 10 FAQs; hero + 3 in-body images | — |

## 2. Heading tree

H1 → How Concentrated Liquidity Works (H3: How much capital efficiency a range gives) · What We Build · What Changed in 2025 and 2026 · Choosing the Venue · Where LP Returns Go: Fees, LVR and Rebalancing Costs · Strategy Patterns We Implement · The Rebalancing Loop · Vault and Position-Manager Contract Design · Lessons From Concentrated Liquidity Failures · US Regulation and Our Role · Security, Testing and Monitoring · How We Build It · Related · FAQ (H3 × 10) · Plan Your Concentrated Liquidity System.

"Impermanent loss", "MEV protection", "DeFi development" and "yield" do not appear in any heading.

## 3. Snippet targets

- Definition: first sentence ("Concentrated liquidity market making is the practice of…").
- Table: capital efficiency by range width (answers "Uniswap v3 4000x" queries with the condition).
- Lists: six-step rebalancing loop; seven vault design rules.
- Tables: components; 2025–2026 changes; venues; strategy patterns; failures.
- FAQ answers on LVR, range width, v4 hooks and US regulation.

## 4. Map position

Depth page under the DeFi pillar (`/services/defi-development-company`; nav Who We Serve › By Business Type › "DeFi & Web3 Startups"). No nav item and no pillar card (file 05 §4).

## 5. Internal links (22 unique paths in body plus /contact, all 200 on 8 Dec 2026; 62 unique internal hrefs incl. site chrome, all 200)

/contact; /services/defi-development-company (×2); /services/defi-impermanent-loss-deep-dive (×2); /services/defi-mev-protection (×2); /services/defi-yield-strategy-optimization; /services/defi-protocol-fork-analysis; /services/flash-loan-attack-simulation; /howto/how-to-launch-a-token; /process/defi-protocol-security; /process/smart-contract-audit-process; /process/crypto-wallet-key-management; /tools/blockchain-technical-due-diligence; /services/blockchain-post-launch-support; /cost/defi-development-cost; /hire/hire-defi-developer; /case-studies/case-study-defi-yield-aggregator; /partners/blockchain-partner-chainlink; /partners/blockchain-partner-fireblocks; /partners/blockchain-partner-openzeppelin; /partners/partners-trail-of-bits; /partners/partners-certora; /partners/blockchain-partner-alchemy; /partners/partners-blockchain-legal-counsel.

**Inbound (existing):** `/services/defi-development-company` (×2, "concentrated liquidity market making"), `/services/crypto-exchange-development` ("concentrated liquidity market making"), `/services/defi-yield-strategy-optimization` (related card), `/services` listing card (×2, legacy text).

**Recommended inbound changes (not actioned):** add a contextual link from `/services/defi-impermanent-loss-deep-dive` (its "Concentrated liquidity ranges" mitigation) with anchor "concentrated liquidity market making"; fix the duplicated `/services` listing card (file 05 §5.1).

**External (32 unique, 38 links):** Uniswap (whitepaper, blog ×5, governance forum, vote site, GitHub), arXiv ×3, protocol docs ×5 (PancakeSwap, Orca, Raydium, Meteora, Algebra), sec.gov ×5, cftc.gov, CourtListener (court order), Trail of Bits, KyberSwap, The Block ×5, CNBC. Secondary news only where no primary page was reachable (file 06).

## 6. Schema (rendered by the content-page template)

FAQPage (10 Q&As), Service, BreadcrumbList, plus site-wide Organization/WebSite.
