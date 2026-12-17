# How Nonprofits Allocate Shared Costs Across Multiple Grants: Expense Reconciliation and Audit Trails

A program coordinator spends part of every week on a federally funded workforce program and the rest on a youth program paid for by a private foundation. The organization rents one office, pays for one case management subscription and hires one evaluator who reports on both programs. At month end, the finance team has to decide how much of each cost each grant should bear, show why, and make sure no dollar is charged twice. That is grant cost allocation, and it is an area auditors and funders look at closely.

This guide explains how to allocate shared costs across multiple grants and reconcile the results. It covers the difference between direct, shared and indirect costs, a grant and cost mapping structure, how to choose and document allocation bases, worked calculations, how to find duplicate charges, budget-to-actual reconciliation, an approval workflow with separated duties, and where a shared blockchain audit trail can help preserve the evidence afterwards.

It is written for nonprofit finance directors, controllers, grant managers, program managers, foundation grants administrators and the people who design grant finance systems. Federal rules are quoted from the 2026 edition of 2 CFR Part 200 (dated 1 January 2026), checked on 16 December 2026. Private foundation grants follow their own agreements, not automatically the federal rules. Nothing here is legal, tax or accounting advice; your auditors and advisers decide how the rules apply to your awards.

## Why Shared Costs Are the Hard Part of Multi-Grant Accounting

Costs that belong entirely to one grant are easy: a contractor hired only for one project, travel for one funded event. The difficulty is everything in between. Most nonprofits run several grants at once with the same people, space, software and suppliers, and each grant has its own budget, period and conditions.

Four things go wrong repeatedly:

- **No documented basis.** Shared costs are split by a percentage someone chose once and nobody can now explain.
- **Budget-driven charging.** A cost lands on whichever grant still has money, not on the grants that benefited.
- **Double charging.** The same invoice, payroll cost or overhead item is claimed by two grants, or charged directly and also recovered through an indirect rate.
- **Silent corrections.** Allocations are changed after the fact in a spreadsheet, so the books, the funder reports and the evidence no longer agree.

A good allocation process solves all four with the same tools: a mapping of grants to cost centers, written allocation methods, checks that run before anything is posted, separate preparation and approval, and a record of every correction.

## What Governs Allocation: Federal Rules, Grant Terms and Accounting Standards

Different rules apply to different money. Keep them apart when you design policies and systems.

| Source | Applies to | What it means for shared costs |
|---|---|---|
| 2 CFR Part 200, subpart E (cost principles) | Federal awards and subawards, as the award terms apply them | Costs must be allowable, allocable and adequately documented. Shared costs are allocated by relative benefit |
| 2 CFR 200.302 and 200.303 | Recipients and subrecipients of federal awards | Financial management that identifies each award's spending with source documentation, compares spending with budget, and keeps written allowability procedures; effective internal control |
| Private foundation or corporate grant agreements | That grant only | The agreement's budget, allowable uses, reporting and indirect cost terms. Some funders adopt parts of 2 CFR 200 by reference; many do not |
| Donor restrictions (FASB ASU 2016-14) | Contributions with donor-imposed purpose or time limits | Restricted amounts tracked until released. Not-for-profits also present expenses by function and nature and disclose how costs are allocated among functions |
| Your own policies | Everything you do | Written cost allocation, timekeeping and approval procedures, applied consistently to all funding sources |

A cost being recorded in your accounting system does not make it allowable for a given award. Under [2 CFR 200.403](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-403.html), a cost charged to a federal award must, among other things, be necessary, reasonable and allocable to the award; conform to limits in the cost principles or the award; be consistent with policies that apply equally to federal and other activities; be treated consistently as direct or indirect; not be counted as cost sharing for another federal program; be adequately documented; and, apart from closeout costs, be incurred during the approved budget period.

## Direct, Shared Direct and Indirect Costs

The federal rules give working definitions that most nonprofit finance teams use, whatever the funding source:

- **Direct costs** can be identified specifically with a particular final cost objective, such as one award or one program ([2 CFR 200.413](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-413.html)).
- **Shared direct costs** benefit two or more projects. Under [2 CFR 200.405(d)](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-405.html), if the proportions can be determined without undue effort or cost, the cost must be allocated based on proportional benefit; if the work is so interrelated that proportions cannot be determined, it may be allocated on any reasonable documented basis.
- **Indirect costs** support the organization as a whole, such as finance, HR and the executive office, and are recovered through an indirect cost rate or allocation rather than charged line by line ([2 CFR 200.414](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-414.html)).

[2 CFR 200.412](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-412.html) says there is no universal rule for classifying costs as direct or indirect. What matters is consistency: each cost incurred for the same purpose in like circumstances must be treated the same way, to avoid double-charging federal awards. Administrative and clerical salaries are normally indirect and may be charged directly only when the services are integral to the award, the individuals can be specifically identified with it, and the costs are not also recovered as indirect costs (200.413(c)).

Classification and allowability are separate questions. A cost correctly classified as a direct cost of Grant A can still be unallowable under Grant A's terms.

| Example | Usual classification | Why |
|---|---|---|
| Contractor working only on one funded project | Direct cost of that grant | Specifically identifiable with one cost objective |
| Employee dividing time between two grant-funded programs | Shared direct cost | Benefits two cost objectives in proportions that work records can measure |
| Office rent for space used by several programs and the finance team | Shared; part allocated to programs, part to indirect | Benefits several programs and general operations |
| Software subscription used by several departments | Shared direct or indirect, depending on who uses it | Program-specific use can be measured; organization-wide use usually cannot |
| Equipment supporting more than one funded activity | Shared direct cost | Usage can usually be logged by activity |

## Build a Grant and Cost Mapping Structure

Allocation only works if every grant and every cost can be linked through stable identifiers. Most organizations already have the parts in their accounting and grant management systems; the work is to make them consistent. For each active award, record:

| Field | Purpose |
|---|---|
| Grant ID | Your internal identifier, used everywhere else |
| Awarding organization and award number | The funder and its reference, including the federal award identification where applicable |
| Recipient and subrecipient | Who holds the award and who receives subawards |
| Project or program | The activity the grant funds |
| Budget period and period of performance | Dates outside which costs cannot normally be charged |
| Award amount and approved budget categories | The amounts each category may bear |
| Restrictions and conditions | Purpose limits, unallowable items, prior-approval requirements |
| Indirect cost terms | Negotiated rate, de minimis rate or funder cap, and its base |
| Cost-sharing commitments | Amounts and sources pledged as match |
| Applicable allocation methods | Which documented bases apply to which shared costs |
| Funding source type | Federal, pass-through federal, state, private foundation, corporate |
| Accounting cost center or fund code | Where the grant's costs post in the general ledger |
| Documentation requirements | What the funder expects to see for each cost type |

The general ledger stays the book of record. The grant map tells the allocation process where each share should post and which rules to check. A blockchain or any other audit-trail layer, if you add one, sits beside these systems and records evidence of approved allocations. It does not replace the ledger.

## Identify Which Costs Are Shared and Who Benefits

List the costs that more than one program or award uses. Typical candidates:

- salaries, wages and fringe benefits of staff who work on several programs;
- contractor and consultant invoices that cover several projects;
- office rent, utilities, internet and phones;
- software subscriptions and IT services;
- shared equipment and vehicles;
- administrative support;
- transportation and fleet costs;
- common program supplies.

For each one, answer a single question: which programs or awards actually benefit, and in what proportion? The answer comes from what happened, such as who did the work, who occupied the space or who used the system. It does not come from which grant has budget left. [2 CFR 200.405(c)](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-405.html) says a cost allocable to one federal award may not be charged to other federal awards to overcome fund deficiencies or to avoid restrictions imposed by statute, regulation or the award terms. Fairly dividing a shared cost by benefit is allocation; moving a cost to another grant because the first one ran out of money is cost shifting.

## Choose and Document Allocation Methods

The allocation basis should reflect the benefit each program receives, be reasonable and supportable, and be applied consistently. The bases below are common illustrations, not regulatory formulas. Your organization must choose methods that fit its actual operations, award terms and the rules that apply, write them down, and apply them the same way to federal and non-federal funding.

### Personnel

Salaries are usually the largest shared cost. For federal awards, [2 CFR 200.430(g)](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-430.html) sets the documentation standards. Charges must be based on records that accurately reflect the work performed. Those records must be supported by internal controls, be part of the official records, reasonably reflect the employee's total compensated activity (not exceeding 100 percent), cover federal and all other activities, comply with your accounting policies, and support the distribution when an employee works on several awards or on direct and indirect activities. Records may show percentages.

Budget estimates alone do not support charges to federal awards. They may be used for interim accounting only if the estimates are reasonable, significant changes in work are recorded promptly, and periodic after-the-fact reviews adjust charges to actual activity. For nonexempt employees, charges must also be supported by records of total hours worked each day under the Fair Labor Standards Act rules.

The regulation does not prescribe one form, so "everyone fills in a weekly timesheet by grant" is a common internal control, not a universal requirement. Whatever the method, reconcile payroll to project charges each period: total salary charged across all awards and other activities should equal what was paid.

### Office space

Common bases are usable square footage occupied by each program, with shared areas such as meeting rooms and reception split by a secondary basis such as headcount. Record occupancy periods when programs move, and separate dedicated space from shared space.

### Software

Use licensed users by program, measured usage, or the departments that actually rely on the subscription. An organization-wide system used by finance and HR as much as by programs may belong in the indirect pool rather than in direct allocations.

### Equipment

Usage logs by activity, hours of use per project, or documented periods when the equipment served each program.

### Shared contractors

Ask contractors to invoice by project or to report hours or deliverables for each funded project. Allocating a lump-sum invoice afterwards by guesswork is hard to support.

### Common supplies

Quantities issued to each program, or documented distribution records. Where tracking each item costs more than it is worth, a reasonable documented proxy such as program staff counts may be acceptable under your policy.

## Worked Examples: Shared-Cost Calculations

The following examples are hypothetical. The organization, programs and amounts are invented to show the method.

### A shared software subscription

A nonprofit pays $1,200 per month for a case management platform used by three funded programs. Its documented method allocates the subscription by active user accounts at month end. In the month shown, Program A had 10 users, Program B 6 and Program C 4.

| Program | Allocation percentage | Allocated expense |
|---|---:|---:|
| Program A | 50% | $600 |
| Program B | 30% | $360 |
| Program C | 20% | $240 |
| Total | 100% | $1,200 |

The percentages come from the user counts, which are kept as evidence with the allocation. If next month's counts change, the percentages change too.

### When percentages do not total 100%

Suppose the user report for the next month gives Program A 50%, Program B 30% and Program C 15%, because five accounts belonged to staff who had moved to an unfunded program and were dropped from the export.

| Program | Allocation percentage | Allocated expense |
|---|---:|---:|
| Program A | 50% | $600 |
| Program B | 30% | $360 |
| Program C | 15% | $180 |
| Total allocated | 95% | $1,140 |
| Unallocated | 5% | $60 |

The reconciliation should stop and flag the $60, not spread it across the three programs automatically. The missing 5% probably belongs to the unfunded program and should be borne by unrestricted funds. Spreading it across the grants would charge them for a benefit they did not receive. A rule that "the remainder goes to the largest grant" is exactly the kind of convenience that turns into an audit finding.

### Personnel split across a federal and a private grant

A program coordinator earns $5,000 for the month. The coordinator's work records, reviewed and approved by a supervisor, show 60% on a federally funded program and 40% on a foundation-funded program.

| Award | Share of effort | Salary charged |
|---|---:|---:|
| Federal award (Program A) | 60% | $3,000 |
| Foundation grant (Program B) | 40% | $2,000 |
| Total | 100% | $5,000 |

If the coordinator's charges were set at the start of the year from a budget estimate of 70% and 30%, the after-the-fact review moves $500 from the federal award to the foundation grant for this month, with the adjustment recorded and approved. The federal award is charged for the work actually performed on it, and the foundation grant terms must allow the additional cost.

## Prevent Duplicate Charges and Double Counting

Duplicate charges are among the most avoidable errors in multi-grant accounting, and they are often invisible inside one grant's reports. Check for them across all grants at once.

| Pattern | How to detect it |
|---|---|
| One invoice charged in full to two grants | Same vendor, invoice number and amount posted to two grant cost centers. Compare allocated totals per invoice with the invoice amount |
| The same payroll cost allocated twice | Total salary charged to all awards and activities for a person and period exceeds what payroll paid |
| A shared contractor invoice duplicated across project budgets | Contractor invoices entered once per project instead of once with an allocation |
| A cost in the indirect cost pool also charged directly | Cost categories that appear both in the indirect pool and as direct charges to awards. 2 CFR 200.414(f) says costs must be consistently charged as either direct or indirect and may not be double charged or inconsistently charged as both |
| The same expense used for two cost-sharing commitments | Match records referencing the same source transaction. Under 2 CFR 200.306(b), federal cost sharing must not be included as contributions for any other federal award |
| An expense moved to another award without a documented basis | Transfers between grants with no reason, approver or supporting calculation, especially near the end of a budget period |
| Invoice numbers formatted differently | "INV-00123", "inv 123" and "123" from the same vendor. Normalize before matching |
| Credits and refunds not reflected | A vendor credit posted to the general ledger but not to the grant that bore the original cost |

Duplicate detection needs consistent keys. At minimum, every allocated line should carry the source transaction ID from the accounting system, the vendor or payroll reference, the normalized invoice number, the amount, the accounting period, the cost category and the allocation batch that produced it, plus a reference to the supporting evidence.

Automated checks should flag possible duplicates for review rather than reject every match. Two invoices with the same number from the same vendor can be legitimate, such as a recurring monthly charge or an invoice and its later revision. A reviewer with the documents decides; the system records the decision and who made it.

## Reconcile Grant Budgets Against Actual Spending

Reconciliation compares what each grant was allowed to spend with what has been charged to it, and explains the differences. [2 CFR 200.302(b)](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-302.html) requires federal recipients to compare expenditures with budget amounts for each award; most foundations expect the same in their reports. A monthly reconciliation per grant might look like this hypothetical example:

| Budget category | Approved budget | Posted expenses | Allocated shared costs | Pending invoices | Credits | Remaining |
|---|---:|---:|---:|---:|---:|---:|
| Personnel | $120,000 | $58,000 | $9,000 | $0 | $0 | $53,000 |
| Contractors | $30,000 | $12,500 | $4,000 | $6,000 | ($500) | $8,000 |
| Occupancy | $18,000 | $0 | $7,500 | $0 | $0 | $10,500 |
| Software and IT | $6,000 | $0 | $3,600 | $0 | $0 | $2,400 |
| Supplies | $8,000 | $2,100 | $1,200 | $400 | $0 | $4,300 |
| Total | $182,000 | $72,600 | $25,300 | $6,400 | ($500) | $78,200 |

For each grant, investigate:

- **Overruns** in any category, and whether the award allows moving budget between categories without approval.
- **Underused categories**, which may signal missing allocations or charges posted to the wrong grant.
- **Late-posted expenses**, especially those that arrive after a report has gone to the funder.
- **Allocation discrepancies**, where allocated shared costs do not match the allocation batches.
- **Missing documents** for any charge.
- **Incorrect cost-center mappings**, such as a new cost center not linked to any grant.
- **Costs outside the award period**, which are normally unallowable except closeout costs within the rules.

Reconciling the books is not the same as getting permission. If the reconciliation shows that the budget must change, whether that needs funder approval depends on the award terms and, for federal awards, the revision rules in 2 CFR 200.308. The finance team documents the variance; the grant manager asks the funder where approval is required.

## An Exception and Approval Workflow

A grant finance system should move each shared cost through the same steps every time:

1. **Import** the expense from the accounting or payroll system with its source transaction ID.
2. **Check** for duplicates and completeness: required references, cost category, period and evidence present.
3. **Classify** the cost as direct to one grant, shared direct or indirect, under the written policy.
4. **Calculate** the allocation from the documented basis for that cost type and period.
5. **Validate evidence**: the user counts, effort records, floor plan or usage log that support the basis, and the invoice or payroll report.
6. **Review** by program and finance staff who know whether the split matches what happened.
7. **Approve or reject**, with a reason for rejection.
8. **Post** the approved shares to each grant's cost center.
9. **Reconcile** totals against the source transaction, payroll and each grant's budget.
10. **Correct or reverse** through a new, approved entry that references the original when something turns out to be wrong.

Separate duties. The person who prepares an allocation should not be the only person who approves it, and the person who approves should not be able to change the allocation methods without a separate approval. Small organizations with few finance staff can compensate with review by the executive director or a board treasurer, or by an outside accountant. [2 CFR 200.303](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-303.html) requires federal recipients to maintain effective internal control and points to the GAO Green Book and the COSO framework as guidance.

## Where a Blockchain Audit Trail Fits

Once the allocation process works, a shared ledger can help preserve the evidence of what was approved. It is optional, and for an organization whose funders accept its own reports, a well-run accounting and grants system with an audit log is often enough. Where several funders, a grantee and auditors need to rely on the same record, a ledger can add:

- tamper-evident records of approved allocation batches;
- hashes of supporting invoices, payroll reports and effort records;
- signed approval events from the preparer and approver;
- versioned allocation methodologies, so each batch shows which method version it used;
- recorded corrections and reversals linked to the original entries;
- shared verification between grantmaker, grantee and auditor;
- proof that a report or allocation file has not changed since it was approved.

What a ledger cannot do:

- decide whether a cost is allowable;
- decide whether a cost benefits a particular award;
- prove that an effort record or timesheet is truthful;
- replace the accounting system or the general ledger;
- replace the auditor's judgment;
- make an incorrect allocation compliant;
- guarantee that an uploaded invoice is genuine.

Payroll details, employee information, vendor bank details and confidential documents stay in your authorized systems. Only hashes and minimal metadata, such as an allocation batch ID, period, amounts per grant if the members agree to share them, and approver roles, belong on a ledger, and a permissioned ledger shared only with the funders and auditors involved is the usual choice. Personal or confidential financial data should never be published on a public blockchain. Our page on [blockchain grant management for nonprofits](/services/blockchain-nonprofit-grant-management) explains how tranche releases, restricted funds and funder reports use the same record.

## Design an Audit-Ready Allocation Record

Whether or not you use a ledger, each allocation should produce a record an auditor can follow from the grant report back to the source transaction. An illustrative structure:

| Field | Example (fictional) |
|---|---|
| Expense reference | ALLOC-2026-11-0042 |
| Source transaction ID | GL-778213 |
| Vendor or payroll reference | Vendor V-1180, invoice 2026-118 (normalized) |
| Grant identifiers | GR-FED-07, GR-FND-12, GR-FND-15 |
| Allocation method | Software: active user accounts at month end, method version 3 |
| Allocation basis | 10 / 6 / 4 users |
| Allocation percentages | 50% / 30% / 20% |
| Allocated amounts | $600 / $360 / $240 |
| Accounting period | November 2026 |
| Supporting evidence reference | Document ID of the user report and the invoice |
| Evidence hash | SHA-256 of each stored document |
| Prepared by | Role and user ID |
| Reviewed by | Role and user ID |
| Approval timestamp | Date and time of approval |
| Correction or reversal reference | Blank, or the ID of the entry this one corrects |

Kept in your grants system, this record answers most audit questions about a shared cost in one place. If a ledger is used, only the record's hash, the evidence hashes and the approval events need to be anchored. An auditor given access to the documents can recompute the hashes and confirm that nothing changed after approval, while other network members see nothing confidential. Our [nonprofit blockchain grant tracking](/services/blockchain-nonprofit-grant-management) work builds the allocation record into the same signed history as tranches and restricted-fund releases.

## Implementation Checklist

- All active awards identified with their grant IDs, funders and cost centers.
- Award periods, budgets, restrictions and indirect cost terms recorded.
- Direct and indirect cost policies written and applied consistently.
- Shared-cost allocation methods approved and versioned.
- Allocation bases supported by evidence kept with each batch.
- Expense references standardized, including normalized invoice numbers.
- Duplicate detection configured to flag, not silently reject.
- Allocation totals reconciled to source transactions and payroll each period.
- Supporting documents linked to every allocated line.
- Preparation and approval roles separated.
- Corrections and reversals kept as new entries in the audit trail.
- Grant reports reconciled to the accounting system before submission.

## Frequently Asked Questions

### What is cost allocation in nonprofit grant management?

It is the process of assigning costs to the grants and programs that benefited from them. Costs used by one grant are charged to it directly; costs shared by several programs are divided using a documented basis such as effort, space or usage; and organization-wide costs are recovered through an indirect cost rate or allocation.

### How do nonprofits allocate shared expenses across multiple grants?

They identify which programs benefit from each shared cost, choose a basis that measures that benefit, document the method, apply it consistently every period, keep the evidence behind each calculation, and reconcile the allocated totals back to the original transaction. Allocation follows benefit, not remaining budget.

### What is the difference between direct and indirect grant costs?

Direct costs can be identified with a specific grant or program, such as staff time on that program or supplies it used. Indirect costs support the whole organization, such as finance, HR and general administration, and are recovered through a rate or allocation. For federal awards, 2 CFR 200.412 to 200.414 define them and require consistent treatment.

### Can the same employee's salary be charged to multiple grants?

Yes, if the employee works on several grants and each grant is charged only for its share of the work. For federal awards, 2 CFR 200.430(g) requires records that reflect the work actually performed and support the distribution across activities, with budget estimates allowed only as interim figures adjusted after the fact. The total charged across all activities cannot exceed what the employee was paid.

### How can nonprofits prevent duplicate grant expense claims?

Carry a source transaction ID and normalized invoice number on every allocated line, check that allocated totals never exceed the original amount, compare direct charges with the indirect pool, track cost-sharing sources, and require a documented reason and approval for any transfer between grants. Flag possible duplicates for review rather than rejecting them automatically.

### What documentation supports shared-cost allocation?

The written allocation policy and method version, the data behind the basis (effort records, user counts, floor plans, usage logs), the source invoice or payroll report, the calculation, and the preparer's and approver's sign-off. Funders may require more; check each agreement.

### Can a shared expense be divided between federal awards?

Yes. Under 2 CFR 200.405, a cost that benefits two or more federal awards is allocated in proportion to the benefit each receives, or on any reasonable documented basis if the work is too interrelated to measure. What is not allowed is moving a cost to another award to cover a shortfall or avoid restrictions.

### How should nonprofits reconcile grant budgets and actual spending?

Monthly, per grant, compare the approved budget with posted expenses, allocated shared costs, pending invoices, credits and reclassifications, and investigate overruns, unused categories, late postings, missing documents and costs outside the award period. If the budget needs to change, check whether the funder must approve it.

### Can blockchain help with grant expense auditing?

It can preserve evidence: hashes of approved allocations and supporting documents, signed approvals and linked corrections that funders and auditors can verify. It cannot decide whether a cost is allowable, prove that underlying records are truthful or replace the accounting system and the auditor.

## Where ClickMasters Fits

We build grant finance systems that connect to the accounting and grants software nonprofits already run: allocation engines with versioned methods, duplicate and budget checks that flag exceptions for review, approval workflows with separated roles, and audit trails that keep every correction. Where several funders and auditors need to rely on the same record, we add a permissioned ledger that holds hashes and signed approvals, while documents and payroll data stay in your systems. Your accountants and auditors set the rules; we implement them. You own the code, the keys and the data.

Related reading:

- [Enterprise blockchain governance](/services/enterprise-blockchain-governance) for ledgers shared by several funders, including how members are added and removed.
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) for keeping approval keys separated.
- [Blockchain for nonprofits](/comparison/blockchain-nonprofit-solutions) for an overview of donation transparency and impact reporting.

## Plan Your Grant Allocation and Audit Trail

Tell us how many grants you run, which costs you share across them, which systems hold your books and grants, and what your last audit or funder review asked for. In a free strategy call, a solution architect will help you work out what to fix in the allocation process first and whether a shared audit trail would add anything for your funders. **[See how we build blockchain-based grant expense audit trails](/services/blockchain-nonprofit-grant-management)**

## Sources

- 2 CFR Part 200 (2026 edition, govinfo): [200.302 Financial management](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-302.html), [200.303 Internal controls](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-303.html), [200.306 Cost sharing](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-306.html), [200.403 Factors affecting allowability of costs](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-403.html), [200.405 Allocable costs](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-405.html), [200.412 Classification of costs](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-412.html), [200.413 Direct costs](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-413.html), [200.414 Indirect costs](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-414.html) and [200.430 Compensation, personal services](https://www.govinfo.gov/content/pkg/CFR-2026-title2-vol01/xhtml/CFR-2026-title2-vol01-sec200-430.html).
- FASB: [ASU 2016-14, Presentation of Financial Statements of Not-for-Profit Entities](https://storage.fasb.org/ASU_2016-14.pdf).
