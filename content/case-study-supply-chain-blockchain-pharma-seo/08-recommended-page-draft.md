# 08 — Recommended Page Draft

## Metadata

- **Title:** DSCSA Blockchain Case Study: 90% Lower Audit Cost | Clickmasters (64 chars)
- **Meta description:** How a US drug distributor serving 4,200 pharmacies cut FDA query time from 3–5 days to 200ms and audit cost by 90% with a DSCSA ledger on Hyperledger Fabric. (157 chars)
- **URL:** /case-studies/case-study-supply-chain-blockchain-pharma (unchanged)
- **H1:** Pharmaceutical Supply Chain: DSCSA Traceability on Hyperledger Fabric and 90% Lower Audit Cost

## Items for the company to confirm

1. Whether package-level (serial number) identifiers are recorded, not only lots (lesson 4, FAQ 2).
2. The $84,000 "before" audit cost, which is identical to the automotive parts study.
3. Payback breakdown (implied annual saving about $276,000) and the cost scope sentence under the results.
4. Who writes each event (suppliers write lot creation; distributor writes receipt and dispense) and that mismatches are caught at write time.
5. That the 45-minute recall figure covers query, list check and notice preparation.
6. Governance/onboarding wording and that smaller pharmacies can connect through an API (FAQ 6).
7. Project timeline (not in the source; no timeline shown).

## Page body

# Pharmaceutical Supply Chain: DSCSA Traceability on Hyperledger Fabric and 90% Lower Audit Cost

**A US pharmaceutical distributor serving 4,200 pharmacy accounts needed to answer FDA traceability requests in hours, not days. We built a shared lot-tracing ledger on Hyperledger Fabric with its suppliers and largest pharmacy customers.** FDA query responses dropped from 3–5 business days to 200 milliseconds, annual audit preparation cost fell from $84,000 to $8,400, and when a recall hit three months after go-live, the affected pharmacies were found in 2.3 seconds.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-at-18-months)

- 8-node Hyperledger Fabric network: the distributor, 4 suppliers and 3 pharmacy chains
- $246,000 project cost, 10.7-month payback
- Recall scope found in 45 minutes instead of 3 business days

> - **What it is:** a case study of a permissioned blockchain that records each drug lot from manufacturer to pharmacy, built so a distributor can answer FDA and recall requests from one shared record.
> - **Who it is for:** compliance, IT and operations leads at drug distributors, manufacturers and pharmacy chains working through the Drug Supply Chain Security Act (DSCSA).
> - **Key lesson:** DSCSA does not require blockchain. It requires fast, electronic, interoperable tracing. A shared ledger helped here because three kinds of companies had to trust the same record.

---

## The Regulatory Driver

The Drug Supply Chain Security Act, passed in November 2013, phased in tracing rules for prescription drugs over ten years. Its enhanced drug distribution security requirements took effect on 27 November 2023: trading partners must exchange transaction information electronically, in an interoperable way, at the package level ([21 U.S.C. 360eee-1](https://www.govinfo.gov/content/pkg/USCODE-2021-title21/html/USCODE-2021-title21-chap9-subchapV-partH-sec360eee-1.htm)).

FDA then gave the industry time to fix data problems. A [one-year stabilization period](https://www.fda.gov/drugs/drug-alerts-and-statements/dscsa-compliance-policies-establish-1-year-stabilization-period-implementing-electronic-systems) ran to 27 November 2024, followed by [exemptions](https://www.fda.gov/media/182584/download) that ended on 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for dispensers with 26 or more full-time employees. Only small dispensers still have an exemption, now extended to 27 November 2027 ([FDA, current as of August 2026](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act)).

For a distributor, the most demanding rule is speed. When FDA or a state official asks for transaction information during a recall or an investigation of suspect product, a wholesale distributor must provide it within one business day and no later than 48 hours (section 582(c)(1)(C) of the [same statute](https://www.govinfo.gov/content/pkg/USCODE-2021-title21/html/USCODE-2021-title21-chap9-subchapV-partH-sec360eee-1.htm)).

The client could not meet that reliably. Answering a single FDA query took 3–5 business days: three full-time coordinators pulled shipping records, supplier paperwork and pharmacy invoices from separate systems and reconciled them by hand. They logged an average of 47 data discrepancies a month and had two near-misses on DSCSA compliance.

## What We Built

The client's records were only half the picture. Lot data started with manufacturers, and the end of each trail sat with the pharmacies. So we built a shared network rather than another internal database.

| Component | Choice |
|---|---|
| Platform | Hyperledger Fabric (permissioned) |
| Participants | 8 nodes: the distributor, 4 suppliers, 3 large pharmacy chains |
| Ordering | Raft ordering service |
| Channels | One channel; all participants share the traceability record |
| Record key | Drug lot (lot number with GTIN and NDC) |
| Query | Automated lot lookup for FDA, state and recall requests |

### Data model

Each lot moves through three events, and every event is signed by the company that recorded it:

1. **Lot creation** (manufacturer to distributor): lot number, GTIN, NDC code, expiration date, manufacturer ID, quantity.
2. **Receipt** (distributor receives from manufacturer): lot number, condition verified, received quantity, received timestamp.
3. **Dispense** (distributor ships to pharmacy): lot number, quantity, destination pharmacy, ship date, carrier.

Because a supplier writes the creation event and the distributor writes the receipt, quantity mismatches show up when they happen, not months later in an audit. That is where most of the 47 monthly discrepancies used to come from.

### Why a shared ledger and not one database

Any one company could have hosted a central database. The problem was trust: suppliers and pharmacy chains would have had to rely on records kept and editable by the distributor. On Fabric, each member runs its own node, endorses the events it is responsible for and keeps a full copy of the shared record. Nobody can change a past event without the others seeing it. The Raft ordering service puts events in one agreed order across the network ([Fabric ordering service](https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html)).

Onboarding followed the [enterprise blockchain governance](/process/enterprise-blockchain-governance) model we use for consortium networks: written rules on who runs nodes, who may write which events and how new members join.

## The Recall Test

Three months after deployment, a voluntary recall was announced for one lot of a blood pressure medication the client distributed.

Before the ledger, finding which of the 4,200 pharmacy accounts had received that lot took 3 business days. On the ledger, the lot query returned every affected pharmacy in 2.3 seconds. The client sent recall notices within 4 hours of the FDA alert.

The 45-minute recall scope figure in the results covers the full process: the query, checking the list and preparing notices for the affected accounts.

## Results at 18 Months

| Metric | Before | After | Change |
|---|---|---|---|
| FDA query response time | 3–5 business days | 200ms (automated) | Days to under a second |
| Annual audit preparation cost | $84,000 | $8,400 | −90% |
| Manual coordinator workload | 3.0 FTE | 0.3 FTE | −90% |
| Data discrepancies per month | 47 | 0.8 | −98% |
| DSCSA non-compliance incidents | 2 near-misses | 0 | Eliminated |
| Recall scope determination time | 3 business days | 45 minutes | −99% |

Figures as reported by the client 18 months after deployment.

**Development cost:** $246,000 for the Fabric network, data model, integrations with the distributor's systems and onboarding of 7 partner nodes. **Payback:** 10.7 months.

The largest savings came from audit preparation and from moving 2.7 full-time coordinators to other work. Data quality improved because each event is checked by two parties when it is written.

## What Other Distributors Can Take From This

1. **Start from the request you must answer.** The design began with one question: "which pharmacies received lot X, and when?" Every event in the data model exists to answer it fast.
2. **Bring the partners, not just the data.** A ledger only the distributor uses is a database. Suppliers and pharmacy chains running their own nodes made the record trusted.
3. **Keep commercial data off the shared channel.** Lot, quantity, destination and dates are enough for tracing. Prices and contract terms stay in each company's own systems.
4. **Plan for package-level data.** Lot-level tracing answered this client's recall and FDA requests. The enhanced DSCSA rules also expect product identifiers at the package level, so leave room for serial numbers in the data model from day one.
5. **Test with a real recall drill.** Run a mock recall before go-live and time every step, not only the query.

## Related Pages

- [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions): how we build permissioned networks.
- [Blockchain for healthcare](/industries/blockchain-development-healthcare): pharma, records and clinical use cases.
- [Supply chain blockchain development](/industries/blockchain-development-supply-chain): traceability across industries.
- [Auto parts supply chain case study](/case-studies/case-study-manufacturing-supply-chain-blockchain): 22 suppliers on Fabric, 5-second component tracing.
- [Specialty coffee traceability case study](/case-studies/case-study-supply-chain-transparency-coffee): origin records on Polygon.
- [All case studies](/case-studies)

## Frequently Asked Questions

### Does DSCSA require blockchain?

No. DSCSA requires electronic, interoperable tracing of prescription drugs and fast answers to FDA and state requests. It does not name a technology. A blockchain is one way to meet the requirement when several companies must trust the same record; a well-run central system can also meet it if every partner accepts who runs it.

### What are the current DSCSA deadlines for distributors?

The enhanced drug distribution security requirements took effect on 27 November 2023. After FDA's stabilization period and exemptions, wholesale distributors have had to comply since 27 August 2025. Only small dispensers remain exempt, until 27 November 2027.

### How fast must a distributor answer an FDA traceability request?

During a recall or an investigation of suspect or illegitimate product, a wholesale distributor must provide the transaction information within one business day and no later than 48 hours. This client now answers in about 200 milliseconds.

### Who ran nodes in the network?

Eight organizations: the distributor, four suppliers and three large pharmacy chains. Each ran its own Hyperledger Fabric node on one shared channel, with a Raft ordering service.

### What did the project cost and when did it pay back?

$246,000, with a payback of 10.7 months, mostly from lower audit preparation cost ($84,000 to $8,400 a year) and a coordinator workload cut from 3.0 to 0.3 FTE.

### Can smaller pharmacies take part without running a node?

Yes. In this network, 3 large chains ran nodes; the other pharmacy accounts appear as destinations on dispense events. Smaller partners can also connect through an application or API run by a node operator.

## Discuss Your Project

Working on DSCSA tracing or a recall process that still runs on spreadsheets? Tell us who your trading partners are and what requests you must answer, and we will show you what a shared record would change.

**[Book a Free Strategy Call](/contact)** · [Explore enterprise blockchain](/services/enterprise-blockchain-solutions)
