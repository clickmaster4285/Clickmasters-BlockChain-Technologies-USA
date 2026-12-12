# 04 — Audience and Search Intent (v2, 12 December 2026)

## Who searches, and what they need

| Segment | Situation | What they need from the page | Answered in |
|---|---|---|---|
| Health information exchanges | Members want shared consent and access history; HIE already runs a locator and MPI and connects to a QHIN | Whether a ledger adds anything to what the HIE and its QHIN already do; whether the HIE becomes an information blocking actor | Problems table, layer table, TEFCA H3, information blocking H3, "When Blockchain Is Not the Right Solution", FAQs |
| Hospital and health system networks | Unaffiliated organizations exchange records; consent for sensitive data varies (Part 2, state law) | One current consent state that no single member owns; revocation that applies everywhere | Consent registry H3, architecture 1, code sketch, Part 2 H3 |
| Healthcare payers | CMS-0057-F APIs due 1 Jan 2027; opt-in/opt-out; CMS Aligned Network criteria | Where to keep auditable choices shared with other plans; whether they need a ledger at all | CMS H3, architecture 2 (with "often a database is enough"), change log |
| Digital health platforms | Share consumer health data outside HIPAA; MHMDA, FTC HBNR | Consent and audit without breaking deletion rights | On-chain/off-chain tables, state-law H3, deletion FAQ |
| Clinical research organizations | Trial data integrity, consent for research use | Fingerprinting records; consent records | Audit anchoring H3; link to the clinical trial case study |
| Interoperability vendors | Interface engines, FHIR platforms, QHIN participants considering a shared consent or audit layer | How the ledger plugs into existing integration without translating data | Layer table, FHIR gateways H3, FAQ "How is this different from an interface engine…" |
| Enterprise healthcare networks / consortia | Multi-party governance, cost sharing | Who runs nodes, who pays, how members leave | Network setup and governance H3, LEDGER "Design" stage, failure mode 2 |
| Privacy officers and counsel (reviewers) | Assessing a vendor proposal | Will nodes hold PHI? Is anyone calling this "compliant"? | "What we are not" box, HIPAA H3 (law vs recommendation), on-chain tables |

## Concerns mapped to sections

| Buyer concern (brief) | Section |
|---|---|
| Fragmented systems; cross-organization exchange | Problems table; layer table |
| Patient consent management | Shared consent registries; FAQ |
| Record discovery | Record locator services; steps 2–3; FAQ |
| Data integrity and auditability | Tamper-evident audit anchoring; steps 7–9; FAQ |
| Multi-party governance | Network setup and governance; LEDGER "Design" |
| FHIR interoperability | FHIR APIs and US Core; FHIR gateways |
| Privacy and security | On-chain/off-chain tables; failure mode 1 |
| Regulation | Regulatory H2 (law vs recommendation) |
| Existing system integration | FHIR gateways; "Exchange over FHIR" step |
| Cost and operational complexity | Failure mode 2; cost FAQ; "Nobody will fund the network" |

## Intent

Commercial with a strong informational need. The SERP is academic, so the buyer arrives unsure whether blockchain belongs in health data exchange at all. The page therefore states what we build and for whom in the first screen, then proves it understands the existing infrastructure (FHIR, HIEs, TEFCA, CMS APIs) before describing components, the request flow, the data boundary, platforms, rules, deployments, when not to build, the process and the comparison. People looking for a patient-held record app, a health data marketplace or a "HIPAA-compliant blockchain" product are told plainly what the page will not build or claim.
