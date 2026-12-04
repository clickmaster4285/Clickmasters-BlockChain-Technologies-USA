# 06 — Fact Check and Evidence

## 1. Client figures (from `data/case-studies.js`; company confirms studies are real)

| Claim | Status |
|---|---|
| US Tier 1 supplier to 3 major automakers; 340+ component types; 22 suppliers | Consistent |
| 2022 recall: 4.5 days to trace vs 24-hour SLA; violation notice and penalty | From "The Problem" (penalty amount not stated) |
| Nodes: 1 manufacturer, 22 suppliers, 3 automaker read-only; Raft with 3 orderers; one channel | From architecture |
| Traceability 3–5 days → 5 seconds; audit prep 3 weeks → 4 hours; records current 79% → 98.4%; SLA 1 violation/year → 0 | From the 12-month table |
| Audit cost $84,000 → $12,000 | **−85.7%, not 90%** as the old title says. Page uses 86% |
| $252,000 annual saving; $238,000 cost; 11.3-month payback | Arithmetic consistent (238 / 252 × 12 = 11.3) |
| Saving breakdown | Only $72,000 is audit cost; remaining $180,000 not explained in the source. **Company to confirm** |
| **$84,000 "before" audit cost identical to the pharma study** | Coincidence or copy error; company to check |
| Timeline | Not stated; no `**Timeline:**` line |

## 2. Corrections and added detail (company to confirm)

| Item | Note |
|---|---|
| "No sensitive price/volume data" on the channel | Lot quantity is on-chain; page says "prices and commercial terms" |
| Quality certificates off-chain, hash on-chain | Consistent with "quality test hash"; confirm storage |
| Supplier form + API onboarding, "records current" tracked per supplier | Added process detail |
| Governance process for membership | Added; links to our governance page |
| Private data collections mentioned as an option | Public Fabric feature; not claimed as used |

## 3. Public facts

| Claim | Source | HTTP |
|---|---|---|
| Fabric private data collections let a subset of members share data privately | [Fabric docs](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) | 200 |
| Automotive Fabric research flags recall procedures and privacy between competing suppliers | [Fordchain, Purdue](https://www.cs.purdue.edu/homes/akate/documents/SupplyChainTraceability.pdf) | 200 |
| Renault uses Fabric for supply chain compliance documentation (context, file 02 only) | [IBM case study](https://ibm.com/case-studies/renault) | 200 |
