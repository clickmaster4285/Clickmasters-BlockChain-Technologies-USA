# 06 — Fact Check and Evidence (12 December 2026)

| Claim | Source | Status |
|---|---|---|
| TPO uses/disclosures permitted without authorization | 45 CFR 164.506 (eCFR) | Verified |
| Authorization needed for uses not otherwise permitted (marketing, sale, psychotherapy notes) | 45 CFR 164.508 | Verified |
| Authorization revocable in writing except where covered entity acted in reliance | 164.508(b)(5), text fetched from eCFR API | Verified verbatim |
| Must agree to restrict disclosure to health plan for payment/operations when patient paid in full | 164.522(a)(1)(vi), text fetched from eCFR API | Verified verbatim |
| Part 2 2024 final rule: single consent for future TPO; compliance date 16 Feb 2026 | HHS fact sheet; HHS Part 2 page; law-firm alerts (Mintz, Sheppard, Snell & Wilmer) | Verified |
| Part 2 medical emergency disclosure to medical personnel when prior written consent cannot be obtained; program must document | 42 CFR 2.51(a)(1), (c), text fetched from eCFR API | Verified verbatim |
| WA My Health My Data Act requires consent for collection and sharing of consumer health data | RCW 19.373 | Verified (known statute; site blocks automated fetch) |
| FHIR R4 Consent: status values, scope, provision type permit/deny, provision.purpose, securityLabel, period | hl7.org/fhir/R4/consent.html | Verified |
| R5 uses Consent.decision | hl7.org/fhir/consent.html (current) | Verified |
| Some IGs restrict purpose-of-use constraints (Da Vinci HRex) | HRex consent profile definitions | Verified; stated generally |
| "inactive" = withdrawn/lapsed not enforced | FHIR chat (community view) | Stated as practice, not normative |
| Fabric 2.5 added purging of private data | Fabric 2.5 private data docs ("Purging private data") | Verified |
| 2026 JMIR systematic review open problems | medinform.jmir.org/2026/1/e88536 (abstract via search) | Verified at abstract level |
| ConsentChain is a proof of concept | PMC8600428 | Verified |

**Code:** `code/decide.ts.txt` type-checked with `tsc --strict` (TypeScript from the site's node_modules) and 14 assertions pass on Node 24.21 (`code/decide.test.ts.txt`).

**Company claims:** "since 2014" only. No clients, deployments, certifications, BAAs or compliance claims. Disclaimer: not legal advice.

**Legal review recommended before publishing:** the consent instruments table (especially the Part 2 and WA MHMDA rows), the revocation paragraph citing 164.508(b)(5), and the emergency access section.
