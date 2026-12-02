# 04 — Blockchain Security Technical Research

**Research date:** 2 December 2026
**Source priority:** official documentation (Solidity, ethereum.org, OpenZeppelin, tool repositories), standards bodies (OWASP, EEA), primary incident post-mortems and regulator filings, then reputable security-firm analyses. Vendor statements are labelled as such.

**Status legend:** ✅ verified against a primary/official source in this research · ⚠️ reported by secondary sources only / uncertain.

---

## 0. Key current-state facts (things that changed recently)

| Fact | Status | Source |
|---|---|---|
| SWC Registry is **not actively maintained**; its homepage says the content "has not been thoroughly updated since 2020". Cite as historical taxonomy only. | ✅ | https://swcregistry.io/ |
| **OWASP Smart Contract Top 10: 2026** is the current edition. | ✅ | https://scs.owasp.org/sctop10/ |
| **EEA EthTrust Security Levels v3** (March 2025) is the current published version; three levels [S] automated, [M] manual, [Q] full logic + documentation review. | ✅ (no v4 found) | https://entethalliance.org/specs/ethtrust-sl/v3/ |
| **Certora Prover was open-sourced** (24 Feb 2025, GPL-3.0). | ✅ | https://certora.com/blog/certora-goes-open-source |
| **Aderyn (Cyfrin) is retired** — README: "Aderyn is retired and no longer maintained". Do not recommend it. | ✅ | https://github.com/Cyfrin/aderyn |
| **OpenZeppelin Defender** hosted service: sunset announced 30 June 2025, final shutdown 1 July 2026; open-source Monitor and Relayer named as successors. Do not recommend Defender. | ✅ announcement; ⚠️ official confirmation of shutdown not found | https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender |
| **Medusa** reached v1.0.0 in Feb 2025. | ✅ | https://blog.trailofbits.com/2025/02/14/unleashing-medusa-fast-and-scalable-smart-contract-fuzzing/ |
| Latest Solidity stable: v0.8.39 (Nov 2026); v0.9.0 pre-release exists. | ✅ | https://github.com/ethereum/solidity/releases |
| **Sherlock** contest documentation now sits under a path labelled "deprecated, replaced by Audit Engine" (AI auditors + human researchers, AI judge with Lead Judge review). | ✅ docs; marketing nav still lists contests | https://docs.sherlock.xyz/audit-engine/about-audit-engine |
| **Code4rena has closed** (homepage notice; reports and stats remain available; wind-down reported May 2026). Its severity docs remain online as a historical reference. | ✅ | https://code4rena.com/ ; https://www.theblock.co/post/401179 |
| **Spearbit** now operates within **Cantina**. | ✅ | https://spearbit.com/ |

**Implication:** Do not cite the SWC Registry as current, do not recommend Aderyn or Defender, and reference OWASP SC Top 10 2026 rather than 2023/2025.

---

## 4.1 What a smart contract audit actually is

A smart contract audit (often called a **security review**; the terms are used interchangeably by many providers, e.g., Cyfrin Updraft) is a **time-boxed, point-in-time, independent review of a defined codebase at a specific commit**, aimed at finding vulnerabilities and deviations from intended behaviour, and reporting them with severity and recommended fixes.

- ethereum.org: audits "won't catch every bug and are mostly designed to provide an additional round of reviews"; teams "should avoid treating audits as a silver bullet". ✅ https://ethereum.org/en/developers/docs/smart-contracts/security/
- SEAL Frameworks (Security Alliance): "Audits do not guarantee bug-free code"; "Audits assess code at a specific commit hash." ✅ https://frameworks.securityalliance.org/external-security-reviews/smart-contracts/expectation.html

### Typical lifecycle stages (synthesised from provider methodologies, Secureum audit process, SEAL Frameworks)

1. Scoping and quoting (repo, commit, files, exclusions, method, duration, team).
2. Preparation package handed over; code freeze at the audit commit.
3. Kickoff / walkthrough with developers.
4. Context building: specification and architecture review; threat model; list of invariants.
5. Manual review (line-by-line and system-level).
6. Tool-assisted analysis (static analysis, fuzzing/invariant testing, symbolic execution; formal verification if scoped).
7. Economic / protocol-level analysis where the design warrants it.
8. Findings write-up with severity, PoC where useful, recommendations; often shared progressively.
9. Draft report → team response and remediation.
10. Fix review (verification of remediation commits) → final report with statuses.
11. Optional publication of the report.

Firms differ in order and naming; no single sequence is standard. Secureum's audit-process material and Cyfrin both note there is no single "correct" way.

### Distinguishing related activities

| Activity | What it is | What it is not |
|---|---|---|
| **Internal code review** | Peers on the same team reviewing changes. | Not independent; same assumptions as authors. |
| **Security audit / security review** | Independent, time-boxed expert review of a fixed scope with a report. | Not a guarantee; does not cover code changed after the audit commit or out-of-scope systems. |
| **Automated vulnerability scanning** | Running static analysers / detectors. | Not an audit; cannot understand intent or business logic; produces false positives and negatives. |
| **Fuzzing / invariant testing** | Generating many inputs or call sequences to break stated properties. | Only as good as the properties written; not proof. |
| **Formal verification** | Mathematically proving the code satisfies a formal specification (under stated assumptions). | Not proof of security beyond the specified properties; specification errors carry through (ethereum.org). |
| **Competitive audit (contest)** | Many independent researchers review in a fixed window for prize pool; judged by platform judges (e.g., Cantina, Cyfrin CodeHawks; Code4rena operated this model until its 2026 closure). | Coverage depends on participant interest; not a structured methodology across all code. |
| **Penetration testing** | Attacking running systems (web front-ends, APIs, nodes, infrastructure). | In Web3 usage, usually off-chain components; not the same as reviewing contract source. |
| **Bug bounty** | Ongoing rewards for responsible disclosure from external researchers (e.g., Immunefi, Cantina, HackenProof). | Not a review; no coverage guarantee; payout must be credible relative to value at risk (ethereum.org). |
| **Security monitoring** | Runtime detection of suspicious transactions/state and alerting, sometimes automated response. | Detects; does not prevent design flaws. |

## 4.2 Pre-audit preparation

What auditors need to do meaningful work (consolidated from OpenZeppelin Readiness Guide, Consensys Diligence "How to prepare", Trail of Bits building-secure-contracts guidance, Nethermind and Sherlock readiness docs, SEAL Frameworks):

| Item | Why it matters |
|---|---|
| Repository access and **exact commit hash** | Findings are only meaningful against a fixed version; reports reference it. |
| **Scope list** (files/contracts in/out; nSLOC is useful context) | Defines what is and is not reviewed. |
| **Technical specification** (intended behaviour, actors, flows, parameters) | Auditors cannot identify *logic errors* without knowing intended behaviour; without a spec they infer intent from code — which embeds the bug. |
| **Architecture and interaction diagrams** | Show trust boundaries, call graph and external integrations. |
| **Roles and permissions matrix** | Who can pause, upgrade, mint, set parameters; via which keys/multisigs/timelocks. |
| **Invariants** (e.g., total shares ↔ total assets relationship; collateral ratio constraints) | Basis for manual reasoning and fuzzing/FV properties. |
| **Test suite** that runs from a clean checkout with documented commands; including failure paths and fork tests where integrations exist | Lets auditors explore quickly and write PoCs. |
| **Known issues and accepted risks** | Avoids duplicate findings; clarifies what the team already decided. |
| **External dependencies** (libraries with versions, oracles, bridges, tokens supported, external protocols) | Determines integration assumptions and attack surface. |
| **Deployment configuration and scripts** (constructor args, initializer params, chain list, roles assignment) | Many failures are misconfiguration, not code (e.g., Nomad initialization). |
| **Upgrade mechanism** description | Proxy type, upgrade authority, storage-layout approach. |
| **Oracle and economic assumptions** | Price sources, heartbeat/staleness, liquidity assumptions, parameter ranges. |
| **Previous audit reports** and diffs since then | Enables diff-focused review; shows prior risk acceptance. |
| **Threat model** (if the team has one) | Speeds up the auditor's own modelling. |

**Test coverage thresholds:** No standard defines a coverage percentage that makes code "audit-ready". Coverage measures which lines/branches executed, not whether assertions checked the right properties. Use coverage to find untested code, not as a gate. (Site pages currently cite 95%/90%/88% — inconsistent and unsupported.)

**Code freeze:** Code changes during the audit move the target. Providers generally require a frozen commit; small, coordinated changes may be accepted by agreement.

**Timing:** Consensys Diligence notes firms are often booked weeks ahead (their post: 6–8 weeks) — ⚠️ vendor statement, varies by market conditions.

## 4.3 Audit scope and threat modeling

**Scope elements:** contract boundaries; included/excluded files; chains; compiler version; dependencies treated as trusted vs reviewed; deployment scripts in/out; off-chain components (keepers, relayers, front-end, signing infrastructure) in/out.

**Threat model elements:**
- Actors (users, LPs, liquidators, keepers, admins, governance, oracles, bridges, MEV searchers, attackers with flash-loaned capital).
- Assets (funds, governance power, privileged roles, price feeds, accounting state).
- Trust assumptions (e.g., "admin multisig is honest", "oracle is accurate within X", "bridge relayer set is honest majority").
- Entry points and attack surfaces (external/public functions, callbacks, receive hooks, cross-chain message handlers, upgrade paths, initializers).
- Invariants that must hold.

**How scope affects coverage, cost, timeline:** every included component adds review time; excluded components become *assumptions*. If a trusted dependency or off-chain system is out of scope, the report says nothing about it. Expanding scope late typically requires re-quoting.

## 4.4 Manual review

What reviewers examine:

- **Business logic vs specification** — the category OWASP 2026 ranks SC02 ("Business Logic Vulnerabilities").
- **Access control and authorization** — OWASP 2026 SC01. Missing modifiers, wrong role checks, unprotected initializers, `tx.origin` auth (Solidity docs: "Never use tx.origin for authorization").
- **State transitions and accounting** — share/asset math, fee accrual ordering, rounding direction.
- **External calls and reentrancy** — any external call hands over control (Solidity docs); checks-effects-interactions; read-only reentrancy; cross-function/cross-contract reentrancy; ERC-777/721/1155 receive hooks.
- **Arithmetic** — Solidity ≥0.8.0 reverts on overflow/underflow by default; `unchecked` blocks restore wrapping; division/modulo by zero stays checked. Precision/rounding errors remain (OWASP 2026 SC07). Other languages differ (e.g., Move's `<<` does not abort on overflow — central to Cetus 2025).
- **Signature verification** — nonce, chain ID, domain separator (EIP-712), deadline, signature malleability, `ecrecover` returning zero address.
- **Upgradeability and initialization** — see 4.6.
- **Token integrations** — fee-on-transfer, rebasing, missing return values, non-18 decimals, blocklists, hooks.
- **Oracle use** — staleness, decimals, manipulation resistance, fallback behaviour.
- **Governance** — vote-power snapshotting, quorum, timelock, emergency paths.
- **Cross-contract and cross-chain interactions** — message authentication, replay, ordering.

**Why humans remain essential:** tools detect patterns; they do not know what the protocol is *supposed* to do. Business-logic and economic flaws (Euler 2023, Beanstalk 2022, Mango 2022) were design/logic issues not reducible to a detector signature. Tool output also requires triage (false positives) and does not report what it cannot model (false negatives).

## 4.5 Automated security analysis — techniques and tools

| Technique | What it does | Strengths | Limitations |
|---|---|---|---|
| **Static analysis** | Analyses source/IR without executing it, matching known patterns and data-flow properties. | Fast; broad; good for known anti-patterns and code hygiene; CI-friendly. | False positives; misses logic/economic bugs; limited cross-contract and semantic reasoning. |
| **Symbolic execution** | Treats inputs as symbols; explores paths; uses SMT solvers to find inputs violating assertions. | Can find edge-case inputs; can prove absence of violations on bounded paths. | Path explosion; loops/unbounded state limit depth; timeouts. |
| **Fuzzing / property-based testing** | Generates random/coverage-guided inputs to break properties. | Finds unexpected edge cases; scalable. | Only checks written properties; may not reach deep states; randomness gives no completeness. |
| **Invariant (stateful) testing** | Random sequences of calls across actors; asserts system invariants after each. | Well suited to accounting and protocol-level properties. | Invariant design is the hard part; needs good handlers/actors. |
| **Differential testing** | Compares two implementations (e.g., optimised vs reference) on same inputs. | Good for math libraries, ports, upgrades. | Needs a trusted reference. |
| **Fork testing** | Runs tests against a fork of live chain state. | Tests real integrations (oracles, AMMs, tokens). | Point-in-time state; RPC dependency. |
| **Formal verification** | Proves code satisfies formal specs (model checking, theorem proving, symbolic). | Strongest assurance for specified properties. | "Only as good as the specification"; cost and expertise; state explosion (ethereum.org). |

| Tool | Category | Verified notes |
|---|---|---|
| **Slither** (Trail of Bits/Crytic) | Static analysis | Python; Solidity and Vyper; ~100 detectors; printers and API. ✅ github.com/crytic/slither |
| **Mythril** (Consensys) | Symbolic execution on EVM bytecode | Active releases on GitHub. ✅ github.com/Consensys/mythril |
| **Echidna** (Crytic) | Property-based / stateful fuzzer | Haskell; property and assertion modes; coverage-guided; shrinking. ✅ |
| **Medusa** (Crytic) | Parallel coverage-guided fuzzer (go-ethereum based) | v1.0.0 Feb 2025. ✅ |
| **Foundry** (forge) | Testing framework: unit, fuzz, invariant, fork tests | Stable 1.x releases (v1.10.1 Nov 2026). ✅ |
| **Halmos** (a16z) | Symbolic testing reusing Foundry tests | AGPL-3.0, active. ✅ |
| **Certora Prover** | Formal verification with CVL specs | Open-source since Feb 2025; EVM, Solana (sBPF), Stellar (WASM). ✅ |
| **Solidity SMTChecker** | Built-in compiler formal checker | Listed on ethereum.org FV page. ✅ |
| **hevm** | Symbolic EVM; equivalence checking; runs Forge tests symbolically | ✅ |
| **Kontrol** (Runtime Verification) | KEVM semantics + Foundry symbolic execution | ✅ |
| Aderyn (Cyfrin) | Static analyser | **Retired** — do not recommend. ✅ |

**Ecosystem limitation:** most of these tools target EVM/Solidity/Vyper. Solana (Rust/Anchor), Move (Sui/Aptos), Cairo (Starknet) and CosmWasm each need ecosystem-specific tooling and reviewers. Certora is the exception covering Solana and Stellar.

**Rules for the guide:**
- Do not claim any percentage of vulnerabilities detected by tools (the "40–60%" figure on a ClickMasters how-to page is unsourced).
- Passing tools ≠ secure. Tool output requires triage and interpretation.
- Not every project needs every tool; formal verification is typically reserved for high-value, well-specified components.

## 4.6 Vulnerability and risk categories

OWASP Smart Contract Top 10 (2026) order, ✅ https://scs.owasp.org/sctop10/:
SC01 Access Control · SC02 Business Logic · SC03 Price Oracle Manipulation · SC04 Flash Loan–Facilitated Attacks · SC05 Lack of Input Validation · SC06 Unchecked External Calls · SC07 Arithmetic Errors (Rounding & Precision) · SC08 Reentrancy · SC09 Integer Overflow and Underflow · SC10 Proxy & Upgradeability Vulnerabilities.

| Category | How it arises | Possible impact | Detection | Mitigation | Architecture dependence |
|---|---|---|---|---|---|
| **Reentrancy** | External call before state update; callbacks via tokens/hooks; read-only reentrancy via view functions used by others. | Repeated withdrawals, corrupted accounting, wrong prices to integrators. | Manual review; static detectors; invariant tests with malicious callbacks. | Checks-effects-interactions; reentrancy guards; pull payments; careful view functions. | Higher where tokens with hooks or external integrations exist. |
| **Access control** | Missing/incorrect modifiers, unprotected init, mis-assigned roles, single-key admin. | Total takeover, mint/drain. | Manual; static (unprotected functions); deployment review. | Role-based access; least privilege; multisig/timelock; initializer locks. | Universal. |
| **Arithmetic / precision** | Rounding direction, precision loss, unchecked blocks, unsafe casts, non-Solidity languages without checked math. | Value leakage, share inflation, insolvency. | Manual math review; fuzzing; differential tests; FV for math libs. | Consistent rounding in protocol's favour; checked math; safe casts; explicit bounds. | High for AMMs, vaults, lending. Cetus (Sui, May 2025): flawed overflow check in a math library. |
| **Oracle manipulation** | Spot prices from manipulable pools; stale/unchecked feeds; low-liquidity assets. | Under-collateralised borrowing, bad liquidations. | Economic review; fork tests simulating manipulation. | Robust feeds, TWAPs with caveats, staleness/deviation checks, caps for illiquid assets. | Depends on asset liquidity and oracle design. Mango Markets (Oct 2022). |
| **Flash-loan-facilitated attacks** | Any assumption that a user cannot hold large capital within one transaction. | Governance capture, price manipulation, accounting exploits. | Economic modelling; fork simulations. | Remove single-block assumptions; snapshot-based voting; delays. | Any protocol with price- or balance-dependent logic. Beanstalk (Apr 2022). |
| **Front-running / MEV** | Public mempool transaction ordering; missing slippage/deadline params; predictable state changes. | Sandwiching, value extraction, griefing. | Manual; scenario analysis. | Slippage and deadline parameters; commit-reveal; batch auctions; private orderflow where appropriate. | DEXs, auctions, liquidations, mints. |
| **Signature replay / verification** | Missing nonce/chain ID/domain; wrong signer checks; unvalidated accounts (Solana). | Unauthorised actions, double spends, cross-chain replay. | Manual; tests. | EIP-712 with domain separator and nonces; deadlines; validate all accounts. | Permit flows, meta-tx, bridges. Wormhole (Feb 2022): signature verification bypass on Solana. |
| **Input validation** | Unchecked parameters, zero addresses, array lengths, bounds. | Misconfiguration, locked funds, exploits. | Static + manual + fuzzing. | Validate inputs and parameter ranges. | Universal (OWASP SC05). |
| **Uninitialized / initialization flaws** | Proxy implementations left initializable; initializers callable twice; wrong init values. | Ownership takeover, destruction, trust-root bypass. | Manual; OZ Upgrades plugin validation; deployment review. | `_disableInitializers()` in implementation constructors; `initializer` modifiers; review deployment scripts. | Upgradeable systems. Parity multisig (Nov 2017); Nomad (Aug 2022: trusted root initialised to 0x00 in an upgrade). |
| **Proxy & upgradeability / storage collisions** | Storage layout changes between versions; unprotected `upgradeTo`; delegatecall to untrusted code; selector clashes. | Corrupted state, takeover. | OZ Upgrades plugins (storage layout validation); manual review of each upgrade. | ERC-7201 namespaced storage (OZ Contracts 5.x); UUPS with restricted `_authorizeUpgrade`; upgrade review process; timelocked upgrades. | Upgradeable systems (OWASP SC10). |
| **Denial of service** | Unbounded loops, push payments to reverting recipients, griefable queues, block gas limits. | Frozen functionality or funds. | Manual; fuzzing. | Pull over push; bounded iterations; fail-safe paths. | Universal. |
| **Unchecked external calls** | Ignoring low-level call return values; assuming success. | Silent failures, accounting mismatch. | Static detectors; manual. | Check return values; use safe wrappers. | Universal (OWASP SC06). |
| **Token compatibility** | Assuming standard ERC-20 behaviour. | Accounting errors, stuck funds. | Manual; fork tests with real tokens. | Balance-delta accounting; allowlists; documented supported tokens. | Protocols accepting arbitrary tokens. |
| **Governance manipulation** | Flash-loanable voting power; low quorum; no timelock; emergency execution paths. | Treasury theft, malicious upgrades. | Economic + manual. | Snapshot voting power; timelocks; quorum design; guardian vetoes with clear limits. | DAOs. Beanstalk (2022). |
| **Cross-chain message validation** | Weak verification of message source/proof; privileged functions callable via message path. | Unbacked minting, key replacement. | Manual; adversarial review of message handling. | Strict source authentication; separation of privileged functions; rate limits. | Bridges. Poly Network (Aug 2021): crafted cross-chain message replaced keeper. |
| **Bridge trust assumptions** | Validator/guardian set size and key custody. | Total loss if threshold compromised. | Architecture review; operational review (often out of smart-contract scope). | Higher thresholds, key diversity, HSMs, monitoring, rate limits. | Bridges. Ronin (Mar 2022): 5 of 9 validator keys compromised — operational. |
| **Economic design flaws** | Incentives that make attacks profitable; liquidation mechanics; donation/inflation attacks. | Insolvency. | Economic modelling; agent-based or scenario simulation; invariant fuzzing. | Parameter limits, circuit breakers, conservative defaults. | Lending, AMMs, derivatives, stablecoins. Euler (Mar 2023): `donateToReserves` lacked a health check. |

**Severity is not intrinsic to the category.** A reentrancy path that only affects the caller's own funds may be low; one that drains a pool is critical. See 4.8.

### Incident references (for illustration in the guide; amounts approximate)

| Incident | Date | Root cause class | Lesson for audit process | Source |
|---|---|---|---|---|
| Parity multisig library | Nov 2017 | Uninitialized shared library; `initWallet` then self-destruct | Initialization and library ownership must be reviewed | ✅ Parity post-mortem |
| Poly Network | Aug 2021 (~$610M, mostly returned) | Cross-chain message able to call privileged function | Message handlers need privilege separation | BlockSec; Kudelski |
| Wormhole | Feb 2022 (120k wETH) | Signature verification bypass (deprecated sysvar check) on Solana | Ecosystem-specific review | CertiK; Halborn analyses |
| Ronin bridge | Mar 2022 (~$625M) | 5/9 validator keys compromised — operational | Contract audit does not cover key custody | Ronin post-mortem; FBI attribution |
| Beanstalk | Apr 2022 (~$182M) | Flash-loaned governance + emergency execution | Economic/governance modelling | CertiK; BleepingComputer |
| Nomad bridge | Aug 2022 (~$190M) | Upgrade initialised trusted root to 0x00 | Deployment/upgrade config must be reviewed | Coinbase; Immunefi analyses |
| Mango Markets | Oct 2022 (~$110M+) | Oracle price manipulation of illiquid collateral | Economic assumptions about oracle and liquidity | CFTC; SEC filings |
| Euler Finance | Mar 2023 (~$197M, most recovered) | Logic flaw in a later-added function; audited code ⚠️ (reported audited by Sherlock) | Audited code can still contain critical flaws; changes need review | CertiK analysis; ⚠️ auditor attribution secondary |
| Bybit | Feb 2025 (~$1.5B) | Compromised Safe{Wallet} front-end/infra altered signed transaction — operational/supply chain | Signing-process and infrastructure security is a separate discipline | ✅ FBI IC3 PSA250226 |
| Cetus (Sui) | May 2025 (~$223M; ~$162M frozen) | Flawed overflow check in math library (Move shift semantics) | Library dependencies and language-specific arithmetic | Dedaub; Halborn analyses |

## 4.7 DeFi and economic security

**When economic attack modelling is warranted:** when protocol safety depends on prices, liquidity, incentives or voting power — lending/borrowing, AMMs, perps/derivatives, stablecoins, liquid staking, yield aggregators, governance with treasury control, bridges with economic security. It is usually unnecessary for a fixed-supply token without integrations or a simple access-controlled registry.

**Why it differs from code review:** code can be "correct" (does what it says) while the mechanism is exploitable. Economic review asks: with unlimited flash-loanable capital and the ability to order transactions, can an actor make a profit by moving prices, timing liquidations, inflating shares, or capturing votes?

**Elements:** oracle manipulation cost vs profit; flash-loan scenarios; liquidation incentives and cascade behaviour under large price moves; collateral factor and liquidity assumptions; share-price inflation/donation attacks on vaults; MEV exposure; governance capture cost; parameter sensitivity; agent-based or scenario simulation where justified.

Not every DeFi protocol needs identical testing: a fork of a heavily reviewed AMM with unchanged math needs less economic work than a novel liquidation mechanism.

## 4.8 Findings and severity

Common labels: **Critical, High, Medium, Low, Informational** (some firms add "Gas", "Undetermined", or "Best practice"). **Definitions differ between firms and platforms:**

- **Immunefi Vulnerability Severity Classification System v2.3** — impact-based categories per asset type (smart contracts, websites/apps, blockchain/DLT).
- **Code4rena** (platform closed 2026; docs still online) — High / Medium / QA (Low + Non-critical); admins treated as trusted; judges decided severity independently.
- **Cantina** — impact × likelihood matrix for severity; points-based contest scoring (High 10, Medium 3 ⚠️ confirm live).
- **Sherlock** (legacy contest criteria) — High / Medium only, with numeric loss thresholds (High: definite loss >1%); now replaced by Audit Engine with per-engagement severity weights.
- **Cyfrin CodeHawks** — 3×3 impact × likelihood matrix, more conservative than Cantina (only High/High = High).
- **OpenZeppelin reports** — narrative definitions mixing impact (incl. reputational) and likelihood.
- **Audit firms** (e.g., OpenZeppelin, Sigma Prime, Quantstamp, Runtime Verification) publish their own definitions in reports; Runtime Verification grades severity and difficulty separately.

Factors that determine severity: **impact** (funds lost/frozen, governance control, DoS), **likelihood/exploitability**, **required privileges** (anyone vs admin), **preconditions** (specific market state, timing), **funds at risk**, **reversibility**, **protocol assumptions** (is an admin trusted by design?).

**Finding statuses** commonly used: Fixed / Resolved, Partially fixed, Mitigated, Acknowledged (risk accepted; not fixed), Disputed / Won't fix. "Acknowledged" means the team accepted the risk — readers should check these.

## 4.9 Remediation and re-audit

- **Triage:** confirm validity, agree severity, decide fix vs accept; record rationale.
- **Fix implementation:** minimal, focused changes; avoid bundling new features.
- **Regression testing:** add a test reproducing each finding; re-run full suite and fuzzing/invariants.
- **Fix review / remediation verification:** auditor reviews the fix commits against the original findings and checks for new issues introduced by the fixes. Sigma Prime describes checking each fix against the original finding and that it introduces no new issue. This is usually a targeted review, **not** a full re-audit.
- **Scope changes:** new features or substantial refactors added during remediation fall outside the fix review; they need additional review or a new engagement. Whether fix review is included in the original price varies by provider — confirm in the contract.
- **Final report update:** statuses per finding; audited commit and fix commits; Hacken 2026 public reports, for example, list separate audit, remediation and post-audit commits.

## 4.10 Launch readiness

An audit report is **one input**. Other elements:

| Area | Checks |
|---|---|
| **Deployed code = reviewed code** | Verify bytecode/source on block explorer; compiler settings match; final commit equals audited + reviewed fix commits. |
| **Deployment configuration** | Constructor/initializer parameters; role assignments; oracle addresses; caps; chain-specific addresses; initializers locked. |
| **Privileged key management** | No single-EOA admin for high-value control; hardware-backed keys; signer diversity; documented signing procedures; transaction simulation and independent verification before signing (Bybit lesson). |
| **Multisig controls** | Threshold appropriate to value; signer rotation plan. |
| **Timelocks** | Delay on upgrades/parameter changes where users need exit time; emergency paths with limited powers. |
| **Emergency controls** | Pause/guardian roles; scope of pause; who can trigger at any hour. |
| **Monitoring** | On-chain alerts for anomalous flows, role changes, oracle deviation, large withdrawals; alerts routed to someone able to act. (OpenZeppelin open-source Monitor; Forta; commercial vendors.) |
| **Incident response** | Runbook: detect → verify → contain (pause) → communicate → remediate; contacts (SEAL 911, exchanges, bridge operators); rehearsed. |
| **Bug bounty** | Live at launch, rewards scaled to value at risk (ethereum.org). |
| **Dependency validation** | Pinned library versions; known advisories checked. |
| **Remaining known risks** | Acknowledged findings, trust assumptions and out-of-scope components documented for users. |
| **Gradual exposure** | Caps/guarded launch to limit value at risk early. |

## 4.11 Cost and timeline factors (no invented figures)

Public references (all rough; vendor sources self-interested):
- SEAL Frameworks: "Per Week: $1,000 - $60,000 depending on complexity and auditor expertise"; timelines by size bands; explicitly "incredibly rough estimates". ✅
- Sherlock (vendor), 2026 market reference: "roughly $5,000 to $250,000 per engagement", most DeFi audits $25k–100k; re-audits $5k–20k per pass. ✅ (vendor claim)
- Least Authority published LoC-based duration bands (vendor). ⚠️
- Per-engineer-week rates for specific firms appear only in third-party sources — do not cite.

Drivers: scope breadth; architecture/integration complexity; novelty; math density; ecosystem/language; methodology (manual only vs fuzzing campaigns vs FV); team size and seniority; documentation/test quality; urgency and auditor availability; fix-review rounds; report publication requirements.

## 4.12 Sources

- Solidity Security Considerations: https://docs.soliditylang.org/en/latest/security-considerations.html
- Solidity checked/unchecked arithmetic: https://docs.soliditylang.org/en/latest/control-structures.html
- ethereum.org security: https://ethereum.org/en/developers/docs/smart-contracts/security/
- ethereum.org formal verification: https://ethereum.org/en/developers/docs/smart-contracts/formal-verification/
- OWASP SC Top 10: https://scs.owasp.org/sctop10/
- SWC Registry: https://swcregistry.io/
- EEA EthTrust v3: https://entethalliance.org/specs/ethtrust-sl/v3/
- OpenZeppelin upgradeable/proxy docs: https://docs.openzeppelin.com/contracts/5.x/upgradeable ; https://docs.openzeppelin.com/contracts/5.x/api/proxy ; https://docs.openzeppelin.com/upgrades-plugins/writing-upgradeable
- OpenZeppelin Readiness Guide: https://learn.openzeppelin.com/security-audits/readiness-guide
- Defender sunset: https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender
- Tools: https://github.com/crytic/slither ; https://github.com/Consensys/mythril ; https://github.com/crytic/echidna ; https://github.com/crytic/medusa ; https://github.com/foundry-rs/foundry ; https://github.com/a16z/halmos ; https://github.com/Certora/CertoraProver ; https://github.com/ethereum/hevm ; https://github.com/runtimeverification/kontrol ; https://github.com/Cyfrin/aderyn
- SEAL Frameworks: https://frameworks.securityalliance.org/external-security-reviews/smart-contracts/expectation.html
- Sherlock pricing reference (vendor): https://www.sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026
- Consensys Diligence prep: https://diligence.consensys.io/blog/2023/04/how-to-prepare-for-a-smart-contract-audit-with-consensys-diligence
- Code4rena judging/awarding: https://docs.code4rena.com/roles/judges.md ; https://docs.code4rena.com/awarding
- Cantina judging: https://docs.cantina.xyz/evaluations-and-standards/judging-processes/judging-processes
- Incidents: https://medium.com/paritytech/a-postmortem-on-the-parity-multi-sig-library-self-destruct-63daca3a4cf7 ; https://www.coinbase.com/blog/nomad-bridge-incident-analysis ; https://roninchain.com/blog/posts/back-to-building-ronin-security-breach-6513cc78a5edc1001b03c364 ; https://www.cftc.gov/PressRoom/PressReleases/8647-23 ; https://www.ic3.gov/PSA/2025/PSA250226 ; https://www.certik.com/blog/euler-finance-incident-analysis ; https://dedaub.com/blog/the-cetus-amm-200m-hack-how-a-flawed-overflow-check-led-to-catastrophic-loss/ ; https://blocksec.com/blog/the-initial-analysis-of-the-poly-network-hack ; https://www.certik.com/blog/wormhole-bridge-exploit-incident-analysis
