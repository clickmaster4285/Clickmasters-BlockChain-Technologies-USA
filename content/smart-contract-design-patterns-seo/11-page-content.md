<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service page (no nav item). Technical service page for teams designing or reviewing Solidity contracts. Sits beside /services/smart-contract-development (the build service), links down to /services/smart-contract-upgrade-patterns for upgrade depth, /tools/smart-contract-security-checklist for the pre-audit checklist and /process/smart-contract-audit-process for the audit itself.
SEO title: Smart Contract Design Patterns for Solidity | ClickMasters
Meta description: Smart contract design patterns for Solidity: access control, checks-effects-interactions, pull payments, proxies, clones, oracle guards and anti-patterns.
URL: /services/smart-contract-design-patterns
Breadcrumb: Home › Services › Smart Contract Design Patterns
Primary keyword: smart contract design patterns (secondary: solidity design patterns, solidity security patterns, checks-effects-interactions pattern, pull over push payments, access control pattern solidity, minimal proxy clone factory, oracle design pattern, smart contract anti-patterns, commit-reveal scheme)
Not targeted (owned elsewhere): "smart contract upgrade patterns" / UUPS vs transparent vs diamond decision (/services/smart-contract-upgrade-patterns; legacy /services/smart-contract-upgrade-patterns), "upgradeable vs immutable smart contracts" (/comparison/upgradeable-vs-immutable-smart-contracts), "smart contract security checklist" / OWASP Smart Contract Top 10 mapping (/tools/smart-contract-security-checklist), "smart contract audit process" (/process/smart-contract-audit-process), "smart contract development services/company" (/services/smart-contract-development), "smart contract development cost" (/cost/smart-contract-development-cost), "DeFi protocol security" (/process/defi-protocol-security), "smart contract vulnerabilities" list (/comparison/smart-contract-vulnerabilities), "hire Solidity developer" (/hire/hire-solidity-developer).
Company claims: approved "since 2022", "1,000+ projects", one project lead, client owns code/keys/data/accounts, independent audit of a frozen commit before launch, four ways to work, written scope and estimate after a first call. No clients or past projects claimed. Named products (Uniswap Permit2, Harvest, Parity) are public examples only; OpenZeppelin and Chainlink are listed partners (/partners). Price: labelled starting points copied from /cost/smart-contract-development-cost. Code samples compiled with solc 0.8.28 and OpenZeppelin Contracts 5.4.0; labelled illustrative, not tested or audited. External facts are dated and sourced (file 06).
-->

# Smart Contract Design Patterns: Access Control, Upgrades and Oracles

**Smart contract design patterns are reusable answers to problems every contract that holds value runs into: who may change it, how it pays out without being re-entered, how it is fixed or stopped, how it reads prices it cannot trust, and how it deploys many copies cheaply. This page sets out the patterns we use in Solidity with OpenZeppelin Contracts 5.x, when each one fits, the anti-patterns we remove, and short code sketches that compile. A pattern is not a substitute for an independent audit.**

**[Book a Free Strategy Call](/contact)** · [See all the patterns at a glance](#the-patterns-at-a-glance)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- Independent audit of a frozen commit before launch

> - **Who this is for:** protocol engineers, technical founders, CTOs and reviewers designing or checking EVM contracts before an audit.
> - **The short version:** restrict every privileged function and put a delay on the most powerful ones; update state before any external call; let people pull payments; decide on upgradeability deliberately and store state where upgrades cannot overwrite it; never price anything from a pool balance someone can move in one transaction.
> - **What this page is not:** a full vulnerability list or audit checklist. For that, use our [smart contract security checklist](/tools/smart-contract-security-checklist); for choosing between upgrade mechanisms in depth, see the [smart contract upgrade patterns guide](/services/smart-contract-upgrade-patterns).

---

## The Patterns at a Glance

| Pattern | The problem it solves | OpenZeppelin 5.x building block | When not to use it |
|---|---|---|---|
| Two-step ownership | Ownership sent to a mistyped address is lost for good | `Ownable2Step` (`transferOwnership` then `acceptOwnership`) | When several roles need different powers: use roles |
| Role-based access with a delayed admin | One key that can do everything | `AccessControl`, `AccessControlDefaultAdminRules`, `TimelockController` | A contract with no privileged functions at all |
| Checks-effects-interactions | An external call re-enters before state is updated | Code order, plus `ReentrancyGuard` | Never skipped; the guard is the backup, not the fix |
| Pull over push payments | One failing recipient blocks a whole payout | A balance ledger and a `claim()` function | Single, trusted recipients (e.g. your own treasury) |
| Pause (circuit breaker) | No way to stop an exploit in progress | `Pausable` with a separate guardian role | Contracts promised to users as unstoppable |
| Upgradeable proxy | Bugs or new features after launch | `UUPSUpgradeable`, `TransparentUpgradeableProxy`, `BeaconProxy`, ERC-7201 storage | Simple tokens and contracts users must be able to trust as fixed |
| Factory with minimal clones | Deploying many copies of the same contract is expensive | `Clones` (ERC-1167) | When each copy needs different code |
| Oracle guard | Stale, broken or manipulated prices | Your own checks around a feed (no OpenZeppelin module) | Never: every external price needs guards |
| Commit-reveal | Others see and copy a choice before it is final | Hash commitment and a reveal window | When the value must stay secret forever (use off-chain or encryption) |
| Tokenized vault | Every yield product invents its own share maths | `ERC4626` with a decimals offset | Assets that are not a single ERC-20 |
| Signed approvals | Users need two transactions to approve and spend | `ERC20Permit` (EIP-2612); Uniswap's Permit2 for other tokens | Flows where a stolen signature would be worse than an extra click |

## Three Incidents Behind Today's Patterns

These are public, dated incidents; we were not involved in any of them. Each one is why a pattern on this page exists.

| Incident | What happened | The pattern it taught |
|---|---|---|
| The DAO, 17 June 2016 | An attacker called The DAO's split function recursively, before the contract updated its balances, and drained over 3.6 million ETH ([Ethereum Foundation, 17 June 2016](https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability); [ethereum.org history](https://ethereum.org/en/history/)). Ethereum hard-forked on 20 July 2016 to return the funds; the chain that did not fork became Ethereum Classic | Checks-effects-interactions and reentrancy guards |
| Parity multi-sig library, 6 November 2017 | The shared library behind Parity multi-sig wallets deployed after 20 July 2017 had never been initialised. A user called its init function, became its owner and then called its kill function, which self-destructed the library. Parity's post-mortem reports 513,774.16 ETH frozen in 587 wallets ([GitHub issue #6995](https://github.com/openethereum/parity-ethereum/issues/6995); [Parity post-mortem](https://medium.com/paritytech/a-postmortem-on-the-parity-multi-sig-library-self-destruct-63daca3a4cf7)) | Lock the initialiser of every implementation; never let shared logic be destroyed |
| Harvest Finance, 26 October 2020 | Harvest's stablecoin vaults priced deposits and withdrawals from the Curve Y pool. An attacker used a flash loan to move that pool's price, deposited and withdrew at the skewed prices, and repeated it many times; Harvest's post-mortem reports about 13 million USDC and 11 million USDT moved out ([Harvest post-mortem](https://medium.com/harvest-finance/harvest-flashloan-economic-attack-post-mortem-3cf900d65217); [The Block, 26 October 2020](https://www.theblock.co/post/82292/defi-protocol-harvest-finance-exploited)) | Never price from a spot pool balance; use a guarded oracle |

## Access Control: Ownable2Step, Roles and a Timelocked Admin

Most losses that are not logic bugs are key or permission failures. The design questions come before the code: which functions are privileged, who holds each power, and how fast each power can act.

- **One owner, two steps.** `Ownable2Step` makes a new owner accept before the transfer completes, so a typo cannot hand the contract to an address nobody controls.
- **Roles, not one key.** `AccessControl` splits powers: a pauser who can stop things fast, an operator who runs day-to-day functions, an admin who changes parameters. Each role is granted to a different holder.
- **A delay on the most powerful role.** `AccessControlDefaultAdminRules` makes any change of the top admin wait for a set delay and go through two steps. Parameter changes and upgrades go through a `TimelockController`, so users can see a change coming and leave before it takes effect.
- **Multisig holders.** The admin and proposer roles sit with a multisig, not a single person's wallet. Who signs, and how keys are stored and rotated, is written down before launch.
- **Never `tx.origin`.** The Solidity documentation says never to use `tx.origin` for authorization: a malicious contract the owner calls can act with the owner's `tx.origin`. Check `msg.sender`.

Fast to stop, slow to change: the guardian who can pause should not be able to unpause, upgrade or move funds.

## Checks-Effects-Interactions, Reentrancy Guards and Pull Payments

Any call to another contract, including sending ETH, hands control to code you do not own. That code can call back into your contract before your function has finished. Three patterns stop this from mattering:

1. **Checks-effects-interactions.** Check the inputs and permissions, then update your own state, and make the external call last. The Solidity documentation puts it plainly: interaction with other contracts should be the very last step in any function.
2. **A reentrancy guard as the backup.** OpenZeppelin's `ReentrancyGuard` (or `ReentrancyGuardTransient` on chains with EIP-1153 transient storage, which Ethereum added in the Dencun upgrade of 13 March 2024) blocks a second entry into guarded functions. It also covers cross-function reentrancy that ordering alone can miss. Do not use `require(msg.sender == tx.origin)` as a guard: EIP-7702 (Pectra, 7 May 2025) lists that style of check among the things it breaks.
3. **Pull over push.** Instead of sending payments to a list of addresses, record what each address is owed and let each one claim. A recipient that reverts or runs out of gas then only blocks itself, and the loop that records balances makes no external calls.

### A reward pool that uses four patterns at once

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {AccessControlDefaultAdminRules} from "@openzeppelin/contracts/access/extensions/AccessControlDefaultAdminRules.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// Illustrative sketch, not tested or audited. Roles with a delayed admin
/// handover, a pause switch, pull payments and checks-effects-interactions.
contract RewardPool is AccessControlDefaultAdminRules, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant DISTRIBUTOR_ROLE = keccak256("DISTRIBUTOR_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    IERC20 public immutable token;
    mapping(address => uint256) public owed;
    uint256 public totalOwed;

    error NothingToClaim();
    error Underfunded();

    event Credited(address indexed account, uint256 amount);
    event Claimed(address indexed account, uint256 amount);

    // admin = a multisig or timelock; any change of admin waits 3 days
    constructor(IERC20 token_, address admin) AccessControlDefaultAdminRules(3 days, admin) {
        token = token_;
    }

    // Push to a ledger, not to wallets: no external calls in the loop.
    // The caller batches; the batch size is bounded by calldata, not storage.
    function credit(address[] calldata accounts, uint256[] calldata amounts)
        external
        onlyRole(DISTRIBUTOR_ROLE)
    {
        uint256 added;
        for (uint256 i = 0; i < accounts.length; ++i) {
            owed[accounts[i]] += amounts[i];
            added += amounts[i];
            emit Credited(accounts[i], amounts[i]);
        }
        totalOwed += added;
        if (token.balanceOf(address(this)) < totalOwed) revert Underfunded();
    }

    // Each account pulls its own payment.
    function claim() external nonReentrant whenNotPaused {
        uint256 amount = owed[msg.sender];          // checks
        if (amount == 0) revert NothingToClaim();
        owed[msg.sender] = 0;                       // effects
        totalOwed -= amount;
        token.safeTransfer(msg.sender, amount);     // interactions, last
        emit Claimed(msg.sender, amount);
    }

    function pause() external onlyRole(PAUSER_ROLE) { _pause(); }          // fast: guardian
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) { _unpause(); } // slow: admin
}
```

The credit function is bounded by what the caller passes in, not by a list that grows in storage, and it refuses to promise more than the contract holds. The guardian can pause claims quickly; only the delayed admin can unpause. The sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## Pausable Contracts and Circuit Breakers

A pause is the difference between losing some funds and losing all of them while a fix is prepared. Design it with three rules:

- **Pause what moves value, not exits you have promised.** You can pause deposits, borrowing and trading but leave withdrawals open, or pause withdrawals only for a short, documented window. Decide this with the people who will explain it to users.
- **Separate the powers.** A guardian role (a small multisig or a monitoring service's key) can pause; only the timelocked admin can unpause or change anything.
- **Automatic breakers where limits are clear.** Caps per transaction or per day, and a stop when an oracle fails its checks, act without waiting for a person.

A pause is also a promise: if a contract is marketed as unstoppable, it should not have one, and if it has one, users should know who holds it.

## Upgradeability: Proxies or Immutable Contracts

An upgradeable contract keeps its address and storage in a proxy and runs logic from a separate implementation contract that can be replaced. That lets you fix bugs, and it lets whoever controls upgrades change the rules. Choose it deliberately:

| Option | How upgrades work | Fits | Watch out for |
|---|---|---|---|
| Immutable (no proxy) | They do not; you deploy a new version and users move | Tokens, simple vaults, anything users must trust as fixed | Bugs are permanent; plan a migration path |
| UUPS proxy (ERC-1822 idea, ERC-1967 slots) | Upgrade function lives in the implementation (`UUPSUpgradeable`, `_authorizeUpgrade`) | Most new upgradeable contracts | Every new implementation must keep a working, access-checked `_authorizeUpgrade`, or upgrades are lost or open to anyone |
| Transparent proxy | Upgrade function lives in the proxy; in OpenZeppelin 5.x each proxy deploys its own `ProxyAdmin` | Teams that want upgrade logic outside the implementation | More expensive to deploy than UUPS; the admin cannot use the app through the proxy |
| Beacon proxy | Many proxies read their implementation from one `UpgradeableBeacon` | Many identical instances upgraded together | One beacon upgrade changes every instance at once |
| Diamond (ERC-2535) | Functions routed to many facets | Systems past the contract size limit | Much harder to review and audit |

Three rules hold for every proxy:

- **Lock the implementation.** Call `_disableInitializers()` in the implementation's constructor, so nobody can initialise and take over the logic contract itself: the Parity library lesson.
- **Namespace the storage.** ERC-7201 (Final) puts each module's state in a struct at a slot derived from a name, so new versions and new parent contracts cannot overwrite each other's variables. OpenZeppelin 5.x uses it for its own upgradeable modules.
- **Put upgrades behind a timelock and a multisig.** Users then see an upgrade before it runs. On Ethereum, `SELFDESTRUCT` no longer deletes code except in the transaction that created the contract (EIP-6780, Dencun, March 2024), but logic that can be swapped can still be swapped for something harmful.

For the full decision between these options, including gas and governance trade-offs, use our [smart contract upgrade patterns guide](/services/smart-contract-upgrade-patterns) and the [upgradeable vs immutable comparison](/comparison/upgradeable-vs-immutable-smart-contracts).

### A UUPS implementation with namespaced storage

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Initializable} from "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";

/// Illustrative sketch, not tested or audited. A UUPS implementation that
/// keeps its state in an ERC-7201 namespace and locks its own initializer.
contract VaultV1 is Initializable, UUPSUpgradeable {
    /// @custom:storage-location erc7201:example.vault.main
    struct VaultStorage {
        address upgrader; // in production: a timelock, not a person
        uint256 totalDeposits;
    }

    // keccak256(abi.encode(uint256(keccak256("example.vault.main")) - 1)) & ~bytes32(uint256(0xff))
    bytes32 private constant VAULT_STORAGE =
        keccak256(abi.encode(uint256(keccak256("example.vault.main")) - 1)) & ~bytes32(uint256(0xff));

    error NotUpgrader();

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers(); // nobody can take over the implementation itself
    }

    function initialize(address upgrader) external initializer {
        _s().upgrader = upgrader;
    }

    function _s() private pure returns (VaultStorage storage $) {
        bytes32 slot = VAULT_STORAGE;
        assembly { $.slot := slot }
    }

    function _authorizeUpgrade(address) internal view override {
        if (msg.sender != _s().upgrader) revert NotUpgrader();
    }
}
```

The upgrader here is a single address to keep the sketch short; in production it is a timelock controlled by a multisig. It compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0 (non-upgradeable package); it is illustrative, not tested or audited.

## Factories and Minimal Proxy Clones (ERC-1167)

When a product needs one contract per user, pool, fund or collection, deploying the full code each time is wasteful. ERC-1167 (Final) defines a minimal proxy: a tiny contract that forwards every call to one shared implementation. OpenZeppelin's `Clones` library deploys them, optionally at an address you can predict in advance.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {Clones} from "@openzeppelin/contracts/proxy/Clones.sol";

interface IPool {
    function initialize(address owner) external;
}

/// Illustrative sketch, not tested or audited. Deploys ERC-1167 minimal
/// clones of one audited implementation, initialised in the same call.
contract PoolFactory {
    address public immutable implementation;
    event PoolCreated(address indexed pool, address indexed owner);

    constructor(address implementation_) {
        implementation = implementation_;
    }

    function createPool(bytes32 salt) external returns (address pool) {
        // salt bound to the caller, so nobody can front-run the address
        pool = Clones.cloneDeterministic(implementation, keccak256(abi.encode(msg.sender, salt)));
        IPool(pool).initialize(msg.sender); // never leave a clone uninitialised
        emit PoolCreated(pool, msg.sender);
    }

    function predict(address owner, bytes32 salt) external view returns (address) {
        return Clones.predictDeterministicAddress(implementation, keccak256(abi.encode(owner, salt)));
    }
}
```

Two rules: initialise each clone in the same transaction that creates it, so nobody else can initialise it first, and lock the implementation's own initialiser. Clones are not upgradeable; if every instance must be upgraded together, use a beacon instead. Illustrative, not tested or audited; compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0.

## Oracle Patterns: Push Feeds, Staleness Checks and TWAPs

A contract cannot see the outside world, so every price is something it has to trust. The oracle design decides how much.

| Source | How it works | Main risk | Guard |
|---|---|---|---|
| Spot price from a pool's balances | Reads a DEX pool's current reserves | Moved within one transaction by a flash loan | **Do not use for pricing.** This is the Harvest pattern |
| Time-weighted average price (TWAP) | Average of a pool's price over a window | Thin pools can still be moved over the window; lags fast markets | Deep pools only, a long enough window, compared against a second source |
| Push feed (e.g. Chainlink Data Feeds) | An oracle network writes updates on a deviation threshold or heartbeat | Stale or halted updates; feed paused on an L2 when the sequencer is down | Check `updatedAt` against the feed's heartbeat, reject zero or negative answers, check the L2 sequencer uptime feed |
| Pull feed (signed price reports) | The user or keeper submits a signed price with the transaction | Old reports replayed; signer trust | Check the report's timestamp and signers on-chain |

Chainlink's documentation tells consumers to check the timestamp of the latest answer and to pause or switch mode when a feed is not updated within its heartbeat ([Chainlink Data Feeds](https://docs.chain.link/data-feeds); [L2 Sequencer Uptime Feeds](https://docs.chain.link/data-feeds/l2-sequencer-feeds)). Each feed's heartbeat differs, so the limit is set per feed, not as one default.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface AggregatorV3Interface {
    function decimals() external view returns (uint8);
    function latestRoundData()
        external
        view
        returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound);
}

/// Illustrative sketch, not tested or audited. Reads a push oracle and
/// refuses stale or nonsensical answers instead of using them.
contract PriceReader {
    AggregatorV3Interface public immutable feed;
    uint256 public immutable maxAge; // set from the feed's published heartbeat

    error StalePrice(uint256 updatedAt);
    error BadPrice(int256 answer);

    constructor(AggregatorV3Interface feed_, uint256 maxAge_) {
        feed = feed_;
        maxAge = maxAge_;
    }

    function price() public view returns (uint256 value, uint8 decimals) {
        (, int256 answer, , uint256 updatedAt, ) = feed.latestRoundData();
        if (answer <= 0) revert BadPrice(answer);
        if (updatedAt == 0 || block.timestamp - updatedAt > maxAge) revert StalePrice(updatedAt);
        return (uint256(answer), feed.decimals());
    }
}
```

When the reader reverts, the protocol should fall into a safe mode (pause new borrowing, allow repayments) rather than fail every function. Illustrative, not tested or audited; compiles with Solidity 0.8.28. Chainlink is our default oracle network and one of the partners listed on our partners page.

## Commit-Reveal for Sealed Bids and Fair Choices

Everything sent to a public chain is visible in the mempool before it is mined, so a bid, a vote or a game move can be copied or front-run. Commit-reveal splits the action in two: users first send a hash of their choice plus a secret, and reveal both after the commit window closes.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/// Illustrative sketch, not tested or audited. Sealed bids: commit a hash
/// first, reveal the bid after the commit window closes.
contract SealedBids {
    uint64 public immutable commitEnd;
    uint64 public immutable revealEnd;
    mapping(address => bytes32) public commitments;
    mapping(address => uint256) public revealed;

    error WrongPhase();
    error BadReveal();

    constructor(uint64 commitSeconds, uint64 revealSeconds) {
        commitEnd = uint64(block.timestamp) + commitSeconds;
        revealEnd = commitEnd + revealSeconds;
    }

    // commitment = keccak256(abi.encode(bidder, amount, secret)), made off-chain
    function commit(bytes32 commitment) external {
        if (block.timestamp >= commitEnd) revert WrongPhase();
        commitments[msg.sender] = commitment;
    }

    function reveal(uint256 amount, bytes32 secret) external {
        if (block.timestamp < commitEnd || block.timestamp >= revealEnd) revert WrongPhase();
        if (keccak256(abi.encode(msg.sender, amount, secret)) != commitments[msg.sender]) revert BadReveal();
        delete commitments[msg.sender];
        revealed[msg.sender] = amount;
    }
}
```

Binding the bidder's address into the hash stops someone from copying another user's commitment. Plan for people who never reveal (forfeit a deposit, or treat them as no bid). Commit-reveal is not a source of randomness on its own: the last person to reveal can still choose not to. Illustrative, not tested or audited; compiles with Solidity 0.8.28.

## Token Patterns: ERC-4626 Vaults, Permit and Permit2

**ERC-4626 tokenized vaults (Final).** One interface for deposit, withdraw, mint, redeem and share pricing, so wallets and other protocols can integrate any vault the same way. The standard says rounding should favour the vault over its users. The known risk is the first-depositor "donation" or inflation attack, where an attacker donates assets to an almost empty vault to round the next depositor's shares down to nothing. OpenZeppelin's `ERC4626` adds virtual shares through a decimals offset to make that attack unprofitable:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC4626} from "@openzeppelin/contracts/token/ERC20/extensions/ERC4626.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// Illustrative sketch, not tested or audited. An ERC-4626 vault with a
/// decimals offset, which makes the first-depositor "donation" attack unprofitable.
contract SimpleVault is ERC4626 {
    constructor(IERC20 asset_) ERC20("Example Vault Share", "eSHARE") ERC4626(asset_) {}

    function _decimalsOffset() internal pure override returns (uint8) {
        return 6;
    }
}
```

**EIP-2612 permit (Final).** Lets a holder approve spending with a signature instead of a transaction. The standard itself warns that anyone can submit the permit before the intended party, so a contract that calls `permit` then `transferFrom` must not fail just because the permit was already used. Signatures also need a deadline and the right domain (chain and contract), which `ERC20Permit` builds in.
**Permit2.** A separate Uniswap contract that gives signature-based approvals to any ERC-20, including tokens that will never support EIP-2612, after a one-time standard approval to Permit2 itself. It offers one-off signature transfers and time-limited allowances ([Uniswap Permit2 overview](https://developers.uniswap.org/docs/protocols/permit2/overview)). We name it as a common example; we have no relationship with Uniswap.

The vault sketch compiles with Solidity 0.8.28 and OpenZeppelin Contracts 5.4.0; it is illustrative, not tested or audited.

## Anti-Patterns We Remove

| Anti-pattern | Why it fails | What replaces it |
|---|---|---|
| `tx.origin` for authorization | A contract the owner calls can act with the owner's `tx.origin` | `msg.sender` checks with `Ownable2Step` or roles |
| `msg.sender == tx.origin` as a reentrancy or "no contracts" guard | Broken by design since EIP-7702 (May 2025) | `ReentrancyGuard`; do not try to block contracts |
| Loops over a list that grows in storage | Once the list is long enough the function costs more gas than a block allows and stops working | Pagination, per-user claims, or bounded batches |
| Pushing payments in a loop | One reverting or gas-heavy recipient blocks everyone | Pull payments |
| Spot price from a pool's reserves | Moved within one transaction | Guarded push or pull feed, or a TWAP from a deep pool |
| Implementation or clone left uninitialised | Anyone can initialise it and take control | `_disableInitializers()` in the constructor; initialise clones at creation |
| One externally owned key holds every power | One leak or loss ends the protocol | Roles, a multisig and a timelock |
| Unchecked low-level calls and token returns | A failed call or a token that returns `false` goes unnoticed | Check the return value; `SafeERC20` for tokens |
| Upgradeable storage added in the middle of the layout | Variables overwrite each other after an upgrade | ERC-7201 namespaced storage and storage-layout checks in CI |

## Mistakes We Correct

These are problems we are often asked to fix:

- **Examples that do not compile.** Access control samples call `_pause()` without inheriting `Pausable`, and pause samples use `AccessControl` without importing it. Every sample on this page is compiled against a pinned compiler and library.
- **A pause nobody could use.** Pause code that never grants the pauser or admin role leaves no one able to pause or unpause. Role grants belong in the constructor or initialiser, and tests should prove each role can act.
- **Promises a contract cannot keep.** A reward distributor that can credit more than the contract holds will eventually fail to pay. Credits should check solvency.
- **Upgradeable contracts without a locked implementation.** UUPS implementations without `_disableInitializers()` can be initialised by anyone, and sequential storage is sometimes mislabelled a "fixed slot". Use ERC-7201 namespaced storage.
- **Patterns copied without the reason.** A guard added to one function but not the function it can be re-entered through; a pause added with no plan for who holds it. We write down why each pattern is there.

## Who Does What

| Task | Us | You |
|---|---|---|
| Choosing patterns, writing the specification and the contracts | We propose and build | You approve the trade-offs (upgradeable or not, what can be paused) |
| Role holders, multisig signers, timelock delays | We design the setup and the scripts | You choose the people and hold the keys |
| Oracle choice and limits | We integrate and test failure modes | You approve the providers and the safe-mode behaviour |
| Tests, fuzzing, invariant tests and pre-audit checklist | We build and run them | You review the results |
| Independent audit of a frozen commit | We prepare the code and fix findings | You choose and pay the audit firm |
| Monitoring and incident response after launch | We set up alerts and runbooks | You decide who acts and when |

## How We Build It

You talk to one project lead from first call to launch and after. We work in four ways:

- **Full build:** contracts designed around the right patterns from the start, tested and taken through an independent audit.
- **Team extension:** our engineers join your team to design or review patterns in your codebase.
- **Architecture only:** a written design (roles, upgrade path, oracle guards, payment flows) for your team to build.
- **Takeover or rescue:** we review contracts written by another team, starting with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review, then fix, migrate or harden them.

How an engagement runs:

1. **Discovery:** what the contracts hold, who controls what, which chains, which outside contracts and price sources they depend on.
2. **Design:** each privileged function, its role and delay; upgradeable or not; payment flows; oracle sources and safe modes; written down before code.
3. **Build:** contracts on current OpenZeppelin Contracts, with every pattern traceable to the design.
4. **Testing:** unit, fuzz and invariant tests, attack tests for reentrancy and price manipulation, and our [security checklist](/tools/smart-contract-security-checklist) before the audit; see [blockchain QA and testing](/services/blockchain-qa-testing-strategy).
5. **Audit and launch:** contracts are independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process). Roles are handed to your multisig and timelock at deployment.
6. **After launch:** monitoring, upgrades through the timelock and incident runbooks; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the contracts and admin keys, and the data throughout.

## Cost

Our [smart contract development cost guide](/cost/smart-contract-development-cost) lists a standard ERC-20 token from $10,000 (published range $10,000–$22,000 including audit), a staking contract from $18,000 ($18,000–$40,000 including audit) and a DAO governance suite from $50,000 ($50,000–$110,000 including audit). Applying these patterns is part of that work, not an extra line. These are starting points, not quotes. You get a written scope and estimate after a first call.

## Related

- [Smart contract development](/services/smart-contract-development) for the full build service.
- [Smart contract upgrade patterns guide](/services/smart-contract-upgrade-patterns) for choosing an upgrade mechanism.
- [Upgradeable vs immutable smart contracts](/comparison/upgradeable-vs-immutable-smart-contracts) for the trust trade-off.
- [Smart contract security checklist](/tools/smart-contract-security-checklist) for 60 checks mapped to the OWASP Smart Contract Top 10.
- [Smart contract audit process](/process/smart-contract-audit-process) for what happens in an audit.
- [Solidity access control](/blogs/solidity-access-control) for role hierarchies, privilege escalation and permission tests in more depth.
- [DeFi protocol security](/process/defi-protocol-security) for protocol-level risks such as liquidations and flash loans.
- [DeFi development company](/services/defi-development-company) for lending, AMM and vault products.

## FAQ

### What are smart contract design patterns?

Reusable solutions to problems most contracts that hold value share: access control, safe external calls, payments, pausing, upgrades, cheap deployment of copies, oracle reads and token approvals. In Solidity most are built from OpenZeppelin Contracts modules plus the order in which code is written.

### What is the checks-effects-interactions pattern?

A rule for ordering a function: check inputs and permissions first, then update the contract's own state, and make external calls last. If the called contract re-enters, it sees the updated state, which is what would have stopped The DAO attack in 2016.

### Do I still need a reentrancy guard if I follow checks-effects-interactions?

Usually yes, for functions that move value. The guard blocks re-entry across functions and catches ordering mistakes. It is a backup, not a replacement for the right order.

### What is the pull over push pattern?

Instead of sending payments to many addresses in one transaction, the contract records what each address is owed and each recipient claims it. One recipient that reverts or uses too much gas then cannot block everyone else.

### Should my smart contract be upgradeable?

Only if you need to fix or extend it after launch and your users accept that someone can change it. Simple tokens are usually immutable. If you choose a proxy, lock the implementation, use namespaced storage and put upgrades behind a timelock and multisig. Our upgrade patterns guide compares the options.

### What is the difference between UUPS and transparent proxies?

In UUPS the upgrade function lives in the implementation contract; in a transparent proxy it lives in the proxy, managed by a `ProxyAdmin`. UUPS proxies are cheaper to deploy, but every new implementation must keep a working, access-checked upgrade function, or the contract can no longer be upgraded safely.

### What is ERC-7201 namespaced storage?

A final Ethereum standard that places a contract module's state in a struct at a storage slot derived from a name. It stops variables in different modules or versions from overwriting each other, which matters most for upgradeable contracts.

### How should a smart contract read prices safely?

From a guarded oracle, never from a pool's current reserves. Check the answer's timestamp against the feed's heartbeat, reject zero or negative values, check the L2 sequencer feed on rollups, and define a safe mode when the price fails these checks.

### Why should I not use tx.origin?

Because a contract the owner interacts with can act with the owner's `tx.origin`, so a `tx.origin` check can be passed by a malicious contract. The Solidity documentation says never to use it for authorization; check `msg.sender`.

### How much does it cost to build contracts with these patterns?

Our cost guide lists a standard ERC-20 token from $10,000, a staking contract from $18,000 and a DAO governance suite from $50,000, all including audit. These are starting points, not quotes. You get a written scope and estimate after a first call.

## Review Your Contract Design

Tell us what your contracts hold, who controls them today, whether they are upgradeable and which price sources they use. A solution architect will go through the patterns that apply, the ones that are missing and the anti-patterns to remove before your audit.

**[Book a Free Strategy Call](/contact)**
