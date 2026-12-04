# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| Mid-Atlantic US CRO; FDA inspection found audit log alterable by DB administrator | From the study |
| "Critical finding" → "Resolved" | From the table. FDA Form 483 observations are not formally graded "critical"; page says the CRO "treated the finding as critical" and keeps "Critical finding" in the table as the CRO's label. Company to confirm the form of the finding (483 observation?) and how it was closed |
| FDA data request 2–5 days → 15 minutes | From the table |
| Sponsor disputes 8–12/yr → 1 in first year | From the table; change computed as −88% to −92% |
| Auditor time 80 → 12 hours; $250/hr × 68 hours = $17,000/yr | Checked. Page adds the derived $20,000 → $3,000 |
| $165,000; 26 weeks | From the study |
| CRO, sponsor, independent auditor nodes; every entry, modification and query recorded | From the study |

## 2. Process detail added (company to confirm)

1. Clinical data and patient information stay off-chain; ledger holds audit events with SHA-256 hashes of record versions.
2. New entries endorsed by all three organizations (source says changes need "consensus from all three nodes"; reworded so history is never altered and corrections are new entries).
3. E-signatures performed in the CRO application with two identification components (§ 11.200); signature events recorded on the ledger with name, time, meaning and record hash.
4. Validation package (requirements, risk assessment, test scripts, summary report reviewed by the quality unit).
5. Sponsor reconciled its own data copies; disputes took weeks.
6. Cost covers design, build, validation and deployment across three organizations.

## 3. Public facts

| Claim | Status | Source |
|---|---|---|
| § 11.10(e) wording: "secure, computer-generated, time-stamped audit trails…"; "record changes shall not obscure previously recorded information"; retention and agency review | Supported | eCFR § 11.10 (200); Cornell LII (200) |
| § 11.10(a) validation, (d) access, (g) authority checks | Supported | eCFR § 11.10 |
| § 11.50 signature manifestations (name, date/time, meaning) | Supported | Cornell LII § 11.50 (200) |
| § 11.70 signature/record linking | Supported | Cornell LII § 11.70 (200) |
| § 11.200(a)(1) two distinct identification components for non-biometric signatures | Supported | Cornell LII § 11.200 (200) |
| FDA final guidance "Electronic Systems, Electronic Records, and Electronic Signatures in Clinical Investigations: Q&A", October 2024 (FR notice 2 Oct 2024) | Supported | fda.gov guidance page (200) |
| Part 11 does not require hash-chained audit trails or any technology | Supported (ISPE commentary; regulation text is technology-neutral) | eCFR |
| FDA does not approve or certify software; firms validate and show compliance at inspection | Consistent with Part 11 structure (§ 11.10(a) places validation on the firm). Stated without a specific citation | — |

No claim that FDA approved, endorsed or certified the system.
