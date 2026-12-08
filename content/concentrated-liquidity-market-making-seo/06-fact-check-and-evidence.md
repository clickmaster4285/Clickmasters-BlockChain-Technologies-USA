# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. 32 unique external URLs on the page (38 links). Status codes with a browser user agent: 22 return 200; 5 sec.gov URLs and 5 theblock.co URLs return 403 to scripted clients (bot protection) and were read with a web fetch tool during research (or, where marked, carried over from the DeFi pillar package of 4 Dec 2026). "V" = page opened and fact read on it; "S" = search extract or secondary report only; "P" = verified in the DeFi pillar package (`content/defi-development-company-seo/06`). Nothing here is legal or investment advice.

## Mechanics and studies

| Claim on page | Source | Status |
|---|---|---|
| v3 ticks are powers of 1.0001 (1 bp); pool stores `sqrtPriceX96` and `liquidity`; fee tiers 0.05/0.30/1% with tick spacing 10/60/200; positions non-fungible, fees not auto-compounded | [Uniswap v3 whitepaper](https://app.uniswap.org/whitepaper-v3.pdf) (March 2021) | V |
| v3 launched May 2021 | JIT post data window "from 5 May 2021"; launch post dated 5 May 2021 | V (JIT post) / S (launch post) |
| 0.01% fee tier, spacing 1, added by governance in late 2021 | Uniswap governance (proposal 9) | S; page says "late 2021" only |
| "capital efficiency gains will max out at 4000x for LPs providing liquidity within a single 0.10% price range"; range orders; NFT positions | [Uniswap blog, 23 Mar 2021](https://blog.uniswap.org/uniswap-v3) | V |
| Capital needed vs full range = 1 − (Pa/Pb)^¼ for a range centred (geometrically) on the price; ±50% ≈ 4x, ±25% ≈ 8x, ±10% ≈ 20x, ±5% ≈ 40x, ±1% ≈ 200x, Pb/Pa = 1.001 ≈ 4,000x | Derived from whitepaper eqs. 6.5–6.6 (x = L/√P, y = L√P); computed 8 Dec 2026 (±x% arithmetic bounds: 4.2, 8.3, 20.4, 40.5, 200.5; 1.001 ratio: 4,002) | V as derivation; labelled "our derivation" on the page. Matches Uniswap's 4,000x |
| v3 core BUSL → GPL-2.0-or-later on 1 Apr 2023 | [v3-core LICENSE](https://github.com/Uniswap/v3-core/blob/main/LICENSE) | V |
| v4 design: singleton, flash accounting, hooks, dynamic fees, native ETH | [Uniswap blog, 13 Jun 2023](https://blog.uniswap.org/uniswap-v4) | V |
| v4 live 31 Jan 2025 on 10 chains | [Uniswap blog](https://blog.uniswap.org/uniswap-v4-is-here) | V |
| v4 core BUSL until 15 Jun 2027, then MIT | v4-core licenses (pillar file 06) | V / P |
| LVR definition; for constant product, LVR/V = σ²/8 | [Milionis, Moallemi, Roughgarden, Zhang, arXiv 2208.06046](https://arxiv.org/abs/2208.06046) (v1 11 Aug 2022) | V |
| 17 pools, 5 May–20 Sep 2021: $199.3m fees, >$260.1m IL, "leaving half (49.5 %) of liquidity providers with negative returns"; commissioned by Bancor | [Loesch et al., arXiv 2111.09192](https://arxiv.org/abs/2111.09192), 17 Nov 2021 | V. Page states it is one period, one set of pools, commissioned |
| am-AMM: auction winner sets fees, LPs gain | [Adams et al., arXiv 2403.03367](https://arxiv.org/abs/2403.03367), 5 Mar 2024 | V |
| JIT: ~$2bn vs >$600bn v3 volume (5 May 2021–18 Jul 2022), ≈0.3%; >95% one account | [Uniswap blog, 9 Sep 2022](https://blog.uniswap.org/jit-liquidity) | V |
| v4 hooks that auction first trade per block (e.g. Sorella Angstrom) | Uniswap Foundation builder update | S. Page states it generically, without naming a project or date |

## Venues

| Claim | Source | Status |
|---|---|---|
| PancakeSwap Infinity supports CLAMM and LBAMM pools with hooks; v3 follows Uniswap v3 | [PancakeSwap docs](https://docs.pancakeswap.finance/trade/pancakeswap-infinity/pool-types/infinity-clamm-and-lbamm); The Defiant (v3 "days after license expiry") | V (docs) / S (v3 date not stated on the page) |
| Aerodrome + Velodrome merged into Aero across seven chains, 21 Oct 2026 | [The Block](https://theblock.co/news/defi/2026-10-21-aerodrome-velodrome-merge-aero-421514) | V (research). Slipstream launch date not stated (no primary source) |
| Vote-escrow gauges pay incentives on Slipstream pools | General ve(3,3) design of Aerodrome/Velodrome | S; stated generically |
| Orca Whirlpools concentrated liquidity on Solana | [Orca docs](https://docs.orca.so/) | V |
| Raydium CLMM: fee tier and initial price permanent | [Raydium docs](https://docs.raydium.io/raydium/pool-creation/creating-a-clmm-pool-and-farm) | V |
| Meteora DLMM: trades in a bin at a single price; variable fee rises with volatility | [Meteora docs](https://docs.meteora.ag/overview/products/dlmm/what-is-dlmm) | V |
| LFJ Liquidity Book: discrete bins | LB whitepaper / docs (403) | S; no link on the page |
| Algebra Integral: modular core with plugins, dynamic fees | [Algebra docs](https://docs.algebra.finance/) | V |

## 2025–2026 changes and incidents

| Claim | Source | Status |
|---|---|---|
| KyberSwap Elastic, 22 Nov 2023: ~$48.67M main exploiter + ~$6.56M front-running bots, 13 networks; cross-tick estimate + double rounding made liquidity "unexpectedly double" | [KyberSwap post-mortem](https://blog.kyberswap.com/post-mortem-kyberswap-elastic-exploit/) | V |
| Gamma, 4 Jan 2024: ~$3.4M via price manipulation on stablecoin/LST vault deposits; deposits disabled | [The Block](https://www.theblock.co/post/270338) | V (secondary; Gamma's own post-mortem returned 403). Gamma's 2025–2026 status: **no primary source found; page makes no claim** |
| Cetus, 22 May 2025: ~$223M; flawed `checked_shlw` overflow check in integer-mate library; ~$162M frozen | [The Block, 27 May 2025](https://www.theblock.co/post/355795) | V (secondary, reporting Cetus's incident report) |
| Cork (28 May 2025, ~$12M, missing onlyPoolManager) and Bunni (Sep 2025, $8.4M, rounding); Trail of Bits: both from hook code, not v4 core | [Trail of Bits, 30 Jul 2026](https://blog.trailofbits.com/2026/07/30/building-secure-uniswap-v4-hooks/) | P (opened in pillar research) |
| Bunni exploit 2 Sep 2025: rounding direction in withdrawal; flash loan + many small withdrawals | The Block post 369564 (4 Sep 2025) | S; detail kept short on the page |
| Bunni shut down 22 Oct 2025: "6-7 figures in audit and monitoring expenses alone" | [The Block](https://www.theblock.co/post/375813/bunni-dex-shuts-down) | V |
| UNIfication: v2 LP fee 0.30% → 0.25% with 0.05% protocol; selected v3 pools; executed 29 Dec 2025 (125.3M for, 742 against) | [Uniswap blog, 10 Nov 2025](https://blog.uniswap.org/unification); [vote 93](https://vote.uniswapfoundation.org/proposals/93) | V |
| 7 Jul 2026: "Protocol fees are now live across all v2 and v3 pools on 11 chains"; v4 fee temp check | [Uniswap governance forum](https://gov.uniswap.org/t/temp-check-activate-v4-protocol-fees/26162) | V. v4 fee activation (~27 Jul 2026) is secondary only and **not stated** |

## US regulation

| Claim | Source | Status |
|---|---|---|
| SEC adopted dealer rules (3a5-4, 3a44-2) for "significant liquidity-providing roles", 6 Feb 2024 | [SEC press release 2024-14](https://www.sec.gov/newsroom/press-releases/2024-14) | V |
| Vacated 21 Nov 2024, N.D. Tex. (Crypto Freedom Alliance of Texas v. SEC, 4:24-cv-00361-O) | [Order (CourtListener)](https://storage.courtlistener.com/recap/gov.uscourts.txnd.389051/gov.uscourts.txnd.389051.49.0.pdf) | V |
| SEC moved to dismiss its appeal, Feb 2025 | [The Block, 20 Feb 2025](https://www.theblock.co/news/regulation/2025-02-20-sec-voluntarily-dismisses-appeal-in-case-to-push-dealer-rule-on-crypto-defi-342370) | V (secondary; no sec.gov notice found) |
| Project Crypto, 31 Jul 2025; speech refers to AMMs as DeFi software systems | [SEC speech](https://www.sec.gov/newsroom/speeches-statements/atkins-digital-finance-revolution-073125) | V |
| 13 Apr 2026 SEC staff statement: certain non-custodial interfaces need not register as broker-dealers for five years, under conditions | [SEC staff statement](https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized) | P (opened in pillar research) |
| 17 Sep 2026: exemptive order (Rel. 34-106402) for tokenized NMS stock venues using permissioned AMM pools; LPs get conditional exemption from "dealer" definition; 5 years | [SEC press release 2026-90](https://www.sec.gov/newsroom/press-releases/2026-90-sec-issues-innovation-exemption-facilitate-trading-tokenized-nms-stock-request-comment) | V. "Does not cover permissionless DeFi" is from law-firm alerts (S), and follows from the order's scope |
| CLARITY Act passed House Jul 2025; Senate cloture failed 15 Sep 2026 | [CNBC, 15 Sep 2026](https://www.cnbc.com/2026/09/15/senate-cloture-vote-on-clarity-act-fails-dealing-regulatory-setback-to-crypto-industry.html) | V (news, not primary; congress.gov 403) |
| SEC v. Gotbit (D. Mass., filed 9 Oct 2024): self-described market maker sold "market-manipulation-as-a-service"; bot generated "more than $1 million dollars of artificial trading volume each day" | [SEC LR-26156, 15 Oct 2024](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26156) | V (opened 8 Dec 2026). ZM Quant and CLS Global cases not cited by name (no SEC page opened) |
| CFTC settled with Opyn, ZeroEx, Deridex, 7 Sep 2023 | [CFTC 8774-23](https://www.cftc.gov/PressRoom/PressReleases/8774-23) | V |
| SEC 17 Mar 2026 interpretation does **not** address DeFi/AMMs | SEC PR 2026-30 | V; therefore not cited on this page |

## Deliberately not stated

- Any APY, APR, fee yield or "typical return" for LP strategies; any "optimal range" for a named pair.
- Gamma's current status (no primary source); "ICHI vault exploit" (no verified incident).
- v4 hook counts (90K "initialized" vs ~1,500 deployed: conflicting secondary metrics).
- v4 protocol fee activation date (secondary only).
- Slipstream launch date, LFJ version dates (no primary source opened).
- Unichain launch (not relevant enough; search extract only).
- Market-size figures for DEX volume or TVL (the pillar carries DefiLlama data).
- Prices and timelines (the `/cost/defi-development-cost` figures price a DEX build, not an LP system; not reused).

## Company claims

| Claim | Status |
|---|---|
| Since 2014; 1,000+ projects; one project lead; client owns code, contracts, keys and accounts; independent audit of a frozen commit before launch; four ways to work | Approved list |
| Partnerships: Trail of Bits, Certora ("the kind of review we plan for"), OpenZeppelin (audited libraries, incl. its Uniswap v4 hooks library), Chainlink (reference prices), Fireblocks (admin keys), Alchemy (node/RPC), Cooley LLP ("how we work with lawyers") | Real partnerships, approved; not phrased as a promise that a named firm is engaged on every project |
| "We are engineers, not a registered market maker, dealer, broker-dealer or investment adviser"; "we do not trade, manage funds or provide liquidity for clients"; "we do not build volume bots, wash trading or self-trading features" | Required scope statements. **Owner to confirm** the company never operates strategies or provides liquidity with its own or client funds |
| "We build them for token issuers, DeFi protocols, DEX teams and treasuries in the US" | Capability statement; no past client implied. **Owner to confirm** LP systems / v4 hooks are an active service line |
| Not used | Client names, prices, timelines, team size, NDA, fixed price, awards, ratings, 24/7, uptime, STRATA, APY/return promises |
