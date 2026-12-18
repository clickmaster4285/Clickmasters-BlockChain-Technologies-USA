<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: DeFi Lending Protocol Case Study: Illustrative Stress-Test Scenario | Clickmasters
Meta description: Illustrative scenario: how pre-launch economic stress testing can expose bad-debt risk in a DeFi lending protocol on Arbitrum, and the parameter fix.
URL: /case-studies/case-study-defi-lending-protocol
Breadcrumb: Home › Case Studies › DeFi Lending Protocol
Primary keyword: DeFi lending protocol case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# DeFi Lending Protocol: Illustrative Case of a Pre-Launch Critical Fix

**This is an illustrative scenario, not a past client project. It shows how we would approach an overcollateralized lending protocol on Arbitrum, and why an economic stress test before launch matters.** In the scenario, a simulated fast ETH crash shows that the proposed parameters would leave bad debt. The design then changes the liquidation incentives and collateral ratios and re-runs the simulation until every position can be liquidated in time.

**[Book a Free Strategy Call](/contact)** · [See what to measure](#what-to-measure)

- Arbitrum One, with ETH and WBTC collateral and USDC loans
- Tiered liquidation bonuses and per-asset collateral ratios
- Staged launch with deposit caps; cost and timeline depend on scope ([our cost guides](/cost))

> - **What it is:** an illustrative walkthrough of a USDC lending market on Arbitrum, from economic modeling and contract design to audit and a staged launch.
> - **Who it is for:** DeFi founders and protocol teams planning a lending market, and anyone deciding how much stress testing a launch needs.
> - **Key lesson:** a lending protocol can be correct line by line and still fail. The liquidation incentives and collateral ratios decide whether it stays solvent in a crash.

---

## The Scenario and the Goal

In this scenario, a DeFi team has a lending design, a target chain and a launch date, but no audited code. They want a simple market at launch: deposit ETH or WBTC as collateral, borrow USDC, and earn yield by supplying USDC.

The brief has three requirements:

1. **No bad debt.** Depositors must be able to withdraw in full, even after a crash.
2. **Competitive rates** for USDC suppliers and borrowers against established lending markets on Arbitrum.
3. **A launch within six months,** including an independent audit.

## The Pre-Launch Finding That Changed the Design

Before writing the final contracts, we would model the protocol's economics under stress. A useful reference case is 12 March 2020, when ETH fell almost $100 from about $193 within roughly a day and many lending positions could not be liquidated in time. On MakerDAO that day, 36.6% of liquidation auctions were won with zero bids, and $8.32 million of collateral was lost to them ([Whiterabbit analysis](https://medium.com/@whiterabbit_hq/black-thursday-for-makerdao-8-32-million-was-liquidated-for-0-dai-36b83cac56b6)).

In the scenario, the simulation drops ETH 40% over four hours against the team's proposed parameters:

| Parameter | Proposed design | What the simulation shows |
|---|---|---|
| Minimum collateral ratio | 140% for all collateral | Positions go underwater before liquidators reach them |
| Liquidation bonus | Flat 5% | Liquidators have no reason to clear the deepest positions first |
| Bad debt | — | Undercollateralized positions accumulate in the weeks after the drop |

The contracts have no bug. The incentives are wrong. With a flat bonus, liquidating a position just under the threshold pays the same as one deep underwater, so bots take the easy ones while the dangerous ones grow. Academic work on DeFi liquidations describes the same pattern: [Gudgeon et al.](https://ar5iv.labs.arxiv.org/html/2002.08099) showed that a lending protocol can become undercollateralized in a crash for plausible parameters, and [Qin et al.](https://arxiv.org/pdf/2212.07306) recommend liquidation incentives that change with risk.

## The Fix: Tiered Liquidation Bonuses and Higher Collateral Ratios

The design makes two changes and re-runs every scenario.

| Health factor | Liquidation bonus | Why |
|---|---|---|
| 0.9–1.0 | 5% | Normal liquidations, minimal cost to the borrower |
| 0.8–0.9 | 8% | Makes deeper positions more attractive to liquidate |
| Below 0.8 | 12% | Ensures the most dangerous positions are cleared first |

The minimum collateral ratio rises from 140% to 150% for ETH and 160% for WBTC, which has thinner on-chain liquidity. The goal is that the March 2020-style simulation liquidates every position before it becomes insolvent. Parameters are tuned until it does.

Each liquidation is also capped at 50% of a position. Smaller liquidations sell less collateral at once, which limits the price impact that can push other positions underwater.

## Technical Implementation

| Component | Choice |
|---|---|
| Chain | Arbitrum One |
| Collateral | ETH and WBTC only at launch |
| Debt asset | USDC |
| Minimum collateral ratio | 150% (ETH), 160% (WBTC) |
| Liquidation bonus | Tiered: 5%, 8%, 12% by health factor |
| Close factor | 50% of a position per liquidation |
| Interest rate model | Two-slope curve with a kink at 80% utilization |
| Oracle | Chainlink price feeds with a 1-hour staleness check |
| Circuit breaker | Pauses new borrowing if price moves more than 15% in an hour; liquidations continue |

### Oracle and circuit breaker

Most lending exploits start with a wrong price. The oracle adapter rejects prices older than one hour. If a price moves more than 15% within an hour, the circuit breaker stops new borrowing so nobody can open a risky position at a bad price, but liquidations keep running. Pausing liquidations in a crash is how bad debt builds up.

### Testing and audit

Contracts are written test-first against invariants the protocol must always keep, such as "total borrows never exceed total supply" and "a position below health factor 1.0 is always liquidatable". Property-based tests in Foundry exercise these rules with random sequences of deposits, borrows, price moves and liquidations. We recommend an independent audit firm review the code before mainnet. See our [smart contract audit process](/process/smart-contract-audit-process).

### Launch

The mainnet launch is staged, with deposit caps raised over the first weeks as monitoring confirms the liquidation bots and oracle behave as modeled.

## What to Measure

No live results are claimed for this illustrative scenario. These are the metrics we would track after launch to check whether the design is working.

| Metric | How to measure it | Why it matters |
|---|---|---|
| Bad debt events | Positions whose debt exceeds collateral value after liquidation, from on-chain accounting | The core solvency test the design exists to pass |
| Liquidation timeliness | Share of positions liquidated before health factor reaches the insolvency point | Shows whether tiered bonuses attract liquidators to the riskiest positions |
| Total value locked | Sum of supplied assets in the protocol contracts | Indicates whether caps can be raised safely |
| Supply APY and borrow APR | Rate model outputs at observed utilization | Checks the brief's goal of competitive rates |
| Oracle staleness and circuit-breaker triggers | Event logs from the oracle adapter and breaker | Confirms price safeguards fire when intended |
| Protocol revenue | Reserve share of borrow interest | Shows whether the market can fund its own reserves |

Cost and timeline depend on scope, collateral types and audit choice. See [our cost guides](/cost) and [example engagements](/example-engagements).

## What Other Lending Teams Can Take From This

1. **Stress-test the economics, not just the code.** An audit checks that contracts do what they say. It does not check whether the parameters keep the protocol solvent in a crash.
2. **Make liquidation pay more where risk is higher.** A flat bonus lets the riskiest positions wait.
3. **Never pause liquidations.** Pause new borrowing in a price shock; let liquidations run.
4. **Launch with caps.** Raise limits as live data confirms the model.
5. **Start with liquid collateral.** Thin markets make liquidations expensive and slow.

## Related Pages

- [DeFi development company](/services/defi-development-company): how we build DeFi protocols.
- [DeFi protocol security](/process/defi-protocol-security): the threats we design against.
- [DeFi yield aggregator case study](/case-studies/case-study-defi-yield-aggregator): a critical finding fixed before launch.
- [Example engagements](/example-engagements): scope, team and budget for a lending protocol.
- [All case studies](/case-studies)

## Frequently Asked Questions

### How do you stress-test a DeFi lending protocol before launch?

We simulate fast price crashes, such as a 40% ETH drop in four hours, against the proposed collateral ratios, liquidation bonuses and liquidator behavior. The test shows whether every position can be liquidated before it becomes insolvent and how much bad debt would remain if not.

### What is a tiered liquidation bonus?

A liquidation reward that grows as a position becomes riskier. In this design, liquidators earn 5% for health factors between 0.9 and 1.0, 8% between 0.8 and 0.9, and 12% below 0.8, so the most dangerous positions are cleared first.

### How does the liquidation engine keep up during a crash?

Three mechanisms: tiered bonuses make liquidators compete for the riskiest positions; a 50% close factor limits how much collateral is sold at once; and the circuit breaker pauses new borrowing, not liquidations, when prices move more than 15% in an hour.

### Why launch with only ETH and WBTC?

They have the deepest on-chain liquidity, so liquidations can sell collateral quickly with low price impact. More collateral types can be added once their liquidity and oracle quality are modeled the same way.

### What does a lending protocol like this cost to build?

It depends on scope: the number of collateral types, the depth of economic modeling, the frontend and the audit. See [our cost guides](/cost) and [example engagements](/example-engagements) for typical budgets.

### Does an audit catch economic risks like this one?

Not usually. Audits focus on whether code behaves as written. The flaw in this scenario is in the parameters, so it takes economic modeling to find it. We recommend both before any mainnet launch.

## Discuss Your Project

Planning a lending market or reviewing one before launch? Tell us your collateral, chain and parameters, and we will tell you what we would stress-test first.

**[Book a Free Strategy Call](/contact)** · [Explore DeFi development](/services/defi-development-company)
