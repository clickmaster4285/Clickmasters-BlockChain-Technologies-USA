<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/dao-governance-platform-architecture). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: DAO Governance Platform Architecture Guide | ClickMasters
Primary keyword: DAO governance platform. Secondary: DAO governance architecture, DAO voting system, DAO smart contract, on-chain voting, vote delegation, OpenZeppelin Governor, timelock controller, DAO governance platform development.
Not targeted (owned elsewhere): "DAO governance design", recommended parameter values (/process/dao-governance-design); "how to create a DAO", "how to form a DAO", legal wrappers (/howto/how-to-create-dao); "how DAOs work" (/listicles/how-daos-work); consortium governance (/services/enterprise-blockchain-governance); admin keys and multisig thresholds (/blogs/smart-contract-admin-keys-multisig-governance); "smart contract development services" (/services/smart-contract-development).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit before launch, free strategy call, published cost guide ranges).
-->

# DAO Governance Platform Architecture: Voting, Delegation and Execution

A DAO vote can pass by a wide margin and still change nothing. The treasury may be short by the time the proposal runs. The description may have been edited by one character, so the contract no longer recognizes the proposal. Or the deployer may still hold a role that makes the vote optional.

> - **A DAO governance platform is more than a voting contract.** It needs vote accounting, a Governor, a timelock that holds the assets, an indexer and an interface that shows voters what will really run.
> - **The timelock should own the treasury.** The Governor decides, the timelock waits and then acts.
> - **Voting power is read from the past.** That stops flash loans, but not someone who buys or borrows tokens and holds them across the snapshot.
> - **Several state changes emit no event.** A dashboard built only on events will show wrong statuses.
> - **Check for leftover admin roles before launch.** In our test, a deployer who kept one moved the treasury's funds with no vote.

This guide follows one proposal from submission to execution and shows what each part of the platform has to do. It is for DAO founders, protocol teams and engineers who are planning a build. We compiled the example contracts with Solidity 0.8.28 and OpenZeppelin Contracts 5.6.1 and ran them on a local network. They are teaching examples, not audited code.

## What a DAO Governance Platform Includes

**A DAO governance platform is the set of contracts, services and screens that lets members propose an action, vote on it, and have the approved action carried out.** The voting contract is one part of five:

| Layer | Its job | Where it lives | If it fails |
|---|---|---|---|
| **Voting power** | Records who could vote with how much, at each moment | On-chain | Votes are counted twice or borrowed |
| **Governor** | Accepts proposals, counts votes, decides the result | On-chain | Bad proposals pass, or good ones stall |
| **Timelock and treasury** | Holds the assets and permissions, waits, then executes | On-chain | Approved actions cannot be stopped in time |
| **Indexer and API** | Turns contract data into proposal history and delegate lists | Off-chain | Members see the wrong status |
| **Interface** | Explains, simulates, signs and notifies | Off-chain | Members approve something they did not understand |

The first three decide what *can* happen. The last two decide what members *believe* is happening, and an attack often lives in the gap between them.

This page covers the engineering. For choosing the voting period, quorum and thresholds, see our [DAO governance design](/process/dao-governance-design) guide. For legal wrappers and the order of setup, see [how to create a DAO](/howto/how-to-create-dao).

## On-Chain, Off-Chain or Hybrid Voting

The first architecture decision is where votes are counted, because it decides who carries out the result.

| Model | How a vote is recorded | Who executes | You are trusting |
|---|---|---|---|
| **On-chain** | A transaction to the Governor | Anyone, once the contract allows it | The contracts and their settings |
| **Off-chain with a multisig** | A signed message, usually free for the voter | The multisig signers | The signers to do what the vote said |
| **Off-chain, then on-chain** | A signal vote first, then a binding vote | Anyone, after the second vote | The contracts, with a longer timeline |

Uniswap uses the third model. Its [published process](https://developers.uniswap.org/docs/ecosystem/governance/governance-process) starts with a forum discussion, moves to an off-chain Snapshot poll, and ends with an on-chain vote that has a two-day delay, a seven-day voting period and a two-day timelock.

**Check that your execution bridge still exists.** Many guides suggest oSnap for connecting Snapshot votes to a Safe treasury. UMA's documentation now marks it as [deprecated](https://docs.uma.xyz/resources/osnap): support ended on 15 December 2025, and it no longer executes treasury transactions. If you want signature-based voting with contract execution, look at current options such as [Snapshot X](https://docs.snapshot.box/snapshot-x/overview), which counts votes on-chain and can execute through a Safe.

A small grants committee may need only a multisig and an off-chain poll. Choose on-chain execution when the vote controls real money or upgrade rights and members should not have to trust a group of signers.

## Smart Contract Architecture: Token, Governor and Timelock

Three contracts form the core of most token-voting DAOs on Ethereum-compatible chains. We use [OpenZeppelin Governor](https://docs.openzeppelin.com/contracts/5.x/governance) here because it is modular and well documented. Compound's Governor Bravo and Aave Governance v3 divide the work differently.

- **Voting token.** An ERC-20 with the `ERC20Votes` extension, which stores a history of voting power. A token without that history can be wrapped one-to-one in a voting version.
- **Governor.** Holds the rules and the state of every proposal. It should not hold money.
- **Timelock.** Holds the treasury and owns the contracts that the DAO controls. OpenZeppelin's guide is direct about this: it is the timelock "that should hold any funds, ownership, and access control roles".

The Governor's settings fit in one constructor. The values below are for our example, not a recommendation:

```solidity
constructor(IVotes token, TimelockController timelock, address guardian)
    Governor("ExampleDAO")
    GovernorSettings(2 days, 5 days, 100_000e18) // delay, period, threshold
    GovernorVotes(token)
    GovernorVotesQuorumFraction(4) // 4% of total supply
    GovernorPreventLateQuorum(1 days)
    GovernorTimelockControl(timelock)
{
    _setProposalGuardian(guardian);
}
```

Writing `2 days` works only because our token counts time in seconds. By default, OpenZeppelin's voting token counts blocks, and block times differ between networks. Override `clock()` and `CLOCK_MODE()` in the token before launch, because the Governor reads its clock from there.

### Who holds which role

The timelock's four roles decide whether the vote matters at all:

| Timelock role | Give it to | Why |
|---|---|---|
| **Proposer** | The Governor only | Any other holder can queue actions without a vote |
| **Canceller** | The Governor, plus a guardian if you want one | Stops a queued action |
| **Executor** | Everyone (the zero address) | No operator can block an approved action |
| **Admin** | The timelock itself | Role changes then need a vote |

The deployer often keeps the admin role to finish the setup. We tested what happens when nobody removes it. The deployer made itself a proposer, scheduled a transfer of all the treasury's test dollars, waited two days and executed it. The delay held, but no vote took place. When the deployer had given up the role, the same first step was refused.

Treat every role in the system this way. Our guide to [Solidity access control](/blogs/solidity-access-control) shows how to list what each account can reach.

## How Voting Power and Delegation Work

With `ERC20Votes`, holding tokens gives you no votes until you delegate. You can delegate to yourself or to someone else, and you keep the tokens either way. The Governor then asks one question: how many votes did this account have at the proposal's snapshot time?

That design has consequences members do not expect. Each of these is a result from our tests:

- **Undelegated tokens still raise the quorum.** Our example has 10 million tokens, and 4 million sit undelegated in the treasury. They cannot vote, but quorum is 4% of *total* supply, so it is 400,000 votes and not 240,000.
- **Delegating late is the same as not voting.** A holder who delegated 500,000 tokens after the snapshot voted successfully, with a weight of zero.
- **Selling does not remove the vote.** A member sold everything after the snapshot and still voted with the full 260,000.
- **Changing delegate does not move votes on open proposals.** The new delegate gets the power only for snapshots taken later.
- **Votes against do not count toward quorum.** In the counting module we used, only "for" and "abstain" do. One proposal had 410,000 votes cast and still missed the 400,000 quorum.

Your interface should say these things at the right moment. Show "You have tokens but no voting power" before a proposal opens, not after.

### Voting models compared

| Model | Suits | Main weakness |
|---|---|---|
| **One token, one vote** | Protocols where stake and influence should match | Large holders decide |
| **Delegated voting** | Many passive holders and a few informed delegates | Power gathers around well-known delegates |
| **One member, one vote** | Clubs, cooperatives, known members | Needs a way to confirm that members are distinct people |
| **Quadratic voting** | Grant rounds with verified identities | Splitting tokens across wallets defeats it |
| **Vote-escrow (locked tokens)** | Rewarding long-term holders | Lock-ups reduce flexibility, and votes can be rented |

Quadratic voting deserves care. A [2026 preprint](https://arxiv.org/abs/2605.18990) argues that no rule based only on wallet balance can limit large holders on a permissionless chain, because one holder can split tokens across many wallets. Use it only with an identity check you trust.

## One Proposal, From Submission to Execution

This is an illustrative architecture, not a client deployment. A DAO wants to pay a 50,000 tUSD grant and cut a protocol fee from 0.30% to 0.25% in the same proposal. The treasury holds 200,000 tUSD. Ana has 260,000 votes, Ben has 190,000 and Cy has 120,000.

| Step | What happens | State after | Event from the Governor |
|---|---|---|---|
| 1. Propose | Ana submits two calls and a description | Pending | `ProposalCreated` |
| 2. Delay ends | Two days pass, and the snapshot is fixed | Active | None |
| 3. Vote | Ana and Ben vote for, Cy votes against | Active | `VoteCast`, three times |
| 4. Voting ends | 450,000 for, 120,000 against, quorum 400,000 | Succeeded | None |
| 5. Queue | A stranger sends the approved calls to the timelock | Queued | `ProposalQueued` |
| 6. Timelock ends | Two more days pass | Queued | None |
| 7. Execute | A stranger triggers both calls | Executed | `ProposalExecuted` |

At the end the grant was paid, the fee was 0.25%, and a second attempt to execute was refused. The shortest possible timeline is nine days. Discussion and review happen before step 1, off-chain.

### What is stored where

- **On-chain:** voting power history, votes, proposal timing and state, the ID of each queued operation, roles, and the final transfer.
- **In event logs:** the full list of calls and the description text. The Governor stores only an ID made by hashing them, so you must supply the same data again to queue or execute.
- **Off-chain:** the discussion, long-form reasoning, simulation results, delegate profiles and notifications.

The hash has a practical effect. When we added one space to the end of the description, the Governor replied that the proposal did not exist. Save the exact description your interface submitted. OpenZeppelin's `GovernorStorage` extension keeps the proposal details on-chain if you would rather pay for that.

### What can go wrong after a vote passes

- **One failing call cancels the whole batch.** We asked for more money than the treasury held. The payment failed, so the fee change did not happen either.
- **A failed proposal stays alive.** With OpenZeppelin's timelock a queued proposal has no expiry date. We topped up the treasury 400 days later, and a stranger executed it. Cancel approved proposals that are no longer wanted.
- **Voters can approve a call that can never work.** A proposal to set a fee above the contract's limit passed the vote and then reverted. Simulate every proposal before voting opens.

## What the Indexer and Interface Must Handle

Reading history straight from the chain on every page load is slow, so platforms index events into a database. Governance has a trap here. As the table shows, three of the seven steps emit nothing, because the contract works out the state from the clock whenever someone asks.

A defeated proposal also emits nothing. If a canceller stops an operation directly in the timelock, the Governor's state becomes "Canceled" while its own log stays silent. A deadline can move too, when a late vote reaches quorum and triggers an extension.

So use events for history, and read the current status from the contract:

```js
const STATES = ["Pending", "Active", "Canceled", "Defeated",
  "Succeeded", "Queued", "Expired", "Executed"];

/** Reads one proposal from the chain at a single block. */
export async function proposalView(governor, id, block) {
  const at = { blockTag: block };
  const [state, votes, snapshot, deadline, eta] = await Promise.all([
    governor.state(id, at),
    governor.proposalVotes(id, at),
    governor.proposalSnapshot(id, at),
    governor.proposalDeadline(id, at),
    governor.proposalEta(id, at),
  ]);
  const status = STATES[Number(state)];
  // Quorum is only fixed once the snapshot time has passed.
  const quorum =
    status === "Pending" ? null : await governor.quorum(snapshot, at);
  return {
    status, snapshot, deadline, eta, quorum,
    against: votes.againstVotes,
    for: votes.forVotes,
    abstain: votes.abstainVotes,
    towardQuorum: votes.forVotes + votes.abstainVotes,
  };
}
```

Reading everything at one block keeps the totals consistent with each other. Index the timelock's events as well as the Governor's, and plan for chain reorganizations. Our guide to [testing blockchain indexers](/blogs/blockchain-indexer-testing) covers replay and recovery.

### Screens that prevent bad votes

1. **Decoded actions.** Show "Send 50,000 tUSD to 0x12…" beside the raw data, not the author's summary alone.
2. **Simulation.** Show the balances and settings that would change. Uniswap's process uses a tool called Seatbelt for this.
3. **Voting power at the snapshot.** Show the number that will count, not today's balance.
4. **Delegate records.** Show each delegate's share of votes and past participation, so concentration is visible.
5. **Treasury view.** Show pending proposals against the available balance.

This is ordinary product work on top of contract data. If you need a team for it, see our [DApp development](/services/dapp-development) service.

### Plan for losing your front end

Tally, the interface used by Uniswap and Arbitrum among others, [announced in March 2026](https://www.theblock.co/news/defi/2026-03-17-ethereum-governance-solution-tally-uniswap-arbitrum-others-winding-down-394026) that it was winding down. ScopeLift took over the software, and it became [Cactus](https://docs.tally.xyz/tally-is-now-cactus/) in June. The DAOs' contracts and vote records were not affected, because they live on-chain. The way members reached them was at risk.

A hosted interface is still a sensible start. Keep your proposal texts and calldata somewhere you control, verify your contracts publicly, and rehearse a vote and an execution from a block explorer or script.

## DAO Governance Attacks and Their Limits

An academic [review of attacks on DAOs](https://arxiv.org/abs/2406.15071) found that many exploit the human side of governance, while audits tend to look at code. Plan for both.

| Risk | What helps | What it does not solve |
|---|---|---|
| Flash-loan voting | Past snapshots and a voting delay | Tokens bought, or borrowed for longer |
| Proposal spam | A proposal threshold | It also shuts out small holders |
| Last-minute votes | Late-quorum extension | Voters who were never watching |
| Hostile majority | Timelock, guardian, higher quorum for large payments | A majority that is patient and within the rules |
| Misleading proposal | Decoded actions, simulation, code review | Voters who read only the title |
| Leftover admin role | Role checks on the live contracts | A mistake made after the check |

### Flash loans are the easy case

In April 2022, an attacker used borrowed funds to gain a supermajority at Beanstalk and executed a malicious proposal in the same transaction. The loss was about [$181 million](https://immunefi.com/blog/bug-fix-reviews/hack-analysis-beanstalk-governance-attack-april-2022/). The protocol had an emergency path that ran as soon as enough votes were present.

Snapshots close that path. Our test contract borrowed 2 million votes, held them inside one transaction, and had zero at every completed moment afterward. But when an account kept borrowed tokens across the snapshot and returned them before voting, all 900,000 votes counted.

Buying votes openly is harder still. In July 2024 Compound's Proposal 289, which would have moved about $24 million, passed after a group had [bought large amounts of COMP](https://www.theblock.co/news/defi/2024-07-30-compound-reaches-truce-with-crypto-whale-humpy-after-controversial-vote-to-move-24-million-in-tokens-308215) on the open market. It was withdrawn after negotiation. The votes were valid under the contract's rules. Members need time to react, and someone with clear authority to act.

### Vote on code, not on a description

In May 2023, Tornado Cash voters approved a proposal that [claimed to copy an earlier one](https://www.halborn.com/blog/post/explained-the-tornado-cash-hack-may-2023). It hid self-destruct logic. The attacker replaced the code after the vote and took control of governance.

Ethereum has since [limited that opcode](https://eips.ethereum.org/EIPS/eip-6780), but a target behind an upgradeable proxy can still change between the vote and execution. Compare the target's code with what was reviewed before anyone executes. Our guide to [DeFi protocol upgrades](/blogs/defi-protocol-upgrades) covers that release process.

### A guardian is a trade-off

A guardian can cancel a malicious proposal in minutes. It can also cancel honest ones. In our test the guardian blocked the very proposal that would have removed it, so members had no way to retire it by voting. Give the role to a multisig with published rules, limit it to cancelling, and decide in advance how it ends. A contract-enforced expiry date is the strongest option.

Leaving the role empty has a side effect as well. In OpenZeppelin's guardian module, the *proposer* can then cancel at any point, even after the vote has passed. For choosing signers and thresholds, see [admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance).

## Governance Across Several Chains

If your DAO controls contracts on several networks, avoid running a separate vote on each. The usual pattern is one source of truth for voting power and a message that carries the result to each chain.

[Aave Governance v3](https://github.com/aave-dao/aave-governance-v3/blob/main/docs/overview.md) is a useful reference. Token balances stay on Ethereum. Voting can happen on a cheaper network, where each voter proves their Ethereum balance with a storage proof. Approved actions then go to a controller on each target chain, which has its own timelock and a guardian able to cancel.

The message bridge becomes part of your security. If it can be forged, so can a passed vote. Keep a local delay on every chain, accept messages from one known sender only, and decide what happens when a message arrives late or not at all.

## Token DAO or Permissioned Consortium?

Companies sometimes ask for a DAO when they need something narrower: a few known organizations that must agree before a shared system changes.

| Question | Token DAO | Business consortium |
|---|---|---|
| Who votes? | Anyone holding tokens | Named members under a contract |
| Vote weight | Tokens or delegated power | Usually one per member, or as agreed |
| Joining and leaving | Buy or sell | Application, approval and notice |
| Disputes | Contract rules and forum pressure | Legal agreement and a committee |

The contracts above can serve a permissioned group if membership is a non-transferable voting token. The harder work is the agreement around it: admission, liability, data and exit. That is the subject of our [enterprise blockchain governance](/services/enterprise-blockchain-governance) service.

## What to Build, What to Reuse and What It Costs

Use audited library contracts for vote counting, the timelock and token history. Custom work belongs where your DAO is different:

- **Usually reused:** Governor, timelock, voting token, a hosted interface at the start.
- **Often custom:** spending limits per category, membership rules, cross-chain execution, proposal templates.
- **Often underestimated:** the indexer, simulation, role handover and a full rehearsal on a test network.

Our [smart contract cost guide](/cost/smart-contract-development-cost) lists a DAO governance suite at $50,000–$110,000, including the audit. That covers the contracts. A custom interface is extra, and our DAO setup guide puts it at $20,000–$50,000. These are planning ranges, not quotes. The number of chains and the amount of custom voting logic move them most.

## Pre-Launch Checklist

- The timelock, not the Governor or a person, owns the treasury and the controlled contracts.
- The Governor is the only proposer, and the deployer holds no role. Both are checked on the live contracts.
- The token and the Governor use the same clock, and the settings are in the right unit.
- Quorum is reachable with the votes that are *delegated* today, not with total supply.
- One proposal has gone from submission to execution on a test network, triggered by an outsider.
- Failure has been rehearsed too: a short treasury, a reverting call, a cancelled proposal.
- The guardian's powers, rules and end date are published.
- The status page reads the contract state and shows the timelock's events.
- Members can vote and execute without your website.
- An independent team has reviewed the contracts and the deployed configuration.

Our guide to [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) explains how to turn the first six into automated tests.

## Common Questions About DAO Governance Platforms

### Do members have to pay gas to vote?

Not always. A Governor accepts a signed vote that somebody else submits. In our test, a relayer paid for the transaction and the voter's balance did not change. The DAO then funds the relayer and needs limits against abuse.

### Can a DAO start with a multisig and move to token voting later?

Yes, and many do. Put the timelock in place early and make the multisig its proposer. Later, grant that role to the Governor and remove the multisig. Assets do not have to move, and the change is visible on-chain.

### Can the voting rules be changed after launch?

Yes, through a proposal. In our test, a proposal that cut the quorum and the voting period did not affect one that was already open. It applied to every proposal after it, so watch closely for votes that weaken the rules.

### Is a DAO governance platform the same as a DAO?

No. The platform is the software. The organization also needs members, a purpose, a legal position and people who do the work between votes.

## Related Guides and Services

- [Smart contract development](/services/smart-contract-development): design, build and testing of governance and treasury contracts.
- [DApp development](/services/dapp-development): voting interfaces, wallets and data services.
- [Enterprise blockchain governance](/services/enterprise-blockchain-governance): rules for networks shared by known organizations.
- [DAO governance design](/process/dao-governance-design): voting periods, quorum and thresholds.
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance): who should hold guardian and emergency powers.

## Plan Your Governance Platform With Us

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. For governance work, our [smart contract development](/services/smart-contract-development) team starts with a table of who can do what, then builds the contracts and rehearses a full proposal, including the ways it can fail. You own the code and the keys, and we recommend an independent audit before launch.

Tell us what your DAO will control and who should decide. We will suggest a voting model, a role setup and the parts you can reuse.

**[Book a Free Strategy Call](/contact)**

## Sources

- OpenZeppelin: [How to set up on-chain governance](https://docs.openzeppelin.com/contracts/5.x/governance) and [governance API reference](https://docs.openzeppelin.com/contracts/5.x/api/governance).
- Uniswap: [Governance process](https://developers.uniswap.org/docs/ecosystem/governance/governance-process).
- Aave: [Governance v3 overview](https://github.com/aave-dao/aave-governance-v3/blob/main/docs/overview.md).
- Snapshot: [Snapshot X overview](https://docs.snapshot.box/snapshot-x/overview). UMA: [oSnap deprecation notice](https://docs.uma.xyz/resources/osnap).
- Research: [SoK: Attacks on DAOs](https://arxiv.org/abs/2406.15071) and [Sybil attacks on anti-plutocratic voting](https://arxiv.org/abs/2605.18990) (preprint).
- Incidents: [Immunefi on Beanstalk](https://immunefi.com/blog/bug-fix-reviews/hack-analysis-beanstalk-governance-attack-april-2022/), [Halborn on Tornado Cash](https://www.halborn.com/blog/post/explained-the-tornado-cash-hack-may-2023), [The Block on Compound](https://www.theblock.co/news/defi/2024-07-30-compound-reaches-truce-with-crypto-whale-humpy-after-controversial-vote-to-move-24-million-in-tokens-308215).
