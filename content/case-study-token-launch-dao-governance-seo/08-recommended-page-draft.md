# 08 — Recommended Page Draft

## Metadata

- **Title:** Token Launch and DAO Case Study: 3,400 Holders | Clickmasters (61 chars)
- **Meta description:** How we designed a fixed-supply governance token, vesting, a 12,000-address airdrop and an on-chain DAO for a DeFi protocol, with governance live in 90 days. (156 chars)
- **URL:** /case-studies/case-study-token-launch-dao-governance (unchanged)
- **H1:** Protocol Token Launch: 12,000-Address Airdrop, 3,400 Holders, DAO Governance Live in 90 Days

## Items for the company to confirm

1. Stress-test timing: the source says investor selling exceeds demand "in month 2", which conflicts with the 6-month investor cliff; the page says "once investor tokens began to unlock" (06 §2.4).
2. Excerpt, title and hero text in data/case-studies.js still state "18-month team vesting", "4-year emission schedule" and "Governance Live in 6 Months"; these conflict with the body and are not used (06 §2).
3. Wording of the client brief (§ The Client and the Goal).
4. Airdrop claim tooling and DAO interface features as described (§ Airdrop and DAO interface).

## Page body

# Protocol Token Launch: 12,000-Address Airdrop, 3,400 Holders, DAO Governance Live in 90 Days

**A DeFi infrastructure protocol with an existing user base asked us to design and launch its governance token: supply, allocation, vesting, an airdrop to past users and on-chain governance.** Before launch, our sell-pressure stress test showed that early investor selling could swamp demand if the price fell, so we added an extra lock-up and an automatic buy-back fund. The DAO was live 90 days after launch, and at six months the token traded 18% above its launch price.

**[Book a Free Strategy Call](/contact)** · [See the results](#results)

- 100 million fixed supply, no inflationary emission
- 14 weeks and $78,000 for tokenomics, contracts, audit, DAO interface and airdrop tooling
- 12,000 airdrop recipients, 3,400 holders at 90 days, 8 governance proposals in six months

> - **What it is:** a case study of a governance token launch for a DeFi protocol, from tokenomics and vesting to the airdrop, governance contracts and the first six months of DAO votes.
> - **Who it is for:** protocol teams planning a token, and founders deciding how to structure vesting, airdrops and governance thresholds.
> - **Key lesson:** vesting schedules are not just fairness rules. They decide when sell pressure arrives, so they need to be stress-tested against a falling price like any other risk.

---

## The Client and the Goal

The client was a DeFi infrastructure protocol with a history of on-chain users and $12 million raised in a private round before any token existed. They wanted a token that would hand governance to the community without handing early investors an easy exit.

The brief had three requirements:

1. **Reward the users who built the protocol,** in proportion to how much they used it.
2. **Protect the price from early selling** by the team and investors.
3. **Working on-chain governance,** with a timelock between a vote and its execution.

## The Tokenomics Design

Total supply is fixed at 100,000,000 tokens. There is no inflationary emission: the full supply is allocated up front as follows.

| Allocation | Share | Tokens | Vesting and use |
|---|---|---|---|
| Community | 40% | 40,000,000 | Airdrop, liquidity mining and grants (split below) |
| Treasury | 25% | 25,000,000 | Controlled by governance |
| Team | 15% | 15,000,000 | 4-year vesting, 12-month cliff |
| Investors | 15% | 15,000,000 | 3-year vesting, 6-month cliff, plus an extra lock-up on half (see below) |
| Ecosystem incentives | 5% | 5,000,000 | Ecosystem incentive programs |

The community allocation is split three ways:

| Community use | Share of community | Tokens | How it is distributed |
|---|---|---|---|
| Retroactive airdrop | 60% | 24,000,000 | To historical protocol users, weighted by usage points |
| Liquidity mining | 20% | 8,000,000 | Over 24 months to LP token stakers |
| Future grants | 20% | 8,000,000 | Held in the treasury for a grants program |

Weighting the airdrop by usage points, rather than giving every address the same amount, sends more tokens to the people who used the protocol most. That matters because airdrops are often sold quickly: a [study of major Ethereum and Layer-2 airdrops](https://arxiv.org/abs/2312.02752) found that up to 66% of tokens in some airdrops were sold rapidly, often in the recipient's first transaction after claiming.

## The Sell-Pressure Stress Test

Before launch we modeled what would happen if the token price fell 60% from launch. The result: once investor tokens began to unlock, early investor selling would exceed daily buy demand by about 3×. A falling price would have met a wave of unlocked supply.

We made two changes:

| Mitigation | How it works |
|---|---|
| Extra investor lock-up | 50% of the investor allocation stays locked for a further 6 months after the standard cliff |
| Automatic buy-back fund | 2% of the treasury's USDC is reserved; it activates when the price falls below 0.6 × the 30-day volume-weighted average price (VWAP) |

The lock-up spreads investor supply over a longer period. The buy-back fund adds demand only in a sharp drop, and the trigger uses a 30-day VWAP so a single bad day cannot set it off.

## Governance Contracts

| Component | Choice |
|---|---|
| Token | ERC-20 with ERC20Votes (voting power from delegated balances, checkpointed per block) |
| Governor | OpenZeppelin Governor |
| Voting period | 3 days |
| Quorum | 4% of supply (4,000,000 tokens) |
| Proposal threshold | 0.1% of supply (100,000 tokens) |
| Timelock | 48-hour TimelockController between a passed vote and execution |

These are standard, audited building blocks. [OpenZeppelin's governance documentation](https://docs.openzeppelin.com/contracts/5.x/governance) describes how Governor, ERC20Votes and TimelockController work together. The choices that matter are the numbers. A 0.1% threshold lets serious community members propose without letting anyone spam the DAO. A 4% quorum is reachable with active delegates, and the 48-hour timelock gives holders time to react to a passed proposal before it executes.

### Airdrop and DAO interface

The airdrop used claim tooling built for the launch: eligible addresses and amounts were computed from usage points, and each recipient claimed their tokens on-chain. The DAO interface lets holders delegate, read proposals and vote. Governance went live 90 days after the token launched.

### Audit

The token, vesting, airdrop and governance contracts were audited before launch as part of the $78,000 budget. See our [smart contract audit process](/process/smart-contract-audit-process).

## Results

| Metric | Result |
|---|---|
| Airdrop recipients | 12,000 addresses |
| Unique holders at 90 days | 3,400 |
| Governance proposals in first 6 months | 8 |
| Token price at 6 months vs launch | +18% |
| Proposals that reached quorum | 7 of 8 |
| Private round raised before the token | $12M (client's own raise) |

Figures as reported by the client. Holders at 90 days were fewer than airdrop recipients, which is common: many recipients sell or consolidate. Seven of the eight proposals in the first six months still reached quorum.

**Development cost:** $78,000 for tokenomics, smart contracts, audit, DAO interface and airdrop tooling. **Timeline:** 14 weeks.

## What Other Token Teams Can Take From This

1. **Stress-test unlocks against a falling price.** The vesting schedule decides when supply arrives; model it before you publish it.
2. **Weight airdrops by real usage.** Flat airdrops reward farmers; usage points reward users.
3. **Use a fixed supply when you can.** Without inflationary emission, holders know the maximum dilution on day one.
4. **Set governance thresholds you can actually reach.** A quorum nobody meets stalls the DAO; 7 of 8 proposals passing quorum shows the 4% level worked here.
5. **Put a timelock between vote and execution.** It is the last line of defense against a bad or hostile proposal.

## Related Pages

- [How to launch a token](/howto/how-to-launch-a-token): the steps from tokenomics to listing.
- [DAO governance design](/process/dao-governance-design): how we choose quorum, thresholds and timelocks.
- [Token economics simulator](/calculators/tools-token-economics-simulator): model supply, vesting and sell pressure.
- [GameFi tokenomics case study](/case-studies/case-study-gamefi-tokenomics-bear-market): a dual-token model stress-tested for a 70% price drop.
- [Smart contract development](/services/smart-contract-development): token, vesting and governance contracts.
- [All case studies](/case-studies)

## Frequently Asked Questions

### How was the token supply allocated?

100 million tokens, fixed: 40% community, 25% treasury, 15% team, 15% investors and 5% ecosystem incentives. The community share was split into a retroactive airdrop (60%), liquidity mining over 24 months (20%) and future grants (20%).

### What vesting did the team and investors have?

The team vests over four years with a 12-month cliff. Investors vest over three years with a 6-month cliff, and half of the investor allocation is locked for a further six months after that cliff, added after our stress test.

### What did the stress test find?

At a 60% price decline from launch, early investor selling would have exceeded daily buy demand by about three times once investor tokens unlocked. We added the extra investor lock-up and a buy-back fund that activates below 0.6 × the 30-day VWAP.

### How does the DAO governance work?

Holders with at least 0.1% of supply can make a proposal. Voting runs for three days and needs a 4% quorum. Passed proposals wait 48 hours in a timelock before they execute. It is built on OpenZeppelin Governor with an ERC20Votes token.

### How many people received the airdrop, and how many kept their tokens?

12,000 addresses received the airdrop, weighted by usage points. At 90 days the token had 3,400 unique holders. Fewer holders than recipients is common after airdrops, as some recipients sell or consolidate.

### What did the token launch cost and how long did it take?

$78,000 over 14 weeks, covering tokenomics design, smart contracts, the audit, the DAO interface and airdrop tooling. See [example engagements](/example-engagements) for typical budgets.

## Discuss Your Project

Planning a token or a DAO? Send us your allocation draft and vesting schedule, and we will tell you where we expect sell pressure and how we would test it.

**[Book a Free Strategy Call](/contact)** · [Explore smart contract development](/services/smart-contract-development)
