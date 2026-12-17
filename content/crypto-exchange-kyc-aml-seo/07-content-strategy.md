# 07 — Content Strategy

**Positioning:** the engineering of exchange onboarding (identity verification, KYB, tiers, fraud controls and evidence), with every rule linked to its primary source, the limits of each rule stated (no stand-alone MSB CIP rule; CDD rule scope), and the operator's responsibility stated plainly. The page is the onboarding half of a two-page split; the AML page is the post-onboarding half.

**Split with the AML page (kept clean):**

| Topic | This page | AML page |
|---|---|---|
| Identity verification, documents, selfie, liveness | Owns | — |
| Onboarding name screening (sanctions, PEP) | One step in the flow; analyst review; officer decides | Owns screening detail, address and counterparty screening, list updates, rescreening (linked by anchor) |
| Tiers, step-up, re-verification | Owns | Uses the risk rating |
| KYB, beneficial owners | Owns | — |
| Deepfake / synthetic identity | Owns (onboarding controls) | Post-onboarding patterns via monitoring (linked) |
| Biometric data law | Owns | — |
| Transaction monitoring, KYT, Travel Rule, SAR | Links only; corrects legacy errors in one list | Owns |

**Structure (15 sections, 10 FAQs):**
1. Answer first (definition, five components, role, not legal advice), trust bullets, key-points box handing off to the AML page.
2. What US rules require at onboarding: rule → system table (MSB program, automated systems, retention, CDD scope, NYDFS, FATF context).
3. Onboarding rule changes in 2025 and 2026 (BOI IFR and final rule, NIST 800-63-4, FIN-2026-R001, CDD NPRM).
4. Onboarding flow in eight stages (diagram).
5. Verification tiers (diagram): pattern, no default limits, two design rules, NY $3,000.
6. KYB and beneficial owners.
7. Deepfakes: FinCEN red flags → controls table.
8. Selfies, face data and state biometric laws: BIPA, Texas, Washington; retention per data class.
9. How the KYC integration is built (diagram): seven components; outage and provider-switch cases.
10. Who does what.
11. Onboarding mistakes we correct (legacy errors fixed in public).
12. How we build it (four ways, six steps, ownership).
13. Cost (one labelled starting point).
14. Related, FAQ (10), CTA.

**Linking:** up to `/services/crypto-exchange-development`; across to the AML page (×6 incl. three anchors), regulatory strategy, cost, biometric wallet authentication (×3), identity management comparison, how-to, glossary; down to audit process, post-launch support and technical due diligence; out to regulators and statutes only (plus one law-firm article in file 06, not on the page).

**Tone:** plain English, US terms, no hype. Legal statements are attributed, phrased "generally", or end with "ask counsel" where they touch the reader's own position. The legacy errors are corrected openly in "Onboarding Mistakes We Correct".
