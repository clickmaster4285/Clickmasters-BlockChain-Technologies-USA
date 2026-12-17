# 08 — Recommended Page Draft

## Metadata

- **Title:** DeFi Vault Launch on Arbitrum: $15M TVL in 90 Days | Clickmasters (65 chars)
- **Meta description:** How we built and launched an audited ERC-4626 yield vault on Arbitrum with Aave, Compound and Morpho strategies, and how it reached $15.2M TVL in 90 days. (154 chars)
- **URL:** /case-studies/case-study-defi-protocol-launch-arbitrum (unchanged)
- **H1:** DeFi Protocol Launch on Arbitrum: Yield Vault at $15.2M TVL in 90 Days

## Items for the company to confirm

1. Audit firm: the source names it; the page says "an independent audit firm". Remove the name from data/case-studies.js or get written permission.
2. Fee structure and what "protocol revenue" includes ($76,000 in 90 days looks high against the yield paid to users; see 06 §2).
3. Whether the 1-hour timelock applies to the emergency pause or to unpausing.
4. Wording of the client brief (§ The Client and the Goal).
5. Strategy interface and timelocked strategy additions as described (§ Pluggable strategies).
6. Share-math testing against the ERC-4626 inflation attack before the audit (§ Share accounting).

## Page body

# DeFi Protocol Launch on Arbitrum: Yield Vault at $15.2M TVL in 90 Days

**A DeFi startup asked us to build and launch a yield optimization vault on Arbitrum: one deposit, automatically allocated and compounded across Aave, Compound and Morpho.** We built it to the ERC-4626 vault standard, put upgrades behind a 48-hour timelock and a 3-of-5 multisig, and had the code independently audited before mainnet. Ninety days after launch the vault held $15.2 million from 847 depositors, and the standard interface had opened its largest single source of deposits.

**[Book a Free Strategy Call](/contact)** · [See the results](#90-day-results)

- Built on Arbitrum One as an ERC-4626 vault with pluggable Aave, Compound and Morpho strategies
- 22 weeks from kickoff to mainnet; $195,000 development plus a $45,000 independent audit
- $15.2M TVL, 847 depositors and $76,000 cumulative protocol revenue at day 90

> - **What it is:** a case study of a yield vault on Arbitrum, from architecture and security controls to audit, launch and the first 90 days of growth.
> - **Who it is for:** DeFi founders planning a vault or yield product, and teams deciding how to split a launch budget between security and distribution.
> - **Key lesson:** a standard interface is a growth channel. Because the vault followed ERC-4626, a yield aggregator could list it without custom work, and that listing supplied $3.2 million of the $7.4 million TVL at day 60.

---

## The Client and the Goal

The client was an early-stage DeFi startup. The protocol is live, so we keep its name confidential. The product idea was simple for users: deposit once, and the vault moves the funds between lending markets and compounds the yield, so nobody has to claim and redeposit rewards by hand.

The brief had four requirements:

1. **Several yield sources:** Aave, Compound and Morpho at launch, with room to add more without migrating deposits.
2. **No single key** that could move funds or upgrade the contracts.
3. **An independent audit** before the first user deposit.
4. **Mainnet in under six months,** audit included.

## The Architecture

| Component | Choice | Why |
|---|---|---|
| Vault standard | ERC-4626 tokenized vault | One deposit, withdraw and share-accounting interface that wallets and aggregators already support |
| Strategies | Pluggable contracts for Aave, Compound and Morpho | Each yield source is a separate contract; adding one does not touch user deposits |
| Harvesting | Chainlink Automation keepers | Harvest and compound triggers run on schedule without manual transactions |
| Upgrades | UUPS proxy behind a 48-hour timelock | Every upgrade is visible on-chain two days before it takes effect, so users can exit first |
| Admin | 3-of-5 Safe multisig | No single person or key controls funds or upgrades |
| Emergency control | Emergency pause with a 1-hour timelock | A defined, short path to stop the vault if a dependency fails |
| Chain | Arbitrum One | Low fees for frequent harvests and small deposits |

The [ERC-4626 standard](https://eips.ethereum.org/EIPS/eip-4626) defines how a vault takes deposits, issues shares and converts between the two. Following it exactly, rather than writing a custom interface, mattered more for growth than any feature we added. We explain why under [What Drove TVL Growth](#what-drove-tvl-growth).

## Technical Implementation

### Pluggable strategies

Every strategy contract exposes the same small set of functions: deploy assets, withdraw assets, report its balance and harvest. The vault sees only that interface, so it holds no Aave-, Compound- or Morpho-specific code. Moving funds between sources is a call on the vault, and a new source is a new strategy contract, reviewed and added through the timelock.

### Share accounting

Share-based vaults have a well-known weak point: the first deposits. An attacker who donates assets to a nearly empty vault can inflate the share price so the next depositor receives too few shares. [OpenZeppelin's ERC-4626 documentation](https://docs.openzeppelin.com/contracts/5.x/erc4626) describes this inflation attack and a virtual-offset defense. We tested the vault's share math against this attack, along with rounding on deposits and withdrawals, before the audit.

### Morpho strategy circuit breaker

Aave and Compound can pause their own markets in an emergency. Morpho Blue cannot. Its markets are permissionless and [immutable once deployed](https://docs.morpho.org/learn/concepts/blue/), oracle included, and there is no pause to fall back on. If a Morpho market's oracle failed, the vault would keep sending funds to it.

We added a separate circuit breaker inside the Morpho strategy. It checks the health of the market's oracle on its own and, if a check fails, stops new allocation to Morpho while the Aave and Compound strategies keep running. Depositors keep earning from the healthy sources instead of the whole vault stopping.

### Upgrades, keys and audit

The vault and strategies sit behind a UUPS proxy. Upgrades go through a 48-hour timelock controlled by a 3-of-5 Safe multisig, and an emergency pause runs on a 1-hour timelock. An independent audit firm reviewed the contracts before mainnet; the audit cost $45,000 of the budget. See our [smart contract audit process](/process/smart-contract-audit-process) for how we prepare code for review.

### Keepers and launch

Chainlink Automation keepers trigger harvests, so compounding does not depend on a team member being online. After launch the team published weekly oracle health reports and daily TVL figures on a public Dune dashboard.

## 90-Day Results

| Metric | Day 30 | Day 60 | Day 90 |
|---|---|---|---|
| Total value locked (TVL) | $2.1M | $7.4M | $15.2M |
| Unique depositors | 189 | 412 | 847 |
| Protocol revenue (cumulative) | $8,400 | $29,600 | $76,000 |
| APY delivered to users | 5.8% | 6.2% | 5.9% |

Figures as reported by the client for the first 90 days after launch. TVL grew about 7× between day 30 and day 90, and depositors about 4.5×, while the yield paid to users stayed close to 6%.

**Development cost:** $240,000 ($195,000 development plus $45,000 for the independent security audit). **Timeline:** 22 weeks.

## What Drove TVL Growth

### A standard interface that aggregators could list

Yield aggregators route deposits to whichever vault pays most, but only to vaults they can integrate. Because this vault implemented ERC-4626 exactly, an aggregator could add it like any other compliant vault. A yield aggregator listed it in week 6, and that listing accounted for $3.2 million of the $7.4 million TVL at day 60.

### Public data instead of marketing

Weekly oracle health reports and a daily TVL dashboard let depositors check the vault for themselves. In the client's view, this built trust faster than paid promotion did.

## What Other DeFi Teams Can Take From This

1. **Follow the standard exactly.** ERC-4626 compliance turned aggregators into a distribution channel at no extra cost.
2. **Plan for dependencies that cannot pause.** Each yield source has different emergency controls; design a circuit breaker for the ones that have none.
3. **Make upgrades slow and visible.** A 48-hour timelock and a multisig give users time to react and remove single-key risk.
4. **Budget the audit from day one.** Here it was about 19% of the total cost and was scheduled before launch, not after.
5. **Publish your numbers.** Open oracle and TVL data answered depositor questions before they were asked.

## Related Pages

- [DeFi development company](/services/defi-development-company): how we build vaults, lending markets and other DeFi protocols.
- [DeFi yield aggregator case study](/case-studies/case-study-defi-yield-aggregator): another Arbitrum yield product, where the audit caught a critical harvest bug before launch.
- [DeFi lending protocol case study](/case-studies/case-study-defi-lending-protocol): stress testing a lending market on Arbitrum before launch.
- [How to launch a DeFi protocol](/howto/how-to-launch-defi-protocol): the steps from design to mainnet.
- [DeFi protocol security](/process/defi-protocol-security): the threats we design against.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is an ERC-4626 vault?

ERC-4626 is the Ethereum standard for tokenized vaults. It defines how a vault accepts deposits, issues shares and converts shares back to assets. Wallets, dashboards and yield aggregators that support the standard can work with any compliant vault without custom integration.

### How did the vault reach $15M TVL in 90 days?

Two things drove it. A yield aggregator listed the vault in week 6 because it was ERC-4626 compliant, which brought $3.2 million of the $7.4 million TVL at day 60. Public oracle health reports and a daily TVL dashboard also gave depositors data they could check themselves.

### How did you handle Morpho having no pause mechanism?

Morpho Blue markets are permissionless and cannot be paused, unlike Aave and Compound markets. We added a circuit breaker in the Morpho strategy contract that monitors the market's oracle health independently and can stop allocation to Morpho while the Aave and Compound strategies keep operating.

### How were upgrades and admin keys secured?

The contracts use a UUPS upgradeable proxy behind a 48-hour timelock, and the admin role is a 3-of-5 Safe multisig. No single key can move funds or push an upgrade, and every upgrade is visible on-chain two days before it takes effect.

### What did the launch cost and how long did it take?

$240,000 over 22 weeks: $195,000 for development and $45,000 for the independent security audit. See [example engagements](/example-engagements) for typical budgets.

### What do keepers do in a yield vault?

Keepers are automated bots that call functions on a schedule or when conditions are met. Here, Chainlink Automation keepers trigger harvests, which claim rewards and compound them back into the strategies, so the vault does not rely on someone sending transactions by hand.

## Discuss Your Project

Planning a vault or yield product? Tell us your chain, yield sources and launch date, and we will tell you which controls and integrations we would build first.

**[Book a Free Strategy Call](/contact)** · [Explore DeFi development](/services/defi-development-company)
