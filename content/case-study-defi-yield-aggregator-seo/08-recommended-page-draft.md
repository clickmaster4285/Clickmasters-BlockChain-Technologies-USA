# 08 — Recommended Page Draft

## Metadata

- **Title:** DeFi Yield Aggregator Case Study: $28M TVL | Clickmasters (57 chars)
- **Meta description:** How an audit caught a critical harvest race condition in a USDC yield aggregator on Arbitrum before launch, and how it reached $28.4M TVL with zero incidents. (158 chars)
- **URL:** /case-studies/case-study-defi-yield-aggregator (unchanged)
- **H1:** DeFi Yield Aggregator: $28.4M TVL, Zero Incidents, Critical Harvest Bug Fixed Before Launch

## Items for the company to confirm

1. Exploit path: the source says harvest() could be called "multiple times in the same block" before the state update; the page says it could be re-entered before step 3 was recorded. Confirm against the audit report (06 §2.1).
2. Strategy pool names on Arbitrum ("Curve 3pool", "Convex FRAX") (06 §2.2).
3. Period and composition of the 18.2% average net APY (06 §2.3).
4. Wording of the client brief (§ The Client and the Goal).
5. Regression test for double harvests, unit tests and forked-Arbitrum tests before audit (§ The Fix, § Audit and testing).

## Page body

# DeFi Yield Aggregator: $28.4M TVL, Zero Incidents, Critical Harvest Bug Fixed Before Launch

**A DeFi protocol team asked us to build a USDC yield aggregator on Arbitrum for stablecoin depositors who wanted yield without managing positions themselves. The pre-launch audit found one critical flaw: the harvest function could count the same rewards more than once.** We fixed it in four hours, had the fix re-audited, and launched. Six months later the aggregator held $28.4 million with no security incidents.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-at-6-months)

- USDC vault on Arbitrum with four strategies across Aave, Compound, Curve and Convex
- 18 weeks from design to mainnet, $148,000 project cost
- One critical audit finding, fixed and re-audited before any user deposit

> - **What it is:** a case study of a stablecoin yield aggregator, from architecture and the critical audit finding to the fix, launch and six months of operation.
> - **Who it is for:** DeFi teams building vaults or aggregators, and anyone deciding how much time to leave between audit and launch.
> - **Key lesson:** in a yield aggregator, the harvest function is where value enters the vault, so it is where an attacker looks first. It needs the same care as deposits and withdrawals.

---

## The Client and the Goal

The client was a DeFi protocol team targeting stablecoin holders, including institutions, who wanted a single USDC position earning yield from several sources. The aggregator would move deposits between lending markets and stablecoin pools and compound the rewards automatically.

The brief had three requirements:

1. **One deposit, several yield sources,** with the allocation managed by the protocol.
2. **No loss of user funds** from the protocol's own code or from the protocols it integrates.
3. **An audit before launch,** with time in the schedule to fix what it found.

## How the Aggregator Works

The design has three layers, all deployed natively on Arbitrum:

| Layer | Role |
|---|---|
| USDC vault | Accepts deposits and issues vault shares; the share price rises as yield is added |
| Strategy contracts | Each deploys USDC to one yield source and reports its balance |
| Keeper network | Calls harvest on a schedule: claims rewards, sells them for USDC and reinvests |

### Why aggregators are hard to secure

An aggregator composes with several external protocols at once, so its attack surface is the sum of theirs plus its own. A flaw in any integrated pool, or in how the aggregator prices what it gets back, can drain the vault. The 2020 attack on Harvest Finance showed the scale: an attacker used flash loans to move prices in a Curve pool and took about [$24 million from the aggregator's stablecoin vaults](https://rekt.news/harvest-finance-rekt). The code behaved as written; the integration assumptions did not hold.

## The Critical Audit Finding

The harvest function did its work in three steps that were not atomic:

1. Claim rewards from Curve and Convex.
2. Sell the rewards for USDC.
3. Record the reinvested amount in the vault, which raises the share price.

The audit showed that harvest() could be entered again before step 3 had been recorded, and called repeatedly within the same block. Each call added the same reward amount to the share price again, so a single reward event could be counted several times. An attacker who timed a deposit before the repeated harvests and a withdrawal after them would take far more than their share, paid for by every other depositor.

Harvest timing is a known weak point in yield vaults. Public audit-contest reports describe the related attack of [depositing just before a compound call and withdrawing just after](https://reports.immunefi.com/yeet/41638-sc-medium-sandwich-attack-on-compound-function-allows-value-extraction-from-honest-depositors) to capture rewards meant for existing depositors. Here, the double counting made the same idea much more profitable.

## The Fix

| Change | What it prevents |
|---|---|
| Re-entrancy guard (mutex) on harvest() | The function cannot be entered again until the current harvest has finished and recorded its result |
| Minimum harvest interval of 1 block | Harvest cannot run more than once in the same block, so one reward event is counted once |

The fix took four hours to implement. The auditors then re-reviewed the harvest path and confirmed it clean before launch. We also added a regression test that tries to call harvest twice in one block and fails if the share price moves more than once.

## Technical Implementation

### Strategies

At launch the vault allocated to four strategies: Aave USDC, Compound USDC, Curve 3pool and Convex FRAX. Each strategy is a separate contract with the same interface, so the vault never holds protocol-specific logic and a strategy can be removed without touching the others. See our [DeFi protocol security](/process/defi-protocol-security) guide for the integration risks we review for each yield source.

### Harvesting and keepers

Keepers harvest every four hours. Each harvest claims rewards, sells them for USDC and records the reinvestment in a single guarded call. Frequent harvests keep the share price close to the vault's real value, which leaves less reward waiting to be captured by anyone timing deposits.

### Audit and testing

Contracts were tested before audit with unit tests and tests run against forked Arbitrum state, so strategies interacted with the real Aave, Compound, Curve and Convex contracts. The independent audit then reviewed the vault, strategies and harvest path. Our [smart contract audit process](/process/smart-contract-audit-process) explains how we prepare code and handle findings.

## Results at 6 Months

| Metric | Value |
|---|---|
| Total value locked (TVL) | $28.4M |
| Average net APY to depositors | 18.2% |
| Security incidents | 0 |
| Harvest frequency | Every 4 hours (automated) |
| Strategies active | 4 (Aave USDC, Convex FRAX, Curve 3pool, Compound USDC) |

Figures as reported by the client six months after launch. APY is the average net yield paid to depositors over the period.

**Development cost:** $148,000. **Timeline:** 18 weeks.

## What Other Aggregator Teams Can Take From This

1. **Treat harvest as a critical path.** It changes the share price for every depositor, so guard it like a withdrawal.
2. **Record state before external calls finish.** Any gap between moving value and recording it is room for re-entry.
3. **Limit how often value can enter.** A one-block minimum interval costs nothing and closes a class of timing attacks.
4. **Leave time between audit and launch.** This fix took four hours, but the re-audit and testing needed days in the plan.
5. **Review every integration, not just your code.** An aggregator inherits the risks of each protocol it uses.

## Related Pages

- [DeFi development company](/services/defi-development-company): how we build yield products and other DeFi protocols.
- [DeFi protocol launch on Arbitrum](/case-studies/case-study-defi-protocol-launch-arbitrum): an ERC-4626 yield vault that reached $15.2M TVL in 90 days.
- [DeFi lending protocol case study](/case-studies/case-study-defi-lending-protocol): an economic flaw found by stress testing before launch.
- [Smart contract development](/services/smart-contract-development): contract design, testing and audit preparation.
- [Example engagements](/example-engagements): scope, team and budget for DeFi builds.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is a DeFi yield aggregator?

A yield aggregator takes deposits into one vault and spreads them across several yield sources, such as lending markets and liquidity pools. It harvests the rewards, sells them for the deposit asset and reinvests, so depositors earn compounded yield without managing positions themselves.

### What was the critical audit finding?

A race condition in the harvest function. Rewards were claimed and sold before the reinvestment was recorded, and harvest could run again in that gap within the same block. The same reward could be added to the share price several times, letting a well-timed attacker withdraw more than their share.

### How was the harvest bug fixed?

With two changes: a re-entrancy guard (mutex) so harvest cannot be re-entered before it finishes, and a minimum interval of one block between harvests. The fix took four hours and was re-audited and confirmed clean before launch.

### Why are yield aggregators a target for attackers?

They hold pooled deposits and depend on several external protocols, so a flaw in their own code or in any integration can affect every depositor. Harvest and share-price updates are a common focus because that is where value enters the vault.

### What did the aggregator cost and how long did it take?

$148,000 over 18 weeks, from design to mainnet. See [example engagements](/example-engagements) for typical DeFi budgets.

### How often does the aggregator harvest?

Every four hours, triggered automatically by keepers. Each harvest claims rewards, sells them for USDC and reinvests in one guarded transaction.

## Discuss Your Project

Building a vault or aggregator, or preparing one for audit? Send us your architecture and integrations, and we will tell you where we would look first.

**[Book a Free Strategy Call](/contact)** · [Explore DeFi development](/services/defi-development-company)
