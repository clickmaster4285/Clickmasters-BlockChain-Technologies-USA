# DeFi Protocol Upgrades: How to Ship a Smart Contract Upgrade, Migration or Fork Safely

On 29 September 2021, Compound executed Proposal 62, a routine upgrade to its Comptroller contract. It contained a bug that let some users claim far more COMP than they were owed. The problem was public the same day. It still could not be stopped quickly: as Compound's founder put it at the time, there were "no admin controls or community tools to disable the COMP distribution", and any change had to go through a 7-day governance process. A first fix, Proposal 63, was cancelled because it "would have reverted transactions and broken several third-party integrations". The bug was patched by Proposal 64 on 8 October.

Nothing about that upgrade broke the proxy pattern. The storage was fine and the access control was fine. What failed was the release process around it: testing that missed a one-character comparison bug, no scoped emergency control, and a fix path that had to consider integrators as well as the protocol itself. That is what this guide is about.

It does not re-explain proxy patterns. It covers how DeFi protocol upgrades work as an operational process:

- why live protocols change, and when to upgrade in place, migrate to new contracts or fork instead;
- the blast radius of an upgrade across modules, integrators, indexers and oracles;
- storage and initialization checks, with tested code and real validator output;
- governance, timelocks and the governance attacks that bypassed them;
- testing an upgrade against live state before the vote, and again before execution;
- a hypothetical upgrade from proposal to post-upgrade verification;
- monitoring, emergency procedures and what "rollback" can and cannot do.

It is written for DeFi founders, protocol engineers, CTOs and security teams maintaining contracts that already hold user funds. For the patterns themselves (UUPS, transparent, beacon, diamond, ERC-7201 storage), see our [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) page.

## Why DeFi Protocols Change After Launch

Most upgradeable contracts are never upgraded. A 2025 academic study found 830,387 upgradeable contracts on Ethereum and BNB Smart Chain, of which 83,085, about 10%, had ever been upgraded. The same study catalogued 37 upgrade-related security incidents involving more than $400 million. Upgradeability is an option most teams keep and rarely use, which means the release process is often untested when it is finally needed.

When DeFi protocols do change, it is usually for one of five reasons:

| Reason | Example | Usual mechanism |
|---|---|---|
| Fix a bug | A rounding error, a wrong comparison, a missing check | Implementation upgrade, or pause then upgrade |
| Change parameters | Interest-rate curves, collateral factors, fees, caps | Governance call to a setter; no code change |
| Add a feature | A new collateral type, a fee switch, a new order type | Implementation upgrade or a new module |
| Replace a dependency | An oracle adapter, a bridge, a verification library | Point the protocol at a new contract |
| Redesign | A new AMM curve, a new accounting model, a new architecture | New deployment and migration, not an upgrade |

The first useful question is not "which proxy pattern?" but "does this change need new code in the existing contracts at all?" Many changes are parameter updates or module swaps that leave core contracts alone. Aave's governance replaced its VotingMachine contracts after a flaw in a dependency, a component swap rather than a core upgrade.

## Upgrade, Migrate or Fork?

There are three ways to put new logic in front of users, and teams often reach for the first without weighing the others.

| | In-place upgrade | Migration to new contracts | Fork |
|---|---|---|---|
| What happens | The proxy points to new implementation code; address and state stay | New contracts are deployed; users or governance move funds and positions | A new team deploys a copy of an existing protocol's code, usually with changes |
| Who decides | Whoever controls the upgrade right | The team, then each user (opt-in) or governance (bulk move) | The forking team; the original protocol is unaffected |
| User action needed | None | Usually: withdraw and redeposit, convert, or approve a migrator | Users choose the new protocol |
| Integrators | Keep the same address; may break on changed behaviour | Must update addresses and often code | Must integrate from scratch |
| State | Preserved, and must stay compatible | Rebuilt or copied; can be redesigned | Starts empty |
| Trust assumption | Holders trust the upgrade authority | Holders trust the new code, but nobody can change the old contracts | Holders trust the new team |
| Real examples | Compound Proposal 62 and 64 (Comptroller); Compound III configuration updates via `deployAndUpgradeTo` | Uniswap v3 and v4 as new, non-upgradeable deployments; MKR to SKY and DAI to USDS converters | The many forks of Compound, Aave and Uniswap code |

Some practical rules:

- **Upgrade in place** when the fix or feature fits the existing storage and behaviour, integrators depend on the address, and holders already accept the upgrade authority.
- **Migrate** when the accounting model changes, when the old storage layout cannot carry the new design, or when you want contracts nobody can change. Uniswap's v3 whitepaper notes that v2's contracts "are non-upgradeable by design, so Uniswap v3 is implemented as an entirely new set of contracts". Sky took a converter approach: a two-way 1:1 DAI-USDS converter, and an MKR-to-SKY converter that the current README describes as one-way. A migration is not free. Every user and integration has to move, and some never do.
- **Fork** when you are building your own protocol from proven code, not changing an existing one. A fork inherits the original's assumptions, and every change you make sits outside the original audits. Our [DeFi protocol fork analysis](/services/defi-protocol-fork-analysis) service covers what a fork gives you, what changes, and what must be re-audited.

Even an upgradeable protocol needs a migration plan. Trail of Bits made that point in 2018, and it still holds: upgrades fail, keys are lost, and some redesigns do not fit the old storage.

## What an Upgrade Changes, and What It Does Not

A proxy keeps the address, the balance and the storage; the implementation supplies the code, executed through `delegatecall` in the proxy's storage context. An upgrade swaps the code and nothing else. That has three consequences that drive the rest of this guide:

1. **Old state meets new code.** Every value written by the previous version will be read by the new one. If its meaning, units or position changes, the new code misreads it.
2. **The address stays the same, so integrators do not get a signal to re-check.** Contracts, bots and indexers keep calling as before, and discover changed behaviour only when something fails.
3. **The upgrade right is part of the protocol's security.** Holders are trusting whoever controls it. The [upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts) comparison covers that trade-off in depth.

Here is how the main architectures compare, checked against OpenZeppelin Contracts 5.x:

| Architecture | Advantages | Risks and limitations | Suitable for |
|---|---|---|---|
| Immutable contracts | No upgrade authority to trust or attack | Every fix is a new deployment and a migration; integrators must move | Narrow, stable contracts; core AMM math; anything you want to be credibly fixed |
| Transparent proxy | Upgrade logic lives in the proxy; in v5 each proxy deploys its own `ProxyAdmin`, the admin address is immutable, and the admin cannot call implementation functions | One `ProxyAdmin` per proxy to govern; slightly higher call cost; selector clashes must be avoided | Systems with a dedicated admin process that want upgrade logic outside the implementation |
| UUPS | Upgrade logic in the implementation, so proxies are cheaper; v5 exposes only `upgradeToAndCall` | Each new implementation must keep a correctly protected `_authorizeUpgrade`, or the protocol can lose upgradeability or authorize the wrong caller | Carefully governed systems where every release is reviewed |
| Beacon proxy | Many proxies share one implementation; one beacon update upgrades them all; in v5 a proxy's beacon address is fixed at construction | One upgrade, or one compromised beacon owner, affects every instance at once | Many identical instances: vaults, markets, per-user accounts |

No pattern is secure by itself. Each moves risk to a different place: the `ProxyAdmin` owner, the `_authorizeUpgrade` check, or the beacon owner.

## The Blast Radius of a DeFi Upgrade

A DeFi protocol is rarely one contract. A lending market might have a pool, a configurator, an oracle adapter, interest-rate models, token wrappers and a governance executor, each behind its own proxy. Around them sit liquidation bots, vaults that deposit into the pool, aggregators that route through it, front-ends and indexers. An upgrade has to be assessed against all of them.

| Change | What can break | Who notices first |
|---|---|---|
| A function removed or its signature changed | Any contract or script calling the old selector | Integrator contracts; keepers |
| Return values change meaning or units | Vaults and aggregators that do maths on the result | Integrators, often silently |
| A call that used to succeed now reverts, or the reverse | Batch transactions, routers and liquidation bots | Keepers; users |
| An event renamed or its fields changed | Subgraphs, indexers, analytics, accounting systems | Data teams, days later |
| New permission or allowlist checks | Integrators whose contracts are not allowlisted | Integrators' users |
| Upgrade order across several proxies | A half-upgraded system in an inconsistent state | Everyone, if execution fails midway |
| A dependency swapped, such as an oracle | Prices, liquidations and anything priced off them | Liquidators; risk teams |

Compound's cancelled Proposal 63 shows why this matters even during an incident: the fastest fix would have broken third-party integrations that claim COMP, so the team chose a slower fix. Some practices reduce the blast radius:

- **Keep old interfaces.** Add new functions and events instead of changing existing ones, and deprecate on a published schedule.
- **Publish an integration notice** with every proposal: the selectors, events and behaviours that change, and the block or date they change.
- **Test known integrations.** Run the largest integrators' contracts against the upgraded fork, not just your own tests.
- **Bundle multi-contract upgrades** into one atomic transaction or payload, so the system is never half-upgraded.

## Storage, Initialization and Access Control Before Every Release

The code-level rules are well documented: append storage, never insert; lock implementations; protect the upgrade function. The release process has to prove them on every upgrade. Below is a minimal example we compiled and tested for this article with Solidity 0.8.28 and OpenZeppelin Contracts Upgradeable 5.6.1 (the current npm release). It is a simplified deposit ledger, not a production vault.

Version 2 adds a withdrawal fee. The new fields are appended to the end of the ERC-7201 namespaced storage struct, and set once by a reinitializer during the upgrade call:

```solidity
/// @custom:oz-upgrades-from VaultV1
contract VaultV2 is Initializable, UUPSUpgradeable, OwnableUpgradeable {
    /// @custom:storage-location erc7201:example.vault.main
    struct VaultStorage {
        mapping(address => uint256) balances;
        uint256 totalDeposits;
        uint16 withdrawFeeBps; // new in v2: appended, never inserted
        uint256 feesAccrued; // new in v2
    }

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers(); // nobody can initialize the implementation itself
    }

    /// For fresh deployments of v2 (tests, new chains).
    function initialize(address timelock, uint16 feeBps) external initializer {
        __Ownable_init(timelock);
        _setFee(feeBps);
    }

    /// For the live proxy: runs once, inside upgradeToAndCall.
    function initializeV2(uint16 feeBps) external reinitializer(2) onlyOwner {
        _setFee(feeBps);
    }

    function _authorizeUpgrade(address) internal override onlyOwner {}
    // ... deposit, withdraw, views and _setFee omitted here
}
```

The `@custom:oz-upgrades-from` annotation tells OpenZeppelin's validator which deployed version to compare against. Without a reference, it cannot report layout incompatibilities. Here is what the validator reported:

```text
✔  contracts/VaultV2.sol:VaultV2 (upgrades from contracts/VaultV1.sol:VaultV1)
SUCCESS

✘  contracts/VaultV2Broken.sol:VaultV2Broken (upgrades from contracts/VaultV1.sol:VaultV1)
   contracts\VaultV2Broken.sol:15: Inserted `withdrawFeeBps`
     > New variables should be placed after all existing inherited variables
FAILED
```

The broken version inserted the fee field before `totalDeposits`, so the slot holding total deposits would have been read as the fee. The validator caught it. Running the tool also surfaced two less obvious points:

- **A V2 without an `initializer` fails validation.** The tool expects every version to be deployable from scratch, so V2 needs its own `initialize` for new chains and tests, separate from the reinitializer used on the live proxy.
- **Reinitializers are not validated as initializers by default.** If you annotate one with `@custom:oz-upgrades-validate-as-initializer`, the validator then requires it to call parent initializers such as `__Ownable_init`, which on a live proxy would reset the owner. Leave upgrade-time reinitializers unannotated, and test them directly.

A layout check is necessary but not sufficient. It checks storage positions and upgrade-unsafe patterns. It does not tell you whether a value's meaning changed, whether a new code path breaks an invariant, or whether an integrator will misread a result. Those need tests.

Initialization and storage mistakes have caused real losses. Audius lost 18,564,497 AUDIO in July 2022 when its custom proxy's admin address shared storage slot 0 with OpenZeppelin's initialization flags, letting an attacker re-run `initialize`. Our [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) page covers that and three other incidents, along with ERC-7201 in detail.

## Governance and Timelocks in Practice

Who can upgrade, and how fast, is a design decision that should be published before launch. Real protocols show the range:

| Protocol | Process (from docs and on-chain values, 22 December 2026) |
|---|---|
| Compound v2 | 2-day review period, 3-day vote, then the Timelock; the Timelock's on-chain delay is 2 days |
| Compound III (Comet) | Governance changes Configurator settings, then calls `deployAndUpgradeTo` on the `CometProxyAdmin`, which deploys a new implementation from the factory |
| Aave Governance v3 | Payloads registered on a PayloadsController and executed by immutable Executors. Level 1: 1-day cooldown, 3-day vote, 1-day execution delay. Level 2: 1-day cooldown, 10-day vote, 7-day execution delay. A Guardian can cancel unexecuted payloads |
| Uniswap | RFC of at least 7 days, a 5-day temperature check, then a 7-day on-chain vote and a 2-day timelock |

Those numbers are those protocols' choices, not standards. Set yours from how long users need to see a proposal, judge it, and exit, including any withdrawal queues.

### Governance can be the attack surface

Timelocks protect against a hasty or malicious upgrade only if the governance that schedules it is sound. Two incidents show how that fails:

- **Beanstalk, 17 April 2022.** An attacker flash-loaned more than $1 billion, gained a supermajority of votes and used Beanstalk's `emergencyCommit` path, which allowed immediate execution with two-thirds of votes after a one-day delay, to pass a proposal that drained the protocol. Beanstalk put the loss at about $77 million. The lesson: voting power that can be borrowed within one transaction, combined with an emergency path that skips the normal wait, defeats a timelock.
- **Tornado Cash governance, May 2023.** A malicious proposal was approved by voters, but its contract could self-destruct and be redeployed with different code at the same address. The new code granted the attacker 1.2 million votes, more than the roughly 700,000 legitimate votes. EIP-6780, live on Ethereum mainnet since 13 March 2024, now stops `SELFDESTRUCT` from deleting code except in the transaction that created the contract, which blocks that particular trick for contracts created earlier. It does not stop voters approving code they have not checked.

The lesson from both is the same: **review the bytecode and state changes the proposal will execute, not the proposal's description**, and give emergency paths narrow, published powers. Our guide to [smart contract admin keys, multisig and timelocks](/blogs/smart-contract-admin-keys-multisig-governance) covers signer setup, thresholds and guardian roles.

Here is the governed upgrade path from our example, tested end to end. A `TimelockController` owns the proxy; the multisig schedules `upgradeToAndCall`, which cannot execute before the delay; after the delay the upgrade runs and the reinitializer sets the fee in the same transaction:

```javascript
// Abridged from the test file. A 2-day TimelockController owns the proxy.
const initV2 = V2.interface.encodeFunctionData("initializeV2", [30]); // 0.3% fee
const data = vault.interface.encodeFunctionData("upgradeToAndCall", [
  await v2Impl.getAddress(),
  initV2,
]);
const target = await vault.getAddress();
const salt = ethers.id("vault-v2.0.0");
await timelock.connect(multisig).schedule(target, 0, data, ethers.ZeroHash, salt, DELAY);

// Executing now reverts with TimelockUnexpectedOperationState.
await network.provider.send("evm_increaseTime", [DELAY]);
await network.provider.send("evm_mine");
await timelock.connect(multisig).execute(target, 0, data, ethers.ZeroHash, salt);

const v2 = V2.attach(target);
expect(await implOf(vault)).to.equal(await v2Impl.getAddress()); // ERC-1967 slot
expect(await v2.balanceOf(alice)).to.equal(before.alice); // state preserved
await expect(v2.connect(attacker).initializeV2(100)) // one-shot reinitializer
  .to.be.revertedWithCustomError(v2, "InvalidInitialization");
```

All four tests passed: early execution reverts; the upgrade preserves balances, total deposits and ownership; the reinitializer cannot run twice; a direct `upgradeToAndCall` from any other account reverts; and the implementation contract cannot be initialized by anyone.

## Testing an Upgrade Before It Ships

Unit tests prove the new version works in isolation. An upgrade also has to work on top of the live state and with everything around it. Test in layers:

| Layer | What it proves | Tools and practice |
|---|---|---|
| Storage and safety validation | Layout is compatible; no unsafe patterns | OpenZeppelin Upgrades validator, with a reference version |
| Upgrade-path unit tests | Deploy V1, create state, upgrade through the real governance path, check state and access control | Hardhat or Foundry, as in the example above |
| Mainnet fork tests | The upgrade works on real balances, positions and integrations | Foundry `createSelectFork` at a recent block; run the payload, then check invariants |
| State diff review | Exactly which storage slots, balances and roles the payload changes | Aave's proposal repository publishes before-and-after diffs; Uniswap's and Aave's Seatbelt tools simulate proposals |
| Differential testing | Old and new implementations behave the same wherever they should | Differential fuzzing. Trail of Bits' Diffusc reproduced the Compound Proposal 62 bug this way |
| Integration tests | The largest integrators still work | Fork tests calling integrators' contracts and keeper scripts |
| Testnet rehearsal | The governance path itself works: proposal, vote, queue, execute | Full run on a testnet or a private fork with the real executor setup |
| Re-simulation before execution | Nothing changed during the voting and timelock window | Re-run the fork simulation against current state before executing |

The last layer is often skipped. Live state keeps moving while a proposal waits through its vote and timelock: new markets, new positions, parameter changes from other proposals. Aave's Seatbelt was built to re-simulate pending proposals hourly for exactly this reason. Our guide to [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) covers unit, fuzz, invariant and fork testing in more detail.

An independent audit of the change is strongly recommended, including for small diffs: Proposal 62's bug was one comparison operator. Audits are scoped and priced by the audit firm.

## A Hypothetical Upgrade, From Proposal to Verification

This scenario is fictional. "Harbor Lend" is an invented lending protocol, and the dates, parameters and findings are illustrative. It shows how the steps above fit together.

**The change.** Harbor Lend wants to add supply caps per market and fix a rounding issue in interest accrual. Both fit the existing storage, so the team chooses an in-place upgrade of its Pool implementation from v2.3 to v2.4. A redesign of its liquidation engine is deliberately kept out of this release.

| Day | Step | What happens |
|---|---|---|
| 0 | Specification | A forum post describes the change, the storage additions, the affected functions and events, and a risk assessment |
| 3 | Code freeze | v2.4 frozen at a tagged commit; storage validation passes against the deployed v2.3 |
| 3–10 | Review | Internal review, invariant and differential fuzzing against v2.3, and an independent audit of the diff |
| 8 | Finding | The fork test shows the `ReserveUpdated` event gained a field. The two largest liquidation bots' indexers decode the old shape, so the team keeps the old event and emits a new `ReserveUpdatedV2` alongside it |
| 11 | Deployment | The v2.4 implementation is deployed and its source verified. A payload contract bundles the Pool upgrade and the new cap settings into one atomic execution |
| 11 | Simulation | The payload runs on a mainnet fork. The state diff shows only the implementation slot, the new cap fields and the reinitializer version changing. Health factors for the 500 largest positions are compared before and after |
| 12 | Proposal | The proposal is published with the diff, the simulation report, the audit and an integrator notice giving the expected execution date |
| 12–15 | Vote | 3-day voting period |
| 15–17 | Timelock | 2-day delay. The fork simulation is re-run daily against current state |
| 17 | Execution | The payload executes. The implementation slot, `version()` and cap values are checked on-chain within minutes |
| 17–24 | Watch | Heightened monitoring of accrual, utilization, liquidations and failed transactions; the team checks in with known integrators |

**The rollback plan, written before the vote.** v2.4 only appends storage. Pointing the proxy back at v2.3 is technically possible, but it would ignore the new cap fields and drop the rounding fix, and it would itself need a governance vote and timelock unless a narrower emergency path exists. The team's real fallback is a guardian pause of new supply and borrowing, followed by a corrective v2.4.1. They publish that plan with the proposal.

## Executing and Verifying an Upgrade

Execution is the shortest step and the one to script most carefully:

- **Verify the deployed implementation** matches the audited commit: same compiler settings, verified source, matching bytecode.
- **Execute atomically.** Multi-contract upgrades belong in one payload or batch, so a failure leaves nothing half-done.
- **Confirm on-chain immediately** by reading the ERC-1967 implementation slot (`0x3608…2bbc`), a `version()` getter, and the new parameters.
- **Run smoke transactions** through the main user flows, with small amounts, from fresh accounts.
- **Watch the protocol's invariants and business metrics** for a defined period: total assets against liabilities, utilization, accrual, liquidations, revert rates, oracle deviations.
- **Tell integrators and users** that the upgrade is live, and where to report problems.

## Emergency Procedures and Why Rollback Is Limited

### Pause first, upgrade second

When something goes wrong after an upgrade, the first need is to stop the damage, not to ship new code under pressure. A scoped pause, of new deposits, borrowing, a single market or a single reward stream, buys time without touching the logic. Compound's Proposal 62 is the cautionary case: there was no control to disable COMP distribution, so the only route was governance.

Design emergency controls before launch:

- **Narrow scope.** Pause specific actions or markets rather than the whole protocol, and do not let the pause role also upgrade.
- **Fast cancel.** A guardian that can cancel queued proposals, as Aave's Guardian can, stops a bad payload before it executes.
- **Withdrawals stay open** wherever the design allows, so a pause never traps funds.
- **A published emergency upgrade path, if any.** If an expedited route exists, say who can use it, with what threshold, and for which kinds of change. Beanstalk's emergency path is what the attacker used.

### What "rollback" can and cannot do

| You can | You cannot |
|---|---|
| Point a proxy back to the previous implementation, if storage is compatible | Undo transactions that already executed under the faulty version |
| Pause affected functions while you investigate | Reclaim tokens already sent out, except by negotiation or a further on-chain process |
| Deploy a corrective version that repairs state forward | Reverse a one-way migration or conversion that users have already made |
| Block affected accounts from withdrawing excess amounts, as Compound's Proposal 64 did | Skip your own timelock, unless an emergency path was designed in advance |

Compound's Proposal 64 analysis is explicit that the fix "does not undo the excess COMP that was accrued or distributed." Rolling back the code is not rolling back the outcome. In our tested example, pointing the proxy back to V1 would leave fees already charged with the protocol, and V1's code would simply ignore the fee fields. Plan forward fixes, not reversals.

## Where Upgradeability Adds Trust Assumptions

Upgradeability is flexibility for the team and a trust assumption for everyone else. Holders and integrators are trusting that:

- the upgrade authority will not ship a harmful change, and its keys will not be stolen;
- the governance that controls it cannot be captured by borrowed or bought votes;
- the timelock is long enough for them to see a change and leave;
- each release is tested and reviewed against the live system.

Reduce those assumptions over time where you can. Move stable components to immutable contracts, narrow what governance can change, lengthen delays as the protocol matures, and publish every upgrade's code, diff and simulation. Some teams eventually remove upgrade rights from core contracts entirely and keep upgradeability only at the edges.

Our [DeFi protocol upgradeability](/services/defi-protocol-upgradeability) service covers designing that governance and upgrade architecture for a live protocol.

## DeFi Protocol Upgrade Checklist

Before the proposal:

- The change is classified: parameter, module swap, in-place upgrade, migration or fork.
- Storage validation passes against the deployed version, with a reference set.
- The implementation calls `_disableInitializers()`; new state is set by a one-shot reinitializer.
- UUPS versions keep a protected `_authorizeUpgrade`; transparent and beacon admins are the timelock or governance executor.
- Unit, invariant, differential and mainnet fork tests pass on the frozen commit.
- The state diff of the payload has been reviewed line by line.
- Known integrators have been tested and notified; old interfaces and events are kept.
- The diff has been independently audited.
- The rollback and emergency plan is written down.

At execution:

- The deployed bytecode matches the audited commit, and the source is verified.
- The simulation was re-run against current state.
- Multi-contract changes execute atomically.
- The implementation slot, version and parameters are confirmed on-chain.

After execution:

- Smoke tests pass and monitoring runs for a defined window.
- Integrators and users are told.
- The release notes and post-upgrade report are published.

## Frequently Asked Questions

### What is a DeFi protocol upgrade?

It is a change to a live protocol's contracts after launch. Usually it means pointing a proxy at new implementation code, so the address and stored state stay the same while the logic changes. It can also mean changing governed parameters, swapping a module such as an oracle adapter, or deploying new contracts and migrating users to them.

### Can a smart contract upgrade be rolled back?

Partly. If storage is compatible, the proxy can be pointed back to the previous implementation, but that is itself an upgrade and needs the same authority and timelock. It cannot undo transactions that already executed, funds already paid out, or one-way migrations users already made. Most teams plan a pause followed by a forward fix instead.

### How are DeFi governance proposals tested before execution?

Teams simulate the exact payload on a fork of mainnet, review the resulting state diff, run invariant and integration tests against the upgraded fork, and rehearse the governance path itself on a testnet. Mature protocols re-run the simulation against current state during the voting and timelock window, because live state changes while a proposal waits.

### When should a protocol deploy new contracts instead of upgrading?

When the new design changes the accounting model or storage in ways the old layout cannot carry, when you want contracts that nobody can change, or when holders do not accept an upgrade authority. Uniswap's v3 and v4 were new, non-upgradeable deployments for this kind of reason. A migration needs its own plan for moving users, liquidity and integrations.

### What breaks for integrators during an upgrade?

Removed or changed functions, return values with new meaning or units, calls that newly revert, changed events that indexers decode, and new permission checks. Because the address stays the same, integrators get no signal to re-check. Keeping old interfaces, publishing integration notices and testing major integrations on a fork reduce the risk.

### How long should an upgrade timelock be?

There is no standard. It should be longer than the time users need to notice a proposal, review it and exit, including withdrawal queues. Compound's Timelock delay is 2 days, Uniswap's is 2 days, and Aave's executor delays are 1 day for Level 1 and 7 days for Level 2, on top of their voting periods.

### Is forking a protocol an alternative to upgrading it?

Not for the protocol itself. A fork is a new protocol deployed from existing code by a different team or for a different market; the original is unchanged. It is an alternative to building from scratch. A fork inherits the original's design assumptions, and every change made to it needs its own review and audit.

### Does a storage layout check catch every unsafe upgrade?

No. OpenZeppelin's validator checks storage compatibility and known upgrade-unsafe patterns, and it needs a reference version to compare against. It does not judge whether a value's meaning changed, whether new logic breaks an invariant, or whether integrators will misread results. Those need tests, simulation and review.

## Where ClickMasters Fits

We design and build upgrade architecture and release processes for DeFi protocols:

- choosing between in-place upgrades, migrations and module swaps for each change;
- upgrade-safe contracts with namespaced storage, locked implementations and one-shot reinitializers;
- governance payloads, timelocks, guardians and scoped pause controls;
- storage validation, upgrade-path tests, mainnet fork simulations and state-diff reports in CI;
- integrator notices, monitoring and post-upgrade verification;
- migration tooling when a redesign needs new contracts.

We recommend an independent audit for every upgrade; the audit firm scopes and prices it. You keep the code, the keys and the governance.

Related reading:

- [DeFi protocol upgradeability](/services/defi-protocol-upgradeability) for UUPS proxies, timelocks and governance integration in live protocols.
- [Smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) for UUPS, transparent, beacon and diamond proxies and ERC-7201 storage.
- [DeFi protocol fork analysis](/services/defi-protocol-fork-analysis) for what a fork gives you and what must be re-audited.
- [Upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts) for the trust trade-off.
- [Smart contract admin keys, multisig and timelocks](/blogs/smart-contract-admin-keys-multisig-governance) for upgrade authority and signer security.
- [Smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) for fuzz, invariant and fork testing.

## Plan Your Next Protocol Upgrade

Tell us what you need to change, how your contracts are deployed and who controls upgrades today. In a free strategy call, a solution architect will help you decide between an upgrade, a migration and a module swap, and map the validation, simulation, governance and monitoring steps the release needs. **[Explore our DeFi protocol upgradeability services](/services/defi-protocol-upgradeability)**

## Sources

- Compound: [Compound Treasury Updates, COMP Bug Fix, Dynamic Risk Parameters](https://compound.substack.com/p/compound-treasury-updates-comp-bug) (October 2021); hayesgm, [Analysis of Proposal 64](https://www.comp.xyz/t/analysis-of-proposal-64/2384) (4 October 2021); [Compound v2 governance docs](https://docs.compound.xyz/v2/governance/); [Compound III governance docs](https://docs.compound.xyz/governance/).
- The Block: [Compound bug leaves $80 million in COMP at risk of being misrewarded](https://www.theblock.co/post/119086/compound-bug-comp-risk-misreward) (29 September 2021), quoting Robert Leshner.
- OpenZeppelin: [Writing Upgradeable Contracts](https://docs.openzeppelin.com/upgrades-plugins/writing-upgradeable); [Upgrades Core and CLI](https://docs.openzeppelin.com/upgrades-plugins/api-core); [Proxy API, Contracts 5.x](https://docs.openzeppelin.com/contracts/5.x/api/proxy); source of [TransparentUpgradeableProxy](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/proxy/transparent/TransparentUpgradeableProxy.sol), [UUPSUpgradeable](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/proxy/utils/UUPSUpgradeable.sol), [BeaconProxy](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/proxy/beacon/BeaconProxy.sol) and [Initializable](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/proxy/utils/Initializable.sol).
- Ethereum Improvement Proposals: [ERC-1967 Proxy Storage Slots](https://eips.ethereum.org/EIPS/eip-1967); [EIP-6780 SELFDESTRUCT only in same transaction](https://eips.ethereum.org/EIPS/eip-6780); Ethereum Foundation, [Dencun Mainnet Announcement](https://blog.ethereum.org/2024/02/27/dencun-mainnet-announcement) (27 February 2024).
- Aave: BGD Labs, [Aave Governance v3 overview](https://github.com/bgd-labs/aave-governance-v3/blob/main/docs/overview.md) and [aave-proposals-v3](https://github.com/bgd-labs/aave-proposals-v3); [BGD release: Aave Seatbelt](https://governance.aave.com/t/bgd-release-aave-seatbelt/8310) (May 2022). Delay and voting values read on-chain from the Ethereum mainnet Governance and PayloadsController contracts on 22 December 2026.
- Uniswap: [Governance process](https://developers.uniswap.org/docs/ecosystem/governance/governance-process); [Uniswap v3 Core whitepaper](https://app.uniswap.org/whitepaper-v3.pdf) (March 2021); [Uniswap v4 Core whitepaper](https://app.uniswap.org/whitepaper-v4.pdf) (August 2024); [Governance Seatbelt](https://blog.uniswap.org/governance-seatbelt) (January 2022).
- Sky: [sky](https://github.com/sky-ecosystem/sky) and [usds](https://github.com/sky-ecosystem/usds) repositories.
- Beanstalk Farms: [Beanstalk Governance Exploit](https://bean.money/blog/beanstalk-governance-exploit) (19 April 2022); Immunefi, [Hack Analysis: Beanstalk Governance Attack](https://immunefi.com/blog/bug-fix-reviews/hack-analysis-beanstalk-governance-attack-april-2022/) (January 2023).
- Tornado Cash governance: samczsun, [thread of 20 May 2023](https://threadreaderapp.com/thread/1660012956632104960); Rekt, [Tornado Cash Governance – REKT](https://rekt.news/tornado-gov-rekt) (22 May 2023).
- Audius: [Audius Governance Takeover Post-Mortem 7/23/22](https://blog.audius.co/posts/audius-governance-takeover-post-mortem-7-23-22).
- Trail of Bits: [How contract migration works](https://blog.trailofbits.com/2018/10/29/how-contract-migration-works/) (October 2018); [Diffusc: differential fuzzing of upgradeable contract implementations](https://blog.trailofbits.com/2023/07/07/differential-fuzz-testing-upgradeable-smart-contracts-with-diffusc/) (July 2023).
- Academic: [The Dark Side of Upgrades: Uncovering Security Risks in Smart Contract Upgrades](https://arxiv.org/abs/2508.02145) (arXiv 2508.02145, 2025).
- OWASP: [SC10:2026 Proxy and Upgradeability Vulnerabilities](https://scs.owasp.org/sctop10/SC10-ProxyAndUpgradeabilityVulnerabilities/).
- Foundry: [createSelectFork cheatcode](https://getfoundry.sh/reference/cheatcodes/create-select-fork).
