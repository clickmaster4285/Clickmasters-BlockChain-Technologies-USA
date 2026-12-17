# 10 — Internal Linking Strategy

**Verification:** every URL below returned **HTTP 200** on 2 Dec 2026 (curl). A soft-404 test confirmed non-existent paths return 404, so 200 indicates a real page. `<title>` tags were captured for most destinations. Content of some destinations was not read in full (marked "title only").

## 1. Principles

1. The process guide explains the lifecycle; **service pages** carry commercial offers; **tools/calculators** carry actionable checklists. Link out for depth rather than duplicating.
2. Contextual links inside the relevant section, not only an end-of-page block.
3. Varied, descriptive anchors; no exact-match "smart contract audit" anchors pointing to other pages (to avoid confusing the primary topic signal).
4. No links to the generic `/services` directory from body copy.
5. Do not link to partner pages (`/partners/partners-trail-of-bits`, `/partners/partners-certora`) until the company confirms the partnerships (file 01 §6.2).

## 2. Outbound links from the new guide (already placed in file 08)

| # | Exact URL | Anchor in guide | Section | Destination type | Reason |
|---|---|---|---|---|---|
| 1 | https://clickmastersblockchaintechnologies.com/calculators/smart-contract-audit-preparation | smart contract audit preparation checklist | §4 Preparing | Tool/checklist | Item-level prep detail lives there |
| 2 | https://clickmastersblockchaintechnologies.com/howto/how-to-write-blockchain-technical-specification | writing a blockchain technical specification | §4 Why the specification matters | How-to | Specification is the most important prep input |
| 3 | https://clickmastersblockchaintechnologies.com/listicles/top-smart-contract-auditors | top smart contract auditors and how to choose | §5 Choosing an auditor | Listicle | Keeps firm names off the process guide |
| 4 | https://clickmastersblockchaintechnologies.com/process/defi-protocol-security | DeFi protocol security guide | §9 Economic analysis | Process guide | Depth on DeFi attack vectors (title verified) |
| 5 | https://clickmastersblockchaintechnologies.com/services/flash-loan-attack-simulation | flash loan attack simulation | §9 Economic analysis | Service | Relevant commercial offering for pre-audit economic testing (title only — confirm content before publishing) |
| 6 | https://clickmastersblockchaintechnologies.com/tools/smart-contract-security-checklist | smart contract pre-launch security checklist | §15 Launch readiness | Tool | Actionable readiness list |
| 7 | https://clickmastersblockchaintechnologies.com/calculators/defi-launch-checklist | DeFi protocol launch checklist | §15 Launch readiness | Tool | DeFi-specific launch list (title only) |
| 8 | https://clickmastersblockchaintechnologies.com/howto/how-to-set-up-blockchain-monitoring | how to set up blockchain monitoring and alerting | §16 After deployment | How-to | Monitoring detail (title only) |
| 9 | https://clickmastersblockchaintechnologies.com/calculators/smart-contract-upgrade-patterns | upgrade patterns decision guide | §16 After deployment | Tool | Upgrade review context (title only) |
| 10 | https://clickmastersblockchaintechnologies.com/services/blockchain-qa-testing-strategy | blockchain QA testing | §20 How ClickMasters can help | Service | Verified QA offering incl. fuzz/fork testing |
| 11 | https://clickmastersblockchaintechnologies.com/tools/blockchain-scope-document-template | project scope template | §20 | Tool | Scope preparation (title only) |
| 12 | https://clickmastersblockchaintechnologies.com/services/smart-contract-development | smart contract development | §20 | Service | Remediation/implementation support |
| 13 | https://clickmastersblockchaintechnologies.com/contact | Book a strategy call | §20 | Conversion | Primary CTA |

## 3. Optional additional links (if editors want more)

| Exact URL | Suggested anchor | Section | Reason |
|---|---|---|---|
| https://clickmastersblockchaintechnologies.com/process/cross-chain-bridge-architecture | how bridges are built and secured | §10 (cross-chain row) or §9 bridges row | Bridge-specific depth |
| https://clickmastersblockchaintechnologies.com/process/dao-governance-design | governance design | §9 governance row | Governance attack context |
| https://clickmastersblockchaintechnologies.com/comparison/hardhat-vs-foundry | Hardhat vs Foundry | §8 tools | Test framework choice |
| https://clickmastersblockchaintechnologies.com/hire/hire-smart-contract-auditor | hiring a smart contract auditor | §5 | Commercial-intent page; use sparingly |
| https://clickmastersblockchaintechnologies.com/services/blockchain-consulting | blockchain consulting | §20 | Design review / architecture advice |

## 4. Inbound links to the guide (add on other pages)

| Source page | Suggested anchor | Placement |
|---|---|---|
| `/services/smart-contract-development` | how the smart contract audit process works | Security/testing section |
| `/services/blockchain-qa-testing-strategy` | the full audit process | Near "Prepare audit handoff" |
| `/services/defi-development-company` | DeFi audit lifecycle | Security section |
| `/tools/smart-contract-security-checklist` | step-by-step audit process guide | Intro |
| `/calculators/smart-contract-audit-preparation` | what happens after preparation | Intro/outro |
| `/listicles/top-smart-contract-auditors` | what to expect from the audit process | Intro |
| `/cost/smart-contract-development-cost` | audit cost and timeline factors | Audit line item |
| `/process/defi-protocol-security` | smart contract audit process | Body |
| `/process` hub | Smart Contract Audit Process | Card (exists) |

## 5. Cannibalization actions (recommendations for site owner)

| Pages | Issue | Recommendation |
|---|---|---|
| `/howto/how-to-conduct-smart-contract-audit` and `/howto/how-to-conduct-smart-contract-audit-process` | Near-duplicate how-tos overlapping the process guide | Consolidate into one buyer-side "managing an audit project" how-to or 301 to the process guide; at minimum differentiate titles and cross-link. |
| `/listicles/blockchain-smart-contract-audit` ("What to Expect and How to Prepare") | Overlaps process guide intent | 301 to process guide or reposition (e.g., audit timeline planner). |
| `/calculators/smart-contract-audit-preparation` and `/resources/smart-contract-audit-preparation` | Duplicate prep checklists with conflicting figures | Choose one canonical; redirect or canonicalise the other; align numbers. |
| `/cost/smart-contract-development-cost` and `/tools/smart-contract-development-cost` | Duplicate cost pages | Canonicalise to one. |
| Site-wide coverage thresholds (95/90/88%) | Conflicting unsupported figures | Align with the guide's position (coverage is diagnostic, not a gate). |

## 6. Anchors to avoid

- "smart contract audit" / "smart contract audit process" pointing anywhere other than this page.
- "audited" / "certified" / "guaranteed" language in anchors.
- Repeating "click here" / "learn more".
