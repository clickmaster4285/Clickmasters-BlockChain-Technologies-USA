# 01 — Page Audit

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package. The live title "Blockchain for Government Procurement | Clickmasters" is taken from the 3 December audit (`content/blockchain-development-government-seo/05-cannibalization-audit.md` row 11).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-government-solutions"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 2019–2080 (renders, first match) and 3050–3111 (dead copy). A `diff` of the two blocks shows no difference |
| Title | No entry in `config/title-overrides-2026.ts` for `/services/blockchain-government-solutions`; derived from the entry title "Blockchain for Government Procurement — Transparency and Anti-Corruption". (The overrides at `config/title-overrides-2026.ts:100` and `config/description-overrides.ts:461` are for `/comparison/blockchain-government-solutions`, a different page with the same slug; not affected) |
| Meta description | No override; the 3 December audit found it is the bare H1 |
| Canonical / robots | Self-canonical; indexable; in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | "Blockchain for Government Procurement — Transparency and Anti-Corruption" |
| Body | Six short text sections: intro, contract award transparency, vendor performance tracking (CPARS), milestone payment automation, source selection documentation, federal implementation context (FAR, FedRAMP, FISMA). Plus the template's generic deliverables / integrations / timeline / estimate blocks. Roughly 330 words of prose; no code, no tables |
| FAQs | One: "Which US federal agencies have deployed blockchain in production?" |
| Sources | None |
| `internalLinks` (not rendered) | `/enterprise-blockchain-solutions/`, `/blockchain-development-services/`, `/blockchain-regulatory-compliance-us/` (old URL format) |
| Nav | No nav item. Nav "Government" points to `/industries/blockchain-development-government` |

## Claims in the legacy copy

| Legacy item | Problem | Position on the industry page (`content/blockchain-development-government-seo/11-page-content.md`) |
|---|---|---|
| "one of the largest blockchain use cases globally" | Unsourced superlative | Not used |
| "$700B+ in annual US government procurement suffers from opacity and inconsistent audit trails" | Figure unsourced but roughly right for federal contract obligations (GAO: $755.1B in FY2024, [GAO FY2024 snapshot](https://www.gao.gov/blog/snapshot-government-wide-contracting-fy-2024-interactive-dashboard)). "Opacity" is wrong: award and obligation data are already public through FPDS and USAspending | Industry page row "Procurement audits" (~48) says spending is public under the DATA Act and that the gap is evaluation steps and bid handling. Optional gap: add the GAO figure (file 05 §5) |
| "Citizens can verify ... whether deliverables were certified before payment" from a public immutable record of every award, amendment and payment | Award data is already public; acceptance and payment records sit in agency financial systems and are not all releasable. Publishing them to an immutable public ledger conflicts with records retention and FOIA exemptions | Fingerprints only, records released as law allows (~72, ~90, ~120) |
| CPARS "on blockchain ... without relying on self-reported data" | CPARS evaluations are written by government officials, not self-reported. Past performance information is restricted to government personnel and the contractor (FAR 42.1503(d); **verify** exact paragraph before reuse). Putting it on a shared ledger is a disclosure problem, not a fix | Not used |
| "Reduces the 30–90 day payment lag that burdens small government contractors" | Unsourced range. The Prompt Payment rules set a default due date of the later of 30 days after a proper invoice or 30 days after acceptance, with interest if late ([FAR 32.904](https://www.acquisition.gov/far/32.904)). A smart contract cannot replace the contracting officer's acceptance or Treasury disbursement | Step 6 "Manage the contract" (~121) records acceptances and payments without claiming to move money. Optional gap in file 05 §5 |
| "Prevents retroactive scoring adjustments in response to protests" | Misleading. Agencies may lawfully re-evaluate as corrective action after a protest. A ledger should record re-evaluations, not prevent them | Step 7 and FAQ "Can blockchain stop procurement fraud?" (~122, ~282–284): the trail shows changes; it does not stop a dishonest evaluator |
| "Smart contract payments must comply with FAR 32.904 (assignment of claims, payment requirements)" | Mis-cited. FAR 32.904 is "Determining payment due dates" ([acquisition.gov](https://www.acquisition.gov/far/32.904)); assignment of claims is FAR subpart 32.8 | Industry page cites the Procurement Integrity Act, FAR 3.104 and FAR 14.402-1 (~174) |
| "AWS GovCloud (which supports AWS Managed Blockchain) is FedRAMP authorized" | Not verified: no evidence found that AWS Managed Blockchain is offered in GovCloud (**verify**; do not reuse) | Industry page: FedRAMP rules, GovRAMP, CJIS, IRS 1075; no vendor-level claims (~166) |
| "IBM Blockchain Platform for Kubernetes can be deployed in FedRAMP environments" | Product status not current; IBM's managed blockchain platform is no longer marketed (**verify**). Unsourced | Not used |
| "Hyperledger Fabric on Azure Government is FedRAMP authorized" | Wrong in kind: Fabric is open-source software and holds no FedRAMP authorization. Azure Blockchain Service, the managed offering, was retired on 10 September 2021 ([Microsoft, via Windows Central](https://www.windowscentral.com/microsoft-shut-down-azure-blockchain-service-fall)) | "FedRAMP Ready" is explained and not claimed (~166) |
| "FISMA compliance ... FedRAMP-authorized infrastructure and FISMA controls documentation" | "Compliance" framed as a property of the deployment; owner's rules forbid "compliant" as a software property | NIST SP 800-53 controls documented to support the agency's authorization (~19, ~166, ~242) |
| FAQ list: DHS/CBP, FDA, USDA "agricultural subsidy payment tracking pilot", GSA, "Colorado DMV, Wyoming land title records"; "state-level deployments are more advanced" | Unsourced. No source found for the USDA, Colorado DMV or Wyoming land-title items. Answers "in production" with pilots | Sourced programme table with December 2026 status (~56–66): DHS S&T, GSA FASt Lane, California DMV, Bergen County, Wyoming stable token, Cook County, West Virginia/Voatz |
| Template "timeline / estimate" blocks | Contradict the industry page's cost and timeline ranges | "Cost and Timeline Ranges" (~206) |

No NDA, fixed-price, award or client-name claims on the legacy page.

## Topic coverage compared with the industry page

| Legacy topic | Where it is already covered |
|---|---|
| Head term "government procurement blockchain / blockchain for government procurement" | Industry page H3 "Procurement audit trails" (~88), "How a Procurement Audit Trail Works, Step by Step" (~112–124), problem table (~48), procurement law (~172–174), FAQ (~282) |
| Contract award transparency | Steps 4–5 (~119–120): award signed and recorded, released documents checkable against fingerprints |
| Vendor performance (CPARS) | Not covered, deliberately (restricted information; see above) |
| Milestone payment automation | Step 6 (~121) |
| Source selection documentation | Step 3 (~118) and the confidentiality failure mode (~70–72) |
| FedRAMP / FISMA context | "Security authorization" (~164–166) and FAQ (~278–280) |
| Federal deployments FAQ | Programme table (~52–66) |
| Illustrative procurement scenario | `/case-studies/case-study-blockchain-government-procurement` (labelled illustrative) |

Every accurate idea is on the industry page in more depth and with sources. Legacy-only content is the CPARS idea (should not be published), unsourced numbers, a mis-cited FAR section and wrong or unverified cloud-authorization claims.

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-government`. Remove both `data/services.ts` entries. Owner applies; nothing outside this folder edited.
