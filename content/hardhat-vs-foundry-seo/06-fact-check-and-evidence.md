# 06 · Fact Check and Evidence

All checked 11 December 2026. "Official" = maintainer documentation, repository or release page.

## Versions and status

| Claim on page | Source |
|---|---|
| Hardhat 3.25.0, released 9 Dec 2026, latest | https://github.com/NomicFoundation/hardhat/releases |
| Foundry 1.10.1, released 26 Nov 2026, latest stable | https://github.com/foundry-rs/foundry/releases (releases/latest) |
| Hardhat 3 "stable and production ready"; Hardhat 2 end of life at the earlier of Hegota mainnet activation or 1 June 2027; no releases after | https://hardhat.org/docs/reference/hardhat-2-end-of-life |
| EDR is written in Rust (REVM), runs unit, fuzz and invariant Solidity tests with Foundry-compatible cheatcodes, console.log, coverage, gas reports | https://github.com/NomicFoundation/edr (README) |

## Hardhat 3

| Claim | Source |
|---|---|
| Foundry-compatible Solidity tests, fuzz and invariant; TypeScript tests alongside | https://hardhat.org/docs/hardhat3/whats-new |
| Test runners: node:test (recommended) and Mocha as plugins; ESM config; declarative config; plugins array | same; https://hardhat.org/docs/guides/testing/using-viem |
| `.t.sol` naming, `setUp()`, `test` prefix, forge-std install `github:foundry-rs/forge-std#v1.16.2`; `hardhat test solidity` / `nodejs` | https://hardhat.org/docs/guides/testing/using-solidity ; https://hardhat.org/docs/migrate-from-foundry |
| Every `.sol` under `test/` and `.t.sol` in sources treated as tests; "no plugin required" | https://hardhat.org/docs/migrate-from-foundry |
| Reads `remappings.txt` (incl. in npm packages and submodules); supports git submodules and npm | same |
| Build and test profiles don't inherit | same |
| `test.solidity.fuzz.runs` default 256; `test.solidity.invariant` runs 256, depth 500 | https://hardhat.org/docs/reference/configuration |
| TypeScript tests: no built-in fuzzing (Solidity tests are where fuzz/invariant are available) | https://hardhat.org/docs/guides/testing |
| `--coverage` built in (terminal, LCOV, HTML) | https://hardhat.org/docs/guides/testing/code-coverage |
| `--gas-stats`, `--gas-stats-json` | https://hardhat.org/docs/guides/testing/gas-statistics |
| Traces: `-vvv` shows traces for failing Solidity tests | https://hardhat.org/docs/guides/execution-traces |
| Forking: `networks.X.forking.url` (edr-simulated), `test.solidity.forking`, fork cheatcodes; `network.create("mainnetFork")` | https://hardhat.org/docs/guides/forking |
| `hre.network.create()`, `viem.deployContract`, `viem.assertions.revertWith`, `networkHelpers.loadFixture` | https://hardhat.org/docs/guides/testing/using-viem |
| Chain types: Ethereum Mainnet, OP Mainnet, generic fallback; `--chain-type op` | whats-new; using-solidity |
| Ignition: `buildModule`, `m.contract`, `m.call`; journal in `ignition/deployments/`; recovers from errors and resumes interrupted/modified deployments | https://hardhat.org/ignition/docs ; https://hardhat.org/docs/guides/deployment/using-ignition |
| `hardhat verify --network X ADDRESS`; Etherscan, Blockscout, Sourcify; all three by default; Etherscan needs API key | https://hardhat.org/docs/guides/smart-contract-verification |
| Toolboxes `hardhat-toolbox-viem`, `hardhat-toolbox-mocha-ethers` | configuration reference; using-ethers guide |
| "Full replacement for Foundry" (vendor claim, attributed on page) | https://hardhat.org/docs/migrate-from-foundry |

## Foundry

| Claim | Source |
|---|---|
| forge, cast, anvil, chisel descriptions | https://github.com/foundry-rs/foundry |
| `.t.sol`, `setUp`, `test` prefix; `testFail` removed; verbosity `-vv`…`-vvvvv` | https://getfoundry.sh/forge/testing |
| Fuzz: functions with parameters, 256 runs by default; `vm.assume`, `bound` | same; https://getfoundry.sh/config/testing |
| Invariant: `invariant_` functions, handlers, `targetContract`, `afterInvariant()` | https://getfoundry.sh/guides/invariant-testing |
| Forking: `--fork-url`, `--fork-block-number`, `vm.createSelectFork(urlOrAlias)`, `[rpc_endpoints]` | forge/testing; cheatcode reference |
| `--gas-report`, `forge snapshot`, `forge coverage` | forge/testing; getfoundry.sh reference index |
| `forge script … --broadcast --verify`; `vm.startBroadcast`; `broadcast/` folder; `--resume` with recovery state from 1.8.4 | https://getfoundry.sh/forge/scripting |
| `forge create`; `--account` keystore | getfoundry.sh reference index |
| Verifiers: etherscan (default), sourcify, blockscout | https://getfoundry.sh/reference/common/verifier-options |
| git submodules in `lib/`, remappings; Hardhat compatibility `libs = ["lib","node_modules"]`; Soldeer alternative | https://getfoundry.sh/projects/dependencies |
| Benchmarks page compares Foundry versions only | https://www.getfoundry.sh/benchmarks |
| `foundry-toolchain` GitHub Action ("GitHub action to install Foundry", active) | https://github.com/foundry-rs/foundry-toolchain |

## Claims removed from the old page and supplement

| Old claim | Why removed |
|---|---|
| "Foundry has become the production standard" | No adoption data |
| "10–100× faster", "10-minute vs 6-second suite" | No reproducible benchmark; compares Hardhat 2 |
| Hardhat fuzz "Limited", invariant "Not built-in", gas "Plugin required" | Wrong for Hardhat 3 |
| "Industry adoption: Declining for new projects" | No data |
| `forge fuzz` | Not a Foundry command; fuzzing runs under `forge test` |
| "We write all new smart contract projects in Foundry"; "For a new protocol… we start with Foundry"; "Most teams we have moved finish… two or three sprints" | Unverifiable company experience |
| "Download the Framework Guide" | No such asset |

## Not claimed (could not verify)

Ignition `--verify` flag and CREATE2 strategy flag (docs pages read did not show them); any head-to-head speed number; adoption or market share; Foundry's exact invariant `depth` default (Foundry docs show 500 in config reference and 100 in the invariant guide; the page gives no Foundry depth figure).
