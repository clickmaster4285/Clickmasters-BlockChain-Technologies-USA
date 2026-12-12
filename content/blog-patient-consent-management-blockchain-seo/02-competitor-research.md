# 02 — Competitor Research (SERP review, 12 December 2026)

Queries run: "patient consent management blockchain"; "blockchain consent management healthcare how it works revocation FHIR Consent"; "dynamic consent blockchain health data sharing guide"; "blockchain consent management healthcare benefits blog"; plus FHIR R4 Consent and 42 CFR Part 2 2024 rule checks.

## What ranks

| Result | Type | What it covers | What it lacks |
|---|---|---|---|
| arXiv 2412.09820 (smart-contract informed consent framework) | Preprint | Consent steps enforced by contract; immutable audit trail; emergencies mentioned | US law, FHIR mapping, deployment guidance |
| arXiv 2407.02766, 2504.20700 (NewbornTime on Ethereum + cloud) | Preprints | Consent on Ethereum, dashboards | Public-chain privacy risks unaddressed |
| PMC7674812, TU Delft repository (Hyperledger Fabric dynamic consent) | Paper | Fine-grained, hierarchical consent; GDPR framing | US instruments, revocation timing |
| PMC7912759 (Systematic review of blockchain for consent management, Healthcare 2021) | Review | Consent lifecycle across domains | Practitioner design |
| JMIR Med Inform 2026 e88536 (dynamic and revocable consent systematic review) | Review | Open problems: usability, real-time revocation propagation, interoperability gaps, GDPR tension | Solutions to those problems |
| PMC8600428 ConsentChain (JMIR 2021) | Proof of concept | Grant/withdraw for genomic data | Production concerns |
| TCD dissertation 2021; USPTO patents 12235984, 12130939 | Thesis / patents | Clinical trial consent BaaS; revocation as contract state change | Not guides |

No agency or vendor guide appeared in the top results for any query. Every ranking page is academic, a patent or a thesis.

## Gaps (what this post adds, verified)

1. US consent instruments table (HIPAA 164.506 / 164.508 / 164.522, Part 2, HIE opt-in/out, research, WA MHMDA): absent from every competitor, which mostly cite GDPR.
2. Revocation limits: cannot recall released data (164.508(b)(5) reliance exception), cache age, bypass paths. The 2026 review names revocation propagation as an open problem; no competitor gives design rules.
3. Emergency access tied to 42 CFR 2.51 with documentation: competitors mention emergencies only in passing.
4. Conflict precedence between members: not covered anywhere.
5. Field-by-field FHIR R4 Consent mapping: competitors name FHIR as a needed standard but do not map.
6. Privacy traps (plain hashes, cross-network pseudonyms, wallets as identities, public chains): competitors often recommend patient wallets or Ethereum.
7. When a central consent service is better, and a design checklist.
8. Tested code for the gateway decision.

## Phrases taken from ranking pages into headings/FAQs

"dynamic consent" (FAQ), "revocable consent" / "withdraw consent" (Revocation H2, FAQ), "immutable audit trail" (body), "consent lifecycle" (body via review), "smart contract" (code section).
