# Fact Check and Evidence

Checked 22 December 2026.

## Executed results (our own runs)

Environment: Hardhat 3.25.0 Solidity tests, solc 0.8.28 (EVM target cancun), forge-std 1.9.7, Windows. Fuzz runs 1,000; invariant runs 256, depth 50 (`hardhat.config.js`). The code is in `code/`. The project was installed in a scratchpad directory, not in this repo.

| Claim in article | Result |
|---|---|
| Example suite passes | 12 passing (unit 6, fuzz 2 at 1,000 runs, invariants 3 at 256 runs, deployment test 1) |
| Planted refund bug (`total - released`) | `invariant_tokensConserved` passed; `invariant_solvent` failed (`0 < 147715848554033485540334`); counterexample `warp(uint256)` (selector e5d6bf02) then `revoke()` (b6549f75, computed with keccak-256); `test_regression_revokeKeepsVestedButUnreleased` failed; all other unit and fuzz tests passed |
| Mutant `t < cliff` → `t <= cliff` | Killed by `test_cliffReleasesAccruedAmount` and `testFuzz_releaseNeverExceedsTotal` |
| Mutant: delete `released += amount` | Killed by `invariant_solvent` and `testFuzz_releaseNeverExceedsTotal` |
| Mutant `t >= start + duration` → `>` | Survived, all 12 passing (equivalent mutant) |
| Fork test with USDT, safe transfer helper | Passed. Mainnet fork via publicnode RPC pinned to block 26,684,450. An attempt at block 21,000,000 failed because the public RPC requires a token for archive requests |
| Slither 0.11.6 on the final contract (solc 0.8.28 from the Hardhat cache, venv in the scratchpad) | 102 detectors, 7 results: `incorrect-equality` ×2 (Medium), `timestamp` ×4 (Low), `low-level-calls` ×1 (Informational) |
| Slither on the bare `token.transfer(to, amount);` variant | `unchecked-transfer` reported (plus incorrect-equality and timestamp) |
| Slither on the refund-bug variant | No new detector: only incorrect-equality, timestamp and low-level-calls (6 results) |
| Final run of the article code, fork test reading `MAINNET_RPC_URL` | 13 passing (fork pinned to a block 3 below the chain head at run time) |
| Fork test with `if (!token.transfer(to, amount)) revert` | Failed: "Function returned an unexpected amount of data"; the local suite still passed 12/12 |

The fork test in `code/` is identical to the article's version.

## Quoted sources

| Claim | Source text | URL |
|---|---|---|
| Testing before mainnet is a minimum requirement | "a minimum requirement for security" | [ethereum.org testing](https://ethereum.org/en/developers/docs/smart-contracts/testing/) |
| Negative tests | "check if a function fails for the wrong inputs" | Same |
| Automated tools miss bugs | "can miss certain bugs" | Same |
| Foundry fuzz default 256 runs | "runs the test multiple times (256 by default)" | [Foundry testing](https://getfoundry.sh/forge/testing) |
| Prefer `bound()` | Best-practices table: "Use bound() instead of vm.assume()" | [Foundry invariant guide](https://getfoundry.sh/guides/invariant-testing) |
| Invariant testing definition | "runs random sequences of function calls and checks invariants after each call" | Same |
| Pin fork blocks | "Always use --fork-block-number for reproducible tests" | [Foundry fork testing](https://getfoundry.sh/guides/fork-testing) |
| forge script simulates by default | "Simulate a deployment (no transactions sent)"; broadcast with `--broadcast` | [Foundry scripting](https://getfoundry.sh/forge/scripting) |
| Coverage limits | "100% line coverage does not necessarily mean every outcome was tested"; coverage "disables optimizer settings and viaIR by default" | [Foundry coverage](https://getfoundry.sh/guides/coverage) |
| Hardhat Ignition | "a declarative system for deploying smart contracts on Ethereum" | [Hardhat Ignition](https://hardhat.org/ignition) |
| Slither speed | "Average execution time of less than 1 second per contract" | [Slither](https://github.com/crytic/slither) |
| Slither detectors `low-level-calls` (Informational), `timestamp` (Low), `unchecked-transfer` (High) | README detector table | Same (raw README fetched via curl) |
| Gambit | "a state-of-the-art mutation system for Solidity" | [Gambit](https://github.com/Certora/gambit) |
| OpenZeppelin validateUpgrade | "Validates a new implementation contract in comparison with a reference contract, but does not deploy it" | [OZ Upgrades Foundry API](https://docs.openzeppelin.com/upgrades-plugins/foundry/api/Upgrades) |
| Sepolia default; Holesky deprecated Sept 2025 | "Sepolia is the recommended default testnet for application development"; "deprecated as of September 2025" | [ethereum.org networks](https://ethereum.org/en/developers/docs/networks/) |
| Invariant-first design | Article thesis | [Trail of Bits](https://blog.trailofbits.com/2025/02/12/the-call-for-invariant-driven-development/) |

## Hedged or labelled as ours

- The release gates table is labelled "ours, not a standard".
- "We do not audit our own code for launch" is the site's existing stated position (advisory and security pillar, quality page).
- The contract is labelled illustrative and not audited.

## Not claimed

- No coverage percentages, defect statistics, client results or audit outcomes.
- No claim that the tests run unchanged under `forge test`. Only Hardhat 3 was used. The tests use forge-std syntax, which Foundry also uses.
