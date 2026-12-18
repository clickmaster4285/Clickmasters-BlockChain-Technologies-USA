<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: DeFi Yield Aggregator Case Study: Illustrative Harvest Bug Fix | Clickmasters
Meta description: Illustrative scenario: how a pre-launch audit can catch a harvest race condition in a USDC yield aggregator on Arbitrum, and how to fix it.
URL: /case-studies/case-study-defi-yield-aggregator
Breadcrumb: Home › Case Studies › DeFi Yield Aggregator
Primary keyword: DeFi yield aggregator case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# DeFi Yield Aggregator: Illustrative Case of a Pre-Launch Harvest Bug

**This is an illustrative scenario, not a past client project. It shows how we would build a USDC yield aggregator on Arbitrum for stablecoin depositors, and the kind of critical flaw a pre-launch audit should catch: a harvest function that can count the same rewards more than once.** The scenario walks through the bug, the fix, the re-audit and the controls that should be in place before any user deposit.

**[Book a Free Strategy Call](/contact)** · [See what to measure](#what-to-measure)

- USDC vault on Arbitrum with four strategies across Aave, Compound, Curve and Convex
- Re-entrancy guard and minimum harvest interval on the harvest path
- Cost and timeline depend on scope and audit choice ([our cost guides](/cost))

> - **What it is:** an illustrative walkthrough of a stablecoin yield aggregator, from architecture and a critical audit finding to the fix and launch.
> - **Who it is for:** DeFi teams building vaults or aggregators, and anyone deciding how much time to leave between audit and launch.
> - **Key lesson:** in a yield aggregator, the harvest function is where value enters the vault, so it is where an attacker looks first. It needs the same care as deposits and withdrawals.

---

## The Scenario and the Goal

In this scenario, a DeFi protocol team targets stablecoin holders, including institutions, who want a single USDC position earning yield from several sources. The aggregator moves deposits between lending markets and stablecoin pools and compounds the rewards automatically.

The brief has three requirements:

1. **One deposit, several yield sources,** with the allocation managed by the protocol.
2. **No loss of user funds** from the protocol's own code or from the protocols it integrates.
3. **An audit before launch,** with time in the schedule to fix what it finds.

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

In the scenario, the harvest function does its work in three steps that are not atomic:

1. Claim rewards from Curve and Convex.
2. Sell the rewards for USDC.
3. Record the reinvested amount in the vault, which raises the share price.

The audit shows that harvest() can be re-entered through an external call during the reward swap, before step 3 is recorded. Each nested call adds the same reward amount to the share price again, so a single reward event can be counted several times within one transaction. An attacker who wraps a deposit, the nested harvests and a withdrawal into that transaction would take far more than their share, paid for by every other depositor.

Harvest timing is a known weak point in yield vaults. Public audit-contest reports describe the related attack of [depositing just before a compound call and withdrawing just after](https://reports.immunefi.com/yeet/41638-sc-medium-sandwich-attack-on-compound-function-allows-value-extraction-from-honest-depositors) to capture rewards meant for existing depositors. Double counting would make the same idea much more profitable.

## The Fix

| Change | What it prevents |
|---|---|
| Re-entrancy guard (mutex) on harvest() | The function cannot be entered again until the current harvest has finished and recorded its result |
| Minimum harvest interval of 1 block | A second line of defense: even through another path, harvest cannot run twice in one block, so one reward event is counted once |

After the fix, the auditors would re-review the harvest path before launch. A regression test tries to re-enter harvest through a mock swap router and fails if the share price moves more than once per harvest.

## Technical Implementation

### Strategies

At launch the vault allocates to four strategies: Aave USDC, Compound USDC, Curve 2pool (USDC/USDT) and Convex FRAX. Each strategy is a separate contract with the same interface, so the vault never holds protocol-specific logic and a strategy can be removed without touching the others. See our [DeFi protocol security](/process/defi-protocol-security) guide for the integration risks we review for each yield source.

### Harvesting and keepers

Keepers harvest every four hours. Each harvest claims rewards, sells them for USDC and records the reinvestment in a single guarded call. Frequent harvests keep the share price close to the vault's real value, which leaves less reward waiting to be captured by anyone timing deposits.

### Audit and testing

Contracts are tested before audit with unit tests and tests run against forked Arbitrum state, so strategies interact with the real Aave, Compound, Curve and Convex contracts. An independent audit then reviews the vault, strategies and harvest path. Our [smart contract audit process](/process/smart-contract-audit-process) explains how we prepare code and handle findings.

## What to Measure

No live results are claimed for this illustrative scenario. These are the metrics we would track after launch.

| Metric | How to measure it | Why it matters |
|---|---|---|
| Total value locked (TVL) | Vault total assets across all strategies over time | Shows depositor adoption and concentration risk per strategy |
| Net APY to depositors | Change in share price over time, after fees | The product's core promise |
| Share-price jumps per harvest | Share-price change per harvest event, flagged if it moves more than once in a block | Direct check that the harvest fix holds in production |
| Harvest reliability | Keeper calls executed versus scheduled | Missed harvests leave rewards exposed to deposit timing |
| Security incidents | Monitoring alerts, paused strategies and post-mortems | The brief's first requirement: no loss of user funds |
| Strategy allocation | Share of assets per strategy contract | Keeps exposure to any one integrated protocol in check |

Cost and timeline depend on the number of strategies and the audit scope. See [our cost guides](/cost) and [example engagements](/example-engagements).

## What Other Aggregator Teams Can Take From This

1. **Treat harvest as a critical path.** It changes the share price for every depositor, so guard it like a withdrawal.
2. **Record state before external calls finish.** Any gap between moving value and recording it is room for re-entry.
3. **Limit how often value can enter.** A one-block minimum interval costs nothing and closes a class of timing attacks.
4. **Leave time between audit and launch.** A fix can be quick, but the re-audit and testing need days in the plan.
5. **Review every integration, not just your code.** An aggregator inherits the risks of each protocol it uses.

## Related Pages

- [DeFi development company](/services/defi-development-company): how we build yield products and other DeFi protocols.
- [DeFi protocol launch on Arbitrum](/case-studies/case-study-defi-protocol-launch-arbitrum): an illustrative ERC-4626 yield vault build with timelocked upgrades.
- [DeFi lending protocol case study](/case-studies/case-study-defi-lending-protocol): an economic flaw found by stress testing before launch.
- [Smart contract development](/services/smart-contract-development): contract design, testing and audit preparation.
- [Example engagements](/example-engagements): scope, team and budget for DeFi builds.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is a DeFi yield aggregator?

A yield aggregator takes deposits into one vault and spreads them across several yield sources, such as lending markets and liquidity pools. It harvests the rewards, sells them for the deposit asset and reinvests, so depositors earn compounded yield without managing positions themselves.

### What is the critical audit finding in this scenario?

A race condition in the harvest function. Rewards are claimed and sold before the reinvestment is recorded, and harvest can be re-entered in that gap through an external call during the swap. The same reward could be added to the share price several times, letting a well-timed attacker withdraw more than their share.

### How is the harvest bug fixed?

With two changes: a re-entrancy guard (mutex) so harvest cannot be re-entered before it finishes, and a minimum interval of one block between harvests. The fix is then re-audited before launch.

### Why are yield aggregators a target for attackers?

They hold pooled deposits and depend on several external protocols, so a flaw in their own code or in any integration can affect every depositor. Harvest and share-price updates are a common focus because that is where value enters the vault.

### What does a yield aggregator like this cost to build?

It depends on scope: the number of strategies, the integrations and the audit. See [our cost guides](/cost) and [example engagements](/example-engagements) for typical DeFi budgets.

### How often does the aggregator harvest?

Every four hours in this design, triggered automatically by keepers. Each harvest claims rewards, sells them for USDC and reinvests in one guarded transaction.

## Discuss Your Project

Building a vault or aggregator, or preparing one for audit? Send us your architecture and integrations, and we will tell you where we would look first.

**[Book a Free Strategy Call](/contact)** · [Explore DeFi development](/services/defi-development-company)
