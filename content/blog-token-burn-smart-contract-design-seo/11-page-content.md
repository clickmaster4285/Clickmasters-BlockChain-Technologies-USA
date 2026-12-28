<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/token-burn-smart-contract-design). Research in 00-research-report.md; facts and sources in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: Token Burn Smart Contract Design | ClickMasters
Meta description: Token burn smart contract design: burn vs dead address vs totalSupply, fee burns, buyback-and-burn, access control, governance limits, events and tests.
Primary keyword: token burn smart contract. Secondary: burn ERC-20 token, ERC20Burnable burnFrom, burn address vs totalSupply, circulating supply vs total supply (burn accounting), buyback and burn mechanism contract limits, token burn governance, burn events monitoring, testing a burn contract.
Not targeted (owned elsewhere): "token burn mechanisms" and the mechanism overview, Ethereum/BNB/Hyperliquid burn explainers, US legal and tax points (/services/token-burn-mechanisms); "smart contract design patterns" (/services/smart-contract-design-patterns); "DeFi protocol revenue models" (/services/defi-protocol-revenue-models); "ERC-20 token template" (/templates/erc20-token-template); "how to launch a token" (/howto/how-to-launch-a-token).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit before launch, free strategy call). No price predictions; no claim that burns raise prices. Not financial, investment, legal or tax advice.
-->

# Token Burn Smart Contract Design: Supply Accounting, Access Control and Governance

"We burn tokens" can describe three different things on-chain, and only one of them changes the number a token contract reports as its supply. A token burn smart contract has to say which one it does, who may trigger it, how much it can destroy, who can change those limits, and how anyone outside the team can check the result.

This guide is for DeFi founders, token issuers and Web3 engineering teams who are adding a burn to a new token or reviewing one that already exists. It covers the difference between burning, sending to a dead address and taking tokens out of circulation; the four common burn architectures; ERC-20 burn functions and access control; supply accounting; governance; events and monitoring; security failures; and testing. The contracts shown were compiled with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0 and pass 25 tests on a local Hardhat network. They are examples to learn from, not audited code.

If you want the overview of burn mechanisms, how Ethereum, BNB and Uniswap burns work, and the US legal and tax questions, read our [token burn mechanisms](/services/token-burn-mechanisms) page first. This guide is the engineering layer underneath it. Nothing here is financial, investment, legal or tax advice, and nothing here suggests that a burn will change a token's price.

## Burned, Sent to a Dead Address, or Out of Circulation

These three operations are often reported with the same word. They are not the same on-chain.

| Operation | What the contract does | `totalSupply()` | Where the tokens are | Can it be undone? |
|---|---|---|---|---|
| **Burn** (`_burn`, `burn`, `burnFrom`) | Subtracts the amount from the holder's balance and from the total supply; emits `Transfer(holder, address(0), amount)` | Falls | Nowhere. No balance is credited | Not by the burn. New tokens can still be minted if a mint role or supply cap allows it |
| **Dead-address transfer** (to `0x…dEaD` or a similar address) | An ordinary transfer to an address nobody is believed to control | Unchanged | In the dead address's balance, visible to anyone | Only by whoever holds that key, which for well-known dead addresses is assumed impossible |
| **Out of circulation** (treasury, vesting, lock-up, "no-key" address) | Nothing in the token contract; the tokens are excluded by a reporting definition | Unchanged | In a treasury, vesting or lock contract | Yes, if the holder can move them |

OpenZeppelin's ERC-20 makes the first two cases explicit. `_burn` "destroys a value amount of tokens from account, lowering the total supply". An ordinary `transfer` to `address(0)` reverts with `ERC20InvalidReceiver`. So with an OpenZeppelin token you cannot burn by sending to the zero address; you either call a burn function or send to a different address and accept that the supply figure does not move.

Our tests show this on a fixed 1,000,000-token supply. A holder sends 100 tokens to the dead address `0x…dEaD`: `totalSupply()` is still 1,000,000 and the dead address holds 100. The holder then calls `burn(100)`: `totalSupply()` falls to 999,900 and the event log shows a `Transfer` to `address(0)`.

### Why this matters for reported supply

Data aggregators do not all read the same number:

- **Etherscan** shows the total supply from the token contract. It labels `0x…dEaD` "Null: 0x00…dEaD" with a "Burn" tag and offers a "Submit Burn Details" form, but the contract's `totalSupply()` does not change when tokens are sent there.
- **CoinGecko** defines total supply as coins minted "minus any coins that have been permanently removed" and counts tokens "sent to a burner address" as burned. Projects can give CoinGecko a burn wallet address through its supply update form.
- **CoinMarketCap** defines total supply as coins in existence "minus any coins that have been verifiably burned".

So a dead-address burn can show one total supply on an aggregator and a higher one from `totalSupply()`. Circulating supply is further from the chain still: no standard contract function returns it. It is an off-chain definition, usually total supply minus balances held by the treasury, team, vesting contracts and burn addresses. In our test, after the two steps above, `totalSupply()` is 999,900; subtract 100 at the dead address and 999,000 in the treasury and circulating supply is 800, which is exactly what the holder still has.

The engineering rule is simple: **use a real burn wherever the token supports one**, so `totalSupply()` tells the truth, and **publish your supply definitions**, including every address you exclude from circulating supply and why.

### When a dead-address burn is the only option

Some tokens have no burn function and cannot be upgraded. Uniswap is a well-documented example. The UNI token contract has a capped `mint` but no burn function, so the fee mechanism approved through the UNIfication proposal "burns" UNI by sending it to `0xdead`: the `Firepit` contract in Uniswap's protocol-fees repository is described in its source as "an ExchangeReleaser with recipient set to the burn address address(0xdead)". The 100 million UNI treasury burn in December 2025 was also a transfer to the dead address. In that situation the burn is real in practice but invisible to `totalSupply()`, so reporting has to carry the difference.

## Burn Architectures: Who Triggers the Burn and What Pays for It

Every burn design answers four questions: where the tokens come from, what triggers the burn, which limits the contract enforces, and who can change those limits.

| Architecture | Source of tokens | Trigger | Limit the contract should enforce |
|---|---|---|---|
| **Manual burn** | A holder's or the treasury's own tokens | The holder, or a treasury multisig | Only the caller's balance, or an allowance |
| **Fee burn** | Fees the protocol collects in its own token | Anyone (permissionless), on each fee or in batches | A cap per period; a ceiling governance cannot raise |
| **Buyback-and-burn** | Revenue in another asset, used to buy the token | A keeper role on a schedule | Size per run, cooldown, a minimum output from a price source one transaction cannot move |
| **Revenue-funded burn** | Treasury funds or a fee switch, by budget | A governance vote, executed through a timelock | A published budget, a timelock delay, the limits above |

### Manual vs automated burns

A **manual burn** is a transaction someone decides to send. It is simple and auditable, and it depends on people: the multisig has to sign, and the amount is whatever they choose. Publish when and why manual burns happen, and keep the treasury's burn authority limited to its own balance.

An **automated burn** runs from code: a fee is burned when it is collected, or a keeper calls a function on a schedule. Automation removes discretion from each burn but moves the risk into the code and its parameters. Most failures in burn contracts come from automated burns that were too easy to trigger, priced themselves from a spot pool, or burned from the wrong balance (see the security section below).

### Fee burns

The protocol collects a fee in its own token and burns some or all of it. Burn in the contract that holds the fee, never from a liquidity pool's reserves or from users' balances during a transfer. Batching fees into a separate burner contract keeps the fee path cheap and lets you cap burns per period. Our tested `FeeBurner` contract below does this.

### Buyback-and-burn

Revenue earned in another asset, often a stablecoin, buys the token on a market, and the bought tokens are burned. This is the architecture with the most moving parts: a swap, a price check, a keeper and a treasury. Uniswap's own route avoids the swap entirely: fees accumulate in an immutable `TokenJar` and can only be withdrawn by someone who sends a governance-set `threshold` of UNI to the Firepit, so the market, not a keeper, decides when the exchange happens. Where a protocol does run swaps, Sky's Smart Burn Engine source shows the controls to look for: a `hop` (minimum time between runs) and a minimum output derived from an oracle price, with a code comment warning that low minimums "increase the susceptibility to oracle manipulation attacks".

Sky also shows why the name of a mechanism is not an accounting fact. Despite being called a burn engine, its deployed flapper contract (`MCD_FLAP` in Sky's chainlog) sends the SKY it buys to an immutable `receiver`, and that receiver is the protocol's Pause Proxy, the governance treasury (`MCD_PAUSE_PROXY`). The swap itself burns nothing, so these purchases do not lower SKY's `totalSupply()`, even though the SKY token contract has a burn function. If your buyback holds tokens rather than burning them, say so in your supply reporting.

### Revenue-funded burns

Here governance decides how much revenue goes to burns, for example by turning on a fee switch or approving a budget. The contract work is in the governance path: the vote, the timelock, the parameters it may change and the ceilings it may not exceed. Our [DeFi protocol revenue models](/services/defi-protocol-revenue-models) page covers where protocol revenue comes from in the first place; this guide assumes you already have it.

## ERC-20 Burn Functions and Access Control

OpenZeppelin's `ERC20Burnable` extension adds two public functions:

- `burn(value)` burns the caller's own tokens.
- `burnFrom(account, value)` burns another account's tokens, but only within the allowance that account gave the caller, and spends that allowance. An allowance of `type(uint256).max` is treated as infinite and not reduced.

Both end in `_burn`, which reverts with `ERC20InvalidSender` if the account is the zero address and with `ERC20InsufficientBalance` if the balance is too low. In version 5 every mint, transfer and burn passes through `_update`, which lowers `_totalSupply` when the recipient is `address(0)` and emits `Transfer`. If you need custom burn logic, override `_update`, not `transfer`.

A fixed-supply token with holder burns needs very little code:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

/// Fixed-supply token: everything is minted once and there is no mint
/// function, so every burn lowers totalSupply() for good. Holders burn their
/// own tokens (burn) or tokens they were approved to spend (burnFrom).
contract BurnToken is ERC20, ERC20Burnable {
    constructor(address treasury, uint256 supply) ERC20("Example", "EXM") {
        _mint(treasury, supply);
    }
}
```

The access-control rules for burns:

1. **No one burns another account's balance without its consent.** The consent is an allowance (`burnFrom`) or the account calling `burn` itself. A function like `burn(address from, uint256 amount)` that anyone can call lets anyone wipe any balance; our tests include this counter-example, and it is the bug class behind the SafeMoon exploit described below.
2. **If a role may burn from other accounts, scope it.** Bridges and redeemable assets sometimes need a `BURNER_ROLE` that burns from a bridge or redemption contract. Chainlink's CCIP `BurnMintERC20` is one public example of separate burner and minter roles. Give that role to a contract, not a person, and limit what it can burn from.
3. **Decide what happens to minting.** A burn only reduces supply for good if nothing can mint the tokens back. If a mint role or an `ERC20Capped` limit remains, a burn frees room under the cap. Say so publicly, or remove the mint path.
4. **Separate the roles.** The account that triggers a burn should not be the account that changes burn parameters, and neither should be able to upgrade the contract without a timelock.

Our [smart contract design patterns](/services/smart-contract-design-patterns) page covers the general access-control patterns (two-step ownership, role-based access, timelocked admin) that these rules build on.

## A Fee Burner With Limits the Contract Enforces

This contract burns fees the protocol has collected in its own token. Anyone may trigger it, so no keeper is needed, but the amount it can burn per epoch is capped. Governance can change the cap only up to a ceiling fixed at deployment.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

contract FeeBurner is AccessControl {
    bytes32 public constant GOVERNOR_ROLE = keccak256("GOVERNOR_ROLE"); // give to a timelock

    ERC20Burnable public immutable token;
    uint256 public immutable epochLength;
    uint256 public immutable maxPerEpochCeiling;

    uint256 public maxPerEpoch;
    uint256 public burnedThisEpoch;
    uint256 public currentEpoch;
    uint256 public totalBurned;

    event FeesBurned(address indexed caller, uint256 indexed epoch, uint256 amount, uint256 totalSupplyAfter);
    event MaxPerEpochChanged(uint256 oldValue, uint256 newValue);

    constructor(ERC20Burnable token_, address timelock, uint256 epochLength_, uint256 ceiling, uint256 initialMax) {
        require(initialMax <= ceiling, "max above ceiling");
        token = token_;
        epochLength = epochLength_;
        maxPerEpochCeiling = ceiling;
        maxPerEpoch = initialMax;
        _grantRole(DEFAULT_ADMIN_ROLE, timelock);
        _grantRole(GOVERNOR_ROLE, timelock);
    }

    function setMaxPerEpoch(uint256 newMax) external onlyRole(GOVERNOR_ROLE) {
        require(newMax <= maxPerEpochCeiling, "max above ceiling");
        emit MaxPerEpochChanged(maxPerEpoch, newMax);
        maxPerEpoch = newMax;
    }

    /// Burns as much of the collected balance as this epoch's limit allows.
    function burnAccrued() external returns (uint256 amount) {
        uint256 epoch = block.timestamp / epochLength;
        if (epoch != currentEpoch) {
            currentEpoch = epoch;
            burnedThisEpoch = 0;
        }
        // the cap may have been lowered mid-epoch, so never subtract past zero
        uint256 room = burnedThisEpoch >= maxPerEpoch ? 0 : maxPerEpoch - burnedThisEpoch;
        uint256 balance = token.balanceOf(address(this));
        amount = balance < room ? balance : room;
        require(amount > 0, "nothing to burn");

        burnedThisEpoch += amount;          // effects before the external call
        totalBurned += amount;
        token.burn(amount);                 // totalSupply() falls by amount
        emit FeesBurned(msg.sender, epoch, amount, token.totalSupply());
    }
}
```

Three details are deliberate. The trigger is permissionless, so the burn does not depend on one bot or one key. The `room` calculation guards against an underflow we found while testing: if governance lowers the cap below what has already been burned in the current epoch, a plain subtraction would revert every call until the epoch ends. And the event carries the supply after the burn, so an indexer can reconcile without a second call.

## Buyback-and-Burn: The Keeper Triggers, the Contract Bounds

A buyback burner holds revenue in another asset. A keeper decides when to run it; the contract decides how much may be spent and the worst price it will accept.

```solidity
function buybackAndBurn(uint256 amountIn) external onlyRole(KEEPER_ROLE) returns (uint256 bought) {
    require(block.timestamp >= lastRun + cooldown, "cooldown");
    require(amountIn > 0 && amountIn <= maxPerRun, "size");
    // fair output from a price one transaction cannot move (a feed or a TWAP)
    uint256 fairOut = amountIn * oracle.tokensPerRevenueUnit() / 1e18;
    uint256 minOut = fairOut * (10_000 - maxSlippageBps) / 10_000;
    lastRun = block.timestamp;

    revenueAsset.forceApprove(address(router), amountIn);
    bought = router.swapExactIn(address(revenueAsset), address(token), amountIn, minOut, address(this));
    require(bought >= minOut, "minOut");   // do not trust the router alone
    token.burn(bought);
    emit BuybackBurned(amountIn, bought, token.totalSupply());
}
```

The full contract is in our test package. The points that matter:

- **Minimum output from a price source the trade cannot move.** A minimum of zero, or one computed from the same pool's spot price, lets a searcher sandwich the swap. A Chainlink feed or a time-weighted average is the usual choice; our [MEV protection](/services/defi-mev-protection) page covers private transaction routes as a second layer.
- **The contract re-checks the output.** In our test the mock router ignores `minOut` and fills 5% below the fair price; the burner's own check rejects the trade.
- **Size and cooldown limits sit in the contract.** A compromised keeper key can then only run small, spaced, price-bounded buybacks.
- **Governance bounds are bounded too.** `setParams` refuses a slippage setting above 5%. Pick ceilings that suit your market; the point is that a single proposal cannot remove every protection.
- **No leftover allowance.** `forceApprove` sets exactly the amount being swapped, and the router spends it all.

## Supply Accounting: totalSupply, Burned and Circulating

Write your supply definitions down before launch and keep them in the repository next to the contracts:

| Figure | Definition | Source of truth |
|---|---|---|
| **Total supply** | `totalSupply()` on the token contract (per chain, for bridged tokens) | The contract |
| **Burned** | Sum of `Transfer(from, address(0), amount)` events, plus any dead-address balances you choose to report separately | Event logs; dead-address balances |
| **Maximum supply** | A hard cap in the contract, or "none" if a mint role remains | The contract, or your stated policy |
| **Circulating supply** | Total supply minus listed addresses: treasury, team vesting, lock contracts, burn addresses | Your published list of excluded addresses |

Three habits keep these figures honest:

1. **One list of excluded addresses**, versioned and public, with a reason for each. Our tests compute circulating supply exactly this way.
2. **A reconciliation check.** The fall in `totalSupply()` over any period should equal the sum of burn events minus mints. Our `FeeBurner` keeps a `totalBurned` counter, and the tests check it against the sum of `FeesBurned` events.
3. **Multi-chain supply.** If the token is bridged with burn-and-mint, the total across chains is the figure that matters. Check that each burn on one chain is matched by a mint on another.

If you also run a [token generation event](/howto/how-to-launch-a-token) or vesting schedule, these definitions should match the ones in your tokenomics documents; our [tokenomics audit template](/templates/tokenomics-audit-template) lists the supply questions to answer.

## Governance: Who Can Change the Burn

Governance decides the parameters; the contract enforces them. The structure we recommend:

- **A timelock holds the governor role.** Parameter changes are queued, visible and delayed, so holders can see a change before it takes effect.
- **Hard ceilings are immutable.** The maximum burn per epoch, the maximum buyback size and the widest slippage allowed are set at deployment. Raising them means deploying a new contract and moving funds through a vote, not changing a variable.
- **Operators act inside bounds.** Sky's SBE-BEAM module shows the pattern in production code: a multisig may adjust the Smart Burn Engine's `kbump` and `hop` without a full executive vote, but only within governance-set bounds (`maxKbump`, `minHop`, `maxRate`) and with a cooldown between changes.
- **Proposals state exact parameters.** A vote to "start buybacks" should name the contract, the budget, the per-run size, the cooldown and the price source.
- **Role changes are events too.** Grants and revocations of keeper, governor and admin roles should be monitored as closely as burns.

Upgradeable burn contracts add one more question: who can replace the logic. Our [smart contract design patterns](/services/smart-contract-design-patterns) page covers timelocked admin and upgrade patterns.

## Events and Monitoring

A burn nobody can see is a claim, not a fact. Monitor at three levels:

1. **Token events.** Every OpenZeppelin burn emits `Transfer(from, address(0), amount)`. Index these, plus transfers to any dead address you treat as burned.
2. **Burner events.** Emit your own event from each burner with the caller, the amount, the epoch or run, and `totalSupply()` after the burn, as `FeesBurned` and `BuybackBurned` do above.
3. **Reconciliation and alerts.** An indexer (a subgraph, Dune query or your own service) checks that burn events add up to the fall in total supply, and alerts on mismatches, on burns above the expected size, on parameter changes and on role changes.

Publish the result on a supply page or an API that aggregators can read. If any burns use a dead address, give that address to aggregators through their supply update processes so their figures match yours.

## Security: How Burn Contracts Fail

Real incidents show the patterns to avoid:

| Incident | What happened | Rule it teaches |
|---|---|---|
| **SafeMoon**, March 2023 | An upgrade left a public burn function able to burn tokens from any address; the attacker burned tokens held by the liquidity pair, called `sync` and drained about $8.9 million (Zellic analysis) | Burn only from the caller or within an allowance; review every upgrade |
| **SOF and LAXO**, February 2026 | Both tokens burned from the pool and called `sync()` before the swap output was calculated, moving the price within one transaction (CertiK analysis) | Never burn from a pool's reserves inside a transfer; exclude pair addresses from burn logic |
| **BFB**, July 2026 | A "price-defense" burn priced itself from the pool's spot reserves and could be triggered by a zero-value transfer about 151 times in one transaction (Verichains analysis) | Rate-limit automatic burns, check the caller, never use spot price as a trigger |

Other failure modes we check for:

- **Transfer-tax burns** that break DEX routers, lending markets and exchange deposits, which assume the amount sent is the amount received.
- **Swaps with no minimum output**, including in published example code. One published tutorial we reviewed sets its auto-burn swap's `amountOutMinimum` to zero.
- **Reentrancy through hooks.** Tokens with transfer hooks (ERC-777-style callbacks) can re-enter a burner; update state before external calls, as `burnAccrued` does.
- **Upgrade drift.** A burn that was safe at launch becomes unsafe after an upgrade; SafeMoon is the example.
- **Mismatched reporting.** A burn page that counts a dead-address balance as burned while the contract reports the full supply, without saying so.

Any burn that touches a liquidity pool should be tested with [flash loan attack simulation](/services/flash-loan-attack-simulation) before launch.

## Testing a Token Burn Smart Contract

Our test file covers 25 cases across four groups. They run in a few seconds on a local Hardhat network:

| Group | Examples of what the tests prove |
|---|---|
| Three kinds of "burn" | A dead-address transfer leaves `totalSupply()` unchanged; transfer to `address(0)` reverts; `burn` lowers supply and emits `Transfer` to `address(0)`; circulating supply computes to 800 |
| Access control | `burnFrom` without allowance reverts; `burnFrom` spends exactly the allowance; a public `burn(from, amount)` counter-example lets anyone wipe a balance |
| Fee burner | Anyone can trigger; only the cap is burned per epoch; only governance changes the cap and never above the ceiling; lowering the cap mid-epoch does not underflow; `totalBurned` equals the sum of events |
| Buyback burner | Only the keeper can run it; size and cooldown limits hold; a fill 5% below the oracle price is rejected even when the router ignores `minOut`; a fill within 1% succeeds; no allowance is left behind |

For production, add:

- **Invariant (fuzz) tests:** the sum of balances equals `totalSupply()`; supply never rises except through the mint path; burned per epoch never exceeds the cap.
- **Fork tests** of buybacks against the real pool and price feed, including a manipulated pool in the same block.
- **Role tests:** revoking a keeper stops it immediately; an admin without the timelock cannot change parameters.
- **Upgrade tests**, if the burner is upgradeable: storage layout and limits survive the upgrade.
- **An independent audit** of the frozen commit before launch. See our [smart contract audit process](/process/smart-contract-audit-process) for what that review covers.

## Economic Trade-Offs to Decide Before You Write Code

A burn is a use of value, and it competes with other uses. Decide these points with your team before the contracts:

- **Burn, distribute or reinvest.** Revenue that buys and burns tokens is not spent on development, security or liquidity, and is not paid to stakers. Some protocols hold bought-back tokens in a treasury instead of burning them, as Sky's Smart Burn Engine does, which keeps the option to use them later.
- **Burn vs issuance.** If the protocol also mints rewards, net supply depends on both. Report net figures, not only burns.
- **Usage dependence.** Fee burns fall when activity falls, so a design that only works at high volume needs a plan for low volume.
- **Treasury tokens.** Burning tokens that were never circulating changes the headline supply but not what holders own.
- **How it is described.** Burns described as making a token more valuable invite scrutiny from regulators and from users. Describe the mechanism, the budget and the limits, and let the figures speak for themselves. Our [token burn mechanisms](/services/token-burn-mechanisms) page summarises the US legal, tax and accounting questions to take to counsel.

Whether any burn affects a token's market price depends on demand, liquidity and many other factors outside the contract. This guide makes no claim either way.

## Design Checklist

- Burn method chosen: real `_burn`, dead address only if the token has no burn function, and the reason written down
- Supply definitions published: total, burned, maximum and circulating, with the list of excluded addresses
- No function burns another account's balance without an allowance or a scoped role held by a contract
- Mint path decided: removed, capped or disclosed
- Trigger chosen: holder, permissionless, keeper or governance, with limits the contract enforces
- Buybacks: size cap, cooldown, oracle-based minimum output, private routing where available
- Governance: timelock holds parameter roles; ceilings fixed at deployment
- Events include the amount and the supply after each burn; an indexer reconciles them
- Tests: unit, invariant, fork, role and upgrade tests; independent audit before launch

## Frequently Asked Questions

### What is a token burn smart contract?

It is the code that permanently removes tokens: a burn function on the token itself, or a separate contract that collects tokens (fees or bought-back tokens) and burns them under set limits. A true burn lowers the total supply the token contract reports.

### Is sending tokens to a dead address the same as burning them?

No. A transfer to `0x…dEaD` leaves `totalSupply()` unchanged; the tokens sit in that address's balance. Some aggregators, such as CoinGecko, count tokens at burn addresses as burned, so reported figures can differ from the contract's. Use a real burn function wherever the token has one.

### How do I burn ERC-20 tokens with OpenZeppelin?

Inherit `ERC20Burnable`. Holders call `burn(amount)` for their own tokens, or `burnFrom(account, amount)` to burn tokens they were approved to spend. In OpenZeppelin 5, sending to `address(0)` with `transfer` reverts, so the burn functions are the only way to lower supply.

### Who should be allowed to trigger a burn?

The holder for their own tokens; anyone for a capped fee burn; a keeper role for buybacks, within size, cooldown and price limits the contract enforces; and governance, through a timelock, for budgets and parameters. No one should be able to burn another account's tokens without its allowance.

### How do I test a token burn contract?

Test that supply falls by exactly the amount burned, that unauthorised callers are rejected, that limits hold at their edges, and that events add up to the change in supply. Add invariant tests, fork tests for buybacks against real pools, and an independent audit before launch.

## Related Guides and Services

- [Token burn mechanisms](/services/token-burn-mechanisms): fee burns, buyback-and-burn, redemption burns and the legal and tax questions.
- [Smart contract design patterns](/services/smart-contract-design-patterns): access control, checks-effects-interactions, timelocks and oracle guards.
- [DeFi protocol revenue models](/services/defi-protocol-revenue-models): where protocol revenue comes from before it can fund a burn.
- [ERC-20 token template](/templates/erc20-token-template): a starting point for the token contract.
- [Smart contract audit process](/process/smart-contract-audit-process): what an independent review checks before launch.

## Where ClickMasters Fits

We have been building blockchain systems since 2022 and have delivered more than 1,000 projects. For burn mechanisms we design and build the token's burn functions, fee burners, buyback contracts with enforced limits, the governance and timelock path, supply reporting and the monitoring around them. You own the code and the keys, and we recommend an independent audit of the final commit before launch.

## Plan Your Token Burn Contract

Tell us which burn architecture you are considering, where the tokens or revenue come from, and who should control the parameters. An engineer will walk through the supply accounting, the access control and the limits your design needs.

**[Book a Free Strategy Call](/contact)**

## Sources

- OpenZeppelin Contracts 5.x: [ERC-20 API documentation](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20); [ERC20.sol v5.4.0 source](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.4.0/contracts/token/ERC20/ERC20.sol).
- Aggregator definitions: [CoinGecko supply methodology](https://support.coingecko.com/hc/en-us/articles/32294647667865); [CoinMarketCap FAQ](https://coinmarketcap.com/faq/); [Etherscan: understanding the token page](https://info.etherscan.com/understanding-token-page); [Etherscan dead address](https://etherscan.io/address/0x000000000000000000000000000000000000dEaD).
- Uniswap: [UNIfication proposal](https://blog.uniswap.org/unification) (November 2025); [protocol fee documentation](https://developers.uniswap.org/contracts/protocol-fee/overview); [protocol-fees source](https://github.com/Uniswap/protocol-fees); [UNI token source](https://github.com/Uniswap/governance/blob/master/contracts/Uni.sol).
- Sky: [dss-flappers source](https://github.com/sky-ecosystem/dss-flappers) (Splitter, FlapperUniV2SwapOnly, SBEBeam); [SBE-BEAM poll](https://vote.makerdao.com/sky-polling/QmcVdr3p) (August 2026); [Sky chainlog](https://chainlog.skyeco.com/api/mainnet/active.json) (MCD_FLAP, MCD_PAUSE_PROXY); [MCD_FLAP on Etherscan](https://etherscan.io/address/0x374D9c3d5134052Bc558F432Afa1df6575f07407#code); [SKY token source](https://github.com/sky-ecosystem/sky/blob/master/src/Sky.sol).
- Chainlink: [CCIP BurnMintERC20](https://docs.chain.link/ccip/api-reference/evm/v1.6.2/burn-mint-erc20).
- Incidents: [Zellic on SafeMoon](https://www.zellic.io/blog/safemoon-exploit-explained); [CertiK on SOF and LAXO](https://www.certik.com/blog/sof-laxo-incident-analysis); [Verichains on BFB](https://blog.verichains.io/p/bfb-token-exploit-analysis).
