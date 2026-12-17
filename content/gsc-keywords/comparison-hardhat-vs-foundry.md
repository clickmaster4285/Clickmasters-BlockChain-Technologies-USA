---
path: /comparison/hardhat-vs-foundry
keywords: hardhat vs foundry | foundry vs hardhat
title: Hardhat vs Foundry: Which Solidity Framework to Use
description: Hardhat vs Foundry compared on test speed, fuzzing, deployment scripts and team fit. When to pick Foundry vs Hardhat, and how to run both in one repo.
label: Hardhat vs Foundry in depth
---

## Hardhat vs Foundry: the short answer

The Hardhat vs Foundry decision usually comes down to one question: what language does your team want to write tests in? Foundry keeps everything in Solidity, so contract code and test code read the same way. Hardhat keeps tests, tasks and deployment logic in TypeScript, which suits teams that already ship a JavaScript front end and want one language across the stack.

For a new protocol with a security budget, we start with Foundry. For a product team with a large TypeScript codebase, an existing Hardhat repo, or heavy deployment orchestration, Hardhat is still a sound choice. In practice, Foundry vs Hardhat is rarely either-or: plenty of production repositories use both.

## Foundry vs Hardhat on test speed

Speed is where most Foundry vs Hardhat comparisons start, and the gap is real. Foundry compiles and runs tests natively in Rust, with no JavaScript runtime between the test and the EVM. A suite of a few hundred unit tests that takes minutes under an older Hardhat setup often finishes in seconds under `forge test`.

Hardhat has narrowed the gap. Hardhat 3 moved its simulation layer to a Rust-based runtime (EDR) and added support for tests written in Solidity alongside TypeScript tests. So a 2026 Hardhat vs Foundry benchmark is closer than the numbers people quote from 2022 and 2023. Foundry is still faster in most of our projects, but the difference no longer decides the question on its own.

| Question | Foundry | Hardhat |
|---|---|---|
| Test language | Solidity | TypeScript, and Solidity tests in Hardhat 3 |
| Typical unit-test speed | Fastest | Much faster than Hardhat 2, usually still behind Foundry |
| Fuzz testing | Built in, on by default for test arguments | Through Solidity tests or plugins |
| Invariant testing | Built in (`invariant_` tests with handlers) | Possible, less mature tooling |
| Mainnet forking | `--fork-url`, very fast | Built in, well documented |
| Deployment | Solidity scripts (`forge script`) | Ignition modules, TypeScript scripts |
| Plugin ecosystem | Smaller, growing | Large and established |

## Fuzzing and invariants: why security teams pick Foundry

When auditors weigh Foundry vs Hardhat, fuzzing usually settles it. In Foundry, any test function that takes arguments becomes a fuzz test: the runner feeds it hundreds or thousands of random inputs and shrinks any failure down to the smallest case. Invariant tests go further. They call your contracts in random sequences and check that properties such as "total supply equals the sum of balances" or "the vault is never insolvent" always hold.

Those properties are the same ones an audit firm will try to break. Writing them before the audit means the audit spends its hours on design questions rather than on bugs a fuzzer could have found. For DeFi work in particular, this is the strongest argument on the Foundry side of the Hardhat vs Foundry ledger.

## Where Hardhat still wins

Hardhat's advantages sit outside the test runner:

- **TypeScript everywhere.** Deployment scripts, tasks and tests can share types with the front end and the back end. Libraries such as viem and ethers plug in directly.
- **Ignition deployments.** Hardhat Ignition describes deployments as modules, tracks what is already deployed, and resumes after a failed transaction. For a system of 20 contracts across several networks, that bookkeeping matters.
- **Plugins.** Verification, gas reporting, coverage, upgrades and many chain-specific tools ship as Hardhat plugins first.
- **Onboarding.** A web developer can read a Hardhat test on day one. Foundry asks them to learn Solidity testing conventions and cheatcodes.

So in a Foundry vs Hardhat choice for a team of mostly TypeScript engineers, Hardhat can be the faster path to a correct release, even if each test run takes longer.

## Running Foundry and Hardhat in the same repository

You do not have to settle Hardhat vs Foundry once and for all. A common layout we use:

1. Contracts live in `contracts/` (or `src/`) and both tools compile the same files.
2. Unit, fuzz and invariant tests are written in Foundry and run on every commit.
3. Integration tests that exercise the front-end SDK, and deployment scripts, stay in Hardhat with TypeScript.
4. CI runs `forge test` first because it fails fastest, then the Hardhat integration suite.

The main cost is keeping two configs in sync (compiler version, optimizer runs, remappings). Pin the Solidity version in both and check it in CI.

## Migrating from Hardhat to Foundry

If you are weighing Foundry vs Hardhat for an existing codebase, do not rewrite everything at once. Add Foundry to the repo, write new tests in Foundry, and port old Hardhat tests only when you touch the contract they cover. Keep the Hardhat deployment scripts until a release cycle has passed with Foundry tests in CI. Most teams we have moved finish the migration within two or three sprints without pausing feature work.

## Our Foundry vs Hardhat recommendation

For the Hardhat vs Foundry question in 2026, our default is:

- **New DeFi protocol, token or vault:** Foundry for contracts and tests, plus Hardhat or plain viem scripts only if deployment orchestration demands it.
- **Existing Hardhat project that works:** stay on Hardhat 3, and add Foundry for fuzz and invariant tests on the riskiest contracts.
- **Product team, mostly TypeScript:** Hardhat, with Solidity tests for the core contracts.

If you want a second opinion on your setup, our [smart contract development](/services/smart-contract-development) team reviews toolchains as part of every engagement, and our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) page shows how we structure fuzz and invariant suites before an audit.

## FAQ

### Is Foundry better than Hardhat?

For testing speed and fuzzing, Foundry is usually better. For TypeScript-based deployment, plugins and onboarding web developers, Hardhat is often better. The honest Foundry vs Hardhat answer is that it depends on the team, and many projects use both.

### Is Hardhat still worth learning in 2026?

Yes. Hardhat 3 added a Rust-based runtime and Solidity tests, and many companies run production systems on Hardhat. Knowing both sides of the Hardhat vs Foundry divide makes you more useful on any smart contract team.

### Can I use Foundry tests with a Hardhat project?

Yes. Both tools compile the same Solidity sources. Add a `foundry.toml`, point it at your contracts folder, install `forge-std`, and run `forge test` next to `npx hardhat test`.

### Which is easier for beginners, Hardhat or Foundry?

Developers who already know JavaScript usually find Hardhat easier at first. Developers who are learning Solidity anyway often prefer Foundry, because they practice the same language in their tests.
