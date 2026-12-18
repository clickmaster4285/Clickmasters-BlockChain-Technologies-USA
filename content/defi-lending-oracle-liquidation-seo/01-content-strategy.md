# 01 — Content Strategy

**Title / H1:** How DeFi Lending Protocols Use Price Oracles to Calculate Collateral, Interest and Liquidation Risk
**Primary keyword:** DeFi lending protocol development
**Proposed URL:** `/blogs/defi-lending-oracle-liquidation-risk`. The site uses `/blogs/`, not `/blog/`; both paths returned 404 live on 17 Dec 2026, so the slug is free.
**Format:** technical guide (BlogPosting + FAQPage), about 3,370 words including tables.
**Prepared:** 17 December 2026. This is a research package only; no site files were changed.

## Selected services (verified live URLs)

| Service | URL | Note |
|---|---|---|
| DeFi Development | `/services/defi-development-company` | 200 |
| Smart Contract Development | `/services/smart-contract-development` | 200 |
| Blockchain Oracle Integration | `/process/blockchain-oracle-integration` | 200; page title "Blockchain Oracle Integration Services". **No `/services/` oracle page exists.** |

**Broken redirect found:** `/service/blockchain-oracle-integration` returns 301 to `/services/blockchain-oracle-integration`, which is **404** live. The middleware's catch-all `/service/*` → `/services/*` creates a dead end for this slug. Owner fix: add a specific redirect to `/process/blockchain-oracle-integration`. Not changed, because site files were out of scope.

## Audience and intent

| Reader | Need | Served by |
|---|---|---|
| DeFi founder / product owner | What decides solvency; what to budget for | Architecture table, worked examples, mistakes, build section |
| CTO / architect | Protocol design differences, oracle models | Component table + Mermaid diagram, oracle comparison, protocol differences |
| Smart contract engineer | Exact formulas, failure modes, edge cases | Health/LIF/close-factor details with sources, oracle failure table, security list |

**Intent:** mainly informational ("how does liquidation work", "what is a health factor"), with commercial investigation from teams scoping a build. The primary keyword "DeFi lending protocol development" is commercial, so it appears in the intro and the build section. The article stays a guide rather than becoming a service page.

## Positioning

The article focuses on engineering rather than "what is DeFi":

- Formulas with sources, labelled by protocol: Aave health factor and close factor (incl. the $2,000 / $1,000 rules), Compound III's separate borrow/liquidation factors and `absorb`, Morpho's LIF formula, and Sky's one-hour OSM.
- One continuous hypothetical: borrow → price path → liquidation → bad-debt gap, plus the "liquidation lowers health" trap.
- Oracle delivery models compared (push, pull, both), with the integration risk of each.
- Current version facts: Aave V3.7 removed Isolation Mode and the price oracle sentinel. Many competitor articles are now out of date on both.

## Cannibalization decisions

| Existing page | Overlap | Decision |
|---|---|---|
| `/services/defi-development-company` | Short "Lending and borrowing markets" and "Oracle design" sections | Service page keeps commercial "DeFi development company / services". The blog is the deep how-to and links to it. Recommend a link back from its lending section |
| `/process/blockchain-oracle-integration` | Oracle types, providers, integration steps | Blog covers only lending-specific oracle use; links out for general integration |
| `/comparison/chainlink-vs-band-vs-pyth` | Provider comparison | Blog keeps a 3-column summary and links there |
| `/services/defi-liquidation-bot-architecture` | Liquidator side | Linked from the liquidation section |
| `/case-studies/case-study-defi-lending-protocol` | Lending protocol case study with TVL/bad-debt figures | **Not linked, and none of its figures are quoted.** The brief forbids TVL/result claims unless verified. **[CONFIRM]** whether the owner wants it linked as proof |
| `/services/blockchain-p2p-lending-platform` | Off-chain P2P lending (different product) | Not linked from the article; no overlap |

## Claims policy

Company facts used: founded 2022; 1,000+ projects across all work, explicitly not lending; free first call; audit recommended, not included, priced by the audit firm. No clients, deployments, TVL, audits or partnerships are claimed. ClickMasters is not presented as operating a lending protocol.
