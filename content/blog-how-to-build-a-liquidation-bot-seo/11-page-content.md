<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/how-to-build-a-liquidation-bot). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: How to Build a Liquidation Bot | ClickMasters
Primary keyword: liquidation bot (used in the longer form "how to build a liquidation bot").
Secondary: Aave liquidation bot, flash loan liquidation, liquidation threshold, DeFi liquidation, health factor, close factor.
Not targeted (owned elsewhere): "DeFi liquidation bot architecture" and "best infrastructure for DeFi liquidation bots" (/services/defi-liquidation-bot-architecture: nodes, mempool, latency, keys); "liquidation engine" (/blogs/perpetual-dex-liquidation-engine); "MEV protection" (/services/defi-mev-protection); flash loan attacks (/services/flash-loan-attack-simulation).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit recommended, free strategy call). No claim that ClickMasters runs or has built a liquidation bot, and no profit promise.
-->

# How to Build a Liquidation Bot for DeFi Lending: Rules, Sizing and Safe Execution

Finding a loan that can be liquidated is the easy half of the job. The hard half is closing it at a profit, before someone else does, without leaving your contract open to theft.

> - **Every protocol has its own rules.** Aave, Morpho, Compound and Sky all liquidate differently, and Aave changed its method between V3 and V4.
> - **The largest allowed repayment can be the wrong one.** In our test, it turned a $402 gain into a $157,741 loss.
> - **The bonus is not the profit.** In one traced Aave liquidation, the winner earned a $615 bonus and kept about $1.
> - **Safety belongs in the contract.** Off-chain checks go out of date before the transaction lands.

This guide is for lending protocol teams, DeFi developers and founders planning automated liquidations. It follows one liquidation from detection to settlement. We wrote a small example in JavaScript and Solidity 0.8.28 and ran 18 tests on a local network. Figures come from those tests unless a source is linked. The code is for teaching and has not been audited.

## What a Liquidation Bot Does

**A liquidation bot watches loans on a lending protocol, finds those whose collateral no longer covers the debt safely, repays part of the debt, and receives collateral at a discount.** Protocols pay that discount because they need someone to act quickly when prices fall.

The work is uneven. Between 31 January and 5 February 2026, Aave processed [$429 million of liquidations in about 12,500 transactions](https://aave.com/blog/historical-liquidations), a record for the protocol. A bot has to survive quiet weeks and still work on days like those.

There are two reasons to build one:

- **To protect a protocol you run.** Success means no bad debt. A small loss on each liquidation may be acceptable.
- **To earn the discount.** Success means profit after every cost, against skilled competitors.

Decide which one applies before you design anything. A protocol team that copies a profit-seeking bot will find that it ignores the unprofitable loans, and those are the dangerous ones.

## Liquidation Rules Differ by Protocol

| | When a loan qualifies | How much can be repaid | What the liquidator gets |
|---|---|---|---|
| **[Aave V3](https://aave.com/help/borrowing/liquidations)** | Health factor below 1 | Up to 50% of total debt. Up to 100% at a health factor of 0.95 or less, or for loans under $2,000 | A fixed bonus for each collateral asset |
| **[Aave V4](https://aave.com/docs/aave-v4/positions/liquidations)** | Health factor below 1 | Enough to restore a target health factor | A bonus that grows as the health factor falls |
| **[Morpho](https://docs.morpho.org/learn/concepts/liquidation/)** | Loan-to-value above the market's limit | Any part, or all | A bonus set by a formula, about 4.4% in an 86% market |
| **[Compound III](https://docs.compound.xyz/liquidation/)** | Borrowing above the liquidation limit | The protocol takes over the whole account | A discount when buying the collateral, as a separate step |
| **[Sky (formerly Maker)](https://github.com/makerdao/dss/blob/master/src/clip.sol)** | Vault below its required ratio | An auction with a falling price | A fee for starting it, or a good price for buying |

These are different programs, not different settings. On Compound III, the account that triggers the liquidation does not receive the collateral, so the profit depends on a second transaction. On Sky, the question is how long to wait as the price falls.

### Health factor, step by step

On Aave, the health factor is the value of each collateral asset multiplied by its liquidation threshold, added up, and divided by the total debt. Take 100 ETH at $2,000 with an 83% threshold, against $160,000 of debt:

- At $2,000: 200,000 × 0.83 ÷ 160,000 = **1.0375**, which is safe.
- At $1,900: 190,000 × 0.83 ÷ 160,000 = **0.9856**, which can be liquidated.

Morpho uses a similar idea with one limit per market. Other protocols define their own. Never carry the formula from one to another.

### Three details that catch developers

- **Aave V3's 50% applies to total debt.** If a borrower has several debts, one of them may be fully repayable.
- **Small remainders are refused.** Aave V3 rejects a partial liquidation that leaves under $1,000 of debt or collateral. In our version of that rule, a $1,500 repayment on a $2,100 loan failed, while repaying all of it worked.
- **Aave V4 settings can differ between borrowers.** It [stores the settings](https://aave.com/docs/aave-v4/llms-full.txt) that applied when a borrower first took on risk. Two loans with the same collateral may have different limits and bonuses.

## The Liquidation Pipeline

| Stage | Question it answers | Typical failure |
|---|---|---|
| **1. Discover** | Which loans exist? | Old borrowers are missing |
| **2. Track** | What is each health factor now? | Interest or a balance is out of date |
| **3. Detect** | Which loans just became eligible? | Too slow when everything moves |
| **4. Size** | How much should we repay? | Repaying the maximum by habit |
| **5. Simulate** | Does it work on current state? | Tested against an old block |
| **6. Execute** | Can it settle in one transaction? | Someone else gets there first |
| **7. Reconcile** | What really happened? | Profit is assumed, not measured |

Keep the stages separate, so one can fail or be replaced without stopping the rest. If you work with several protocols, only stages 2, 4 and 6 should need protocol-specific code.

This guide covers the logic inside each stage. The servers underneath it, such as nodes, transaction routing, response times and key storage, are covered on our [liquidation bot infrastructure](/services/defi-liquidation-bot-architecture) page.

## Position Discovery: Build the Full List First

Your bot needs every open loan, not just recent ones. A common shortcut reads borrowing events from the last few thousand blocks. On Ethereum, 10,000 blocks is about 33 hours. If loans had been opened evenly over a year, that shortcut would miss more than 99% of them.

Do this instead:

1. **Read all history once,** from the block where the protocol was deployed, and save the result.
2. **Follow new events** for borrowing, repayment, deposits, withdrawals, liquidations and transfers of deposit tokens. Transfers are easy to forget, because collateral can move without a deposit or withdrawal.
3. **Handle reorganizations.** Store the block hash with each change, so you can undo it.
4. **Compare with the chain regularly.** Pick a sample of accounts, read their real values and count the differences.

The fourth step tells you whether the other three work. Our guide to [testing blockchain indexers](/blogs/blockchain-indexer-testing) covers how to check missed events and reorganizations.

## Collateral Health Monitoring Without Checking Everything

One price update can affect thousands of loans. Asking a node for each health factor takes too long. The usual answer is to copy balances and settings into memory and calculate health factors yourself. One operator [described](https://governance.aave.com/t/aave-v3-v4-liquidation-bot/25565) checking about 19,000 loans in milliseconds this way.

You can also skip most of the arithmetic safely. For each loan, remember its last health factor and the prices used. Then ask how bad things could be now, assuming the whole collateral fell as far as its worst asset, and the whole debt rose as far as its worst asset:

```javascript
// The real health factor can never be below this estimate.
floor(i) {
  let low = 1, high = 1;
  for (const a in loan[i].coll) low = Math.min(low, price[a] / seen[i].price[a]);
  for (const a in loan[i].debt) high = Math.max(high, price[a] / seen[i].price[a]);
  return seen[i].health * low / high;
}
// Recalculate only when floor(i) < 1.
```

We tested it with 20,000 made-up loans and 300 price updates. A full scan needed 6 million calculations. The filter needed 41,480, or 0.7%, and found all 1,076 unhealthy loans that the full scan found.

The filter covers price changes only. Interest also pushes health factors down, slowly and without an event. Recalculate loans close to 1 on a timer, and everything else at least daily.

### Check the price before trusting it

The protocol decides eligibility with its own oracle price, so use exactly that price for the health factor. Then compare it with what you could really sell for. The two answer different questions:

- **The oracle price** tells you whether you *may* liquidate.
- **The market price** tells you whether you *should*.

In one test, the oracle said $1,900 while the pool was trading at $1,800. The loan was eligible, and every repayment size we tried lost money. The 5% bonus was smaller than the gap between the two prices.

Also reject a price that is older than the feed's expected update time, and stop if two sources disagree by more than a set limit.

## Sizing: How Much Debt to Repay

Selling a lot of collateral at once pushes its price down. As you repay more, the bonus grows in a straight line, but the cost of selling grows faster. Somewhere there is a best size.

Here is one loan with $1 million of debt, of which $500,000 can be repaid, tested against pools of different depth. The bonus is 5%, and results are before gas:

| Pool depth, each side | Repay the full $500,000 | Best repayment | Result at that size |
|---|---|---|---|
| $1 million | **−$157,741** | $19,641 | $402 |
| $5 million | **−$28,471** | $98,203 | $2,011 |
| $20 million | $7,458 | $392,811 | $8,042 |
| $100 million | $17,983 | $500,000 | $17,983 |

In the first two rows, a bot that always repays the maximum would never finish a liquidation, because its own safety check would cancel the transaction. The loan would sit there while the protocol's risk grew. A smaller repayment would have worked, and could have been repeated as the pool recovered.

Our pool uses the simplest pricing formula. Real markets have several pools with uneven depth, so get quotes for a few sizes and search between them. The method stays the same.

**If you run the protocol,** use this table the other way round. It shows how much collateral your market can sell before liquidations stop working. That should set your deposit limits.

## Flash Loan Liquidation in One Transaction

A flash loan lets the bot borrow the repayment amount and return it in the same transaction. If any step fails, everything is undone:

1. Borrow the debt asset.
2. Repay part of the borrower's debt.
3. Receive the collateral.
4. Sell it for the debt asset.
5. Return the flash loan with its fee.
6. Check the profit, and cancel everything if it is too small.

The last step is the most valuable line in the contract:

```solidity
uint256 before = usd.balanceOf(address(this));
active = true;
lender.flashLoan(address(this), address(usd), repay, abi.encode(borrower));
active = false;
profit = usd.balanceOf(address(this)) - before;
if (profit < minProfit) revert ProfitTooLow(profit, minProfit);
usd.safeTransfer(owner, profit); // nothing is left to steal
```

It measures the real result after every fee, whatever the simulation predicted. In 64 random cases across four runs, the contract never lost money, and it never kept tokens or spending approvals between liquidations.

A flash loan removes the need for capital, not the cost of failure. You still pay gas for failed attempts on many networks, and some assets have too little liquidity to borrow or to sell.

### The mistake that empties a bot's contract

The flash loan provider calls back into your contract. If that function does not check who is calling, anyone can call it. We built a version with this mistake and left $5,000 in it. An attacker called the function directly, received a spending approval, and took all of it.

Three rules prevent this:

- Accept the callback only from the known provider, and only while your own liquidation is running.
- Send the profit out in the same transaction.
- Give the online key permission to start liquidations, and nothing else. A separate key receives the money.

Our guide to [smart contract admin keys](/blogs/smart-contract-admin-keys-multisig-governance) covers how to hold that second key.

## Where the Bonus Goes

This is the example loan from earlier. ETH falls to $1,900, and the bot repays $80,000 of the $160,000 debt. The fee rates belong to our example, so read the real ones from your target protocol:

| | Amount |
|---|---|
| **Liquidation bonus, 5%** | **$4,000** |
| Protocol's share, 10% of the bonus | −$400 |
| Flash loan fee, 0.05% | −$40 |
| Exchange fee, 0.3% | −$251 |
| Price movement from our own sale | −$689 |
| **Left before gas and bidding** | **$2,620** |

The borrower's remaining loan has a health factor of 1.10, so the liquidation did its job for the protocol as well.

Then comes the auction. On busy markets, liquidators compete by offering part of their profit to have their transaction placed first. The Aave forum post mentioned above traces one case on Ethereum:

- The liquidator repaid $11,809 and earned a gross bonus of $615.
- After selling the collateral, $532 was left.
- $530 of that went to the block builder. About $1.80 came back to the address that sent the transaction, which had paid about $0.70 in gas. That leaves roughly $1.

We checked these payments against the [transaction itself](https://etherscan.io/tx/0x93142387bc9e33b3e5f52c0de783349d0df5d4de51d77cae4892b32fde657dcb), from 25 August 2026. It is one case, not an average, but it does match how some protocols now work. Aave uses an oracle system that [returns part of this value to the protocol](https://aave.com/blog/historical-liquidations): about $16 million from $675 million of liquidations, by early February 2026.

So plan with a realistic bid. If 90% of the $2,620 goes to winning the auction, $262 remains, before gas.

## Execution: Races, Reverts and Retries

You will lose most races on a busy market. In our test, two bots targeted the same loan. The second transaction failed because the first had already made the loan healthy. The loser's contract lost no funds but still used about 120,000 gas, against 263,000 for the winner.

Whether that matters depends on the size of the prize and the cost of a failed attempt:

| Profit if you win | Cost of a lost attempt | Win rate needed to break even |
|---|---|---|
| $2,000 | $5 | 0.2% |
| $200 | $5 | 2.4% |
| $40 | $5 | 11% |
| $200 | $60 | 23% |
| $40 | $60 | 60% |

Record your actual win rate for each market and use it to decide which loans to skip.

### Rules for sending transactions

- **Simulate on the newest state,** including the price update that made the loan eligible.
- **Set a deadline.** A liquidation that lands five minutes late is a different trade.
- **Track the nonce yourself.** Transactions from one address run in order, so one that is stuck blocks all those behind it. Replace it with a higher fee, or cancel it by sending an empty transaction with the same nonce.
- **Never resend blindly.** Read the loan again, calculate again, then decide.
- **Use more than one address** if you expect many liquidations at once.
- **Treat a missing answer as unknown.** If a node times out, the transaction may still have been accepted. Check before sending another.

### What each failure tells you

| What you see | Likely cause | What to do |
|---|---|---|
| Loan is healthy again | A competitor or the borrower acted | Count it as a lost race |
| Profit too low | The pool moved, or the size was wrong | Resize and simulate again |
| Remainder too small | The dust rule | Repay all, or leave more |
| Not enough to borrow | The flash loan source is empty | Try another source |
| Simulation passed, transaction failed | State changed in between | Compare the two blocks |
| No loans found for hours | Quiet market, or a broken feed | Check the feed first |

## Security, Risk Limits and Monitoring

| Risk | Control |
|---|---|
| **Stolen online key** | It can only start liquidations. Keep little gas money on it |
| **Open callback** | Check the caller and the active flag |
| **Harmful token** | Work from an approved list of assets and markets |
| **Bad price** | Age limit, second source, automatic stop |
| **Runaway spending** | A daily gas limit and a limit on failures in a row |
| **Silent failure** | An alert when the bot is quiet while the market is not |
| **Protocol change** | Watch governance, and read settings from the chain |

The last two are often missed. A bot that has stopped looks the same as a bot with nothing to do. Compare the liquidations that happened on the protocol with those your bot saw, tried and won. If others are liquidating loans your bot never detected, stage 1 or 2 is broken.

### Reconcile every liquidation

Read the final receipt and record the debt repaid, collateral received, every fee, the gas used and the change in your balance. Compare that with the simulation. A steady gap points to a wrong fee or an outdated pool. This record is also what your accountant will ask for.

### Keep the purpose clean

A liquidation bot should respond to prices and never try to move them. Pushing a price to make a loan eligible is manipulation, and it can carry serious legal consequences. If you run a protocol, choose oracles and limits that make this too expensive to try.

## How to Test a Liquidation Bot Before Launch

1. **Unit tests** for each protocol's formula, using examples from its own documentation.
2. **Replay tests.** Run the bot over a past crash and compare the loans it finds with those really liquidated.
3. **Fork tests** that execute against a copy of the live network, with real pools and real settings.
4. **Failure tests:** a competitor wins, the price is old, the node disappears, the pool is empty, the gas price jumps.
5. **Watch-only mode** on the live network for a few weeks. Record what the bot would have done and what it would have earned.
6. **A small start:** one market, a low limit, and someone watching.

Step 5 costs little and answers the question that matters most, which is whether you would have won. Our guide to [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) covers steps 1, 3 and 4 for the contract.

## Build, Reuse or Integrate?

| Option | Suits | Watch for |
|---|---|---|
| **Use an open-source bot** | Protocols it already supports | You maintain it, and rivals can read it too |
| **Rely on outside liquidators** | Large markets with popular assets | Small or unusual loans may be ignored |
| **Build your own** | New protocols, unusual collateral, strict needs | Ongoing work after launch |

Morpho publishes an [open-source liquidation bot](https://github.com/morpho-org/morpho-blue-liquidation-bot) with replaceable parts for data, exchanges and pricing. It is worth reading even if you target another protocol.

**Our recommendation for lending protocols:** let anyone liquidate, and also run your own bot as a safety net. Set it to act when a loan stays unhealthy for too long, even at a small loss. If your protocol is still being designed, set the bonus, limits and oracle together with the bot. That work is part of our [DeFi development](/services/defi-development-company) service.

### Questions to ask a development partner

- Which protocol rules have you implemented, and where are the tests?
- How do you choose the repayment size?
- What can someone do with the online key if it is stolen?
- How will we know if the bot stops finding loans?
- What happens when the protocol changes its settings?

Be careful with anyone who promises a return. No one can know in advance how many liquidations there will be or who will win them. For the executor contract, our [smart contract development](/services/smart-contract-development) team can write it with a full test suite, and we recommend an independent audit before it handles real funds.

## Common Questions About Liquidation Bots

### Are liquidation bots profitable?

Some are, on some days. Earnings depend on volatility, competition, gas and how well you sell the collateral. The builder quoted in this guide said day-to-day profit was close to impossible, and that the earnings came during crashes.

### Do you need capital to run a liquidation bot?

Not for the repayment, if a flash loan covers it. You do need money for gas, infrastructure, development and an audit. Assets that cannot be sold immediately need your own capital.

### Is a liquidation bot the same as an arbitrage bot?

No. An arbitrage bot profits from price differences between markets. A liquidation bot performs a job the lending protocol pays for. Both compete for transaction order.

### Can the borrower avoid liquidation?

Yes, by adding collateral or repaying debt before the limit is reached. That is why a bot must check the loan again at the moment it acts.

## Related Guides and Services

- [Liquidation bot infrastructure](/services/defi-liquidation-bot-architecture): nodes, transaction routing, response times and keys.
- [DeFi development](/services/defi-development-company): lending markets, risk settings and full protocol builds.
- [Smart contract development](/services/smart-contract-development): executor contracts and test suites.
- [Perpetual DEX liquidation engines](/blogs/perpetual-dex-liquidation-engine): how liquidation works for leveraged trading instead of loans.
- [Testing blockchain indexers](/blogs/blockchain-indexer-testing): checking the data your bot depends on.

## Plan Your Liquidation System With Us

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. For a liquidation system, we would start with three things: the exact rules of your target protocol, a replay of a past crash, and an estimate of profit after every cost. If that estimate says a bot is not worth building, you will know before paying for one. You own the code and the keys.

Tell us which protocol and which collateral you have in mind, and whether the goal is protection or profit.

**[Book a Free Strategy Call](/contact)**

## Sources

- Aave V3: [liquidation help page](https://aave.com/help/borrowing/liquidations) and [LiquidationLogic source code](https://github.com/aave-dao/aave-v3-origin/blob/main/src/contracts/protocol/libraries/logic/LiquidationLogic.sol).
- Aave V4: [liquidations](https://aave.com/docs/aave-v4/positions/liquidations), [full documentation text](https://aave.com/docs/aave-v4/llms-full.txt) and the [liquidation engine overview](https://governance.aave.com/t/overview-of-aave-v4-s-liquidation-engine/23531).
- Aave data: [how liquidations perform under volatile conditions](https://aave.com/blog/historical-liquidations).
- Operator account: [Aave V3–V4 liquidation bot, governance forum](https://governance.aave.com/t/aave-v3-v4-liquidation-bot/25565), August 2026.
- Traced liquidation: [Ethereum transaction, block 25832630](https://etherscan.io/tx/0x93142387bc9e33b3e5f52c0de783349d0df5d4de51d77cae4892b32fde657dcb).
- Morpho: [liquidation](https://docs.morpho.org/learn/concepts/liquidation/) and [open-source bot](https://github.com/morpho-org/morpho-blue-liquidation-bot).
- Compound III: [liquidation](https://docs.compound.xyz/liquidation/). Sky: [auction contract source](https://github.com/makerdao/dss/blob/master/src/clip.sol).
- Research on oracle manipulation and liquidations: [Liquidation Dynamics in DeFi](https://arxiv.org/abs/2602.12104).
