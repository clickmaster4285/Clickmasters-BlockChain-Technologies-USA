<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). The site's deep page on staking smart contracts and how they distribute rewards. Sits under /services/defi-development-company (which links here for staking reward distribution), beside /services/vetoken-governance-economics (vote-escrow economics), /services/defi-vesting-attack-vectors (vesting contracts) and /services/defi-yield-strategy-optimization (allocation across protocols).
SEO title: Staking Smart Contracts: Reward Distribution | ClickMasters
Meta description: Staking smart contracts that pay every staker correctly: reward-per-token, Merkle and push designs, measured gas costs and the accounting bugs we test.
URL: /services/defi-staking-distribution-architecture
Breadcrumb: Home › Services › Staking Smart Contracts
Primary keyword: staking smart contract (secondary: DeFi staking smart contract, staking contract Solidity, staking rewards contract, how staking rewards are calculated, MasterChef contract, Synthetix staking rewards, Merkle distributor, DeFi staking platform development)
Not targeted (owned elsewhere): "DeFi development company" (/services/defi-development-company); "DeFi development cost" (/cost/defi-development-cost); veToken governance and bribes (/services/vetoken-governance-economics); vesting contracts (/services/defi-vesting-attack-vectors); "smart contract design patterns" (/services/smart-contract-design-patterns); liquid staking and validator staking (not covered).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code, contracts and admin keys, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No clients or protocols claimed; Synthetix, SushiSwap, Uniswap and Curve are public examples with no relationship stated or implied. Price copied from /cost/defi-development-cost and labelled a starting point. Gas figures and accounting results are our own measurements (code in code/), labelled with their conditions.
-->

# Staking Smart Contracts: Reward Distribution That Stays Correct at Any Size

**A staking smart contract holds the tokens users lock and pays them rewards in proportion to how much they staked and for how long. The hard part is not the deposit but the reward accounting: it has to stay correct and cheap whether ten people stake or ten thousand, and it must never owe more than it holds. We design, build and test staking contracts for DeFi protocols, token projects and DAOs, using the reward-per-token pattern, Merkle distribution or vote-escrow boosts depending on the program. Every gas figure and bug on this page comes from contracts we compiled and tested ourselves.**

**[Book a Free Strategy Call](/contact)** · [Compare the three designs](#three-ways-to-distribute-staking-rewards)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- Independent audit of a frozen commit before launch

> - **Who this is for:** protocol and token teams launching a staking or liquidity-mining program, DAOs moving rewards on-chain, and teams whose existing staking contract pays the wrong amounts or costs too much gas.
> - **The short version:** paying rewards by looping over every staker gets more expensive with each new staker. The reward-per-token accumulator pays everyone correctly at a flat cost per user. Merkle distribution moves the calculation off-chain for programs too complex to compute in a contract.
> - **What we measured:** with the accumulator, stake, claim and withdraw cost the same gas at 100 stakers as at 1,000. A push loop cost about 27,000 extra gas per staker. And a common precision setting paid a staker nothing at all in one realistic case.

---

## What a Staking Contract Has to Get Right

A staking contract makes four promises, and each one fails in a different way:

| Promise | What it means | How it fails |
|---|---|---|
| Correct shares | Each staker earns in proportion to stake × time | Rounding, missed updates, rewards credited for time nobody staked |
| Constant cost | Staking and claiming cost the same at any number of stakers | Loops over all stakers, which eventually cannot fit in a block |
| Solvency | The contract can always pay every stake and every reward it owes | Fee-on-transfer tokens, reward and staking token mixed, under-funded reward periods |
| Bounded admin power | The owner can fund and tune rewards but cannot take stakes | Unrestricted withdraw functions, instant upgrades, a migrator that can move user funds |

The last row is not hypothetical. SushiSwap's original MasterChef contract included a `migrator` that the owner could set and that anyone could then call to move a pool's staked LP tokens. The contract's own comment reads: "It has a lot of power. Can only be set through governance (owner)" ([MasterChef.sol](https://github.com/sushiswap/masterchef/blob/master/contracts/MasterChef.sol)). Any admin function that can move user funds needs a timelock and a public review period, or it should not exist.

## Three Ways to Distribute Staking Rewards

There are three main designs. Most programs use one of them, sometimes with a vote-escrow boost on top.

| Design | How rewards are calculated | Gas per user action | Best for | Watch out for |
|---|---|---|---|---|
| Reward-per-token accumulator (Synthetix StakingRewards, SushiSwap MasterChef) | On-chain, from one global counter and each user's last checkpoint | Flat: the same at 100 or 1,000 stakers | Continuous emissions to one staking token or several pools | Precision, idle periods, token quirks (below) |
| Cumulative Merkle distribution | Off-chain each epoch; users claim with a proof | Grows slowly with the number of recipients (proof length) | Rewards that depend on data the contract does not have, such as trading volume, several chains or bonuses | You trust whoever computes and posts the root |
| Push distribution (loop over stakers) | On-chain, paid to everyone at once | Grows linearly with stakers | Very small, fixed groups | Gets more expensive with every staker until it no longer fits in a block |

A fourth element, **vote-escrow (ve)** locking, changes *how much* each staker earns rather than how rewards are paid. Users lock tokens for longer to get more weight. Curve's VotingEscrow caps locks at four years (`MAXTIME = 4 * 365 * 86400`, [VotingEscrow.vy](https://github.com/curvefi/curve-dao-contracts/blob/master/contracts/VotingEscrow.vy)), and weight decays as the unlock date approaches. A ve-weighted program still needs one of the three payment designs underneath. The governance and bribe economics are on our [veToken governance economics](/services/vetoken-governance-economics) page.

## How the Reward-Per-Token Accumulator Works

Bogdan Batog, Lucian Boca and Nick Johnson set out the idea in 2018. In their words, "a simple implementation would iterate over all active stake deposits and increase their associated reward. But such a loop requires more gas per contract call as more deposits are created … A more efficient implementation is possible, in O(1) time" ([Scalable Reward Distribution on the Ethereum Blockchain](https://batog.info/papers/scalable-reward-distribution.pdf)). Synthetix's StakingRewards and SushiSwap's MasterChef are the two implementations most staking contracts descend from.

The contract keeps one running number: the reward earned so far by one token staked since the beginning (`rewardPerToken`). Each time anyone stakes, withdraws or claims:

1. **Advance the counter.** Add `rewardRate × seconds since the last update ÷ totalStaked`.
2. **Settle the user.** Add `balance × (counter now − counter at the user's last checkpoint)` to their unpaid rewards.
3. **Save the checkpoint.** Record the counter as the user's new checkpoint, then change their balance.

Nothing loops over stakers, so the cost is the same at any size. A staker who joins halfway earns only from their checkpoint onwards.

**Worked example (from our test suite).** A pool pays 1,000 reward tokens over 1,000 seconds:

- Alice stakes 100 tokens and is alone for the first 500 seconds, so she earns all 500 tokens paid in that time.
- Bob then stakes 300 tokens. For the last 500 seconds Alice holds a quarter of the pool, so she earns 125 more, and Bob earns 375.

The contract pays Alice 625 and Bob 375, exactly, without ever iterating over either of them.

This also makes the pattern resistant to "flash staking". A deposit earns only for the seconds it stays in the pool, so staking a large amount just before a reward top-up and leaving straight after earns almost nothing. Designs that split each new deposit of rewards among whoever is staked at that moment do not have this property.

## What Each Pattern Costs in Gas

We measured all three designs on a local Hardhat network: Solidity 0.8.28, optimizer at 200 runs, Cancun EVM, OpenZeppelin Contracts 5.4.0, 18-decimal tokens. The legacy version of this page claimed Merkle claims were "30–40% more gas-efficient" than MasterChef claims. We could not reproduce that. The two cost about the same:

| Design | Measurement | 10 or fewer | 100 | 500 or 1,000 |
|---|---|---|---|---|
| Accumulator: stake | gas per transaction | 137,661 (1 staker) | 120,561 | 120,561 (1,000) |
| Accumulator: claim | gas per transaction | 105,989 (1 staker) | 92,309 | 92,309 (1,000) |
| Accumulator: withdraw | gas per transaction | 113,751 (1 staker) | 96,651 | 96,651 (1,000) |
| Push loop: distribute | gas for one payout to everyone | 337,829 (10) | 2,910,796 | 13,570,945 (500) |
| Merkle: claim | gas per claim, 16 / 1,024 / 16,384 recipients | 84,651 (4 proof steps) | 89,197 (10) | 92,193 (14) |

Three things to read from this:

- **The accumulator is flat.** Cost is identical at 100 and 1,000 stakers. The one-staker run is higher only because the first reward credit writes storage slots for the first time, a one-off cost.
- **Push distribution grows by about 27,000 gas per staker.** At 1,000 stakers one payout would cost roughly 27 million gas. That is expensive on any chain, and eventually more than a block can hold.
- **Merkle claims grow with proof length, not with the number of stakers.** Going from 16 to 16,384 recipients added under 8,000 gas per claim.

Absolute numbers depend on the token contract, the chain and whether storage slots are already set. Use the ratios, and measure your own contracts before quoting figures to users.

## Five Accounting Bugs We Test For

These are the ways staking contracts most often pay the wrong amounts. Our reference contract fixes each one, and the test suite proves both the bug and the fix.

### 1. Rewards that round to zero

The accumulator divides by the total staked, so a small reward spread over a large supply can round down to nothing on every update. Synthetix's StakingRewards scales the counter by `1e18`.

In our test:

- a pool held 1 billion staked tokens (18 decimals) and paid 1,000 USDC (6 decimals) over seven days;
- another user interacted once per 12-second block.

With 1e18 scaling, each block's increment rounded to zero, and **the staker earned nothing** over 1,300 seconds that should have paid 2.149 USDC. Scaling the counter by `1e36` instead, and storing the reward rate times `1e18`, paid **exactly the scheduled 2,149,470 units**. The risk is greatest when a low-decimal reward token is paid to a large-supply staking token.

### 2. Leftover rewards stranded by integer division

`rewardRate = reward / duration` discards the remainder. For 1,000 USDC over 604,800 seconds the rate is 1,653 units per second, and **265,600 units (0.2656 USDC) are never paid out**, every period. Storing the rate with 18 extra decimals reduces that to less than one unit.

### 3. Rewards for time when nobody is staked

If a reward period starts before anyone stakes, the accumulator has nobody to credit, and those rewards stay stuck in the contract. Ours records them as `undistributed` and adds them to the next period. In the test:

- a 1,000-token period ran with an empty pool for 400 seconds;
- the next period then paid those 400 tokens on top of the 600 already earned;
- the staker received all 1,000.

### 4. Fee-on-transfer and other non-standard tokens

Some tokens take a fee on every transfer. A contract that credits the amount the user *sent*, rather than the amount that *arrived*, owes more than it holds, and the last staker to withdraw cannot. Ours credits the balance increase. A 100-token stake of a 1%-fee token is credited as 99, and the pool's token balance always equals its total staked.

### 5. Owing rewards you do not have

A reward period must be funded before it starts. Rewards already credited to stakers but not yet claimed are owed, and must not count as available for a new period. Our `notifyRewardAmount` refuses a period larger than the contract's balance minus everything already owed. We also refuse to deploy a pool whose staking token and reward token are the same, so staked principal can never be paid out as someone else's reward.

## The Fixed Accumulator in Code

The core of the contract that fixes all five (abridged; the full contract and tests are in our reference code):

```solidity
uint256 private constant PRECISION = 1e36;  // accumulator scale
uint256 private constant RATE_SCALE = 1e18; // reward rate scale

function rewardPerToken() public view returns (uint256) {
    if (totalSupply == 0) return rewardPerTokenStored;
    uint256 dt = lastTimeRewardApplicable() - lastUpdateTime;
    return rewardPerTokenStored + (rewardRateX18 * dt * RATE_SCALE) / totalSupply;
}

function _update(address account) internal {
    uint256 applicable = lastTimeRewardApplicable();
    if (totalSupply == 0 && applicable > lastUpdateTime) {
        undistributedX18 += rewardRateX18 * (applicable - lastUpdateTime); // nobody to pay: keep it
    }
    rewardPerTokenStored = rewardPerToken();
    lastUpdateTime = applicable;
    if (account != address(0)) {
        uint256 e = earned(account);
        totalOwed += e - rewards[account];
        rewards[account] = e;
        userRewardPerTokenPaid[account] = rewardPerTokenStored;
    }
}

function stake(uint256 amount) external nonReentrant {
    _update(msg.sender);
    uint256 before = stakingToken.balanceOf(address(this));
    stakingToken.safeTransferFrom(msg.sender, address(this), amount);
    uint256 received = stakingToken.balanceOf(address(this)) - before; // fee-on-transfer safe
    totalSupply += received;
    balanceOf[msg.sender] += received;
}
```

## Merkle Rewards for Complex or Cross-Chain Programs

When rewards depend on things a staking contract cannot see, compute them off-chain and publish a Merkle root. Examples include trading volume, activity on several chains, referral bonuses or retroactive adjustments. Uniswap's [MerkleDistributor](https://github.com/Uniswap/merkle-distributor/blob/master/contracts/MerkleDistributor.sol) made the pattern common for one-off airdrops: each leaf is claimable once, tracked in a bitmap.

For recurring rewards we use a **cumulative** variant. Each epoch's leaf holds an account's *total* earned to date, and a claim pays the difference from what that account has already claimed. Users can skip epochs and claim once, and an old proof can never pay twice. Our tests cover three cases:

- an account claims 10 in the first epoch;
- a claim with a forged amount is refused;
- in the next epoch the leaf says 25 and the account receives 15, not 35.

```solidity
function claim(address account, uint256 cumulative, bytes32[] calldata proof) external {
    bytes32 leaf = keccak256(bytes.concat(keccak256(abi.encode(account, cumulative))));
    if (!MerkleProof.verifyCalldata(proof, merkleRoot, leaf)) revert InvalidProof();
    uint256 amount = cumulative - claimed[account];
    if (amount == 0) revert NothingToClaim();
    claimed[account] = cumulative;
    rewardToken.safeTransfer(account, amount);
}
```

The leaf uses the same double-hashed encoding as OpenZeppelin's StandardMerkleTree, which avoids second-preimage problems with 64-byte leaves.

The trade-off is trust. Whoever posts the root decides who gets paid. Three controls reduce that trust:

- publish the inputs and the script that computes each epoch, so anyone can recompute the root;
- post roots through a multisig with a delay before they become claimable;
- cap how much any root can release.

## Reward Economics: Emissions, Funding and Schedules

A correct contract can still run a program that fails. Rewards paid in a newly minted token attract deposits that leave when emissions fall, and the selling lowers the price that made the rewards attractive. Our [DeFi development](/services/defi-development-company) page covers modelling emissions against real fee revenue. In the contract itself we:

- **fund before notifying,** and check solvency on every new period;
- **bound what governance can change.** Reward duration cannot change mid-period, and emission rates have caps;
- **roll leftovers forward** rather than letting them strand;
- **publish the schedule on-chain** (rate, period end, undistributed amount), so users can check what they will earn.

If your program spreads capital across several protocols rather than one staking pool, [DeFi yield strategy optimization](/services/defi-yield-strategy-optimization) covers that allocation layer. Lockups with linear release are a vesting problem, covered on our [DeFi vesting attack vectors](/services/defi-vesting-attack-vectors) page.

## Security, Admin Controls and Audits

- **Roles:** reward funding and parameter changes sit with a multisig. No role can withdraw staked principal.
- **Timelocks and pauses:** upgrades and any change to reward parameters go through a timelock. A pause may stop new stakes, but withdrawals stay open.
- **Reentrancy and token safety:** state changes before external calls, reentrancy guards on every entry point, and SafeERC20 for tokens that return nothing or revert unusually.
- **Rounding direction:** every division rounds in the pool's favour, so the contract can never owe one unit more than it holds.
- **Invariant tests:** across random sequences of stakes, withdrawals, claims and top-ups, the sum of user balances equals total staked, and rewards paid plus owed never exceed rewards funded.
- **Audit:** contracts are independently audited on a frozen commit before launch. See our [smart contract audit process](/process/smart-contract-audit-process). If the pool may be upgraded later, see [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns).

## Tax and Legal Questions

Staking rewards raise tax and securities questions that depend on the program and the people in it. One fixed point: the IRS's [Revenue Ruling 2023-14](https://www.irs.gov/pub/irs-drop/rr-23-14.pdf) says a cash-method taxpayer who receives proof-of-stake validation rewards includes them in gross income in the year they gain "dominion and control" of them. That ruling is about validating a proof-of-stake network. Whether and how it applies to a DeFi reward program is a question for your tax adviser. Whether offering a staking program to US users involves securities is a question for your counsel. We build the contracts; we do not give legal or tax advice.

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** staking and reward contracts, Merkle or ve layers where needed, admin tools and monitoring.
- **Team extension:** our engineers join your team for contracts, reward simulations or test suites.
- **Architecture only:** a written design with the reward formula, parameters, admin powers and test plan, for your team to build.
- **Takeover or rescue:** we review a staking contract that pays the wrong amounts, has run out of reward tokens or has risky admin powers, and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** what is staked, what is paid, for how long, on which chains, and who controls funding.
2. **Specification:** reward formula, periods, caps, admin roles and emergency paths, each written down with its owner.
3. **Simulation:** reward schedules run against expected deposits and withdrawals, including extreme cases (one huge staker, no stakers, a token with a transfer fee).
4. **Build:** contracts and scripts with unit, fuzz and invariant tests for every rule in the specification.
5. **Audit and launch:** independent audit on a frozen commit, then launch with deposit caps that rise as the pool proves itself.
6. **After launch:** reward top-ups, Merkle epochs and parameter changes go through the same review. See [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the data throughout.

## Cost

Our [DeFi development cost guide](/cost/defi-development-cost) lists two figures:

- **a single-asset staking contract** from $25,000 (published range $25,000–$50,000 including audit, 8–12 weeks);
- **a multi-asset staking contract** from $40,000 ($40,000–$83,000 including audit, 10–16 weeks).

That is a starting point, not a quote. A Merkle distribution system, a vote-escrow layer or a rescue of an existing contract is estimated case by case. You get a written scope and estimate after a first call.

## Related

- [DeFi development company](/services/defi-development-company) for the lending markets, exchanges and vaults that staking programs sit beside.
- [veToken governance economics](/services/vetoken-governance-economics) for vote-escrow locks, gauges and bribes.
- [DeFi vesting attack vectors](/services/defi-vesting-attack-vectors) for vesting schedules and their failure modes.
- [DeFi yield strategy optimization](/services/defi-yield-strategy-optimization) for allocating capital across protocols.
- [Smart contract design patterns](/services/smart-contract-design-patterns) for the access control and pull-payment patterns used here.
- [How to build a liquid staking protocol](/blogs/liquid-staking-protocol-development) if users stake a network's own asset, such as ETH, through validators instead of your project's token.
- [How to scope a DeFi protocol MVP](/blogs/how-to-scope-a-defi-protocol-mvp) for deciding whether a staking program belongs in version one.

## FAQ

### What is a staking smart contract?

A staking smart contract holds tokens that users lock and pays them rewards in proportion to how much they staked and for how long. It records each user's stake, tracks rewards as time passes, and lets users withdraw their stake and claim rewards. The rules are enforced by the contract, not by an operator.

### How are staking rewards calculated in a smart contract?

Most contracts use a reward-per-token accumulator. It keeps a running total of rewards earned per staked token, and each user's reward is their balance times the change in that total since their last action. This pays everyone in proportion to stake and time, without looping over stakers.

### What is the difference between MasterChef and Synthetix StakingRewards?

Both use the same accumulator idea. Synthetix's StakingRewards pays one reward token to one staking token over fixed periods that are funded and then streamed. SushiSwap's MasterChef emits rewards per block across many pools with allocation points, and mints the reward token as it goes.

### Is Merkle distribution cheaper than an on-chain staking contract?

Not per claim, in our measurements. A Merkle claim cost 84,651 to 92,193 gas depending on the number of recipients, against 92,309 gas for an accumulator claim. Merkle distribution earns its place when rewards depend on data the contract cannot see, such as several chains or trading activity.

### Why does my staking contract pay less than expected?

The usual causes are a division that rounds small rewards to zero, a remainder stranded when the reward rate is calculated, rewards that accrued while nothing was staked, and a fee-on-transfer token credited at the amount sent rather than received. Each can be found with targeted tests and fixed without changing the reward formula.

### How much does a staking smart contract cost?

Our DeFi cost guide lists a single-asset staking contract from $25,000 and a multi-asset one from $40,000, including an audit, as starting points. Merkle distribution, vote-escrow layers and rescues of existing contracts are estimated after a first call.

### Can you fix a staking contract that is already deployed?

Usually, yes. If the contract is upgradeable, the fix can be an audited upgrade. If not, we deploy a corrected contract and give stakers a migration path that pays out what they are owed under the old rules first. We start with a technical review of the deployed code and its on-chain history.

## Plan Your Staking Contract

Tell us what you want to reward and for how long. We will show you which design fits, what it will cost in gas, and which of the bugs above your current design is exposed to. We build and test the contracts. Token economics and any tax or legal questions stay with you and your advisers.

**[Book a Free Strategy Call](/contact)**
