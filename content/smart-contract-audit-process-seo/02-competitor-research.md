# 02 — Competitor Research

**Research date:** 2 December 2026
**Method:** Live fetch of each provider's own pages (WebFetch, curl, GitHub API), plus web search for preparation guides and news on structural changes. **All numeric trust signals below are the providers' own claims, quoted as published, not independently verified.** No traffic, ranking, revenue or customer data was obtained or estimated. "Not stated" means not found on the pages fetched, not that the provider lacks the capability.

---

## 0. Market changes in 2026 that affect content accuracy

| Change | Evidence | Implication for the guide |
|---|---|---|
| **Code4rena has closed.** Homepage states it closed after five years; reports and stats remain available. Coverage reports a wind-down with Immunefi taking over bug bounty customers. | https://code4rena.com/ ; https://www.theblock.co/post/401179 (13 May 2026) | Do not present Code4rena as a current option. The existing ClickMasters page (FAQ "Can we use Code4rena…") is out of date. |
| **Sherlock audit contests replaced by "Audit Engine"** (AI auditors + human researchers; AI judge with Lead Judge review). Marketing nav still shows "Audit contests". | https://docs.sherlock.xyz/audit-engine/about-audit-engine | Describe competitive/contest reviews generically; avoid naming platform-specific mechanics as current. |
| **Spearbit now lives on Cantina**; Cantina repositioned as an "agentic security platform" with a web3 line. | https://spearbit.com/ → Cantina ; https://www.cantina.security/web3 | Refer to "Cantina (incl. Spearbit)". |
| **OpenZeppelin acquired by S&P Global** (announced 17 Sep 2026; homepage banner says completed). | https://www.openzeppelin.com/ ; The Block coverage | Neutral fact; no effect on technical content. |
| **OpenZeppelin Defender hosted service sunset** (scheduled 1 July 2026); open-source Monitor and Relayer succeed it. | https://www.openzeppelin.com/news/defender-sunset-faq | Do not recommend Defender. |
| **Consensys Diligence moved to diligence.security**, leading with AI-assisted ("agentic") audits; Ethereum-only. | https://diligence.security/ | Update any old consensys.io links. |
| **ChainSecurity** now operates as Decentralized Security AG ("self-owned"). | https://www.chainsecurity.com/why/ | — |
| **AI-assisted auditing is now marketed widely** (Diligence, Sherlock, Cantina, Certora AutoProver, Trail of Bits agent skills, Nethermind AuditAgent). | Provider pages | The guide should address AI's role and limits honestly. |

---

## 1. Provider overview

| Provider | Verified URL | Category | Positioning (own words / paraphrase) | Ecosystems stated |
|---|---|---|---|---|
| Trail of Bits | https://www.trailofbits.com/services/software-assurance/blockchain/ | Security research company / audit firm | Reviews the full system, not only contracts; open-source toolchain (Slither, Echidna, Medusa) | EVM, Move (Aptos/Sui), Solana, Arbitrum Stylus, Optimism, Cosmos, Substrate, Starknet, TON |
| OpenZeppelin | https://www.openzeppelin.com/security-audits | Independent audit firm (now S&P Global) | "The security standard for onchain finance" | Solidity, Cairo/Starknet, Rust (L2/ZK), Go |
| Consensys Diligence | https://diligence.security/ | Independent audit firm | Boutique, Ethereum-only ("We're not chain-agnostic"); AI-assisted expert audits | Ethereum + L2/ZK |
| Sigma Prime | https://sigmaprime.io/services/smart-contract-audit/ ; https://sigmaprime.io/methodology/ | Independent audit firm | Manual line-by-line review by engineers experienced in your protocol class | Solidity, Vyper, Rust, Move, Cairo |
| Certora | https://www.certora.com/services/audits | Formal verification provider + audit firm | "Provable security"; Certora Prover (open-sourced 2025) | EVM, Solana, Stellar, Sui, Canton |
| Halborn | https://www.halborn.com/solutions/smart-contract-assessment | Audit firm with enterprise/advisory focus | Security, risk and compliance for financial institutions and protocols | Ethereum, Solana, Cosmos "and more" |
| Cantina (incl. Spearbit) | https://www.cantina.security/web3 ; https://cantina.xyz/portfolio | Hybrid: curated researcher reviews + competitions + bounties | Continuous "always-on" coverage | Not listed per chain |
| Code4rena | https://code4rena.com/ | Competitive audit platform — **closed (2026)** | — | Historically EVM, Stellar |
| Sherlock | https://sherlock.xyz/ | Hybrid: private audits, Audit Engine (AI + humans), bounties | Lifecycle security | Case studies include Solana, XRPL, EVM |
| Immunefi | https://immunefi.com/ ; https://immunefi.com/audits/ | Bug bounty platform; also audit competitions and curated audits | "Your audit ends. Attacks don't." | Solana page; others not listed |
| Cyfrin | https://github.com/Cyfrin/cyfrin-audit-reports ; https://docs.cyfrin.io | Audit firm + competitive platform (CodeHawks) + education (Updraft) + Solodit | Platform for researchers, developers, learners | EVM, Solana, Soroban (from report repo) |
| PeckShield | https://peckshield.com/ ; https://github.com/peckshield/publications | Audit firm + monitoring | "Industry Leading Blockchain Security Company" (page title) | Not verifiable (JS-only site) |
| Dedaub | https://dedaub.com/smart-contract-audit/ | Audit firm + automated tooling vendor (Security Suite, Decompiler, monitoring) | Audits + tooling + advisory | "30+ chains" (data products) |
| ChainSecurity | https://www.chainsecurity.com/ | Independent audit firm | "High-assurance audits trusted by Tier-1 DeFi" | Ethereum, Solana, Starknet, Sui, Aptos |
| Nethermind Security | https://www.nethermind.io/smart-contract-audits | Audit firm + formal verification | Agile audits with partial reports | EVM, Cairo, ZK/Noir, Rust/Solana |
| Zellic | https://www.zellic.io/ | Security research company | "Real security. Not rubber stamps." | EVM, ZK, Move, Cosmos, Solana |
| OtterSec | https://osec.io/ | Independent audit firm | Solana-first | Solana, Sui, Aptos, others |

### Category classification

| Category | Providers |
|---|---|
| 1. Independent smart contract audit firms | OpenZeppelin, Consensys Diligence, Sigma Prime, Halborn, ChainSecurity, OtterSec, Nethermind Security, PeckShield, Cyfrin (firm arm), Dedaub (audit arm) |
| 2. Blockchain security research companies | Trail of Bits, Zellic |
| 3. Competitive audit / researcher-network platforms | Cantina (competitions), Cyfrin CodeHawks, Sherlock (Audit Engine, formerly contests), Immunefi (audit competitions), Code4rena (closed) |
| 4. Formal verification providers | Certora, Runtime Verification (Kontrol/KEVM), Nethermind (FV offering) |
| 5. Automated security analysis tools | Slither, Echidna, Medusa (Trail of Bits/Crytic); Mythril (Consensys); Certora Prover; Halmos (a16z); Dedaub Security Suite. **These are tools, not audits.** |
| 6. Blockchain QA and security testing providers | Development agencies offering test strategy, fuzz/fork testing and audit preparation — **ClickMasters sits here** (`/services/blockchain-qa-testing-strategy`), not in category 1. |

---

## 2. Methodology and services comparison

| Provider | Manual review | Automated analysis | Fuzz / invariant | Formal verification | Economic analysis | Fix review | Public reports | Bounty / monitoring |
|---|---|---|---|---|---|---|---|---|
| Trail of Bits | Yes — 5 stages incl. threat model, design/upgradeability review | Slither + custom detectors | Medusa, Echidna; separate invariant-testing service | Mentioned in passing | Not specifically stated | "Live walkthrough and fix-review retest" | GitHub publications | No |
| OpenZeppelin | ≥2 researchers per line (their claim) | Proprietary "Code Inspector" | Yes | Not stated on page | Not stated | Yes | News posts with standard structure | Defender sunset; open-source Monitor/Relayer; Continuous Security Program |
| Consensys Diligence | Yes ("expert audit") | "Agentic scan"; Mythril, Scribble | Yes (incl. ZK fuzzers) | Not stated | Not stated | Not detailed | Select public audits | Incident response planning |
| Sigma Prime | 60–80% of engagement (their figure) | Slither, Mythril, Semgrep | Foundry, Echidna, Halmos | Symbolic execution | Not stated | 1–2 weeks after fixes, per-finding status | GitHub "where agreed" | No |
| Certora | Yes | AutoProver (AI-assisted) | Targeted testing | **Core** (Certora Prover, separate service) | Not stated | Each fix inspected | /audits + sample | No |
| Halborn | "Thorough manual testing" | Not stated | Not stated | Not stated | Not stated | "Remediation guidance" | Sample audits | Advisory |
| Cantina/Spearbit | Researcher teams ("typically 4–5") | — | — | — | — | "Fix with confidence" | Portfolio | Managed bounties |
| Sherlock | Private audits + Audit Engine | AI auditors | — | — | — | Fix verification before final report | — | Bounties; MDR early access |
| Immunefi | Curated audits | — | — | — | — | "Fix and Final Review" | 13 reports listed | **Core**: bounties, triage, Safe Harbor |
| Cyfrin | Yes | Aderyn (now retired) | — | — | — | Not verified | GitHub repo with per-severity counts | CodeHawks competitions |
| Dedaub | "Adversarial manual review" | Security Suite | — | Claimed in Suite | — | — | 160+ public reports (claim) | Monitoring, Firewall |
| ChainSecurity | "Custom reviews… business logic" | Not stated | Not stated | Not stated | Not stated | Not stated | Reports page + GitHub | No |
| Nethermind | Yes; partial reports during audit | AuditAgent (AI) | — | Separate service | — | — | — | — |

**Economic security analysis** is rarely described explicitly on audit service pages, even though DeFi incidents are dominated by economic/logic flaws. This is a content opportunity.

---

## 3. Published severity frameworks (how they differ)

| Framework | Levels | Approach | Notable rules |
|---|---|---|---|
| Immunefi VSCS v2.3 | Critical / High / Medium / Low | Impact-category lists; likelihood can downgrade | Direct theft, permanent freezing, insolvency = Critical; temporary freezing = High |
| Code4rena (closed; docs live) | High / Medium / QA | Risk to assets; written rules | Admins trusted; non-standard ERC-20 out of scope unless listed |
| Sherlock (legacy contest criteria) | High / Medium | Numeric loss thresholds (High: >1% definite loss) | Protocol README outranks code comments |
| Cantina | High / Medium / Low / Info | 3×3 impact × likelihood matrix | Admin-only issues capped at Low; PoC required for H/M |
| Cyfrin CodeHawks | High / Medium / Low | 3×3 matrix, more conservative (only H/H = High) | — |
| OpenZeppelin reports | Critical / High / Medium / Low / Notes | Narrative impact + likelihood; includes reputational impact | Tracks resolved / partially resolved |
| Sigma Prime | Critical → Informational | "Realistic impact in the reviewed system" | Related findings linked |

**Conclusion:** there is no universal severity standard. Bounty/contest frameworks are built for payout decisions (many exclusions); audit-firm frameworks describe client risk. The same bug can be labelled differently by different providers. The ClickMasters guide must present severity as provider-specific.

---

## 4. Preparation guidance published by competitors

| Provider | URL | Coverage |
|---|---|---|
| OpenZeppelin "Secure Smart Contract Development Roadmap" | https://www.openzeppelin.com/readiness-guide | Plan → code → test → audit (before/during/after) → deploy/upgrade → OpSec; ungated PDF |
| Trail of Bits review checklist | https://secure-contracts.com/development-guidelines/review_checklist.html | 12 items on a 2-weeks/1-week/days-before timeline (goals, static analysis, coverage, dead code, build instructions, frozen commit, diagrams, user stories, assumptions, actors/privileges, function docs, glossary) |
| Trail of Bits Audit Prep Assistant | https://trailofbits.com/skills/audit-prep-assistant/ | Same checklist packaged as an AI agent skill |
| Nethermind | https://www.nethermind.io/blog/you-think-youre-ready-for-your-audit | Docs, testing against real deploy scripts, code freeze, pinned dependencies |
| Sherlock | docs (contest prep) | Readiness 72 hours before start; deposit/rescheduling consequences |
| Sigma Prime | https://sigmaprime.io/methodology/ | Exact-commit requirement; phase deliverables |
| Cyfrin | https://github.com/Cyfrin/audit-checklist | Auditor-facing checklist (not client prep) |
| Consensys Diligence best practices | https://consensysdiligence.github.io/smart-contract-best-practices/ | Developer best practices |

---

## 5. Content, SEO positioning and conversion patterns

| Pattern | Observed in | Note |
|---|---|---|
| Methodology page with named phases | Sigma Prime (most complete, with durations), Trail of Bits (5 stages), Immunefi (5 steps), Cantina (4 steps) | Phase-based structure is the norm; ClickMasters' guide must go further on *before* and *after*. |
| Trust signals as aggregate numbers ("TVL secured", "value protected", audit counts) | Nearly all | Metrics are non-comparable and several providers contradict themselves across pages (Immunefi, Code4rena, Dedaub, Trail of Bits). ClickMasters should **not** imitate this without evidence. |
| Public report repositories | ToB, Sigma Prime, Cyfrin, ChainSecurity, Zellic, PeckShield | Strong credibility signal ClickMasters does not have. |
| Free prep guides / checklists | OZ, ToB, Nethermind | Top-of-funnel content. |
| Conversion | "Request a quote/audit", scoping call (Sigma Prime), SaaS demo/trial (Cantina) | ClickMasters' "Book a Free Strategy Call" fits consulting/prep positioning. |
| AI messaging | Diligence, Sherlock, Cantina, Certora, ToB, Nethermind | Only Sherlock and Sigma Prime explain AI's role/limits concretely. |

---

## 6. Content gaps and ClickMasters opportunities

| # | Gap in competitor content | Opportunity for the process guide |
|---|---|---|
| G1 | **No provider publishes a cost model**; agencies publish unsourced price tables. | Factor-based explanation of cost and time; how to compare quotes like-for-like. |
| G2 | **Fix review** is a one-liner almost everywhere; rounds, scope limits, "partially resolved" rarely explained. | Dedicated remediation and fix-review section with statuses and scope-change rules. |
| G3 | **No cross-provider severity explanation.** | Explain why severities differ and what factors drive them; table of factors. |
| G4 | **No neutral engagement-model decision guide** (firm audit vs competition vs bounty vs FV vs continuous review), now more needed after Code4rena closed and Sherlock changed. | Comparison table by purpose and stage. |
| G5 | **AI in audits** marketed but rarely explained. | Short, honest paragraph: AI can assist triage and pattern finding; findings still need human validation. |
| G6 | **Non-EVM preparation** almost absent. | Ecosystem note: tools and reviewers differ for Solana, Move, Cairo, Soroban. |
| G7 | **After the audit** (monitoring, incident response, bounty) weakly connected — worsened by Defender sunset. | Launch-readiness and post-deployment sections. |
| G8 | **How to read an audit report** — little buyer-side guidance from providers. | "Reading the final report" checklist. |
| G9 | **Operational risk exclusion** rarely stated plainly. | "What an audit does not cover" with Ronin/Bybit examples. |

---

## 7. Where ClickMasters should not compete

- ClickMasters has **no verifiable audit track record, public reports, named auditors, or audit methodology page**. It should not position itself against the firms above as an independent auditor.
- Its credible angle is **development, QA testing, audit preparation, remediation support and launch readiness** — the work around an independent audit. The guide should be the most useful *neutral* explanation of the lifecycle, with ClickMasters services offered where they genuinely fit (preparation, testing, remediation, deployment controls).

## 8. Could not verify

cyfrin.io service pages (HTTP 429); peckshield.com content (JS-only); Spearbit legacy severity matrix; live text of Sherlock contest criteria; official confirmation Defender shut down; Forta/Hypernative partnerships; Code4rena prep Notion page.

## 9. Sources

Provider pages: https://www.trailofbits.com/services/software-assurance/blockchain/ · https://www.openzeppelin.com/security-audits · https://diligence.security/ · https://sigmaprime.io/methodology/ · https://www.certora.com/services/audits · https://www.halborn.com/solutions/smart-contract-assessment · https://www.cantina.security/web3 · https://code4rena.com/ · https://sherlock.xyz/ · https://immunefi.com/audits/ · https://dedaub.com/smart-contract-audit/ · https://www.chainsecurity.com/ · https://www.nethermind.io/smart-contract-audits · https://www.zellic.io/ · https://osec.io/

Severity: https://immunefi.com/immunefi-vulnerability-severity-classification-system-v2-3/ · https://docs.code4rena.com/competitions/severity-categorization · https://docs.cantina.security/standards/severity/competition.md · https://www.openzeppelin.com/news/symbiotic-core-v2-adapters-audit

Prep guides: https://www.openzeppelin.com/readiness-guide · https://secure-contracts.com/development-guidelines/review_checklist.html · https://www.nethermind.io/blog/you-think-youre-ready-for-your-audit · https://github.com/Cyfrin/audit-checklist

Report repos: https://github.com/trailofbits/publications · https://github.com/sigp/public-audits · https://github.com/Cyfrin/cyfrin-audit-reports · https://github.com/ChainSecurity/audits · https://github.com/Zellic/publications

News: https://www.theblock.co/post/401179 · https://www.openzeppelin.com/news/defender-sunset-faq
