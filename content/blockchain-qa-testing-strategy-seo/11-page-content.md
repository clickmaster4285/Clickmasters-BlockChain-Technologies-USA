<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research, sources and fact-check in 01–07, 06)
SEO title: Blockchain Testing Services and QA | ClickMasters
Meta description: Blockchain testing services for smart contracts and dApps: invariant and fuzz testing, mutation scores, fork and testnet rehearsals, and wallet E2E tests.
URL: /services/blockchain-qa-testing-strategy (unchanged)
Breadcrumb: Home › Services › QA and Testing
Primary keyword: blockchain testing services
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# Blockchain QA and Testing Services for Smart Contracts and dApps

**We test blockchain products the way attackers and real users will use them: invariant and fuzz campaigns against your contracts, mutation testing to prove the tests work, rehearsals on mainnet forks and testnets, and end-to-end runs with real wallets.** You get a test suite that runs in CI, a report your auditor can start from, and release gates your team keeps.

**[Book a Free Strategy Call](/contact)** · [See how we deliver](#the-prove-testing-method)

- Founded in 2022 [CONFIRM]
- Invariants written before campaigns run
- Mutation score reported, not only coverage
- You own the code, keys and accounts

> - **What it is:** blockchain QA and testing is the work that shows smart contracts and the apps around them behave correctly under any order of calls, any input and any wallet, before and after launch. It runs from static analysis and unit tests through fuzzing, invariant testing, fork and testnet rehearsals, wallet end-to-end tests and production monitoring.
> - **Who it is for:** teams preparing for an audit or a mainnet launch, teams shipping dApp releases to real users, and teams that inherited code with few tests.
> - **Key trade-off:** testing cannot replace an independent audit, and an audit cannot replace testing. Testing runs on every change; an audit reviews one commit. A focused testing sprint typically takes 2–5 weeks.

---

## What Our Blockchain Testing Services Cover

This page covers the testing the build side does: designing what to test, writing and running the tests, and turning the results into evidence. The independent review of a frozen commit is a separate service, explained on our [smart contract audit process](/process/smart-contract-audit-process) page.

A testing engagement covers:

- **Contracts:** unit, fuzz and invariant tests, static analysis, symbolic checks for critical maths, and mutation testing of the suite itself.
- **Integrations:** tests on a pinned mainnet fork against the real tokens, oracles, pools and bridges you depend on.
- **Upgrades and deployments:** storage-layout checks, upgrade rehearsals and deployment scripts run end to end before mainnet.
- **Frontend and wallets:** end-to-end tests that connect real and mocked wallets, sign transactions and check that the screen matches the chain.
- **Release gates:** CI checks that block a merge or a release when an invariant, a gas budget or a mutation threshold fails.
- **After launch:** the same invariants turned into monitors and alerts.

We test Solidity and Vyper on Ethereum and its layer 2 networks, and Rust programs on Solana. Move and other languages are scoped case by case.

Two common assumptions in testing plans are out of date. No standard sets 95% line coverage as an "industry standard minimum". And OpenZeppelin Defender, still named in some plans, shut down on 1 July 2026 ([OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender)).

ClickMasters, founded in 2022, has delivered 1,000+ projects. On a testing engagement, the first thing you receive is a written list of the properties your system must keep and how each one will be tested. [CONFIRM: since 2022 and 1,000+ projects are approved positioning]

## Why Testing Still Matters When Most Losses Are Not Code Bugs

The largest losses of 2025 and 2026 came through keys, signing tools and configuration, not contract code. Bybit, Drift and Kelp DAO lost money that no test suite would have saved. Code bugs are still the most frequent cause of loss. CertiK counted 204 code-vulnerability incidents in the first half of 2026, more than any other cause, costing $151.6 million of $1.32 billion lost ([CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report)). TRM Labs counted 125 smart contract exploits among 207 hacks in the same period ([TRM Labs](https://www.trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)).

Audits alone do not close the gap. Halborn found that only 20% of the protocols in its 2025 top-100 hacks had been audited ([Halborn](https://www.halborn.com/reports/top-100-defi-hacks-2025)). Many of the 2026 code exploits hit legacy contracts or code copied from another project, which is exactly the code nobody retests.

| Incident | Date | Loss | Root cause | Test that targets it |
|---|---|---|---|---|
| Euler Finance | March 2023 | ~$197M | A donate function added in an upgrade skipped the health check, so an account could make itself insolvent and profit from its own liquidation ([BlockSec](https://blocksec.com/blog/euler-finance-incident-the-largest-hack-of-2023)) | Solvency invariant: no account is unhealthy after any action |
| Penpie | September 2024 | ~$27M | Reentrancy in reward harvesting through a fake market ([Halborn](https://www.halborn.com/blog/post/explained-the-penpie-hack-september-2024)) | Stateful fuzzing with malicious-token handlers; reward-accounting invariant |
| Cetus (Sui) | May 2025 | ~$223M | An overflow check in a maths library used the wrong mask; audits of the protocol did not catch it ([Dedaub](https://dedaub.com/blog/the-cetus-amm-200m-hack-how-a-flawed-overflow-check-led-to-catastrophic-loss/)) | Boundary fuzzing of maths libraries with real overflow inputs |
| Resupply | June 2025 | ~$9.8M | A new, nearly empty vault let a donation push the exchange rate to zero, so 1 wei of collateral borrowed the market's funds ([Halborn](https://www.halborn.com/blog/post/explained-the-resupply-hack-june-2025)) | Empty-vault and donation scenarios; "rate never zero" invariant |
| Balancer v2 | November 2025 | More than $100M | Rounding direction in a stable-pool swap path, amplified by batched micro-swaps; the bug had been in the code for years ([Trail of Bits](https://blog.trailofbits.com/2025/11/07/balancer-hack-analysis-and-guidance-for-the-defi-ecosystem/)) | Documented rounding invariants, fuzzing and mutation testing |
| Truebit | January 2026 | ~$26M | An error in an old contract let attackers mint tokens almost free ([Halborn](https://www.halborn.com/blog/post/month-in-review-top-defi-hacks-of-january-2026)) | Regression and invariant tests kept running on legacy contracts |
| Secret Network / Axelar | June 2026 | ~$4.7M | Verification checks commented out when a contract was adapted ([Halborn](https://www.halborn.com/blog/post/month-in-review-top-defi-hacks-of-june-2026)) | Mutation testing; tests that fail when a check is removed |

## Coverage Is Not the Measure

Line coverage tells you which code ran during tests, not whether any test would notice if that code were wrong. Trail of Bits found across dozens of audits that unit-test coverage "had no effect on the number or severity of security flaws" ([Trail of Bits](https://secure-contracts.com/program-analysis/index.html)). In its 2025 guidance it adds that "even test suites that achieve 100% code coverage can miss critical vulnerabilities" ([Trail of Bits](https://blog.trailofbits.com/2025/09/18/use-mutation-testing-to-find-the-bugs-your-tests-dont-catch/)).

Mutation testing measures the tests themselves. A tool makes small changes to the code, such as flipping a comparison, deleting a line or changing a rounding direction, and reruns the suite. If the tests still pass, that "mutant" survived, and a real bug in the same place would pass too. In one audit, a single surviving mutant led Trail of Bits to a high-severity issue that could have let attackers drain funds.

We report three numbers instead of one:

| Measure | What it tells you | Our target |
|---|---|---|
| Branch coverage | Which paths the tests reach | High, with every uncovered branch explained |
| Mutation score | Share of injected bugs the suite catches | Every surviving mutant in value-moving code is killed or explained |
| Invariant campaign | How many call sequences the fuzzers ran without breaking a property | Agreed run budget per invariant, rerun in CI |

We use slither-mutate, Gambit or vertigo-rs for Solidity, and Trail of Bits' newer mewt for Rust.

## Which Technique Catches Which Bug

| Technique | Catches | Misses | Tools we use |
|---|---|---|---|
| Static analysis | Known patterns: reentrancy, unchecked calls, shadowing, dangerous casts | Logic and economic errors | Slither, Aderyn |
| Unit tests | Wrong results for the cases someone thought of | Cases nobody thought of | Foundry, Hardhat 3 |
| Fuzz tests (stateless) | Edge inputs to one function: zero, max values, rounding boundaries | Bugs that need several calls in sequence | Foundry, Echidna, Medusa |
| Invariant tests (stateful fuzzing) | Sequences of calls that break a system rule, such as solvency or share price | Rules nobody wrote down | Foundry, Echidna, Medusa, Chimera |
| Symbolic execution and formal verification | Proves a property for all inputs within bounds | Properties outside the spec; very large state | Halmos, Kontrol, Certora Prover |
| Fork tests | Wrong assumptions about real tokens, oracles, pools and bridges | Future changes to those contracts | Foundry and Anvil, Tenderly Virtual TestNets |
| Testnet rehearsal | Deployment scripts, keepers, oracles, upgrade steps, timing | Mainnet liquidity and MEV | Sepolia, Hoodi, Solana devnet |
| Wallet end-to-end tests | Broken connection, signing and display flows; screen and chain mismatch | Contract logic | Playwright, Synpress, wagmi mock connector, viem |
| Mutation testing | Weak tests | Missing tests for missing features | slither-mutate, Gambit, vertigo-rs |
| Monitoring | Broken invariants in production | Anything not monitored | OpenZeppelin Monitor, Tenderly, Hypernative |

Formal verification earns its cost where a small amount of code holds most of the value: AMM and vault maths, interest and liquidation formulas, token accounting and signature checks. For ordinary access control and admin flows, invariant fuzzing gives most of the assurance at a fraction of the effort.

## Invariant and Fuzz Testing

An invariant is a rule that must hold after any sequence of actions: total shares never exceed total assets, no account is unhealthy after a liquidation, the exchange rate is never zero while shares exist. We write the invariants first, from the specification and the threat model, then build "handlers" that let the fuzzer call your contracts in random order with sensible inputs, including donations, flash loans and malicious tokens.

```solidity
// Handler-based invariant test (Foundry).
// The fuzzer calls deposit, withdraw, donate and accrue on the handler in random order.
contract VaultInvariants is Test {
    Vault vault;
    VaultHandler handler;

    function setUp() public {
        vault = new Vault(new TestToken());
        handler = new VaultHandler(vault);
        targetContract(address(handler));
    }

    function invariant_solvent() public view {
        assertGe(vault.totalAssets(), vault.convertToAssets(vault.totalSupply()));
    }

    function invariant_rateNeverZero() public view {
        if (vault.totalSupply() > 0) assertGt(vault.convertToAssets(1e18), 0);
    }
}
```

Default settings are too light for value-holding code. Foundry runs 256 fuzz runs per test and 256 invariant runs of 500 calls each by default ([Foundry](https://getfoundry.sh/config/reference/testing)). We set run budgets per invariant, run long campaigns on dedicated machines, keep the corpus between runs and replay every failing sequence as a permanent regression test. Where a property must hold under several engines, we write it once with Chimera and run it under Foundry, Echidna and Medusa.

Trail of Bits makes the same argument in its guidance on invariant-driven development ([Trail of Bits](https://blog.trailofbits.com/2025/02/12/the-call-for-invariant-driven-development/)): the invariants become the specification auditors start from and the rules your monitors watch after launch.

## Forks, Testnets and Release Rehearsals

**Mainnet fork tests.** We test integrations against a copy of the live chain, pinned to a block so results are reproducible; Foundry's own guidance is to "always use `--fork-block-number` for reproducible tests" ([Foundry](https://getfoundry.sh/forge/tests/fork-testing)). Fork tests use fee-on-transfer and rebasing tokens, tokens that return no value, stale and extreme oracle prices, and real pool states.

**Upgrade rehearsals.** For upgradeable contracts we check storage layouts in CI, then run the real upgrade on a fork with the real admin path: multisig proposal, timelock delay and execution. See [smart contract upgrade patterns](/services/smart-contract-upgrade-patterns).

**Testnet rehearsals.** Deployment scripts, keepers, oracle updates and admin actions run on a public testnet for days, not minutes. On Ethereum, Sepolia is the default testnet for applications and Hoodi is the testnet for validators and staking; Holesky was retired in 2025 ([ethereum.org](https://ethereum.org/developers/docs/networks/)). We rehearse each network upgrade early. Glamsterdam has run on Sepolia since October 2026 and raises the contract size limit and reprices state creation, which changes deployment and gas tests ([ethereum.org](https://ethereum.org/roadmap/glamsterdam/)). If you run validators as well as contracts, rehearse losing one: our [validator failover test matrix](/blogs/ethereum-validator-disaster-recovery) lists 18 scenarios, each with the condition that must block signing.

**Chain changes that break old tests.** Since Pectra (May 2025), EIP-7702 lets ordinary accounts run code, so guards that assume `tx.origin == msg.sender` means "not a contract" no longer hold ([EIP-7702](https://eips.ethereum.org/EIPS/eip-7702); see our [Pectra upgrade explainer](/news/ethereum-pectra-upgrade)). Since Fusaka (December 2025), a single transaction is capped at 16,777,216 gas, which large deployments and batch scripts must fit under ([Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement)). Our suites include delegated-account actors and gas-cap checks.

## Frontend and Wallet End-to-End Testing

Most users meet your contracts through a web or mobile app and a wallet. We test that layer in two tiers:

- **Every commit:** the app runs against a local Anvil chain with the wagmi mock connector, which can simulate rejected connections, failed signatures and wrong networks ([wagmi](https://wagmi.sh/core/api/connectors/mock)). viem's test client mines blocks and impersonates accounts to set up exact states.
- **Every release candidate:** Playwright with Synpress drives real browser wallets through connection, network switching, approvals, signing and transaction failure, on a fork or testnet.

We build the wallet matrix from your analytics: browser extensions, mobile wallets over WalletConnect, smart accounts and multisig signers. Every flow checks that the amounts and addresses on screen match what is sent and what the chain records, because users approve what the screen shows. Mobile apps are covered in our [crypto wallet development](/services/crypto-wallet-development) and [dApp development](/services/dapp-development) work.

## Solana and Other Chains

Solana programs are tested with LiteSVM or Mollusk for fast in-process tests, and Trident for fuzzing; the older bankrun library is deprecated in favor of LiteSVM ([solana-bankrun](https://github.com/kevinheavey/solana-bankrun)). Account validation, signer checks, PDA seeds and arithmetic overflow get dedicated tests because they cause most Solana program bugs. Audits of Rust and Solana code typically cost 25%–40% more than Solidity ([Sherlock](https://www.sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)), so test evidence saves more there. See [Solidity vs Rust](/comparison/solidity-vs-rust-smart-contracts).

## Testing, Audits and Bug Bounties

| | Testing (this service) | Independent audit | Bug bounty |
|---|---|---|---|
| When | Every change, from the first commit | Once per frozen commit, before launch and major changes | From launch, continuously |
| Who | Build team plus QA engineers | Outside security reviewers | Outside researchers |
| Finds | Regressions, broken invariants, integration and wallet failures | Design flaws, missed attack paths, issues tests did not imagine | What everyone else missed, on live code |
| Typical cost | See the table below | Most DeFi audits $25,000–$100,000; re-audit $5,000–$20,000 ([Sherlock](https://www.sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)) | Median critical payout $20,000; mean $114,355 ([Immunefi](https://immunefi.com/blog/research/nearly-every-long-running-bug-bounty-program-on-immunefi-has-found-a-critical-bug/)) |

Good testing makes an audit cheaper and better. Auditors spend less time learning the system and asking basic questions, and more time on the attacks that matter. Our [audit process](/process/smart-contract-audit-process) page and [pre-audit security checklist](/tools/smart-contract-security-checklist) explain what auditors expect. We do not audit code we wrote; that review should come from an independent firm.

## AI in Testing: Useful, With Limits

We use AI tools to draft unit tests, suggest invariants and summarize fuzzer failures. We do not treat their output as evidence. In OpenAI and Paradigm's EVMbench ([OpenAI](https://openai.com/index/introducing-evmbench/)), the best agents detected up to 45.6% of known vulnerabilities. An independent re-evaluation on 22 real incidents found that no agent completed an end-to-end exploit, and concluded that agents "cannot replace human judgment" ([arXiv](https://arxiv.org/abs/2603.10795)). AI-written tests can encode a bug as expected behavior, so every generated test goes through human review and mutation testing before it counts.

## What You Receive

- **Property list:** every invariant and property, its source in the specification and how it is tested.
- **Test suite in your repository:** unit, fuzz, invariant, fork and end-to-end tests, documented and runnable with one command.
- **CI gates:** tests, static analysis, gas snapshots, storage-layout checks and a mutation threshold on every pull request.
- **Campaign report:** fuzzer and invariant run statistics, corpus, every failure found and its fix.
- **Mutation report:** score, surviving mutants and the decision on each.
- **Audit evidence pack:** scope, specification links, known issues, property list, coverage and mutation results, ready for your auditor.
- **Release report:** per release candidate, the wallet matrix run, fork and testnet results and a go/no-go list.
- **Monitoring rules:** the invariants and admin actions to watch in production, with alert thresholds.

## The PROVE Testing Method

We run testing work in five stages. Each ends with something you can review. [CONFIRM: method name, outputs and week ranges]

| Stage | What happens | Output | Typical length |
|---|---|---|---|
| 1. Profile | Read the code, specification and existing tests; run static analysis, coverage and a first mutation pass | Baseline report and test-debt list | 2–4 days |
| 2. Rank and write properties | Rank risks by value at stake; write invariants and properties with your team | Property list and test plan | 2–5 days |
| 3. Operate campaigns | Build handlers; run fuzz, invariant and symbolic campaigns; fix and retest | Campaign report, new tests, findings | 1–3 weeks |
| 4. Verify in real conditions | Fork tests, upgrade rehearsal, testnet run, wallet end-to-end tests | Release report | 3–7 days |
| 5. Evidence and handoff | CI gates, audit evidence pack, monitoring rules, handoff session | Evidence pack and CI in your repository | 2–3 days |

## Cost and Timeline Ranges

These are typical ranges for testing work only, not quotes. [CONFIRM: testing engagement prices]

| Engagement | Typical scope | Price | Typical length |
|---|---|---|---|
| Test strategy review | Review an existing suite; baseline coverage and mutation score; prioritized test plan | $4,000–$10,000 | 1–2 weeks |
| Audit-readiness testing sprint | One protocol or contract set: invariants, fuzz campaigns, mutation testing, audit evidence pack | $12,000–$35,000 | 2–5 weeks |
| dApp release QA | Wallet end-to-end suite, fork and testnet rehearsal, release report | $8,000–$20,000 to set up; then per release | 2–4 weeks |
| Ongoing QA retainer | Tests for every change, campaigns rerun, release reports, monitoring rules kept current | From $6,000 a month | Monthly |

Costs grow with the amount of value-moving code, the number of chains and integrations, upgradeable contracts, non-EVM languages and how much test debt exists. For comparison, generalist QA firms rarely publish prices; one lists a three-person QA team at about $12,000–$15,000 a month ([QASource](https://qasource.com/blockchain-testing-services)). Build costs are on our [blockchain development services](/services/blockchain-development-services) and [startups](/services/blockchain-development-startups) pages.

## When We Are Not the Right Fit

- You need an independent audit of finished code: hire an audit firm. Our testing makes that audit more useful, but it is not one. See [hire a smart contract auditor](/hire/hire-smart-contract-auditor).
- You want a coverage number for a pitch deck rather than tests that catch bugs.
- Your main risk sits in keys and signing, not code: start with [crypto wallet key management](/process/crypto-wallet-key-management) and [blockchain architecture design](/process/blockchain-architecture-design).
- You need load testing of enterprise node networks only; we cover that only as part of a wider build.

## ClickMasters Compared With a Typical Blockchain QA Vendor

| Question | Typical QA vendor | ClickMasters |
|---|---|---|
| What is tested | Functions and screens | System invariants, integrations, upgrades, wallets |
| Quality measure | Line coverage | Branch coverage, mutation score and invariant campaigns |
| Fuzzing | Named as a tool, if at all | Handler-based campaigns with run budgets and kept corpus |
| Real-world conditions | Local chain or testnet | Pinned mainnet forks, upgrade rehearsals, testnet runs |
| Wallets | "Wallet testing" | Wallet matrix from your analytics; screen-vs-chain checks |
| Audit support | Test report | Audit evidence pack with properties and known issues |
| After launch | Ends at release | Invariants turned into monitors |
| Price | Quote only | Published ranges |

## Related Services and Guides

- [Smart contract development](/services/smart-contract-development) for contracts built with this testing from the start.
- [DeFi development](/services/defi-development-company) for protocols where economic invariants matter most.
- [DeFi protocol security](/process/defi-protocol-security) for attack categories to test against.
- [How to test device traceability data](/blogs/medical-device-traceability-data-validation) for source-data rules and a tested UDI script.
- [Blockchain oracle integration](/process/blockchain-oracle-integration) and [cross-chain bridge architecture](/process/cross-chain-bridge-architecture) for integration risks.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) for permissioned networks that need test evidence for risk reviews.
- [Hardhat vs Foundry](/comparison/hardhat-vs-foundry) for choosing a test framework.
- [Smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment) for a worked test plan on one contract, with the fuzz, invariant, fork and mutation results.
- [Grant milestone verification](/blogs/blockchain-grant-milestone-verification) for a worked example of testing approval, dispute and release logic.
- [P2P lending servicer migration](/blogs/p2p-lending-backup-servicer-migration) for reconciliation and cutover tests when a loan portfolio changes servicers.
- [Commodity reserve reconciliation](/blogs/commodity-tokenization-warehouse-reconciliation) for reserve-ratio, duplicate receipt, stale attestation and pause-and-recovery tests in commodity tokenization.
- [Break-glass access in healthcare data exchange](/blogs/break-glass-access-healthcare-data-exchange) for emergency-access tests: expired grants, scope limits, repeat use, policy-engine outage and audit completeness.
- [Blockchain monitoring setup](/howto/how-to-set-up-blockchain-monitoring) for after launch.

## Frequently Asked Questions

### What do blockchain testing services include?

They cover static analysis, unit tests, fuzz and invariant testing, symbolic checks for critical maths, mutation testing of the suite, fork tests against real integrations, upgrade and testnet rehearsals, and wallet end-to-end tests of the app. The output is a test suite in CI, campaign and mutation reports, and an evidence pack for auditors.

### How is testing different from a smart contract audit?

Testing is done by the build side on every change and checks that the system keeps its rules. An audit is an independent review of one frozen commit that looks for flaws the team did not imagine. You need both: testing makes the audit faster and more useful, and the audit catches what tests were never written for.

### How much does blockchain QA cost?

Our test strategy reviews typically cost $4,000–$10,000. An audit-readiness testing sprint for one protocol costs $12,000–$35,000, dApp release QA $8,000–$20,000 to set up, and an ongoing retainer starts at $6,000 a month. The independent audit is priced separately.

### How long does a testing engagement take?

A review of an existing suite takes one to two weeks. A testing sprint before an audit takes two to five weeks, depending on how much value-moving code there is and how much test debt exists. Release QA setup takes two to four weeks, then runs with each release.

### What test coverage do we need before an audit?

There is no industry standard figure. Aim for high branch coverage with every uncovered branch explained, but judge the suite by its mutation score and its invariant campaigns. Trail of Bits found that coverage alone had no effect on the number or severity of security flaws.

### What is invariant testing?

Invariant testing checks that a rule, such as "total assets always cover all shares", holds after any random sequence of calls to your contracts. A fuzzer generates thousands of sequences, including donations, flash loans and odd inputs, and reports the shortest sequence that breaks the rule.

### When is formal verification worth it?

When a small amount of code holds most of the value and must be right for every input: AMM and vault maths, interest and liquidation formulas, token accounting and signature checks. For most other code, invariant fuzzing gives most of the assurance for much less effort.

### Do you test Solana programs?

Yes. We test Solana programs written in Rust with LiteSVM or Mollusk for fast tests and Trident for fuzzing, with dedicated tests for account validation, signer checks and arithmetic. Other chains, such as Move-based ones, are scoped case by case.

### Can you take over a codebase with few or no tests?

Yes. We start with a baseline of static analysis, coverage and a mutation pass, rank the untested code by the value it controls, and write properties and tests for the riskiest parts first. You get a test-debt list and a plan, not a rewrite.

### Do you test the frontend and wallets?

Yes. Every commit runs against a local chain with a mocked wallet, and every release candidate runs with real browser wallets through Playwright and Synpress. Each flow checks that what the screen shows matches what is signed and what the chain records.

### Can AI write our tests?

AI tools can draft tests and suggest invariants, and we use them for that. But AI-written tests can encode a bug as expected behavior, and in independent tests agents still miss many vulnerabilities and fail at real end-to-end exploits. Every generated test is reviewed and checked with mutation testing before it counts.

### Does testing continue after launch?

It should. The invariants from testing become monitoring rules that alert when a property breaks on mainnet, and every change after launch reruns the full suite, fork tests and campaigns before it ships. Many 2026 exploits hit old or copied contracts that nobody retested.

---

## Discuss Your Testing Strategy

Book a 30-minute call with a QA lead. Here is what happens next:

1. We review your code, existing tests and launch or audit dates.
2. We run a quick baseline and list the properties and risks to test first.
3. You receive a written scope and estimate for a review, a sprint, release QA or a retainer.

**[Book a Free Strategy Call](/contact)** · [Request a test strategy review](/contact)

*This page is general information, current to 4 December 2026.*
