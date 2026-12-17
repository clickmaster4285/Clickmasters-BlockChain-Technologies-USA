# 05 — Cannibalization Audit

**Checked:** 4 December 2026 against the sitemap list (521 paths), the generated content-page JSON and the local render (port 3000).

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/process/smart-contract-audit-process` (rewritten) | Smart Contract Audit Process: Steps, Findings & Launch | What an independent audit covers, scope, findings, severity, launch readiness | **Medium.** The audit page owns "smart contract audit" and the auditor's work. This page owns the testing the build team does before, during and after the audit, and the evidence handed to the auditor. Link both ways; the audit page already links here |
| `/services/smart-contract-development` (rewritten) | Smart Contract Development Services | Has "Smart Contract Security and Testing" and "Development Testing vs. an Independent Smart Contract Audit" | **Medium.** Development page summarizes testing as part of a build; this page is the full method and a standalone QA engagement. Link from its testing H2 |
| `/services/dapp-development` (rewritten) | DApp Development Services | Build service; already links here for test coverage | Low; this page owns frontend and wallet end-to-end testing detail |
| `/comparison/hardhat-vs-foundry` | Hardhat vs Foundry for Solidity | Framework choice | Low; link from the tooling section. Its "10–100× faster" claim is unsourced and predates Hardhat 3 (file 06) |
| `/howto/how-to-conduct-smart-contract-audit`, `/howto/how-to-conduct-smart-contract-audit-process` | Smart Contract Audit: A Buyer's Guide; How to Conduct a Smart Contract Audit | Audit how-tos (near-duplicates of each other) | Low; both state "95%+ line coverage" as the pre-audit bar |
| `/resources/smart-contract-audit-preparation`, `/calculators/smart-contract-audit-preparation`, `/tools/smart-contract-security-checklist` | Audit preparation checklists (three, overlapping one another) | Pre-audit checklist | Low–medium for "audit readiness"; this page covers the test evidence in depth, links one checklist (`/tools/smart-contract-security-checklist`) |
| `/howto/how-to-set-up-blockchain-monitoring` | Blockchain Monitoring and Alerting Setup | Monitoring how-to | Low; link from the post-launch section. It names "The Graph (hosted)", shut down in June 2024 |
| `/process/defi-protocol-security` | DeFi Protocol Security | Exploit taxonomy and defenses | Low; link from the incidents section. Its "$6B" headline is unsourced |
| `/services/defi-development-company` (rewritten) | DeFi Development Company | DeFi build; "build with invariant and fuzz tests" step | Low; link as a related service |
| `/process/blockchain-architecture-design` (rewritten) | Blockchain Architecture Design Services | Architecture; "test and audit plan" deliverable | Low; the architecture page produces the test plan, this page executes it. Link both ways |
| `/hire/hire-smart-contract-auditor`, `/listicles/top-smart-contract-auditors` | Hiring and listicle pages | Navigational and commercial for auditors | Low |
| `/process/smart-contract-upgrade-patterns`, `/services/smart-contract-upgrade-patterns` | Upgrade patterns | Proxy design | Low; link from upgrade testing |

No other page targets "blockchain testing services", "blockchain QA", "smart contract testing services" or "fuzz/invariant testing". This page is the only one to own that intent.

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain testing services; blockchain QA testing; smart contract testing services; blockchain testing strategy; dApp testing; web3 QA | **This page** | Own |
| smart contract fuzz testing; invariant testing; mutation testing for smart contracts; fork testing | **This page** | Own (service and method level) |
| smart contract audit; audit process; audit cost | `/process/smart-contract-audit-process` | Summarize the difference; link |
| audit preparation checklist | `/tools/smart-contract-security-checklist` | Link |
| hardhat vs foundry | `/comparison/hardhat-vs-foundry` | Link |
| blockchain monitoring setup | `/howto/how-to-set-up-blockchain-monitoring` | Link |
| smart contract development | `/services/smart-contract-development` | Link |

## 3. Conflicts found (not actioned in this task)

| Page | Issue | Recommendation |
|---|---|---|
| `/howto/how-to-conduct-smart-contract-audit`, `/resources/smart-contract-audit-preparation`, `/calculators/smart-contract-audit-preparation`, `/tools/smart-contract-security-checklist` | "95%+ line coverage" presented as a standard; no source sets it | Change to "high branch coverage with mutation and invariant evidence", matching this page |
| `/resources/smart-contract-audit-preparation` vs `/calculators/smart-contract-audit-preparation` vs `/tools/smart-contract-security-checklist` | Three overlapping checklists | Merge into `/tools/smart-contract-security-checklist`; redirect the others |
| `/howto/how-to-conduct-smart-contract-audit` vs `/howto/how-to-conduct-smart-contract-audit-process` | Near-duplicate how-tos | Merge |
| `/comparison/hardhat-vs-foundry` | "10–100× faster" unsourced; written before Hardhat 3 added Solidity tests | Update |
| `/howto/how-to-set-up-blockchain-monitoring` | Lists "The Graph (hosted)" (sunset June 2024); no mention of Defender's July 2026 shutdown | Update |
| `data/services.ts` legacy entry | Links to three URLs that do not exist | Moot once the content page renders; the legacy entry still feeds listing cards |

## 4. Decision

Rewrite this page as the hub for blockchain QA and testing: method, tooling, evidence, deliverables and a priced engagement. Keep the URL. Route audit, checklist, monitoring and framework-comparison intents to their owners with contextual links.
