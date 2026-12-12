<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research, sources and fact-check in 01–07, 06)
SEO title: DeFi Development Company | Clickmasters
Meta description: DeFi development company building DEXs, lending markets, ERC-4626 vaults and perps, with risk modeling, independent audits, launch caps and monitoring.
URL: /service/defi-development-company (unchanged)
Breadcrumb: Home › Services › DeFi Development Company
Primary keyword: defi development company
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# DeFi Development Company: DEXs, Lending, Vaults and Perps

**We design, build and launch DeFi protocols that hold real money: AMM exchanges and Uniswap v4 hooks, lending markets, ERC-4626 yield vaults, liquid staking, perpetuals and stablecoin mechanisms.** Every build starts with the economics and the admin-key design, goes through an independent audit, and launches with caps that rise as the protocol proves itself.

**[Book a Free Strategy Call](/contact)** · [See how we deliver](#the-capital-delivery-method)

- Building blockchain systems since 2014 [CONFIRM]
- Risk parameters simulated before code
- Independent audit before mainnet
- You own the code, keys and accounts

> - **What it is:** DeFi development is the design, smart contract engineering, testing, audit and launch of financial protocols such as exchanges, lending markets, vaults and derivatives that run on public blockchains without a company holding users' funds.
> - **Who it is for:** DeFi founders and protocol teams, fintechs adding on-chain yield or trading, and DAOs extending or migrating a live protocol.
> - **Key trade-off:** forking audited code is faster and cheaper than building from scratch, but licenses, inherited assumptions and your own changes still carry risk. Most single protocols cost $90,000–$290,000 including audit and take 16–28 weeks; a full suite starts around $400,000.

---

## What Our DeFi Development Services Cover

This page is for founders, CTOs and protocol leads deciding how to build or extend a DeFi protocol, and for the risk, legal and investment teams who review those plans. It also explains our custom liquidity protocol development services for teams building their own AMM or vault. It covers what to build, fork or integrate, how protocols failed in 2025 and 2026, how we model and secure them, current US rules, and what a build costs.

The previous version of this page listed protocol types and two FAQs with prices that disagreed with each other ($80,000–$180,000 in one place and $120,000–$260,000 in another for a single protocol). Prices now match our [DeFi development cost guide](/cost/defi-development-cost). Three references were out of date. "Chainlink TWAP" mixed up two kinds of oracle. GMX's GLP pool model has been retired, and its v1 contracts were exploited in July 2025. Chainlink Automation, named for vault harvesting, was deprecated in mid-2026 in favor of Chainlink's CRE workflows ([Chainlink](https://docs.chain.link/cre/reference/cla-migration-ts)).

For depth on a single protocol type, see our pages on [perpetuals architecture](/service/defi-perpetuals-architecture), [stablecoin mechanisms](/service/defi-stablecoin-mechanisms), [staking reward distribution](/service/defi-staking-distribution-architecture) and [concentrated liquidity market making](/service/concentrated-liquidity-market-making). For early-stage budgets, see [blockchain development for startups](/service/blockchain-development-startups).

Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a DeFi project the first deliverable is a written mechanism and risk specification: what the protocol does, which parameters can change and who can change them, which oracles it trusts, and how it behaves when prices drop fast. [CONFIRM: since 2014 and 1,000+ projects are approved positioning; no named DeFi client appears on the site]

## The DeFi Market in December 2026

DefiLlama's data showed about $63 billion locked in DeFi on 4 December 2026, down from about $117 billion a year earlier and well below the November 2021 peak of $177 billion ([DefiLlama](https://defillama.com/)). Ethereum held about 55% of it. Lending (about $41 billion, led by Aave V3 and Morpho) and liquid staking (about $37 billion, led by Lido) are the largest categories. Decentralized exchanges traded about $249 billion in the 30 days to 4 December, with Uniswap v4, launched in January 2025, already the second-largest venue at $25.9 billion.

Perpetual futures moved on-chain fastest: perpetual DEXs traded about $7.9 trillion in 2025, according to DefiLlama data reported by Cointelegraph ([Cointelegraph](https://cointelegraph.com/news/perpetuals-dex-volume-2025-onchain-derivatives-growth)). For a new protocol, a smaller market means less mercenary liquidity to buy and more scrutiny from the users who remain.

## Build, Fork or Integrate: Start With the License

Most DeFi protocols reuse audited code. What you may reuse depends on the license, and some popular code is not open source at all.

| Base code | License (December 2026) | What it means for you |
|---|---|---|
| Uniswap v3 | GPL-2.0-or-later since April 2023 ([GitHub](https://github.com/Uniswap/v3-core/blob/main/LICENSE)) | Can be forked; your changes must stay GPL |
| Uniswap v4 core | Business Source License until 15 June 2027 (or earlier by governance), then MIT ([GitHub](https://github.com/Uniswap/v4-core/tree/main/licenses)) | Build hooks on the live v4 deployment; do not fork the core for production before the change date without a license |
| Aave V3 | Business Source License with use restrictions that bar competing forks, converting to MIT by 6 March 2027; Aave V4 is licensed for test environments only, converting five years after its Ethereum launch ([Aave](https://aave.com/docs/resources/code-licensing)) | A competing production fork needs Aave's permission until conversion |
| Curve stableswap-ng | All rights reserved, no license granted ([GitHub](https://github.com/curvefi/stableswap-ng/blob/main/LICENSE)) | Use the StableSwap pattern only in your own clean-room code or under license |
| Balancer v3 | GPL-3.0 ([GitHub](https://github.com/balancer/balancer-v3-monorepo)) | Can be forked under GPL |
| ERC-4626 tokenized vaults | Final Ethereum standard ([EIP-4626](https://eips.ethereum.org/EIPS/eip-4626)) | Use audited implementations; add inflation-attack protection |

Our [DeFi protocol fork analysis](/service/defi-protocol-fork-analysis) page explains how we review a fork before changing it. A fork inherits the original's assumptions about oracles, tokens and chains; when any of those change, the original audit no longer covers it.

## How DeFi Protocols Failed in 2025 and 2026

| Incident | Date | Loss | Cause | Lesson |
|---|---|---|---|---|
| Cetus (Sui DEX) | May 2025 | ~$223M | Flawed overflow check in a maths library; audits missed it | Fuzz and formally check maths libraries, not only protocol logic |
| Resupply | June 2025 | ~$9.6M | ERC-4626 donation attack on a new, empty vault | Seed new vaults and guard the first deposit |
| GMX v1 | July 2025 | ~$42M | Re-entrancy that manipulated the GLP pool price | Re-entrancy checks across contracts, not just within one |
| Balancer v2 | November 2025 | ~$95M–$128M | Rounding direction in stable-pool swaps ([Trail of Bits](https://blog.trailofbits.com/2025/11/07/balancer-hack-analysis-and-guidance-for-the-defi-ecosystem/)) | Round against the user everywhere; test batch paths |
| Drift (Solana perps) | April 2026 | ~$280M | Admin taken over through pre-signed multisig approvals obtained by social engineering ([The Block](https://www.theblock.co/post/396183/drift-280m-exploit-zachxbt-circle)) | Timelocks and signer security matter as much as code |
| Kelp DAO | April 2026 | ~$292M | Bridge configured with a single verifier ([CoinDesk](https://www.coindesk.com/tech/2026/04/19/2026-s-biggest-crypto-exploit-kelp-dao-hit-for-usd292-million-with-wrapped-ether-stranded-across-20-chains)) | No single point of trust in cross-chain paths |
| Tectonic (Cronos lending) | August 2026 | ~$120M borrowed | Thinly traded governance token accepted as collateral and pumped about 100x | Caps and conservative collateral listing |

Uniswap v4 hook code has also been exploited (Cork, about $12 million, and Bunni, $8.4 million, in 2025). Trail of Bits found both losses came from the hooks, not from v4 core ([Trail of Bits](https://blog.trailofbits.com/2026/07/30/building-secure-uniswap-v4-hooks/)).

## Three Failure Modes in DeFi Projects

### 1. Accounting and rounding errors

In DefiLlama's 2025 hack data (excluding centralized exchanges), token and share accounting errors such as rounding and arithmetic caused about $401 million of roughly $826 million lost ([DefiLlama](https://defillama.com/hacks)). These bugs pass unit tests because they only appear at extreme values or after many small steps. Invariant tests, fuzzing and formal checks of the maths are the defense.

### 2. Admin keys and bridges

In 2026 to date, the same data shows bridge failures (about $703 million), access-control failures (about $371 million) and key compromise (about $325 million) causing most losses, while oracle and flash-loan manipulation accounted for about $80 million. Code that passed an audit can still be drained by whoever controls the upgrade key. Trail of Bits recommends moving upgrades and admin roles behind timelocks or making them immutable ([Trail of Bits](https://blog.trailofbits.com/2025/06/25/maturing-your-smart-contracts-beyond-private-key-risk/)).

### 3. Risk parameters set by guesswork

Collateral factors, liquidation bonuses, supply caps and interest-rate curves decide whether a lending market survives a crash. Tectonic's loss came from accepting a thinly traded token as collateral. Large lending protocols tune these settings with simulations of borrowers, liquidators and price shocks, and update them as markets change.

## What We Build

### AMM DEXs and Uniswap v4 hooks

Constant-product and concentrated-liquidity AMMs, stable-swap pools in clean-room code, and Uniswap v4 hooks for dynamic fees, limit orders or custom liquidity logic. Hooks get their own audit scope because they have their own failure history. See [concentrated liquidity market making](/service/concentrated-liquidity-market-making) and [MEV protection](/service/defi-mev-protection).

### Lending and borrowing markets

Over-collateralized markets with isolated or pooled risk, kinked interest-rate curves, liquidation engines and keepers, supply and borrow caps, and bad-debt handling. Built from scratch or as permitted forks. See [liquidation bot architecture](/service/defi-liquidation-bot-architecture).

### ERC-4626 vaults and yield strategies

Vaults with pluggable strategies, harvest and rebalance jobs, withdrawal queues and inflation-attack protection. Harvests run through Chainlink CRE workflows, Gelato or keepers we operate. See [yield strategy optimization](/service/defi-yield-strategy-optimization).

### Staking and liquid staking

Single-asset and LP staking, reward distribution that stays accurate at scale, and liquid staking receipt tokens. See [staking reward distribution](/service/defi-staking-distribution-architecture).

### Perpetuals and derivatives

Pool-based perps in the style of GMX v2's isolated GM pools, or order-book designs, with low-latency pull oracles, funding rates, open-interest caps and liquidation engines. Perps for US users raise CFTC questions covered below. See [perpetuals architecture](/service/defi-perpetuals-architecture).

### Stablecoin mechanisms

Over-collateralized and delta-neutral designs, redemption and peg-defense logic, and stress testing of collateral. Payment stablecoins issued to the public fall under the GENIUS Act. See [stablecoin mechanisms](/service/defi-stablecoin-mechanisms).

## Custom Liquidity Protocol Development Services

A liquidity protocol is the part of DeFi that holds pooled deposits and prices trades or loans against them: AMM pools, concentrated-liquidity managers, stable-swap pools, lending pools and ERC-4626 vaults that route deposits between them. Our custom liquidity protocol development services cover the full build of that layer, not just the contracts.

What custom liquidity protocol development services include with us:

- **Pool and curve design.** Constant-product, concentrated-liquidity or stable-swap curves, fee tiers, and dynamic fees through Uniswap v4 hooks where a fork is not allowed.
- **Liquidity management.** Range-rebalancing vaults, keeper jobs and withdrawal queues, with limits on how far a manager can move funds.
- **Incentives that do not buy mercenary liquidity.** Emission schedules modeled against fee revenue, so rewards stop before they cost more than the liquidity earns.
- **Oracles and MEV protection.** Manipulation-resistant pricing and transaction-ordering defenses for every pool that other protocols will read.
- **Audit and launch.** Independent review of the curve maths and rounding, then deposit caps that rise as the pools prove themselves.

Teams usually buy custom liquidity protocol development services for one of three reasons: the code they want to fork is under a restrictive license, their asset (a stablecoin, a liquid staking token or a real-world asset) needs a curve that generic pools price badly, or they want liquidity they control rather than rent. If none of those apply, integrating an existing DEX is often cheaper, and we will say so.

## Mechanism Design, Oracles and Simulation

### Economic modeling before code

We write the mechanism as a specification first, then simulate it: borrowers, lenders, liquidators, arbitrageurs and price feeds acting under sharp drawdowns, liquidity withdrawals and oracle delays. Gauntlet describes the same agent-based approach for tuning lending parameters against severe shocks ([Gauntlet](https://medium.com/gauntlet-networks/gauntlets-model-methodology-ea150ff0bafd)). The output is a set of starting parameters, caps and the conditions that should trigger a change. Our [flash loan attack simulation](/service/flash-loan-attack-simulation) page covers one part of this work.

### Oracle design

Chainlink Data Feeds aggregate market prices from many sources and suit collateral valuation. Low-latency pull oracles such as Chainlink Data Streams and Pyth suit perpetuals. Pyth publishes a confidence interval with every price and recommends valuing collateral at the lower bound and debt at the upper bound ([Pyth](https://docs.pyth.network/price-feeds/best-practices)). A time-weighted average price (TWAP) from an on-chain pool works as a sanity check, not as the only source. Every price read checks staleness and deviation and can pause the market. See [blockchain oracle integration](/process/blockchain-oracle-integration).

### MEV and transaction ordering

Swaps and liquidations leak value to searchers if ordering is ignored. Batch auctions, private order flow and slippage limits reduce it; the design depends on who your users are. See [MEV protection architecture](/service/defi-mev-protection).

## From Specification to Mainnet, Step by Step

1. **Write the mechanism specification.** Users, flows, parameters, oracles, admin roles and failure behavior.
2. **Decide build, fork or integrate.** Check licenses and what the original audit covered.
3. **Model and simulate the economics.** Set starting parameters, caps and change triggers.
4. **Build with invariant and fuzz tests.** Write the invariants first, such as "total shares never exceed total assets", and test against forks of mainnet.
5. **Run an internal review and fix.** Static analysis, manual review and formal checks of the maths where it matters.
6. **Get an independent audit of a frozen commit.** Then a review of the fixes; consider a public audit contest for larger protocols.
7. **Rehearse the launch on a public testnet and a mainnet fork.** Deploy scripts, multisig signing, pause and upgrade paths.
8. **Launch on mainnet with guardrails.** Supply and borrow caps, rate limits, a guardian that can pause, and a timelock on upgrades.
9. **Monitor, reward reports and raise limits.** On-chain alerts, an incident runbook, a bug bounty, and caps raised as evidence grows.

The [DeFi launch checklist](/calculators/defi-launch-checklist) and our guide to [building a DeFi protocol step by step](/howto/how-to-build-defi-protocol-step-by-step) go deeper on each step.

## Reference Architecture: What Goes On-Chain and What Stays Off-Chain

| Component | On-chain | Off-chain |
|---|---|---|
| Pools, markets and vaults | Core contracts with caps and pause | Analytics, dashboards, risk monitoring |
| Prices | Oracle reads with staleness and deviation checks | Oracle networks, fallback feeds, alerting |
| Liquidations and harvests | Permissionless liquidation and harvest functions | Keepers (Chainlink CRE, Gelato or self-run) |
| Parameters | Risk steward or governance contracts with bounds | Simulation models and parameter proposals |
| Admin and upgrades | Multisig, timelock, guardian role | Signer devices, policies, incident runbook |
| User interface | — | Web app, transaction simulation, geoblocking where required |

### Admin keys and upgrades

Admin roles sit in a multisig whose signers use separate hardware devices, with a timelock (commonly 24–72 hours) on upgrades and parameter changes beyond preset bounds, and a guardian that can only pause. OpenZeppelin's TimelockController exists so users can exit before a change takes effect ([OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/api/governance)). We plan when each power is reduced or removed. See [DeFi protocol upgradeability](/service/defi-protocol-upgradeability).

### Launch guardrails

New markets open with low caps, isolated collateral and rate limits on withdrawals or minting. New ERC-4626 vaults are seeded so an attacker cannot manipulate an empty vault's share price, which is how Resupply lost $9.6 million an hour and a half after launch.

## Choosing a Chain for a DeFi Protocol

| Option | Good for | Watch for |
|---|---|---|
| Ethereum mainnet | Lending, stablecoins and liquid staking that need the deepest liquidity; about 55% of DeFi TVL | Higher transaction fees for users |
| Ethereum layer 2 (Base, Arbitrum and others) | Consumer DeFi, DEXs and new markets with low fees and Ethereum tooling | Sequencer and bridge assumptions; liquidity split across chains |
| Solana | High-frequency trading, perps and payments | Rust programs; audits typically cost 25%–40% more ([Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)) |
| Your own app-chain | Order-book exchanges that need their own matching and fee rules, as dYdX v4 does | Validators, bridges and liquidity are yours to bootstrap |

## Security: Audits, Contests and Bounties

| Layer | When | Typical 2026 cost |
|---|---|---|
| Internal review, fuzzing and invariant tests | Throughout the build | Included in development |
| Independent audit of a frozen commit | Before mainnet | Most DeFi audits $25,000–$100,000 ([Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)) |
| Re-audit of fixes and each major change | After fixes; each release | $5,000–$20,000 per pass (Sherlock) |
| Public audit contest | Larger protocols, before or after the firm audit | Prize pools set by scope |
| Bug bounty | From launch | Immunefi programs commonly pay 10% of funds at risk for a critical bug, with a cap and a minimum ([Immunefi](https://immunefi.com/bug-bounty/immunefi/information/)) |

The audit market changed in 2026: Code4rena announced its wind-down in May, while Sherlock and Cantina continue to run contests, and Certora's prover has been open source since February 2025. Some protocols also adopt the Security Alliance's Safe Harbor, which sets terms for white-hat rescues during an active exploit. Our [smart contract audit process](/process/smart-contract-audit-process) page explains how to prepare. We do not audit our own code for launch.

## US Regulatory and Legal Requirements

This section maps the questions to take to your lawyer. It is not legal advice, and several items are staff statements or proposals rather than rules.

### Securities law and front ends

On 13 April 2026, SEC staff said operators of certain non-custodial user interfaces for trading crypto asset securities need not register as broker-dealers for five years, if they meet conditions that include charging users only a fixed fee, not soliciting specific trades and never holding users' keys ([SEC](https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized)). SEC staff statements in 2025 said protocol staking and certain liquid staking activities are not securities transactions ([SEC](https://www.sec.gov/newsroom/speeches-statements/corpfin-certain-liquid-staking-activities-080525)). Tokens you issue are still assessed under the SEC and CFTC's March 2026 categories, and the CLARITY Act stalled in the Senate in September 2026, so there is no market-structure statute.

### Perpetuals and the CFTC

On 29 May 2026, the CFTC allowed a registered exchange to list a bitcoin perpetual as a futures contract and said it will review other perpetuals case by case ([CFTC](https://www.cftc.gov/PressRoom/PressReleases/pr9242-26)). The CFTC chair has said on-chain perps serving US retail users must register or partner with a registered exchange ([The Block](https://www.theblock.co/news/regulation/2026-05-29-cftc-opens-door-for-crypto-perpetual-future-contracts-in-us-as-coinbase-kalshi-move-forward-403040)). The Ooki DAO judgment in 2023 held that a DAO can be liable under the Commodity Exchange Act ([CFTC](https://www.cftc.gov/PressRoom/PressReleases/8715-23)).

### Money transmission and sanctions

The Fifth Circuit held in November 2024 that Tornado Cash's immutable contracts were not sanctionable property, and Treasury delisted them in March 2025. A jury still convicted developer Roman Storm in August 2025 of conspiring to run an unlicensed money-transmitting business; a retrial on the other counts is set for April 2027 ([The Block](https://www.theblock.co/news/regulation/2026-08-26-tornado-cash-roman-storm-retrial-april-2027-412761)). Non-custodial design, sanctions screening at the interface and counsel's review of any feature that moves value for others reduce this risk.

### Tax reporting

The IRS rule that would have made DeFi front ends report as brokers was repealed under the Congressional Review Act on 10 April 2025, and the IRS cannot reissue a substantially similar rule ([House Ways and Means](https://waysandmeans.house.gov/2025/04/10/president-trump-signs-ways-means-resolution-overturning-biden-administrations-burdensome-irs-defi-broker-rule)).

### Stablecoins

Protocols that issue a payment stablecoin to the public fall under the GENIUS Act from 18 January 2027. Our [GENIUS Act explainer](/news/us-stablecoin-legislation) and [DeFi regulation in the US](/news/defi-regulation-us-2025) cover the detail.

## The CAPITAL Delivery Method

We deliver DeFi protocols in seven stages. Each ends with a document or release you can review, and launch limits rise only when the evidence supports it. [CONFIRM: method name, outputs and week ranges]

| Stage | What happens | Output | Typical length |
|---|---|---|---|
| 1. Concept validation | Users, mechanism, build-fork-integrate decision, licenses | Mechanism brief | 1–2 weeks |
| 2. Architecture | Contracts, oracles, keepers, admin and upgrade design | Architecture and threat model | 2–3 weeks |
| 3. Protocol economics | Simulation of parameters under stress | Parameter set, caps and change triggers | 2–4 weeks |
| 4. Implementation | Contracts with invariant and fuzz tests, front end, indexer | Feature-complete code | 8–16 weeks |
| 5. Testing and audit | Internal review, independent audit, fixes and re-review | Audit report | 4–8 weeks |
| 6. Assurance and launch | Testnet and mainnet-fork rehearsal, guarded mainnet launch | Live protocol with caps, runbook | 1–3 weeks |
| 7. Long-term operation | Monitoring, bounty, parameter updates, re-audits | Monthly risk and security summary | Ongoing |

## Cost and Timeline Ranges

Figures are from our [DeFi development cost guide](/cost/defi-development-cost), reviewed December 2026. They include an independent audit with economic attack review. They are starting points, not quotes.

| Protocol type | Total including audit | Typical timeline |
|---|---|---|
| Staking contract (single asset) | $25,000–$50,000 | 8–12 weeks |
| Simple liquidity pool | $48,000–$90,000 | 10–16 weeks |
| AMM DEX (constant product) | $90,000–$180,000 | 16–22 weeks |
| AMM DEX (concentrated liquidity) | $150,000–$290,000 | 20–28 weeks |
| Lending protocol (basic) | $120,000–$230,000 | 18–26 weeks |
| Lending protocol (multi-collateral) | $210,000–$380,000 | 24–36 weeks |
| Yield aggregator | $95,000–$195,000 | 16–24 weeks |
| Liquid staking protocol | $120,000–$235,000 | 18–26 weeks |
| Stablecoin protocol (collateral-backed) | $220,000–$420,000 | 26–38 weeks |
| Full DeFi suite (DEX, lending and staking) | $400,000–$680,000+ | 36–52 weeks |

Running costs are separate: oracle and keeper fees, node and indexing providers, monitoring, bug bounty rewards, re-audits, risk management and legal review.

- Build from scratch, permitted fork or integration
- Amount of new maths and custom logic
- Chain and language (Rust and ZK circuits cost more to audit)
- Oracle, keeper and cross-chain dependencies
- Audit depth: firm audit, contest, formal verification

## When We Are Not the Right Fit

- You want to copy code whose license does not allow it.
- You want to launch without an independent audit, or with uncapped deposits on day one.
- You need an exchange that holds customers' funds: see [crypto exchange development](/service/crypto-exchange-development).
- You need a security audit of code someone else wrote: use an audit firm.
- You want staff rather than a delivery team: see [hiring a DeFi developer](/hire/hire-defi-developer).

## Clickmasters Compared With a Typical DeFi Vendor

| Question | Typical vendor | Clickmasters |
|---|---|---|
| Where the project starts | A clone and a feature list | A mechanism specification and license check |
| Economics | Parameters copied from another protocol | Parameters simulated under stress, with caps and change triggers |
| Oracles | One feed, no checks | Feeds chosen per use, with staleness, deviation and pause checks |
| Admin keys | Single deployer or small hot multisig | Hardware-signer multisig, timelock, pause-only guardian |
| Security | One audit, sometimes in-house | Independent audit, re-audits, contest where justified, bounty |
| Launch | Open on day one | Caps and rate limits raised as evidence grows |
| Prices | One headline figure | Ranges by protocol type, audit included |
| Sources | Undated loss statistics | Dated incidents and sources; illustrative case studies labelled as such |

## Related DeFi Services and Guides

- [Smart contract development](/service/smart-contract-development) for non-DeFi contracts and testing practice.
- [DeFi protocol upgradeability](/service/defi-protocol-upgradeability) for proxy and timelock design.
- [Illustrative DeFi lending protocol case study](/case-studies/case-study-defi-lending-protocol) for how pre-launch modeling can change parameters.
- [DeFi tokenomics model template](/templates/defi-tokenomics-modeling-template) for emission and incentive planning.
- [Blockchain development for startups](/service/blockchain-development-startups) for stage-based budgets.

## Frequently Asked Questions

### How much does it cost to build a DeFi protocol?

Including an independent audit, a constant-product DEX typically costs $90,000–$180,000, a concentrated-liquidity DEX $150,000–$290,000, a basic lending protocol $120,000–$230,000 and a full suite $400,000–$680,000 or more. Running costs such as oracles, keepers, monitoring and bounties come on top.

### How long does it take to build a DeFi protocol?

Most single protocols take 16–28 weeks from specification to mainnet, and multi-collateral lending or stablecoins 24–38 weeks. The audit and fixes usually take 4–8 weeks of that. Forking permitted, audited code shortens the build but not the audit.

### Should we fork an existing protocol or build from scratch?

Fork when the license allows it and your changes are small, because you inherit tested code. Uniswap v3 and Balancer v3 are GPL. Uniswap v4 core is under a Business Source License until 15 June 2027, Aave V3 restricts competing forks until 6 March 2027, and Curve's stable-swap code is all rights reserved. Build from scratch, or integrate with the live protocol, when you need different mechanics.

### How many audits does a DeFi protocol need?

At least one independent audit of a frozen commit before mainnet, plus a review of the fixes and a re-audit for each major change. Larger protocols add a public audit contest, formal verification of critical maths and a bug bounty from launch. Most DeFi audits cost $25,000–$100,000.

### How do you test a DeFi protocol before launch?

We write invariants first and test them with fuzzing on forks of mainnet, simulate the economics under price crashes, liquidity withdrawals and oracle delays, and rehearse the launch, including pause and upgrade paths. All critical and high audit findings are fixed and re-reviewed before deployment.

### Which oracle should a DeFi protocol use?

It depends on the market. Chainlink Data Feeds suit collateral valuation for lending. Low-latency pull oracles such as Chainlink Data Streams or Pyth suit perpetuals. Use an on-chain TWAP as a sanity check, and check every price for staleness and sudden deviation, with the ability to pause.

### How do you protect a protocol's admin keys?

Admin roles go into a multisig with signers on separate hardware devices, upgrades and large parameter changes go through a timelock, and a guardian role can only pause. The largest 2026 losses, such as Drift's, came from admin takeovers, so key security is part of the build, not an afterthought.

### Which chain should we launch a DeFi protocol on?

Launch where your liquidity and users are. Ethereum holds about 55% of DeFi TVL and suits lending and stablecoins. Ethereum layer 2s such as Base and Arbitrum suit consumer DeFi and new markets. Solana suits high-frequency trading. Your own app-chain fits order-book exchanges that need custom matching.

### Do DeFi protocols need to register with the SEC or CFTC?

It depends on the activity. Since April 2026, SEC staff have said certain non-custodial front ends need not register as broker-dealers, under conditions. The CFTC treats perpetuals as futures, and its chair has said on-chain perps for US retail users need a registered exchange or partner. Tokens are assessed under the SEC and CFTC's 2026 categories. Ask counsel before launch.

### Can we build on Uniswap v4 hooks?

Yes. Hooks let you add dynamic fees, custom curves or order types to pools on the live v4 deployment without forking the core. Hook code needs its own audit: the Cork and Bunni losses in 2025 came from hook code, not from Uniswap v4 itself.

### What do custom liquidity protocol development services cost?

Custom liquidity protocol development services follow the same ranges as a single protocol: most builds cost $90,000–$290,000 including audit and take 16–28 weeks, depending on the curve, the number of pool types and the audit scope. A Uniswap v4 hook on existing pools sits at the lower end; a new AMM with its own liquidity manager sits at the upper end.

### Do you build liquidity protocols for stablecoins and LSTs?

Yes. Stable-swap curves for pegged assets and pools for liquid staking tokens are common requests, because generic constant-product pools price them badly. We build these in clean-room code or under a valid license, never by copying unlicensed code.

### What does a DeFi protocol cost to run after launch?

Budget for oracle and keeper fees, node and indexing providers, monitoring and on-call response, a bug bounty, re-audits for each major change, risk parameter management and legal review. These costs continue for as long as the protocol holds funds.

### Do you offer ongoing risk management after launch?

Yes. We monitor positions, oracles and admin actions, propose parameter and cap changes from updated simulations, and coordinate re-audits and incident response. [CONFIRM: scope and pricing of post-launch risk management]

---

## Discuss Your DeFi Protocol

Book a 30-minute call with a protocol architect. Here is what happens next:

1. We review your mechanism, target chain and whether to build, fork or integrate, including whether you need a custom liquidity protocol or an existing DEX will do.
2. We outline the oracle, admin-key, simulation and audit plan, with the legal questions for counsel.
3. You receive a written scope and estimate by stage, with audit costs shown separately.

**[Book a Free Strategy Call](/contact)** · [Request a DeFi architecture review](/contact)

*This page is general information, current to 4 December 2026. It is not legal, tax or investment advice.*
