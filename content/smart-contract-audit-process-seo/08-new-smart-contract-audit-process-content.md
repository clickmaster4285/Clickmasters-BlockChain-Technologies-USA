# Smart Contract Audit Process: Scope, Review, Findings and Launch Readiness

*Process guide · Last reviewed: [publication date] · Author/reviewer: [to be supplied by ClickMasters]*

A smart contract audit is an independent security review of a specific version of your code, carried out by people who did not write it. A useful audit runs well beyond the weeks the auditors spend reading code. The process starts with deciding what will be reviewed. It continues through preparation, review, findings, fixes and verification. It ends with a launch decision that also depends on keys, deployment settings, monitoring and incident response.

This guide follows the smart contract audit process from start to finish. It covers how scope is set, what to prepare, what auditors examine, how findings are classified and fixed, and what the final report can and cannot tell you. It also covers what still has to be in place before and after you deploy.

> - **What this guide covers:** the full audit process: scope, preparation, manual and automated review, findings and severity, remediation, fix review, the final report and launch readiness.
> - **Who it is for:** teams preparing smart contracts for an independent audit, or deciding when and how to commission one.
> - **Key limitation:** an audit gives an expert opinion on a defined scope at a single commit, within a fixed time budget. It lowers risk. It does not certify that code is secure, and it covers nothing outside its stated scope.

---

## 1. The smart contract audit process at a glance

Providers name and order these stages differently, but most engagements follow this sequence:

1. **Scope definition**: agree which contracts, commit, chains and dependencies are in scope, and which review methods will be used.
2. **Preparation**: the project team assembles the specification, architecture, tests, deployment configuration and known issues, then freezes the code.
3. **Kickoff and system walkthrough**: developers explain the design, its assumptions and the areas they are most concerned about.
4. **Threat modeling**: auditors identify actors, assets, trust assumptions, entry points and the invariants that must always hold.
5. **Manual review**: line-by-line and system-level reasoning about logic, access control, external calls, arithmetic and integrations.
6. **Tool-assisted analysis**: static analysis, fuzzing and invariant testing, symbolic execution and, where scoped, formal verification.
7. **Economic and protocol analysis**: checks whether prices, incentives, liquidity or governance can be exploited for profit. This applies where the design depends on them.
8. **Findings and draft report**: each issue is documented with location, impact, severity, a proof of concept where useful, and a recommendation.
9. **Remediation and fix review**: the team fixes or formally accepts each finding, and auditors verify the fixes.
10. **Final report and launch readiness**: the report records every finding's status. The team then confirms the deployed code, configuration, keys, monitoring and response plan.

| Stage | Project team | Auditor |
|---|---|---|
| Scope | Defines goals, risk areas, budget, deadline | Proposes method, team and duration |
| Preparation | Builds package, freezes commit | Confirms readiness |
| Review | Answers questions quickly | Reviews, tests, documents findings |
| Remediation | Fixes, tests, documents decisions | Verifies fixes |
| Launch | Verifies deployment, sets controls | Optionally reviews deployment details if scoped |

---

## 2. What a smart contract audit is — and what it is not

Many providers use "security review" and "audit" interchangeably. Under either name, the engagement has three properties:

- **Independent.** The reviewers did not design or build the code and have no incentive to downplay what they find. A review by the team that wrote the code can still be valuable preparation, but it is an internal review.
- **Bounded.** It covers named files at a named commit, using agreed methods, within a fixed time budget.
- **Point-in-time.** Its conclusions apply to the reviewed code. Code changed afterwards is outside them.

### Audits compared with related security activities

These activities complement each other. None of them substitutes for another.

| Activity | What it does | What it does not do |
|---|---|---|
| **Internal code review** | Team members check each other's changes | Bring independent assumptions |
| **Automated scanning** | Matches code against known vulnerability patterns | Understand what the protocol is *supposed* to do; it produces false positives and misses logic flaws |
| **Fuzzing and invariant testing** | Runs huge numbers of inputs and call sequences to break stated properties | Check properties nobody wrote down |
| **Formal verification** | Proves mathematically that code satisfies a formal specification | Prove anything outside that specification. A wrong specification gives a wrong assurance |
| **Security audit** | Expert, independent review of a defined scope with a written report | Guarantee absence of bugs or cover out-of-scope systems |
| **Competitive review (contest)** | Many independent researchers review the code in a fixed window for rewards | Ensure every part of the code receives structured attention |
| **Penetration testing** | Attacks running systems such as front-ends, APIs, nodes and cloud infrastructure | Review contract source, unless scoped to do so |
| **Bug bounty** | Pays outside researchers to report vulnerabilities responsibly after launch | Provide a review on a schedule, or any coverage |
| **Monitoring** | Detects suspicious on-chain activity and alerts responders | Prevent a design flaw from existing |

### What an audit does not establish

- **It is not a guarantee.** ethereum.org advises teams not to treat audits as "a silver bullet". The Security Alliance's SEAL Frameworks states that audits "do not guarantee bug-free code". Audited protocols have been exploited. Euler Finance lost roughly $197 million in March 2023 through a logic flaw in a function added in an upgrade, most of which was later recovered. Public reporting indicates that code had been reviewed.
- **It does not cover operational security unless that is scoped.** Several of the largest losses involved no contract bug at all. In the Ronin bridge incident (March 2022), attackers controlled five of nine validator keys. In the Bybit incident (February 2025), the FBI attributed the theft to a compromise of wallet infrastructure that altered the transaction signers approved. A smart contract audit does not review private-key custody, signing workflows, cloud accounts or front-end hosting.
- **It does not certify legal or regulatory compliance.** It is a technical review. Securities, AML, consumer-protection and data-protection questions need separate legal analysis.
- **It does not cover code you change afterwards.** This includes "small" changes and different deployment parameters.

---

## 3. Defining the audit scope

Scope determines what the audit can tell you. Anything not in scope becomes an assumption, and the report will say nothing about it.

### What goes into a scope definition

| Element | Questions to settle |
|---|---|
| **Repository and commit** | Which exact commit hash will be reviewed? |
| **Files and contracts** | Which contracts are in scope? Are interfaces, libraries, mocks and scripts excluded? |
| **Dependencies** | Which external libraries are treated as trusted, and at which versions? Which are reviewed? |
| **Chains and environments** | Which networks will the code run on? Do chain-specific behaviours matter, such as precompiles, gas rules or L2 sequencing? |
| **Integrations** | Which oracles, tokens, bridges and external protocols does the code call or accept? |
| **Deployment and upgrade** | Are deployment scripts, initialization parameters and upgrade procedures in scope? |
| **Off-chain components** | Are keepers, relayers, signers, indexers or front-ends in scope? (Usually not, unless agreed.) |
| **Methods** | Which of manual review, fuzzing campaigns, formal verification and economic analysis are included, and for which components? |
| **Team and time** | How many reviewers, at what seniority, for how many weeks? |
| **Fix review** | Is it included? How many rounds? What is the time window? |

### How scope affects coverage, cost and time

Every component added to scope needs review time, and every component left out becomes a trust assumption. For example, if a bridge contract is in scope but the relayer that submits messages is not, the report can only say the contract behaves correctly *if* the relayer behaves as described. Expanding scope after the engagement starts usually means re-quoting and rescheduling. Decide early which components carry the most value and complexity, and make sure those are covered.

---

## 4. Preparing for the audit

Auditors spend a fixed number of days on your code. Every hour they spend working out what the system is supposed to do is an hour not spent finding ways to break it.

### The preparation package

| Item | Why auditors need it |
|---|---|
| **Technical specification** | Describes intended behaviour, actors, flows, parameters and edge cases. Auditors need it to recognise logic errors |
| **Architecture and interaction diagrams** | Show contract relationships, trust boundaries and external calls |
| **Roles and permissions matrix** | Lists who can pause, upgrade, mint, set fees or move funds, and through which key, multisig or timelock |
| **Invariants** | Properties that must always hold (for example, "total shares can always be redeemed for at most total assets"). They guide manual reasoning and fuzzing |
| **Runnable test suite** | Clean-checkout build and test commands, including failure paths and, where relevant, fork tests against live integrations |
| **Known issues and accepted risks** | Prevents duplicate findings and documents decisions already made |
| **Dependency list** | Libraries and versions, oracles, supported tokens, external protocols |
| **Deployment configuration** | Scripts, constructor and initializer arguments, role assignments, chain-specific addresses |
| **Upgrade design** | Proxy pattern, upgrade authority, storage-layout approach |
| **Economic assumptions** | Price sources, staleness limits, liquidity assumptions, parameter ranges |
| **Previous audit reports and diffs** | Allow a diff-focused review and show earlier risk decisions |

For an item-by-item checklist, use the [smart contract audit preparation checklist](https://clickmastersblockchaintechnologies.com/calculators/smart-contract-audit-preparation).

### Why the specification matters most

Automated tools and pattern-based review can find code that is *unsafe*. Only a description of intended behaviour can reveal code that is *wrong*. Suppose a lending function lets users withdraw collateral without checking the health of their position. That code is syntactically fine. Whether it is a critical bug depends on what the protocol promises. Without a specification, auditors have to infer intent from the code itself, which means inferring intent from the bug. The guide on [writing a blockchain technical specification](https://clickmastersblockchaintechnologies.com/howto/how-to-write-blockchain-technical-specification) covers what to include.

### Tests: what auditors actually need

Auditors need tests they can run, extend and use to build proofs of concept. Coverage reports help you find untested code. However, **no recognised standard sets a coverage percentage that makes code audit-ready.** A suite can execute every line without asserting anything meaningful. A smaller suite with strong assertions, failure-path tests and invariant tests is more useful. Prioritise:

- tests that encode the specification, including expected reverts;
- invariant (stateful) tests for accounting and solvency properties;
- fork tests against real tokens, oracles and protocols you integrate with;
- the deployment script exercised in tests, so configuration is tested as well as code.

### Code freeze and the audit commit

Freeze the code at the audit commit. Changing the target mid-review wastes auditor time and can leave parts of the codebase reviewed against an outdated version. If a change is unavoidable, agree it explicitly with the auditor and record the new commit.

### When to start

Book early, because established reviewers are often scheduled weeks ahead. Do not book so early that the code is still changing. Teams building complex protocols often benefit from staging the work:

- a **design review** of architecture and economic mechanisms before most code exists, when changes are cheap;
- an **implementation audit** once the code is feature-complete and frozen;
- a **focused review** of later diffs or upgrades.

---

## 5. Choosing an auditor and engagement model

### Selection criteria

- **Relevant experience** with your protocol type, such as lending, AMMs, bridges or account abstraction, and with your language and chain. Ask for public reports on similar systems.
- **Methodology.** Ask how much time goes to manual review versus tooling, whether invariant or fuzzing campaigns are included, and whether economic analysis or formal verification is available.
- **Team.** Who will review the code, how many reviewers, and for how long?
- **Independence.** The auditor should have no role in building the code and no undisclosed financial interest in the project.
- **Report quality.** Read sample reports. Look for clear scope, commit hashes, reproducible findings, actionable recommendations and fix statuses.
- **Fix review terms.** Check whether verification is included, the number of rounds and the time window.
- **Publication terms.** Confirm who can publish the report and how unresolved issues are handled.

For a comparison of providers, see [top smart contract auditors and how to choose](https://clickmastersblockchaintechnologies.com/listicles/top-smart-contract-auditors).

### Engagement models compared

| Model | Best suited to | Limitations |
|---|---|---|
| **Firm audit** (dedicated team, fixed scope) | Structured, accountable review of a defined codebase | Limited by the team's time and perspective |
| **Competitive or crowd review** | Many perspectives on a frozen codebase within a fixed window | Coverage depends on participant interest; platforms and rules change (one major contest platform closed in 2026, and another replaced contests with an AI-assisted model) |
| **Formal verification** | High-value components with precise, specifiable properties (math libraries, core accounting, access control) | Requires formal specifications, specialist time, and assurance limited to what is specified |
| **Bug bounty** | Ongoing incentive for researchers to report issues in live code | Not a pre-launch review; rewards must be credible relative to value at risk |
| **Continuous or retained review** | Teams shipping frequent upgrades | Needs clear scoping of each change |

Higher-value protocols often combine models. A common pattern is one or more firm audits, sometimes a competitive review, formal verification of critical components, and a bug bounty at launch.

---

## 6. Threat modeling and system understanding

Before hunting for bugs, auditors build a model of what could go wrong and for whom. This step shapes where review time goes.

- **Actors:** users, liquidity providers, liquidators, keepers, administrators, governance, oracle operators, bridge relayers, MEV searchers. It also includes an attacker who can borrow large amounts of capital for a single transaction.
- **Assets:** user funds, protocol reserves, governance power, privileged roles, price data, accounting state.
- **Trust assumptions:** for example, "the admin multisig acts honestly", "the oracle reports within X% of market price", "the relayer set is honest-majority". Each assumption is a boundary. Behaviour beyond it is out of scope, and it should be documented so users can see it.
- **Entry points:** every external and public function, callback and receive hook, cross-chain message handler, initializer and upgrade path.
- **Invariants:** what must never happen, such as insolvency, unbacked minting, unauthorised role changes or locked withdrawals.

A clear threat model also tells you which components need the deepest review. A 200-line function that controls bridge withdrawals deserves more attention than 2,000 lines of view helpers.

---

## 7. Manual review: what auditors examine

Human review is the core of most audits. Reviewers read the code against the specification and the threat model. They ask whether each function does what it should, and whether any sequence of calls by any actor produces an outcome the design forbids.

| Review area | What reviewers look for |
|---|---|
| **Business logic** | Deviations from the specification, missing state checks, incorrect ordering of operations |
| **Access control** | Missing or wrong permission checks, unprotected initializers, over-powerful roles, use of `tx.origin` for authorization (the Solidity documentation says never to do this) |
| **State transitions and accounting** | Share and asset math, fee accrual timing, rounding direction, balance tracking |
| **External calls and reentrancy** | State changes after external calls, callbacks through token hooks, cross-function and read-only reentrancy |
| **Arithmetic** | Precision loss, rounding that favours users over the protocol, unsafe casts, `unchecked` blocks. Solidity 0.8+ reverts on overflow by default, but other languages and inline assembly may not |
| **Signatures** | Missing nonces, chain IDs, domain separators or deadlines; malleability; unchecked signers |
| **Upgradeability and initialization** | Initializers that can be called twice or left open on implementations, storage-layout changes, unrestricted upgrade functions |
| **Token integrations** | Assumptions broken by fee-on-transfer, rebasing, non-standard return values, unusual decimals or blocklists |
| **Oracles** | Stale or manipulable prices, decimal handling, behaviour when a feed fails |
| **Governance** | Voting power that can be borrowed, quorum design, execution delays, emergency powers |
| **Cross-contract and cross-chain flows** | Message authentication, replay protection, ordering assumptions, privileged functions reachable through message handlers |

**Why human reasoning remains necessary.** Tools recognise patterns. They do not know that a liquidation bonus is too generous, or that a function should have checked an account's health. Some of the most damaging incidents were logic and design flaws that no generic detector would flag. Examples include Euler's self-liquidation path, Beanstalk's flash-loan-funded governance vote, and Mango Markets' manipulated collateral price.

---

## 8. Automated and tool-assisted analysis

Auditors use tools to widen coverage, test hypotheses and confirm findings. Tool output is a starting point that needs human triage. A clean run of a tool tells you that the tool found nothing. It does not establish that the code is secure.

### Techniques and their limits

| Technique | Strengths | Limitations |
|---|---|---|
| **Static analysis** | Fast, broad detection of known anti-patterns; suits continuous integration | False positives; little understanding of business intent or economics |
| **Fuzzing / property-based testing** | Finds unexpected inputs that break properties | Checks only the properties written; may not reach deep states |
| **Invariant (stateful) testing** | Random multi-step sequences across many actors, checking system-wide properties after each step | Quality depends on the invariants and on how test actors are modelled |
| **Symbolic execution** | Reasons over all inputs on explored paths and can produce exact counterexamples | Path explosion; loops and large state limit depth |
| **Differential testing** | Compares an implementation against a trusted reference | Needs a reference implementation |
| **Fork testing** | Exercises real integrations against a copy of live chain state | Reflects state at one moment |
| **Formal verification** | Strongest assurance for specified properties | Only as good as the specification; specialist effort; scales poorly to whole systems |

### Common tools

| Tool | Type | Notes |
|---|---|---|
| Slither | Static analysis (Solidity, Vyper) | Open source; many built-in detectors and an API for custom checks |
| Foundry (forge) | Test framework | Unit, fuzz, invariant and fork testing |
| Echidna | Property-based fuzzer | Property and assertion modes; shrinks failing cases |
| Medusa | Parallel, coverage-guided fuzzer | Inspired by Echidna; built on go-ethereum |
| Halmos | Symbolic testing | Runs Foundry-style tests with symbolic inputs |
| Mythril | Symbolic execution | Analyses EVM bytecode |
| Certora Prover | Formal verification | Specifications in CVL; open-sourced in 2025 |
| Solidity SMTChecker | Built-in formal checks | Part of the compiler |

Not every project needs every tool. A simple token may need only static analysis and good unit tests. A lending protocol justifies invariant campaigns and possibly formal verification of its core math.

**Ecosystem note.** Most mature tooling targets the EVM, Solidity and Vyper. Solana programs, Move modules on Sui and Aptos, Cairo on Starknet and Soroban on Stellar each have their own languages, failure modes and tools, so choose reviewers with experience in your ecosystem. For example, the May 2025 Cetus incident on Sui involved an overflow check in a math library that missed a case, because in Move a left shift does not abort on overflow.

### AI-assisted review

Several providers now use AI models to suggest candidate issues, triage tool output or generate tests. Treat AI output like any other tool output. It can widen the search, but each finding still needs a human to validate it, reproduce it and assess its severity. A report should say which findings were confirmed by reviewers.

---

## 9. Economic and protocol-level analysis

Code can do exactly what it was written to do and still be exploitable. Economic analysis asks whether an attacker can borrow large amounts of capital, reorder transactions or move prices, and then profit at the protocol's or its users' expense.

### When it is needed

| Protocol type | Economic analysis typically needed? | Focus |
|---|---|---|
| Lending and borrowing | Yes | Oracle manipulation, liquidation incentives, bad debt under price shocks, collateral factors |
| AMMs and DEXs | Yes | Price manipulation, rounding exploitation, MEV and slippage, fee accounting |
| Vaults and yield aggregators | Usually | Share-price inflation and donation attacks, strategy risk |
| Stablecoins, derivatives | Yes | Peg mechanisms, liquidation cascades, funding and oracle design |
| Governance with treasury or upgrade power | Yes | Cost of acquiring voting power, flash-loaned votes, execution delays |
| Bridges | Yes, combined with operational review | Validator economics, rate limits, message validation |
| Fixed-supply token without integrations | Usually not | Access control and configuration matter more |

### What the analysis examines

- **Single-transaction capital.** Can someone with flash-loaned funds pass a vote, move an oracle or trigger liquidations? Beanstalk's April 2022 loss came from governance power acquired with a flash loan.
- **Oracle robustness.** How much would it cost to move each price source, and what could an attacker gain? Mango Markets (October 2022) showed how an illiquid collateral price can be pushed up and borrowed against.
- **Stress scenarios.** Does the liquidation mechanism remain solvent when prices fall fast and liquidity dries up?
- **Incentive alignment.** Can liquidators, keepers or LPs profit by acting against the protocol?
- **Parameter sensitivity.** Which parameters, at which values, turn a safe design unsafe?

Reusing heavily reviewed designs with unchanged math reduces the need for new economic work. Novel mechanisms increase it. For DeFi-specific attack patterns, see the [DeFi protocol security guide](https://clickmastersblockchaintechnologies.com/process/defi-protocol-security). For testing these scenarios before an audit, see [flash loan attack simulation](https://clickmastersblockchaintechnologies.com/service/flash-loan-attack-simulation).

---

## 10. Common vulnerability categories

The **OWASP Smart Contract Top 10 (2026)** is a current industry reference. Its categories are access control, business logic, price oracle manipulation, flash-loan-facilitated attacks, input validation, unchecked external calls, arithmetic (rounding and precision), reentrancy, integer overflow and underflow, and proxy and upgradeability vulnerabilities. The older SWC Registry is no longer actively maintained. Treat it as historical.

| Category | How it arises | How it is usually found | Typical mitigations |
|---|---|---|---|
| **Access control** | Missing checks, open initializers, single-key admin | Manual review, static analysis, deployment review | Least privilege, role separation, multisig and timelock for powerful roles |
| **Business logic** | Code diverges from intended behaviour | Manual review against the specification, invariant tests | Clear specification, invariants, design review |
| **Oracle manipulation** | Manipulable or stale price sources | Economic analysis, fork tests | Robust feeds, staleness and deviation checks, caps on illiquid assets |
| **Flash-loan-facilitated attacks** | Assumptions that capital is scarce within one transaction | Economic analysis, simulations | Snapshot-based voting, multi-block pricing, delays |
| **Reentrancy** | External call before state is updated; token callbacks | Manual review, detectors, malicious-callback tests | Checks-effects-interactions, reentrancy guards, pull payments |
| **Arithmetic and precision** | Rounding direction, precision loss, unsafe casts, unchecked math | Manual math review, fuzzing, differential tests | Consistent rounding in the protocol's favour, checked conversions |
| **Signature replay** | Missing nonce, chain ID or domain separation | Manual review, tests | EIP-712 typed data with nonces and deadlines |
| **Initialization and upgradeability** | Re-callable initializers, storage collisions, unrestricted upgrades | Manual review, upgrade-safety validation tools | Lock implementation initializers, namespaced storage layouts, restricted and timelocked upgrades |
| **Denial of service** | Unbounded loops, push payments to reverting recipients | Manual review, fuzzing | Pull patterns, bounded iteration |
| **Cross-chain message validation** | Weak verification of message origin, or privileged functions reachable via messages | Adversarial review of message handling | Strict authentication, privilege separation, rate limits |

Category alone does not decide severity. A reentrancy path that only lets a caller re-enter with their own funds may be minor. One that drains a shared pool is critical. Historical examples show how differently these categories can arise:

- **Parity multisig (2017):** an uninitialized shared library was claimed and then self-destructed.
- **Nomad (2022):** an upgrade initialized a trusted root to zero, so unproven messages were accepted as proven.
- **Wormhole (2022):** signature verification was bypassed on Solana.

---

## 11. Findings and severity

### Why severity differs between providers

Most audit reports use some form of Critical, High, Medium, Low and Informational, but **there is no universal definition.**

- Some frameworks rank by impact category. Immunefi's classification, for example, places direct theft and permanent freezing of funds at the top.
- Some use an impact × likelihood matrix, as Cantina and Cyfrin's CodeHawks do, and the two map the same cells differently.
- Audit firms write their own definitions, which can include reputational impact.
- Bug-bounty and contest frameworks also contain payout-driven exclusions. For instance, issues requiring a malicious administrator may be capped at Low or treated as invalid.

The same issue can therefore carry different labels in different reports. Read the report's own severity definitions before comparing.

### Factors that determine severity

| Factor | Question |
|---|---|
| **Impact** | What happens if exploited: theft, permanently or temporarily frozen funds, insolvency, governance takeover, denial of service? |
| **Likelihood / exploitability** | How realistic is the attack? Does it need precise timing, unusual market conditions or significant capital? |
| **Required privileges** | Can anyone exploit it, or only an admin? If only an admin, is that admin trusted by design? |
| **Preconditions** | Which state must exist first, and how often does it occur? |
| **Funds at risk** | How much value is exposed, now and at expected scale? |
| **Reversibility** | Can the damage be paused, recovered or upgraded away? |
| **Protocol assumptions** | Does the issue violate a documented trust assumption, or fall outside it? |

### What a useful finding contains

- Title and severity, with the reasoning behind the severity.
- Affected code location at the audited commit.
- Description of the root cause.
- Impact and a realistic exploit scenario, with a proof of concept where it helps.
- Recommendation, which may offer more than one option.
- Status after remediation, plus the team's response.

---

## 12. Remediation

### Triage and risk decisions

For each finding, the team confirms validity, discusses severity with the auditor if it disagrees, and decides whether to fix the issue, mitigate it or accept the risk. Severity labels inform this decision but do not make it. A "Medium" finding in a contract that will hold most of the protocol's value may deserve more urgency than its label suggests. Record the reasoning, especially for any finding you do not fix.

### Implementing and regression-testing fixes

- Keep fixes minimal and focused. Do not bundle new features into remediation commits.
- Add a test that reproduces each finding and passes only once the fix is in place.
- Re-run the full suite, including fuzzing and invariant tests, because fixes can introduce new bugs.
- Document every remediation commit against the finding it addresses.

### Finding statuses

| Status | Meaning |
|---|---|
| **Fixed / Resolved** | The fix was verified by the auditor |
| **Partially fixed** | The fix reduces but does not remove the risk |
| **Mitigated** | The risk is reduced by other controls, such as caps, pauses or configuration |
| **Acknowledged** | The team accepts the risk without a code change |
| **Disputed** | The team disagrees that it is a valid issue; both positions should be recorded |

Readers of a report should look closely at "Acknowledged" items. Each one is a known risk that remains in the deployed code.

---

## 13. Fix review and re-audit

A **fix review** (also called remediation verification) is a targeted check. The auditor confirms that each fix addresses the original finding and does not introduce a new problem. It is not a fresh review of the whole codebase. Whether it is included in the original engagement, how many rounds it covers, and how long the window stays open all **vary by provider**, so confirm this before signing.

| Change after the audit | Usually sufficient | Often needed |
|---|---|---|
| Focused fixes to reported findings | Fix review | — |
| Fixes that restructure a component | Extended fix review | Additional review of the restructured component |
| New features or functions added during remediation | — | Separate review of the new code |
| Significant refactor, new integrations, changed upgrade pattern | — | New audit engagement for the changed scope |
| Later upgrades after launch | — | Review of each upgrade diff before execution |

Euler's 2023 incident is a reminder that later additions to audited code need their own review.

---

## 14. The final audit report

### What a useful report contains

- **Scope:** repository, audited commit hash, fix-review commit(s), in-scope files, exclusions.
- **Methodology:** review methods, tools, period of review, reviewers.
- **System overview** as the auditors understood it.
- **Trust assumptions and privileged roles.**
- **Severity definitions** used in that report.
- **Findings** with descriptions, impact, recommendations and **final status.**
- **Summary** counts by severity and status.
- **Disclaimer** stating the limits of the review.

### How to read an audit report

1. **Match the commit.** Is the code deployed on-chain the same as the reviewed and fix-reviewed commits? Check verified source and compiler settings.
2. **Read the scope table.** Are the contracts you care about actually in it?
3. **Read the trust assumptions.** What must you trust the team, the oracle or the multisig to do?
4. **Check unresolved findings.** Look for any "Acknowledged" or "Partially fixed" items at Medium severity or above.
5. **Check the date.** Has the code been upgraded since?
6. **Read the severity definitions** before comparing reports from different providers.

---

## 15. Launch readiness: what must be true before deployment

An audit report is one input into the launch decision. Before deployment, confirm:

| Area | What to confirm |
|---|---|
| **Code identity** | Deployed code exactly matches the reviewed and fix-reviewed commit; source is verified on the block explorer |
| **Deployment configuration** | Constructor and initializer arguments, oracle addresses, caps, fees and role assignments are correct for each chain; implementation initializers are locked |
| **Privileged keys** | No single externally owned account controls high-value functions; signers use hardware-backed keys; signer devices and processes are secured |
| **Multisig** | Threshold and signer set match the value controlled; signers independently verify and simulate transactions before signing |
| **Timelocks** | Upgrades and sensitive parameter changes are delayed where users need time to react, with clearly limited emergency paths |
| **Emergency controls** | Who can pause what, how quickly, and at any hour; pause scope is tested |
| **Monitoring** | Alerts for unusual outflows, role and ownership changes, upgrades, oracle deviations and paused states, routed to people who can act |
| **Incident response** | A written, rehearsed runbook: detect, verify, contain, communicate, remediate, with emergency contacts prepared |
| **Bug bounty** | A live programme with rewards proportionate to value at risk |
| **Dependencies** | Pinned versions; known advisories checked |
| **Known risks** | Acknowledged findings, trust assumptions and out-of-scope components documented for users |
| **Gradual exposure** | Deposit caps or a guarded launch to limit value at risk while the system proves itself |

The Bybit incident is the clearest recent example of why signing procedures belong on this list. The contracts were not the weak point. The process that showed signers what they were approving was. The [smart contract pre-launch security checklist](https://clickmastersblockchaintechnologies.com/tools/smart-contract-security-checklist) and the [DeFi protocol launch checklist](https://clickmastersblockchaintechnologies.com/calculators/defi-launch-checklist) break these checks into actionable items.

---

## 16. After deployment: keeping security current

- **Monitor continuously.** On-chain monitoring detects attacks in progress and configuration changes. If you used OpenZeppelin Defender, note that its hosted service was sunset in 2026, with open-source Monitor and Relayer tools named as successors. See [how to set up blockchain monitoring and alerting](https://clickmastersblockchaintechnologies.com/howto/how-to-set-up-blockchain-monitoring).
- **Review every upgrade.** Treat each upgrade as new code. Review the diff, validate storage-layout compatibility, test against forked state and execute through the timelock. The [upgrade patterns decision guide](https://clickmastersblockchaintechnologies.com/calculators/smart-contract-upgrade-patterns) covers the trade-offs between proxy approaches.
- **Keep the bounty live and in scope** as contracts change.
- **Rehearse incident response** and update contacts.
- **Re-assess when the environment changes.** New integrations, new chains, oracle changes, or a large increase in value locked can turn an acceptable assumption into an unacceptable one.

---

## 17. What affects audit cost and timeline

There is no reliable price list for audits, and lines of code alone predict little. Public references vary widely. The Security Alliance's SEAL Frameworks gives a per-week range of "$1,000 – $60,000 depending on complexity and auditor expertise" and calls its figures "incredibly rough estimates". One audit provider's 2026 market reference puts most engagements between roughly $5,000 and $250,000. Use such figures for orientation only, and get scoped quotes.

### Cost and timeline drivers

| Driver | Effect |
|---|---|
| **Scope breadth** | More contracts, chains and integrations mean more review time |
| **Architectural complexity** | Cross-contract interactions, upgradeability and cross-chain messaging take longer to reason about than standalone contracts |
| **Novelty** | A small diff on a well-reviewed fork needs less time than a new mechanism of the same size |
| **Math density** | Fixed-point math and rounding-sensitive accounting take more time per line |
| **Economic surface** | Price-, liquidity- or governance-dependent designs need economic analysis |
| **Methods** | Invariant campaigns and formal verification add specialist time |
| **Ecosystem** | Less common languages and chains narrow the reviewer pool |
| **Preparation quality** | Missing specifications, broken tests or changing code consume review time |
| **Team size and seniority** | More or more senior reviewers cost more per week |
| **Availability and urgency** | Established reviewers are often booked ahead; compressed timelines cost more |
| **Fix-review rounds** | Additional rounds or late changes extend the engagement |

### Why lines of code are a weak measure

A 300-line contract that controls a bridge's funds can carry more risk, and need more review, than 3,000 lines of standard token code built on well-reviewed libraries. Line counts help with scheduling. Risk depends on architecture, dependencies, value at risk and how novel the design is.

### Comparing quotes like-for-like

Before comparing quotes, line up: the commit and files in scope, the number of reviewers, the engineer-weeks, the methods included, whether economic analysis or formal verification is included, the fix-review terms, and the publication terms. A cheaper quote for less review time is a different product, not a discount.

---

## 18. Common preparation mistakes

- **Auditing unfinished code.** If features are still changing, the findings will describe code you never ship.
- **No specification.** Auditors cannot identify logic errors against undocumented intent.
- **Tests that only cover the happy path.** Nothing then checks that the code fails safely.
- **Deployment scripts and parameters excluded from review** when configuration controls critical behaviour.
- **Unclear privileged roles.** The report cannot assess centralization risk it cannot see.
- **Bundling new features into fixes.** This pushes unreviewed code into the "audited" release.
- **Treating the report as a launch approval** while keys, monitoring and incident response are not ready.
- **Marketing the audit for code that has since changed.** This misleads users and undermines trust in the report.

---

## 19. Frequently asked questions

**How long does a smart contract audit take?**
It depends on scope, complexity, review methods and auditor availability rather than code size alone. Small, standard contracts may need days. Complex protocols with economic analysis or formal verification can need several weeks of review, plus time for fixes and fix review. Allow for booking lead time as well.

**How much does a smart contract audit cost?**
There is no standard price. Public references range from a few thousand dollars to several hundred thousand per engagement, depending on the drivers listed above. Compare quotes on reviewer-weeks, methods and fix-review terms, not on the headline number.

**What should we prepare before an audit?**
A frozen commit, a technical specification, architecture diagrams, a roles matrix, invariants, a runnable test suite, a dependency list, the deployment configuration, known issues and any previous reports.

**Are automated tools enough without a manual audit?**
No. Tools are valuable for catching known patterns and testing properties, but they do not understand intended behaviour or economic incentives. A clean tool run tells you that the tool found nothing. It does not establish that the code is secure.

**Is a "security review" different from an audit?**
Usually not. Many providers use the terms interchangeably. What matters is the scope, methods, team, time and report, whatever the engagement is called.

**Are severity levels the same across audit firms?**
No. Each firm and platform defines its own levels, often based on impact and likelihood. Read each report's definitions before comparing findings across reports.

**Do we have to fix every finding?**
Not necessarily, but every finding needs a decision. Critical and High issues are almost always fixed before launch. Lower-severity items may be fixed, mitigated or accepted, and any accepted risk should be documented and disclosed.

**Is a re-audit included?**
It depends on the provider. Many include a fix review of remediation commits, but the number of rounds and the time window vary. New features or significant refactors usually need additional review.

**Does an audit guarantee our contracts are secure?**
No. An audit reduces risk within a defined scope at a specific commit. It does not cover later changes, out-of-scope systems or operational security, and it does not certify regulatory compliance.

**Is an audit enough to launch?**
No. Launch readiness also requires verified deployment, secure key management, appropriate multisig and timelock controls, monitoring, a rehearsed incident response plan and, usually, a bug bounty.

---

## 20. How ClickMasters can help

ClickMasters works on the engineering around an independent audit. We help teams get code ready for review, respond to findings, and put deployment controls in place before launch:

- **Before the audit:** specification and architecture documentation, test strategy, fuzz and fork testing through [blockchain QA testing](https://clickmastersblockchaintechnologies.com/service/blockchain-qa-testing-strategy), and scope preparation with the [project scope template](https://clickmastersblockchaintechnologies.com/tools/blockchain-scope-document-template).
- **During remediation:** implementing and regression-testing fixes in line with auditor recommendations, as part of [smart contract development](https://clickmastersblockchaintechnologies.com/service/smart-contract-development).
- **Before and after launch:** deployment verification, role and multisig configuration, timelocks, and monitoring.

An independent audit should be carried out by a party that did not write the code. [Book a strategy call](https://clickmastersblockchaintechnologies.com/contact) to plan your audit preparation and launch readiness.

---

## Sources and further reading

- Solidity documentation, Security Considerations: https://docs.soliditylang.org/en/latest/security-considerations.html
- ethereum.org, Smart contract security: https://ethereum.org/en/developers/docs/smart-contracts/security/
- ethereum.org, Formal verification of smart contracts: https://ethereum.org/en/developers/docs/smart-contracts/formal-verification/
- OWASP Smart Contract Top 10 (2026): https://scs.owasp.org/sctop10/
- Security Alliance, SEAL Frameworks — external security reviews: https://frameworks.securityalliance.org/external-security-reviews/smart-contracts/expectation.html
- EEA EthTrust Security Levels v3: https://entethalliance.org/specs/ethtrust-sl/v3/
- OpenZeppelin Contracts 5.x, upgradeable contracts: https://docs.openzeppelin.com/contracts/5.x/upgradeable
- Immunefi Vulnerability Severity Classification System v2.3: https://immunefi.com/immunefi-vulnerability-severity-classification-system-v2-3/
- Trail of Bits, Building Secure Contracts: https://secure-contracts.com/
- FBI IC3 public service announcement on the Bybit theft (Feb 2025): https://www.ic3.gov/PSA/2025/PSA250226
- Slither: https://github.com/crytic/slither · Echidna: https://github.com/crytic/echidna · Medusa: https://github.com/crytic/medusa · Foundry: https://github.com/foundry-rs/foundry · Halmos: https://github.com/a16z/halmos · Certora Prover: https://github.com/Certora/CertoraProver

*This guide is for general information. It is not legal, financial or investment advice, and it does not describe the terms of any specific audit engagement.*
