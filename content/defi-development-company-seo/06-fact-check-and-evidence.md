# 06 — Fact-Check and Evidence

**Checked:** 4 December 2026. The appendix below holds the research evidence table (sources opened or seen as search snippets, with confidence). Sections 1–5 are the decisions taken from it.

## 1. Claims on the live page

| Live claim | Verdict | Action |
|---|---|---|
| Single protocol $80K–$180K; suite $300K–$500K (featured answer) | Conflicts with the page's own FAQ and the cost guide | Replaced by the cost-guide table |
| $120K–$260K; suite $400K–$680K (FAQ) | Plausible agency quote; no independent source | Suite figure kept (matches cost guide); single-protocol figures replaced by per-type ranges |
| "Chainlink TWAP with circuit breakers" | Wrong terminology: Chainlink Data Feeds are aggregated reference prices; TWAPs are on-chain pool averages. Chainlink did launch niche TWAP feeds in July 2026 | Rewritten: feeds for collateral, pull oracles for perps, TWAP as a sanity check |
| "Automated harvesting (Chainlink Automation)" | Outdated: v1.x deprecated 30 Jun 2026, v2.1 31 Jul 2026 | Replaced with CRE workflows, Gelato or self-run keepers |
| ERC-4626 vaults | Accurate: Final standard | Kept, with inflation-attack protection (Resupply) |
| "Death spiral stress test at −70%" | No industry standard found | Reworded as stress scenarios; no number |
| 3-of-5 multisig, 48h+ timelock | Recognized practice | Generalized to "commonly 24–72 hours" with sources |
| "GLP-style multi-asset pool" | Outdated: GMX v1/GLP exploited July 2025 and retired; v2 uses GM pools and GLV vaults | Updated |
| "dYdX-style order book" | Still meaningful, but requires an app-chain | Reframed in the chain table |
| Uniswap V3 concentrated liquidity; Curve StableSwap; Balancer weighted pools | Patterns accurate; Curve code is all rights reserved | License table added; Curve as clean-room only |
| Template: OpenZeppelin Defender | Discontinued (sign-ups closed June 2025, shutdown July 2026) | Removed |
| Template: Build 3–8 weeks | Contradicts the cost guide (16–36 weeks) | Removed |

## 2. Claims on the new page

| Claim | Source | Confidence |
|---|---|---|
| About $63B in DeFi on 4 Dec 2026, down from about $117B a year earlier; peak $177B Nov 2021 | DefiLlama API (B1) | High (methodology-dependent; site toggles can show ~$80B) |
| Ethereum about 55% of TVL | DefiLlama API (B2) | High |
| Lending about $41B (Aave V3, Morpho); liquid staking about $37B (Lido) | DefiLlama API, own aggregation (B5) | Medium |
| DEXs about $249B in 30 days; Uniswap v4 second at $25.9B | DefiLlama API (B6) | High |
| Perp DEXs about $7.9T in 2025 | Cointelegraph citing DefiLlama (B7) | Medium |
| License table: Uniswap v3 GPL; v4 core BUSL to 15 Jun 2027 then MIT; Aave V3 BUSL with grant, MIT by 6 Mar 2027; Aave V4 test-only; Curve all rights reserved; Balancer v3 GPL-3.0; EIP-4626 Final | GitHub LICENSE files, aave.com, eips.ethereum.org (B29–B32, B35, D8) | High |
| Cetus ~$223M (May 2025), overflow check | Dedaub, The Block (B9) | High |
| Resupply ~$9.6M (Jun 2025), empty-vault donation attack, ~1.5h after launch | Ackee, BlockSec (B12) | High |
| GMX v1 ~$42M (Jul 2025), re-entrancy on GLP pricing | The Block, BlockSec (B11) | High |
| Balancer v2 ~$95M–$128M (Nov 2025), rounding direction | Trail of Bits (B10) | High |
| Drift ~$280M (Apr 2026), admin takeover through pre-signed multisig approvals obtained by social engineering | The Block (B16, D7) | High (amount varies $280–295M). The "2-of-5, no timelock" detail was removed in a later check: single low-quality source |
| Kelp DAO ~$292M (Apr 2026), single-verifier bridge | CoinDesk, Halborn (B17, D6) | High |
| Tectonic ~$120M borrowed (Aug 2026), pumped collateral | The Block (B18) | Medium-High. Not linked on the page; stated without a citation |
| Cork ~$12M and Bunni $8.4M from hook code, not v4 core | Trail of Bits (B15) | High |
| 2025 accounting errors ~$401M of ~$826M; 2026 bridges $703M, access control $371M, keys $325M, oracle/flash-loan ~$80M | DefiLlama hacks API, own aggregation (B19) | Medium (DefiLlama's classification) |
| Gauntlet agent-based parameter tuning | Gauntlet methodology (B37) | Medium |
| Pyth confidence-interval guidance | Pyth docs (B27) | Medium-High |
| TimelockController purpose | OpenZeppelin docs | High |
| Trail of Bits: move upgrades behind timelocks or immutability | Trail of Bits (B39) | Medium-High |
| Solana audits 25–40% more; most DeFi audits $25K–$100K; re-audit $5K–$20K | Sherlock (verified for the startups package) | Medium (vendor) |
| Immunefi programs commonly pay 10% of funds at risk for criticals, with a cap and minimum | Immunefi's own program page (fixed in review; the old "Immunefi Standard" URL returns 404) | Medium-High |
| Code4rena wind-down May 2026; Sherlock and Cantina continue | The Block (B21) | High |
| Certora prover open source since Feb 2025 | Certora (B22) | High |
| SEAL Safe Harbor | SEAL (B24) | Medium; no adopter count used |
| SEC staff statement 13 Apr 2026 on covered user interfaces, 5 years, conditions | SEC (D1) | High |
| SEC staff on protocol staking (May 2025) and liquid staking (Aug 2025) | SEC (B48) | High |
| SEC/CFTC March 2026 categories; CLARITY Act stalled Sep 2026 | Verified for the startups package | High |
| CFTC 29 May 2026 order and policy statement | CFTC release 9242-26 (D3) | High |
| CFTC chair: on-chain perps for US retail need a registered exchange or partner | The Block (B52) | Medium-High (secondary) |
| Ooki DAO judgment 2023 | CFTC (B53) | High |
| Van Loon (5th Cir., Nov 2024); Treasury delisting Mar 2025 | Court opinion, Treasury (B45) | High |
| Storm convicted Aug 2025 on the money-transmitting count; retrial April 2027 | The Block (B46) | High as of Aug 2026; later docket not checked |
| IRS DeFi broker rule repealed 10 Apr 2025 under the CRA | House Ways and Means (B43) | High |
| GENIUS Act effective 18 Jan 2027 | Verified for the startups package | High |
| Prices in the cost table | `/cost/defi-development-cost` (company ranges, reviewed Dec 2026) | Company estimate, not market data |

## 3. Claims considered and not used

| Claim | Reason |
|---|---|
| SEC "Innovation Exemption" (17 Sep 2026) as DeFi relief | Limited to tokenized NMS stock on permissioned venues (D2) |
| TRM "32 price-manipulation exploits in 2026 vs 12 in 2025" | The 2025 comparison is not on TRM's page (D4) |
| Ostium ~$18M oracle-signer compromise | Cause is the leading account, not a confirmed post-mortem (D5) |
| Binance "$6.36B" entry in the DefiLlama hacks list | Not verified elsewhere and not DeFi |
| "About 80% of Ethereum DeFi transactions bypass the public mempool" | No methodology (B38) |
| Base vs Solana TVL ranking | Sources disagree by methodology; the page says neither leads |
| Hyperliquid share of perp volume | Ranges 30%–70% by tracker |
| Chaos Labs leaving Aave (Apr 2026) | True but not needed |
| `md-services.js` case study ($14M TVL, 6.8% yield) | Unverified |
| Site figures "$3.8B/year" and "$6B" losses | Unsourced (file 05 §3) |

## 4. Company claims ([CONFIRM])

1. "Building blockchain systems since 2014" and "1,000+ projects"; no named DeFi client on the site.
2. "Mutual NDA before the first call."
3. The CAPITAL method: name, stages, outputs and week ranges.
4. Scope and pricing of post-launch risk management (FAQ 12).

The cost table is the company's own range from the cost guide; it should match current quotes.

## 5. Claims to avoid

- Any total "lost to DeFi hacks" figure without a date, source and scope (DeFi vs all crypto, CEX included or not).
- "Audited" as a guarantee; audits cover a frozen commit and its scope only.
- Calling SEC staff statements "rules" or "exemptions".
- Describing Uniswap v4 or Aave V3/V4 as open source before their change dates.
- Naming any protocol as a client without written permission.
- "Death spiral at −70%" as a standard.

---

# Evidence appendix (research agent output, 4 December 2026)

Legend: **Opened** means the page or API was fetched and read. **Snippet** means search-result summary only. Confidence: H, M or L.
Already verified elsewhere and not redone here: Sherlock 2026 audit pricing, CertiK H1 2026, Chainalysis 2025 >$3.4B, Immunefi Apr 2026, SEC/CFTC joint interpretation 17 Mar 2026, SEC proposed Regulation Crypto Assets 18 Aug 2026, CLARITY cloture failure 15 Sep 2026, GENIUS effective 18 Jan 2027, OpenZeppelin Defender sunset.

---

## Appendix A. Verdicts on current-page claims

### A1. Prices: "$80k–$180k single protocol; $300k–$500k full suite"; FAQ "$120k–$260k incl. economics + audit; suite $400k–$680k"
**Verdict: Plausible as an agency quote, but no independent source supports these exact bands. The two sets of figures also contradict each other: the hero says $80–180k and the FAQ says $120–260k, and the suite figures are $300–500k versus $400–680k.** Use one set of bands and present it as "our typical engagements", not as market data.
- Vendor blogs from 2025–2026 are spread widely. Simple AMM DEX: $50k–$100k over 14–20 weeks. Mid-complexity lending: $100k–$200k over 20–32 weeks. Complex lending or derivatives: $200k–$500k+. Compound-style lending or simple AMM: $80k–$200k. MVP DEX "from $20k" (snippets: debutinfotech, merehead, solulab, purrweb and others; all are sellers, so Low/Med confidence).
- SoluLab (2 May 2025, opened) adds up to only about $35k–$93k for a basic DEX build. The low end of the market is clone or fork work.
- Audit line items (Zealynx, 27 Apr 2026, opened): standard DeFi primitive of 1–3k LOC, $20k–$60k over 1–2 weeks. "Most non-trivial DeFi protocols pay $40k–$100k for a serious initial audit" plus 20–30% for re-audit. Complex or cross-chain: $100k–$500k+. This is consistent with the Sherlock $25k–$100k figure verified earlier.
- Recommendation: keep "$120k–$260k single protocol incl. modeling + one audit" and "$400k+ multi-protocol suite", with the drivers listed. Note that the audit is often $40k–$100k+ of that total. Describe the bands as the agency's own estimates.

### A2. "Oracle integration (Chainlink TWAP with circuit breakers)"
**Verdict: Inaccurate terminology for 2025 and earlier context; partly accurate now, but misleading.** Standard Chainlink Data Feeds are push-based, aggregated off-chain market prices from a DON, updated on deviation or heartbeat. They are not TWAPs; Chainlink's own education hub calls them VWAP-based. "TWAP oracle" conventionally means an on-chain AMM time-weighted price, such as the Uniswap v3 oracle. Chainlink did launch **TWAP feeds on mainnet on 31 Jul 2026** (30s and 60s windows, delivered via Data Streams; first adopter Polymarket). Those are niche settlement feeds, not the standard lending or perps setup. Perps typically use **Chainlink Data Streams** (pull-based, sub-second, verified on-chain; used by GMX, Jupiter and others) or **Pyth** (pull, about 400 ms, confidence intervals).
- Suggested wording: "Oracle integration: Chainlink Data Feeds or Data Streams, Pyth or RedStone, with an on-chain TWAP as a sanity check, plus staleness, deviation and circuit-breaker guards."

### A3. "Automated harvesting (Chainlink Automation)"; "ERC-4626 compliant vaults"
**Verdict: The Chainlink Automation claim is OUTDATED and must change. ERC-4626 is accurate.**
- Chainlink docs: "Chainlink Automation v1.x has been deprecated as of June 30, 2026, and v2.1 ... as of July 31, 2026 (testnet: June 24, 2026)". The page was last updated 2026-05-25. chain.link/automation now 301-redirects to the "Migrate from Chainlink Automation to Chainlink CRE" guide. Replace with "keeper automation (Chainlink CRE workflows, Gelato, or self-run keepers)".
- EIP-4626 status is **Final** (created 2021-12-22) and it is the de facto vault standard. Add a caveat on the first-depositor, donation or inflation attack: the Resupply exploit, Jun 2025, $9.6M, hit an empty ERC-4626 vault. Use OpenZeppelin's virtual-shares/offset mitigation or seed deposits.

### A4. "Death spiral stress test at -70% token price"; "Multi-sig (3-of-5) admin with timelock (48+ hours)"
**Verdict: The multisig and timelock claim is recognized practice. The "-70% death spiral test" is not a named industry standard.**
- Stress testing: the recognized practice is agent-based and Monte Carlo simulation of severe shocks, liquidation cascades and liquidity drying up (Gauntlet methodology: borrower, lender, liquidator and oracle agents, CMA-ES parameter tuning; Chaos Labs: Monte Carlo and agent-based tail-event simulation; an arXiv 2211.08870 multi-asset ABM for lending). No source sets -70% as a benchmark. Rephrase as "stress scenarios including 50–90% collateral or token drawdowns, liquidity withdrawal and oracle delay". Terra/UST (May 2022) is the canonical death-spiral case.
- Multisig plus timelock: widely recommended (Trail of Bits, "Maturing your smart contracts beyond private key risk", 25 Jun 2025; OpenZeppelin security council best practices; L2BEAT Stage 2 needs a 30-day exit window). A 24–72h delay is the common range in guides, so "48h+" is defensible. Strong real-world evidence: **Drift (1 Apr 2026, ~$280–295M)** reportedly ran a 2/5 multisig with **no timelock** after a migration, and attackers used durable nonces and pre-signed transactions after a months-long social-engineering campaign. Kelp (18 Apr 2026, ~$292M) used a 1-of-1 DVN verifier configuration.

### A5. AMM and perps design references
- **"Uniswap V3-style concentrated liquidity"**: still accurate as a design pattern. Uniswap v3 Core BUSL had a Change Date of "the earlier of 2023-04-01 or ..." with Change License **GPL-2.0-or-later** (LICENSE file, opened via GitHub API). It is free to fork now. **Uniswap v4** launched 31 Jan 2025 with hooks and singleton PoolManager across 10–12 chains. v4-core is **BUSL-1.1 (Licensor: Universal Navigation Inc.), Change Date "the earlier of 2027-06-15 or a date specified at [ENS]", Change License: MIT** (opened). Building on v4 through hooks is permitted; forking v4-core for production needs a license or a governance grant until June 2027. DefiLlama 30-day DEX volume (4 Dec 2026, API): Uniswap V3 $32.3B, Uniswap V4 $25.9B. v4 is now a top-two venue, so the page should mention v4 hooks.
- **"Curve Stableswap"**: the pattern is accurate, but the **licensing risk is under-stated**. curvefi/stableswap-ng LICENSE reads "(c) Swiss Stake AG, 2020-2026 ... no license, right of reproduction or distribution or other right ... is granted". All rights are reserved. Curve publicly accused PancakeSwap of unlicensed StableSwap use in Mar 2026. Say "StableSwap-invariant pools (clean-room or licensed)".
- **"Balancer weighted pools"**: accurate. Balancer v3 monorepo is GPL-3.0 (GitHub API). The Nov 2025 exploit hit v2 Composable Stable Pools; weighted pools and v3 were unaffected.
- **"GLP-style multi-asset pools"**: **outdated**. GMX v1/GLP was exploited on 9 Jul 2025 (~$42M, re-entrancy that let the attacker manipulate GLP pricing through globalShortAveragePrice; funds mostly returned for a 10% bounty; $44M distribution plan) and has been wound down. GMX v2 uses isolated **GM pools** and **GLV vaults**. Say "GLP/GM-style LP-as-counterparty pools", or reference GM and GLV.
- **"dYdX-style order book perps"**: still meaningful. dYdX v4 is its own Cosmos-SDK L1 with an in-memory validator order book and on-chain settlement. The H1 2026 Foundation report shows $406B volume since chain launch. The dominant reference is now **Hyperliquid** (its own L1, HyperCore order book). Use "Hyperliquid/dYdX-style on-chain order book" and note that it needs an appchain or high-performance chain.
- **Aave v3 license**: BUSL-1.1 with an Additional Use Grant, "Converts to the MIT License by March 6, 2027". Aave V4 is under BUSL from Aave Labs and converts to MIT five years after V4 Ethereum deployment (aave.com code-licensing page, opened). Aave V2 is AGPL.

---

## Appendix B. Evidence table

| # | Claim (as it should be written) | URL | Publisher | Pub date | Accessed | Opened/Snippet | Conf |
|---|---|---|---|---|---|---|---|
| 1 | Total DeFi TVL is about $63B on DefiLlama's default chain-sum methodology, down from about $117B a year earlier (4 Dec 2025) and $110.9B on 1 Jan 2026. The all-time high was $177.3B on 9 Nov 2021. | https://api.llama.fi/v2/historicalChainTvl | DefiLlama | live | 4 Dec 2026 | Opened (API) | H (methodology-dependent; the website toggles can show about $80B) |
| 2 | Ethereum holds about 55% of DeFi TVL ($34.8B). Next are Solana $4.5B (7.0%), Base $4.2B (6.6%), Tron $4.0B, BSC $3.9B, Hyperliquid L1 $2.3B (3.5%) and Arbitrum $1.1B (1.8%). | https://api.llama.fi/v2/chains | DefiLlama | live | 4 Dec 2026 | Opened (API) | H |
| 3 | Crypto Briefing reports Base passed Solana in DeFi TVL around 10 Oct 2026. Base was about $5.66B and Solana about $4.99B on 10 Nov 2026. (Snapshots differ; the API on 4 Dec shows Solana slightly ahead.) | https://cryptobriefing.com/base-surpasses-solana-second-largest-defi-chain/ | Crypto Briefing | Nov 2026 | 4 Dec 2026 | Snippet | M |
| 4 | Base (46.6%) and Arbitrum (30.9%) dominate L2 DeFi TVL. | https://www.theblock.co/post/383329/2026-layer-2-outlook | The Block | 23 Dec 2025 | 4 Dec 2026 | Snippet | M |
| 5 | Largest DeFi categories by TVL: lending about $41B (Aave V3 $14.0B, Morpho Blue $8.8B, SparkLend $3.0B), liquid staking about $37B (Lido $15.5B), DEXs about $10B, basis trading about $7.4B (Ethena USDe $4.7B), risk curators about $8.5B (Sentora, Steakhouse, Gauntlet). | https://api.llama.fi/protocols | DefiLlama | live | 4 Dec 2026 | Opened (API, own aggregation) | M |
| 6 | DEX spot volume: about $249B in the last 30 days and about $3.2T over the trailing 12 months. Top venues by 30-day volume: Uniswap V3 $32.3B, Uniswap V4 $25.9B, Aerodrome Slipstream $24.0B, PancakeSwap V3 $19.4B. | https://api.llama.fi/overview/dexs | DefiLlama | live | 4 Dec 2026 | Opened (API) | H (note: DefiLlama's dex list now includes Kalshi; exclude it when citing) |
| 7 | Perp DEX volume was about $7.9T in 2025, with cumulative volume of about $12.09T by year-end. October 2025 peaked near $1.4T. | https://cointelegraph.com/news/perpetuals-dex-volume-2025-onchain-derivatives-growth | Cointelegraph (DefiLlama data) | Jan 2026 | 4 Dec 2026 | Snippet | M |
| 8 | Hyperliquid's share of all perp volume (vs CEXs) hit a record 6.63% in May 2026. Its share of perp-DEX volume ranges from about 30% to 70% depending on the tracker and peer set. | https://www.theblock.co/news/markets/2026-06-03-hyperliquid-record-share-global-perps-market-hip-3-tops-62-billion-monthly-volume-403384 | The Block | 3 Jun 2026 | 4 Dec 2026 | Snippet | M |
| 9 | Cetus (Sui CLMM DEX) lost about $223M on 22 May 2025 to a flawed overflow check (checked_shlw in the integer-mate library). About $162M was frozen by Sui validators. Prior audits had missed it. | https://dedaub.com/blog/the-cetus-amm-200m-hack-how-a-flawed-overflow-check-led-to-catastrophic-loss/ | Dedaub; also The Block 27 May 2025 | May–Jun 2025 | 4 Dec 2026 | Snippet | H |
| 10 | Balancer v2 Composable Stable Pools were exploited on 3 Nov 2025 through a rounding-direction error in exact-out swaps compounded by batch swaps. Estimates range from $94.8M (Balancer post-mortem) to $128M (Check Point, DefiLlama). v3 and weighted pools were unaffected. | https://blog.trailofbits.com/2025/11/07/balancer-hack-analysis-and-guidance-for-the-defi-ecosystem/ ; https://medium.com/balancer-protocol/nov-3-exploit-post-mortem-51dcbeb6b020 | Trail of Bits; Balancer | 7 Nov 2025; Nov 2025 | 4 Dec 2026 | Snippet (Medium 403) | H |
| 11 | GMX v1 lost about $42M on 9 Jul 2025 to cross-contract re-entrancy that manipulated globalShortAveragePrice and the GLP price. Most funds were returned under a 10% bounty, and a $44M distribution plan followed. GMX v2 was unaffected. | https://www.theblock.co/post/361806/hacker-drains-42-million-from-decentralized-perpetual-exchange-gmx | The Block; BlockSec | 9 Jul 2025 | 4 Dec 2026 | Snippet | H |
| 12 | Resupply lost about $9.6M on 26 Jun 2025, about 1.5 hours after a new market launched, through an ERC-4626 donation or inflation attack on an empty vault that rounded the exchange rate to zero. | https://ackee.xyz/blog/resupply-hack-analysis/ ; https://blocksec.com/blog/in-depth-analysis-and-reflections-on-the-resupply-protocol-attack-incident | Ackee; BlockSec | Jun–Jul 2025 | 4 Dec 2026 | Snippet | H |
| 13 | KiloEx (perp DEX) lost about $7.5M on 14 Apr 2025 to oracle manipulation. The price-update path checked only the intermediate caller, not the origin. Funds were later returned. | https://www.theblock.co/post/350807/kiloex-hacker-legal-pursuit | The Block; Halborn | Apr 2025 | 4 Dec 2026 | Snippet | H |
| 14 | Abracadabra lost about $13M on 25 Mar 2025 through a state-tracking or liquidation-logic flaw in cauldrons that used GMX GM tokens as collateral. A further $1.7M was lost in Oct 2025 through cook() logic that bypassed the solvency check. | https://www.theblock.co/post/348059/... ; https://www.halborn.com/blog/post/explained-the-abracadabra-hack-october-2025 | The Block; Halborn | Mar 2025; Oct 2025 | 4 Dec 2026 | Snippet | M |
| 15 | Cork Protocol lost about $11–12M on 28 May 2025 because a Uniswap v4 hook's beforeSwap lacked onlyPoolManager. Bunni lost $8.4M in Sep 2025 to a rounding error in hook accounting. Trail of Bits: neither came from v4 core; both came from hook code. | https://blog.trailofbits.com/2026/07/30/building-secure-uniswap-v4-hooks/ | Trail of Bits | 30 Jul 2026 | 4 Dec 2026 | Opened | H |
| 16 | Drift (Solana perps) lost about $280M on 1 Apr 2026 when the attacker seized admin through durable-nonce pre-signed multisig transactions after a months-long social-engineering campaign attributed to DPRK. Reports say the multisig was 2/5 with no timelock. DefiLlama classes it as "Proxy Upgrade Hijack", $295M. | https://www.theblock.co/post/396183/drift-280m-exploit-zachxbt-circle ; https://www.theblock.co/post/396361 | The Block | 2–5 Apr 2026 | 4 Dec 2026 | Snippet | H (amount varies $280–295M) |
| 17 | Kelp DAO lost about $292M of rsETH (116,500 rsETH) on 18 Apr 2026 through a LayerZero bridge with a 1-of-1 DVN verifier configuration. Preliminarily attributed to Lazarus. Arbitrum's Security Council froze about $71M. | https://www.coindesk.com/tech/2026/04/19/2026-s-biggest-crypto-exploit-kelp-dao-hit-for-usd292-million-with-wrapped-ether-stranded-across-20-chains ; https://halborn.com/blog/post/explained-the-kelp-dao-hack-april-2026 | CoinDesk; Halborn | 19 Apr 2026 | 4 Dec 2026 | Snippet | H |
| 18 | Tectonic (Cronos lending) suffered an economic exploit on 30 Aug 2026. TONIC collateral was pumped about 100x, and about $120.4M was borrowed across nine markets. The chain was rolled back, and about $9.2M remains unrecovered. Root cause: weak collateral risk controls. | https://theblock.co/news/ecosystems/2026-09-08-cronos-post-mortem-413724 | The Block | 8 Sep 2026 | 4 Dec 2026 | Snippet | M-H |
| 19 | DefiLlama hacks dataset, non-CEX: 2025 had 136 incidents and about $826M. Top classes by value: token and share accounting (rounding, arithmetic) $401M, access control $131M, key compromise $125M. 2026 year to date has 374 incidents and about $2.04B: bridge or cross-chain $703M, access control $371M, key compromise $325M, accounting $264M. Oracle, flash-loan and price-manipulation incidents were about $34M (2025) and about $80M (2026). | https://api.llama.fi/hacks | DefiLlama | live | 4 Dec 2026 | Opened (API, own aggregation) | M (classification is DefiLlama's) |
| 20 | Immunefi H1 2026: about $972M lost across 207 incidents. TRM attributes about $643M (about 66%) to DPRK. | https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion | TRM Labs | Jul 2026 | 4 Dec 2026 | Snippet | M |
| 21 | Code4rena announced a wind-down on 13 May 2026. Immunefi took over its bug-bounty clients. Sherlock and Cantina continue running contests. | https://www.theblock.co/post/401179 | The Block | 13 May 2026 | 4 Dec 2026 | Snippet | H |
| 22 | Certora open-sourced the Certora Prover under GPL-3.0 on 24 Feb 2025. It covers EVM, Solana sBPF and Stellar WASM. | https://certora.com/blog/certora-goes-open-source | Certora | 24 Feb 2025 | 4 Dec 2026 | Snippet | H |
| 23 | **Superseded in review:** this URL now returns 404. The page cites Immunefi's own program page instead (https://immunefi.com/bug-bounty/immunefi/information/: critical smart contract reward 10% of funds affected, with a cap and a minimum). Original note: the Immunefi Standard requires scaling critical rewards to pay at least 10% of funds at risk. Primacy of Impact applies to critical smart-contract impacts. | https://immunefi.com/blog/expert-insights/immunefi-standard/ | Immunefi | n/d | 4 Dec 2026 | Snippet | M-H |
| 24 | SEAL Whitehat Safe Harbor: SEAL cites "$68B+ in assets" and "20+ protocols" (Uniswap, Pendle, PancakeSwap, Balancer, Silo, zkSync, Lido and others). Adoption needs a governance vote and on-chain registration, and can be done through Immunefi. As of 1 Oct 2025, 14 DeFi protocols with about $20B TVL had adopted it. | https://frameworks.securityalliance.org/safe-harbor ; https://cointelegraph.com/news/white-hat-hackers-saved-billions-crypto-seal-safe-harbor | SEAL; Cointelegraph | n/d; Oct 2025 | 4 Dec 2026 | Snippet | M |
| 25 | Chainlink Automation v1.x was deprecated on 30 Jun 2026 and v2.1 on 31 Jul 2026. The migration path is Chainlink Runtime Environment (CRE) workflows. Chainlink Functions sunset on 30 Jun 2026. | https://docs.chain.link/cre/reference/cla-migration-ts | Chainlink | last updated 25 May 2026 | 4 Dec 2026 | Opened (.md) | H |
| 26 | Chainlink Data Streams is a pull-based, low-latency oracle verified on-chain, used by perps venues such as GMX, Jupiter and Kamino. Chainlink TWAP feeds (30s and 60s) launched on mainnet on 31 Jul 2026 through Data Streams. | https://docs.chain.link/data-streams ; https://cryptobriefing.com/chainlink-twap-mainnet-feeds-launch | Chainlink; Crypto Briefing | live; Jul–Aug 2026 | 4 Dec 2026 | Snippet | H / M |
| 27 | Pyth Core is a pull oracle with about 400 ms updates and a confidence interval on every price. Pyth's docs recommend using the lower bound for collateral and the upper bound for debt, and pausing when conf/price exceeds a threshold. | https://docs.pyth.network/price-feeds/best-practices | Pyth | live | 4 Dec 2026 | Snippet | M-H |
| 28 | Uniswap v4 went live on 31 Jan 2025 with hooks and a singleton PoolManager on about 10–12 chains. | https://blog.uniswap.org/uniswap-v4-is-here | Uniswap Labs | 31 Jan 2025 | 4 Dec 2026 | Snippet | H |
| 29 | Uniswap v4-core is BUSL-1.1 (Universal Navigation Inc.); Change Date is the earlier of 15 Jun 2027 or a governance-set date; Change License is MIT. Uniswap v3-core BUSL had a Change Date of the earlier of 1 Apr 2023; Change License is GPL-2.0-or-later. | https://github.com/Uniswap/v4-core/tree/main/licenses ; https://github.com/Uniswap/v3-core/blob/main/LICENSE | Uniswap (GitHub) | 2023/2024 | 4 Dec 2026 | Opened (GitHub API) | H |
| 30 | Aave V3 is BUSL-1.1 with an Additional Use Grant and "Converts to the MIT License by March 6, 2027". Aave V4 is BUSL and converts to MIT five years after Ethereum deployment. Aave V2 is AGPL. | https://aave.com/docs/resources/code-licensing | Aave | live | 4 Dec 2026 | Opened | H |
| 31 | Curve stableswap-ng: "(c) Swiss Stake AG, 2020-2026", all rights reserved, no license granted. | https://github.com/curvefi/stableswap-ng/blob/main/LICENSE | Curve (GitHub) | 2026 | 4 Dec 2026 | Opened | H |
| 32 | Balancer v3 monorepo is licensed GPL-3.0. | https://github.com/balancer/balancer-v3-monorepo | Balancer (GitHub API) | live | 4 Dec 2026 | Opened (API) | H |
| 33 | GMX v2 liquidity uses isolated GM pools and GLV vaults that rebalance across GM pools. GLP (v1) is retired. | https://docs.gmx.io/docs/providing-liquidity/v2 | GMX | live | 4 Dec 2026 | Snippet | M-H |
| 34 | dYdX v4 runs on its own Cosmos-SDK chain with validators holding an in-memory order book and on-chain settlement. Volume is $406B since chain launch (H1 2026 report). | https://www.dydx.foundation/blog/dydx-ecosystem-report-h1-2026 | dYdX Foundation | Aug 2026 | 4 Dec 2026 | Snippet | M |
| 35 | EIP-4626 (Tokenized Vaults) is Final (created 22 Dec 2021). Its security section warns that preview functions are manipulable and not safe as price oracles. | https://eips.ethereum.org/EIPS/eip-4626 | Ethereum EIPs | 2021 | 4 Dec 2026 | Opened | H |
| 36 | Chaos Labs left as Aave's main risk manager on 6 Apr 2026 after a dispute; LlamaRisk and Aave Labs took the risk steward keys. Gauntlet had left Aave on 21–22 Feb 2024 and now operates as a Morpho risk curator. | https://www.theblock.co/post/396458 ; https://www.theblock.co/post/278526 | The Block | 6 Apr 2026; 22 Feb 2024 | 4 Dec 2026 | Snippet | H |
| 37 | Gauntlet's simulations model borrower, lender, liquidator and oracle agents and tune parameters with CMA-ES against severe-shock insolvency. Chaos Labs Edge Risk Oracles push parameter updates (caps, rates) on-chain, and Aave runs dynamic caps on them. | https://medium.com/gauntlet-networks/gauntlets-model-methodology-ea150ff0bafd ; https://chaoslabs.xyz/posts/aave-integrates-chaos-labs-edge-risk-oracles | Gauntlet; Chaos Labs | 2022; 2025 | 4 Dec 2026 | Snippet | M |
| 38 | CoW Protocol batches orders off-chain and settles them as a single transaction (batch auctions). Flashbots Protect is an opt-in private RPC. The often-quoted claim that "about 80% of Ethereum DeFi transactions bypass the public mempool" has no methodology and should not be used. | https://arxiv.org/abs/2505.19708 | arXiv (CoW DAO benchmark) | May 2025 | 4 Dec 2026 | Snippet | M |
| 39 | Trail of Bits recommends that upgrades and admin roles move behind timelocks or immutability, and away from single-key or hot multisig control. | https://blog.trailofbits.com/2025/06/25/maturing-your-smart-contracts-beyond-private-key-risk/ | Trail of Bits | 25 Jun 2025 | 4 Dec 2026 | Snippet | M |
| 40 | Under L2BEAT's Stages framework, Stage 2 requires a 30-day exit window for unwanted upgrades. | https://forum.l2beat.com/t/stages-update-a-high-level-guiding-principle-for-stage-1/338 | L2BEAT | n/d | 4 Dec 2026 | Snippet | M |
| 41 | Audit timelines (Zealynx): a standard primitive of 1–3k LOC takes 1–2 weeks and costs $20–60k. Serious initial audits usually run $40–100k plus 20–30% for re-audit. A full audit cycle takes 4–8 weeks for medium complexity. | https://www.zealynx.io/blogs/audit-timeline | Zealynx | 27 Apr 2026 | 4 Dec 2026 | Opened | M (vendor) |
| 42 | Vendor build-time estimates: simple AMM DEX 14–20 weeks; mid lending 20–32 weeks; "practical launch 6–12+ months". Typical core team: 2–5 senior Solidity or Rust engineers, plus front-end, DevOps, security and PM. | https://www.debutinfotech.com/blog/defi-development-cost (403); https://velog.io/@alexeimartin/DeFi-Protocol-Development-Guide-What-Every-Builder-Needs-to-Know-in-2026 | Vendors | 2025–2026 | 4 Dec 2026 | Snippet | L |
| 43 | President Trump signed H.J.Res.25 on 10 Apr 2025, nullifying the IRS DeFi broker rule under the Congressional Review Act. It was the first crypto bill signed into law, and under the CRA the IRS cannot reissue a substantially similar rule. | https://waysandmeans.house.gov/2025/04/10/president-trump-signs-ways-means-resolution-overturning-biden-administrations-burdensome-irs-defi-broker-rule | House Ways & Means | 10 Apr 2025 | 4 Dec 2026 | Snippet | H |
| 44 | N.D. Tex. vacated the SEC "dealer rule" (Rules 3a5-4 and 3a44-2) on 21 Nov 2024. The SEC voluntarily dismissed its appeal on 20 Feb 2025. | https://www.theblock.co/post/342370 | The Block | 20 Feb 2025 | 4 Dec 2026 | Snippet | H |
| 45 | Van Loon v. Treasury (5th Cir., 26 Nov 2024): immutable Tornado Cash smart contracts are not "property" under IEEPA. Treasury delisted Tornado Cash on 21 Mar 2025 "in its discretion". | https://www.ca5.uscourts.gov/Opinions/pub/23/23-50669-CV0.pdf ; https://home.treasury.gov/news/press-releases/sb0057 | 5th Cir.; US Treasury | 26 Nov 2024; 21 Mar 2025 | 4 Dec 2026 | Snippet | H |
| 46 | On 6 Aug 2025 a jury convicted Roman Storm of conspiracy to operate an unlicensed money-transmitting business and deadlocked on the money-laundering and IEEPA counts. A Rule 29 motion was argued on 9 Apr 2026 and was still pending at last report. The retrial was moved to 26 Apr 2027 (order of 25 Aug 2026). No sentencing date has been set. | https://theblock.co/news/regulation/2026-08-26-tornado-cash-roman-storm-retrial-april-2027-412761 | The Block | 26 Aug 2026 | 4 Dec 2026 | Snippet | H (status after Aug 2026 not confirmed) |
| 47 | DOJ memo "Ending Regulation by Prosecution" (DAG Todd Blanche, 7 Apr 2025): DOJ "is not a digital assets regulator". It deprioritizes charging regulatory violations, including unlicensed money transmission absent willfulness, and disbanded NCET. | https://www.cov.com/news-and-insights/insights/2025/04/doj-memo-significantly-narrows-digital-asset-prosecution-priorities | Covington | Apr 2025 | 4 Dec 2026 | Snippet | H |
| 48 | SEC Corp Fin staff statements: protocol staking (29 May 2025), not securities transactions. Liquid staking (5 Aug 2025): liquid staking activities and receipt tokens are not offers or sales of securities, unless the deposited assets are part of an investment contract. These are staff views, not rules. | https://www.sec.gov/newsroom/speeches-statements/corpfin-certain-liquid-staking-activities-080525 | SEC | 5 Aug 2025 | 4 Dec 2026 | Opened | H |
| 49 | Uniswap Labs said on 25 Feb 2025 that the SEC closed its investigation with no enforcement action (a Wells notice had been issued in Apr 2024). | https://blog.uniswap.org/a-win-for-defi | Uniswap Labs | 25 Feb 2025 | 4 Dec 2026 | Snippet | H |
| 50 | On 13 Apr 2026 SEC Trading & Markets staff stated that operators of certain non-custodial "covered user interfaces" for crypto asset securities need not register as broker-dealers, for 5 years (to Apr 2031), subject to conditions. | https://www.wilmerhale.com/en/insights/client-alerts/20260417-sec-staff-issues-broker-dealer-registration-guidance-for-certain-user-interfaces | WilmerHale | 17 Apr 2026 | 4 Dec 2026 | Snippet | H |
| 51 | On 17 Sep 2026 the SEC issued an "Innovation Exemption" order (Exchange Act §36) granting temporary conditional relief for on-chain trading of tokenized securities, including AMM-based systems. | https://www.cooley.com/news/insight/2026/2026-09-22-permission-to-innovate-sec-carves-out-path-for-on-chain-stock-trading | Cooley | 22 Sep 2026 | 4 Dec 2026 | Snippet | M-H |
| 52 | On 29 May 2026 the CFTC brought perpetuals onshore with an order approving Kalshi BTC perps, a policy statement treating perps as futures, a no-action letter (Coinbase/Deribit) and a staff advisory. CME sued, and the case was stayed on 9 Jul 2026. Chair Selig said on-chain perps serving US retail must register as or partner with a DCM. Backpack became the first blockchain-based DCM/DCO on 16 Nov 2026. | https://www.theblock.co/news/regulation/2026-05-29-cftc-opens-door-for-crypto-perpetual-future-contracts-in-us-as-coinbase-kalshi-move-forward-403040 ; https://cryptobriefing.com/cftc-selig-onchain-perpetual-futures-registration/ | The Block; Crypto Briefing | 29 May 2026; Nov 2026 | 4 Dec 2026 | Snippet | H / M (Backpack fact single-source) |
| 53 | CFTC v. Ooki DAO (N.D. Cal., Judge Orrick): default judgment on 8 Jun 2023 holding that a DAO is a "person" under the CEA. The CFTC was awarded a $643,542 penalty, trading and registration bans, and a website shutdown. | https://www.cftc.gov/PressRoom/PressReleases/8715-23 | CFTC | 9 Jun 2023 | 4 Dec 2026 | Opened | H |

---

## Appendix C. Not verified / not fetched

- **Agency price bands** on the current page: no independent source. Every cost source found is a vendor blog (debutinfotech returned 403 and was not opened). There is no neutral survey of DeFi build costs.
- **"-70% death spiral" as a standard**: no source found. Treat it as the agency's own internal test parameter.
- **Exact chain TVL ranking**: DefiLlama API default (4 Dec) shows Solana $4.47B ahead of Base $4.17B, but Crypto Briefing (Nov 2026) says Base has led since Oct 2026. The difference comes from methodology toggles. Cite as "approximately equal, $4–6B each".
- **Perp DEX volumes for 2026 YTD**: the DefiLlama derivatives API is paywalled. Hyperliquid share figures vary from 30% to 70% by tracker.
- **Balancer post-mortem** (Medium) returned 403. The $94.8M official estimate is from a snippet.
- **Uniswap v4 licensing support article** returned 403. The license terms were verified directly from the GitHub LICENSE file instead.
- **Roman Storm**: no report found of a Rule 29 ruling or sentencing after the 25 Aug 2026 order. Check the SDNY docket (23-cr-430) before publishing.
- **Ongoing Van Loon mootness and Coin Center (11th Cir.) outcome**: not checked.
- **SEAL Safe Harbor current adopter count**: the official registry list was not fetched. "20+ protocols / $68B+" is SEAL's own undated claim.
- **Chainlink Automation**: the docs say the product is deprecated, but whether legacy upkeeps have physically stopped is confirmed only by a third-party dev.to post.
- **Chainalysis 2026 mid-year DeFi-specific share** was not found. Only the wrench-attack preview (6 Aug 2026) surfaced.
- **DefiLlama hack list includes "Binance CEX, 29 Oct 2026, $6.36B, key leaked via infrastructure"**: not verified anywhere else and not DeFi. Do not cite without checking.
- **Flashbots Protect / MEV-protected order-flow share**: no authoritative current figure.
- **Pyth 26 Aug 2026 Core upgrade details**: not opened.
- **Backpack DCM/DCO approval (16 Nov 2026)**: single secondary source.
- **Makina Finance flash-loan exploit**: the date conflicts (Jan 2026 vs 2025). Excluded.

---

## Appendix D. Coordinator follow-up items (verified 4 Dec 2026)

| # | Claim (as it should be written) | URL | Publisher | Pub date | Accessed | Opened/Snippet | Conf |
|---|---|---|---|---|---|---|---|
| D1 | SEC Division of Trading and Markets staff statement, 13 Apr 2026. Staff will not object if providers of "Covered User Interfaces" do not register as broker-dealers. A Covered User Interface is a website, extension or app that converts user-chosen parameters into blockchain commands the user signs from a **self-custodial** wallet. Scope is crypto asset **securities** transactions only. Conditions include no solicitation of specific transactions, compensation limited to "a fixed charge to the user" (no third-party payments or payment for order flow), and no custody or private-key access. Law-firm summaries count 20+ conditions. The statement is "considered withdrawn effective five years from April 13, 2026" (Apr 2031) unless the Commission acts sooner. It is a staff view with no legal force. Comment file is 4-894. | https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized | SEC | 13 Apr 2026 (updated 14 Apr) | 4 Dec 2026 | Opened | H |
| D2 | SEC "Innovation Exemption" (Press Release 2026-90; Order Rel. 34-106402), 17 Sep 2026. **Limited to tokenized NMS stock** traded on permissioned "Tokenized Securities Venues" that use AMM liquidity pools. It gives temporary, conditional relief from the Exchange Act "exchange" definition for these venues and from the "dealer" definition for their liquidity providers. Symbol and volume caps apply. It expires 5 years after publication (about 17 Sep 2031). It does **not** cover non-security crypto assets or DeFi generally, and does not allow primary issuance. Commentators say it does not cover a standalone order book. **Do not describe it as DeFi relief.** | https://www.sec.gov/newsroom/press-releases/2026-90-sec-issues-innovation-exemption-facilitate-trading-tokenized-nms-stock-request-comment ; https://www.sec.gov/files/34-106402-fact-sheet.pdf | SEC | 17 Sep 2026 | 4 Dec 2026 | Opened (press release) | H |
| D3 | CFTC Release 9242-26, 29 May 2026. (a) An **order** lets a DCM (Kalshi) list a perpetual contract on the bitcoin spot price **as a futures contract**. (b) A **policy statement** on listing perpetual contracts says perps on asset classes not covered by the order go through case-by-case review under Reg. 40.3. It was published at 91 FR 33160 on 3 Jun 2026 and is non-binding. The press release says nothing about DeFi or on-chain venues. Secondary sources (Dechert, The Block) add a same-day staff no-action letter (Coinbase/Deribit via FCM) and a 24/7 trading staff advisory. CME sued, and the case was reported stayed on 9 Jul 2026. | https://www.cftc.gov/PressRoom/PressReleases/pr9242-26 ; https://www.federalregister.gov/documents/2026/06/03/2026-11020/policy-statement-concerning-the-listing-of-perpetual-contracts | CFTC; Federal Register | 29 May 2026; 3 Jun 2026 | 4 Dec 2026 | Opened (CFTC release); snippet (FR, NLetter/advisory) | H (order + policy stmt) / M (NAL, advisory) |
| D4 | TRM Labs: "TRM has recorded 32 price-manipulation exploits so far in 2026, more than in any previous year". The blog is dated 31 Aug 2026; TRM's own estimate for Tectonic was about $75M (Cronos later put the borrowing at $120.4M). The **"12 in 2025"** comparison is **not on TRM's page**; it appears only in secondary coverage (Crypto Briefing, KuCoin, Odaily). TRM does not split the 32 by technique, so do not call them all "oracle attacks". | https://www.trmlabs.com/resources/blog/number-of-price-manipulation-attacks-hits-all-time-high-as-usd-75-million-is-stolen-from-tectonic ; https://cryptobriefing.com/trm-labs-record-price-manipulation-exploits-2026/ | TRM Labs; Crypto Briefing | 31 Aug 2026 | 4 Dec 2026 | Opened (TRM); snippet (2025 figure) | H (32) / M (12) |
| D5 | Ostium (Arbitrum RWA perps DEX), 15 Jul 2026. About $18M lost; estimates range from about $11.9M to $23.7–24M. Blockaid says the attacker controlled an **oracle signer private key** and submitted future-dated price reports. Galaxy says the attacker also held a registered keeper (PriceUpKeep forwarder) role, and that such roles should be governance- or timelock-gated. The OLP vault was drained and trading was halted. No final official post-mortem was reported as of the CryptoSlate coverage. | https://decrypt.co/373566/defi-exploit-ostium-oracle-hack ; https://www.galaxy.com/insights/research/ostium-left-an-opening-for-exploiters-and-24m-went-out-the-door ; https://halborn.com/blog/post/explained-the-ostium-hack-july-2026 | Decrypt; Galaxy; Halborn | Jul 2026 | 4 Dec 2026 | Snippet | M-H (cause = leading account, not confirmed post-mortem) |
| D6 | KelpDAO, 18 Apr 2026: see row 17. 116,500 rsETH (about $292M) drained via the LayerZero-based rsETH bridge. Root cause: a **1-of-1 DVN (verifier) configuration** was spoofed or compromised (DefiLlama: "Cross-Chain Message Spoofing"); it was not a bug in LayerZero core. Contracts were paused about 46 minutes later. Lazarus attribution is preliminary. | see row 17 | CoinDesk; Halborn; Galaxy | Apr 2026 | 4 Dec 2026 | Snippet | H |
| D7 | Drift, 1 Apr 2026: see row 16. About $280M (Drift); $285M (PeckShield); $295M (DefiLlama). Root cause: **admin takeover**. The attacker used Solana durable-nonce pre-signed multisig transactions after a roughly 6-month social-engineering and malware campaign against contributors, attributed by Drift with medium-high confidence to DPRK-linked actors. Reports say the multisig was 2/5 with no timelock. It was not a smart-contract logic bug. | see row 16 | The Block | 2–5 Apr 2026 | 4 Dec 2026 | Snippet | H |
| D8 | Licenses, re-confirmed from primary files: **Uniswap v4-core** is BUSL-1.1, Licensor Universal Navigation Inc. Change Date is "The earlier of 2027-06-15 or a date specified at" the ENS record, and Change License is **MIT License** (older press said GPL; the LICENSE file says MIT). **Uniswap v3-core**: BUSL Change Date "The earlier of 2023-04-01 or …", Change License **GPL-2.0-or-later**, so it is now GPL. **Aave V3**: BUSL 1.1 with an Additional Use Grant that bars migrating users or funds away from Aave and bars recent competing forks; "Converts to the MIT License by March 6, 2027". **Aave V4**: Aave Labs BUSL that "permits copying, modification, and use only in test environments" (production needs a waiver or commercial license). It converts to MIT five years after V4 Ethereum mainnet deployment, or earlier by governance. | https://github.com/Uniswap/v4-core/blob/main/licenses/BUSL_LICENSE ; https://github.com/Uniswap/v3-core/blob/main/LICENSE ; https://aave.com/docs/resources/code-licensing | Uniswap (GitHub); Aave | 2021–2026 | 4 Dec 2026 | Opened (GitHub API; Aave page) | H |
