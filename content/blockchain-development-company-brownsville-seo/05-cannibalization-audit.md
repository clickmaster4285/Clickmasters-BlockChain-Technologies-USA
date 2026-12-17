# 05 — Cannibalization Audit

**Checked:** 10 December 2026.

## Twin check

| Source | Brownsville / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Brownsville, Harlingen, Cameron County or Rio Grande Valley `/locations` page; no Texas state page rendered | No twin |
| `data/industries.js` | Supply chain, logistics and agriculture industry pages; none mentions ship recycling, shipbreaking, scrap or hot work | No twin |
| `data/services.ts` | One legacy entry (~line 5410); no ship recycling, scrap or steel service. `commodity-tokenization` is about tokens, not records | No twin |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts`, `blogs.ts` | No Brownsville, ship recycling or scrap entries | No twin |
| `scripts/content-pages/pages.mjs` | Fifteen city pages; supply chain, manufacturing and carbon credit case studies; none on ship recycling | No twin |
| `config/content-redirects.json` | No `/services/…brownsville` or `/faqs/…brownsville` key | Nothing to keep or add (brief: add none) |

**Decision: distinct, keep. Full package; no redirect.**

## Lead record choice (rules 5, 13, 24, 25, 40)

| Candidate | Verdict |
|---|---|
| Cross-border trade, USMCA origin (legacy) | Rejected: Laredo owns cross-border truck loads and USMCA origin files |
| Produce traceability, FSMA 204 (legacy) | Rejected: agriculture industry page; the QCEW data does not show a produce concentration in Cameron County |
| Steel mill certificates for cargo (legacy) | Rejected: Knoxville owns supplier quality records keyed by heat number |
| Steel and metals trade to Mexico | Rejected as the lead: the port's steel figures could not be read from a primary source (site did not answer); trade records and export filings are Laredo's and Corpus Christi's. Iron and steel imports appear once (Comptroller) |
| Rio Grande LNG / export cargo | Rejected: Corpus Christi owns crude and LNG export cargo |
| SpaceX Starbase, aerospace | Rejected: launch and space work out of scope (Huntsville rules 11, 22); City of Starbase named once with a boundary sentence |
| Saronic or other defense manufacturing | Rejected and not named (rules 11, 22, 48) |
| Home health care (LQ 8.80, the county's strongest concentration) | Rejected: patient and visit records belong with the healthcare pages; a ledger adds little to one agency's visit verification. Stated as a fact in the economy H2 |
| UTRGV | Not used: no enrollment or research figure found on a primary source on 10 Dec 2026; no record type that crosses organizations without overlapping Fort Collins (research provenance) or Winston-Salem (specimens) |
| Vessel sales (Fort Lauderdale), container demurrage (Savannah), freight claims (Chattanooga), aircraft parts (Huntsville) | Rejected: owned by those city pages |
| **Ship recycling record, from hazardous materials inventory to scrap steel sale** | **Chosen**: ship and boat building LQ 5.09 and recyclable material wholesalers LQ 5.21 (QCEW 2025); the European List has one US facility (its location could not be read from a primary source, so the page does not say it is in Brownsville); federal rules state the record's contents in their own words (29 CFR 1915.14 certificates, 40 CFR 761.207 manifests, rule 41); the parties (yards, sellers, marine chemists, haulers, scrap buyers) and lead rules appear on no other page |

## Differences from the closest pages

| | Knoxville | Fort Lauderdale | Corpus Christi | Laredo | **Brownsville** |
|---|---|---|---|---|---|
| Record | Supplier quality, heat number | Vessel through a sale | Export cargo shore tank to tanker | Cross-border load, USMCA file | **One end-of-life vessel, inventory to scrap lot** |
| Lead rule | 10 CFR 50 App. B, 21 | 46 CFR 67; Fla. ch. 326 | 15 CFR 30 | 19 CFR 182, 123 | **29 CFR 1915; 40 CFR 761; Hong Kong Convention; EU 1257/2013** |
| Parties | Nuclear suppliers, QA | Brokers, buyers, lenders | Terminals, inspectors, buyers | Brokers, carriers, importers | **Yards, sellers, marine chemists, surveyors, haulers, scrap buyers** |
| Vessel | — | Sale and title | — | — | **Only identity and a sale reference; no title or documentation records** |

Texas rows reused from Laredo and Corpus Christi are re-checked and demoted (rule 19); no lead rule is shared with either.
