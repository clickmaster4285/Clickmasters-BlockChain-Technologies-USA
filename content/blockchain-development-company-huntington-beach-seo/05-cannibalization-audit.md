# 05 — Cannibalization Audit

**Checked:** 11 December 2026.

## Twin check

| Source | Huntington Beach / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Huntington Beach or Orange County `/locations` page. California pages exist for the Bay Area and Los Angeles (statewide DeFi, licensing and entertainment angles) | No twin |
| `data/industries.js` | Energy (RECs, carbon, P2P trading) and real estate (title, tokenization, closings); neither mentions well plugging, re-abandonment or methane testing | No twin |
| `data/services.ts` | One legacy entry (~line 5494); no oil well, environmental or property record service | No twin |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts`, `blogs.ts` | No Huntington Beach, oil well or environmental record entries | No twin |
| `scripts/content-pages/pages.mjs` | Sixteen city pages; energy and real estate industry pages; carbon credit case study; none on well records | No twin |
| `config/content-redirects.json` | No `/services/…huntington-beach` or `/faqs/…huntington-beach` key | Nothing to keep or add (brief: add none) |

Grep for "plugg", "idle well", "orphan well", "well abandon" and "CalGEM" across `data/`, `scripts/content-pages/` and `content/` found no page on the subject (only unrelated "pluggable strategy" and "plugged into a standard" text).

**Decision: distinct, keep. Full package; no redirect.**

## Lead record choice (rules 5, 13, 24, 25, 40)

| Candidate | Verdict |
|---|---|
| Aerospace part traceability, AS9100, counterfeit parts (legacy) | Rejected: Huntsville owns aircraft part traceability; Knoxville owns heat numbers and mill certificates; defense, ITAR and CMMC content breaks rules 11, 12 and 22. No aerospace company named |
| Medical device records (QCEW surgical and medical instruments LQ 6.85, the county's strongest concentration) | Rejected: device and healthcare records are owned by the healthcare pages and Winston-Salem (rule 43); the concentration is county-wide (Irvine and elsewhere), not Huntington Beach's. Stated as a fact and signposted |
| Tourism, surf industry, Surf City USA | Rejected: no cross-organization record that a ledger improves; apparel and textile records are Greensboro's |
| Offshore oil platforms, pipeline integrity, the 2021 oil spill | Rejected: federal and state offshore regimes, sensitive incident history with named companies; stated as out of scope in one sentence |
| Orphan well carbon credits | Rejected: carbon credits belong to the energy page and carbon credit case study; selling credits is a token angle |
| Property title and sale records | Rejected as the lead: real estate industry page; the new page records only a handover entry and links it |
| **Old oil well record, from plugging to building over the site** | **Chosen**: the city sits on an oil field (Visit Huntington Beach: "the famous oil boom in the 1920s"); extraction employment is now tiny (mining LQ 0.05) while environmental consulting (LQ 2.32) and remediation (LQ 1.64) are concentrated; California's PRC 3208.1 assigns re-abandonment responsibility by who did what and when, on "credible evidence, including circumstantial evidence" — a statute that asks for exactly the dated, signed sequence a shared record holds (rule 41); the parties (operators, plugging contractors, testing firms, developers, owners) and lead rules appear on no other page |

## Differences from the closest pages

| | Shreveport | Corpus Christi | Brownsville | Tallahassee | **Huntington Beach** |
|---|---|---|---|---|---|
| Record | Royalty statement | Export cargo, shore tank to tanker | End-of-life vessel | Public records request | **One old oil well and the ground above it, plugging to building and sale** |
| Lead rule | Louisiana royalty statutes | 15 CFR 30 | 29 CFR 1915; 40 CFR 761 | Fla. ch. 119 | **Cal. PRC 3208, 3208.1, 3215; 14 CCR 1723** |
| Parties | Operators, royalty owners | Terminals, inspectors, buyers | Yards, chemists, haulers, scrap buyers | Agencies, contractors | **Operators, plugging contractors, environmental and methane testing firms, developers, owners, buyers** |
| Oil and gas | Producing wells and money | Crude and LNG cargo | — | — | **Only wells that have stopped producing; no production, sales or money** |

No lead rule is shared with any earlier city page; this is the first California city page.
