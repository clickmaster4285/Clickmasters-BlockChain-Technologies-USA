# Fact check and evidence: Break-Glass Access in Healthcare Data Exchange

Checked 21 December 2026. Primary sources were read directly (HL7 pages and terminology JSON; CFR text from the govinfo 1 October 2025 editions).

## Claims and sources

| Claim in the article | Source | Status |
|---|---|---|
| BTG definition: "...by end users who are not provisioned for this purpose of use. Includes override of organizational provisioning policies and may include override of subject of care consent directive..." | HL7 Terminology v3-ActReason (v4.0.0), code BTG | Verified (JSON downloaded) |
| BTG is subsumed by ETREAT, which is subsumed by TREAT | v3-ActReason hierarchy | Verified |
| HL7 note: 42 CFR Part 2 and 38 U.S.C. 7332 "permit emergency access without the need to override a patient's consent directive" | v3-ActReason BTG definition | Verified |
| 42 CFR 2.51: disclosure to medical personnel "to the extent necessary" for a "bona fide medical emergency"; the disclosure must be documented | 42 CFR 2.51(a), (c), 2025 edition | Verified |
| FHIR "is not a security protocol, nor does it define any security related functionality"; assumes an "Access Control decision engine" | FHIR R4 security.html | Verified |
| Break-the-glass label is carried on the request (HTTP Category header example); FHIR "does not define any policy or protocol around such requests" | FHIR R4 security-labels.html | Verified |
| The break-glass section was removed from the security labels page in the R6 ballot | FHIR R6 ballot security-labels page / change notes | Verified during research; the article tells R5/R6 implementers to define signalling in their IG |
| Consent resource elements (status, scope, category, patient, policy, provision type deny/permit, actor, action, securityLabel, purpose, class, dataPeriod) | FHIR R4 consent.html | Verified |
| Consent enforcement "is not included" in FHIR; expected via OAuth/UMA/XACML | FHIR R4 consent.html | Verified |
| AuditEvent elements and cardinalities used in the sample | FHIR R4 auditevent.html | Verified; sample decoded by io-ts R4 type with no unknown elements |
| Codes in the AuditEvent sample: audit-event-type `rest`; audit-entity-type 1 Person, 2 System Object; object-role 1 Patient, 24 Query; security-source-type 4 Application Server; extra-security-role-type `humanuser` | terminology.hl7.org code system JSON | Verified (JSON downloaded) |
| Provenance tracks the activity that created, revised, deleted or signed a resource (so it does not record reads) | FHIR R4 provenance.html | Verified |
| 45 CFR 164.312(a)(2)(ii): "Establish (and implement as needed) procedures for obtaining necessary electronic protected health information during an emergency." | CFR 2025 edition | Verified (quoted exactly) |
| 45 CFR 164.308(a)(1)(ii)(D): regularly review records of information system activity such as audit logs | CFR 2025 edition | Verified |
| 45 CFR 170.315(d)(6): "Permit an identified set of users to access electronic health information during an emergency." | CFR 2025 edition | Verified |
| HHS proposed Security Rule amendments in January 2025; no final rule reported as of December 2026 | HHS NPRM page blocked (403); secondary sources | Qualified in the article ("When we checked... confirm the current rule") |
| Yale procedure: pre-staged emergency accounts under sign-out control | hipaa.yale.edu break-glass procedure | Verified; cited inline in the policy-engine-outage row |

## Code and data validation

- `decideBreakGlass` (TypeScript) was extracted from the published markdown and compiled with `tsc --strict` (NodeNext); 12/12 node:test cases pass.
- The published policy JSON keys match those used by the tests.
- The AuditEvent JSON decodes as FHIR R4 (io-ts `R4.RTTI_AuditEvent`) with no unknown elements. Its `entity.query` base64 decodes to `MedicationStatement?patient=ca-55120&status=active`.

## Deliberately not claimed

- That FHIR enforces emergency authorization: it does not, and the article says so in the FHIR section and the FAQ.
- That a blockchain proves a clinician had a genuine emergency: the article states that tamper evidence proves records were not changed, not that the access was justified.
- No invented FHIR elements, extensions or profiles. FHIR R4 security.html notes a break-glass AuditEvent profile as "todo"; the article uses only base R4 AuditEvent elements and codes.
- No clinical outcomes, real deployments, regulatory approvals, statistics or patient cases. The worked example is labelled fictional.
- No specific review deadlines or durations presented as legal requirements: the 4-hour grant and next-morning review are labelled as example policy values.

## Consistency with other pages

- Matches /blogs/patient-consent-management-blockchain: emergency access never waits on the ledger (events queue and anchor later), a policy-engine outage uses a documented downtime procedure, and the system never fails open.
- Matches the healthcare service page: no PHI on the ledger; the ledger holds pseudonymous identifiers, codes and fingerprints.
