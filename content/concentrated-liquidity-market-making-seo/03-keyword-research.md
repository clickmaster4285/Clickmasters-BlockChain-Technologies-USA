# 03 — Keyword Research

No keyword-volume tool was connected (Ubersuggest needs re-authorization), so clusters come from SERP patterns, People Also Ask, existing inbound anchors (DeFi pillar ×2, crypto exchange page, all "concentrated liquidity market making") and the ownership already recorded in `content/defi-development-company-seo/05-cannibalization-audit.md` (this URL listed as the concentrated-liquidity depth page). Volumes are relative, not measured.

| Keyword | Intent | Role | Placement |
|---|---|---|---|
| concentrated liquidity market making | Commercial / informational | **Primary** | Title, H1, first sentence, FAQ 1, OG, hero alt, existing inbound anchors |
| concentrated liquidity market making systems / development | Commercial | Primary variant | Title, meta description, OG |
| concentrated liquidity management / automated liquidity manager (ALM) | Commercial | Secondary | "What We Build", FAQ 6 |
| LP vault development / position manager contracts | Commercial | Secondary | "Vault and Position-Manager Contract Design" |
| Uniswap v3 LP strategy / range strategy / rebalancing strategy | Informational | Secondary | "Strategy Patterns", "The Rebalancing Loop", FAQ 5 |
| Uniswap v4 hooks for liquidity management / dynamic fee hook | Commercial | Secondary | "What We Build", venue table, FAQ 7 |
| capital efficiency concentrated liquidity / Uniswap v3 4000x | Informational | Supporting | "How Concentrated Liquidity Works" table and diagram, FAQ 2 |
| loss-versus-rebalancing (LVR) | Informational | Supporting | "Where LP Returns Go", FAQ 4 |
| JIT liquidity | Informational | Supporting | "Where LP Returns Go" |
| CLMM / CLAMM; Liquidity Book; DLMM | Informational | Supporting | "Choosing the Venue" |
| protocol-owned liquidity on Uniswap v3/v4 | Commercial | Supporting | "What We Build" (treasury tooling) |

## People Also Ask targets

What is concentrated liquidity market making? · How much more capital efficient is Uniswap v3? · What happens when the price goes out of range? · What is LVR? · What is the best range width? · Should I use Arrakis/Gamma or build my own vault? · Can Uniswap v4 hooks reduce LVR? · Is liquidity provision regulated in the US? · Do LP managers guarantee returns? · Can an existing vault be audited or taken over?

## Must NOT target (owned elsewhere)

| Keyword | Owner |
|---|---|
| DeFi development company / services | `/services/defi-development-company` (pillar; nav "DeFi & Web3 Startups") |
| DEX development; AMM development; Uniswap v4 hook development (generic) | `/services/defi-development-company` (H3 "AMM DEXs and Uniswap v4 hooks"); exchange builds `/services/crypto-exchange-development` |
| impermanent loss (what is, formula, calculator) | `/services/defi-impermanent-loss-deep-dive` |
| MEV protection; sandwich attack protection | `/services/defi-mev-protection` |
| DeFi yield optimization; yield aggregator | `/services/defi-yield-strategy-optimization`, `/services/cross-chain-yield-aggregation` |
| DeFi yield calculator; LP APY | `/calculators/defi-yield-calculator` (and no APY targeting at all) |
| how to launch a token; token launch liquidity steps | `/howto/how-to-launch-a-token` |
| DeFi development cost; concentrated-liquidity DEX cost | `/cost/defi-development-cost` |
| hire DeFi developer | `/hire/hire-defi-developer` |
| flash loan attack simulation | `/services/flash-loan-attack-simulation` |
| DeFi protocol fork | `/services/defi-protocol-fork-analysis` |
| CEX vs DEX | `/comparison/centralized-exchange-vs-dex`, `/comparison/crypto-exchange-cex-vs-dex` |
| exchange market microstructure (order books, spreads) | `/services/crypto-exchange-market-microstructure` |
| crypto market making services / market maker for token listing (CEX order books, loans of tokens) | **Not served.** The company does not trade; the page says so |
