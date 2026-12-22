# Smart Contract Testing Before Deployment: A Worked Test Plan From Specification to Mainnet

A token vesting contract passes all of its unit tests. Its tests also pass on a local chain with a mock token. Then it is pointed at USDT on Ethereum mainnet, and the first `release()` call reverts, because USDT's `transfer` does not return the boolean the contract expects. In a second version of the same contract, a one-word change to the refund calculation lets the owner take back tokens the beneficiary had already earned. A token-conservation check still passes. Only a solvency check fails.

Both failures are real results from the example in this guide, and both were caught before deployment by a different kind of test. That is the practical case for smart contract testing as a plan rather than a single suite: each technique proves something specific, and each misses something the next one catches. This article walks through one contract from specification to release decision: unit tests, fuzz tests, invariant tests, static analysis, a mainnet fork test, a tested deployment script, regression tests, and mutation testing to check the tests themselves.

It is written for technical founders, CTOs and engineering leads preparing contracts for production. The code is Solidity with forge-std's test syntax. We ran every test in this article with Hardhat 3.25 (solc 0.8.28 and forge-std 1.9.7) and the static analysis with Slither 0.11.6 on 22 December 2026, including the failing runs we describe. For a comparison of the frameworks themselves, see our [Hardhat vs Foundry guide](/comparison/hardhat-vs-foundry). For the full range of techniques and how we apply them on client projects, see our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy).

## What Smart Contract Testing Has to Prove Before Deployment

Ethereum's developer documentation calls testing before mainnet "a minimum requirement for security" ([ethereum.org](https://ethereum.org/en/developers/docs/smart-contracts/testing/)), because deployed code is hard or impossible to change. What a test suite has to prove is narrower than "the contract works":

1. **Every rule in the specification holds** for the inputs and sequences an attacker or ordinary user can produce.
2. **The contract works with the real systems it touches:** tokens, oracles, other protocols and the chain's own behaviour.
3. **What gets deployed is what was tested:** the same bytecode, constructor arguments, roles and funding.
4. **A fixed bug stays fixed** in every later version.
5. **The tests themselves would notice a bug** if one were introduced.

Coverage percentages and "all tests passing" answer none of these on their own. Each step below answers one of them.

## The Example: A Linear Vesting Contract

The contract releases tokens to a beneficiary linearly over a set duration, after a cliff. The owner can revoke once: unvested tokens go back to the owner, and tokens that have already vested stay claimable by the beneficiary.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract LinearVesting {
    IERC20 public immutable token;
    address public immutable beneficiary;
    address public immutable owner;
    uint64 public immutable start;
    uint64 public immutable cliff;
    uint64 public immutable duration;
    uint256 public immutable total;

    uint256 public released;
    bool public revoked;
    uint256 public vestedAtRevoke;

    error BadSchedule();
    error NotOwner();
    error AlreadyRevoked();
    error NothingToRelease();
    error TransferFailed();

    constructor(IERC20 token_, address beneficiary_, uint64 start_, uint64 cliffSeconds, uint64 duration_, uint256 total_) {
        if (beneficiary_ == address(0) || duration_ == 0 || cliffSeconds > duration_) revert BadSchedule();
        token = token_;
        beneficiary = beneficiary_;
        owner = msg.sender;
        start = start_;
        cliff = start_ + cliffSeconds;
        duration = duration_;
        total = total_;
    }

    function vestedAmount(uint64 t) public view returns (uint256) {
        if (revoked) return vestedAtRevoke;
        if (t < cliff) return 0;
        if (t >= start + duration) return total;
        return (total * (t - start)) / duration;
    }

    function releasable() public view returns (uint256) {
        return vestedAmount(uint64(block.timestamp)) - released;
    }

    function release() external {
        uint256 amount = releasable();
        if (amount == 0) revert NothingToRelease();
        released += amount;
        _safeTransfer(beneficiary, amount);
    }

    function revoke() external {
        if (msg.sender != owner) revert NotOwner();
        if (revoked) revert AlreadyRevoked();
        uint256 vested = vestedAmount(uint64(block.timestamp));
        vestedAtRevoke = vested;
        revoked = true;
        uint256 refund = total - vested;
        if (refund > 0) _safeTransfer(owner, refund);
    }

    // Accepts tokens that return true and tokens that return nothing (such as USDT).
    // In production, prefer OpenZeppelin's SafeERC20.
    function _safeTransfer(address to, uint256 amount) private {
        (bool ok, bytes memory data) = address(token).call(abi.encodeCall(IERC20.transfer, (to, amount)));
        if (!ok || (data.length == 0 && address(token).code.length == 0) || (data.length != 0 && !abi.decode(data, (bool)))) {
            revert TransferFailed();
        }
    }
}
```

This is an illustrative contract written for this guide, not audited code and not a client project. It is small enough to read in a minute and still has the features that make testing hard: time, a one-way state change, external token calls and an owner role.

## Step 1: Turn the Specification Into Testable Properties

Tests written straight from code tend to confirm what the code does. Tests written from the specification check what it should do. Before writing any test, list the rules and decide which technique can check each one.

| Rule from the specification | Property to test | Best technique |
|---|---|---|
| Nothing is releasable before the cliff | `releasable() == 0` for any time before `cliff` | Unit test at the boundary, plus fuzzing |
| At the cliff, the time-proportional amount is releasable | At `start + cliff`, releasable equals `total × cliff ÷ duration` | Unit test at the exact timestamp |
| Everything is releasable at the end | After `start + duration`, the beneficiary can receive `total` | Unit test, plus fuzzing beyond the end |
| Vesting never goes backwards | `vestedAmount(t1) ≤ vestedAmount(t2)` when `t1 ≤ t2` | Fuzz test |
| Only the owner can revoke, and only once | Other callers and second calls revert | Unit tests (negative cases) |
| Revoking never takes vested tokens | After revoke, the contract still holds what the beneficiary can release | Invariant test over call sequences |
| No tokens are created or lost | Contract balance + released + refunded = total | Invariant test |
| It works with the tokens it will really hold | Release succeeds with the production token | Mainnet fork test |
| The deployment matches the plan | Deployed schedule and funding equal the configuration | Deployment script test |

The right-hand column is the test plan. Writing it down also exposes gaps early: if a rule has no technique that can check it, either the rule is vague or a test is missing.

## Step 2: Unit Tests for Rules and Boundaries

Unit tests check the cases someone thought of. Their main value in smart contracts is at boundaries and in negative cases, which ethereum.org's guidance singles out: write tests "that check if a function fails for the wrong inputs" ([ethereum.org](https://ethereum.org/en/developers/docs/smart-contracts/testing/)).

```solidity
contract LinearVestingUnitTest is Test {
    TestToken token;
    LinearVesting vesting;
    address beneficiary = makeAddr("beneficiary");
    uint64 constant START = 1_700_000_000;
    uint64 constant CLIFF = 90 days;
    uint64 constant DURATION = 360 days;
    uint256 constant TOTAL = 1_000_000e18;

    function setUp() public {
        token = new TestToken();
        vesting = new LinearVesting(IERC20(address(token)), beneficiary, START, CLIFF, DURATION, TOTAL);
        token.mint(address(vesting), TOTAL);
    }

    function test_nothingVestsBeforeCliff() public {
        vm.warp(START + CLIFF - 1);
        assertEq(vesting.releasable(), 0);
        vm.expectRevert(LinearVesting.NothingToRelease.selector);
        vesting.release();
    }

    function test_cliffReleasesAccruedAmount() public {
        vm.warp(START + CLIFF);
        assertEq(vesting.releasable(), TOTAL / 4); // 90 of 360 days
    }

    function test_onlyOwnerCanRevoke() public {
        vm.prank(beneficiary);
        vm.expectRevert(LinearVesting.NotOwner.selector);
        vesting.revoke();
    }

    function test_rejectsCliffLongerThanDuration() public {
        vm.expectRevert(LinearVesting.BadSchedule.selector);
        new LinearVesting(IERC20(address(token)), beneficiary, START, DURATION + 1, DURATION, TOTAL);
    }
}
```

Two details matter more than the number of tests. The cliff is tested one second before and exactly at the boundary, because off-by-one errors in time comparisons are among the easiest bugs to write and the hardest to spot in review. And reverts are checked against the specific custom error, not just "it reverted", so a test cannot pass because the call failed for an unrelated reason.

## Step 3: Fuzz Tests for Input Ranges

A fuzz test takes parameters, and the framework calls it many times with generated values. Foundry runs 256 inputs per fuzz test by default ([Foundry](https://getfoundry.sh/forge/testing)); we set 1,000 for this contract. Use `bound()` to keep inputs in a meaningful range rather than `vm.assume()`, which discards inputs and can leave too few useful runs; Foundry's invariant guide recommends `bound()` over `vm.assume()` ([Foundry invariant guide](https://getfoundry.sh/guides/invariant-testing)).

```solidity
function testFuzz_vestedNeverDecreases(uint64 t1, uint64 t2) public view {
    t1 = uint64(bound(t1, START, START + 2 * DURATION));
    t2 = uint64(bound(t2, t1, START + 2 * DURATION));
    assertLe(vesting.vestedAmount(t1), vesting.vestedAmount(t2));
}

function testFuzz_releaseNeverExceedsTotal(uint64 elapsed) public {
    vm.warp(START + bound(elapsed, CLIFF, 3 * DURATION));
    vesting.release();
    assertLe(token.balanceOf(beneficiary), TOTAL);
    assertEq(vesting.releasable(), 0);
}
```

Fuzz tests check one call at a time with random inputs. They would not find a bug that needs a particular sequence of calls, such as revoking after some time has passed. That needs the next step.

## Step 4: Invariant Tests for Call Sequences

Invariant testing, also called stateful fuzzing, runs "random sequences of function calls and checks invariants after each call" ([Foundry invariant guide](https://getfoundry.sh/guides/invariant-testing)). A handler contract defines the actions the fuzzer may take, so the sequences stay realistic: time moves forward, release is only called when something is releasable, and revoke is called by the owner.

```solidity
contract VestingHandler is Test {
    LinearVesting public vesting;

    constructor(LinearVesting v) {
        vesting = v;
    }

    function warp(uint256 secondsForward) external {
        vm.warp(block.timestamp + bound(secondsForward, 1, 60 days));
    }

    function release() external {
        if (vesting.releasable() > 0) vesting.release();
    }

    function revoke() external {
        if (!vesting.revoked()) {
            vm.prank(vesting.owner());
            vesting.revoke();
        }
    }
}

contract LinearVestingInvariantTest is Test {
    TestToken token;
    LinearVesting vesting;
    VestingHandler handler;
    address beneficiary = makeAddr("beneficiary");
    address treasury = makeAddr("treasury");
    uint256 constant TOTAL = 1_000_000e18;

    function setUp() public {
        token = new TestToken();
        vm.prank(treasury); // the treasury deploys, so it is the owner that receives refunds
        vesting = new LinearVesting(IERC20(address(token)), beneficiary, uint64(block.timestamp), 30 days, 365 days, TOTAL);
        token.mint(address(vesting), TOTAL);
        handler = new VestingHandler(vesting);
        targetContract(address(handler));
    }

    // Every token is in exactly one place: still in the contract, released, or refunded.
    function invariant_tokensConserved() public view {
        assertEq(token.balanceOf(address(vesting)) + token.balanceOf(beneficiary) + token.balanceOf(treasury), TOTAL);
    }

    // The contract can always pay what the beneficiary is owed right now.
    function invariant_solvent() public view {
        assertGe(token.balanceOf(address(vesting)), vesting.releasable());
    }

    function invariant_releasedNeverExceedsVested() public view {
        assertLe(vesting.released(), vesting.vestedAmount(uint64(block.timestamp)));
    }
}
```

### What happened when we planted a bug

To see what these invariants catch, we changed one word in `revoke()`: the refund became `total - released` instead of `total - vested`. That version returns to the owner every token not yet released, including tokens the beneficiary had already earned. The results:

- `invariant_tokensConserved` **passed.** No tokens were created or destroyed. They just went to the wrong party.
- `invariant_solvent` **failed,** with a shrunk counterexample of two calls: move time forward, then revoke. In our run, the contract then held 0 tokens while the beneficiary was owed about 147,716.
- The unit and fuzz tests in steps 2 and 3 **all passed,** because none of them revokes after time has passed and then checks what the beneficiary can still claim.

The lesson is not "write invariants", which most guides already say. It is that **the choice of invariant decides which bugs exist for your test suite.** A conservation property describes the token. A solvency property describes the obligation to the user. Most value-moving contracts need both, and the second is usually the one that catches the costly bug. Trail of Bits makes a similar case for designing invariants before code ([Trail of Bits](https://blog.trailofbits.com/2025/02/12/the-call-for-invariant-driven-development/)).

## Step 5: Static Analysis as a CI Gate

Static analysis reads code without running it and reports known risky patterns. Slither, Trail of Bits' static analysis framework for Solidity and Vyper, has an "average execution time of less than 1 second per contract" ([Slither](https://github.com/crytic/slither)), so it belongs in every pull request, not just before an audit.

We ran Slither 0.11.6 on the vesting contract. It applied 102 detectors and reported seven results, none of them a bug:

| Detector | Impact | Where | Triage |
|---|---|---|---|
| `incorrect-equality` (2) | Medium | `amount == 0` in `release()`, `data.length == 0` in the transfer helper | Intended: neither comparison depends on a balance an attacker can push to an exact value |
| `timestamp` (4) | Low | The cliff and end-of-vesting comparisons, and values derived from them | Intended: vesting is defined by time; validators can shift timestamps only slightly, which does not matter at day-scale schedules |
| `low-level-calls` (1) | Informational | The `call` in the transfer helper | Intended: it is what makes the contract work with tokens such as USDT |

Record a reason for each accepted finding instead of switching detectors off, so the next reviewer does not have to rediscover it. Then look at what Slither caught and missed on the two bugs in this article:

- When we replaced the helper with a bare `token.transfer(to, amount);`, Slither reported it under `unchecked-transfer`, a high-impact detector. That is the kind of mistake static analysis is good at.
- When we planted the refund bug from step 4, Slither reported nothing new. `total - released` is an ordinary expression; only the specification says it is wrong.

Static analysis does not know your specification. Treat it as a fast filter for known patterns, alongside, never instead of, the tests above.

## Step 6: Fork Tests Against the Tokens You Will Really Hold

Everything so far ran against `TestToken`, a mock whose `transfer` returns `true`. Real tokens differ. USDT on Ethereum, for example, returns no value from `transfer`. A fork test runs against a copy of mainnet state, so the contract meets the real token.

```solidity
contract LinearVestingForkTest is Test {
    address constant USDT = 0xdAC17F958D2ee523a2206206994597C13D831ec7; // returns no bool from transfer
    uint256 constant FORK_BLOCK = 26_684_450; // the block we used; older blocks need an archive RPC

    function test_fork_releaseWorksWithUsdt() public {
        vm.createSelectFork(vm.envString("MAINNET_RPC_URL"), FORK_BLOCK); // pin the block
        address beneficiary = makeAddr("beneficiary");
        LinearVesting v = new LinearVesting(IERC20(USDT), beneficiary, uint64(block.timestamp), 0, 30 days, 1_000e6);
        deal(USDT, address(v), 1_000e6);
        vm.warp(block.timestamp + 30 days);
        v.release();
        assertEq(IERC20(USDT).balanceOf(beneficiary), 1_000e6);
    }
}
```

With the safe-transfer helper shown above, this test passes. With the more common one-liner, `if (!token.transfer(to, amount)) revert TransferFailed();`, every local test still passes, and the fork test fails with "Function returned an unexpected amount of data". The contract would have shipped unable to pay out in USDT.

Pin the fork to a block number. Foundry's guidance is to "always use `--fork-block-number` for reproducible tests" ([Foundry fork testing](https://getfoundry.sh/guides/fork-testing)), which also lets RPC responses be cached. Pinning older blocks needs an archive-capable RPC endpoint; public endpoints often serve only recent state, which is what we used to run this test.

Fork tests check assumptions about other contracts as they are today. They cannot tell you whether those contracts will change, which is a reason for post-launch monitoring, not for skipping the fork test.

## Step 7: Test the Deployment Script, Not Just the Contract

Contracts are often tested thoroughly and then deployed by a script nobody tested: wrong constructor argument order, a cliff in days instead of seconds, or funding forgotten. Put the deployment logic in a function that both the script and a test call, so the test checks exactly what the script will do.

```solidity
contract DeployVesting is Script {
    struct Config {
        address token;
        address beneficiary;
        uint64 start;
        uint64 cliffSeconds;
        uint64 duration;
        uint256 total;
    }

    function deploy(Config memory c) public returns (LinearVesting v) {
        v = new LinearVesting(IERC20(c.token), c.beneficiary, c.start, c.cliffSeconds, c.duration, c.total);
        IMintable(c.token).mint(address(v), c.total); // funding step; on mainnet, a transfer from the treasury
    }
}

contract DeployVestingTest is Test {
    function test_deployScriptFundsExactlyTheSchedule() public {
        TestToken token = new TestToken();
        DeployVesting script = new DeployVesting();
        DeployVesting.Config memory c = DeployVesting.Config({
            token: address(token),
            beneficiary: makeAddr("beneficiary"),
            start: uint64(block.timestamp),
            cliffSeconds: 90 days,
            duration: 360 days,
            total: 1_000_000e18
        });
        LinearVesting v = script.deploy(c);
        assertEq(token.balanceOf(address(v)), v.total());
        assertEq(v.beneficiary(), c.beneficiary);
        assertEq(v.cliff(), c.start + c.cliffSeconds);
        assertEq(v.duration(), c.duration);
    }
}
```

Then dry-run the real script against the target network before broadcasting. Foundry's `forge script` simulates by default and only sends transactions with `--broadcast` ([Foundry scripting](https://getfoundry.sh/forge/scripting)); Hardhat Ignition gives Hardhat projects a declarative deployment system ([Hardhat Ignition](https://hardhat.org/ignition)). Review the simulated transactions, including the addresses that will hold admin roles, before anything is signed.

## Step 8: Regression Tests After Every Fix

When a bug is found, by a test, a reviewer, an auditor or a user, the fix is not finished until a test exists that fails on the old code and passes on the new code. The test in our suite for the refund bug from step 4 looks like this:

```solidity
// Regression test: an earlier draft refunded `total - released` on revoke,
// which took back tokens that had vested but not yet been released.
function test_regression_revokeKeepsVestedButUnreleased() public {
    vm.warp(START + 180 days);
    vesting.revoke();
    assertEq(token.balanceOf(address(this)), TOTAL / 2);
    vesting.release();
    assertEq(token.balanceOf(beneficiary), TOTAL / 2);
}
```

A workable routine:

1. **Reproduce first.** Turn the report or the fuzzer's counterexample into a named, deterministic test, and watch it fail.
2. **Fix the code,** then watch the same test pass with no other test changing.
3. **Keep the test forever,** with a comment explaining the bug. Name it so it is easy to find in later audits (`test_regression_...`).
4. **Rerun the full suite, invariant campaigns included,** because fixes in value-moving code often change behaviour elsewhere.
5. **Record the audit or issue reference** in the test comment when the bug came from an external report.

## Measuring the Test Suite: Coverage and Mutation Testing

Coverage reports which lines, statements, branches and functions ran during tests. It is useful for finding code nobody tested, and nothing more. Foundry's own coverage guide notes that "100% line coverage does not necessarily mean every outcome was tested," and that `forge coverage` disables optimizer settings and via-IR by default to get accurate source maps ([Foundry coverage](https://getfoundry.sh/guides/coverage)). The bytecode measured for coverage is therefore not the bytecode you deploy.

Mutation testing measures whether the tests would notice a bug. A tool makes small changes to the contract and reruns the suite: if the tests still pass, that mutant "survived." Tools include Gambit, "a state-of-the-art mutation system for Solidity" ([Gambit](https://github.com/Certora/gambit)), and Slither's `slither-mutate`. We applied three hand-made mutants to the vesting contract:

| Mutant | Result | What it shows |
|---|---|---|
| `t < cliff` changed to `t <= cliff` | Killed by the exact-cliff unit test and a fuzz test | Boundary tests earn their place |
| `released += amount` deleted | Killed by the solvency invariant and a fuzz test | Invariants catch missing state updates |
| `t >= start + duration` changed to `t > start + duration` | **Survived** | Equivalent mutant: at that timestamp both versions return `total`, so no test can tell them apart |

The surviving mutant is not a weak test. It is a change that does not alter behaviour. Real mutation runs produce several of these, which is why a mutation score should be reviewed mutant by mutant in value-moving code rather than treated as a target percentage.

## Upgradeable Contracts Need Extra Tests

This vesting contract is immutable. If yours sits behind a proxy, add three checks before every upgrade:

- **Upgrade safety validation in CI.** OpenZeppelin's Foundry plugin provides `validateUpgrade`, which "validates a new implementation contract in comparison with a reference contract, but does not deploy it" ([OpenZeppelin Upgrades](https://docs.openzeppelin.com/upgrades-plugins/foundry/api/Upgrades)).
- **State preservation tests:** deploy the old version, create realistic state, upgrade, and assert that balances, roles and configuration survived.
- **A rehearsal of the real upgrade path on a fork,** through the same multisig or timelock that will execute it in production.

Our page on [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns) covers the design side of these decisions.

## Testnet Rehearsal and Release Gates

A public testnet is where deployment scripts, keepers, frontends, wallets and admin procedures meet a real network. On Ethereum, "Sepolia is the recommended default testnet for application development," and Holesky has been deprecated since September 2025 ([ethereum.org networks](https://ethereum.org/en/developers/docs/networks/)). Testnets do not reproduce mainnet liquidity, token behaviour or transaction ordering, which is why the fork tests in step 6 still matter.

Release decisions are easier when every gate has evidence someone can check. The gates we use as a starting point:

| Gate | Evidence | Fails when |
|---|---|---|
| Specification coverage | The property table from step 1, with a test linked to every rule | Any rule has no test, or a test has no rule |
| Unit, fuzz and invariant suites | CI run on the release commit, with fuzz and invariant run budgets recorded | Any failure, or budgets lowered to make CI pass |
| Static analysis | Slither report with every finding fixed or explained | Unexplained high or medium findings |
| Fork tests | Passing run at a recorded block against every production token and dependency | A dependency is untested or tested only with mocks |
| Deployment rehearsal | Simulated or testnet deployment with the production script and configuration | Deployed parameters differ from the approved configuration |
| Test quality | Coverage report plus mutation results for value-moving code | Surviving non-equivalent mutants in value-moving code |
| Independent review | Audit report, with fixes verified by regression tests | Open critical or high findings |
| Operations | Monitoring, incident contacts and pause or upgrade procedures ready | No one owns the contract after launch |

The gates are ours, not a standard; adapt them to the value at risk. They are also the kind of measurable outcome our [blockchain quality and outcomes](/services/blockchain-quality-outcomes) page describes: evidence a client can review, not a promise.

## Where Testing Stops and an Audit Starts

Testing and auditing answer different questions. The team's tests show that the code does what the team believes it should. An independent audit questions those beliefs: whether the specification is safe, whether the invariants are the right ones, and whether there are attacks nobody wrote a test for. Ethereum's documentation makes the same point about automated tools, which "can miss certain bugs" and should be paired with manual review ([ethereum.org](https://ethereum.org/en/developers/docs/smart-contracts/testing/)).

A strong test suite makes an audit more productive, because auditors can read the property table and invariants as a statement of intent and spend their time on what is missing. It does not make the audit unnecessary for code that holds significant value. Our [smart contract audit process](/process/smart-contract-audit-process) explains how the two fit together, and our [smart contract security checklist](/tools/smart-contract-security-checklist) covers what to prepare.

## Common Smart Contract Testing Mistakes

- **Testing only against mocks.** Mock tokens and oracles behave the way the developer expects. Real ones do not, as the USDT fork test showed.
- **Choosing invariants that describe the asset instead of the obligation.** Conservation passed while users were short-changed.
- **Treating coverage as a target.** High coverage of the wrong assertions proves little. Use it to find untested code, then use mutation testing to judge the tests.
- **Lowering fuzz budgets until CI is fast.** Keep a quick CI profile and a longer scheduled campaign, rather than cutting runs permanently.
- **Leaving the deployment script untested.** Wrong parameters in a correct contract are still a failed launch.
- **Fixing bugs without regression tests.** The same bug returns in the next refactor.
- **Testing only the happy path of time.** Time-based contracts need tests exactly at, just before and just after every boundary.

## Frequently Asked Questions

### What is smart contract testing?

Smart contract testing is the practice of checking that a contract does what its specification says, for the inputs and call sequences it can receive, before it is deployed. It combines unit tests, fuzz tests, invariant tests, static analysis and fork or testnet tests, because each technique catches different kinds of bugs.

### How do you test a smart contract before deployment?

Start from the specification and list the rules the contract must follow. Then write unit tests for boundaries and failure cases, fuzz tests for input ranges, invariant tests for call sequences, and fork tests against the real tokens and protocols it will use. Run static analysis in CI, test the deployment script, rehearse on a testnet and add a regression test for every bug fixed.

### What test coverage is enough for a smart contract?

There is no coverage number that makes a contract safe. Aim for every line and branch of value-moving code to be exercised, with any exceptions explained, then use mutation testing to check whether the tests would notice a bug. The vesting example shows a suite where a surviving mutant was harmless and a passing invariant still missed a real bug.

### What is the difference between fuzz testing and invariant testing?

A fuzz test calls one function many times with generated inputs and checks the result of each call. An invariant test runs random sequences of calls across the contract and checks rules that must hold after every call. Bugs that depend on order, such as revoking after time passes, usually need invariant tests.

### Should I test on a testnet or on a mainnet fork?

Both, for different reasons. A mainnet fork tests your contract against real tokens, oracles and protocols as they exist today, and runs fast and repeatably. A public testnet such as Sepolia tests deployment, keepers, frontends and operational procedures on a live network. Neither reproduces mainnet liquidity or transaction ordering.

### Does a smart contract still need an audit if all tests pass?

For contracts that hold meaningful value, yes. Tests confirm the team's understanding of how the contract should behave; an independent audit challenges that understanding and looks for attacks no one wrote a test for. Good tests make the audit faster and more focused, but they do not replace it.

## Where ClickMasters Fits

We write contracts with their test plan from the start, as part of our [smart contract development](/services/smart-contract-development) work: property tables, invariant suites, fork tests and tested deployment scripts, with release gates agreed before launch. For teams with existing code, our [blockchain testing strategy service](/services/blockchain-qa-testing-strategy) builds or strengthens the suite and reports coverage, mutation results and invariant campaigns. We do not audit our own code for launch; we recommend an independent audit for contracts that hold significant value.

## Related Guides and Services

- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) for the full set of techniques, chains and wallet testing we cover.
- [Smart contract development](/services/smart-contract-development) for building contracts with tests and release gates from day one.
- [Blockchain quality and outcomes](/services/blockchain-quality-outcomes) for how we measure quality before and after launch.
- [Hardhat vs Foundry](/comparison/hardhat-vs-foundry) for choosing a development and testing framework.
- [Smart contract audit process](/process/smart-contract-audit-process) for what happens after your tests pass.
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) for testing who can change a contract after launch.

## Get a Test Plan for Your Contracts

If your contracts are heading for mainnet, we can review your specification and existing tests, build the property table, and close the gaps before your audit. [Talk to us about your test plan](/contact).

## Sources

- Ethereum: [Testing smart contracts](https://ethereum.org/en/developers/docs/smart-contracts/testing/), [Networks](https://ethereum.org/en/developers/docs/networks/)
- Foundry: [Testing](https://getfoundry.sh/forge/testing), [Invariant testing](https://getfoundry.sh/guides/invariant-testing), [Fork testing](https://getfoundry.sh/guides/fork-testing), [Coverage](https://getfoundry.sh/guides/coverage), [Scripting](https://getfoundry.sh/forge/scripting)
- Hardhat: [Solidity tests](https://hardhat.org/docs/guides/testing/using-solidity), [Code coverage](https://hardhat.org/docs/guides/testing/code-coverage), [Ignition](https://hardhat.org/ignition)
- Tools: [Slither](https://github.com/crytic/slither), [Echidna](https://github.com/crytic/echidna), [Medusa](https://github.com/crytic/medusa), [Halmos](https://github.com/a16z/halmos), [Gambit](https://github.com/Certora/gambit), [Solidity SMTChecker](https://docs.soliditylang.org/en/latest/smtchecker.html), [OpenZeppelin Upgrades for Foundry](https://docs.openzeppelin.com/upgrades-plugins/foundry/api/Upgrades)
- Trail of Bits: [The call for invariant-driven development](https://blog.trailofbits.com/2025/02/12/the-call-for-invariant-driven-development/)
