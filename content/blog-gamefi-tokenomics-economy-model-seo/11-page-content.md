# GameFi Tokenomics: A Worked Economy Model and the Reward Contracts That Enforce It

Take one hypothetical game, the same players and the same token sinks, and pay out rewards three different ways. After 24 months, a fixed reward per action leaves 1,069 unspent tokens in circulation for every active player. A fixed monthly reward pool leaves 2,333. A budget tied to what players spent in sinks the month before leaves 437. Add a bot farm and the gap widens: bots collect 34.9% of all rewards under the first design and 9.1% under the third.

Those numbers come from a small economy model we built for this article, and every input is a labelled assumption rather than data from a live game. The point is not the figures themselves. It is that GameFi tokenomics can be modelled, stress-tested and then enforced in contracts before launch, so the economy players meet is the one the team signed off.

This guide is for game studios adding Web3 features, GameFi founders, product managers, investors reviewing a project's infrastructure, and the engineers who build it. It covers why reward-heavy economies break, how a worked model compares reward designs, how sinks, emission schedules and the reward reserve fit together, and how a reward contract enforces the budget, validates player activity and limits bots. We ran the model and every contract test described here on 22 December 2026 (Node.js for the model; Hardhat 3.25, solc 0.8.28, OpenZeppelin Contracts 5.6.1 and Slither 0.11.6 for the contract). For the design principles behind a sustainable economy, see our [sustainable play-to-earn design](/services/sustainable-play-to-earn-design) service.

## Why Reward-Heavy GameFi Economies Become Unstable

A game economy has faucets, which create currency (quest rewards, match rewards, staking), and sinks, which remove it (crafting, upgrades, repairs, entry fees). The first generation of play-to-earn games made a structural mistake: faucets grew with activity, but sinks did not grow as fast. Every new player added more supply than demand, and every player who left took their spending with them while the tokens they had earned stayed in circulation.

Axie Infinity's developer described the problem in those terms in February 2022. Sky Mavis attributed the economy's trouble mainly to SLP inflation, with four times as much SLP created each day as was burned through breeding ([Decrypt](https://decrypt.co/92190/axie-infinity-making-big-changes-to-fix-its-ailing-play-to-earn-nft-economy)). Its fix was to cut faucets rather than add sinks: SLP rewards from adventure mode and daily quests went to zero, which CoinDesk reported would reduce daily SLP supply by 56% ([CoinDesk](https://www.coindesk.com/tech/2022/02/08/axie-infinity-reduces-slp-emissions-to-prevent-collapse)).

Two years later, Pixels reached a similar conclusion from a different direction. Its on-chain soft currency, BERRY, averaged about 2% inflation per day; the team retired it, moved the soft currency off-chain as Coins and kept PIXEL as the main on-chain token, converting BERRY at 1,000 to 7.6175 PIXEL ([Naavik](https://naavik.co/digest/pixels-harvesting-web3/), [BlockchainGamer.biz](https://www.blockchaingamer.biz/?p=30297)).

### Productive rewards versus inflationary emissions

The useful distinction is not "rewards are bad". It is where the reward comes from.

| | Productive reward | Inflationary emission |
|---|---|---|
| Funded by | Tokens players spent in sinks, or a revenue share converted at a known rate | New issuance or a reserve drawn down with no link to spending |
| Grows when | Players spend more on things they value | More accounts perform rewarded actions |
| Under a bot farm | Bots compete for a fixed budget | Bots add new supply |
| When players leave | The budget falls with spending | Tokens already issued stay in circulation |
| Typical sign of trouble | Rewards feel small | Unspent supply per active player keeps rising |

A healthy GameFi economy usually needs both: a launch allowance to get the economy moving, then rewards that are increasingly funded by sinks. The model below shows what that looks like in numbers.

## Single Token, Dual Token or Off-Chain Soft Currency

The currency structure decides where inflation lands, not whether it happens.

| Structure | Where emissions land | What it protects | What it does not solve |
|---|---|---|---|
| Single tradeable token | On the only token players, investors and the treasury hold | Simplicity | Every reward is potential sell pressure on the token that also carries governance and treasury value |
| Dual token | On the reward or utility token; the second token stays capped | The governance or premium token's supply | The reward token still inflates unless its emission is budgeted (Axie's SLP in 2022) |
| Off-chain soft currency plus one on-chain token | On a currency the game can rebalance without a market | The on-chain token from day-to-day faucet changes | Players earn less that they can withdraw; the on-chain token still needs real sinks (the Pixels approach) |

None of the three is right for every game. For the trade-offs in more depth, including no-token designs and account-bound rewards, see our [sustainable play-to-earn design](/services/sustainable-play-to-earn-design) page. The rest of this guide assumes one tradeable reward token, because that is where emission control matters most.

## A Worked GameFi Economy (Hypothetical)

The model is a monthly simulation over 24 months. It works only in token units, so it needs no token price and makes no price prediction. Every number below is an assumption for a fictional game, chosen to be plausible and easy to check, not taken from a real one.

### The assumptions

| Assumption (hypothetical) | Value | Why it is in the model |
|---|---|---|
| New active players per month | 50,000 for months 1 to 6, then 25,000 | A paid launch, then organic growth |
| Monthly retention | 70% of last month's active players stay | Drives how quickly the player base settles |
| Sink spending per genuine player | 70 tokens per month | Crafting, upgrades, repairs and entry fees |
| Share of sink spending burned | 50%; the other 50% returns to the reward reserve | Recycling extends the reserve; burning removes supply |
| Reward reserve at launch | 500,000,000 tokens, fixed supply, no minting | The reserve is the treasury for player rewards |
| Tokens already circulating at launch | 20,000,000 | Liquidity and early allocations |
| Bots (stress test only) | 20% of genuine players from month 4, each grinding 3× an average player's activity, never spending | A typical farm profile |
| Bot detection | 60% of bot accounts flagged within 30 days | Off-chain anti-fraud, the same for every design |

### Three ways to pay the same players

- **Design A, per-action reward:** 100 tokens per unit of activity, with no overall budget. This is the first-generation pattern.
- **Design B, fixed monthly pool:** 14,000,000 tokens a month, shared by activity score.
- **Design C, sink-linked budget:** each month's budget is a launch allowance of 6,000,000 tokens that falls linearly to zero over 12 months, plus 90% of the previous month's sink spending, capped at 14,000,000. Each account can claim at most 150 tokens a month, and rewards are locked for 30 days so flagged accounts can be forfeited before they are paid.

Design C's budget rule is one line in the model, and the same rule is enforced in the reward contract later in this guide:

```js
// Design C: launch allowance falling linearly to zero over 12 months + 90% of last month's sinks, capped;
budget: (m, lastSinks) =>
  Math.min(14_000_000, (6_000_000 * Math.max(0, 12 - (m - 1))) / 12 + 0.9 * lastSinks),
```

## Base-Case Results for the Three Designs

| Design | Tokens emitted in 24 months | Sinks ÷ emission (average) | Sinks ÷ emission (month 24) | Reward per player, month 24 | Unspent tokens per active player, month 24 | Reserve runway at month-24 rate |
|---|---|---|---|---|---|---|
| A: per-action reward | 230.5M | 0.70 | 0.70 | 100.0 | 1,069 | 64.6 months |
| B: fixed monthly pool | 336.0M | 0.48 | 0.42 | 167.8 | 2,333 | 22.1 months |
| C: sink-linked budget | 177.8M | 0.91 | 1.11 | 63.0 | 437 | 172.2 months |

"Unspent tokens per active player" is the circulating supply (everything emitted or already circulating, minus what was spent in sinks) divided by active players. It measures how much supply each remaining player would have to absorb. It is not a price, but a rising figure is the pattern that preceded the collapses described above.

Three things stand out. Design A looks stable per player, but its sinks only ever absorb 70% of what it emits, so unspent supply grows every month after acquisition slows. Design B does the opposite of what intuition suggests: a fixed pool pays each player more as the player base shrinks (167.8 tokens by month 24), which is exactly when the economy can least afford it. Design C pays players less but is the only one whose sinks overtake emission, from month 13 onwards.

## Stress Test Results: Acquisition, Bots and Content Droughts

| Scenario | A: per-action reward | B: fixed monthly pool | C: sink-linked budget |
|---|---|---|---|
| New players halve after month 6 | Unspent per player 1,663 | Reward per player rises to 334.6; unspent per player 5,744; runway 17.7 months | Unspent per player 1,013; reward per player 63.1 |
| Bot farm, 20% from month 4 | Bots take 34.9% of emission; runway falls to 21.7 months | Bots take 32.8%; genuine players' reward falls from 95.2 to 59.5 in month 6 | Bots take 9.1%; genuine players' reward falls from 63.0 to 48.5 by month 24 |
| Sinks fall 40% for months 13 to 18 (no new content) | Emission unchanged at 230.5M; unspent per player 1,242 | Emission unchanged at 336.0M; unspent per player 2,506 | Emission falls on its own to 164.8M; unspent per player 454 |

The bot result is the most useful. In Design A, bots add supply. In Design B, they take a share of a fixed pool, so genuine players are paid less straight away. In Design C, the per-account cap limits what each bot can claim and the 30-day lock lets the anti-fraud team forfeit flagged rewards, so 60% detection keeps most of the bot share out. Bots still cost genuine players almost a quarter of their reward by month 24, because the budget they consume is not reissued. No reward design makes bot detection optional.

### What the model does not tell you

- **Players do not react to rewards in this model.** Real players leave when rewards feel too small and arrive when they look generous. Design C's lower rewards might cut retention, and that has to be tested with real players.
- **There is no price.** The model shows supply and demand in token units. Whether a market values the token is a separate question, and no model can promise a price.
- **Bots are crude.** Real farms adapt to caps by spreading across more accounts, which is why on-chain caps need off-chain identity and behaviour checks.
- **Design C is too tight as configured.** With sinks at 1.11 times emission and a 172-month runway, the reserve is barely being used. A team would raise the sink-linked share or the cap, within the bounds the contract allows, after watching real behaviour.

The full model is about 160 lines of dependency-free JavaScript, so a designer can change an assumption and rerun it in a second. Our [token economics simulator](/calculators/token-economics-simulator) is a quicker way to try simple emission and sink scenarios in the browser.

## Token Sinks Players Accept

Sinks only work if players would spend on them anyway. A sink that feels like a tax is the first thing players route around.

| Sink | Why players accept it | Design risk |
|---|---|---|
| Crafting and upgrades | Better items, visible progress | Power creep if upgrades raise earning power |
| Repairs and durability | Keeps competitive gear usable | Feels punitive if it costs more than a session earns |
| Tournament and event entry | Access to prizes, status and competition | Prize pools that exceed entry fees become a faucet |
| Cosmetics and customisation | Self-expression with no gameplay advantage | Needs a steady flow of new content |
| Season passes | Bundled content for a period | Demand drops sharply between seasons |

The content drought scenario shows why sinks are a content problem as much as an economics one. When sinks fell 40% for six months, Designs A and B kept emitting at the same rate. Design C's emission fell because its budget follows sinks. That is the main argument for linking emission to sink spending: it turns a content gap into lower rewards instead of a growing pile of unspent tokens.

The burn and recycle split is a separate decision. Burning removes supply for good, while recycling into the reward reserve extends how long rewards can be paid. The model burns half and recycles half. A higher burn share makes supply shrink faster, but it also uses up the reserve faster, because less of each sink payment comes back into it.

## Emission Schedules and Reward Distribution

A token emission schedule answers two questions: how much can leave the reserve in a period, and who gets it.

| Schedule | How it works | Strength | Weakness |
|---|---|---|---|
| Fixed reward per action | Each action pays a set amount | Predictable for players | Supply scales with accounts, including bots |
| Fixed pool per period | A set budget shared by activity | Total supply is predictable | Per-player rewards rise as players leave; bots dilute everyone |
| Halving or decaying pool | The pool shrinks on a timetable | Supply falls over time | The timetable ignores how the game is actually doing |
| Sink-linked budget | The budget follows last period's sink spending | Emission tracks demand | Needs a launch allowance; rewards feel small early on |
| Revenue-funded budget | A share of revenue buys or allocates rewards | Rewards are paid for by real spending | Depends on revenue and on a conversion rate the team must publish |

Within a period, reward distribution should reward play the game wants (completed matches, quests, contributions to events) rather than raw time online, which is the easiest thing for bots to fake. Three distribution rules carry most of the protection in Design C:

1. **A per-account cap per period**, so no single account can take a large share of the budget.
2. **A claim window**, so unclaimed rewards from old periods cannot be collected later, including by someone holding a leaked signing key.
3. **A lock before rewards become transferable**, so flagged accounts can be forfeited before tokens reach a market.

## The Reward Reserve and Treasury

In this model the reward reserve is a fixed allocation, not minting. That makes the reserve the economy's treasury for player rewards, with a measurable runway: tokens left divided by the net amount leaving each month after recycling. Design B's runway fell to 17.7 months when acquisition halved, which is a decision point the team would want to see coming more than a year ahead.

Keep the reward reserve separate from the operating treasury that pays the team and suppliers. If rewards and operations share one pool, a hard quarter turns into a reason to change the reward rules, and players notice. Publish the reserve's address, its runway and the rules for changing them.

## How Smart Contracts Enforce the Economy

A model is only useful if the live game follows it. The contract below enforces Design C's rules on-chain: a fixed reward reserve, sink spending recorded on-chain, a budget that follows sinks, server-signed claims, per-account caps, a claim window, a forfeitable lock and bounded, delayed parameter changes. It is example code for this article, not audited and not production-ready.

### The budget follows sinks recorded on-chain

```solidity
/// @notice Budget for an epoch: linear launch allowance plus a share of the previous epoch's sinks.
function budget(uint256 epoch) public view returns (uint256) {
    uint256 b = epoch < bootstrapEpochs ? (bootstrap * (bootstrapEpochs - epoch)) / bootstrapEpochs : 0;
    if (epoch > 0) b += (sinks[epoch - 1] * params.sinkLinkBps) / 10_000;
    return b < params.maxBudget ? b : params.maxBudget;
}

/// @notice Players spend tokens on crafting, upgrades or entry fees. Part is burned, the rest refills the reserve.
function spend(uint256 amount) external whenNotPaused {
    uint256 e = currentEpoch();
    uint256 burned = (amount * burnBps) / 10_000;
    sinks[e] += amount; // state first, then token calls
    emit Spent(msg.sender, e, amount, burned);
    IERC20(address(token)).safeTransferFrom(msg.sender, address(this), amount);
    token.burn(burned);
}
```

Because sink spending goes through the contract, anyone can recompute each epoch's budget from on-chain data. The token itself has a fixed supply and no mint function, so the reserve is the only source of rewards.

### Player activity validation with signed vouchers

Gameplay happens on the game server, not on-chain, so the server decides what each player earned. At the end of an epoch it signs a voucher for each player's reward using EIP-712 typed data, and the player submits it to claim.

```solidity
function claim(uint256 epoch, uint256 amount, bytes calldata sig) external whenNotPaused {
    uint256 now_ = currentEpoch();
    if (epoch >= now_) revert EpochNotFinished();
    if (now_ - epoch > claimWindow) revert ClaimWindowClosed();
    if (hasClaimed[epoch][msg.sender]) revert AlreadyClaimed();
    if (ECDSA.recover(claimDigest(msg.sender, epoch, amount), sig) != params.signer) revert BadSignature();
    if (amount > params.accountCap) revert OverAccountCap();
    if (claimed[epoch] + amount > budget(epoch)) revert OverEpochBudget();

    hasClaimed[epoch][msg.sender] = true;
    claimed[epoch] += amount;
    totalPending += amount;
    uint64 unlockAt = uint64(block.timestamp + lockPeriod);
    pending[msg.sender][epoch] = Pending(uint128(amount), unlockAt);
    emit Claimed(msg.sender, epoch, amount, unlockAt);
}
```

Each check closes a specific hole:

- **The voucher names the player, epoch and amount.** A voucher cannot be used by another wallet or for a different amount. The EIP-712 domain includes the chain ID and contract address, so it cannot be replayed on another deployment.
- **One claim per player per epoch.** EIP-712 itself "does not include replay protection" and leaves it to the application ([EIP-712](https://eips.ethereum.org/EIPS/eip-712)); the `hasClaimed` mapping is that protection here.
- **OpenZeppelin's `ECDSA.recover` rejects malleable signatures** by requiring the `s` value in the lower half order ([OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography)), so a valid signature cannot be altered into a second valid one.
- **The budget check runs on every claim**, so even a compromised signing key cannot pay out more than the budgets of the epochs still inside the claim window.

## Anti-Abuse Controls: Caps, Locks and Forfeiture

The contract cannot tell a bot from a player; only behaviour can. What it can do is limit how much any account takes and give the anti-fraud team time to act.

```solidity
/// @notice Anti-fraud: cancel a locked reward from an account flagged as a bot. Tokens stay in the reserve.
function forfeit(address player, uint256 epoch) external onlyRole(GUARDIAN_ROLE) {
    Pending memory p = pending[player][epoch];
    if (p.amount == 0) revert NothingPending();
    if (block.timestamp >= p.unlockAt) revert LockPassed();
    delete pending[player][epoch];
    totalPending -= p.amount;
    emit Forfeited(player, epoch, p.amount);
}
```

| Layer | Where it runs | What it stops |
|---|---|---|
| Server-side activity rules | Game server | Rewards for actions the server did not see |
| Behaviour and device signals, account age, linked-wallet analysis | Anti-fraud service | Multi-accounting and scripted play |
| Per-account cap per epoch | Reward contract | One account taking a large share of the budget |
| Epoch budget | Reward contract | Total payouts above what the economy can afford |
| 30-day lock with forfeiture | Reward contract | Flagged rewards reaching a market before review |
| Claim window | Reward contract | Old, unclaimed budgets being drained later |
| Pause | Reward contract | All claims and releases during an incident |

The lock has a cost: players wait 30 days for rewards, which some will dislike. A shorter lock limits forfeiture to accounts the anti-fraud team can flag quickly. Our [GameFi security guide](/blogs/gamefi-security) covers the wider threat surface, including bots, key theft and minting exploits.

## Contract Permissions and Parameter Changes

Economies need tuning after launch, but players should not wake up to a different economy. The contract separates roles and limits changes:

| Role | Can do | Cannot do |
|---|---|---|
| Admin (a multisig) | Grant and revoke roles, unpause | Change parameters directly |
| Economy multisig (`PARAM_ROLE`) | Queue a parameter change, then execute it after 2 days | Move any value more than 20% in one change |
| Anti-fraud team (`GUARDIAN_ROLE`) | Forfeit locked rewards | Touch released tokens or parameters |
| On-call engineer (`PAUSER_ROLE`) | Pause claims, releases and spending | Unpause |

```solidity
/// @notice Queue new economy parameters. Each numeric value may move at most 20%, and only after a delay.
function queueParams(Params calldata p) external onlyRole(PARAM_ROLE) {
    _checkStep(params.maxBudget, p.maxBudget);
    _checkStep(params.accountCap, p.accountCap);
    _checkStep(params.sinkLinkBps, p.sinkLinkBps);
    require(p.sinkLinkBps <= 10_000 && p.signer != address(0));
    queued = p;
    queuedAt = block.timestamp;
    emit ParamsQueued(p, block.timestamp + PARAM_DELAY);
}
```

The 2-day delay gives players and the team time to see a change before it takes effect, and the 20% step limit means a mistaken or malicious change cannot rewrite the economy in one transaction. OpenZeppelin's documentation warns that `DEFAULT_ADMIN_ROLE` "carries significant risk" and recommends its `AccessControlDefaultAdminRules` extension for the admin role ([OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/access-control)); a production version should use it. For how to hold these keys, see our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance). Tournaments, crafting and NFT item contracts sit alongside a controller like this one; our [GameFi smart contract suite](/services/gamefi-smart-contract-suite) covers those.

## Testing the Reward Contract

We ran the contract against 11 tests:

- **Unit tests** for the budget rule, the claim lock and release, forfeiture before and after the lock, the claim window, the account cap, bounded and delayed parameter changes, and pause rights.
- **A forgery test** confirming that a replayed voucher, another player's voucher, a voucher signed by the wrong key and a voucher with an altered amount are all rejected.
- **A fuzz test** (1,000 runs) confirming that whatever players spend and however many valid vouchers the server signs, one epoch never pays out more than its budget.
- **Two invariant tests** (256 runs each) over random sequences of spending, claims, releases, forfeits and time passing: no epoch exceeds its budget, and every token in the reserve is accounted for.

To check that the tests would catch a real bug, we removed the budget check from `claim()`. The fuzz test and the budget invariant both failed. Removing the lock check from `forfeit()` was caught by the forfeiture unit test. Slither's only remaining findings were timestamp comparisons, which are expected for 30-day epochs; an earlier finding about writing state after the token calls in `spend()` was fixed by reordering. For the testing approach itself, see [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment).

## Stress-Testing a GameFi Economy Before Launch

A game economy simulation does not need specialist software to be useful. The process is the same whether the model is a spreadsheet, a [Machinations](https://machinations.io/) diagram, a [cadCAD](https://cadcad.org/) simulation or a short script like ours:

1. **Write down every parameter** with an owner and a source: retention, sink prices, reward rates, reserve size, bot assumptions.
2. **Model each reward design** being considered, not just the favourite.
3. **Run named scenarios** with pass and fail thresholds agreed in advance. For example: "unspent supply per active player must not double in any 12-month window when acquisition halves".
4. **Change one assumption at a time** to find which ones the result depends on. Those are the numbers to measure first after launch.
5. **Generate the contract's deployment parameters from the model**, so the live economy runs on the numbers the team approved, not on figures retyped into a script.
6. **Rehearse a parameter change** on a testnet using the real delay and step limits before you need one in production.

A model and a live game are two separate things, and they drift apart. Keep the model in the repository next to the contracts, and rerun it whenever a parameter or sink changes.

## KPIs to Monitor After Launch

The thresholds below are examples drawn from this model, not industry standards. Set your own from your own stress tests.

| KPI | How to measure it | Example warning sign |
|---|---|---|
| Sinks ÷ emission | Tokens spent in sinks divided by tokens claimed, per epoch | Below 0.8 for two epochs in a row |
| Unspent supply per active player | Circulating supply divided by monthly active players | Rising for three months while players fall |
| Reward per genuine player | Claimed rewards divided by players who pass anti-fraud checks | Falling while total emission holds steady (a sign of bot share) |
| Forfeited share | Forfeited rewards divided by claimed rewards | A sudden rise, or a fall to zero (detection may have stopped) |
| Budget use | Claimed divided by budget, per epoch | Consistently at 100% (the cap binds) or far below it (rewards too hard to earn) |
| Claim concentration | Share of rewards going to the top 1% of accounts | Rising over several epochs |
| Reserve runway | Reserve divided by net monthly outflow | Below the length of the roadmap the team has promised |

## Common GameFi Tokenomics Mistakes

| Mistake | Consequence | Better approach |
|---|---|---|
| Rewards per action with no overall budget | Supply grows with accounts, including bots | Cap each period's budget and link it to sinks |
| A fixed pool with no per-account cap | Per-player rewards rise as players leave, and bots dilute everyone | Cap per account and let the budget follow spending |
| Sinks that depend on a single content type | A content gap becomes an inflation spike | Spread sinks across crafting, repairs, events and cosmetics |
| Rewards transferable immediately | Bot rewards are sold before anyone reviews them | Lock rewards long enough for anti-fraud review |
| Parameters any admin can change at once | One mistake or stolen key can rewrite the economy | Separate roles, delay changes and bound each step |
| The model and the contracts maintained separately | The live economy drifts from the approved one | Generate deployment parameters from the model |
| Tokens sold to fund development | Every player sale competes with treasury sales | Keep the reward reserve separate from operating funds |
| Promising players a token price or yield | Disappointment, and possible securities issues in some jurisdictions | Describe what rewards can be used for, never what they will be worth |

## Frequently Asked Questions

### What is GameFi tokenomics?

GameFi tokenomics is the design of a blockchain game's currency system: how tokens are created and distributed as rewards, what players spend them on, how supply changes over time, and who controls the rules. Good GameFi tokenomics treats the token as part of the game economy, with rewards funded mostly by what players spend, rather than as an investment product.

### What is a token sink in a game?

A token sink is anything that removes tokens from circulation or returns them to a reserve: crafting, upgrades, repairs, tournament entry fees, cosmetics or season passes. Sinks balance faucets, the rewards that create tokens. A sink works when players would spend on it for its in-game value, not only because the economy needs it.

### Is a dual-token model better for a GameFi economy?

Not by itself. A dual-token model moves inflation onto the reward token and keeps the second token capped, but the reward token still inflates unless its emission is budgeted. Axie Infinity's SLP is the best-known example. A single token with strong sinks, or an off-chain soft currency with one on-chain token, can be more sustainable for some games.

### How do you simulate tokenomics before launch?

A tokenomics simulation models players, rewards, sinks and the reserve over time. Build it in a spreadsheet, a tool such as Machinations or cadCAD, or a short script. Compare several reward designs, then run named stress scenarios: falling acquisition, a bot farm, a content drought. Agree pass and fail thresholds before you run them, and generate the contract parameters from the approved model.

### How do smart contracts stop bots from farming GameFi rewards?

They cannot identify bots on their own; the game server and anti-fraud systems do that from behaviour. Contracts limit the damage: server-signed claims so only recognised activity pays, a cap per account per period, an overall budget per period, and a lock that lets flagged rewards be forfeited before they can be sold.

### What makes a GameFi economy sustainable?

Rewards that are funded increasingly by player spending, sinks that players value, a budget that falls when spending falls, limits on how much any account can take, and rules that cannot change suddenly. Even then, sustainability depends on a game people want to play without the rewards.

## Plan Your GameFi Economy and Contracts

If you are designing a new game economy or reviewing an existing one, we can model your reward designs, stress-test them against your own assumptions and build the contracts that enforce the result. See our [GameFi development company](/services/gamefi-development-company) services, or [book a free strategy call](/contact) to talk through your economy.

## Sources

- Decrypt, "Axie Infinity Making Big Changes to Fix Its Ailing Play-to-Earn NFT Economy", 5 February 2022: [decrypt.co](https://decrypt.co/92190/axie-infinity-making-big-changes-to-fix-its-ailing-play-to-earn-nft-economy)
- CoinDesk, "Axie Infinity Reduces SLP Emissions to Prevent 'Collapse'", 8 February 2022: [coindesk.com](https://www.coindesk.com/tech/2022/02/08/axie-infinity-reduces-slp-emissions-to-prevent-collapse)
- Naavik, analysis of the Pixels economy and the BERRY sunset, 29 February 2024: [naavik.co](https://naavik.co/digest/pixels-harvesting-web3/)
- BlockchainGamer.biz, Pixels phasing out BERRY as PIXEL launches, 8 February 2024: [blockchaingamer.biz](https://www.blockchaingamer.biz/?p=30297)
- EIP-712, Typed structured data hashing and signing: [eips.ethereum.org](https://eips.ethereum.org/EIPS/eip-712)
- OpenZeppelin Contracts 5.x, Cryptography utilities: [docs.openzeppelin.com](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography)
- OpenZeppelin Contracts 5.x, Access Control: [docs.openzeppelin.com](https://docs.openzeppelin.com/contracts/5.x/access-control)
- cadCAD: [cadcad.org](https://cadcad.org/)
- Machinations: [machinations.io](https://machinations.io/)
