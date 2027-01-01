<!--
PAGE METADATA (for implementation — not visible copy)
Page type: service page (/services/defi-vesting-attack-vectors). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md.
Primary keyword: token vesting contract. Secondary: token vesting smart contract, vesting contract Solidity, OpenZeppelin vesting wallet (all three from Google autocomplete), token vesting contract security, vesting contract audit, token vesting attack vectors, vesting contract vulnerabilities, token vesting smart contract, OpenZeppelin VestingWallet.
Not targeted (owned elsewhere): employee stock option tokenization (/services/employee-stock-option-tokenization-esop); how to launch a token (/howto/how-to-launch-a-token); staking reward distribution (/services/defi-staking-distribution-architecture); token burn (/services/token-burn-mechanisms); admin keys and multisig (/blogs/smart-contract-admin-keys-multisig-governance).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code, free strategy call). We review other teams' code only; an independent audit is recommended for contracts we write and is priced by the audit firm. No price published (none exists on the site for this service).
Numbers in the rounding and top-up sections come from code/vesting-math.cjs. The Solidity sample is code/VestingSketch.sol, compiled with solc 0.8.28 and tested with code/vesting-sketch.test.cjs (10 checks). Checked 31 December 2026.
-->

# Token Vesting Contract Security: Attack Vectors and Reviews

**A token vesting contract holds tokens for a team, investors or a community and releases them on a schedule. It often holds a large share of supply for years, which makes it a target. This page lists the attack vectors that have drained real vesting and lock contracts, shows the checks that stop them, and explains how we review a vesting contract or build one for you.**

**[Book a Free Strategy Call](/contact)** · [See the review scope](#review-scope)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the code, the keys and the reports

> - **Who this is for:** token issuers before a launch, teams that wrote their own vesting contract, and launchpads or lockers that hold tokens for many projects.
> - **The short version:** most losses came from access control, share accounting and input checks. Clever timing tricks caused very few.
> - **What to expect from us:** a written list of findings with tests that reproduce each one, or a build on audited base contracts with the same tests.

---

## What a Token Vesting Contract Does

A token vesting contract, also called a token vesting smart contract, takes tokens from an issuer and pays them to a beneficiary over time. Three settings define most schedules:

- **Start:** the time from which vesting is counted.
- **Cliff:** a period after the start in which nothing can be claimed.
- **Duration:** the time after which the full amount is vested.

A common team grant is four years with a one-year cliff. On day 364 the beneficiary can claim nothing. On day 365 a quarter is vested. On day 730 half is vested.

Many contracts add a **revoke** right, so the issuer can stop a grant when a team member leaves. Some let anyone create a schedule, so the contract becomes a shared service for many tokens. Each extra feature adds a place where the rules can break.

The amounts are large. A team and investor allocation is often a big part of total supply, and it sits in one contract for years. A flaw does not need to be found on launch day. It only needs to be found before the last token is claimed.

## Token Vesting Contract Failures: What the Record Shows

We went through [DefiLlama's hacks dataset](https://defillama.com/hacks) on 31 December 2026 and read the published reports for incidents that involved vesting, lock or claim contracts. The table lists the ones with a clear cause.

| Date | Project | Reported loss | What failed |
|---|---|---|---|
| Sep 2021 | DAO Maker vesting contracts | About $4M | An `init()` function that did not check the caller let the attacker reinitialise four token vesting contracts and withdraw through `emergencyExit()` ([case study](https://www.quadrigainitiative.com/casestudy/daomakerinsufficientauthentication.php)) |
| Mar 2023 | Poolz Finance | $390,000 to $665,000, by source | The batch function added up the requested amounts, the sum overflowed, and one token was deposited while huge amounts were recorded ([Numen](https://www.numencyber.com/poolz-finance-attacked-for-665k/)) |
| Apr 2024 | Hedgey Finance claim campaigns | $44.7M | Missing input validation left a token approval in place after a campaign was cancelled ([Halborn](https://www.halborn.com/blog/post/explained-the-hedgey-finance-hack-april-2024)) |
| Jul 2024 | Evmos vesting module | No loss reported | A missing authorisation check on `fundVestingAccount` ([CVE-2024-39696](https://advisories.gitlab.com/golang/github.com/evmos/evmos/v18/CVE-2024-39696/)) |
| Oct 2024 | Tapioca DAO | About $4.4M | A compromised key was used to take over the token vesting contract and take 30 million TAP, after a social engineering attack ([Halborn](https://www.halborn.com/blog/post/explained-the-tapioca-dao-hack-october-2024)) |
| May 2026 | DxSale legacy locker | About $7.3M | Owner rights on an old locker were used to backdate unlock times and withdraw from more than 1,400 positions. How the owner rights changed hands is not confirmed ([early analysis](https://security4web3.com/blogposts/post20-dxsale-legacy-locker-drain-bnb-chain)) |
| Aug 2026 | Cosmos EVM chains | About $5.7M across six networks | Vesting accounts could delegate more than their spendable balance, which caused a balance underflow ([Cosmos post-mortem](https://github.com/cosmos/security/blob/main/communications/cosmos_evm_GHSA-7g4w-cg88-2cq2_post_mortem.md)) |
| Oct 2026 | UNCX Smart Token Vesting V2 | $0.8M to $1.5M | A share accounting error in a shared pool let one position withdraw other users' tokens |

Three points stand out.

**Access control and keys caused the largest share.** An open initialiser, a missing authorisation check, a compromised key and misused owner rights account for four of the eight rows.

**The Hedgey loss was not in the vesting plans.** It was in a claim campaign contract in the same repository. The project's own [README](https://github.com/hedgey-finance/Locked_VestingTokenPlans) says that contract was not audited. Code that sits next to an audited contract is not audited.

**No incident in the list came from a miner or validator moving a timestamp.** Older guides give that risk a lot of space. The record does not support it.

### What audits of vesting contracts find

Published audit reports show the quieter faults. Dedaub's [review of the Bondex vesting contract](https://dedaub.com/audits/bondex/bondex-token-and-token-vesting-mar-7-2024) had no critical or high findings. Its notes covered a missing zero-address check in the initialiser and a start time that could be set in the past. Halborn's [review of a Solana vesting program](https://www.halborn.com/audits/smithii/vesting-1ae001) found that claimants could be blocked by the distribution logic, that periodic rounding left funds behind, and that zero amounts and past end dates were accepted.

Input checks and rounding come up most often in audits. Access control and accounting cause the large losses. A review has to cover both.

### The UNCX case in detail

On 14 October 2026 an attacker drained tokens from the UNCX vesting contract on Ethereum, BNB Chain, Base and Robinhood Chain. The security firm Blockaid put the loss at about $1.49M. UNCX's own disclosure, as reported, gave about $807,600. No private key was involved.

The contract kept many users' tokens in a shared pool and tracked each position in shares. According to the analysis by Exvul [reported by Bitcoin.com News](https://news.bitcoin.com/security/an-86000-exploit-rocks-a-crypto-pool-built-to-lock-tokens/), `release()` reduced the global share total but did not reduce the shares recorded for the position. A later cancel deducted the same shares again. The attacker created positions, released a large one, donated tokens to the pool and cancelled a topped-up position. A tiny position that remained could then withdraw tokens that belonged to other users.

Immunefi's head of security [told crypto.news](https://crypto.news/uncx-exploit-exposes-share-accounting-flaw-behind-loss/) that the contract failed to make sure no function could break its invariant. That is the lesson for any shared vesting pool. The sum of all position shares must equal the total after every call, and a test should check it after every call.

UNCX had not published a full technical report when we checked on 31 December 2026, so treat the mechanism above as the researchers' account.

## Twelve Attack Vectors for a Token Vesting Contract

The list below is the one we work from. Each item names the fault, how it is used and the check that stops it.

### 1. An initialiser or setup function anyone can call

Upgradeable and cloned contracts use an `init()` function in place of a constructor. If it can be called twice, or by anyone, the caller becomes the owner. **Check:** the initialiser runs once, the implementation contract is locked, and a test calls it from a stranger's address.

### 2. One owner key with full power

If one key can withdraw, revoke or upgrade, the contract is only as safe as one laptop. **Check:** owner rights sit in a multisig with a timelock on upgrades. Our guide to [admin keys, multisig and governance](/blogs/smart-contract-admin-keys-multisig-governance) covers the setup.

### 3. An owner function that reaches locked tokens

An "emergency withdraw" or "rescue tokens" function that can move the vesting token defeats the lock. **Check:** the contract tracks what it owes, and any sweep can take only the balance above that figure.

### 4. Revoke that takes vested tokens

Revoke should stop future vesting. It should never take back what has already vested, even if the beneficiary has not claimed it yet. **Check:** a test revokes mid-schedule and confirms the beneficiary can still claim the vested part.

### 5. Share accounting in a shared pool

When many grants share one balance, every function must update both the position and the pool total. The UNCX case shows what one missed update costs. **Check:** an invariant test that compares the sum of positions with the total after every call, with random sequences of create, top-up, release, cancel and direct transfers.

### 6. Missing input checks on create and cancel

Zero addresses, a zero duration, a cliff longer than the duration, array lengths that do not match, and amounts that overflow a smaller integer type all belong here. **Check:** each input has a rule and a test that breaks it. Cancel paths must clear every approval and every balance they created.

### 7. Rounding that locks tokens

Integer division drops the remainder. The order of the sums decides how much is lost. See the worked numbers below. **Check:** multiply before dividing, pay the full remainder at the end, and test that the contract balance reaches zero.

### 8. Tokens that do not behave like a plain ERC-20

A fee-on-transfer token delivers less than the amount sent. A rebasing token changes the balance on its own. OpenZeppelin's [VestingWallet documentation](https://docs.openzeppelin.com/contracts/5.x/api/finance) warns that with a rebasing token you must account for the balance change in the schedule. Sablier's [security notes](https://github.com/sablier-labs/lockup/blob/main/SECURITY.md) state that fee-on-transfer, rebasing and callback tokens are not supported. **Check:** measure the balance before and after funding, and state in writing which token types are supported.

### 9. Top-ups after the start date

In OpenZeppelin's `VestingWallet`, tokens sent after the start follow the schedule as if they had been there from the beginning. Part of a late top-up can be claimed at once. **Check:** decide whether top-ups are allowed, and test what they do.

### 10. Reentrancy on release

A release that sends native currency, or a token with transfer callbacks, hands control to the receiver. If the contract has not yet recorded the payment, the receiver can claim again. **Check:** update state before the transfer and add a reentrancy guard.

### 11. Griefing by outsiders

If anyone can trigger a release for another address, a contract beneficiary may receive tokens at a time its own logic does not expect. If anyone can create schedules for another address, a loop over that address's schedules can be made too long to run. **Check:** restrict who can release, and avoid loops whose length an outsider controls.

### 12. Transfer of the grant itself

In `VestingWallet` the beneficiary is the owner, and ownership can be transferred. OpenZeppelin's documentation says this makes it possible to sell unvested tokens. **Check:** decide whether grants may change hands. If they may not, block the transfer and test it.

Two more risks sit outside the contract. Claim pages that use signatures need a nonce and a used-signature record, or one signature can be replayed. On chains with vesting built into the protocol, the risk is in the chain's own modules, as the Cosmos EVM and Evmos cases show.

## Timestamps and Block Numbers: What Changed

Many older guides open with timestamp manipulation and tell you to count blocks. Both points need correcting.

On Ethereum, a proposer has not been able to pick the timestamp since the Merge. The [consensus specification](https://github.com/ethereum/consensus-specs/blob/master/specs/bellatrix/beacon-chain.md) requires each block's timestamp to equal the start time of its slot, and slots are twelve seconds apart. The Solidity documentation still [warns against using `block.timestamp` for randomness](https://docs.soliditylang.org/en/latest/units-and-global-variables.html), and that warning stands. A vesting schedule that runs for months does not depend on a few seconds either way.

Block numbers are a worse clock. Slots can be missed, block times differ between chains, and a chain can change its block time in an upgrade. A schedule written as "2,102,400 blocks" becomes a different length of time when that happens.

Use `block.timestamp` for schedules, and write durations in seconds or days. Avoid a `years` unit. Solidity removed it in version 0.5.0 because not every year has 365 days.

The same goes for schedule IDs. Adding `block.timestamp` to a hash does not make an ID unpredictable. Use a counter for uniqueness and do not rely on IDs being secret.

## Rounding: How a Schedule Locks Tokens for Good

Take a grant of 1,000,000 tokens over four years, which is 126,144,000 seconds. A contract can work out the vested amount in two ways.

- **Divide first:** rate = total ÷ duration, then vested = rate × elapsed.
- **Multiply first:** vested = total × elapsed ÷ duration.

The table shows what is left in the contract after the full four years.

| Token decimals | Divide first: tokens left locked | Multiply first: tokens left locked |
|---|---|---|
| 18 | Less than a billionth of a token | 0 |
| 6 | 56.512 | 0 |
| 2 | 1,000,000 (nothing ever vests) | 0 |

With 18 decimals the loss is dust. With six decimals, as stablecoins often use, 56.5 tokens stay locked. With two decimals the rate rounds down to zero and the whole grant is stuck.

Fixed periods have the same problem. A grant of 1,000,000 whole units paid in 48 monthly parts gives 20,833 a month. After 48 months 999,984 have been paid and 16 remain. The last period must pay the remainder, not the monthly amount.

The script behind these figures is in the page's source package, so the numbers can be rerun.

## A Minimal Vesting Contract in Solidity

The functions below show four of the checks in one place: funding measured by balance, multiply-first maths, state updated before transfer, and a revoke that leaves vested tokens alone. The full contract compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.6.1 and passes ten behaviour tests on a local chain. It is a teaching sample and has not been audited. Do not deploy it as it is.

```solidity
function vested(address who, uint256 time) public view returns (uint256) {
    Grant memory g = grants[who];
    if (g.revokedAt != 0) return g.total; // after a revoke, total is the vested part
    if (time < uint256(g.start) + g.cliff) return 0;
    if (time >= uint256(g.start) + g.duration) return g.total;
    return (uint256(g.total) * (time - g.start)) / g.duration; // multiply first
}

function release() external {
    Grant storage g = grants[msg.sender];
    uint256 amount = vested(msg.sender, block.timestamp) - g.released;
    require(amount > 0, "nothing due");
    g.released += uint128(amount); // state first
    totalOwed -= amount;
    token.safeTransfer(msg.sender, amount); // transfer last
}

/// Stops future vesting. Vested tokens stay claimable by the beneficiary.
function revoke(address who) external onlyOwner {
    Grant storage g = grants[who];
    require(g.total > 0 && g.revokedAt == 0, "not live");
    uint256 keep = vested(who, block.timestamp);
    uint256 refund = g.total - keep;
    g.revokedAt = uint64(block.timestamp);
    g.total = uint128(keep);
    totalOwed -= refund;
    token.safeTransfer(owner(), refund);
}

/// Only tokens above what grants are owed can be swept.
function sweepExcess() external onlyOwner {
    token.safeTransfer(owner(), token.balanceOf(address(this)) - totalOwed);
}
```

The tests cover a claim before the cliff, a stranger calling revoke and sweep, a claim at the half-way point, a revoke that refunds only the unvested half, a full claim that leaves no dust, and a fee-on-transfer token that is rejected on funding.

Our first draft of this sample had a fault. After a revoke it recalculated the vested amount from the reduced total and paid the beneficiary too little. Reading the code found it, and the test for "keeps exactly the vested part after revoke" now guards against it. Short contracts still need tests.

## OpenZeppelin VestingWallet, a Vesting Protocol or a Custom Build?

Most teams do not need new vesting code. The options below cover most launches.

| Option | Good fit | Watch for |
|---|---|---|
| **OpenZeppelin `VestingWallet`** | One wallet per beneficiary, linear release, optional cliff (`VestingWalletCliff`, from version 5.1) | No revoke. Ownership can be transferred. Top-ups after the start are partly claimable at once |
| **A vesting protocol such as Hedgey or Sablier** | Many grants, a claim page for holders, and revocable plans with a named admin | Token types that are not supported (Sablier excludes fee-on-transfer and rebasing tokens), and which contracts the audits cover |
| **A custom contract** | Milestone releases, rules tied to your governance, or a link to staking and voting | Every item in the list above applies, and an independent audit is needed |

OpenZeppelin describes `VestingWallet` as an ownable contract that releases assets to the owner on a schedule. Setting the duration to zero turns it into a simple timelock. It is small on purpose. If you need revoke, add it with care or choose a tool that has it.

In Hedgey's design, vesting plans have a vesting admin who can revoke a plan, and lockup plans cannot be revoked. That split is a good model for a custom build too. Team grants are revocable, and investor locks are not.

When you use a shared protocol, your tokens sit next to everyone else's. Ask which version you are using, when it was audited, and whether the audit covers the exact contract that will hold your tokens. The October 2026 case involved a shared vesting pool.

## What We Review and Build {#review-scope}

We work on vesting contracts in two ways.

**Review of your vesting contract.** We read the code, write tests that attack it, and report what we find. The scope covers:

- Access control, initialisers, upgrade rights and who holds each key
- Schedule maths, cliffs, rounding and the final payment
- Revoke, cancel, top-up and transfer of grants
- Share accounting and invariants where grants share a balance
- Behaviour with the exact token you will lock, including fees and rebasing
- Claim pages, signatures and the deployment scripts
- The settings on the live contract after deployment

**Build on audited base contracts.** We set up `VestingWallet` or a vesting protocol for your allocation table, or write a custom contract where the standard ones do not fit. The work includes the schedule tests, a claim page if you need one, and a multisig and timelock setup for the admin rights.

Vesting rarely stands alone. It links to your [token launch plan](/howto/how-to-launch-a-token), to [staking and distribution contracts](/services/defi-staking-distribution-architecture) and, for equity-style grants, to [employee stock option tokenization](/services/employee-stock-option-tokenization-esop). We check those links as part of the work.

## Who Audits What

A review by us and an independent audit are different things, and we keep them apart.

- **Code your team wrote:** we can review it. Our report lists findings, tests and fixes.
- **Code we wrote for you:** we do not audit our own work. We recommend an independent audit before any contract holds real value. You choose the firm, and the firm sets the price and the schedule.
- **Protocols you only use:** we check that the audit reports cover the version and the contract you will use, and that your settings are safe.

Our [smart contract audit process](/process/smart-contract-audit-process) page explains how to prepare code for an outside audit.

## Token Vesting Contract Checklist Before Launch

1. The initialiser can run only once, and a test proves it.
2. Admin rights sit in a multisig. Upgrades pass through a timelock.
3. No admin function can move tokens that grants are owed.
4. Revoke stops future vesting and leaves vested tokens claimable.
5. Vested amounts are worked out by multiplying before dividing.
6. The final claim pays the remainder, and the balance reaches zero in a test.
7. Funding is measured by the balance change. Unsupported token types are rejected or listed.
8. The rule for top-ups after the start is written down and tested.
9. Release updates state before it transfers, and has a reentrancy guard.
10. Only the beneficiary, or an approved address, can trigger a release.
11. No loop has a length that an outsider controls.
12. Where grants share a balance, an invariant test runs random call sequences.
13. Signed claims use a nonce and cannot be replayed on another chain.
14. The deployed settings match the allocation table, checked by a second person.
15. Code we did not review is not described as reviewed.

Our [smart contract security checklist](/tools/smart-contract-security-checklist) covers the wider contract set, and the [guide to testing before deployment](/blogs/smart-contract-testing-before-deployment) explains fuzz and invariant tests.

## How a Project Runs

| Stage | What happens | What you get |
|---|---|---|
| **1. Scope** | You share the code or the allocation table and the token details | A fixed scope, price and schedule |
| **2. Read** | We read the contracts and map every role and every function that moves tokens | A role and token-flow map |
| **3. Test** | We write unit, fuzz and invariant tests, and try each attack vector | Tests in your repository |
| **4. Report** | We list findings by severity with a fix for each | A written report |
| **5. Fix and recheck** | Your team or ours applies the fixes, and we rerun the tests | A recheck note |
| **6. Launch support** | We check the deployed settings against the allocation table | A signed-off settings list |

For a build, stages 2 to 5 become design, build, test and outside audit. Budget ranges for contract work are in our [smart contract development cost](/cost/smart-contract-development-cost) guide.

## When We Are Not the Right Fit

- **You want us to audit code we wrote.** That needs an independent firm.
- **You want a guarantee that a contract cannot be exploited.** No review can give one.
- **You need legal or tax advice on grants.** We build and review the contracts. A lawyer decides the terms.
- **You need one standard grant.** A `VestingWallet` deployed with care may be enough, and you may not need us.

## Frequently Asked Questions About Token Vesting Contracts

### What is a token vesting contract?

It is a smart contract that holds tokens and releases them to a beneficiary on a schedule. Most schedules have a start, a cliff during which nothing can be claimed, and a duration after which everything is vested.

### What are the most common token vesting contract vulnerabilities?

In the incidents we reviewed, the main causes were missing access control on setup functions, a single compromised owner key, share accounting errors in shared pools and missing input checks. Rounding and unusual tokens cause locked funds more often than theft.

### Is OpenZeppelin VestingWallet safe to use?

It is a small, widely reviewed contract, and it suits one wallet per beneficiary. It has no revoke, ownership can be transferred, and tokens sent after the start are partly claimable at once. Check that those rules match your plan.

### Should a vesting contract use block.timestamp or block numbers?

Use `block.timestamp`. On Ethereum the timestamp has been fixed to the slot time since the Merge. Block times differ between chains and can change, so a schedule counted in blocks can drift.

### Can the team take back tokens that have already vested?

In a sound design, no. Revoke should stop future vesting only. Ask to see the revoke function and a test that shows vested tokens stay claimable after a revoke.

### Does a vesting contract need its own audit?

If it is custom code that will hold real value, yes. If you use an audited contract without changes, check that the audit covers the exact version, and review your own settings and scripts.

### Do you audit vesting contracts you build?

No. We test what we build, and we recommend an independent audit before launch. The audit firm sets its own price and schedule.

## Related Services and Guides

- [Smart contract development](/services/smart-contract-development): contracts, tests and deployment.
- [How to launch a token](/howto/how-to-launch-a-token): tokenomics, allocations and launch steps.
- [Employee stock option tokenization](/services/employee-stock-option-tokenization-esop): equity-style grants on-chain.
- [DeFi staking and distribution architecture](/services/defi-staking-distribution-architecture): reward schedules and lockups.
- [Token burn mechanisms](/services/token-burn-mechanisms): supply rules that work with unlocks.
- [Solidity access control](/blogs/solidity-access-control): roles, owners and common mistakes.
- [Smart contract upgrade patterns](/services/smart-contract-upgrade-patterns): proxies and initialisers.
- [Token launch and DAO governance case study](/case-studies/case-study-token-launch-dao-governance): an illustrative launch with team and investor vesting.

## Plan Your Vesting Contract Review

Send us the contract or the allocation table. On a free call we will tell you which of the twelve attack vectors apply and what a review or a build would cover.

**[Book a Free Strategy Call](/contact)**
