# 05 — Security, Legal and Risk Research

**Research date:** 2 December 2026
**Important:** This file summarises research for content-planning purposes. It is **not legal advice**. Every item marked ⚖️ requires review by qualified counsel before it appears on the live page or in any ClickMasters contract or marketing.

---

## 1. What an audit is — and is not — in legal and risk terms

| Statement | Basis |
|---|---|
| A smart contract audit is a **technical opinion on a defined scope at a point in time**. It is not a warranty, insurance policy, certification or regulatory approval. | SEAL Frameworks ("Audits do not guarantee bug-free code"; "assess code at a specific commit hash"); ethereum.org (not a "silver bullet"); standard disclaimers in published reports from established firms (e.g., OpenZeppelin, Trail of Bits, Sigma Prime reports include no-warranty language). |
| No general-purpose regulatory regime examined here makes a third-party smart contract audit a **certification of regulatory compliance**. | No source found establishing an audit as a compliance certificate. ⚖️ Counsel to confirm for each target jurisdiction. |
| **EthTrust Security Levels** (EEA) is a published technical specification describing levels of review ([S], [M], [Q]); it is an industry specification, not a legal certification. | https://entethalliance.org/specs/ethtrust-sl/v3/ |

**Guide wording rule:** Never write "certified", "audit-certified", "guaranteed secure", "compliant" or "approved" in relation to an audit.

## 2. Engagement contract topics (what buyers should check)

The following topics recur in security-assessment engagements. The guide can tell readers *to look for* them, without giving legal advice.

| Topic | What to clarify | Notes |
|---|---|---|
| **Scope and exclusions** | Repo, commit hash, files, chains, dependencies treated as trusted, off-chain systems excluded, deployment scripts in/out. | The report covers only what is listed. |
| **Methodology** | Manual review, tool use, fuzzing/invariant campaigns, formal verification, economic analysis — and which components each applies to. | Avoid assuming a method is included. |
| **Team and time** | Number of reviewers, seniority, engineer-weeks. | Affects depth. |
| **Fix review** | Whether included, number of rounds, time window, what counts as "fix" vs new scope. | Varies by provider. |
| **Report ownership and publication** | Who may publish; whether auditor may publish; redaction of unresolved issues; use of auditor's name/logo. | ⚖️ IP and trademark. |
| **Confidentiality** | Treatment of code and findings before fixes; NDA. | Unfixed findings are sensitive. |
| **Liability limitations** | Caps, exclusions, no-warranty clauses. | ⚖️ Common in professional-services contracts; specifics require counsel. |
| **Independence / conflicts** | Auditor not involved in writing the code; no financial interest in the token/protocol. | See §3. |
| **Payment terms** | Deposits, rescheduling if code is not ready, cancellation. | Code-not-ready delays are a common cost driver. |

## 3. Auditor independence

- An audit's value depends on reviewers who did **not** design or write the code and who have no incentive to understate findings.
- An internal review by the development team, or a review by the same vendor that built the code, is a **code review**, not an independent audit — even if it is thorough. It can be valuable as preparation.
- Conflicts to disclose: auditor paid in the project's tokens; auditor's affiliates invested; same group built and audited the code.
- **Implication for ClickMasters:** As a development company, any internal review of code it wrote should be described as *internal security review* or *audit preparation*, and the guide should recommend an independent third party for the audit. ⚠️ The site's statement "Every contract is tested with 95%+ coverage and independently audited before deployment" needs company confirmation of who performs the independent audit and whether it is in every engagement.

## 4. Vulnerability disclosure

- **During the engagement:** findings are shared privately with the client; critical issues in live code are typically escalated immediately.
- **Responsible / coordinated disclosure norms:** ISO/IEC 29147 (vulnerability disclosure) and ISO/IEC 30111 (vulnerability handling) are the international standards for disclosure and handling processes. ⚖️ Referenced as standards that exist; the guide need not cite them.
- **Live-code findings by third parties:** bug bounty programmes (Immunefi, Cantina, HackenProof and others) define safe channels and rewards.
- **SEAL Whitehat Safe Harbor Agreement:** a Security Alliance framework under which protocols pre-authorise whitehats to intervene in active exploits under defined rules (e.g., funds must be returned per the protocol's terms). Adopted by DAOs (e.g., Uniswap, ENS, ZKsync) and non-DAO teams. Framework page: https://frameworks.securityalliance.org/safe-harbor ⚖️ Adoption has legal implications; counsel review required.
- **SEAL 911:** emergency contact channel run by Security Alliance for active incidents (widely referenced in incident-response playbooks). ⚠️ verify current operation before naming on page.

## 5. Report publication

- Many protocols publish final reports to signal diligence; others keep them private.
- **Reader-side caution:** a published report is evidence that a review took place for a stated scope and commit; it does not show that the deployed code matches. Readers should check commit hashes, dates, unresolved/acknowledged findings, and the scope table.
- **Misuse risk:** marketing "audited by X" for code that changed after the audit, or for contracts outside scope, misleads users. ⚖️ May create consumer-protection exposure depending on jurisdiction.
- Auditor brand use generally requires permission. ⚖️

## 6. Third-party dependencies

- Libraries (e.g., OpenZeppelin Contracts), oracles, bridges and external protocols are usually **out of scope** unless listed. Their failure modes are assumptions in the report.
- Cetus (May 2025) shows a dependency library flaw causing large losses; Bybit (Feb 2025) shows third-party wallet infrastructure compromise.
- The guide should advise documenting dependencies with versions and stating which are trusted.

## 7. Regulatory context (high level only) ⚖️

| Topic | Finding | Use in guide |
|---|---|---|
| **No audit = compliance** | No evidence an audit establishes compliance with securities, commodities, AML/KYC, consumer protection or data laws. | State plainly that an audit is a technical review, not a compliance determination. |
| **EU Data Act (Regulation (EU) 2023/2854), Art. 36** | Sets essential requirements (e.g., robustness, access control, safe termination/interruption, data archiving/continuity, consistency with agreement) for **smart contracts executing data-sharing agreements**, with conformity assessment by vendors; applicable from 12 September 2025. Narrow scope; not general DeFi. Sources: secondary summaries (Osborne Clarke; Bundesnetzagentur glossary); Official Journal text not directly checked. | Optional mention only for enterprise readers; flag for legal review. Not required in the guide. |
| **EU DORA** | Applies ICT risk-management requirements to EU financial entities (incl. CASPs under MiCA). Third-party ICT risk may encompass smart-contract providers. ⚖️ Not verified in detail here. | Do not mention without counsel. |
| **Enforcement involving oracle manipulation** | CFTC and SEC brought actions related to the Mango Markets oracle manipulation (Jan 2023). Criminal convictions in the related case were reported vacated in May 2025. | Use only as a technical incident example, not legal commentary. |

**Recommendation:** Keep regulatory content in the guide to one short paragraph: an audit does not establish legal or regulatory compliance; teams with regulated activities need separate legal review.

## 8. Distinguishing risk domains

| Domain | Question it answers | Covered by a smart contract audit? |
|---|---|---|
| **Technical (code) security** | Can the in-scope contracts be exploited or behave contrary to spec? | **Yes** — the core of the audit, within scope. |
| **Operational security** | Are keys, signers, deployment pipelines, front-ends, RPC, cloud and devices secure? | Usually **no**, unless separately scoped (Ronin 2022, Bybit 2025 were operational). |
| **Legal compliance** | Does the activity comply with applicable law? | **No.** |
| **Financial risk** | Market, credit, liquidity, counterparty risk of holding or using the protocol. | **No.** |
| **Protocol economic risk** | Can incentives, prices or governance be exploited profitably? | **Partially** — only if economic analysis is in scope. |

## 9. Claims requiring legal or company review

| # | Claim / topic | Reviewer |
|---|---|---|
| L1 | Any statement about ClickMasters' role in audits (performs vs coordinates vs prepares). | Company + legal |
| L2 | Any reference to Trail of Bits / Certora "partnership". | Company (evidence) + legal (trademark) |
| L3 | "Independently audited before deployment" on service card. | Company |
| L4 | Mentioning SEAL Safe Harbor as a recommendation. | Legal |
| L5 | EU Data Act Art. 36 mention (if retained). | Legal |
| L6 | Any cost or timeline figure presented as ClickMasters pricing. | Company |
| L7 | Disclaimers on the guide page (informational, not legal/financial advice). | Legal |

## 10. Sources

- SEAL Frameworks (expectations): https://frameworks.securityalliance.org/external-security-reviews/smart-contracts/expectation.html
- SEAL Safe Harbor: https://frameworks.securityalliance.org/safe-harbor ; https://www.securityalliance.org/news/Uniswap-SEAL-Safe-Harbor ; https://docs.ens.domains/dao/proposals/6.19
- ethereum.org security: https://ethereum.org/en/developers/docs/smart-contracts/security/
- EEA EthTrust v3: https://entethalliance.org/specs/ethtrust-sl/v3/
- EU Data Act Art. 36 summaries: https://www.osborneclarke.com/node/20957 ; https://bundesnetzagentur.de/SharedDocs/A_Z_Glossar_DataAct_ENG/S/smart-contract.html
- CFTC Mango Markets: https://www.cftc.gov/PressRoom/PressReleases/8647-23 ; SEC: https://www.sec.gov/news/press-release/2023-13
- FBI IC3 (Bybit): https://www.ic3.gov/PSA/2025/PSA250226
