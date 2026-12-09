<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Single owner of "smart contract upgrade patterns" since /calculators/smart-contract-upgrade-patterns and /calculators/tools-smart-contract-upgrade-patterns were 301-redirected here (owner decision, 9 December 2026). Sits under /service/smart-contract-design-patterns (general patterns, links here for the upgrade decision) and beside /comparison/upgradeable-vs-immutable-smart-contracts (the trust trade-off), /tools/smart-contract-security-checklist (pre-audit checklist) and /process/smart-contract-audit-process (the audit).
SEO title: Smart Contract Upgrade Patterns and Proxies | Clickmasters
Meta description: Smart contract upgrade patterns compared: UUPS, transparent, beacon and diamond proxies, immutable contracts, ERC-7201 storage and timelocked upgrades.
URL: /service/smart-contract-upgrade-patterns
Breadcrumb: Home › Services › Smart Contract Upgrade Patterns
Primary keyword: smart contract upgrade patterns (secondary: upgradeable smart contracts, UUPS vs transparent proxy, beacon proxy, diamond proxy ERC-2535, proxy upgrade pattern solidity, OpenZeppelin upgradeable contracts 5.x, storage collision upgradeable contract, ERC-7201 namespaced storage, _disableInitializers, upgrade timelock)
Not targeted (owned elsewhere): "upgradeable vs immutable smart contracts" (/comparison/upgradeable-vs-immutable-smart-contracts), "smart contract design patterns" (/service/smart-contract-design-patterns), "smart contract security checklist" / OWASP Smart Contract Top 10 mapping (/tools/smart-contract-security-checklist), "smart contract audit process" (/process/smart-contract-audit-process), "smart contract development services/company" (/service/smart-contract-development), "smart contract development cost" (/cost/smart-contract-development-cost), "DAO governance design" (/process/dao-governance-design), "DeFi protocol security" (/process/defi-protocol-security).
Company claims: approved "since 2014", "1,000+ projects", one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No clients or past projects claimed. Named products and incidents (OpenZeppelin, Parity, Wormhole, Immunefi, Audius) are public examples only, no relationship or involvement. Price: labelled starting points copied from /cost/smart-contract-development-cost. Code samples compiled with solc 0.8.28, OpenZeppelin Contracts 5.4.0 and Contracts Upgradeable 5.4.0, storage layout checked with the OpenZeppelin Upgrades Core validator; labelled illustrative, not tested or audited. External facts are dated and sourced (file 06).
-->

# Smart Contract Upgrade Patterns: UUPS, Transparent, Beacon and Diamond Proxies

**Smart contract upgrade patterns are the ways a deployed contract's logic can be changed while its address, balances and data stay the same: a UUPS, transparent or beacon proxy, a diamond with many facets, or no proxy at all and a planned migration. This page compares them as they work in OpenZeppelin Contracts 5.x, shows the storage and initializer rules that keep upgrades from corrupting state or handing over control, and sets out the multisig, timelock and exit-window governance that makes an upgrade something users can see coming.**

**[Book a Free Strategy Call](/contact)** · [Compare the upgrade patterns](#the-upgrade-patterns-compared)

- Building blockchain systems since 2014
- 1,000+ projects delivered
- Independent audit of a frozen commit before launch

> - **Who this is for:** protocol engineers, CTOs and technical founders deciding whether and how contracts should be upgradeable, and teams that already run proxies and need to upgrade them safely.
> - **The short version:** stay immutable unless you need to fix or extend the contract after launch; for most new upgradeable contracts use UUPS; lock every implementation with `_disableInitializers()`; keep state in ERC-7201 namespaces and let a validator check every new layout; put the upgrade right behind a multisig and a timelock long enough for users to leave.
> - **What this page is not:** a general patterns guide or an audit checklist. Upgradeability is one of the risks in the OWASP Smart Contract Top 10 (SC10:2026); our [smart contract security checklist](/tools/smart-contract-security-checklist) covers the rest, and [smart contract design patterns](/service/smart-contract-design-patterns) covers access control, reentrancy and oracles.

---

## The Upgrade Patterns Compared

| Pattern | Where the upgrade logic lives | OpenZeppelin 5.x building blocks | Fits | Main risk | Standard |
|---|---|---|---|---|---|
| Immutable + migration | Nowhere: a new version is a new contract | None needed | Tokens, simple vaults, anything users must trust as fixed | Bugs are permanent; users must move to a new address | — |
| UUPS proxy | In the implementation (`upgradeToAndCall`, guarded by your `_authorizeUpgrade`) | `ERC1967Proxy`, `UUPSUpgradeable`, `Initializable` | Most new upgradeable contracts | A version without a working, access-checked `_authorizeUpgrade` loses or opens the upgrade right | ERC-1822 is Stagnant; the proxy uses ERC-1967 slots (Final) |
| Transparent proxy | In the proxy, reachable only through its own `ProxyAdmin` | `TransparentUpgradeableProxy`, `ProxyAdmin` | Teams that want upgrade code outside the implementation | Costlier to deploy than UUPS; the admin cannot use the app through the proxy | ERC-1967 slots (Final) |
| Beacon proxy | In an `UpgradeableBeacon` that many proxies read | `UpgradeableBeacon`, `BeaconProxy` | Many identical instances (one per user, pool or vault) | One beacon upgrade changes every instance at once | ERC-1967 beacon slot (Final) |
| Diamond | In the diamond's `diamondCut` function, routing selectors to facets | None in OpenZeppelin; reference implementations exist | Systems past the 24KB contract size limit | Much harder to review, test and audit; shared storage across facets | ERC-2535 (Final) |

Each standard's status was checked on eips.ethereum.org on 9 December 2026. OpenZeppelin's proxy documentation says its "recommendation is now shifting towards UUPS proxies, which are both lightweight and versatile", and that the transparent proxy "is more expensive to deploy than what is possible with UUPS proxies".

## How a Proxy Upgrade Works

A proxy is a small contract that holds the address users interact with, the balances and all the stored data. For every call it does not handle itself, it runs the code of a separate implementation contract with `delegatecall`, so that code reads and writes the proxy's storage. Upgrading means pointing the proxy at a new implementation; the address and data stay where they are.

Two consequences shape every rule on this page:

- **The implementation's constructor never runs for the proxy.** Setup happens in an `initialize` function called through the proxy, and the implementation contract itself must be locked so nobody can initialise it directly.
- **The new code inherits the old code's storage.** If version 2 expects a variable in a slot where version 1 kept something else, it reads the wrong data. ERC-1967 puts the proxy's own records (implementation, admin, beacon) in fixed, hashed slots; your contract's state needs the same care.

## Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond

Decide in this order:

1. **Do you need to change the logic after launch at all?** If the contract is small, its rules are settled and users value that nobody can change it, stay immutable and plan how you would migrate. The trust trade-off is covered in our [upgradeable vs immutable comparison](/comparison/upgradeable-vs-immutable-smart-contracts).
2. **One contract or many copies?** Many identical instances that should be upgraded together point to a beacon. Copies that should never change are cheaper as ERC-1167 clones (see [design patterns](/service/smart-contract-design-patterns)).
3. **UUPS or transparent?** UUPS is our default for a single upgradeable contract: cheaper to deploy, and who may upgrade is written in your own `_authorizeUpgrade`. Choose transparent when the team wants upgrade code to live outside every implementation, so a later version cannot break it.
4. **Only past the size limit: a diamond.** If one contract cannot fit under the 24KB limit even after splitting logic into libraries and separate contracts, ERC-2535 is an option, at a real cost in review and audit effort.
5. **Then the governance:** who can upgrade, how long the delay is, and how users are told.

## Four Incidents That Shaped Upgrade Safety

These are public, dated incidents from the projects' own reports or the library maintainer's; we were not involved in any of them.

| Incident | What happened | The rule it taught |
|---|---|---|
| Parity multi-sig library, 6 November 2017 | The shared library used by Parity multi-sig wallets deployed after 20 July 2017 had never been initialised. A user called its init function, became its owner and called its kill function, self-destructing the library. Parity's post-mortem reports 513,774.16 ETH frozen in 587 wallets ([GitHub issue #6995](https://github.com/openethereum/parity-ethereum/issues/6995); [Parity post-mortem](https://medium.com/paritytech/a-postmortem-on-the-parity-multi-sig-library-self-destruct-63daca3a4cf7)) | Shared logic must be initialised or locked at deployment |
| OpenZeppelin `UUPSUpgradeable`, September 2021 | Reported on 3 September 2021: anyone could initialise an uninitialised UUPS implementation, make themselves its upgrade admin and call `upgradeToAndCall` on the implementation itself to `delegatecall` a contract that self-destructs, leaving every proxy that used it unusable. Version 4.3.2 added an `onlyProxy` check; OpenZeppelin initialised more than 150 exposed implementations before disclosure and reports no loss of funds ([OpenZeppelin post-mortem, 16 September 2021](https://forum.openzeppelin.com/t/uupsupgradeable-vulnerability-post-mortem/15680)) | Lock every implementation with `_disableInitializers()`; upgrade functions must only run through the proxy |
| Wormhole core bridge, 24 February 2022 | A whitehat reported that the bridge's implementation contract on Ethereum was uninitialised after an earlier bugfix had reverted its initialisation. An attacker could have set their own guardian set, pushed an upgrade and self-destructed the implementation, which could have locked user funds. It was fixed the same day; Wormhole paid a $10 million bounty and no funds were lost ([Immunefi bugfix review, 20 May 2022](https://immunefi.com/blog/bug-fix-reviews/wormhole-uninitialized-proxy-bugfix-review/)) | Re-check initialisation after every upgrade and rollback, not only at first deployment |
| Audius governance, 23 July 2022 | Audius's proxy kept its admin address in storage slot 0, the same slot as OpenZeppelin's `Initializable` flags, so `initializer` checks always passed. An attacker re-initialised the Governance, Staking and DelegateManagerV2 contracts, passed a malicious proposal and moved about 18.56 million AUDIO from the community treasury ([Audius post-mortem](https://blog.audius.co/posts/audius-governance-takeover-post-mortem-7-23-22)) | Proxy state goes in ERC-1967 slots and contract state in namespaces; storage layouts are checked by a tool, not by eye |

## UUPS in OpenZeppelin 5.x: A Locked, Namespaced Implementation

In OpenZeppelin 5.x, UUPS needs three pieces from `@openzeppelin/contracts-upgradeable`: `Initializable` for one-time setup, `UUPSUpgradeable` for `upgradeToAndCall`, and your own `_authorizeUpgrade`, which decides who may upgrade. The library's own modules (`OwnableUpgradeable`, `PausableUpgradeable` and the rest) keep their state in ERC-7201 namespaces, and we do the same for application state.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Initializable} from "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import {OwnableUpgradeable} from "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import {Address} from "@openzeppelin/contracts/utils/Address.sol";

/// Illustrative sketch, not tested or audited. Version 1 of a UUPS
/// implementation: locked initializer, ERC-7201 storage, owner-gated upgrades.
/// The owner should be a TimelockController run by a multisig, not a person.
contract FeeVaultV1 is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    /// @custom:storage-location erc7201:example.feevault.main
    struct MainStorage {
        uint256 feeBps;
        mapping(address => uint256) balances;
    }

    // keccak256(abi.encode(uint256(keccak256("example.feevault.main")) - 1)) & ~bytes32(uint256(0xff))
    bytes32 private constant MAIN_STORAGE =
        0xfa9c9095b346c00f1094ad45a2e6c1bc1a703e9fe3208b644dc4d3698f710a00;

    uint256 public constant MAX_FEE_BPS = 500; // 5%

    error FeeTooHigh();
    error InsufficientBalance();

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers(); // nobody can initialise the implementation itself
    }

    function initialize(address timelock, uint256 initialFeeBps) external initializer {
        if (initialFeeBps > MAX_FEE_BPS) revert FeeTooHigh();
        __Ownable_init(timelock);
        __UUPSUpgradeable_init();
        _main().feeBps = initialFeeBps;
    }

    function deposit() external payable {
        _main().balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) public virtual {
        MainStorage storage $ = _main();
        if ($.balances[msg.sender] < amount) revert InsufficientBalance();
        $.balances[msg.sender] -= amount;                 // effects first
        Address.sendValue(payable(msg.sender), amount);   // interaction last
    }

    function setFeeBps(uint256 newFeeBps) external onlyOwner {
        if (newFeeBps > MAX_FEE_BPS) revert FeeTooHigh();
        _main().feeBps = newFeeBps;
    }

    function feeBps() external view returns (uint256) {
        return _main().feeBps;
    }

    function balanceOf(address account) external view returns (uint256) {
        return _main().balances[account];
    }

    function _main() internal pure returns (MainStorage storage $) {
        assembly { $.slot := MAIN_STORAGE }
    }

    // Only the owner (the timelock) can upgrade.
    function _authorizeUpgrade(address) internal override onlyOwner {}
}
```

What the sketch shows:

- **`_disableInitializers()` in the constructor** locks the implementation, so the Parity, 2021 UUPS and Wormhole failure mode is closed for this contract. OpenZeppelin's documentation says plainly: "Do not leave an implementation contract uninitialized."
- **`initialize` instead of a constructor**, guarded by `initializer`, sets the owner and the fee cap once, through the proxy, in the same transaction that deploys it (pass the encoded call to `ERC1967Proxy`).
- **The owner is a timelock**, not a person, so `_authorizeUpgrade`'s `onlyOwner` means "after the delay".
- **ERC-7201 storage:** all state sits in one struct at a slot derived from the name `example.feevault.main`, the same formula OpenZeppelin uses for its own modules.

It compiles with Solidity 0.8.28, OpenZeppelin Contracts 5.4.0 and Contracts Upgradeable 5.4.0, and passes the OpenZeppelin Upgrades Core validator; it is illustrative, not tested or audited.

## Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It

Solidity assigns ordinary state variables to slots in declaration order, parents first. Insert a variable in the middle, change a type, reorder parents, and every later variable now reads another variable's data, with nothing to warn you at runtime. The older fix was a reserved array (`uint256[50] __gap`) at the end of each base contract, shrunk by hand when a variable was added. ERC-7201 (Final) replaces that bookkeeping: each module's state is a struct at a slot derived from its name, so modules cannot collide and a new version can add a new namespace without touching the old ones.

Version 2 of the vault adds a withdrawal cap in a new namespace and sets it with a version-2 reinitializer:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {FeeVaultV1} from "./FeeVaultV1.sol";

/// Illustrative sketch, not tested or audited. Version 2 adds a withdrawal
/// cap. New state goes in a new ERC-7201 namespace, so nothing in V1's
/// storage moves; the cap is set once by a version-2 reinitializer.
/// Deployed only as an upgrade of V1, so it has no fresh-deployment initializer.
/// @custom:oz-upgrades-from FeeVaultV1
/// @custom:oz-upgrades-unsafe-allow missing-initializer
contract FeeVaultV2 is FeeVaultV1 {
    /// @custom:storage-location erc7201:example.feevault.limits
    struct LimitsStorage {
        uint256 withdrawCap;
    }

    // keccak256(abi.encode(uint256(keccak256("example.feevault.limits")) - 1)) & ~bytes32(uint256(0xff))
    bytes32 private constant LIMITS_STORAGE =
        0xb99a9d2418d82b84982b335f6e803e1c58a5549fd8dcf58f7771c27c5f301200;

    error AboveCap();

    // Run in the same transaction as the upgrade, via upgradeToAndCall.
    function initializeV2(uint256 cap) external reinitializer(2) onlyOwner {
        _limits().withdrawCap = cap;
    }

    function withdraw(uint256 amount) public override {
        if (amount > _limits().withdrawCap) revert AboveCap();
        super.withdraw(amount);
    }

    function withdrawCap() external view returns (uint256) {
        return _limits().withdrawCap;
    }

    function _limits() private pure returns (LimitsStorage storage $) {
        assembly { $.slot := LIMITS_STORAGE }
    }
    // _authorizeUpgrade is inherited from V1: every version must keep it.
}
```

Three rules we apply to every upgrade:

- **Append, never insert.** Inside an existing struct, new fields go at the end; or, as here, new state goes in a new namespace. Never change the type or order of existing fields.
- **Initialise new state in the upgrade transaction.** `upgradeToAndCall(newImplementation, abi.encodeCall(FeeVaultV2.initializeV2, (cap)))` upgrades and sets the cap atomically; `reinitializer(2)` makes sure it can run only once.
- **Let a tool check the layout.** We ran OpenZeppelin's Upgrades Core validator (`npx @openzeppelin/upgrades-core validate`, version 1.48.0) on these files on 9 December 2026: V1 and V2 pass. A test copy of V2 that inserted an `address treasury` field above `feeBps` failed with "Inserted `treasury`" and the note "New variables should be placed after all existing inherited variables". The `@custom:oz-upgrades-from FeeVaultV1` annotation tells the validator which version to compare against; the Hardhat and Foundry Upgrades plugins run the same checks when you deploy or upgrade.

The `missing-initializer` exception in V2 is deliberate: V2 is only ever deployed as an upgrade of a proxy already initialised by V1. Compiles with the same versions; illustrative, not tested or audited.

## Transparent Proxies and ProxyAdmin in OpenZeppelin 5.x

A transparent proxy keeps the upgrade function in the proxy and routes calls by sender: the admin can only upgrade, everyone else always reaches the implementation. That removes selector clashes between admin and application functions, and no implementation version can break the upgrade path.

OpenZeppelin 5.x changed how the admin works:

- **Each proxy creates its own `ProxyAdmin`.** The constructor is `TransparentUpgradeableProxy(logic, initialOwner, data)`, and it deploys a new `ProxyAdmin` owned by `initialOwner`. The admin address is set once as an immutable value and cannot be changed afterwards; who can upgrade changes by transferring ownership of that `ProxyAdmin`.
- **Pass an owner, not an admin contract.** Older 4.x code passed an existing `ProxyAdmin` as the second argument. In 5.x that makes the old `ProxyAdmin` the owner of the new one, and since a `ProxyAdmin` can only call `upgradeToAndCall` on a proxy, nothing could ever call the new admin: the proxy would be stuck. Pass the timelock or multisig address instead.
- **Use the right upgrade call.** Upgrades go through `ProxyAdmin.upgradeAndCall(proxy, newImplementation, data)`, signed by its owner.

## Beacon Proxies for Many Identical Instances

When a product deploys one contract per user, pool or vault and all of them should run the same version, a beacon avoids upgrading each one. Every `BeaconProxy` asks an `UpgradeableBeacon` for the implementation address on each call, so one upgrade of the beacon moves every instance.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {UpgradeableBeacon} from "@openzeppelin/contracts/proxy/beacon/UpgradeableBeacon.sol";
import {BeaconProxy} from "@openzeppelin/contracts/proxy/beacon/BeaconProxy.sol";

interface IPool {
    function initialize(address owner) external;
}

/// Illustrative sketch, not tested or audited. Every pool is a BeaconProxy
/// that reads its implementation from one beacon; one upgrade of the beacon
/// (by its owner, the timelock) upgrades every pool at once.
contract PoolBeaconFactory {
    UpgradeableBeacon public immutable beacon;
    event PoolCreated(address indexed pool, address indexed owner);

    constructor(address implementation, address timelock) {
        beacon = new UpgradeableBeacon(implementation, timelock);
    }

    function createPool() external returns (address pool) {
        // initialise in the same transaction, so nobody can front-run it
        pool = address(new BeaconProxy(address(beacon), abi.encodeCall(IPool.initialize, (msg.sender))));
        emit PoolCreated(pool, msg.sender);
    }
}
```

The beacon's owner is the timelock. Each pool is initialised in the same transaction that creates it, and the pool implementation still locks its own initializer. The trade-off is reach: a faulty beacon upgrade breaks every instance at once, so it gets the same delay and testing as any other upgrade. Compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; illustrative, not tested or audited.

## Diamonds (ERC-2535): When One Contract Is Not Enough

A diamond is a proxy that routes each function selector to one of many implementation contracts, called facets. Its standard function `diamondCut` adds, replaces or removes functions from any number of facets in one transaction, and four "loupe" functions report which facets and functions the diamond has. ERC-2535 (Final, created 22 February 2020) lists the 24KB maximum contract size among its motivations.

We use a diamond only when the size limit cannot be met by splitting logic into separate contracts or libraries, because:

- reviewers have to trace which facet handles each selector at each point in time;
- facets share the diamond's storage, so every facet needs the same namespaced-storage discipline as a single upgradeable contract;
- `diamondCut` is the upgrade right and needs the same multisig, timelock and announcement as any other upgrade.

## Upgrade Governance: Multisig, Timelock and an Exit Window

An upgradeable contract is only as trustworthy as whoever can upgrade it. The pattern we set up:

1. **A multisig proposes.** No single person's key can start an upgrade. Signers, thresholds and key storage are written down before launch.
2. **A timelock waits.** OpenZeppelin's `TimelockController` owns the proxy, `ProxyAdmin` or beacon, and runs a proposal only after its minimum delay.
3. **Users are told.** Each proposal is announced with the new implementation's verified source, the diff from the current version, the validator result and the earliest execution time.
4. **Users can leave.** The delay is longer than the time a user needs to exit (withdrawal queues included), so anyone who disagrees can withdraw before the change runs.
5. **Emergencies use a pause, not a fast upgrade.** A guardian can pause; the fix still goes through the delay, or through a separately documented emergency path the community knows about in advance.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {TimelockController} from "@openzeppelin/contracts/governance/TimelockController.sol";

/// Illustrative sketch, not tested or audited. A timelock that owns the
/// proxy (or the ProxyAdmin / beacon). The multisig proposes and executes;
/// nobody can skip the delay.
contract UpgradeTimelock is TimelockController {
    constructor(uint256 minDelay, address multisig)
        TimelockController(
            minDelay,              // a choice, e.g. 2 days; not a fixed rule
            _one(multisig),        // proposers (also granted the canceller role)
            _one(multisig),        // executors; address(0) here would let anyone execute
            address(0)             // no extra admin: role changes must go through the delay
        )
    {}

    function _one(address a) private pure returns (address[] memory list) {
        list = new address[](1);
        list[0] = a;
    }
}
```

Two settings in that sketch are often misread:

- **The delay is a choice, not a rule.** A "minimum 48 hours" timelock is common advice, but nothing in Ethereum or OpenZeppelin requires it. Set it from your exit window: how long users need to see a proposal, review it and withdraw.
- **`address(0)` as an executor opens execution to everyone.** `TimelockController` treats a role granted to `address(0)` as open: if `address(0)` is among the executors, anyone can execute a proposal once its delay has passed. That is intended in some set-ups (a scheduled operation cannot be blocked by absent signers), but it should be a decision, not a copied line. Proposals still need a proposer, and proposers can cancel. Separately, the fourth constructor argument is an optional admin that can change roles without the delay; we pass `address(0)` so that no such admin exists.

Compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; illustrative, not tested or audited. For governance beyond upgrades (token voting, proposal thresholds), see [DAO governance design](/process/dao-governance-design).

## Immutable Contracts, Migration and Freezing an Upgradeable Contract

Immutable contracts carry no upgrade risk and need no upgrade governance. The cost is that a bug stays: the fix is a new contract and a migration, so plan one before launch (pause or wind down the old contract, publish the new address, and let users or a script move balances, with snapshots where tokens are involved).

An upgradeable contract can also be made permanent later, but not by destroying its implementation:

- **Destroying the implementation never froze a proxy; it broke it.** Before 2024, a self-destructed implementation left every proxy pointing at empty code, which is what the 2021 UUPS advisory and the Wormhole report describe. Since the Dencun upgrade on 13 March 2024, EIP-6780 means `SELFDESTRUCT` no longer deletes code or storage except in the same transaction that created the contract, so it cannot be used this way at all.
- **Remove the upgrade right instead.** Renounce ownership of the `ProxyAdmin` or beacon, or upgrade (through the timelock) to a final version whose `_authorizeUpgrade` always reverts. Announce it like any other upgrade.

## Before Every Upgrade: The Release Steps

1. **Freeze the new version** at a commit and run the full test suite, plus tests that upgrade a copy of the live proxy on a mainnet fork and check balances and roles afterwards.
2. **Validate the storage layout** against the deployed version with the OpenZeppelin validator or plugins (`@custom:oz-upgrades-from`).
3. **Check initialisation:** the new implementation locks itself, new state is set by a `reinitializer` in the upgrade call, and nothing can re-run the original `initialize`.
4. **Check the upgrade right survives:** UUPS versions keep `_authorizeUpgrade`; transparent and beacon owners are the timelock.
5. **Audit the change** independently on the frozen commit; small diffs still get reviewed.
6. **Deploy the implementation, verify its source,** and propose the upgrade to the timelock with the announcement.
7. **Execute after the delay,** then confirm the ERC-1967 implementation slot, run smoke tests and watch alerts.

## Mistakes We Correct

The earlier version of this page, and the decision guide it replaced, had problems we also find in inherited code:

- **Upgrade samples that do not compile.** The old UUPS sample used `Initializable` without importing it, emitted an undeclared event and overrode a function that was not `virtual`; the old timelock sample used an array literal that cannot be passed as `address[]`. Every sample here is compiled against pinned versions.
- **No locked implementation.** The old sample had no `_disableInitializers()`, the exact gap behind the 2021 UUPS advisory and the Wormhole report.
- **Storage gaps described wrongly.** It said a `__gap` in V1 "absorbs" variables declared in a child V2. It does not: the child's variables go after the gap, and a gap only helps when you shrink it in the same base contract. OpenZeppelin 5.x uses ERC-7201 namespaces instead.
- **"Self-destruct the implementation to make it immutable."** Wrong before 2024 (it bricks the proxy) and impossible since EIP-6780. Freeze by removing the upgrade right.
- **Calling UUPS "EIP-1822, recommended".** ERC-1822 is Stagnant; OpenZeppelin's UUPS uses ERC-1967 slots, and its documentation says its recommendation is "shifting towards" UUPS.
- **A 48-hour minimum presented as a rule, and `address(0)` as an executor without explanation.** Both are choices; see the governance section.
- **A deposit function that credited balances without receiving any tokens.** Upgradeability does not fix logic like that; tests and an audit do.

## Who Does What

| Task | Us | You |
|---|---|---|
| Choosing immutable or a proxy pattern | We set out the options and trade-offs in writing | You decide, with your users' expectations in mind |
| Contracts, storage layout and initializers | We build them and run the layout validator in CI | You review the design |
| Multisig signers, timelock delay, exit window | We design the set-up and deployment scripts | You choose the signers and hold the keys |
| Each upgrade | We prepare, test on a fork, and draft the announcement | You approve and sign the proposal |
| Independent audit of a frozen commit | We prepare the code and fix findings | You choose and pay the audit firm |
| Monitoring after an upgrade | We set up alerts on the proxy, admin and timelock | You decide who acts and when |

## How We Build It

You talk to one project lead from first call to launch and after. We work in four ways:

- **Full build:** upgradeable or immutable contracts designed, built, tested and taken through an independent audit, with the upgrade governance in place at deployment.
- **Team extension:** our engineers join your team to design an upgrade, review a layout or run the release steps with you.
- **Architecture only:** a written upgrade design (pattern, storage plan, roles, delays, announcement and exit policy) for your team to build.
- **Takeover or rescue:** we review proxies written by another team, starting with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review, then fix initialisation, storage or admin problems, migrate, or freeze them.

How an engagement runs:

1. **Discovery:** what the contracts hold, who can change them today, which chains, and what users have been promised.
2. **Design:** immutable or which proxy; storage namespaces; who proposes, executes and cancels; the delay and exit window; written down before code.
3. **Build:** contracts on current OpenZeppelin Contracts and Contracts Upgradeable, with the layout validator in CI.
4. **Testing:** unit, fuzz and invariant tests, upgrade tests on a mainnet fork, and our [security checklist](/tools/smart-contract-security-checklist); see [blockchain QA and testing](/service/blockchain-qa-testing-strategy).
5. **Audit and launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process). Upgrade rights go to your multisig and timelock at deployment.
6. **After launch:** each upgrade follows the release steps above; monitoring and runbooks are covered in [blockchain maintenance and support](/service/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the data throughout.

## Cost

Our [smart contract development cost guide](/cost/smart-contract-development-cost) lists a staking contract from $18,000 (published range $18,000–$40,000 including audit), a DAO governance suite from $50,000 ($50,000–$110,000 including audit) and a full lending protocol from $120,000 ($120,000–$260,000 including audit). The same guide estimates that a proxy architecture typically adds 20–35% to development and audit cost, which is one reason to stay immutable when you can. These are starting points, not quotes. You get a written scope and estimate after a first call.

## Related

- [Smart contract design patterns](/service/smart-contract-design-patterns) for access control, reentrancy, oracles and clones.
- [Upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts) for the trust trade-off.
- [Smart contract development](/service/smart-contract-development) for the full build service.
- [Smart contract security checklist](/tools/smart-contract-security-checklist) for pre-audit checks mapped to the OWASP Smart Contract Top 10.
- [Smart contract audit process](/process/smart-contract-audit-process) for what happens in an audit.
- [DAO governance design](/process/dao-governance-design) for proposal and voting design.
- [DeFi protocol security](/process/defi-protocol-security) for protocol-level risks.

## FAQ

### What are smart contract upgrade patterns?

Ways to change a deployed contract's logic while keeping its address and data: UUPS, transparent and beacon proxies, ERC-2535 diamonds, or staying immutable and migrating to a new contract. Each puts the upgrade right in a different place and carries different risks.

### Which upgrade pattern should I use?

For a single upgradeable contract, UUPS in most cases; transparent if you want upgrade code kept outside every implementation; a beacon for many identical instances; a diamond only past the contract size limit. If you do not need to change the logic after launch, stay immutable.

### What is the difference between UUPS and transparent proxies?

In UUPS the upgrade function lives in the implementation and your `_authorizeUpgrade` decides who may call it. In a transparent proxy it lives in the proxy and only its `ProxyAdmin` can call it. OpenZeppelin's documentation says transparent proxies cost more to deploy and that its recommendation is shifting towards UUPS.

### Why must I call _disableInitializers in the constructor?

Because otherwise anyone can call `initialize` on the implementation contract itself and become its owner. With UUPS that used to let an attacker destroy the implementation and break every proxy using it, as the 2021 OpenZeppelin advisory and the 2022 Wormhole report describe.

### What is a storage collision in an upgradeable contract?

Two pieces of code using the same storage slot for different things: a new version that inserts or retypes a variable, or a proxy that stores its admin where the implementation keeps its own data, as in the Audius exploit of July 2022. ERC-7201 namespaces and a layout validator prevent it.

### Do I still need storage gaps with OpenZeppelin 5.x?

Not for new code built on OpenZeppelin 5.x, which keeps its own state in ERC-7201 namespaces. Gaps still matter when you upgrade contracts that were deployed with OpenZeppelin 4.x layouts.

### How long should an upgrade timelock be?

Long enough for users to see a proposal, review it and exit, including any withdrawal queue. 48 hours is common advice, not a rule; nothing in Ethereum or OpenZeppelin requires a particular delay.

### What does address(0) as a timelock executor mean?

That anyone may execute a proposal once its delay has passed: `TimelockController` treats a role held by `address(0)` as open to all. Proposing and cancelling still need their roles.

### Can I make an upgradeable contract immutable later?

Yes, by removing the upgrade right: renounce ownership of the `ProxyAdmin` or beacon, or upgrade to a final version whose `_authorizeUpgrade` always reverts. Self-destructing the implementation does not do it; since EIP-6780 (March 2024) it does not even delete the code.

### How much does an upgradeable smart contract cost?

Our cost guide lists a staking contract from $18,000, a DAO governance suite from $50,000 and a lending protocol from $120,000, all including audit, and estimates that a proxy architecture typically adds 20–35%. These are starting points, not quotes. You get a written scope and estimate after a first call.

## Plan Your Upgrade Strategy

Tell us what your contracts hold, whether they are upgradeable today, who holds the upgrade keys and what you have promised users. A solution architect will go through the right pattern, the storage and initializer risks, and the governance to put around it before your audit.

**[Book a Free Strategy Call](/contact)**
