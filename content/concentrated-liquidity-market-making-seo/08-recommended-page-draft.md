# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Concentrated Liquidity Market Making Systems | Clickmasters
- **Meta description:** Concentrated liquidity market making systems: Uniswap v3 and v4 range strategies, LP vaults, rebalancing keepers, liquidity hooks and LVR monitoring.
- **URL:** /services/concentrated-liquidity-market-making
- **[CONFIRM] items:** none in the page. Owner confirmations are listed in file 10 §3.

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/defi-development-company (no nav item; not a pillar child)
SEO title: Concentrated Liquidity Market Making Systems | Clickmasters
Meta description: Concentrated liquidity market making systems: Uniswap v3 and v4 range strategies, LP vaults, rebalancing keepers, liquidity hooks and LVR monitoring.
URL: /services/concentrated-liquidity-market-making
Breadcrumb: Home › Services › Concentrated Liquidity Market Making
Primary keyword: concentrated liquidity market making (secondary: concentrated liquidity management, automated liquidity manager / LP vault development, Uniswap v3 LP strategy, Uniswap v4 liquidity hooks, range rebalancing strategy, CLMM liquidity strategy, loss-versus-rebalancing (LVR) monitoring)
Not targeted (owned elsewhere): "DeFi development company/services" (/services/defi-development-company, pillar), "DEX development" / "AMM development" (pillar and /services/crypto-exchange-development), "impermanent loss" as a what-is / formula query (/services/defi-impermanent-loss-deep-dive), "MEV protection" (/services/defi-mev-protection), "DeFi yield optimization" / "yield aggregator" (/services/defi-yield-strategy-optimization, /services/cross-chain-yield-aggregation), "DeFi yield calculator" (/calculators/defi-yield-calculator), "how to launch a token" / launch liquidity steps (/howto/how-to-launch-a-token), "DeFi development cost" (/cost/defi-development-cost), "hire DeFi developer" (/hire/hire-defi-developer), "flash loan attack simulation" (/services/flash-loan-attack-simulation), "crypto market making services" for centralized order books (not served: we do not trade).
No [CONFIRM] items are in this file. Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch, four ways to work; Trail of Bits, Certora, OpenZeppelin, Chainlink, Fireblocks, Alchemy and Cooley LLP partnerships (real, /partners). Not used: client names, prices, timelines, SLAs, 24/7, uptime, awards, NDA, fixed price, APY or return figures. Not legal, tax or investment advice; we are engineers, not a registered market maker, dealer, broker-dealer or investment adviser. External facts are dated and sourced (file 06).
-->

# Concentrated Liquidity Market Making: Range Strategies, LP Vaults and v4 Hooks

**Concentrated liquidity market making is the practice of supplying liquidity to an automated market maker inside chosen price ranges, as on Uniswap v3 and v4, and moving those ranges as the market moves. We build the systems that do it: the strategy engine, the vault or position-manager contracts, the rebalancing keepers, Uniswap v4 hooks and the monitoring that shows whether a position earns more in fees than it loses to arbitrage. We build them for token issuers, DeFi protocols, DEX teams and treasuries in the US. You run the strategy and keep the keys; we are engineers, not a market maker or investment adviser.**

**[Book a Free Strategy Call](/contact)** · [See what changed in 2025 and 2026](#what-changed-in-2025-and-2026)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, keys and vendor accounts

> - **Who this is for:** token issuers managing protocol-owned liquidity, DeFi teams building LP vaults or automated liquidity managers, DEX teams adding liquidity hooks, and treasuries that want their own non-custodial liquidity tooling instead of a third-party vault.
> - **The short version:** a narrow range earns more fees per dollar while the price stays inside it, and loses more to arbitrage, rebalancing costs and one-sided exposure when the price moves. A working system measures that trade-off on every position and rebalances only when the numbers say so.
> - **What we are not:** we do not trade, manage funds or provide liquidity for clients, and we are not a registered market maker, dealer, broker-dealer or investment adviser. Nothing on this page is investment, legal or tax advice, and no strategy we build comes with a return figure.

---

## How Concentrated Liquidity Works

In a constant-product pool such as Uniswap v2, liquidity is spread across every price from zero to infinity, so most of it sits at prices the pair never trades at. Uniswap v3, launched in May 2021, lets each liquidity provider (LP) choose a price range instead ([Uniswap v3 whitepaper](https://app.uniswap.org/whitepaper-v3.pdf)):

- **Ticks.** Prices are divided into ticks, each 0.01% (one basis point) apart, because each tick is a power of 1.0001. A position's range starts and ends on ticks allowed by the pool's tick spacing (10, 60 and 200 for the original 0.05%, 0.30% and 1% fee tiers; a 0.01% tier with spacing 1 was added by governance in late 2021).
- **Liquidity, not reserves.** The pool stores the square root of the price (`sqrtPriceX96`) and the active liquidity `L`. Each position adds its `L` only while the price is inside its range.
- **Positions.** Positions are non-fungible, so v3 represents them as NFTs, and fees are not compounded automatically; someone has to collect and redeploy them.
- **Out of range.** When the price leaves the range, the position holds only one of the two tokens and earns no fees until the price returns or the position is moved. A single-sided range above or below the price works as a range order.

### How much capital efficiency a range gives

Capital efficiency compares the capital a range position needs with the capital a full-range position needs to supply the same depth at the current price. From the whitepaper's reserve formulas, a range from Pa to Pb centred on the current price needs 1 − (Pa/Pb)^¼ of the full-range capital (our derivation, not a formula printed in the whitepaper):

| Range around the current price | Capital efficiency versus full range |
|---|---|
| ±50% | about 4x |
| ±25% | about 8x |
| ±10% | about 20x |
| ±5% | about 40x |
| ±1% | about 200x |
| One 0.10% range (Pb/Pa = 1.001) | about 4,000x |

Uniswap's own "4,000x" figure is the last row: the maximum, for liquidity "within a single 0.10% price range" ([Uniswap, 23 March 2021](https://blog.uniswap.org/uniswap-v3)). It applies only while the price stays inside that range. The previous version of this page said a ±10% range gives "50–100x"; the figure is about 20x.

## What We Build

A concentrated liquidity market making system is a set of on-chain and off-chain parts. Each one has its own failure modes:

| Component | What it does | Where it runs |
|---|---|---|
| **Strategy engine** | Chooses ranges and when to move them, from price, volatility, volume, fees, gas and inventory; simulates each candidate action before it is sent | Off-chain service with a backtesting harness |
| **Vault or position manager** | Holds positions for one or many depositors, issues shares, collects and redeploys fees, and enforces deposit, withdrawal and range limits | Smart contracts (EVM or Solana) |
| **Rebalancing keeper** | Executes the engine's decisions within limits the contracts enforce: price bounds, slippage, size and frequency | Off-chain bot, signing through a multisig or MPC policy |
| **Uniswap v4 hooks** | Liquidity logic inside the pool: dynamic fees, automatic range moves, limit orders, or auctions that return arbitrage value to LPs | Smart contracts attached to v4 pools |
| **Risk and monitoring** | Fees earned, loss-versus-rebalancing, inventory drift, out-of-range time, deposit price checks and alerts | Indexer, dashboards and alerting |
| **Treasury and issuer tooling** | Protocol-owned liquidity for a token: launch ranges, liquidity across several venues and chains, approvals and reporting | Admin console with role-based approvals |
| **Reporting and accounting** | Per-position and per-vault statements, cost basis, fee income and gas, exportable for your accountant | Off-chain data pipeline |

You may need only some of these. A token issuer often needs the treasury tooling, a keeper and monitoring; a protocol offering vaults to the public needs all of them, plus an audit of every contract.

## What Changed in 2025 and 2026

Most concentrated liquidity guides online describe Uniswap v3 in 2021. These changes affect how a system is designed now:

| Date | Change | What it means for your system |
|---|---|---|
| 31 January 2025 | Uniswap v4 went live on 10 chains, with all pools in one singleton contract, hooks, dynamic fees and native ETH ([Uniswap](https://blog.uniswap.org/uniswap-v4-is-here)) | Range logic, fees and rebalancing can live inside the pool through a hook, not only in an external vault |
| February 2025 | The SEC moved to dismiss its appeal of the court decision that vacated its "dealer" rules, which could have reached large DeFi liquidity providers ([The Block](https://www.theblock.co/news/regulation/2025-02-20-sec-voluntarily-dismisses-appeal-in-case-to-push-dealer-rule-on-crypto-defi-342370)) | Providing liquidity to AMMs did not, by itself, make a firm a dealer under that rule. See the [regulatory section](#us-regulation-and-our-role) |
| 22 May 2025 | About $223 million was drained from Cetus, a concentrated-liquidity DEX on Sui, through a flawed overflow check in a shared math library ([The Block](https://www.theblock.co/post/355795)) | Tick and liquidity math needs its own boundary tests, including in libraries you import |
| 28 May 2025 and 2 September 2025 | Uniswap v4 hook code was exploited at Cork (about $12 million) and Bunni ($8.4 million); Trail of Bits found that both losses came from the hooks, not from v4 core ([Trail of Bits](https://blog.trailofbits.com/2026/07/30/building-secure-uniswap-v4-hooks/), 30 July 2026) | A hook is a new contract with its own audit scope: access checks, rounding direction and accounting |
| 31 July 2025 | SEC Chair Paul Atkins launched "Project Crypto" and described automated market makers as decentralized finance software ([SEC speech](https://www.sec.gov/newsroom/speeches-statements/atkins-digital-finance-revolution-073125)) | A policy direction, not a rule |
| 22 October 2025 | Bunni shut down, saying a secure relaunch would cost "6-7 figures in audit and monitoring expenses alone" ([The Block](https://www.theblock.co/post/375813/bunni-dex-shuts-down)) | Budget for audits and monitoring as running costs, not a one-time launch item |
| 29 December 2025 | Uniswap governance executed "UNIfication", turning on protocol fees: on v2 the LP share of the 0.30% fee drops to 0.25%, and selected v3 pools pay a protocol share ([Uniswap vote](https://vote.uniswapfoundation.org/proposals/93); [proposal](https://blog.uniswap.org/unification)) | LP fee income per pool now depends on its protocol fee setting; strategy models must read it per pool |
| 13 April 2026 | SEC staff said operators of certain non-custodial interfaces for trading crypto asset securities need not register as broker-dealers for five years, under conditions ([SEC staff statement](https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized)) | Relevant if your LP product has a user interface; counsel checks whether the conditions fit |
| 7 July 2026 | Protocol fees were live across all Uniswap v2 and v3 pools on 11 chains, and a proposal to switch on v4 protocol fees was posted ([Uniswap governance forum](https://gov.uniswap.org/t/temp-check-activate-v4-protocol-fees/26162)) | Backtests run on pre-2026 data overstate today's LP fee income on affected pools |
| 17 September 2026 | The SEC exempted venues trading tokenized NMS stock through permissioned AMM pools, with a conditional exemption from the "dealer" definition for LPs in those pools (Release 34-106402) ([SEC press release 2026-90](https://www.sec.gov/newsroom/press-releases/2026-90-sec-issues-innovation-exemption-facilitate-trading-tokenized-nms-stock-request-comment)) | It covers permissioned pools for tokenized listed stocks, not permissionless DeFi pools |
| 21 October 2026 | Aerodrome (Base) and Velodrome (OP Mainnet) merged into one protocol, Aero, across seven chains ([The Block](https://theblock.co/news/defi/2026-10-21-aerodrome-velodrome-merge-aero-421514)) | Strategies on Slipstream pools need to follow the token migration and the new gauge and incentive rules |

## Choosing the Venue

Concentrated liquidity now exists in several designs. The strategy, the contracts and the keeper all change with the venue:

| Venue | Design | What changes for your system |
|---|---|---|
| [Uniswap v3](https://app.uniswap.org/whitepaper-v3.pdf) | Ticks, fixed fee tiers, NFT positions; core licensed GPL since April 2023 ([license](https://github.com/Uniswap/v3-core/blob/main/LICENSE)) | The reference design. Vaults hold NFT positions; fees must be collected and redeployed |
| [Uniswap v4](https://blog.uniswap.org/uniswap-v4) | One singleton contract, flash accounting, hooks, dynamic fees, native ETH; core under a Business Source License until 15 June 2027, then MIT | Liquidity logic can sit in a hook; dynamic fees replace fixed tiers where the hook sets them. Build on the live deployment rather than forking the core |
| [PancakeSwap v3 and Infinity](https://docs.pancakeswap.finance/trade/pancakeswap-infinity/pool-types/infinity-clamm-and-lbamm) | v3 follows the Uniswap v3 design; Infinity supports concentrated-liquidity and Liquidity Book pool types with hooks | Same tick math on v3; bin-based logic on Liquidity Book pools |
| Aero (Aerodrome and Velodrome Slipstream) | Concentrated pools with incentives paid through vote-escrow gauges | Model emissions and staking rules as well as swap fees |
| [Orca Whirlpools](https://docs.orca.so/) and [Raydium CLMM](https://docs.raydium.io/raydium/pool-creation/creating-a-clmm-pool-and-farm) (Solana) | Tick-based concentrated liquidity as Solana programs; on Raydium the fee tier and initial price are permanent once set | Rust programs, different account and transaction models, separate keeper infrastructure |
| LFJ Liquidity Book and [Meteora DLMM](https://docs.meteora.ag/overview/products/dlmm/what-is-dlmm) | Discrete price bins; trades inside a bin execute at a single price; Meteora adds a variable fee that rises with volatility | Liquidity "shapes" across bins instead of single ranges |
| [Algebra Integral](https://docs.algebra.finance/) | Modular AMM core with plugins, including dynamic fees, used by many forks | Check which plugins each deployment enables |

Most of the time we recommend building on a live venue with deep order flow over launching a new pool design. Forks need their own audit and license check; our [DeFi protocol fork analysis](/services/defi-protocol-fork-analysis) covers that decision.

## Where LP Returns Go: Fees, LVR and Rebalancing Costs

Fee income is only half of the result. The other half is what arbitrageurs take when the pool's price lags the market:

- **Loss-versus-rebalancing (LVR).** A 2022 paper by Milionis, Moallemi, Roughgarden and Zhang measures an LP against a portfolio that holds the same assets but rebalances at market prices. The gap, LVR, grows with price variance and with how much liquidity sits at the current price; for a constant-product pool it is one-eighth of the variance per unit of value ([arXiv 2208.06046](https://arxiv.org/abs/2208.06046)). Concentrating liquidity raises fees and LVR together.
- **Impermanent (divergence) loss.** The difference between holding the LP position and holding the original tokens. In a range it is larger than in a full-range pool for the same price move, and it becomes real when a strategy rebalances or withdraws. Our [impermanent loss](/services/defi-impermanent-loss-deep-dive) page covers the formula.
- **Rebalancing costs.** Every move pays gas, swap fees and price impact, and an exposed transaction can be sandwiched.
- **Just-in-time (JIT) liquidity.** Some actors add liquidity just before a large swap and remove it right after, taking fees from resting LPs. Uniswap Labs measured JIT at about $2 billion of the more than $600 billion traded on v3 from May 2021 to July 2022, about 0.3%, with over 95% from one account ([Uniswap, 9 September 2022](https://blog.uniswap.org/jit-liquidity)).

The evidence is a warning. A study commissioned by Bancor found that across 17 Uniswap v3 pools from May to September 2021, LPs earned $199.3 million in fees but lost more than $260.1 million to impermanent loss, "leaving half (49.5 %) of liquidity providers with negative returns" ([Loesch et al., November 2021](https://arxiv.org/abs/2111.09192)). That is one period and one set of pools, not a general rate, but it is why we measure every strategy against a rebalancing benchmark and a hold benchmark, never against an advertised APR.

Newer designs try to return arbitrage value to LPs: an auction-managed AMM in which the auction winner sets fees and pays LPs ([Adams et al., March 2024](https://arxiv.org/abs/2403.03367)), and Uniswap v4 hooks that auction the right to trade first in each block. They change who captures the value, and each needs its own audit.

## Strategy Patterns We Implement

There is no single best range width. The previous version of this page recommended ±10–15% for ETH/USDC; the right width depends on the pair's volatility, its fee tier and volume, gas costs, and what the LP is trying to achieve. These are the patterns we build, and what each needs:

| Pattern | Typical user | What the system needs | Main risk |
|---|---|---|---|
| **Wide passive range** | Treasuries that want low maintenance | Fee collection, out-of-range alerts | Low fee share; still exposed to LVR |
| **Narrow range with rebalancing** | Active vaults on volatile pairs | Strategy engine, keeper, cost model, rebalance limits | Rebalancing locks in losses and pays costs on every move |
| **Base range plus limit range** | Vaults that want to rebalance without swapping | Two positions; the spare token sits in a one-sided range | Inventory drifts toward the falling asset |
| **Laddered or shaped liquidity** | Token issuers, bin-based venues | Several ranges or bins with weights | More positions to monitor and update |
| **Single-sided launch range** | New tokens building a market | Token-only range above the starting price; see [how to launch a token](/howto/how-to-launch-a-token) | Range set without legal and market-integrity review |
| **Stable or correlated pairs** | Stablecoin and liquid staking pairs | Very narrow ranges, depeg monitoring and a pause | A depeg moves the whole position into the weaker asset |
| **Hedged LP** | Funds and treasuries | A hedge on a derivatives venue sized to the position's exposure | Hedge cost, venue risk and derivatives rules |
| **Hook-based (v4)** | DEX teams and protocols | Dynamic fees, automatic range moves or auctions inside the pool | New contract risk; a hook does not guarantee routing |

## The Rebalancing Loop

The keeper is where most strategies win or lose money. We build it as a loop with limits that the contracts enforce, not only the bot:

1. **Observe:** pool price, a time-weighted average price, an external reference price where one exists ([Chainlink](/partners/blockchain-partner-chainlink) or another oracle), volume, fees accrued and the position's inventory.
2. **Decide:** compare the expected gain from moving the range with its full cost: gas, swap fees, price impact and the loss locked in by selling the falling asset. Do nothing if the gain does not cover it.
3. **Simulate:** run the exact transaction against a fork of the current chain state before sending it.
4. **Guard:** refuse to act if the pool price has moved away from the reference price by more than a set limit, which blocks rebalancing into a manipulated price.
5. **Execute:** submit through a private transaction route or bundle with a price limit (`sqrtPriceLimitX96`) and a minimum output, so the transaction cannot be sandwiched profitably. Our [MEV protection](/services/defi-mev-protection) page covers the options.
6. **Reconcile and report:** confirm the new position on-chain, record costs and update the strategy's results against its benchmarks.

## Vault and Position-Manager Contract Design

Vaults that pool many depositors carry the largest losses in this field. The design rules we apply come from those losses:

- **Price deposits safely.** Shares must be priced from a price that one block's trading cannot move, or deposits must be rejected when the pool price is far from a time-weighted or external price. Gamma's vaults lost about $3.4 million on 4 January 2024 when an attacker manipulated prices to mint excess shares ([The Block](https://www.theblock.co/post/270338)).
- **Round against the user, everywhere.** Share minting, withdrawals and fee accounting must round in the pool's favour. Bunni's 2025 loss came from rounding direction in a withdrawal path.
- **Test tick math at its limits.** KyberSwap Elastic lost about $55 million across 13 networks in November 2023 when a rounding difference let liquidity be counted twice at a tick boundary ([KyberSwap post-mortem](https://blog.kyberswap.com/post-mortem-kyberswap-elastic-exploit/)). We run differential tests of any custom math against the reference implementation.
- **Restrict hook callbacks.** Hook entry points must accept calls only from the pool manager, and every permission the hook requests must be needed.
- **Keep the strategist's power bounded.** The keeper can move ranges only within limits in the contract (width, frequency, price deviation, size), so a compromised keeper key cannot drain the vault.
- **Separate admin roles.** Upgrades, fee changes and pauses sit behind a multisig or an institutional custody platform such as [Fireblocks](/partners/blockchain-partner-fireblocks), with timelocks on anything that moves funds.
- **Plan for exits.** An emergency withdrawal that returns each depositor's share in the underlying tokens, without depending on the keeper.

We build on audited libraries from [OpenZeppelin](/partners/blockchain-partner-openzeppelin), including its library for Uniswap v4 hooks, and follow the [DeFi protocol security](/process/defi-protocol-security) process.

## Lessons From Concentrated Liquidity Failures

| Incident | What happened | Engineering lesson |
|---|---|---|
| **KyberSwap Elastic**, 22 November 2023 | About $48.7 million taken by the main exploiter plus $6.6 million by front-running bots; a cross-tick estimate and a double rounding error made liquidity "unexpectedly double" ([post-mortem](https://blog.kyberswap.com/post-mortem-kyberswap-elastic-exploit/)) | Custom tick math needs boundary and differential tests; forks of audited code are not automatically safe once changed |
| **Gamma Strategies**, 4 January 2024 | About $3.4 million through price manipulation on deposits into stablecoin and liquid staking vaults; deposits were disabled ([The Block](https://www.theblock.co/post/270338)) | Price checks on deposits must be tight enough for the pair; correlated pairs need tighter limits, not looser ones |
| **Cetus (Sui)**, 22 May 2025 | About $223 million through an overflow check that tested against the wrong bit limit in a shared math library; about $162 million was frozen by Sui validators ([The Block](https://www.theblock.co/post/355795)) | Audit the libraries you import, and fuzz liquidity amounts near every numeric limit |
| **Cork**, 28 May 2025 | A Uniswap v4 hook's swap callback lacked a pool-manager check; about $12 million lost ([Trail of Bits](https://blog.trailofbits.com/2026/07/30/building-secure-uniswap-v4-hooks/)) | Every hook callback checks its caller |
| **Bunni v2**, 2 September 2025 | $8.4 million through a rounding-direction error in a withdrawal path, attacked with a flash loan and many small withdrawals; the protocol shut down in October 2025 ([The Block](https://www.theblock.co/post/375813/bunni-dex-shuts-down)) | Invariant tests for rounding under repeated small operations; plan the security budget for the life of the product |

We use these cases to set the test plan, the [flash loan attack simulation](/services/flash-loan-attack-simulation) scenarios and the audit scope for every vault and hook we build.

## US Regulation and Our Role

Rules for liquidity providers in the US are unsettled. The main points as of 8 December 2026:

- **The SEC dealer rule was vacated.** In February 2024 the SEC adopted rules that would have treated firms in "significant liquidity-providing roles" as dealers ([SEC press release 2024-14](https://www.sec.gov/newsroom/press-releases/2024-14)). A federal court in Texas vacated them on 21 November 2024 ([Crypto Freedom Alliance of Texas v. SEC](https://storage.courtlistener.com/recap/gov.uscourts.txnd.389051/gov.uscourts.txnd.389051.49.0.pdf)), and the SEC dropped its appeal in February 2025.
- **Permissioned AMMs for tokenized stock have a carve-out.** The September 2026 exemptive order covers LPs in permissioned pools that trade tokenized NMS stock, under conditions. It does not cover permissionless DeFi pools.
- **No market-structure statute.** The CLARITY Act passed the House in July 2025, but a Senate cloture vote failed on 15 September 2026 ([CNBC](https://www.cnbc.com/2026/09/15/senate-cloture-vote-on-clarity-act-fails-dealing-regulatory-setback-to-crypto-industry.html)).
- **Manipulation is still enforced.** In October 2024 the SEC sued firms that sold crypto "market making" services, alleging wash trading; in one case a bot at times generated "more than $1 million dollars of artificial trading volume each day" ([SEC litigation release 26156](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26156)). We do not build volume bots, wash trading or self-trading features.
- **Derivatives hedges bring other rules.** The CFTC settled with three DeFi protocols in September 2023 over derivatives products offered to US users ([CFTC](https://www.cftc.gov/PressRoom/PressReleases/8774-23)). A hedged LP strategy needs counsel to check the hedge venue.
- **Managing other people's money is a separate question.** A vault that takes deposits from the public and runs a strategy for them may raise securities, investment adviser or fund questions. Your counsel decides; our [Cooley LLP partnership](/partners/partners-blockchain-legal-counsel) page explains how we work with lawyers.

Our role is engineering. We build and test the software; you, or the operator you choose, run it with your own keys and your own capital. We do not recommend pairs, set return targets or promise results.

## Security, Testing and Monitoring

- **Backtests with honest benchmarks:** every strategy is replayed on historical pool data and compared with holding and with a rebalancing benchmark, net of gas, swap fees and the protocol fees in force on each pool.
- **Contract tests:** unit, fuzz and invariant tests: no deposit-withdraw cycle returns more than was deposited, share price cannot move within one block beyond a set bound, the keeper cannot move funds outside its limits, and rounding always favours the vault.
- **Fork tests:** full rebalance cycles against forked mainnet state, including manipulated-price and out-of-range scenarios.
- **Independent audit:** every contract and hook is audited by an independent firm on a frozen commit before launch. Our partnerships with [Trail of Bits](/partners/partners-trail-of-bits) and [Certora](/partners/partners-certora) describe the kind of review we plan for; see our [smart contract audit process](/process/smart-contract-audit-process).
- **Keys:** keeper, strategist and admin keys in separate roles, with approval policies; see [crypto wallet key management](/process/crypto-wallet-key-management).
- **Monitoring:** out-of-range time, fee income against LVR, inventory drift, price deviation, failed or reverted keeper transactions and unusual deposits, with alerts and a tested pause. Node and RPC access from providers such as [Alchemy](/partners/blockchain-partner-alchemy), with a fallback.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** strategy engine, vault or position-manager contracts, keeper, hooks, monitoring and reporting.
- **Team extension:** our engineers join your team to add concentrated liquidity strategies or v4 hooks to an existing protocol.
- **Architecture only:** a design your team builds from: venue choice, contract design, keeper limits, test plan and monitoring.
- **Takeover or rescue:** we review and fix an LP vault or keeper that already holds funds, for example one with unsafe deposit pricing or an unbounded strategist role. Inherited systems start with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** pairs, venues and chains, who deposits, who operates the keeper, and what the liquidity is for.
2. **Strategy research:** backtests of candidate patterns on your pairs against hold and rebalancing benchmarks, with all costs included.
3. **Build:** contracts, keeper, hooks, monitoring and reporting.
4. **Testing:** invariant, fuzz and fork tests, plus a dry run on a testnet or a capped mainnet deployment.
5. **Audit and launch:** independent audit of a frozen commit, then deployment with keys held by you and deposit caps that rise over time.
6. **After launch:** strategy updates, new venues and incident response; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts, the keys and the vendor accounts throughout. For budget ranges by project type, see the [DeFi development cost](/cost/defi-development-cost) guide.

## Related

- [DeFi development company](/services/defi-development-company) for full DEX, lending, vault and perpetuals builds.
- [Impermanent loss: math and mitigation](/services/defi-impermanent-loss-deep-dive) for the formula and worked examples.
- [MEV protection architecture](/services/defi-mev-protection) for private order flow and slippage design.
- [DeFi yield strategy optimization](/services/defi-yield-strategy-optimization) for routing capital across protocols.
- [Hire a DeFi developer](/hire/hire-defi-developer) if you need engineers for an in-house team.
- [Illustrative DeFi yield aggregator case](/case-studies/case-study-defi-yield-aggregator) for a worked scenario.

## FAQ

### What is concentrated liquidity market making?

Supplying liquidity to an automated market maker such as Uniswap v3 or v4 inside chosen price ranges, and moving those ranges as the market moves. A position earns trading fees only while the price is inside its range, so the work is choosing ranges, deciding when to move them and measuring whether the fees cover the losses to arbitrage and rebalancing.

### How much more capital efficient is concentrated liquidity?

It depends on the range width. Compared with a full-range position, a range of ±10% around the price needs about one-twentieth of the capital for the same depth, and ±1% about one two-hundredth. Uniswap's "4,000x" is the maximum, for a single 0.10% range, and applies only while the price stays inside it.

### What happens when the price leaves my range?

The position converts entirely into one of the two tokens, the one whose price fell relative to the other, and stops earning fees. It starts earning again if the price returns. Otherwise the position has to be moved, which costs gas and swap fees and turns the divergence loss into a realized one.

### What is loss-versus-rebalancing (LVR)?

LVR measures what an LP loses to arbitrageurs compared with a portfolio holding the same assets and rebalancing at market prices. It grows with volatility and with how much liquidity sits at the current price, so narrow ranges increase it. It is a better benchmark for a strategy than comparing with simply holding the tokens.

### What range width should we use?

There is no universal answer. The right width depends on the pair's volatility, its fee tier, trading volume, gas costs, protocol fees on the pool and what the liquidity is for. We backtest candidate widths on your pairs, net of all costs, and show the results against hold and rebalancing benchmarks before anything is deployed.

### Should we use an existing liquidity manager or build our own?

Existing managers such as Arrakis offer vaults and modules for issuers and protocols, and are often the fastest route. Building your own makes sense when you need control over the strategy, custody or venues, or when you are offering vaults as a product. Either way, review the manager's deposit pricing, strategist limits and audit history; Gamma and Bunni both lost funds in vault code.

### Can Uniswap v4 hooks reduce LVR or automate rebalancing?

They can. Hooks can set fees dynamically with volatility, move ranges inside the pool, or auction the right to trade first and return the proceeds to LPs. Each hook is a new contract with its own risks: the Cork and Bunni losses in 2025 came from hook code, not from Uniswap v4 itself. A hook also does not guarantee that routers send trades to your pool.

### Is concentrated liquidity market making regulated in the US?

There is no specific statute. The SEC's 2024 dealer rule, which could have covered large liquidity providers, was vacated in November 2024, and the CLARITY Act stalled in the Senate in September 2026. Manipulation such as wash trading is still prosecuted, and vaults that manage other people's money raise separate questions. Your counsel decides how the rules apply to your activity.

### Will you run the strategy or guarantee returns?

No. We are engineers. We build, test and hand over the system; you or an operator you choose run it with your own keys and capital. We do not trade for clients, recommend pairs or promise returns, and nothing we deliver is investment advice.

### Can you take over or audit an existing LP vault or keeper?

Often, yes. We start with a technical due diligence review of the contracts, keeper, keys, oracle and deposit pricing, then fix issues in order of risk to depositors' funds, for example deposits priced from a manipulable spot price or a strategist role with no limits.

## Plan Your Concentrated Liquidity System

Tell us about your pairs, venues and who will run the strategy. A solution architect will map the components you need and show you which to build first.

**[Book a Free Strategy Call](/contact)**
