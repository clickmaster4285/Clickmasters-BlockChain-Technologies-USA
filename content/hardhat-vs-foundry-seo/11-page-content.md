<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: comparison (editorial), rendered as a content page with Article schema (no Service schema)
SEO title: Hardhat vs Foundry: 2026 Solidity Comparison | ClickMasters
Meta description: Compare Hardhat 3 and Foundry for Solidity testing, fuzzing, deployment, debugging and team workflows, and find the right framework for your project.
URL: /comparison/hardhat-vs-foundry (unchanged)
Breadcrumb: Home › Comparisons › Hardhat vs Foundry
Primary keyword: hardhat vs foundry (secondary: foundry vs hardhat, hardhat 3 vs foundry, solidity development frameworks, foundry testing framework, hardhat smart contract testing, solidity fuzz testing, hardhat vs foundry performance, foundry vs hardhat deployment, solidity development tools, smart contract testing frameworks)
Not targeted (owned elsewhere): blockchain QA / testing strategy (/services/blockchain-qa-testing-strategy), smart contract development (/services/smart-contract-development), best blockchain development tools (/listicles/best-blockchain-development-tools), Solidity vs Rust, Solidity vs Vyper (their comparison pages)
Author: ClickMasters Blockchain Team · Published 23 June 2025 · Updated 11 December 2026
Company claims: approved "since 2022" and "1,000+ projects" only. No benchmark was run; no performance numbers are given. No client work or team practice is claimed. Every framework fact is sourced in file 06 and was checked on 11 December 2026 against Hardhat 3.25.0 and Foundry 1.10.1.
-->

# Hardhat vs Foundry: Which Solidity Framework Should You Choose?

**Hardhat vs Foundry is no longer a choice between TypeScript tests and Solidity tests. Hardhat 3 runs Foundry-compatible Solidity tests with fuzzing and invariants, and adds TypeScript integration tests, a plugin system and Hardhat Ignition for deployments. Foundry keeps the whole workflow in Solidity and the command line: forge for tests and scripts, cast for chain calls, anvil for a local node. Pick by team skills, how much TypeScript sits around your contracts, and how you deploy. Using both in one repository is also a valid setup.**

Both frameworks are actively maintained. On 11 December 2026 the latest releases were Hardhat 3.25.0 (9 December 2026) and Foundry 1.10.1 (26 November 2026). Hardhat's own documentation calls Hardhat 3 "stable and production ready" and gives Hardhat 2 an end-of-life date: no releases, including security fixes, after the Hegota hardfork reaches Ethereum mainnet or 1 June 2027, whichever comes first. Many comparisons you will find were written for Hardhat 2 and are now out of date on testing, fuzzing and speed.

This guide compares the two on architecture, testing, fuzz and invariant testing, deployment, performance and ecosystem, with code from each and a decision matrix for ten project types. Every feature claim links to official documentation. We did not run a benchmark, so the page gives no speed figures.

**[Book a Free Strategy Call](/contact)** · [Jump to the comparison table](#hardhat-vs-foundry-comparison-table)

> - **Hardhat 3 changed the comparison:** Solidity tests, fuzzing, invariant tests, coverage and gas statistics are built in. Older articles that say Hardhat cannot fuzz describe Hardhat 2.
> - **Foundry's strength is one language and one toolbox:** tests, scripts, fuzzing, forking and chain interaction all in Solidity and a single CLI.
> - **Hardhat's strength is the TypeScript side:** integration tests with viem or ethers, plugins, and declarative, resumable deployments with Ignition.
> - **Speed depends on setup:** test language, suite size, compiler settings and hardware all matter more than the framework name.

---

## Hardhat vs Foundry at a Glance

| If your situation is… | Usually start with | Why |
|---|---|---|
| Solidity-heavy team, security-critical contracts, CLI workflow | Foundry | One language for contracts, tests and scripts; mature fuzzing and invariant tooling |
| TypeScript team with a front end or back end that calls the contracts | Hardhat 3 | Solidity unit tests plus TypeScript integration tests that share code with the app |
| Many contracts deployed across several networks | Hardhat 3 (Ignition), or Foundry scripts with care | Ignition tracks state and resumes; forge scripts are simpler and also resumable |
| Existing Hardhat 2 project | Hardhat 3 | Hardhat 2 reaches end of life by 1 June 2027 at the latest; add Foundry only if it earns its place |
| Existing Foundry project | Foundry | No reason to move unless you need Hardhat's TypeScript or plugin side |
| Mixed team, mixed needs | Both | They compile the same Solidity sources; each runs the tests it suits best |

## Hardhat vs Foundry Comparison Table

Features below are as documented for Hardhat 3.25.0 and Foundry 1.10.1 on 11 December 2026. "Built in" means it ships with the framework or its default toolbox; "official plugin" means a Nomic Foundation package you add; "third party" means another vendor.

| Area | Hardhat 3 | Foundry |
|---|---|---|
| Scripting and config language | TypeScript (ESM `hardhat.config.ts`); JavaScript also works | Solidity scripts; TOML config (`foundry.toml`) |
| Solidity tests | Built in, described as Foundry-compatible; uses forge-std if installed | Built in (`forge test`), with forge-std |
| TypeScript tests | Built in via official test-runner plugins: `node:test` (recommended) or Mocha | Not supported; tests are Solidity |
| Unit testing | Solidity or TypeScript | Solidity |
| Integration and end-to-end tests | TypeScript against a simulated or forked network, using viem or ethers | Solidity tests, often on a fork; off-chain code is tested separately |
| Fuzz testing | Built in for Solidity tests (functions with parameters); `runs` defaults to 256 | Built in (functions with parameters); 256 runs by default |
| Invariant testing | Built in for Solidity tests; `runs` 256 and `depth` 500 by default | Built in (`invariant_` functions, handlers, `targetContract`) |
| Test execution performance | Rust-based runtime (EDR); speed depends on test language and setup | Native Rust binary; speed depends on setup (see the performance section) |
| Mainnet forking | Network config (`forking.url`) for TypeScript tests; `test.solidity.forking` and fork cheatcodes for Solidity tests | `--fork-url`, `--fork-block-number`, `vm.createSelectFork` with `[rpc_endpoints]` aliases |
| Debugging and execution traces | `-vvv` and higher for Solidity test traces; `console.log` from Solidity | `-vv` to `-vvvvv` traces; `console.log` from forge-std; chisel REPL |
| Gas reporting | Built in: `--gas-stats`, JSON export with `--gas-stats-json` | Built in: `--gas-report`; `forge snapshot` for diffs |
| Code coverage | Built in: `--coverage` (terminal, LCOV and HTML) for Solidity and TypeScript tests | Built in: `forge coverage` (LCOV and other reports) |
| Deployment workflow | Hardhat Ignition modules (declarative, journaled, resumable) or TypeScript scripts | `forge script` with `--broadcast` (resumable with `--resume`); `forge create` for single contracts |
| Contract verification | Official plugin `hardhat-verify`: Etherscan, Blockscout and Sourcify | Built in: `forge verify-contract` or `--verify`; Etherscan, Sourcify and Blockscout |
| Plugin ecosystem | Plugin system with official and third-party plugins; Hardhat 3 needs Hardhat 3 plugins | No plugin system; features are built into the binaries |
| Network configuration | `networks` in config; simulated networks with chain type (Ethereum L1, OP Stack, generic) | `[rpc_endpoints]` in `foundry.toml`; anvil for a local node |
| Dependencies | npm packages, and git submodules with `remappings.txt` | git submodules in `lib/` with remappings; Soldeer as an alternative |
| CI/CD integration | Any Node.js CI; build and test profiles (`--build-profile`, `--test-profile`) | Official `foundry-toolchain` GitHub Action; config profiles |
| Developer experience | Familiar to JavaScript developers; more files and plugins to configure | One install (`foundryup`), few files, fast feedback in the terminal |
| Learning curve | Lower for TypeScript developers; Solidity tests add the Foundry conventions | Lower for Solidity developers; cheatcodes and testing patterns to learn |
| Existing project compatibility | Reads `remappings.txt` and Foundry layouts; official migration guides from Foundry and Hardhat 2 | Can compile a Hardhat layout with `src`, `libs` and remappings in `foundry.toml` |
| Best fit | TypeScript-heavy products, app integration tests, complex deployments | Solidity-first protocols, deep fuzzing and invariant work, CLI-centric teams |

Sources: [Hardhat testing guide](https://hardhat.org/docs/guides/testing), [Hardhat configuration reference](https://hardhat.org/docs/reference/configuration), [Foundry testing](https://getfoundry.sh/forge/testing), [Foundry testing config](https://getfoundry.sh/config/testing).

## Architecture and Developer Experience

The two frameworks organize a project differently, and that shapes how a team works every day.

**A Hardhat 3 project** is a Node.js package. `hardhat.config.ts` is an ES module that exports `defineConfig({...})`, and since Hardhat 3 the configuration is fully declarative: plugins are listed in a `plugins` array instead of being activated by imports. Contracts live in `contracts/`, TypeScript tests in `test/`, deployment modules in `ignition/modules/`. Dependencies come from npm, so OpenZeppelin is `npm add --save-dev @openzeppelin/contracts`. Tasks, scripts and tests are TypeScript, and the network manager lets one script open several network connections at once ([what's new in Hardhat 3](https://hardhat.org/docs/hardhat3/whats-new)).

**A Foundry project** is a folder with `foundry.toml`, contracts in `src/`, tests in `test/`, scripts in `script/` and dependencies in `lib/`. Foundry installs dependencies as git submodules and maps import paths with remappings ([Foundry dependencies](https://getfoundry.sh/projects/dependencies)). Everything you run is one of four binaries: forge (build, test, fuzz, debug, deploy), cast (call contracts and read chain data), anvil (local node) and chisel (Solidity REPL) ([Foundry repository](https://github.com/foundry-rs/foundry)).

The practical difference is where the code around your contracts lives:

- **Solidity-first workflow (Foundry, or Hardhat 3 Solidity tests):** tests read like a specification of the contract, use cheatcodes such as `vm.prank` and `vm.warp`, and need no second language. Good for protocol engineers who think in Solidity.
- **TypeScript-first workflow (Hardhat 3):** tests and scripts can import the same ABIs, types and helpers as your dApp or backend, and use viem or ethers exactly as production code does. Good when most of the product is TypeScript.

Hardhat 3 can do both in one project. Foundry does only the first, and leaves TypeScript to your application code.

### Getting started with each framework

Setup takes a few minutes with either tool. These are the commands the official documentation gives as of 11 December 2026.

| Step | Hardhat 3 | Foundry |
|---|---|---|
| Prerequisite | Node.js 22.13.0 or later | None for the standard install (prebuilt binaries); Rust only if you build from source |
| Install | Nothing global: run it through `npx` inside a project | Run the install script from getfoundry.sh (command below), restart the terminal, then run `foundryup` |
| Create a project | `npx hardhat --init` in an empty folder, then pick a template (the viem and `node:test` template is the recommended one) | `forge init my-project` |
| Compile and test | `npx hardhat build`, `npx hardhat test` | `forge build`, `forge test` |
| Local node | `npx hardhat node` (JSON-RPC at `http://127.0.0.1:8545`) | `anvil` (JSON-RPC at `http://127.0.0.1:8545`) |

The Foundry install command is:

```bash
curl -L https://getfoundry.sh/install | bash
foundryup
```

Sources: [Hardhat getting started](https://hardhat.org/docs/getting-started), [Hardhat local node guide](https://hardhat.org/docs/guides/hardhat-node), [Foundry installation](https://getfoundry.sh/introduction/installation).

## Testing and Debugging

Unit tests look almost the same in both frameworks, because Hardhat 3 adopted Foundry's conventions: test files ending in `.t.sol`, a `setUp()` function that runs before each test, test functions starting with `test`, and forge-std's `Test` contract for assertions and cheatcodes ([Hardhat Solidity tests](https://hardhat.org/docs/guides/testing/using-solidity), [Hardhat migration from Foundry](https://hardhat.org/docs/migrate-from-foundry)).

### A basic Solidity unit test (runs in Foundry and in Hardhat 3)

This example uses the Counter contract from Foundry's project template. In Foundry it lives in `test/Counter.t.sol` and runs with `forge test`. In Hardhat 3, install forge-std (`npm add --save-dev 'github:foundry-rs/forge-std#v1.16.2'`), adjust the import path to your sources folder, and run `npx hardhat test solidity`.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {Counter} from "../src/Counter.sol";

contract CounterTest is Test {
    Counter counter;

    function setUp() public {
        counter = new Counter();
    }

    function test_Increment() public {
        counter.increment();
        assertEq(counter.number(), 1);
    }
}
```

### A TypeScript integration test (Hardhat 3 only)

The same contract, tested from TypeScript with Node's built-in test runner and viem, the setup Hardhat recommends ([Hardhat with viem](https://hardhat.org/docs/guides/testing/using-viem)). Run it with `npx hardhat test nodejs`.

```typescript
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { network } from "hardhat";

const { viem } = await network.create();

describe("Counter", function () {
  it("increments from the app's point of view", async function () {
    const counter = await viem.deployContract("Counter");

    await counter.write.increment();

    assert.equal(await counter.read.number(), 1n);
  });
});
```

A test like this earns its place when the thing under test is the integration: a front-end SDK, a backend indexer, a relayer or a multi-contract flow driven from TypeScript. For contract logic on its own, the Solidity version is shorter and runs without a JavaScript layer.

### Where each is more convenient

| Need | More convenient in | Why |
|---|---|---|
| Revert checks | Both | `vm.expectRevert` in Solidity tests; `viem.assertions.revertWith` in Hardhat TypeScript tests |
| Execution traces | Both | `forge test -vvvv` shows traces for all tests; Hardhat shows traces for failing Solidity tests from `-vvv` ([Hardhat execution traces](https://hardhat.org/docs/guides/execution-traces)) |
| Quick experiments | Foundry | chisel REPL and cast for one-off calls against any chain |
| Test isolation | Both | Each Solidity test runs from fresh `setUp()` state; Hardhat TypeScript tests use `loadFixture` snapshots |
| Mainnet fork tests | Both | Foundry `--fork-url` and `vm.createSelectFork`; Hardhat `forking` network config, `test.solidity.forking` and the same fork cheatcodes ([Hardhat forking guide](https://hardhat.org/docs/guides/forking)) |
| End-to-end tests with app code | Hardhat 3 | TypeScript tests share code with the dApp and backend |
| Testing on an OP Stack chain type | Hardhat 3 | Switch chain type in simulated networks (`--chain-type op` for Solidity tests) |

Pin fork tests to a block number. Without one, results change as the live chain changes and failures become hard to reproduce.

## Fuzz Testing and Invariant Testing

**Fuzz testing** runs one test many times with generated inputs. In both frameworks, any Solidity test function that takes parameters is a fuzz test. **Invariant testing** (stateful fuzzing) calls your contracts in random sequences and, after each call, checks rules that must always hold. When a run fails, the tools shrink the input or call sequence to a smaller counterexample you can debug.

Foundry has had both for years and documents them in depth, including handlers, ghost variables, target selectors and an `afterInvariant()` hook ([Foundry invariant testing](https://getfoundry.sh/guides/invariant-testing)). Hardhat 3 runs fuzz and invariant tests in its Solidity test runner and configures them under `test.solidity.fuzz` and `test.solidity.invariant`. Both default to 256 runs ([Hardhat configuration reference](https://hardhat.org/docs/reference/configuration)). TypeScript tests in Hardhat have no built-in fuzzing; the documentation says Solidity tests are the place for it ([Hardhat testing guide](https://hardhat.org/docs/guides/testing)).

### A Solidity fuzz test

Add this function to the `CounterTest` contract above. The runner calls it with many values of `x`, including edge cases such as 0 and the maximum `uint256`.

```solidity
function testFuzz_SetNumber(uint256 x) public {
    counter.setNumber(x);
    assertEq(counter.number(), x);
}
```

Use `bound(x, min, max)` to keep inputs in a meaningful range, and `vm.assume(...)` to skip inputs that make no sense. Bounding is usually better, because skipped inputs still count against the runner's rejection limit.

### An invariant test (concept)

This sketch shows the shape of a handler-based invariant test for a simple ETH vault. It assumes a `Vault` contract with `deposit()`, `withdraw(uint256)`, `balanceOf(address)` and `totalDeposits()`. It is an illustration of the pattern, not a complete or audited test suite.

```solidity
contract VaultHandler is Test {
    Vault vault;

    constructor(Vault _vault) { vault = _vault; }

    function deposit(uint256 amount) public {
        amount = bound(amount, 1, 100 ether);
        vm.deal(address(this), amount);
        vault.deposit{value: amount}();
    }

    function withdraw(uint256 amount) public {
        amount = bound(amount, 0, vault.balanceOf(address(this)));
        vault.withdraw(amount);
    }

    receive() external payable {}
}

contract VaultInvariantTest is Test {
    Vault vault;

    function setUp() public {
        vault = new Vault();
        targetContract(address(new VaultHandler(vault)));
    }

    // Checked after every call in every random sequence.
    function invariant_Solvent() public view {
        assertGe(address(vault).balance, vault.totalDeposits());
    }
}
```

### Properties worth testing

| Property | Example invariant or fuzz check |
|---|---|
| Token supply consistency | Total supply equals the sum of all balances after any sequence of mints, burns and transfers |
| Access control | Calls to admin functions from any address other than the owner or role holder always revert |
| Vault solvency | Assets held are at least the amount owed to depositors |
| Withdrawal limits | No account can withdraw more than its balance, or more than a per-period cap |
| Balance accounting | A deposit followed by a full withdrawal returns the same amount, within stated rounding |
| Reentrancy-sensitive behavior | A malicious receiver that calls back in cannot change balances beyond one withdrawal |

Fuzzing and invariant tests find bugs; they do not prove a contract is secure. They only check the properties someone wrote down, within the runs and depth configured. Production code that holds value still needs careful review and an independent audit. Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) page explains how fuzzing, invariants, fork tests and audits fit together.

For TypeScript-driven scenarios, such as a sequence that spans a bridge relayer, an off-chain signer and several contracts, write the orchestration in a Hardhat TypeScript test and keep the property checks in Solidity tests.

## Deployment and Scripting

**Foundry scripts** are Solidity contracts that inherit forge-std's `Script`. Transactions between `vm.startBroadcast()` and `vm.stopBroadcast()` are simulated first and, with `--broadcast`, sent to the network. Foundry writes receipts to the `broadcast/` folder, and `--resume` continues a run that stopped partway, using saved recovery state in Foundry 1.8.4 and later ([Foundry scripting](https://getfoundry.sh/forge/scripting)). `forge create` deploys a single contract from the command line.

```solidity
// script/Counter.s.sol — Foundry deployment script
pragma solidity ^0.8.24;

import {Script} from "forge-std/Script.sol";
import {Counter} from "../src/Counter.sol";

contract CounterScript is Script {
    function run() public {
        vm.startBroadcast();
        Counter counter = new Counter();
        counter.setNumber(42);
        vm.stopBroadcast();
    }
}
```

```bash
forge script script/Counter.s.sol --rpc-url sepolia --account deployer --broadcast --verify
```

Here `sepolia` is an alias from `[rpc_endpoints]` in `foundry.toml` and `deployer` is an encrypted keystore account. `--verify` needs an Etherscan API key, or pass `--verifier sourcify` or `--verifier blockscout` ([Foundry verifier options](https://getfoundry.sh/reference/common/verifier-options)).

**Hardhat Ignition** describes a deployment as a module: which contracts to deploy, with which arguments, and which calls to make afterwards. Ignition works out the order, records each step in a journal under `ignition/deployments/`, and uses that journal to recover from errors and resume interrupted or modified deployments ([Hardhat Ignition](https://hardhat.org/ignition/docs), [deploying with Ignition](https://hardhat.org/docs/guides/deployment/using-ignition)).

```typescript
// ignition/modules/Counter.ts — Hardhat Ignition module
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("CounterModule", (m) => {
  const counter = m.contract("Counter");

  m.call(counter, "setNumber", [42n]);

  return { counter };
});
```

```bash
npx hardhat ignition deploy ignition/modules/Counter.ts --network sepolia
npx hardhat verify --network sepolia <DEPLOYED_ADDRESS>
```

`hardhat verify` submits to Etherscan, Blockscout and Sourcify by default, and Etherscan needs an API key in config ([Hardhat verification](https://hardhat.org/docs/guides/smart-contract-verification)). Commit the `ignition/deployments/` folders so the team shares the record of what is deployed where.

| Concern | Foundry scripts | Hardhat Ignition |
|---|---|---|
| Style | Imperative Solidity, top to bottom | Declarative module; Ignition plans the order |
| Multi-contract systems | You order the steps; easy to read for small systems | Dependencies between contracts are explicit, which helps as systems grow |
| Recovery after a failed transaction | `--resume` replays from saved state | Journal-based recovery and resume |
| Record of deployments | `broadcast/` run files per chain | `ignition/deployments/` per deployment |
| Network management | `[rpc_endpoints]` aliases, `--rpc-url` | `networks` in config, `--network` |
| Logic around deployment (API calls, files, approvals) | Solidity, plus cheatcodes such as `vm.readFile` and `vm.envString` | Full TypeScript in scripts around Ignition |

Neither approach is better in general. Foundry scripts are quick to write and keep deployments in the contract language. Ignition is worth its setup when a deployment has many contracts, several networks and people who need to resume or audit it later. For multi-chain releases, see our guide to [deploying a smart contract on multiple chains](/howto/how-to-deploy-smart-contract-multi-chain).

## Performance and Developer Productivity

Foundry has a reputation for speed, and claims of it being "10–100× faster" than Hardhat are common. Those figures usually compare Foundry with Hardhat 2 running JavaScript tests. They do not describe Hardhat 3 running Solidity tests on EDR, Hardhat's Rust-based runtime ([EDR repository](https://github.com/NomicFoundation/edr)). Neither project publishes a head-to-head benchmark: Foundry's own [benchmarks page](https://www.getfoundry.sh/benchmarks) compares Foundry releases with each other, not with Hardhat. We have not run a reproducible benchmark either, so this page gives no numbers.

What actually decides how long your suite takes:

- **Framework version.** Hardhat 2 and Hardhat 3 are very different runtimes.
- **Test language.** Solidity tests run inside the EVM runtime; TypeScript tests add JavaScript work around every call.
- **Project size and compilation.** Compiler version, optimizer runs, `via_ir`, and how many files are recompiled after a change.
- **Test complexity.** Fuzz runs, invariant depth and fork tests dominate run time far more than simple unit tests.
- **Forking.** Remote RPC latency and caching often matter more than the framework.
- **Hardware and runtime configuration.** CPU cores, parallel workers, CI caching and isolation settings.

If speed matters for your decision, time your own suite in both: same contracts, same compiler settings, same machine, a cold and a warm run, and the same number of fuzz runs. That takes an afternoon and answers the question for your project.

Productivity also comes from feedback loops beyond speed: Foundry's single binary and terminal-first workflow, or Hardhat's type-safe contract calls in TypeScript (viem catches wrong argument types at compile time) and the ability to test the app and contracts together.

## Ecosystem and Integrations

| Tool or need | Hardhat 3 | Foundry |
|---|---|---|
| viem | Official plugin and toolbox (`hardhat-toolbox-viem`), the recommended setup | Not built in; use viem in your app or scripts outside Foundry |
| ethers.js | Official Mocha + ethers toolbox (`hardhat-toolbox-mocha-ethers`) | Not built in |
| OpenZeppelin Contracts | npm package `@openzeppelin/contracts` | `forge install OpenZeppelin/openzeppelin-contracts` (git submodule) |
| forge-std | Supported; install from GitHub via npm | Standard test and script library |
| Deployment | Hardhat Ignition (official) | `forge script`, `forge create` |
| Verification | `hardhat-verify` (official): Etherscan, Blockscout, Sourcify | `forge verify-contract`: Etherscan, Sourcify, Blockscout |
| Coverage and gas | Built in (`--coverage`, `--gas-stats`) | Built in (`forge coverage`, `--gas-report`, `forge snapshot`) |
| Local node | Simulated networks inside Hardhat; `npx hardhat node` for a standalone JSON-RPC node | anvil |
| CI/CD | Node.js on any CI; build and test profiles | `foundry-toolchain` GitHub Action; profiles in `foundry.toml` |

Check plugin versions when you upgrade. Hardhat 3 plugins are not the same packages as Hardhat 2 plugins, and some third-party Hardhat 2 plugins may not have Hardhat 3 versions yet. OpenZeppelin's [documentation](https://docs.openzeppelin.com/) covers installing its contracts in both setups.

## Hardhat vs Foundry: Which Should You Choose?

These are starting points, not rules. Team experience and existing code can outweigh any row.

| Project | Suggested setup | Reasoning |
|---|---|---|
| New DeFi protocol | Foundry, or Hardhat 3 with Solidity tests | Value at risk makes fuzzing, invariants and fork tests the core of the test plan; pick by team language. Add TypeScript tests if the protocol ships an SDK |
| NFT marketplace | Hardhat 3 | Most of the risk sits where the marketplace front end, backend and contracts meet; TypeScript integration tests cover that, Solidity tests cover the contracts |
| Token development | Either | A standard token built on OpenZeppelin needs unit and fuzz tests that both run well; choose what the team knows |
| DAO governance contracts | Foundry, or Hardhat 3 Solidity tests | Proposal and voting logic depends on block numbers and time; `vm.roll`, `vm.warp` and invariants such as "votes never exceed supply" are natural in Solidity |
| Enterprise smart contracts | Hardhat 3 | Integration with existing TypeScript or Node.js services, repeatable deployments with Ignition, and npm-based dependency control usually matter most |
| TypeScript-heavy team | Hardhat 3 | Shared language and types across contracts, tests and app; Solidity tests still available for core logic |
| Existing Hardhat project | Stay on Hardhat; plan the move to Hardhat 3 | Migration to Foundry rarely pays for itself; moving off Hardhat 2 before its end of life does |
| Security-focused protocol | Foundry (often with Echidna or Medusa), or Hardhat 3 Solidity tests | Deep invariant campaigns, and Foundry's detailed documentation on handlers and invariant tooling |
| Multi-contract deployment architecture | Hardhat Ignition, or Foundry scripts with `--resume` | Ignition's dependency graph and journal help with many contracts and networks; forge scripts stay simpler for small systems |
| Heavy front-end and backend integration | Hardhat 3 | End-to-end tests in TypeScript against forked or simulated networks, using the same viem or ethers code as production |

### Using both in one repository

Running Foundry and Hardhat side by side is a valid setup when the project benefits from both: Foundry for fast Solidity unit, fuzz and invariant tests, Hardhat for TypeScript integration tests and Ignition deployments. Both compile the same Solidity sources. The cost is two configurations to keep in step, covered in the migration section below. Since Hardhat 3 now runs Foundry-style Solidity tests itself, check whether one tool would cover everything before you add the second.

## Migrating Between Hardhat and Foundry

### When moving from Hardhat to Foundry makes sense

- New contracts need deep fuzzing and invariant testing, and the team prefers to write all of it in Solidity.
- The project has little TypeScript around the contracts and no use for Hardhat plugins.
- The team, or its auditors, already work in Foundry.

### When it is unnecessary

- The project works, and the team is productive in Hardhat. Upgrading to Hardhat 3 gives you Solidity tests, fuzzing and invariants without changing tools.
- Deployments rely on Ignition or Hardhat plugins that have no Foundry equivalent you want to maintain.
- Most tests exercise app integration, where TypeScript is the better fit.

If you are on Hardhat 2, the more urgent decision is moving to Hardhat 3 before end of life. Hardhat publishes a [Hardhat 2 migration guide](https://hardhat.org/docs/migrate-from-hardhat2) and a [Hardhat 2 end-of-life notice](https://hardhat.org/docs/reference/hardhat-2-end-of-life).

### Adding Foundry to an existing Hardhat repository

1. Install Foundry with `foundryup` and add a `foundry.toml` at the repository root that points Foundry at the Hardhat layout and npm dependencies (example below).
2. Add remappings for npm imports in `remappings.txt` or `foundry.toml` ([Foundry dependencies, Hardhat compatibility](https://getfoundry.sh/projects/dependencies)). `forge remappings` shows what Foundry infers.
3. Install forge-std (`forge install foundry-rs/forge-std`, or as an npm package if Hardhat 3 will run the same tests).
4. Run `forge build` and confirm it compiles the same contracts as `npx hardhat build`.
5. Write new tests in Foundry, and port old tests only when you change the contract they cover.

Example `foundry.toml` for a Hardhat repository:

```toml
[profile.default] # Foundry settings for a Hardhat layout
src = "contracts"
out = "out"
libs = ["node_modules", "lib"]
solc_version = "0.8.24"
optimizer = true
optimizer_runs = 200
```

Example `remappings.txt` entry for OpenZeppelin installed from npm:

```text
@openzeppelin/=node_modules/@openzeppelin/
```

### Keeping the two consistent

- **Compiler settings:** the same Solidity version, optimizer runs, `evmVersion` and `viaIR` in `hardhat.config.ts` and `foundry.toml`. Different settings produce different bytecode, so a test can pass in one tool and fail in the other, and verification can fail.
- **Test ownership:** both tools look for Solidity tests under `test/` by default, and Hardhat 3 also treats `.t.sol` files in the sources folder as tests. Because Hardhat 3 reads `remappings.txt` and `lib/` submodules, the same `.t.sol` files can run under both. If only one runner should execute them, move them to their own folder and set `paths.tests.solidity` in Hardhat or `test` in `foundry.toml`.
- **Profiles:** Foundry profiles inherit from `[profile.default]`; Hardhat build and test profiles do not inherit from each other, according to Hardhat's [Foundry migration guide](https://hardhat.org/docs/migrate-from-foundry).
- **Build output:** keep `out/` (Foundry) and `artifacts/` (Hardhat) out of version control.

### Running both suites in CI

Install Node.js dependencies and Foundry (the `foundry-toolchain` GitHub Action does this on GitHub). Run `forge build` and `npx hardhat build` with the same compiler version, then `forge test` and `npx hardhat test`. Running the Solidity suite first gives the fastest failure signal. Cache `node_modules`, `lib/` and the compiler downloads.

### Migration risks

- Tests that pass in one tool and fail in the other because of different compiler settings, EVM versions or default sender addresses.
- Remapping mistakes that import a different version of a dependency than production uses.
- Lost coverage: porting tests one by one can quietly drop cases. Compare coverage reports before you delete the old tests.
- Deployment records split between `broadcast/` and `ignition/deployments/`. Decide which one is the source of truth.

Going the other way, Hardhat publishes an official [guide to migrating from Foundry](https://hardhat.org/docs/migrate-from-foundry). It describes Hardhat 3 as a full replacement for Foundry; that is the vendor's own claim, so test your suite before you rely on it.

## Decision Checklist

| Question | If yes, lean towards |
|---|---|
| Does the team mainly write Solidity and prefer the terminal? | Foundry |
| Does the team mainly write TypeScript, with a dApp or backend in the same repo? | Hardhat 3 |
| Are Solidity fuzz and invariant tests central to the test plan? | Either; Foundry has the longer track record and deeper documentation |
| Do you need integration tests that drive contracts from TypeScript? | Hardhat 3 |
| Does deployment involve many contracts, several networks or resumable releases? | Hardhat Ignition, or Foundry scripts if the system is small |
| Is there an existing Hardhat codebase? | Hardhat 3 (upgrade from Hardhat 2) |
| Is there an existing Foundry codebase? | Foundry |
| Does CI need one simple toolchain? | Whichever single tool covers your tests |
| Do the answers point both ways? | Both, with one compiler configuration and clear test ownership |

If you are hiring for either stack, our guide to [hiring a Solidity developer](/hire/hire-solidity-developer) lists what to test for, and the [blockchain developer learning path](/resources/blockchain-developer-learning-path) covers both tools for people learning.

## When Neither Fits

Hardhat and Foundry cover most EVM work, but some teams are better served by another tool. Python-first teams may want a framework in their own language, a quick experiment may not justify a project setup at all, and programs for non-EVM chains need their own toolchain. Older projects may also still depend on a framework that is no longer maintained.

- **Ape (ApeWorX):** a Python framework for teams whose scripts, data work and tests are already in Python. Brownie, its predecessor, is no longer actively maintained, so new Python projects should start with Ape.
- **Remix IDE:** a browser-based editor for quick prototypes, teaching and one-off contract checks with no local install.
- **Truffle:** ConsenSys has sunset Truffle and Ganache, so do not start new projects on them. Existing Truffle repositories should plan a move to Hardhat or Foundry.
- **Anchor:** the standard framework for Solana programs written in Rust. Hardhat and Foundry target EVM chains only.

## Outdated Claims You Will Still See

Many Hardhat vs Foundry articles were written for Hardhat 2 or early Foundry releases, and they still rank. When we read the pages that come up for this search in December 2026, these claims came up repeatedly. Check any comparison you read against this list.

| Claim | What the current documentation says |
|---|---|
| "Hardhat tests are JavaScript only." | Hardhat 3 runs Solidity tests as well as TypeScript tests ([Solidity tests](https://hardhat.org/docs/guides/testing/using-solidity)). |
| "Hardhat cannot fuzz." | Hardhat 3 fuzzes Solidity test functions that take parameters and supports invariant tests, configured under `test.solidity` ([configuration reference](https://hardhat.org/docs/reference/configuration)). |
| "Foundry is 10–100× faster than Hardhat." | Those figures mostly compare Foundry with Hardhat 2 running JavaScript tests. Neither project publishes a head-to-head benchmark against Hardhat 3 (see the performance section). |
| "You need Rust installed to use Foundry." | `foundryup` installs prebuilt binaries. Rust is needed only to build Foundry from source ([installation](https://getfoundry.sh/introduction/installation)). |
| "Fuzz tests run with a `forge fuzz` command." | Fuzz tests run with `forge test`: any test function that takes parameters is fuzzed ([Foundry fuzz testing](https://getfoundry.sh/forge/testing)). |
| "Hardhat 3 reads `foundry.toml`." | Hardhat 3 reads `remappings.txt` and Foundry-style layouts; compiler and test settings from `foundry.toml` are ported into the Hardhat config by hand ([migrate from Foundry](https://hardhat.org/docs/migrate-from-foundry)). |
| "Foundry has no real deployment tooling." | `forge script --broadcast` deploys, records each run and can resume with `--resume` ([Foundry scripting](https://getfoundry.sh/forge/scripting)). |

## Sources and How We Checked

Every feature claim on this page was checked on 11 December 2026 against official documentation and release pages for Hardhat 3.25.0 and Foundry 1.10.1:

- Hardhat: [documentation](https://hardhat.org/docs), [testing guide](https://hardhat.org/docs/guides/testing), [Solidity tests](https://hardhat.org/docs/guides/testing/using-solidity), [configuration reference](https://hardhat.org/docs/reference/configuration), [code coverage](https://hardhat.org/docs/guides/testing/code-coverage), [gas statistics](https://hardhat.org/docs/guides/testing/gas-statistics), [Hardhat Ignition](https://hardhat.org/ignition/docs), [releases](https://github.com/NomicFoundation/hardhat/releases), [EDR](https://github.com/NomicFoundation/edr)
- Foundry: [documentation](https://getfoundry.sh/), [testing](https://getfoundry.sh/forge/testing), [invariant testing](https://getfoundry.sh/guides/invariant-testing), [scripting](https://getfoundry.sh/forge/scripting), [dependencies](https://getfoundry.sh/projects/dependencies), [repository](https://github.com/foundry-rs/foundry), [releases](https://github.com/foundry-rs/foundry/releases)
- OpenZeppelin: [documentation](https://docs.openzeppelin.com/)

We did not run benchmarks. Code examples follow the official documentation's patterns and are kept short. Test them in your own project before use.

## Frequently Asked Questions

### Is Hardhat or Foundry better for Solidity development?

Neither is better for every project. Foundry suits Solidity-first teams that want one language and a fast terminal workflow. Hardhat 3 suits teams whose contracts sit inside a TypeScript product, or who want Ignition deployments and plugins. Since Hardhat 3 also runs Solidity tests, team skills and deployment needs usually decide.

### What is the difference between Hardhat 3 and Foundry?

Hardhat 3 is a TypeScript-based framework that runs both Solidity tests and TypeScript tests, with plugins and Hardhat Ignition for deployments. Foundry is a set of Rust command-line tools (forge, cast, anvil, chisel) where tests and deployment scripts are written in Solidity. Both include fuzzing, invariant testing, coverage, gas reporting and forking.

### Is Foundry faster than Hardhat?

Usually faster than Hardhat 2 with JavaScript tests, which is where most published comparisons come from. Against Hardhat 3, which runs Solidity tests on a Rust-based runtime, the gap depends on test language, suite size, fuzz settings, forking and hardware. No official head-to-head benchmark exists, so time your own suite in both.

### Does Hardhat 3 support Solidity tests?

Yes. Hardhat 3 runs Solidity tests built in, with no plugin, and describes them as Foundry-compatible: `.t.sol` files, `setUp()`, `test` functions, cheatcodes and forge-std. Run them with `npx hardhat test solidity`, or `npx hardhat test` to run Solidity and TypeScript tests together.

### Can Hardhat perform fuzz testing?

Yes. In Hardhat 3, any Solidity test function with parameters is fuzzed, and invariant tests are supported too. Settings such as runs, seed and workers live under `test.solidity.fuzz` and `test.solidity.invariant` in the config. TypeScript tests have no built-in fuzzing. Hardhat 2 did not have built-in fuzzing.

### Does Foundry support TypeScript?

Not for tests or scripts: Foundry's tests and deployment scripts are Solidity. You can still use TypeScript around a Foundry project, for example a dApp that uses viem and reads Foundry's build artifacts, but Foundry does not run TypeScript tests.

### Do I need Rust to use Foundry?

No. Foundry is written in Rust, but the standard install (`curl -L https://getfoundry.sh/install | bash`, then `foundryup`) downloads prebuilt binaries for forge, cast, anvil and chisel. You write tests and scripts in Solidity. Rust is needed only if you build Foundry from source.

### Can Hardhat and Foundry be used together?

Yes. Both compile the same Solidity sources, so a common setup uses Foundry for unit, fuzz and invariant tests and Hardhat for TypeScript integration tests and Ignition deployments. Keep compiler settings identical in both configs and decide which runner owns which test files.

### Is Foundry suitable for production smart contracts?

Yes. Foundry is a mature, actively maintained toolchain with stable 1.x releases (1.10.1 at the time of writing) and built-in fuzzing, invariant testing, forking, coverage and verification. A framework does not make contracts safe, though: production code still needs thorough tests, review and an independent audit.

### Is Hardhat still worth learning in 2026?

Yes. Hardhat 3 is the current major version, is described by its maintainers as stable and production ready, and it is the natural choice for TypeScript-based Ethereum projects. Learn Hardhat 3 rather than Hardhat 2, which reaches end of life by 1 June 2027 at the latest.

### Which framework is better for DeFi development?

DeFi protocols benefit most from Solidity fuzz, invariant and fork tests, which both frameworks now run. Foundry has the longer track record for this. Choose Hardhat 3 if the protocol also ships a TypeScript SDK or front end you want to test end to end, or use both.

### Which framework is better for deployment?

It depends on the deployment. Foundry scripts are quick to write in Solidity and can resume a broadcast that stopped. Hardhat Ignition describes deployments declaratively, works out the order, journals each step and resumes after failures, which helps with many contracts across several networks.

### Should an existing Hardhat project migrate to Foundry?

Usually not as a full migration. If you are on Hardhat 2, upgrade to Hardhat 3 first: it adds Solidity tests, fuzzing and invariants. Add Foundry alongside only if the team wants its tooling, and port tests gradually rather than rewriting the suite at once.

## Related Guides and Services

- [Smart contract development](/services/smart-contract-development): design, build, test and deploy contracts
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy): fuzzing, invariants, fork tests and audit preparation
- [Hire a Solidity developer](/hire/hire-solidity-developer): roles, skills and screening questions
- [Solidity vs Rust for smart contracts](/comparison/solidity-vs-rust-smart-contracts): choosing the contract language
- [Solidity vs Vyper](/comparison/solidity-vs-vyper): the two main EVM languages compared
- [Smart contract development cost](/cost/smart-contract-development-cost): planning ranges by contract type and audit scope
- [Blockchain developer learning path](/resources/blockchain-developer-learning-path): what to learn, in what order
- [Best blockchain development tools](/listicles/best-blockchain-development-tools): the wider toolchain beyond frameworks
- [Blockchain development services](/services/blockchain-development-services): full builds from architecture to launch

## Need Help Choosing Your Smart Contract Development Stack?

Get technical guidance on selecting, integrating and testing the right Solidity development toolchain for your project. Tell us what you are building, who is on the team and how you deploy, and we will suggest a framework setup, a test plan and what to fix before an audit.

**[Book a Free Strategy Call](/contact)** · [See our smart contract development service](/services/smart-contract-development)

*This comparison is general information, current to 11 December 2026 (Hardhat 3.25.0, Foundry 1.10.1). Both frameworks release often; check the linked documentation before you decide. ClickMasters has no commercial relationship with Nomic Foundation or the Foundry maintainers; OpenZeppelin is one of the partners listed on our partners page. ClickMasters Blockchain Technologies, building blockchain systems since 2022.*
