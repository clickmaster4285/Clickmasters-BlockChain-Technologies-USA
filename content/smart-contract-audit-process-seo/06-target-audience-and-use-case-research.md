# 06 — Target Audience and Use-Case Research

**Basis:** synthesis of public sources — provider preparation guides (OpenZeppelin, Consensys Diligence, Trail of Bits, Hacken, Code4rena), SEAL Frameworks expectations page, public audit reports, incident post-mortems, and the questions surfaced in search results (People-Also-Ask-style queries observed while researching). **No customer interviews or surveys were conducted**; nothing here should be presented as survey data.

---

## 1. Audience segments

| Segment | What they need from an audit-process guide | Typical risk focus | Depth wanted |
|---|---|---|---|
| **DeFi founders** | Timeline to plan launch; budget drivers; what "audited" lets them claim; what else is needed for launch. | Economic attacks, oracles, governance, upgrade keys. | Medium technical; strong on decisions. |
| **Smart contract developers** | Exactly what to hand over; how to write specs/invariants; how to respond to findings. | Code-level issues, test design. | High. |
| **Protocol engineering teams** | Scope boundaries, fix-review mechanics, managing multiple audits and diffs. | Integration and upgrade risk. | High. |
| **Blockchain startups (first launch)** | Whether they need an audit; how to choose; what it costs to prepare. | Basic access control, token logic. | Low–medium. |
| **DAO developers** | Governance attack surface, timelocks, proposal execution review. | Vote capture, malicious proposals. | Medium–high. |
| **Token issuers** | Whether a standard token needs a full audit; deployment config; mint/admin rights. | Privileged roles, supply control. | Low–medium. |
| **NFT platform operators** | Marketplace/royalty logic, signature-based listings, mint mechanics. | Signature replay, access control, reentrancy via receive hooks. | Medium. |
| **Lending protocol teams** | Economic modelling, liquidation testing, oracle design. | Oracle manipulation, bad debt, inflation attacks. | High. |
| **DEX developers** | AMM math, MEV, slippage, fee accounting. | Rounding, front-running, flash loans. | High. |
| **Bridge developers** | Message verification, validator trust, operational controls. | Cross-chain validation, key compromise. | High. |
| **Wallet developers** (smart accounts / AA) | Signature validation, module permissions, upgrade paths. | Authorization, replay. | High. |
| **Enterprise blockchain teams** | Governance of the engagement; vendor independence; reporting for risk committees; distinction from compliance. | Access control, permissioned roles, data handling. | Medium; process-focused. |
| **Web3 security leads** | A shared vocabulary for internal stakeholders; launch gate criteria. | All. | High; want precision and no hype. |

## 2. Pain points (from public preparation guides and incident patterns)

| Pain point | Evidence of the pattern | How the guide addresses it |
|---|---|---|
| **Unclear audit scope** | Every major prep guide starts with scope; reports list exclusions. | Scope section with in/out table and commit pinning. |
| **Incomplete specifications** | Consensys/OpenZeppelin guides emphasise documentation; auditors otherwise infer intent from code. | Explain why a spec is needed to find logic bugs; list spec contents. |
| **Late-stage findings forcing redesign** | Design-level issues found after code freeze are expensive. | Recommend design/threat-model review earlier; staged audits. |
| **Difficulty prioritising findings** | Severity taxonomies differ; "acknowledged" items confuse. | Severity factors and statuses explained. |
| **Uncertain costs** | Public ranges vary by orders of magnitude (SEAL: per-week; Sherlock: per-engagement). | Factor-based cost section; how to compare quotes. |
| **Launch delays** | Auditor availability (booking ahead), code not ready, multiple fix rounds. | Timeline factors; planning advice. |
| **Dependency risks** | Cetus 2025 (library), Bybit 2025 (wallet infra). | Dependency documentation; out-of-scope assumptions. |
| **Upgradeability risks** | Nomad 2022 (upgrade initialisation), Parity 2017. | Upgrade review in scope; post-launch upgrade process. |
| **Incomplete testing** | Prep guides require runnable tests. | Testing guidance without false thresholds. |
| **Unclear remediation responsibilities** | Fix review inclusion varies by provider. | Remediation section; contract checklist. |
| **Confusion about reports** | Guides from ChainSecurity, Quantstamp, CoinGecko exist on "how to read an audit report" — signal of demand. | "How to read the final report" section. |
| **False confidence after an audit** | Audited protocols have been exploited (Euler 2023 — audited code, per public reporting). | "What an audit does not guarantee" section. |
| **No monitoring/incident response** | Launch checklists (Cantina, SEAL) stress runbooks and alert routing. | Launch readiness + post-deployment sections. |

## 3. Buyer questions → guide sections

| Buyer question | Where answered |
|---|---|
| What exactly will the audit cover? | Scope; Report |
| Who performs the review? | Choosing an auditor |
| How is independence established? | Choosing an auditor; What an audit is |
| What tools are used? | Automated analysis |
| What is excluded? | Scope; What an audit doesn't guarantee |
| How are findings classified? | Findings & severity |
| What happens when vulnerabilities are discovered? | Findings → Remediation |
| Is remediation included? Is re-audit included? | Remediation & fix review; contract checklist |
| What does the final report contain? | Final report |
| Does an audit guarantee security? | Guarantees section; FAQ |
| What should be completed before launch? | Launch readiness |
| How long / how much? | Cost and timeline factors |

## 4. Use cases and audit emphasis

| Use case | Audit emphasis | Often needs |
|---|---|---|
| Standard ERC-20 with fixed supply | Access control, deployment config | Light review; may be satisfied with well-known library use + focused review. |
| Token with vesting/staking | Accounting, time logic, rounding | Manual + fuzzing. |
| Lending market | Oracles, liquidations, interest accrual, inflation attacks | Manual + invariant testing + economic analysis; FV for core math if value is high. |
| AMM / DEX | Math, rounding, MEV, fee accounting | Manual + differential/fuzz testing + economic analysis. |
| Bridge | Message verification, validator set, rate limits | Manual + operational review + monitoring design. |
| DAO / governance | Voting power, proposal execution, timelock | Manual + governance attack modelling. |
| NFT marketplace | Signatures, royalties, receive hooks | Manual + tests. |
| Smart account / wallet | Signature validation, modules, upgrades | Manual + FV of critical validation where feasible. |
| Enterprise permissioned app | Role model, data handling, upgrade governance | Manual; process documentation for risk committees. |

## 5. Implications for tone and format

- Precise, non-promotional; security leads distrust hype.
- Use tables for comparisons (activities, severity factors, statuses, cost drivers, readiness checks).
- Keep a short "what to prepare" list in the guide and link to the dedicated checklist page for detail.
- Answer the "does an audit guarantee security?" question early, not only in the FAQ.
