# 08 — Recommended Page Draft

## Metadata

- **Title:** Clinical Trial Blockchain: Part 11 Audit Trail Fix | Clickmasters (65 chars)
- **Meta description:** How a CRO replaced an audit log its admin could edit with a Fabric ledger shared with the sponsor and an auditor. FDA data requests now take 15 minutes. (152 chars)
- **URL:** /case-studies/case-study-clinical-trial-blockchain (unchanged)
- **H1:** Clinical Trial Data on Blockchain: A Part 11 Audit Trail Finding Resolved, FDA Data Requests in 15 Minutes

## Items for the company to confirm

1. Form of the FDA finding (Form 483 observation?) and how it was closed; "critical" is the CRO's label.
2. Patient data off-chain; ledger stores audit events and SHA-256 record hashes.
3. Endorsement by all three organizations for each entry; corrections as new entries.
4. E-signatures in the CRO application (two components, § 11.200) and signature events on the ledger.
5. Validation package contents and quality-unit review.
6. Sponsor reconciliation and dispute duration before the project.
7. Scope covered by the $165,000 (design, build, validation, deployment at three organizations).

## Page body

# Clinical Trial Data on Blockchain: A Part 11 Audit Trail Finding Resolved, FDA Data Requests in 15 Minutes

**An FDA inspection of a contract research organization found that its database administrator could edit or delete audit log entries. Under 21 CFR Part 11, an audit trail must be secure and must not let changes obscure what was recorded before, so the CRO treated the finding as critical.** We moved the audit trail onto a Hyperledger Fabric ledger held jointly by the CRO, the trial sponsor and an independent auditor, so no single party, administrators included, can rewrite history. In the first year the finding was resolved, FDA data requests took 15 minutes instead of 2–5 days, and data disputes with the sponsor fell from 8–12 a year to one.

**[Book a Free Strategy Call](/contact)** · [See the results](#first-year-results)

- Three-organization ledger: CRO, sponsor and independent auditor each run a node
- Clinical data stays in the CRO's systems; the ledger holds the audit events and record fingerprints
- 26 weeks and $165,000 from design to validated production

> - **What it is:** a case study of a tamper-evident audit trail for clinical trial records at a US CRO, built after an FDA inspection finding.
> - **Who it is for:** CRO and sponsor quality, data management and IT leads dealing with Part 11 audit-trail and data-integrity expectations.
> - **Key lesson:** an audit log that is "append-only" by policy is not append-only if one account can delete from it. The fix is to make sure no single account can.

---

## The Client and the Inspection Finding

The client is a mid-sized contract research organization in the Mid-Atlantic US that runs data management for sponsor-funded trials. Its clinical data lived in a conventional database with an audit log table that recorded who changed what and when.

During an FDA inspection, the investigator found that the database administrator account could edit or delete entries in that audit log. The log was append-only by policy, but not in practice. Nothing suggested data had been altered, but the CRO could not prove it had not been, and it treated the finding as critical.

The finding had a commercial cost too. The sponsor reconciled its own copies of trial data against the CRO's, and 8–12 discrepancies a year turned into disputes that took weeks to settle.

## What 21 CFR Part 11 Requires of an Audit Trail

21 CFR Part 11 sets FDA's rules for electronic records and electronic signatures. The audit-trail rule is [§ 11.10(e)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-B/section-11.10): systems must use "secure, computer-generated, time-stamped audit trails" that independently record the date and time of operator entries and actions that create, modify or delete electronic records, and "record changes shall not obscure previously recorded information." Audit trails must be kept as long as the records themselves and be available for FDA review and copying.

| Requirement | Citation | How the new system meets it |
|---|---|---|
| Secure, computer-generated, time-stamped audit trail | § 11.10(e) | Every create, change and delete is written by the system, not by a user, to a ledger no single party controls |
| Changes must not obscure earlier entries | § 11.10(e) | Corrections are new ledger entries that point to the original; the original stays |
| Validated system | § 11.10(a) | Validation package written and executed before go-live |
| Access limited to authorized individuals | § 11.10(d), (g) | Each organization's users hold their own certificates; roles checked on every transaction |
| Signature shows name, date/time and meaning | § 11.50 | Signature events recorded with signer, time and meaning (review, approval) |
| Signatures linked to their records | § 11.70 | Signature entry includes the fingerprint of the exact record version signed |

FDA's October 2024 guidance on [electronic systems, records and signatures in clinical investigations](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electronic-systems-electronic-records-and-electronic-signatures-clinical-investigations-questions) explains how FDA applies these rules to trials. Two points matter for anyone considering blockchain here. First, Part 11 does not require a blockchain, or any specific technology; it requires the controls above. Second, FDA does not approve or certify software. The regulated organization validates its own system and shows compliance at inspection.

## Why the Database Audit Log Failed

A database audit log is only as strong as the most privileged account on the database. Here, the administrator role existed for good reasons (backups, tuning, schema changes) and could also delete rows from the audit table. Policies, logging of the administrator's own actions, and periodic reviews all reduce that risk, but all of them run inside the same system the administrator controls.

A shared ledger changes who has to agree. Each organization keeps its own copy of the audit history, and each block is chained to the one before by a hash. An administrator at the CRO can still manage the CRO's database, but cannot change an audit entry already held by the sponsor and the independent auditor without the copies disagreeing.

## The Solution: A Three-Party Audit Ledger

| Component | Choice |
|---|---|
| Platform | Hyperledger Fabric (permissioned) |
| Nodes | CRO, trial sponsor, independent auditor: one peer each |
| What goes on the ledger | Audit events: record ID, user, action, timestamp, reason for change, hash of the record version |
| What stays off the ledger | Clinical data and patient information, in the CRO's clinical database |
| New entries | Must be endorsed by all three organizations |
| Corrections | New entry referencing the original; nothing is overwritten |

### What is recorded

Every data entry, modification and data query raised or closed in the clinical database produces an audit event. The event goes to the ledger with a SHA-256 fingerprint of the affected record version. Anyone with access can recompute the fingerprint from the database and compare it with the ledger to show the record has not changed since that event.

### Electronic signatures

The ledger does not replace Part 11's signature rules. Investigators and data managers still sign in the CRO's application with two distinct identification components, as [§ 11.200](https://www.law.cornell.edu/cfr/text/21/11.200) requires for non-biometric signatures. The ledger records each signature event with the signer's name, time and meaning, as [§ 11.50](https://www.law.cornell.edu/cfr/text/21/11.50) requires, plus the fingerprint of the exact record version signed.

### Validation

Because the system creates Part 11 records, it was validated like any other GxP system: requirements, risk assessment, test scripts for each control in the table above, and a summary report reviewed by the CRO's quality unit before go-live.

## First-Year Results

| Metric | Before | After | Change |
|---|---|---|---|
| FDA audit-trail finding (log alterable) | Critical finding | Resolved | Closed |
| Time to answer an FDA data request | 2–5 days | 15 minutes | Same day |
| Data discrepancy disputes with the sponsor | 8–12 per year | 1 in the first year | −88% to −92% |
| Qualified auditor time for the annual trial audit | 80 hours | 12 hours | −85% |
| Auditor cost at $250 per hour | $20,000 | $3,000 | −$17,000 a year |

Figures as reported by the CRO for the first year of operation.

**Development cost:** $165,000 for design, build, validation and deployment across the three organizations. **Timeline:** 26 weeks.

### Where the value really came from

The $17,000 a year in auditor time does not pay for a $165,000 system on its own. The CRO's business case was the inspection finding, which put sponsor contracts at risk, and the disputes, which took staff weeks to resolve. Auditors now check the ledger instead of sampling database exports, and sponsor disputes are settled by comparing fingerprints.

## What Other CROs and Sponsors Can Take From This

1. **Test the audit log against your most privileged account.** If it can delete an entry, so can an attacker who gets that account.
2. **Put fingerprints on the ledger, not patient data.** Hashes prove integrity; clinical data stays where your privacy controls already apply.
3. **Give the sponsor and an independent auditor their own copies.** That is what makes the record independent of the CRO.
4. **Validate it like any GxP system.** A blockchain is not a compliance shortcut.
5. **Keep electronic signatures in the application.** The ledger records signatures; it does not replace Part 11's signature controls.

## Related Pages

- [Blockchain development for healthcare](/industries/blockchain-development-healthcare): where ledgers fit in regulated health data.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks for multi-party records.
- [Enterprise blockchain governance](/process/enterprise-blockchain-governance): who runs nodes and approves changes.
- [Government procurement case study](/case-studies/case-study-blockchain-government-procurement): a tamper-evident record shared with auditors.
- [Example engagements](/example-engagements): typical scope and budget for a permissioned network.
- [All case studies](/case-studies)

## Frequently Asked Questions

### Is blockchain required for 21 CFR Part 11 compliance?

No. Part 11 requires controls, such as secure, computer-generated, time-stamped audit trails that do not obscure earlier entries, not a technology. This CRO chose a shared ledger because its database audit log could be altered by an administrator, and a ledger held by three organizations removed that single point of control.

### Did FDA approve this system?

No. FDA does not approve or certify software. The CRO validated the system and the audit-trail finding was resolved through its follow-up with FDA. Compliance is shown at inspection.

### Is patient data stored on the blockchain?

No. Clinical data and patient information stay in the CRO's clinical database. The ledger holds audit events and SHA-256 fingerprints of record versions, which prove a record has not changed without exposing its contents.

### How does the system handle electronic signatures?

Users sign in the CRO's application with two identification components, as § 11.200 requires. The ledger then records each signature with the signer, time and meaning, linked to the fingerprint of the record version signed.

### How did FDA data requests drop from days to 15 minutes?

Before, staff had to extract records and audit logs and check them by hand. Now the audit history for any record is a single ledger query, and its integrity can be shown by recomputing the fingerprint.

### What did it cost and how long did it take?

$165,000 over 26 weeks, including validation and deployment at the CRO, the sponsor and the independent auditor. See [example engagements](/example-engagements) for typical budgets.

## Discuss Your Project

Facing a Part 11 audit-trail finding, or sponsor disputes over whose data is right? Tell us how your audit trail works today and we will tell you where it can be altered and what we would change.

**[Book a Free Strategy Call](/contact)** · [Explore blockchain for healthcare](/industries/blockchain-development-healthcare)
