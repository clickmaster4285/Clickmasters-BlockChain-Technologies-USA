<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: Clinical Trial Blockchain: Illustrative Part 11 Case | ClickMasters
Meta description: Illustrative scenario: a CRO replacing an audit log its admin could edit with a Fabric ledger shared with the trial sponsor and an independent auditor.
URL: /case-studies/case-study-clinical-trial-blockchain
Breadcrumb: Home › Case Studies › Clinical Trial Data Integrity
Primary keyword: clinical trial blockchain case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# Clinical Trial Data on Blockchain: A Part 11 Audit Trail

**This is an illustrative scenario, not a client project. In it, an FDA inspection of a contract research organization finds that its database administrator can edit or delete audit log entries. Under 21 CFR Part 11, an audit trail must be secure and must not let changes obscure what was recorded before, so the CRO treats the finding as critical.** The design moves the audit trail onto a Hyperledger Fabric ledger held jointly by the CRO, the trial sponsor and an independent auditor, so no single party, administrators included, can rewrite history. It is designed to make FDA data requests a ledger query rather than a manual extract, and to let the CRO and sponsor settle data disputes by comparing fingerprints.

**[Book a Free Strategy Call](/contact)** · [See what to measure](#what-to-measure)

- Three-organization ledger: CRO, sponsor and independent auditor each run a node
- Clinical data stays in the CRO's systems; the ledger holds the audit events and record fingerprints
- Build cost and timeline depend on scope, including validation; see [our cost guides](/cost)

> - **What it is:** an illustrative scenario of a tamper-evident audit trail for clinical trial records at a US CRO, following an FDA inspection finding.
> - **Who it is for:** CRO and sponsor quality, data management and IT leads dealing with Part 11 audit-trail and data-integrity expectations.
> - **Key lesson:** an audit log that is "append-only" by policy is not append-only if one account can delete from it. The fix is to make sure no single account can.

---

## The Scenario and the Inspection Finding

In this scenario, a mid-sized US contract research organization runs data management for sponsor-funded trials. Its clinical data lives in a conventional database with an audit log table that records who changed what and when.

During an FDA inspection, the investigator finds that the database administrator account can edit or delete entries in that audit log. The log is append-only by policy, but not in practice. Nothing suggests data has been altered, but the CRO cannot prove it has not been, and it treats the finding as critical.

The finding has a commercial cost too. The sponsor reconciles its own copies of trial data against the CRO's, and discrepancies turn into disputes that take weeks to settle.

## What 21 CFR Part 11 Requires of an Audit Trail

21 CFR Part 11 sets FDA's rules for electronic records and electronic signatures. The audit-trail rule is [§ 11.10(e)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-B/section-11.10): systems must use "secure, computer-generated, time-stamped audit trails" that independently record the date and time of operator entries and actions that create, modify or delete electronic records, and "record changes shall not obscure previously recorded information." Audit trails must be kept as long as the records themselves and be available for FDA review and copying.

| Requirement | Citation | How the design addresses it |
|---|---|---|
| Secure, computer-generated, time-stamped audit trail | § 11.10(e) | Every create, change and delete is written by the system, not by a user, to a ledger no single party controls |
| Changes must not obscure earlier entries | § 11.10(e) | Corrections are new ledger entries that point to the original; the original stays |
| Validated system | § 11.10(a) | Validation package written and executed before go-live |
| Access limited to authorized individuals | § 11.10(d), (g) | Each organization's users hold their own certificates; roles checked on every transaction |
| Signature shows name, date/time and meaning | § 11.50 | Signature events recorded with signer, time and meaning (review, approval) |
| Signatures linked to their records | § 11.70 | Signature entry includes the fingerprint of the exact record version signed |

FDA's October 2024 guidance on [electronic systems, records and signatures in clinical investigations](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electronic-systems-electronic-records-and-electronic-signatures-clinical-investigations-questions) explains how FDA applies these rules to trials. Two points matter for anyone considering blockchain here. First, Part 11 does not require a blockchain, or any specific technology; it requires the controls above. Second, FDA does not approve or certify software. The regulated organization validates its own system and shows compliance at inspection.

## Why the Database Audit Log Failed

A database audit log is only as strong as the most privileged account on the database. Here, the administrator role exists for good reasons (backups, tuning, schema changes) and can also delete rows from the audit table. Policies, logging of the administrator's own actions, and periodic reviews all reduce that risk, but all of them run inside the same system the administrator controls.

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

Because the system creates Part 11 records, it has to be validated like any other GxP system: requirements, risk assessment, test scripts for each control in the table above, and a summary report reviewed by the CRO's quality unit before go-live.

## What to Measure

No results are claimed for this scenario. These are the measures a CRO's quality unit would track to judge whether the ledger fixes the problem.

| Metric | How to measure it | Why it matters |
|---|---|---|
| Audit-trail control status | Whether a privileged account at any one organization can alter or delete an audit entry, tested during validation and periodically after | The finding the design exists to address |
| Time to answer an FDA data request | Hours from request to delivered audit history for the records asked for | Shows whether a ledger query replaces manual extracts |
| Fingerprint mismatches | Count of records whose recomputed hash does not match the ledger | Should be zero; any mismatch is an investigation |
| Sponsor data disputes | Disputes per year and days to settle each | Tests whether shared fingerprints settle disagreements |
| Auditor time for the annual trial audit | Qualified auditor hours spent on audit-trail review | Indicates whether auditors can rely on their own node |
| Endorsement failures | Audit events rejected or delayed because a node did not endorse | Keeps the three-party design from becoming a bottleneck |

Build cost and timeline depend on scope: design, build, validation and deployment across the three organizations. See [our cost guides](/cost) and [example engagements](/example-engagements) for typical ranges.

### Where the value would come from

Auditor time alone is unlikely to justify a system like this. The business case rests on the inspection finding, which puts sponsor contracts at risk, and on the disputes, which take staff weeks to resolve. The aim is that auditors check the ledger instead of sampling database exports, and that sponsor disputes are settled by comparing fingerprints.

## What Other CROs and Sponsors Can Take From This

1. **Test the audit log against your most privileged account.** If it can delete an entry, so can an attacker who gets that account.
2. **Put fingerprints on the ledger, not patient data.** Hashes prove integrity; clinical data stays where your privacy controls already apply.
3. **Give the sponsor and an independent auditor their own copies.** That is what makes the record independent of the CRO.
4. **Validate it like any GxP system.** A blockchain is not a compliance shortcut.
5. **Keep electronic signatures in the application.** The ledger records signatures; it does not replace Part 11's signature controls.

## Related Pages

- [Blockchain development for healthcare](/industries/blockchain-development-healthcare): where ledgers fit in regulated health data.
- [Tracking protocol versions across trial sites](/blogs/blockchain-in-clinical-trials): amendments, consent form versions and data corrections, with tested examples.
- [Healthcare data exchange ledgers](/services/healthcare-data-exchange-blockchain): consent registries, record locators and audit anchoring between organizations that share patient data.
- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): permissioned networks for multi-party records.
- [Enterprise blockchain governance](/process/enterprise-blockchain-governance): who runs nodes and approves changes.
- [Government procurement case study](/case-studies/case-study-blockchain-government-procurement): a tamper-evident record shared with auditors.
- [Example engagements](/example-engagements): typical scope and budget for a permissioned network.
- [All case studies](/case-studies)

## Frequently Asked Questions

### Is blockchain required for 21 CFR Part 11 compliance?

No. Part 11 requires controls, such as secure, computer-generated, time-stamped audit trails that do not obscure earlier entries, not a technology. In this scenario the CRO chooses a shared ledger because its database audit log can be altered by an administrator, and a ledger held by three organizations removes that single point of control.

### Would FDA approve a system like this?

No. FDA does not approve or certify software. The CRO validates the system and addresses the finding through its own follow-up with FDA. Compliance is shown at inspection.

### Is patient data stored on the blockchain?

No. Clinical data and patient information stay in the CRO's clinical database. The ledger holds audit events and SHA-256 fingerprints of record versions, which prove a record has not changed without exposing its contents.

### How does the system handle electronic signatures?

Users sign in the CRO's application with two identification components, as § 11.200 requires. The ledger then records each signature with the signer, time and meaning, linked to the fingerprint of the record version signed.

### How does the ledger speed up FDA data requests?

With a database log, staff extract records and audit logs and check them by hand. With the ledger, the audit history for any record is a single query, and its integrity can be shown by recomputing the fingerprint.

### What does a system like this cost and how long does it take?

It depends on scope, including validation and deployment at the CRO, the sponsor and the independent auditor. See [our cost guides](/cost) and [example engagements](/example-engagements) for typical budgets.

## Discuss Your Project

Facing a Part 11 audit-trail finding, or sponsor disputes over whose data is right? Tell us how your audit trail works today and we will tell you where it can be altered and what we would change.

**[Book a Free Strategy Call](/contact)** · [Explore blockchain for healthcare](/industries/blockchain-development-healthcare)
