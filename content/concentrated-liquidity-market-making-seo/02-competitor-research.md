# 02 — Competitor Research

**Reviewed:** 8 December 2026. Queries: "concentrated liquidity market making services", "Uniswap v3 liquidity management strategy development company automated LP vault rebalancing", "Uniswap v4 hook development services company concentrated liquidity DEX development". No keyword tool was connected (Ubersuggest needs re-authorization); ranking observations come from search results. Pages were assessed from search results and summaries, plus the protocol docs opened during fact-checking (Uniswap, Arrakis, Meteora, Raydium, Algebra, Orca).

## Who ranks

| Query cluster | What ranks |
|---|---|
| "concentrated liquidity market making" | Academic papers (arXiv 2309.08431, SIAM J. Financial Math; KIT thesis; Isabelle formal-proof entry), explainers (Chainlink, CoinMarketCap glossary, Koinly), protocol docs (Raydium, Merkl), commissioned research (The Block for Orca) |
| LP strategy / automated liquidity manager | Protocol launch posts from 2021 (Charm Alpha Vaults, Gelato G-UNI, Peanut, Enzyme), Mirror and Medium analyses, product listings (Beefy CLM, EZManager) |
| Uniswap v4 hooks for liquidity | Uniswap developer docs, Uniswap Foundation hook lab, OpenZeppelin hooks library post (21 Oct 2024), GitHub "awesome hooks" lists, auditor blogs (Hacken) |

**No agency service page ranks for the exact phrase.** The SERP is informational and protocol-led; most LP-manager content dates from 2021–2022 and predates Uniswap v4, the fee switch and the 2025 hook exploits.

## Pages assessed

| Page | Type | Strength | Weakness | Score /100 |
|---|---|---|---|---|
| [Chainlink: Understanding CLMMs](https://chain.link/article/concentrated-liquidity-market-makers) | Explainer | Clear mechanics, active-management point | Undated; no LVR data, no v4, no exploits; not a builder page | 45 |
| [arXiv 2309.08431](https://arxiv.org/abs/2309.08431) (predictable loss, optimal provision) | Academic | Rigorous model | Not a buyer's page; no implementation or risk guidance | 40 (for this intent) |
| [Raydium: what is concentrated liquidity](https://docs.raydium.io/raydium/concentrated-liquidity/what-is-concentrated-liquidity) | Protocol docs | Accurate for one venue | Single venue; no strategy or risk | 35 |
| [CoinMarketCap glossary](https://coinmarketcap.com/academy/glossary/concentrated-liquidity) | Glossary | Short definition | Thin | 20 |
| [Koinly concentrated liquidity guide](https://koinly.io/blog/concentrated-liquidity-guide/) | Consumer guide | Tax angle | Consumer LP intent; no engineering | 30 |
| [Charm Alpha Vaults launch post](https://medium.com/charmfinance/introducing-alpha-vaults-an-lp-strategy-for-uniswap-v3-ebf500b67796) | Protocol post (2021) | Base + limit order design explained | 2021; no later data | 35 |
| [Mirror: comparing v3 LP managers](https://mirror.xyz/0x6FA2aF9a4d6fFe654361F713780963C10412e7c3/88EJoIMF7Ia0_D3vpDn-OLDc35_b9-h8miGh2LZJjeE) | Analysis | Compares Arrakis, Charm, Gamma designs | Dated; several managers since exploited or changed | 40 |
| [DeFi Scientist: rebalancing vs passive](https://medium.com/@DeFiScientist/rebalancing-vs-passive-strategies-for-uniswap-v3-liquidity-pools-754f033bdabc) | Analysis | Shows rebalancing can lose | Single author; dated | 40 |
| [Uniswap docs: hooks](https://developers.uniswap.org/contracts/v4/concepts/hooks) | Protocol docs | Authoritative on v4 | Not about strategy, risk or services | 45 |
| [Hacken: v4 hook testing framework](https://hacken.io/discover/uniswap-v4-hook-testing-framework/) | Auditor blog | Hook testing detail | Audit sales intent; no strategy layer | 40 |

**Typical competitor page (median of the 10): ~40/100.** No page combines mechanics, LVR evidence, 2025–2026 changes, exploit lessons, US regulatory position and a build process.

## Gaps this page fills

1. Correct capital-efficiency numbers by range width, with the 4,000x figure put in context.
2. A dated 2025–2026 change log (v4 live, fee switch, hook exploits, dealer-rule appeal dropped, SEC 2026 actions, Aero merger).
3. LVR, JIT and the Bancor-commissioned v3 LP study, stated with their limits.
4. Vault design rules derived from named failures (KyberSwap, Gamma, Cetus, Cork, Bunni).
5. A keeper design where limits sit in the contract, and a cost-based rebalance decision.
6. A plain scope statement: engineers, not a market maker, dealer or adviser; no return figures; no wash-trading tools.
