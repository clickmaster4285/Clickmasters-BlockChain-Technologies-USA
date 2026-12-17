# 03 — Keyword Research

**Research date:** 2 December 2026

## Method and limitations

- **No keyword-volume or difficulty tool was available** in this session (the Ubersuggest connector was not authorised). **No search volumes, difficulty scores, CPCs or rankings are stated anywhere in this file.** Where prioritisation is needed it is based on (a) observed SERP composition, (b) intent fit with the target URL, and (c) existing ClickMasters pages targeting the same terms.
- SERP observations come from live web searches run on 2 Dec 2026 (US results). Results are personalised/volatile; treat them as qualitative.
- **Action item:** validate the shortlist in Google Search Console (existing impressions for the target URL) and a volume tool before finalising.

## 1. SERP observations

| Query | What ranks (observed) | Dominant intent |
|---|---|---|
| smart contract audit process steps | TechTarget explainers, Chainlink education hub, Secureum audit-process book, OpenZeppelin "What is a smart contract audit" (lessons from 1,000 audits), Cyfrin Updraft lessons, Cointelegraph Learn, dev.to posts, checklists. | Informational — step-by-step lifecycle. |
| how to prepare for a smart contract audit checklist | Consensys Diligence prep posts, OpenZeppelin Readiness Guide, Trail of Bits audit-prep, Hacken prep docs/PDF, Cyfrin/Solodit checklist, Veridise, Oak Security, QuillAudits, CertiK. | Informational/actionable — checklists from audit firms. |
| blockchain security audit process | Cointelegraph Magazine, SRLabs, ScienceSoft, TechTarget, Ledger glossary, Oak Security. | Mixed: informational + commercial; broader than contracts (nodes, wallets). |
| what does a smart contract audit report contain | Public reports (PDFs), ChainSecurity "How to read audit reports", Quantstamp "How to read an audit report", CoinGecko Learn, QuillAudits. | Informational — interpretation. |
| does a smart contract audit guarantee security | Binance Square, CoinDesk Learn, Verichains, TechTarget, LogRocket. | Informational/question. |
| how long does a smart contract audit take / cost | Vendor pricing guides (Quantstamp, Sherlock, PixelPlex, Least Authority, Cyfrin), agency blogs. | Commercial investigation. |
| smart contract audit vs security review | Cantina blog, Cyfrin Updraft, Halborn. | Informational/comparison. |
| smart contract fix review / re-audit | Sigma Prime service page, public reports, guides. | Informational; thin coverage. |

**Takeaways:**
1. "Process/steps" SERPs reward **comprehensive lifecycle explainers** from recognised security sources. An agency page competes by being more complete and more honest about limits, not by volume.
2. "Preparation" and "checklist" SERPs are dominated by audit firms' actionable checklists — ClickMasters already has checklist/tool pages for these; the process guide should not compete head-on.
3. **Under-served intents** (thin, scattered results): fix review vs re-audit; how to interpret severity across different firms; launch readiness *after* the audit; what an audit excludes (operational risk).

## 2. Primary keyword selection

| Candidate | Intent fit with a process guide | Existing site targeting | Assessment |
|---|---|---|---|
| **smart contract audit process** | Exact | Target URL slug, title and H1 already use it | **Selected.** |
| blockchain security audit process | Good, but broader (nodes, wallets, infra) | None | Secondary; use in intro/H2 naturally. |
| smart contract security audit | Mixed (commercial + informational) | `/howto/how-to-conduct-smart-contract-audit-process` H1 | Secondary; avoid as page focus to reduce overlap with how-to. |
| smart contract audit checklist | Checklist/tool intent | `/tools/smart-contract-security-checklist`, prep calculators | Do **not** target here — link out. |
| smart contract audit preparation | Prep intent | Two prep pages already | Do not target as primary — cover a summary and link out. |
| smart contract audit methodology | Good fit | None | Secondary. |
| smart contract audit steps | Good fit (synonym) | None | Secondary (H2/snippet). |
| blockchain security audit | Commercial/head term | No service page exists | Secondary mention only; reserve for a future service page. |

**Primary keyword: `smart contract audit process`** — exact match to URL and existing targeting, informational lifecycle intent, matches page type (process guide).

## 3. Secondary keywords (to use naturally)

| Keyword | Intent | Placement |
|---|---|---|
| blockchain security audit process | Informational | Intro paragraph; meta description variant |
| smart contract audit steps | Informational | Lifecycle overview H2 |
| smart contract audit methodology | Informational | Manual/automated review sections |
| smart contract security review | Informational/comparison | Definition section ("also called a security review") |
| smart contract vulnerability assessment | Informational | Vulnerability categories section |
| smart contract audit report | Informational | Final report H2 |
| smart contract remediation | Informational | Remediation H2 |
| smart contract re-audit / fix review | Informational | Re-audit H2 |
| smart contract launch readiness | Informational | Launch readiness H2 |
| smart contract risk assessment | Informational | Threat modeling section |
| DeFi security audit | Informational/commercial | Economic security H2 |
| Solidity security audit | Technical | Automated tools/ecosystem note |
| smart contract code review | Comparison | Activities comparison table |
| protocol security review | Informational | Economic/protocol section |
| smart contract testing | Technical | Preparation (tests) |
| blockchain penetration testing | Comparison | Activities comparison table only (off-chain) |

## 4. Technical / semantic terms (entity coverage)

reentrancy · access control · checked arithmetic / `unchecked` · rounding and precision · oracle manipulation · flash loan · front-running · MEV · slippage · denial of service · signature verification · EIP-712 · replay attack · nonce · upgradeability · proxy · UUPS · transparent proxy · storage collision · ERC-7201 namespaced storage · initializer · `_disableInitializers` · cross-chain message validation · bridge validator set · governance attack · timelock · multisig · economic attack modeling · invariant · invariant testing · fuzz testing · property-based testing · symbolic execution · static analysis · formal verification · specification · differential testing · fork testing · dependency review · threat model · attack surface · trust assumptions · privileged roles · commit hash · code freeze · severity · impact · likelihood · acknowledged finding · remediation verification · fix review · bug bounty · monitoring · incident response · OWASP Smart Contract Top 10 · EthTrust Security Levels · Slither · Echidna · Medusa · Foundry · Halmos · Mythril · Certora Prover.

Use naturally where they explain something; do not list them for density.

## 5. Long-tail / question keywords

| Question | Intent | Target location | Format |
|---|---|---|---|
| how does a smart contract audit work | Informational | Lifecycle overview H2 | Numbered list (snippet) |
| how to prepare for a smart contract audit | Informational | Preparation H2 (summary) → link to prep tool | Short list + link |
| what happens during a smart contract audit | Informational | Review stages H2s | Prose + table |
| what does a smart contract audit report contain | Informational | Final report H2 | Bulleted list (snippet) |
| how long does a smart contract audit take | Commercial investigation | Cost & timeline H2 + FAQ | Factor table + FAQ |
| what happens after a smart contract audit | Informational | Remediation → launch readiness | Prose |
| how to fix smart contract audit findings | Informational | Remediation H2 | Steps |
| what is a smart contract re-audit | Informational | Fix review H2 + FAQ | Definition paragraph (snippet) |
| how to prepare smart contracts for launch | Informational | Launch readiness H2 → link launch checklist | Table |
| difference between an audit and a security review | Comparison | Definition section + FAQ | Short answer |
| how to evaluate smart contract audit findings | Informational | Findings H2 | Table |
| how to choose a smart contract audit firm | Commercial investigation | Choosing auditor H2 → link listicle | Criteria list |
| what security checks are needed before deploying a smart contract | Informational | Launch readiness | Table |
| does a smart contract audit guarantee security | Question | Early section + FAQ | Direct "No" answer |

## 6. Intent classification summary

| Intent | Keywords |
|---|---|
| Primary informational | smart contract audit process; smart contract audit steps; how does a smart contract audit work |
| Secondary informational | audit report; remediation; re-audit; launch readiness; threat modeling; audit methodology |
| Commercial investigation | how long / how much does an audit cost; how to choose an audit firm; DeFi security audit |
| Transactional | smart contract audit services; hire smart contract auditor; blockchain security audit company → **not this page** (`/hire/hire-smart-contract-auditor`, future audit service page) |
| Technical | reentrancy, invariant testing, symbolic execution, storage collisions, etc. |
| Comparison | audit vs security review; audit vs bug bounty; audit vs formal verification; competitive audit vs firm audit |
| Question-based | does an audit guarantee security; what happens after an audit; what is a re-audit |

## 7. Keyword-to-URL mapping (cannibalization control)

| URL | Primary keyword it should own | Must **not** target |
|---|---|---|
| `/process/smart-contract-audit-process` (target) | smart contract audit process | checklist, preparation checklist, hire auditor, development cost |
| `/howto/how-to-conduct-smart-contract-audit` | how to manage a smart contract audit (buyer-side how-to) | "audit process" in title — recommend retitle or consolidate |
| `/howto/how-to-conduct-smart-contract-audit-process` | how auditors review smart contracts (auditor workflow) | "audit process" — near-duplicate; recommend consolidation/canonical |
| `/listicles/blockchain-smart-contract-audit` | what to expect from a smart contract audit | overlaps — recommend consolidation into target or repositioning |
| `/listicles/top-smart-contract-auditors` | smart contract audit firms / how to choose an auditor | — |
| `/tools/smart-contract-security-checklist` | smart contract security checklist / pre-launch checklist | — |
| `/calculators/smart-contract-audit-preparation` + `/resources/smart-contract-audit-preparation` | smart contract audit preparation (one URL should own; other should canonicalise/redirect) | — |
| `/cost/smart-contract-development-cost` (+ `/tools/...` duplicate) | smart contract development cost | — |
| `/services/smart-contract-development` | smart contract development services | audit process |
| `/services/blockchain-qa-testing-strategy` | blockchain QA testing | — |
| `/hire/hire-smart-contract-auditor` | hire smart contract auditor | — |
| (Future) dedicated audit service page | blockchain security audit services | — |

**Cannibalization risk is already high** on the site (see file 01 §6.3). The process guide should be the hub for the lifecycle; the how-to and listicle pages should either be consolidated into it or differentiated (buyer project-management how-to; auditor-selection listicle). Final decisions belong to the site owner.
