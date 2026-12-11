# 02 · Competitor Research

**Updated 11 December 2026.** We searched "hardhat vs foundry" (US results) and read six of the ranking pages in full. The jamesbachini.com page failed with HTTP 522. No rank tracker or volume tool is connected, so no positions, traffic or volumes are claimed. The order below is the order the search tool returned, not verified Google rankings.

## Pages read

| Page | Type and date | Outline (H2s) | Strengths | Errors or gaps |
|---|---|---|---|---|
| Chainstack, "Foundry vs Hardhat: Differences in performance and developer experience" | Node vendor blog, created Mar 2022, updated Oct 2023 | Project structure, dependencies, logging, writing tests, cheatcodes, running tests (performance), deploying, cast, summary table | Hands-on code; summary table (11 rows); its own benchmark repo | Predates Hardhat 3. Says Hardhat tests are JavaScript only and chain state can only be changed by forking. Uses ds-test, `HEVM_ADDRESS` and `testFail`. Benchmark is a single run on a small project with no versions given |
| MetaMask, "Hardhat vs Foundry: Choosing the Right Ethereum Development Tool" | Wallet vendor blog, May 2024 | About each, technical comparison, installation, local deployment, testnet deployment, testing, conclusion | Install and deploy walkthroughs for both tools | Says Foundry needs Rust installed and is "relatively new". Hardhat testing shown as JavaScript only. Code errors (a `uint >= 0` assertion that is always true; `--rpc-url` with no value). No fuzzing, coverage, gas or verification |
| DEV, Drilon Hametaj, "Hardhat vs Foundry in 2026" | Developer opinion | Hardhat approach, Foundry approach, my recommendation, the real answer | Practical "use both" advice; plugin names | Unsourced "5–10× faster". Cites a `forge fuzz` command that does not exist (fuzzing runs under `forge test`). Treats Hardhat tests as JavaScript/TypeScript only |
| DEV, Pavel Espitia, "Foundry vs Hardhat in 2026" | Developer opinion | TL;DR, installation, test speed (table), test ergonomics, plugins (table), where each wins, what changed in 2026 | The only third-party page that covers Hardhat 3 Solidity tests; a tool-by-tool plugin table | Benchmark is one unsourced run on one laptop. Claims Hardhat 3 reads `foundry.toml`, which the official migration guide contradicts (settings are ported by hand) |
| Startupik, "Hardhat vs Foundry: Which Smart Contract Framework Is Better?" | Startup media, Mar 2026 | Where Hardhat is the safe default, why Foundry won mindshare, the trade-off, day-to-day experience, startup workflows, shortcomings, decision table | Decision framing for startups; "when each is a bad fit" | No Hardhat 3, no code, no versions, no sources; opinion only |
| Hardhat, "Migrate from Foundry" | Official vendor documentation (Nomic Foundation) | Before starting, setting up Hardhat 3, Solidity config, dependencies, Solidity tests, scripts and deployments, migration blockers | Authoritative on what Hardhat 3 supports (Solidity tests, cheatcodes, fuzz and invariant config, `remappings.txt`) | Vendor framing ("a full replacement for Foundry"); no comparison table |

## What the ranking pages cover (count of six)

| Subtopic | Pages | On our page before 11 Dec update |
|---|---|---|
| Test language (Solidity vs TypeScript) | 6 | Yes |
| Plugin ecosystem | 5 | Yes (ecosystem table) |
| Deployment (Ignition, `forge script`, `forge create`) | 5 | Yes |
| Speed claims | 5 | Yes, with no invented numbers |
| Using both together | 5 | Yes |
| Installation commands | 4 | **No: added** "Getting started with each framework" table |
| Local node (anvil vs Hardhat node) | 5 | Partly: `hardhat node` was not named. **Added** |
| Fuzzing / invariant testing | 4 / 3 | Yes, with code |
| Forking, debugging, gas reports, coverage, verification, cheatcodes | 2–4 each | Yes (comparison table) |
| Migration | 2 | Yes, both directions plus CI |
| FAQ section | 0 | Yes (now 13) |

## Gaps we filled on 11 December

1. **Getting-started table** with each tool's prerequisites, install, init, test and local-node commands, taken from the official docs (Node.js 22.13.0+ for Hardhat 3; `getfoundry.sh/install`, then `foundryup`).
2. **"Outdated Claims You Will Still See"** table. Five of the six pages repeat at least one claim that the current docs contradict. A sourced correction list is something no ranking page offers.
3. **`npx hardhat node`** named in the ecosystem table and the new setup table.
4. **FAQ "Do I need Rust to use Foundry?"**, answering the MetaMask page's error directly.

## What we deliberately did not copy

- Benchmark tables (Chainstack, Pavel Espitia). They are single unsourced runs on Hardhat 2 or on unstated hardware. Our page explains what drives speed and how to time your own suite.
- "Foundry is the default for serious DeFi" and similar adoption claims. No source measures it.

Typical competitor score against the rubric in file 10: about 30–45 / 100. Pavel Espitia's post is the strongest third-party page.
