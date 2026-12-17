# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** Smart Contract Security Checklist: 60 Checks | Clickmasters
- **Meta description:** A 60-point smart contract security checklist for audit readiness: access control, logic, oracles, signatures, upgrades and testing, mapped to OWASP 2026.
- **URL:** /tools/smart-contract-security-checklist
- **[CONFIRM] items:** none

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: tool page and inner page of the "Why ClickMasters › Quality & Outcomes" pillar (/services/blockchain-quality-outcomes), nav label "Security & Quality Standards"
SEO title: Smart Contract Security Checklist: 60 Checks | Clickmasters
Meta description: A 60-point smart contract security checklist for audit readiness: access control, logic, oracles, signatures, upgrades and testing, mapped to OWASP 2026.
URL: /tools/smart-contract-security-checklist
Breadcrumb: Home › Tools › Smart Contract Security Checklist
Primary keyword: smart contract security checklist (secondary: smart contract audit checklist, pre-audit checklist)
Not targeted (owned elsewhere): "smart contract audit process" (/process/smart-contract-audit-process), "blockchain testing services" (/services/blockchain-qa-testing-strategy), "DeFi protocol security" (/process/defi-protocol-security), "blockchain development quality" (pillar), "blockchain maintenance and support" (/services/blockchain-post-launch-support).
No [CONFIRM] items are in this file. Company claims: approved "since 2022" and "1,000+ projects"; site policy that an independent firm audits code for launch. External facts are dated and sourced (file 06). No Clickmasters prices are quoted.
-->

# Smart Contract Security Checklist: 60 Checks Before Your Audit

**A smart contract security checklist is a list of checks your team completes before handing code to an independent auditor, so the audit finds the hard problems instead of the avoidable ones. This one has 60 checks in 10 sections (access control, business logic, oracles, flash loans, input validation and signatures, external calls, arithmetic, upgradeability, testing and deployment), mapped to the OWASP Smart Contract Top 10: 2026. Score 54 or more and you are ready to submit.**

**[Book a Free Strategy Call](/contact)** · [Jump to the 60 checks](#the-60-checks)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- The same checks we run before every independent audit

> - **Who this is for:** smart contract developers, tech leads and founders preparing code for an audit or a launch.
> - **The short version:** go through each section, tick what is true today, count the ticks and read your score. Fix anything failed in Access Control or Upgradeability first, whatever your total.
> - **Want the full audit, not just the preparation?** See our [smart contract audit process](/process/smart-contract-audit-process).

---

## How to Use This Checklist

1. **Freeze a commit.** Run the checklist against the exact code you plan to send for audit.
2. **Answer honestly.** Tick a check only if it is true and someone other than the author has confirmed it. "Mostly" counts as no.
3. **Score and fix.** Count the ticks, read the scoring table below, fix the gaps and run it again.

Most checks apply to EVM contracts written in Solidity. For Rust-based chains such as Solana, the same ideas apply (who can call what, what must always be true, what inputs are trusted), but the tools differ.

## The 60 Checks

### 1. Access control and keys (8 checks)

| # | Check |
|---|---|
| 1 | Every privileged function has an explicit role or owner check, and a test proves an unauthorized caller is rejected |
| 2 | Admin and upgrade rights are held by a multisig wallet (for example Safe), not a single key |
| 3 | The deployer address holds no roles once deployment is complete |
| 4 | Sensitive changes (upgrades, fees, parameters) go through a timelock |
| 5 | An emergency pause exists, is tested, and is held by a different key from upgrades |
| 6 | Role grants, revocations and ownership transfers emit events |
| 7 | Ownership transfers are two-step, so ownership can't be sent to a wrong address |
| 8 | Nothing uses `tx.origin` for authorization |

### 2. Business logic and invariants (6 checks)

| # | Check |
|---|---|
| 9 | A plain-language specification states what the contracts must and must not do |
| 10 | Key invariants are written down (for example, total shares always match total assets) |
| 11 | Functions can't be called in the wrong order or in the wrong state |
| 12 | First-user and empty-state cases are handled, including share-inflation (first-depositor) attacks on vaults |
| 13 | Reward, fee and interest maths matches an independent model, such as a spreadsheet or script |
| 14 | Economic assumptions (incentives, liquidation thresholds, caps) were reviewed by someone other than the author |

### 3. Oracles and price data (5 checks)

| # | Check |
|---|---|
| 15 | No spot price from a single pool is used for liquidations, collateral or minting |
| 16 | Prices come from a time-weighted average or an established oracle network |
| 17 | Stale prices are rejected (each feed has a maximum age) |
| 18 | Large differences between two price sources pause or limit the affected actions |
| 19 | There is a tested fallback when the main oracle fails |

### 4. Flash loans and accounting (4 checks)

| # | Check |
|---|---|
| 20 | Balances come from internal accounting, not from `balanceOf(address(this))` |
| 21 | Tokens sent directly to the contract ("donations") can't change share prices or accounting |
| 22 | Values that matter (prices, votes, rewards) can't be changed and used within one transaction |
| 23 | Actions that should not happen in the same block, such as deposit then vote, are restricted |

### 5. Input validation and signatures (6 checks)

| # | Check |
|---|---|
| 24 | All external inputs are validated: zero address, zero amount, array lengths and ranges |
| 25 | Signed messages use EIP-712 typed data with a nonce, chain ID, contract address and expiry, so they can't be replayed |
| 26 | Signatures are checked with an audited library that rejects malleable signatures |
| 27 | Nothing assumes that an address without code is a person, or that `msg.sender == tx.origin` rules out a contract; since Ethereum's Pectra upgrade, ordinary wallets can run code (EIP-7702) |
| 28 | Unusual tokens are handled or explicitly rejected: fee-on-transfer, rebasing, tokens with transfer hooks, and tokens that don't return a value |
| 29 | Randomness comes from a verifiable source, never from block values |

### 6. External calls and reentrancy (6 checks)

| # | Check |
|---|---|
| 30 | State is updated before external calls (checks, effects, interactions) |
| 31 | Functions that move value or call untrusted contracts have reentrancy guards, including cross-function and read-only reentrancy paths |
| 32 | Return values of low-level calls are checked, and token transfers use a safe-transfer wrapper |
| 33 | No `.transfer()` or `.send()` with a fixed gas allowance |
| 34 | One failing recipient can't block everyone else (pull payments instead of push loops) |
| 35 | Callbacks, such as NFT receiver hooks and flash-loan callbacks, are treated as untrusted code |

### 7. Arithmetic, rounding and precision (5 checks)

| # | Check |
|---|---|
| 36 | Solidity 0.8 or later is used; every `unchecked` block has a comment proving it can't overflow |
| 37 | Multiplication comes before division, and rounding always favors the protocol, not the caller |
| 38 | No division by zero is possible |
| 39 | Each token's decimals are handled; nothing assumes 18 |
| 40 | Narrowing type conversions use safe casting |

### 8. Upgradeability (5 checks, if contracts are upgradeable)

| # | Check |
|---|---|
| 41 | The proxy follows a standard pattern (UUPS, Transparent or Diamond), not a custom one |
| 42 | Storage layout is documented and checked automatically between versions |
| 43 | Initializers can run only once, and implementation contracts disable them in the constructor |
| 44 | Upgrades need multisig approval and pass through a timelock |
| 45 | Every new implementation is reviewed and tested before it is proposed |

### 9. Testing (7 checks)

| # | Check |
|---|---|
| 46 | Every external function has unit tests, including failure and permission cases |
| 47 | Fuzz tests cover the maths and input handling |
| 48 | Invariant tests cover each invariant listed in check 10 |
| 49 | Integrations with other protocols are tested against forked mainnet state |
| 50 | Static analysis (for example Slither) has run, and every finding is fixed or explained |
| 51 | Line and branch coverage are reviewed, and remaining gaps are explained |
| 52 | Tests and deployment scripts run automatically on every change |

### 10. Deployment, documentation and response (8 checks)

| # | Check |
|---|---|
| 53 | The compiler version is pinned and is the same for tests and deployment |
| 54 | The deployment script has been rehearsed on a testnet or fork, with constructor and initializer values reviewed |
| 55 | Source code will be verified on the block explorer at deployment |
| 56 | Multisig signers are set up and tested, and each signer checks transaction details on their own device before approving |
| 57 | A README, architecture diagram and list of trust assumptions are written |
| 58 | External functions are documented (NatSpec) |
| 59 | Known issues and accepted risks are listed for the auditor |
| 60 | Monitoring, alert contacts and an incident plan are ready before launch |

## Scoring

| Score | What it means | Next step |
|---|---|---|
| 54–60 | Audit-ready | Submit to the auditor |
| 48–53 | Minor gaps | Fix them, then submit |
| 42–47 | Moderate gaps | Fix whole failed sections before booking the audit |
| Below 42 | Significant gaps | An audit now will mostly find these; fix them first to save time and cost |

**One rule overrides the score:** any failed check in section 1 (Access control) or section 8 (Upgradeability) must be fixed before an audit, whatever your total.

## How the Checklist Maps to the OWASP Smart Contract Top 10: 2026

The [OWASP Smart Contract Top 10: 2026](https://scs.owasp.org/sctop10/) ranks the most damaging classes of smart contract weakness. Every class is covered here:

| OWASP 2026 | Category | Checks |
|---|---|---|
| SC01 | Access Control Vulnerabilities | 1–8 |
| SC02 | Business Logic Vulnerabilities | 9–14 |
| SC03 | Price Oracle Manipulation | 15–19 |
| SC04 | Flash Loan–Facilitated Attacks | 20–23 |
| SC05 | Lack of Input Validation | 24–29 |
| SC06 | Unchecked External Calls | 30–35 |
| SC07 | Arithmetic Errors (Rounding & Precision) | 36–39 |
| SC08 | Reentrancy Attacks | 30–31 |
| SC09 | Integer Overflow and Underflow | 36, 40 |
| SC10 | Proxy & Upgradeability Vulnerabilities | 41–45 |

Sections 9 and 10 (testing and deployment) aren't OWASP categories. They are how you prove the other checks hold and keep holding.

## Why Check Before the Audit

- **Re-audits cost money.** A DeFi audit typically costs $25,000–$100,000, and each extra re-audit pass adds $5,000–$20,000 ([Sherlock](https://www.sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026), November 2026). Avoidable findings make re-audits more likely.
- **Auditor time is fixed.** Hours spent on missing access checks or untested maths are hours not spent on your protocol's real design risks.
- **Losses are real.** In the first half of 2026, CertiK counted $1.32 billion lost across 344 incidents, about $152 million of it from 204 code vulnerabilities ([CertiK](https://www.certik.com/skynet-report/certik-hack3d-h1-2026-report)).

## What This Checklist Does Not Cover

- **It is not an audit.** A full score means you are ready for an independent review, not that the code is secure. We never audit our own code for launch: an independent firm does.
- **Keys and people.** CertiK counted about $445 million lost to 33 wallet compromises in the same period, more than code vulnerabilities. Check 56 helps, but key management needs its own plan; see [crypto wallet key management](/process/crypto-wallet-key-management).
- **Protocol-specific risks.** Lending, bridges, governance and exchanges each add their own checks. See [DeFi protocol security](/process/defi-protocol-security) and [cross-chain bridge architecture](/process/cross-chain-bridge-architecture).
- **After launch.** Monitoring, incident response and upgrades are covered in [blockchain maintenance and support](/services/blockchain-post-launch-support).

## Related

- [Blockchain quality and outcomes](/services/blockchain-quality-outcomes) for the quality gates this checklist belongs to.
- [Smart contract audit process](/process/smart-contract-audit-process) for what happens once you submit.
- [Blockchain testing services](/services/blockchain-qa-testing-strategy) for how the testing checks are met.
- [Token launch checklist](/tools/token-launch-checklist) for the business side of a token launch.

## FAQ

### What should a smart contract security checklist include?

At minimum: access control and key handling, business logic and invariants, oracle and price safety, flash loan resistance, input and signature validation, external calls and reentrancy, arithmetic and rounding, upgradeability, testing, and deployment readiness. Those ten areas cover every category in the OWASP Smart Contract Top 10: 2026.

### Is a security checklist a substitute for an audit?

No. A checklist catches known, avoidable problems before the audit. An independent audit looks for the design and logic flaws a checklist can't describe.

### When should we run the checklist?

When the code is feature-complete and frozen for audit, and again after fixes. Running it earlier, during development, avoids building on weak foundations.

### What score do we need before an audit?

54 out of 60 or more, with no failed checks in Access control or Upgradeability.

### Does this checklist work for Solana or other non-EVM chains?

The principles do: permissions, invariants, input validation, oracles and testing. Many checks name Solidity tools and patterns, so a Rust or Move team should translate them to their own framework.

### What changed for smart contract security after Pectra?

Since Ethereum's Pectra upgrade in May 2025, ordinary wallets can delegate to code through EIP-7702. Contracts that assumed "no code means a person" or used `tx.origin` checks to block contracts need reviewing (checks 8 and 27).

### How long does it take to complete?

For a small set of contracts with good tests, a few hours. If the testing or documentation sections fail, fixing them can take weeks, which is still cheaper than finding out during the audit.

### Can you run this checklist for us?

Yes. We run it as part of every build before the independent audit, and we can run it on existing code as a pre-audit review.

## Get Ready for Your Audit

Send us your repository or tell us where you are. We will run the checklist, list the gaps by priority and tell you how far you are from audit-ready.

**[Book a Free Strategy Call](/contact)**
