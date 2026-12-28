# Research report: On-Chain Options Protocol Design

Research date: 28 December 2026. Market: United States, English.

## 1. Site audit and cannibalization check

| Page | Type | What it owns | Decision |
|---|---|---|---|
| /services/defi-options-protocol-architecture | Legacy `data/services.ts` entry | "DeFi options protocol architecture": three approaches (vaults, pool pricing, DOVs), a covered-call vault sketch, one FAQ on LP risk | Keeps its head term and the DOV basics. The article links to it and does not repeat DOV rounds. Two factual errors found and corrected (see 06) |
| /services/defi-protocol-upgradeability | Legacy entry | UUPS proxies, timelocks, governance, storage layout | Linked from the emergency-controls section |
| /services/defi-protocol-revenue-models | Legacy entry | Fee taxonomy (AMM, lending, aggregators, POL, liquidations) | Linked once, from the liquidity section, for fee design |
| /blogs/perpetual-dex-liquidation-engine | Blog | Margin, liquidation engines, insurance funds, oracle integrity for perps | Linked for liquidation mechanics; article covers only options-specific margin |
| /blogs/defi-protocol-upgrades | Blog | Release process for upgrades | Linked |
| /blogs/how-to-scope-a-defi-protocol-mvp | Blog | MVP scoping across protocol types | Linked in Related |
| /blogs/smart-contract-testing-before-deployment, /blogs/smart-contract-admin-keys-multisig-governance | Blogs | Testing; admin keys | Linked |

Search of all blog packages, page JSON and data files for options terms (options protocol, option vault, Black-Scholes, implied volatility, oToken, covered call): no blog targets options. Only the options service page and one link line on the DeFi company page mention them.

## 2. Keyword research

**Data limits.** Ubersuggest is not connected, so volume, difficulty, CPC and rankings were **not measured**. Demand signals come from Google and YouTube autocomplete (US, 28 Dec 2026).

| Seed | Suggestions (presence, not volume) | Reading |
|---|---|---|
| on-chain options | "on chain options", "on chain option trading", "derive xrp on chain options" | Head phrase exists; informational/trading |
| defi options | defi options platforms / trading / vaults / exchange / **protocols**, lyra defi options | Strongest cluster; "defi options protocols" exists |
| decentralized options | exchange, trading, **trading platform**, crypto | Platform-level demand |
| defi options vault | "defi options vaults" | Exists |
| options protocol | "defillama options protocols", "derive options protocol" | Exists |
| perpetual options | "panoptic perpetual options", "perpetual options pricing" | Adjacent |
| european options vs american options | several variants | General finance; used as a section angle |
| onchain options protocol; on chain options pricing; options trading smart contracts; how to build an options (protocol) | none | Build/development phrasings have no measurable demand |

### Selected keywords

| Type | Keyword | Placement |
|---|---|---|
| Primary | on-chain options protocol | H1, title tag, meta, first sentence, components H2, FAQ 1 |
| Secondary | DeFi options protocols | Comparison section, FAQ 2 |
| Secondary | decentralized options trading platform | Liquidity and trading-layer content |
| Secondary | on-chain options pricing / Black-Scholes on-chain | Pricing H2, FAQ 3 |
| Secondary | options settlement oracle / expiry price | Settlement H2, oracle H2 |
| Secondary | options protocol collateral / margin | Collateral H2, FAQ 4 |
| Secondary | European vs American options (DeFi) | Exercise H2, FAQ 2 |
| Secondary | DeFi options vaults | Intro link, liquidity section |
| Long-tail | how do on-chain options protocols work | FAQ 1 |
| Long-tail | why do DeFi options use European options | FAQ 2 |
| Long-tail | can Black-Scholes run on-chain | FAQ 3 |
| Long-tail | collateral management in decentralized options protocols | Collateral H2 |
| Long-tail | pricing and settlement mechanisms for on-chain options | Pricing and settlement H2s |

Not targeted: "DeFi options protocol architecture" and "DeFi options protocol development" (options service page), "DeFi protocol upgradeability" (service page).

## 3. SERP and competitor review

Queries (WebSearch, US): on-chain options protocol; DeFi options protocol development; decentralized options trading platform; options trading smart contracts; how do on-chain options protocols work; how to build a decentralized options trading platform; DeFi options vault architecture; on-chain options settlement oracle expiry; collateral management decentralized options protocol. The tool returns links, not verified ranks; no positions are claimed.

| Page | Type | Strengths | Gaps and errors |
|---|---|---|---|
| chainscorelabs.com/guides/.../how-to-design-a-protocol-for-decentralized-options | Agency guide | Models, settlement (TWAP, UMA disputes), European/American table | Calls a Black-Scholes approximation "Hull-White" (an interest-rate model); claims ERC-20 transfer is reentrancy-prone; templated repetition; unsourced fees |
| rocknblock.io/blog/rocknblock-developed-new-defi-options-platform | Agency | — | No exercise, collateral, oracle or settlement content; "1.5 weeks" build claim |
| ideausher.com/blog/options-trading-platform-development/ | Agency | Long | About centralized broker platforms (OCC, FINRA); no on-chain content |
| hyrotrader.com/blog/crypto-options-trading/ | Trader explainer | Three architectures, TWAP settlement | Unsourced figures; claims oracle-free designs remove manipulation risk "entirely" |
| quicknode.com/builders-guide/tool-categories/decentralized-options | Listicle | Current protocol list | No mechanics |
| docs.hypercall.xyz/docs/margining/settlement/ | Protocol docs | Precise settlement window and trimming rules | One protocol only; no dispute process |
| opyn.gitbook.io (Gamma) | Protocol docs | Pricer, locking and dispute periods, roles, naked margin | One protocol only |
| panoptic.xyz blog | Protocol | Perpetual options, streamia | One protocol only |
| docs.ribbon.finance options settlement | Protocol docs | Chainlink via Opyn | No dispute or timing detail |

Also seen: academic PDFs (U Toronto, MIT, arXiv) and CoinGecko's design comparison ranking across queries, which shows thin commercial competition.

**Intent.** Head terms are informational (protocol explainers, listicles, research); "development / how to build" is commercial-technical with weak competitors; settlement/collateral queries return single-protocol docs.

**Content gaps addressed:**
1. Exercise style tied to oracle trust and margin, not presented as a product feature.
2. A pricing decision table (on-chain formula, pool curve, concentrated liquidity, order book/RFQ) with what each must trust, and a correction of the "Black-Scholes is too expensive on-chain" claim.
3. A worked, tested example of how stale spot or volatility inputs misprice options.
4. A collateral spectrum with settlement outcomes from tested code, including spreads backed by the long option.
5. A cross-protocol settlement-price pipeline: first round after expiry, locking and dispute periods, averaged windows; with a tested contract.
6. Oracle failure controls and real incidents (Aevo legacy Ribbon vaults, Dec 2025; Panoptic, Aug 2025; Opyn v1, Aug 2020).
7. Options-specific emergency controls: pauses that never block redemption after expiry, timelocked pricer changes, upgrades with open series.
8. Concrete invariants and scenarios for testing.
9. Current protocol status (Derive V3, Stryke, Aevo, Premia v3, Panoptic).

## 4. Internal links added

Article body: /services/defi-options-protocol-architecture (intro, Related), /services/defi-protocol-upgradeability (controls section, Related), /services/defi-protocol-revenue-models (liquidity section), /blogs/perpetual-dex-liquidation-engine, /blogs/defi-protocol-upgrades, /blogs/smart-contract-admin-keys-multisig-governance, /blogs/smart-contract-testing-before-deployment, /blogs/how-to-scope-a-defi-protocol-mvp, /contact. The blog's services rail lists all three service pages.

Inbound: `relatedGuides` entries on the options and upgradeability services in `data/services.ts`.
