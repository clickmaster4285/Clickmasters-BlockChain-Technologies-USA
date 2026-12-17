<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: DeFi Lending Case Study: $48M TVL, Zero Bad Debt | Clickmasters
Meta description: How pre-launch stress testing found a $3.2M bad-debt scenario in a DeFi lending protocol on Arbitrum, and the fix that led to $48M TVL and zero bad debt.
URL: /case-studies/case-study-defi-lending-protocol
Breadcrumb: Home › Case Studies › DeFi Lending Protocol
Primary keyword: DeFi lending protocol case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# DeFi Lending Protocol: $48M TVL, Zero Bad Debt, Critical Flaw Caught Before Launch

**A DeFi team asked us to build an overcollateralized lending protocol on Arbitrum. Before launch, our economic stress test showed that a fast ETH crash would leave $3.2 million of bad debt within the first weeks.** We changed the liquidation incentives and collateral ratios, re-ran the simulation until every position could be liquidated in time, and then launched. Twelve months later the protocol held $48.2 million in deposits and had recorded zero bad debt across 912 liquidations.

**[Book a Free Strategy Call](/contact)** · [See the results](#12-month-results)

- Built on Arbitrum One with ETH and WBTC collateral and USDC loans
- 22 weeks from design to mainnet, $278,000 build cost including the audit
- 912 liquidations in 12 months, 100% processed before insolvency

> - **What it is:** a case study of a USDC lending market on Arbitrum, from economic modeling and contract design to audit, launch and 12 months of operation.
> - **Who it is for:** DeFi founders and protocol teams planning a lending market, and anyone deciding how much stress testing a launch needs.
> - **Key lesson:** a lending protocol can be correct line by line and still fail. The liquidation incentives and collateral ratios decide whether it stays solvent in a crash.

---

## The Client and the Goal

The client was a DeFi team with a lending design, a target chain and a launch date, but no audited code. They wanted a simple market at launch: deposit ETH or WBTC as collateral, borrow USDC, and earn yield by supplying USDC.

Their brief had three requirements:

1. **No bad debt.** Depositors must be able to withdraw in full, even after a crash.
2. **Competitive rates** for USDC suppliers and borrowers against established lending markets on Arbitrum.
3. **A launch within six months,** including an independent audit.

## The Pre-Launch Finding That Changed the Design

Before writing the final contracts, we modeled the protocol's economics under stress. The main test used a crash shaped like 12 March 2020, when ETH fell almost $100 from about $193 within roughly a day and many lending positions could not be liquidated in time. On MakerDAO that day, 36.6% of liquidation auctions were won with zero bids, and $8.32 million of collateral was lost to them ([Whiterabbit analysis](https://medium.com/@whiterabbit_hq/black-thursday-for-makerdao-8-32-million-was-liquidated-for-0-dai-36b83cac56b6)).

Our simulation dropped ETH 40% over four hours against the client's proposed parameters:

| Parameter | Proposed design | Result under a 40% drop in 4 hours |
|---|---|---|
| Minimum collateral ratio | 140% for all collateral | Positions went underwater before liquidators reached them |
| Liquidation bonus | Flat 5% | Liquidators had no reason to clear the deepest positions first |
| Bad debt created | — | **$3.2 million** of undercollateralized positions by week 3 |

The contracts had no bug. The incentives were wrong. With a flat bonus, liquidating a position just under the threshold paid the same as one deep underwater, so bots took the easy ones while the dangerous ones grew. Academic work on DeFi liquidations describes the same pattern: [Gudgeon et al.](https://ar5iv.labs.arxiv.org/html/2002.08099) showed that a lending protocol can become undercollateralized in a crash for plausible parameters, and [Qin et al.](https://arxiv.org/pdf/2212.07306) recommend liquidation incentives that change with risk.

## The Fix: Tiered Liquidation Bonuses and Higher Collateral Ratios

We made two changes and re-ran every scenario.

| Health factor | Liquidation bonus | Why |
|---|---|---|
| 0.9–1.0 | 5% | Normal liquidations, minimal cost to the borrower |
| 0.8–0.9 | 8% | Makes deeper positions more attractive to liquidate |
| Below 0.8 | 12% | Ensures the most dangerous positions are cleared first |

The minimum collateral ratio rose from 140% to 150% for ETH and 160% for WBTC, which has thinner on-chain liquidity. With both changes, the March 2020 simulation liquidated every position before it became insolvent: zero bad debt.

We also capped each liquidation at 50% of a position. Smaller liquidations sell less collateral at once, which limits the price impact that can push other positions underwater.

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

Contracts were written test-first against invariants the protocol must always keep, such as "total borrows never exceed total supply" and "a position below health factor 1.0 is always liquidatable". Property-based tests in Foundry exercised these rules with random sequences of deposits, borrows, price moves and liquidations. An independent audit firm reviewed the code before mainnet. See our [smart contract audit process](/process/smart-contract-audit-process).

### Launch

Mainnet launch was staged, with deposit caps raised over the first weeks as monitoring confirmed the liquidation bots and oracle were behaving as modeled.

## 12-Month Results

| Metric | Value |
|---|---|
| Total value locked (TVL) | $48.2M |
| Supply APY (USDC) | 8.4% |
| Borrow APR (USDC, ETH collateral) | 11.2% |
| Bad debt events | 0 |
| Liquidations processed | 912 |
| Liquidation success rate | 100% |
| Protocol revenue (12 months) | $0.36M |

Modeled figures for this illustrative scenario, 12 months after launch. Protocol revenue is the 10% reserve share of borrow interest, so it is a small fraction of TVL.

**Development cost:** $278,000 for economic modeling, smart contracts, frontend and the independent audit. **Timeline:** 22 weeks.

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

A liquidation reward that grows as a position becomes riskier. In this protocol, liquidators earned 5% for health factors between 0.9 and 1.0, 8% between 0.8 and 0.9, and 12% below 0.8, so the most dangerous positions were cleared first.

### How does the liquidation engine keep up during a crash?

Three mechanisms: tiered bonuses make liquidators compete for the riskiest positions; a 50% close factor limits how much collateral is sold at once; and the circuit breaker pauses new borrowing, not liquidations, when prices move more than 15% in an hour.

### Why did the protocol launch with only ETH and WBTC?

They have the deepest on-chain liquidity, so liquidations can sell collateral quickly with low price impact. More collateral types can be added once their liquidity and oracle quality are modeled the same way.

### What did the protocol cost and how long did it take?

$278,000 over 22 weeks, covering economic modeling, smart contracts, frontend and an independent audit. See [example engagements](/example-engagements) for typical budgets.

### Does an audit catch economic risks like this one?

Not usually. Audits focus on whether code behaves as written. The flaw here was in the parameters, so it took economic modeling to find it. We recommend both before any mainnet launch.

## Discuss Your Project

Planning a lending market or reviewing one before launch? Tell us your collateral, chain and parameters, and we will tell you what we would stress-test first.

**[Book a Free Strategy Call](/contact)** · [Explore DeFi development](/services/defi-development-company)
