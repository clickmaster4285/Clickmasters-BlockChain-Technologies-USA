# 04 — Audience and Search Intent

| Segment | Situation | Question | Answered in |
|---|---|---|---|
| HIE or regional network operator | Members want shared consent and access history; TEFCA participation via a QHIN | Does a ledger add anything to what we and our QHIN already do? Are we an information blocking actor? | "What a Ledger Adds", TEFCA H3, information blocking H3, "When a Ledger Is the Wrong Tool", FAQ 2 and 7 |
| Health system network / ACO | Several unaffiliated organizations exchange records; consent for sensitive data (Part 2, state law) varies | How do we share one current consent state without one member owning it? | Consent registry H3, code sketch, Part 2 and state laws H3, FAQ 6 |
| Payer (MA, Medicaid, exchange plans) | CMS-0057-F APIs due 1 Jan 2027; opt-in/opt-out records; CMS Aligned Network criteria | Where do we keep auditable opt-in and opt-out choices shared with other payers and providers? | CMS H3, 2025–2026 table, design decisions |
| Digital health company outside HIPAA | Shares consumer health data with partners; Washington MHMDA, FTC HBNR | Can we use a ledger for consent and audit without breaking deletion rights? | "What Never Goes On-Chain", state laws H3, FAQ 8 |
| Privacy officer / counsel | Reviewing a vendor's blockchain proposal | Will nodes hold PHI? Who needs a BAA? Is the vendor calling it "compliant"? | HIPAA H3, FAQ 3–5, "What we are not" box |
| CTO / architect | Choosing platform and data split | Fabric or EVM? What goes on-chain? How is the pseudonym derived? | Platform decision, never-on-chain table, code sketch, FAQ 9 |
| Sponsor of a stalled pilot | Pilot built on an earlier design (e.g. PHI or Besu privacy groups on-chain) | Can it be rescued or should it stop? | Deployments table, Besu removal note, takeover/rescue option |

**Intent:** mixed. The head term is commercial-informational: searchers want to know whether blockchain belongs in health data exchange and who can build it. Academic results dominate, so the page answers the informational part first with evidence (what a ledger adds and doesn't, rules, deployments), then gives design decisions, code and the build process. People looking for a patient-held record app, a health data marketplace or a "HIPAA-compliant blockchain" product are told plainly what the page will not build or claim.

**Answer first:** the opening paragraph defines the system, says where it sits (beside TEFCA, HIEs and FHIR), lists the three jobs, states that records never go on it, and says we will tell you when existing exchange already does the job.
