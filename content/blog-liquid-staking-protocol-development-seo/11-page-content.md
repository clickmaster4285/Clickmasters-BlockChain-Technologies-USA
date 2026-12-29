<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/liquid-staking-protocol-development). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: Liquid Staking Protocol Development | ClickMasters
Primary keyword: liquid staking protocol (used in the longer form "liquid staking protocol development").
Secondary: liquid staking token, how liquid staking works, liquid staking vs native staking, liquid staking risks, liquid staking architecture, liquid staking withdrawal queue, liquid staking validator management.
Not targeted (owned elsewhere): "staking smart contract" and reward distribution (/services/defi-staking-distribution-architecture); "DeFi development company" (/services/defi-development-company); validator recovery (/blogs/ethereum-validator-disaster-recovery); upgrade process (/blogs/defi-protocol-upgrades); staking yields (/news/ethereum-staking-yields-2025); restaking (/news/eigenlayer-restaking-analysis).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit recommended, free strategy call, published cost ranges). No claim that ClickMasters has built a liquid staking protocol.
-->

# Liquid Staking Protocol Development: Architecture, Validators and Redemption

A liquid staking protocol makes two promises: the token tracks the staked assets behind it, and holders can get those assets back. Most of the engineering goes into keeping the second promise when validators lose money or everybody wants to leave.

> - **The receipt token is the easy part.** The work is in deposits, validators, the accounting report and the exit queue.
> - **Exits can be slow.** On 15 December 2026, leaving Ethereum staking took about 26 days.
> - **Stale prices move losses between holders.** In our test, one holder left at yesterday's rate and escaped a loss that everyone else then paid.
> - **Ten operators are not always ten risks.** If they share software or hosting, they can fail as one.

This guide is for founders, DeFi teams and engineers planning a liquid staking platform. It uses Ethereum as the main example and notes what changes on other chains. We wrote a small example pool in Solidity 0.8.28 with OpenZeppelin Contracts 5.6.1 and ran 14 tests on a local network. Figures below come from those tests or our own arithmetic unless a source is linked. The code is for teaching and has not been audited.

## What a Liquid Staking Protocol Does

**A liquid staking protocol pools deposits, stakes them with validators, and gives each depositor a token that represents a share of the pool.** Holders can sell or use that token while the underlying assets stay staked.

| | Native staking | Liquid staking |
|---|---|---|
| **Who runs the validator** | You, or an operator you choose | Operators chosen by the protocol |
| **What you hold** | A staking position | A transferable token |
| **Smallest amount on Ethereum** | 32 ETH per validator | Whatever the protocol accepts |
| **How you leave** | Exit and wait for the network | Redeem through the protocol, or sell the token |
| **Extra risks** | Your own operations | Contracts, oracle, operators, governance, market price |

Liquid staking does not remove staking risk. It spreads it across all holders and adds new layers. It does not guarantee a quick exit either, because a sale needs a buyer and a redemption needs the network to release the stake.

It is also different from staking a project's own token to earn rewards from a treasury. That product has no validators and no network exit queue. Our [staking reward distribution](/services/defi-staking-distribution-architecture) service covers it.

## Liquid Staking Architecture: Six Parts

| Part | Its job | Main decision | If it fails |
|---|---|---|---|
| **Deposit pool** | Takes deposits and holds a cash buffer | How much to keep unstaked | Nobody can leave quickly |
| **Token and share ledger** | Records who owns what share | Rebasing or rising in value | Integrations miscount balances |
| **Operator registry** | Lists operators, keys and limits | Who may run validators | One operator holds too much |
| **Accounting oracle** | Reports validator balances to the contract | Who reports, and within what limits | Everyone trades at a wrong price |
| **Withdrawal queue** | Prices and pays redemptions | When a request gets its price | Losses fall on whoever is slowest |
| **Governance** | Changes fees, limits and code | What it can never do | A key can take the pool |

Smart contracts cover only part of this. The oracle software, the validator monitoring and the exit planner run off-chain, and they need the same care in design and testing.

## From Deposit to Validator

A deposit follows four steps: the contract accepts ETH, mints shares at the current rate, adds the ETH to its buffer, and later sends it to a validator. That last step carries a risk that is easy to miss.

### Withdrawal credentials decide who owns the stake

Every Ethereum validator has withdrawal credentials, which say where its funds go when they leave. The protocol must be that destination. The first deposit made for a validator key fixes its credentials, and later deposits cannot change them.

In 2021 this was [reported as a vulnerability affecting Lido](https://github.com/lidofinance/lido-improvement-proposals/blob/develop/LIPS/lip-5.md). An operator could send a small deposit for its own key first, naming itself as the owner. When the protocol then sent its ETH to the same key, the operator would control all of it. We reproduced the problem in a simple pool, and 32 ETH ended up under the attacker's credentials.

There are two common defenses:

- **Deposit in two steps.** Send 1 ETH, prove that the credentials are yours, then send the rest. In our test, this capped the exposure at 1 ETH.
- **Use a guardian committee.** Lido requires a group of guardians to sign off the state of deposits before ETH moves.

For the first option, [EIP-4788](https://eips.ethereum.org/EIPS/eip-4788) lets a contract check proofs against recent beacon chain data. Our example replaces that proof with a trusted input, so a production build has more to do here.

### Validator size is now a design choice

Since [EIP-7251](https://eips.ethereum.org/EIPS/eip-7251), a validator can hold up to 2,048 ETH instead of 32. A pool of 1 million ETH needs 31,250 validators at the old size, but only 489 at the new maximum.

Fewer validators mean fewer keys and less overhead. There is a side effect on cash. Smaller, older-style validators send rewards above 32 ETH back to the pool automatically. Larger compounding ones [keep rewards until they pass 2,048 ETH](https://ethereum.org/en/staking/withdrawals/), so your buffer no longer refills by itself. You have to request partial withdrawals.

## Liquid Staking Token Design: Rebasing or Value-Accruing

Both models usually record shares inside the contract. They differ in what a wallet shows.

| | Rebasing token | Value-accruing token |
|---|---|---|
| **What changes** | The balance | The value of each token |
| **Example** | [stETH](https://docs.lido.fi/guides/lido-tokens-integration-guide) | wstETH, [rETH](https://docs.rocketpool.net/liquid-staking/overview.md) |
| **Easy for** | Users who want to see 1 token as about 1 ETH | Lending markets, bridges, vaults |
| **Watch for** | Apps that store a fixed balance miss the changes | Users who expect a price of exactly 1 ETH |

Lido offers both, with wstETH as a wrapper around stETH. Its documentation recommends the wrapper unless an app is built to handle balance changes.

**Our recommendation:** build the value-accruing token first. It works with most DeFi contracts without special handling. Add a rebasing view later if your users ask for one.

### The accounting, in one line

The exchange rate is the pool's total ETH divided by its total shares. The total has two parts: the buffer in the contract and the last reported validator balance.

- **Rewards** raise the total, so each share is worth more.
- **Losses** lower it, so each share is worth less.
- **Protocol fees** are taken by minting new shares, and only from rewards.

Never use the contract's raw ETH balance in that formula. In a simple pool that did, an attacker deposited a tiny amount, then sent 10 ETH straight to the contract. The next user deposited 9 ETH and received zero shares, because the inflated rate rounded them down to nothing. Our example tracks its buffer separately, locks a few shares forever at launch, and lets users set the fewest shares they will accept.

## Reward Accounting and the Oracle Report

The contract that issues the token cannot see validator balances directly. A group of oracle members reads them and submits a report. Lido, for example, needs [five of nine members](https://docs.lido.fi/guides/lido-tokens-integration-guide) to send the same data before the rate changes, normally once a day.

This report sets the price of every token, so treat it as the most sensitive input in the system. Ours has four checks:

1. **Agreement.** Two of three members must submit identical data.
2. **An upper limit.** A gain above 0.10% a day is refused.
3. **A lower limit.** A drop of more than 1% changes nothing at first. It stops deposits and payouts until a person has looked.
4. **A match with recent deposits.** If ETH went to validators while the report was being prepared, the report is out of date and is refused.

```solidity
uint256 before = pooled();
uint256 afterEth = buffer + withdrawn + newValidatorEth;
if (afterEth * 10_000 < before * (10_000 - MAX_DOWN_BPS)) {
    lossMode = true; // deposits and payouts stop, the rate does not move yet
    emit LossModeSet(true);
    return;
}
_apply(newValidatorEth, withdrawn, before, afterEth);
```

The fourth check matters more than it looks. Without it, ETH on its way to a validator could be counted twice or not at all.

### Rewards arrive in steps, and people notice

In our example, a holder waited seven days for a report. A second person deposited the same amount minutes before it. Both received the same 0.315 ETH.

Smaller, more frequent reports shrink that prize, and so does releasing each gain gradually. A long exit queue helps as well, but only if the token cannot be sold immediately at the new rate.

## Validator Management: Selection, Limits and Monitoring

Choosing operators is a trade between control, openness and how much of the pool can be lost at once.

| Model | How it works | Strength | Weakness |
|---|---|---|---|
| **Approved list** | Governance picks known companies | Accountable, quick to coordinate | Few operators, and a gatekeeper |
| **Open, with a bond** | Anyone joins by putting up their own ETH | Operators lose money first | Growth depends on people posting bonds |
| **Shared validator** | Several operators run one validator together | Survives one of them failing | More software and coordination |

Rocket Pool is an example of the second model: an operator [bonds 4 ETH](https://docs.rocketpool.net/liquid-staking/overview.md) and the pool supplies 28. The third is known as [distributed validator technology](https://ethereum.org/en/staking/dvt/). Many protocols combine models.

### Set limits in the contract

Give each operator a maximum share of the pool and enforce it when stake is sent. Our first version had a mistake here. It added to an operator's total with every new deposit but never subtracted when validators exited. After enough exits, the limit blocked all new staking. Our random tests found it, and we fixed the rule and added a test.

### What to monitor

- **Performance:** missed duties and proposals, compared with the network average.
- **Balances:** any validator whose balance falls when it should rise.
- **Slashing:** an immediate alert, because payouts may need to stop.
- **Keys:** used, unused and rejected keys for each operator.
- **Concentration:** share by operator, client software, hosting company and country.
- **Exits:** requested, confirmed and overdue.

Since [EIP-7002](https://eips.ethereum.org/EIPS/eip-7002), the contract named in the withdrawal credentials can trigger an exit itself. It no longer depends on the operator's cooperation, so an unresponsive operator is a delay instead of a hostage situation. Decide who may use that power. Our guide to [Ethereum validator disaster recovery](/blogs/ethereum-validator-disaster-recovery) covers the operator's side, including how a rushed failover causes a slashing.

## Slashing Risk and Validator Diversification

Slashing on Ethereum has two main penalties. The first is small: 1/4096 of the validator's effective balance. The second comes about 18 days later and grows with the total amount slashed across the network in the surrounding period.

That second rule makes shared failures far worse than isolated ones. This table assumes a pool of 1 million ETH, 44.5 million ETH staked in total, equal operators, and one operator whose validators are all slashed together:

| Operators in the pool | ETH slashed | Loss | Share of the pool | Rewards lost, at 3% a year |
|---|---|---|---|---|
| 5 | 200,000 | 2,745 ETH | 0.27% | 33 days |
| 10 | 100,000 | 699 ETH | 0.07% | 9 days |
| 20 | 50,000 | 181 ETH | 0.02% | 2 days |
| 50 | 20,000 | 32 ETH | 0.003% | Under 1 day |
| **All fail together** | **1,000,000** | **67,660 ETH** | **6.8%** | **Over 2 years** |

The figures leave out penalties for being offline and assume no other slashing on the network at the time.

Splitting stake four ways cuts this loss by about fifteen times, but only if the parts fail independently. Fifty operators running the same faulty client belong in the last row. Limit shared software, hosting and key management as well as each operator's size.

### The pause in attester slashing

[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560) temporarily switches off slashing for conflicting votes on mainnet, from 7 January 2027 until a later upgrade called Izar. It was in its final review when we checked on 29 December 2026. Signing two different blocks for the same slot is still slashed, and offline penalties still apply.

Do not remove slashing from your design because of this. The pause is temporary, and your contracts should outlive it.

## Withdrawal Queue and Redemption Design

Redemption is where liquid staking protocols differ most. All of these are working designs:

- **Request queue:** Lido locks the tokens, issues an NFT for the request, and [pays after a later report](https://docs.lido.fi/contracts/withdrawal-queue-erc721).
- **Redeem when cash is available:** Rocket Pool redeems directly, but [only while the pool holds enough ETH](https://docs.rocketpool.net/liquid-staking/overview.md).
- **Ticketed redemption:** [StakeWise](https://docs.stakewise.io/) gives a ticket, settles redemptions in batches, and exits validators if more ETH is needed.

### How long an exit really takes

A redemption that needs new cash waits for the network. Under the rules in force in December 2026, Ethereum limits exits to 256 ETH per epoch, or 57,600 ETH a day. On 15 December 2026, [about 1.45 million ETH was queued](https://www.theblock.co/news/defi/2026-12-15-ethereum-staking-queues-tilt-more-than-4-to-1-toward-exits-after-market-selloff-455432), with an estimated wait of 26 days before further processing time.

A higher limit is planned. [EIP-8061](https://eips.ethereum.org/EIPS/eip-8061) lifts that cap and is scheduled for the Glamsterdam upgrade, which the [Nimbus client release notes](https://github.com/status-im/nimbus-eth2/releases/tag/v26.12.1) date to 26 January 2027. With 44.5 million ETH staked, we calculate a limit of about 305,000 ETH a day. The same queue would then clear in about five days.

Read these limits as settings that change. A protocol that hard-codes "exits take three days" will be wrong in both directions.

### How big should the cash buffer be?

Here is a pool of 1 million ETH in which holders of 10% ask to leave at once:

| Buffer | Paid at once | Needs validator exits | Wait, no network queue | Wait, 1.45 million ETH ahead | Yield if validators earn 3% |
|---|---|---|---|---|---|
| 1% | 10,000 | 90,000 | 1.6 days | 26.7 days | 2.97% |
| 3% | 30,000 | 70,000 | 1.2 days | 26.4 days | 2.91% |
| 5% | 50,000 | 50,000 | 0.9 days | 26.0 days | 2.85% |
| 10% | 100,000 | 0 | None | None | 2.70% |

Waits cover the exit queue only, under the December 2026 limits. Withdrawal processing adds more.

The buffer decides who gets out quickly. It does little for the people it cannot cover. A bigger buffer also costs every holder some yield, every day. Size it for ordinary weeks, set it by a published rule instead of case by case, and be honest in the interface about the bad ones.

## Pricing a Redemption Fairly

When a request gets its price is the most important rule in the queue. Suppose a pool holds 1,000 ETH, and news breaks that validators have lost 80 ETH. The contract does not know yet, because the next report is hours away. One holder owns 10% and leaves now:

| Design | The early leaver gets | Everyone else holds | Their loss |
|---|---|---|---|
| Instant exit at the last reported rate | 100 ETH | 820 ETH | 8.9% |
| Priced by the next report | 92 ETH | 828 ETH | 8.0% |

The first design rewards whoever watches the chain most closely. Under the second, everyone loses the same 8%. Our queue applies three rules:

```solidity
if (r.reportId >= reportId) break;  // wait for a report made after the request
uint256 eth = ethFor(r.shares);
if (eth > r.maxEth) eth = r.maxEth; // share losses while waiting, not gains
if (eth > buffer) break;            // first in, first out
```

The middle rule looks harsh, and Lido uses it too. Without it, people could sit in the queue permanently, earning rewards while holding a ready-made exit.

One report is not always enough. The second slashing penalty lands about 18 days after the first, so a rate set in between is still too high. Lido's answer is a "bunker mode" that [slows payouts during serious losses](https://docs.lido.fi/guides/oracle-spec/accounting-oracle). Ours is simpler: payouts stop until an administrator accepts the loss. That needs a published time limit, or it becomes a way to trap people.

Strict order has a cost as well. In one test, a request for 300 ETH held back a request for 10 behind it, although the buffer had 100. Capping the size of each request and allowing large ones to be split helps.

## One Pool, From Deposit to Claim

This is an illustrative run of our example contract, not a client deployment. The protocol keeps 10% of rewards.

| Step | What happens | Pool total | ETH per share | Ana's 600 shares |
|---|---|---|---|---|
| 1. Deposit | Ana puts in 600 ETH, Ben 400 | 1,000.00 | 1.0000 | 600.00 |
| 2. Stake | 900 ETH goes to validators, 100 stays | 1,000.00 | 1.0000 | 600.00 |
| 3. Report | Validators earned 3 ETH in 30 days | 1,003.00 | 1.0027 | 601.62 |
| 4. Request | Ana asks to redeem 300 shares, worth 300.81 | 1,003.00 | 1.0027 | 601.62 |
| 5. Report | 5 ETH lost, 250 ETH back from exits | 998.00 | 0.9977 | 598.62 |
| 6. Finalize | Ana's request is priced at 299.31 | 698.69 | 0.9977 | 299.31 + 299.31 owed |
| 7. Claim | Ana collects 299.31 ETH | 698.69 | 0.9977 | 299.31 |

Ana was quoted 300.81 and received 299.31, because the loss arrived while she waited. The interface should say this before anyone confirms: the amount shown is a maximum.

Step 6 also moves her ETH out of the pool total and reserves it. From then on, a new loss cannot reduce it, and nobody else can use it.

## Liquidity Pools and the Market Price

Most holders who want to leave quickly will sell. That means the token has two prices: what the protocol will pay later, and what a buyer pays now.

The gap between them follows the queue. Someone who buys at a 1% discount and waits 26 days to redeem earns the equivalent of about 14% a year before costs. With a two-day wait, the same discount would be snapped up at once. So expect wider discounts when exits are slow, which is also when more people want to sell.

Three points for your design:

- **Market liquidity is not a reserve.** Liquidity providers can leave whenever they like. Do not count it as redemption capacity.
- **Tell lending markets which price you mean.** Collateral valued at the redemption rate ignores a market discount. Collateral valued at the market price can be liquidated during a short panic. Both choices have a cost.
- **Watch borrowed positions.** People who borrow against the token to buy more of it may all need to sell together.

Pool design, incentives and lending integrations are part of our [DeFi development](/services/defi-development-company) service.

## Smart Contract Security and Economic Risks

| Risk | How it works | What helps |
|---|---|---|
| **Wrong oracle report** | A bad balance changes everyone's price | Several reporters, limits, a delay on large changes |
| **Leaving before a loss lands** | Exits use an old rate | Price requests with a later report |
| **Deposit front-running** | An operator claims the key first | Two-step deposits or guardians |
| **Share price inflation** | ETH sent directly to the contract shifts the rate | Tracked balances, locked first shares |
| **Rounding errors** | Tiny amounts leak on every action | Always round in favor of the pool |
| **Re-entry on payout** | The receiver calls back before records update | Mark as claimed before sending |
| **Shared validator failure** | One fault hits many operators | Limits on software and hosting |
| **Admin key misuse** | A key changes the oracle or the code | Delays, several signers, narrow roles |

To test the accounting, we ran 520 random deposits, stakes, reports, losses, redemptions and claims in four separate runs, with 49 loss reports among them. After each step we checked that the contract's ETH matched its records exactly, and that the rate never fell unless a loss had been reported.

Those two checks are a good start for any liquid staking contract. Our guide to [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) shows how to build a full test plan around rules like these. If you need a team to write the contracts, that is our [smart contract development](/services/smart-contract-development) service.

## Governance, Upgrades and Incident Response

Upgrades are hard to avoid here, because the network underneath keeps changing. Larger validators, contract-triggered exits and new exit limits all arrived or were scheduled within two years.

Separate the powers by how much harm each can do:

| Power | Suggested holder | Delay |
|---|---|---|
| Stop new deposits | A small on-call group | None |
| Stop payouts | A small on-call group, with automatic expiry | None |
| Accept a large loss | Governance, with published evidence | Short |
| Change fees, limits or operators | Governance | Days |
| Change oracle members or code | Governance | Longer than a normal exit |
| Take holders' ETH | Nobody | – |

The fifth row is difficult. A delay is supposed to let people leave before a change they dislike, but a 26-day exit queue makes most delays too short. Selling the token may be their only way out, so say this openly.

Two of our guides go further: [admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) on who holds which key, and [DeFi protocol upgrades](/blogs/defi-protocol-upgrades) on releasing a change safely.

**Write the incident plan before launch.** Cover at least a slashing, oracle members who disagree, a missed report, an operator who stops responding, and a sharp fall in the market price. For each one, name who decides, what is paused and what holders are told.

## What Changes on Other Chains

| | Ethereum | Solana | Cosmos SDK chains |
|---|---|---|---|
| **How stake is assigned** | Deposits to validators you control through credentials | Stake accounts delegated to validators | Delegation to validators |
| **How leaving works** | A shared queue with a daily limit | Stake cools down over epochs | A fixed unbonding period, set by each chain |
| **Effect on your design** | The wait varies, so estimate it live | Work in epochs | The wait is known, so plan batches |

On networks with delegation, you usually do not run validators or manage their keys. The operator registry becomes a list of validators with target shares. The accounting, limits and pricing rules in this guide still apply.

## Building It: Steps, Team, Cost and Legal Questions

1. **Decide whether you need your own protocol.** If you only want to offer staking to your users, integrating an existing token is faster and safer.
2. **Write the rules for bad days first:** who absorbs a loss, when requests are priced, and who can stop payouts.
3. **Choose the operator model** and speak to real operators.
4. **Simulate** a slashing, a long exit queue and a 10% exit request.
5. **Build the contracts, oracle software and exit planner together.** They depend on each other.
6. **Rehearse on a test network,** including a missed report and a loss.
7. **Get independent audits** of both the contracts and the oracle software.
8. **Launch with a deposit limit** and raise it in stages.

You need contract engineers, a backend team for the oracle and monitoring, validator operations, a front end, and someone responsible for economics and risk.

As a planning range, our [published DeFi protocol costs](/services/defi-development-company) list a liquid staking protocol at $120,000–$235,000 over 18–26 weeks, including a typical audit fee. Running oracle members and monitoring, further audits, legal work and market liquidity are extra. This is not a quote.

**US legal position.** In August 2025, SEC staff said that [certain liquid staking activities](https://www.sec.gov/newsroom/speeches-statements/corpfin-certain-liquid-staking-activities-080525) do not involve securities. The statement has no legal force, and it describes a narrow setup. In that setup, the provider:

- does not decide whether, when or how much of a deposit to stake;
- may choose the validator operator, which is its only decision in the staking process;
- does not guarantee or set the amount of the rewards.

This affects engineering choices. A buffer that someone adjusts by hand looks more like a decision than one set by a published rule, so ask your lawyer about it before you build. The answer depends on your own facts.

### Questions to ask a development partner

- Who pays if validators lose 5% tomorrow, and can you show the test?
- What price does a redemption get, and when is it fixed?
- What happens if the oracle reports nothing for three days?
- Which keys can stop withdrawals, and for how long?
- Have you built a protocol like this before, and what would be new to you?

## Common Questions About Liquid Staking Protocols

### How do liquid staking tokens work?

Each token represents a share of a pool of staked assets. When the pool earns rewards, either your balance grows or each token becomes worth more. When the pool loses money, the opposite happens.

### Can a liquid staking token lose value?

Yes, in two ways. Losses at the validators reduce what it can be redeemed for. Separately, its market price can fall below the redemption value when many people sell.

### Is liquid staking the same as restaking?

No. Liquid staking makes a staked position transferable. Restaking uses staked assets to secure additional services, which adds further ways to be slashed.

### Can users always redeem immediately?

No. It depends on the buffer, the network's exit queue and the protocol's rules. Any interface should show an estimated wait and update it.

## Related Guides and Services

- [DeFi development](/services/defi-development-company): protocol economics, liquidity and full builds.
- [Smart contract development](/services/smart-contract-development): specification, contracts and test suites.
- [Staking reward distribution](/services/defi-staking-distribution-architecture): rewards for staking a project's own token.
- [Ethereum validator disaster recovery](/blogs/ethereum-validator-disaster-recovery): restoring validators without a slashing.
- [DeFi protocol upgrades](/blogs/defi-protocol-upgrades): planning, testing and releasing changes.

## Plan Your Liquid Staking Protocol With Us

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. For a liquid staking protocol, we would start with three documents: the loss and redemption rules, the operator and oracle design, and a simulation of your worst week. You own the code and the keys, and we recommend an independent audit before launch.

Tell us which network you are building on and who will hold the token. We will tell you which part of the design deserves attention first.

**[Book a Free Strategy Call](/contact)**

## Sources

- Ethereum proposals: [EIP-4788](https://eips.ethereum.org/EIPS/eip-4788), [EIP-7002](https://eips.ethereum.org/EIPS/eip-7002), [EIP-7251](https://eips.ethereum.org/EIPS/eip-7251), [EIP-8061](https://eips.ethereum.org/EIPS/eip-8061) and [EIP-8560](https://eips.ethereum.org/EIPS/eip-8560).
- Penalty and exit limits: [Ethereum consensus specification, Electra](https://github.com/ethereum/consensus-specs/blob/master/specs/electra/beacon-chain.md).
- Withdrawals: [ethereum.org](https://ethereum.org/en/staking/withdrawals/).
- Lido: [withdrawal queue](https://docs.lido.fi/contracts/withdrawal-queue-erc721), [accounting oracle](https://docs.lido.fi/guides/oracle-spec/accounting-oracle), [token integration guide](https://docs.lido.fi/guides/lido-tokens-integration-guide) and [LIP-5](https://github.com/lidofinance/lido-improvement-proposals/blob/develop/LIPS/lip-5.md).
- Other protocols: [Rocket Pool](https://docs.rocketpool.net/liquid-staking/overview.md) and [StakeWise](https://docs.stakewise.io/).
- Other chains: [Solana stake accounts](https://solana.com/docs/references/staking/stake-accounts) and [Cosmos SDK staking module](https://docs.cosmos.network/sdk/latest/modules/staking/README).
- Research: [SoK: Liquid Staking Tokens](https://arxiv.org/abs/2404.00644).
- US staff statement: [SEC](https://www.sec.gov/newsroom/speeches-statements/corpfin-certain-liquid-staking-activities-080525), with a [full-text copy at Mondo Visione](https://mondovisione.com/media-and-resources/news/statement-on-certain-liquid-staking-activities-sec-division-of-corporation-fina-202585/).
- Exit queue data: [The Block, 15 December 2026](https://www.theblock.co/news/defi/2026-12-15-ethereum-staking-queues-tilt-more-than-4-to-1-toward-exits-after-market-selloff-455432).
