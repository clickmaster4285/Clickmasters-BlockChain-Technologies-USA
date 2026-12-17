# DeFi Lending, Price Oracles and Liquidation Risk: SEO Blog Package

**Title / H1:** How DeFi Lending Protocols Use Price Oracles to Calculate Collateral, Interest and Liquidation Risk
**Primary keyword:** DeFi lending protocol development
**URL:** `/blogs/defi-lending-oracle-liquidation-risk` (free; the site uses `/blogs/`)
**Services:**
- [DeFi Development](/services/defi-development-company)
- [Smart Contract Development](/services/smart-contract-development)
- [Blockchain Oracle Integration](/process/blockchain-oracle-integration)

**Status:** final draft, not published. No site files were changed, and nothing was committed or deployed.
**Editorial score:** 88/100 (own assessment, not a Google score)

## Files

| File | Contents |
|---|---|
| [01-content-strategy.md](01-content-strategy.md) | Audience, intent, positioning, verified service URLs, cannibalization decisions, broken-redirect finding |
| [02-keyword-research.md](02-keyword-research.md) | Primary, secondary and semantic keywords with intent and placement; no fabricated volumes |
| [03-competitor-research.md](03-competitor-research.md) | 12 sources (protocol docs, oracle providers, CFTC) + SERP patterns and gaps |
| [04-technical-research.md](04-technical-research.md) | Every technical claim with its source and verification status; checked arithmetic |
| [05-internal-linking-strategy.md](05-internal-linking-strategy.md) | 9 verified destinations with anchors and placement; pages not linked and why; inbound suggestions |
| [06-final-defi-lending-oracle-blog.md](06-final-defi-lending-oracle-blog.md) | **Final article**: about 3,370 words, 7 tables, Mermaid diagram, 3 hypothetical examples, 10 FAQs, sources |
| [07-on-page-seo.md](07-on-page-seo.md) | Title (58), description (148), excerpt (157), OG, image concepts and alt text, schema, implementation steps |
| [08-final-quality-audit.md](08-final-quality-audit.md) | Score breakdown, checks, corrections made, confirmation items |

## Content strategy

The article covers the engineering of a lending protocol, not "what is DeFi":
- Collateral and health-factor math, labelled by protocol (Aave, Compound III, Morpho, Sky).
- One hypothetical position followed from borrowing through liquidation to bad debt.
- Oracle delivery models: Chainlink (push), Pyth (pull), RedStone (both).
- A failure-mode table with a protection for each failure.
- Kinked interest-rate curves.
- Security risks and common mistakes.

All three services are linked once in the build section.

## Recommended metadata

- **Title:** DeFi Lending Protocol Development & Oracles | Clickmasters
- **Description:** DeFi lending protocol development explained: collateral and health factor math, oracle freshness checks, liquidations, bad debt and interest curves.

## Unresolved items

1. **Broken redirect:** `/service/blockchain-oracle-integration` returns 301 to `/services/blockchain-oracle-integration`, which is 404. It should redirect to `/process/blockchain-oracle-integration`.
2. **[CONFIRM]** Whether to link the DeFi lending case study, which contains TVL and results figures.
3. **[CONFIRM]** Mermaid rendering in the blog template.
4. Euler's docs were unreachable (TLS error), so Euler appears only via OpenZeppelin's 2024 audit. Re-check it when publishing.
5. Keyword volumes are unvalidated until Ubersuggest is re-authorized.
6. Re-check Aave parameters and version on publication.
