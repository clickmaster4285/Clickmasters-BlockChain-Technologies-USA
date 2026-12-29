<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 02-competitor-research.md and 03-keyword-research.md; fact-check in 06-fact-check-and-evidence.md
Page type: blog post (practical guide for pharmaceutical quality, supply chain, distribution and IT teams), category Guides
SEO title: Pharma Mock Recall & Traceability Drill Guide | ClickMasters
Meta description: How to run a pharmaceutical mock recall that tests lot distribution records, DSCSA transaction information and partner responses, with a checklist.
URL: /blogs/pharmaceutical-traceability-drill
Breadcrumb: Home › Blog › Pharmaceutical Traceability Drill
Primary keyword: pharmaceutical mock recall; secondary: pharmaceutical traceability drill, recall readiness, drug recall exercise, mock recall procedure, DSCSA tracing request, lot-level traceability, distribution records for recall
Supports: /services/blockchain-development-pharmaceutical (keeps "pharmaceutical blockchain", "DSCSA blockchain", "EPCIS blockchain"). Not targeted: DSCSA explainer, EPCIS guide, product verification/VRS, GMP data integrity (service page), "DSCSA blockchain case study" (case study), supply chain traceability head terms (/industries/blockchain-development-supply-chain)
Regulatory statements are labelled as binding rule (statute, CFR), recommendation (21 CFR 7.59, EU GDP "should") or industry body work (PDG). Not legal or regulatory advice.
Author: ClickMasters Blockchain Team · Published 16 December 2026
-->

# How to Run a Pharmaceutical Supply Chain Traceability Drill

**A pharmaceutical traceability drill, often run as a mock recall, tests whether your company can find every place a lot went, retrieve the transaction records behind each shipment, and get answers from trading partners fast enough to act. It uses a real lot and real records but moves no product. The drill measures what your systems and partners actually return under time pressure, which is often different from what the procedures say they will return.**

Having distribution records, serialization systems and EPCIS connections is not the same as proving they work together when a recall starts on a Friday afternoon. US regulations require a system by which the distribution of each lot "can be readily determined to facilitate its recall if necessary" ([21 CFR 211.150](https://www.law.cornell.edu/cfr/text/21/211.150)), and EU wholesalers are told to evaluate recall arrangements "regularly (at least annually)" ([EU GDP Guidelines, 6.5](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52013XC1123%2801%29)). A drill is how you find out whether "readily" holds.

This guide is for quality, supply chain, distribution and IT teams at manufacturers, repackagers, wholesale distributors and 3PLs. It is technical and operational guidance, not legal or regulatory advice. Your recall procedures and regulatory obligations come from your own SOPs, counsel and the applicable regulations.

> - **Test two paths.** Recalls run on lot-level distribution records; DSCSA requests run on transaction information. A drill should test both.
> - **Include partners.** Internal records rarely fail on their own. The gaps appear at handoffs.
> - **Measure, then fix.** Time to records, partner response rate and unresolved discrepancies tell you more than a pass/fail.
> - **Records are not product quality.** A complete trace says where a lot went, not whether it is safe.

## What Is a Pharmaceutical Supply Chain Traceability Drill?

A traceability drill is a planned, documented exercise in which a company picks a real product and lot, then reconstructs its distribution and record history as if a recall or regulatory request had arrived. Many companies call it a mock recall. It differs from three things it is often confused with:

| | Traceability drill / mock recall | Actual recall | Routine transaction processing | Regulatory inspection |
|---|---|---|---|---|
| **Trigger** | Planned by the company | A product defect or violation | Every shipment | FDA or state inspector |
| **Product moved?** | No | Yes, removed or corrected | Yes, sold and shipped | No |
| **Who is involved** | Your teams and, ideally, selected partners who know it is an exercise | All consignees to the recall depth, FDA | Each trading-partner pair | Your company and the inspector |
| **Output** | Timings, gaps and corrective actions | Notifications, recovered product, effectiveness checks | Transaction information, statements, EPCIS events | Observations |
| **Governed by** | Your SOPs | Your recall procedure, 21 CFR Part 7, FDA | DSCSA, contracts | CGMP and DSCSA |

A drill does not replace your recall procedure. It tests it.

## Why Pharmaceutical Companies Should Test Recall Readiness

A recall depends on records held by several companies, kept in different systems and exchanged under deadlines. The weak points are usually at the joins:

- **Fragmented partner records.** Each trading partner keeps its own repository of transaction information and EPCIS events. No single system holds the whole path.
- **Incomplete or inconsistent shipment data.** A missing aggregation event, a ship-to location that differs from the bill-to entity, or a lot number keyed by hand.
- **Slow responses.** A distributor that answers in hours during a drill may take days on a holiday weekend if the request lands in a shared mailbox.
- **Identifiers that don't connect.** Package serial numbers, case serial numbers, lot numbers and order numbers live in different systems, and someone has to join them.
- **Unclear ownership.** Quality owns the recall; supply chain owns the shipment records; IT owns the EPCIS gateway. During a drill it often becomes clear that nobody owns the reconciliation.

There is evidence that the record trail and the physical trail can differ. In a 2020 evaluation, HHS's Office of Inspector General found that the ownership of 37 of 44 selected drug products could be traced through the supply chain, but "we could not trace their physical movement through the supply chain using tracing information" ([HHS-OIG, OEI-05-17-00460](https://oig.hhs.gov/reports/all/ownershipbut-not-physical-movementof-selected-drugs-can-be-traced-through-the-supply-chain)). That report predates the 2023 package-level requirements, but the lesson for a drill stands: test both the records and where the product physically went.

## Two Record Paths a Drill Should Test

Before the steps, it helps to separate the two kinds of records a recall can draw on.

**1. Lot-level distribution records (CGMP).** Manufacturers must keep distribution records that contain the product name, strength and dosage form, "name and address of the consignee, date and quantity shipped, and lot or control number" ([21 CFR 211.196](https://www.law.cornell.edu/cfr/text/21/211.196)). FDA's recall regulations recommend that firms maintain distribution records "necessary to facilitate location of products that are being recalled" and keep them for a period that "exceeds the shelf life and expected use of the product" ([21 CFR 7.59](https://www.law.cornell.edu/cfr/text/21/7.59)). These records drive the recall notification list.

**2. DSCSA transaction information and tracing.** Under the Drug Supply Chain Security Act, each change of ownership carries transaction information: product name, strength and dosage form, NDC, container size, number of containers, lot number, transaction and shipment dates, and the seller's and buyer's business names and addresses ([21 U.S.C. 360eee(26)](https://www.law.cornell.edu/uscode/text/21/360eee)). Since the enhanced requirements of November 2023, it also includes the product identifier at the package level. On a request from FDA or another appropriate federal or state official in the event of a recall or an investigation, manufacturers, repackagers and wholesale distributors must provide the information "not later than 1 business day, and not to exceed 48 hours"; dispensers have 2 business days ([21 U.S.C. 360eee-1](https://www.law.cornell.edu/uscode/text/21/360eee-1)). Records are kept for at least 6 years.

The two paths overlap but are not the same. The Partnership for DSCSA Governance's 2022 tabletop exercise noted that "the statute only authorizes regulators (not trading partners) to initiate the tracing process on account of a recall," and that tracing every package in a lot-wide recall produced "thousands upon thousands of trace requests" ([PDG Pilot Tabletop and Workshop Report](https://dscsagovernance.org/wp-content/uploads/2022/09/PDG-Pilot-Tabletop-and-Workshop-Report.pdf)). In practice, your recall runs on lot-level distribution records, and DSCSA tracing is what you must be able to answer when a regulator asks.

## Step 1: Select a Product, Lot and Realistic Scenario

Choose a lot that exercises your harder paths, not your easiest:

- **A lot with wide distribution**, sold through more than one wholesaler or into dispensers you do not sell to directly.
- **A product with aggregation**: packages in cases on pallets, so the drill tests whether parent–child relationships were captured.
- **A lot with history**: some saleable returns, a partial shipment, or a 3PL in the path.
- **A cold-chain product**, if you have one, to bring condition records into scope.

Then write the scenario down: the trigger (for example, a stability failure on the lot), the recall depth you would choose under [21 CFR 7.42](https://www.law.cornell.edu/cfr/text/21/7.42) (consumer or user, retail, or wholesale level), the participants, the start time, the time limits you will measure against, and who plays FDA or the state official if you test a DSCSA request. Mark every message "EXERCISE" so no partner mistakes it for a real recall, and agree in advance which partners take part. Use internal and partner records only; the drill should never involve moving, relabelling or quarantining real product, and should not share product identifiers outside the participants.

## Step 2: Reconstruct the Product's Distribution History

Start from the lot and work outward:

1. **Pull the lot's distribution records**: every consignee, date and quantity shipped.
2. **Reconcile quantities.** Released quantity should equal shipped, plus on hand, plus samples, plus destroyed. Any gap is a finding.
3. **Expand to package level where you have it.** From your serialization system, list the serial numbers commissioned in the lot and how they were aggregated into cases and pallets.
4. **Match shipments to transaction information.** For each shipment, confirm the transaction information and statement were sent, and that the EPCIS shipping events reference the right products.
5. **Identify downstream destinations.** Wholesalers know their customers; you may not. Note which parts of the path depend on a partner's records.
6. **Capture returns and transfers**: saleable returns, inter-company transfers and 3PL movements.

Keep three identifiers distinct. A **lot number** identifies a batch and can cover thousands of packages. A **package-level product identifier** (NDC or GTIN, serial number, lot and expiry, encoded in the 2D barcode) identifies one saleable unit. An **aggregation relationship** records which packages sit in which case or pallet, so scanning a case can stand for its contents. A drill should check that all three were captured and that they agree.

## Step 3: Test Trading-Partner Data Exchange

FDA "recommends that trading partners use" the GS1 EPCIS standard for transaction information and statements ([FDA guidance, September 2023](https://www.fda.gov/media/171796/download)). EPCIS events describe what, when, where, why and how: for example, an ObjectEvent for commissioning or shipping a package, and an AggregationEvent for packing packages into a case ([GS1 EPCIS 2.0](https://ref.gs1.org/standards/epcis/), ratified June 2022). In the drill, test:

- **Availability.** Can you retrieve every EPCIS message you sent and received for the lot, from your own repository, without asking the vendor?
- **Completeness.** Is there a commissioning, aggregation and shipping event for each package? Are any shipments missing EPCIS data entirely?
- **Partner consistency.** Ask two or three participating partners for their receipt records of the same shipments. Do serial numbers, quantities and dates match yours?
- **Retrieval by request.** Simulate a regulator's request to a participating distributor and time its response against the statutory window.
- **Delays and exceptions.** Did any message fail, arrive late or get corrected? Is there a record of how the exception was resolved?

None of this requires blockchain. EPCIS exchange between partners, with good repositories and exception handling, is the baseline that DSCSA describes.

## Step 4: Measure Response and Record Retrieval

Measure what happened, not whether the drill "passed". These are suggested exercise metrics for comparing one drill with the next, not industry benchmarks:

| Metric | How to measure |
|---|---|
| Time to complete consignee list | From scenario start to a verified list of every direct consignee for the lot |
| Quantity reconciliation | Released vs shipped + on hand + samples + destroyed; units unaccounted for |
| Time to retrieve transaction information | From simulated request to complete transaction information for the selected shipments |
| Partner response rate | Responses received from participating partners within the agreed window, as a share of requests sent |
| Record mismatches | Shipments where your records and a partner's disagree (serial, quantity, date, location) |
| Missing events | Packages without commissioning, aggregation or shipping events |
| Unresolved discrepancies at close | Findings still open when the drill ends |
| Path completeness | Share of the lot whose path you can show to the last known owner or location |

If you run effectiveness checks in a real recall, 21 CFR 7.42 defines levels from A (100% of consignees contacted) to E (none). A drill can rehearse the check process on a sample of consignees, with their agreement.

## Step 5: Document Gaps and Corrective Actions

Write a short report while the drill is fresh:

- **Classify each finding**: data (missing or wrong record), system (retrieval failed or was slow), process (unclear step or owner), partner (late or inconsistent response) or people (training, contact lists).
- **Rate severity**: would it have delayed or prevented an effective recall or a timely response to a regulator?
- **Assign an owner and a deadline** for each corrective action, through your CAPA system where it applies.
- **Update procedures and contact lists**, including after-hours contacts at partners.
- **Repeat the drill** with a different product, lot or partner set, and compare metrics.

Under [21 CFR 211.180(e)](https://www.law.cornell.edu/cfr/text/21/211.180), manufacturers already evaluate each product at least annually, including a review of complaints, recalls and returned products; drill findings fit naturally into that review.

## Where Blockchain Can Support Pharmaceutical Traceability

Most drill findings are fixed with better data capture, cleaner master data, monitored EPCIS gateways and clearer procedures. A shared ledger becomes relevant only when the problem is **evidence across organizations**: partners disagree about what was sent, when, and by whom, and no one's database is trusted by the others.

A permissioned ledger shared by trading partners can add:

- **Shared event evidence.** A record that a shipment event or transaction information document was sent, visible to the partners involved.
- **Document fingerprints.** A hash of each EPCIS document, so a later copy can be checked against what was originally sent.
- **Signed records and timestamps.** Each entry tied to the partner that wrote it and the time it was written.
- **Partner accountability.** Agreed rules on who may write which events and how corrections are made.
- **A cross-organization audit trail.** Requests, responses and investigation steps in one sequence, which is what a drill tries to reconstruct by hand.

Its limits are as important:

- It **does not correct inaccurate source data**. A wrong serial number is recorded as faithfully as a right one. Device makers face the same problem, and our guide to [validating medical device traceability data](/blogs/medical-device-traceability-data-validation) shows the checks to run first.
- It **does not replace EPCIS exchange**; it can only reference or fingerprint it.
- It **does not make a company DSCSA compliant**. The law requires secure, interoperable, electronic exchange and specific behaviours, not a technology.
- It **does not replace your quality system**, recall procedures or regulatory responsibilities.
- It **does not guarantee a recall succeeds**. Notification, retrieval and effectiveness checks are still people and process.

FDA's DSCSA pilot program report (May 2023) describes one team that began with blockchain, found node operation would not be "as cheap as expected," and decided to "re-frame the solution with existing technologies while maintaining the key benefits" ([FDA](https://www.fda.gov/media/168307/download)). Another pilot in the same report studied a digital recalls network to speed recall notification and reconciliation. If your drills keep showing disputes between partners rather than missing data, that is when a shared ledger is worth evaluating. Our [pharmaceutical blockchain development](/services/blockchain-development-pharmaceutical) page covers how we test whether EPCIS exchange alone answers the question before proposing a ledger. For a worked example of a shared lot-tracing design, see our [DSCSA traceability case study](/case-studies/case-study-supply-chain-blockchain-pharma).

## Common Mistakes During Traceability Exercises

- **Testing only internal systems.** The drill ends at your shipping dock, and the gaps downstream stay hidden.
- **Ignoring downstream partners**, or only involving the one partner whose integration you know works.
- **Using a clean lot or sample data.** A lot with no returns, no aggregation and one customer, or test records instead of production ones, proves little.
- **Treating missing data as a technology problem.** A missing aggregation event is usually a packaging-line or scanning issue, not a reason to change platforms.
- **Not documenting exceptions**, so the same gaps reappear next year.
- **Confusing a complete trace with product safety.** Finding every package says nothing about whether the product meets specifications.

## Pharmaceutical Traceability Drill Checklist

**Before**
- Product, lot and scenario documented, including recall depth and time limits
- Participating partners agreed; every message marked "EXERCISE"
- Roles assigned: drill lead, quality, supply chain, IT, partner contacts, simulated regulator
- After-hours contact lists current

**During**
- Distribution records pulled; consignee list verified
- Lot quantities reconciled
- Package identifiers and aggregation checked against shipments
- Transaction information and EPCIS events retrieved for selected shipments
- Partner records compared; simulated regulator request timed
- Every exception logged with time and owner

**After**
- Metrics recorded against the previous drill
- Findings classified and rated
- Corrective actions assigned with deadlines
- Procedures and contacts updated
- Next drill scheduled with a different lot or partner set

## Frequently Asked Questions

### What is a pharmaceutical mock recall?

A planned exercise that simulates a recall of a real product lot without moving product. The company tests whether it can identify every consignee, reconcile quantities, retrieve the records and reach its partners in time.

### Are mock recalls required by regulation?

US regulations require distribution records and a system that lets the distribution of each lot be readily determined for recall (21 CFR 211.150 and 211.196), and FDA's recall regulations recommend a written recall contingency plan (21 CFR 7.59). They do not set a mock recall frequency. EU GDP guidelines say recall arrangements should be evaluated regularly, at least annually.

### What records should be reviewed during a drug recall exercise?

Lot distribution records, quantity reconciliation, serialization and aggregation data, transaction information and statements, EPCIS events, returns records, and partner receipt records for the shipments you sample.

### How does EPCIS support pharmaceutical traceability?

EPCIS is a GS1 standard for sharing event data, such as commissioning, aggregation and shipping, between trading partners. FDA recommends it for exchanging DSCSA transaction information. A drill checks that the events exist, are complete and match partners' records.

### Does DSCSA require blockchain?

No. DSCSA requires secure, interoperable, electronic exchange of transaction information at the package level, verification and prompt responses to official requests. It does not require any particular technology.

### Can blockchain replace pharmaceutical serialization systems?

No. Serialization systems commission identifiers and print barcodes on the packaging line, and EPCIS carries the events. A ledger can only record evidence about those events.

### How can companies identify gaps in trading-partner traceability?

Compare your shipment records with partners' receipt records for the same lot, time their responses to a simulated request, and log every mismatch and missing event. Repeating the exercise with different partners shows whether gaps are isolated or systemic.

## Conclusion

Traceability systems prove their value only when tested with real lots, real partners and a clock running. A good drill tests lot-level distribution records and DSCSA transaction information side by side, measures each step, and turns every gap into a tracked corrective action. Most fixes are in data capture, integrations and procedures; where partners repeatedly cannot agree on shared evidence, well-designed integrations and a shared record can help.

## Sources

- 21 CFR [211.150](https://www.law.cornell.edu/cfr/text/21/211.150) (distribution procedures), [211.196](https://www.law.cornell.edu/cfr/text/21/211.196) (distribution records), [211.180](https://www.law.cornell.edu/cfr/text/21/211.180) (records review); [7.42](https://www.law.cornell.edu/cfr/text/21/7.42) (recall strategy) and [7.59](https://www.law.cornell.edu/cfr/text/21/7.59) (general industry guidance).
- 21 U.S.C. [360eee](https://www.law.cornell.edu/uscode/text/21/360eee) (definitions) and [360eee-1](https://www.law.cornell.edu/uscode/text/21/360eee-1) (requirements), Drug Supply Chain Security Act.
- FDA, [Standards for the Interoperable Exchange of Information for Tracing](https://www.fda.gov/media/171796/download) (final guidance, September 2023); [DSCSA Pilot Project Program Final Program Report](https://www.fda.gov/media/168307/download) (May 2023).
- European Commission, [Guidelines on Good Distribution Practice of medicinal products for human use](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52013XC1123%2801%29) (2013/C 343/01), section 6.5.
- HHS Office of Inspector General, [Ownership—But Not Physical Movement—of Selected Drugs Can Be Traced Through the Supply Chain](https://oig.hhs.gov/reports/all/ownershipbut-not-physical-movementof-selected-drugs-can-be-traced-through-the-supply-chain) (February 2020).
- Partnership for DSCSA Governance, [Pilot Tabletop and Workshop Report](https://dscsagovernance.org/wp-content/uploads/2022/09/PDG-Pilot-Tabletop-and-Workshop-Report.pdf) (2022). PDG notes its work "does not carry the force of law."
- GS1, [EPCIS 2.0 standard](https://ref.gs1.org/standards/epcis/) (ratified June 2022).

## Related Guides and Services

- [DSCSA traceability case study](/case-studies/case-study-supply-chain-blockchain-pharma): a shared lot-tracing ledger between a distributor, suppliers and pharmacy chains
- [Blockchain development for supply chain](/industries/blockchain-development-supply-chain): traceability across industries, with DSCSA, FSMA 204 and UFLPA
- [Blockchain development for healthcare](/industries/blockchain-development-healthcare): consent, access and clinical data records

## Plan Your Next Traceability Drill

If your drills keep turning up gaps between your records and your partners', we can help you work out whether the fix is in data capture, EPCIS integration or a shared evidence layer, and build the parts you need. See how we approach [blockchain solutions for pharmaceutical supply chains](/services/blockchain-development-pharmaceutical), or talk to us about your traceability records.

**[Discuss Your Project](/contact)**
