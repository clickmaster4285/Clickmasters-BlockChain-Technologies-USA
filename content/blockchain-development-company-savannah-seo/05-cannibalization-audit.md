# 05 — Cannibalization Audit

**Checked:** 10 December 2026.

## Twin check

| Source | Savannah / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Savannah or other Georgia `/locations` page in the rendered data (Atlanta exists only in md drafts; `md/locations/04_us_cities_171_to_200.md` has an unrendered Savannah draft at a different URL) | No twin |
| `data/industries.js` | `/industries/blockchain-development-logistics`: one table row ("Disputed accessorial charges"), one H3 ("Detention, demurrage and accessorial charges"), one rules paragraph and one FAQ ("Can blockchain resolve detention and demurrage disputes?") on a shared event timeline | Partial topic overlap, different depth and record; see below |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts`, `blogs.ts` | No Savannah or demurrage entries | No twin |
| `scripts/content-pages/pages.mjs` | Logistics and supply chain industry pages; fourteen city pages. Fort Lauderdale's not-targeted list names "detention and demurrage" as the logistics page's; no city page leads with it | No twin |
| `config/content-redirects.json` | No `/services/…savannah` or `/faqs/…savannah` key. `/services/blockchain-development-supply-chain` → `/industries/blockchain-development-supply-chain` | Nothing to keep or add (brief: add none) |

**Decision: distinct, keep. Full package; no redirect.**

## Overlap with the logistics industry page (judgment call)

The logistics page treats detention and demurrage as one of five logistics use cases: a shared timeline of gate moves, availability and free time "to check invoices against". This page goes one level down, from the billed party's side, and owns the **invoice record**: the free time and rate terms as a fingerprint, the field-by-field check of each invoice against 46 CFR 541.6, the 541.7 issuing clocks (including the NVOCC clocks), the 541.8 dispute window, the stated basis for billing after the removal of 541.4, the 545.5 facts and the 41310 export. The page does not target "blockchain logistics" or a generic "detention and demurrage blockchain" head term, links the logistics page first in Related, and leaves container tracking, eBLs, carrier vetting and freight payment to it. The logistics page's statement that the rule sets "who may be billed" is out of date (file 10 §6); this page does not repeat it.

## Lead record choice (rules 24, 25, 40)

| Candidate | Verdict |
|---|---|
| Container milestones / visibility (legacy) | Rejected: logistics industry page (container tracking, DCSA events) |
| Electronic bills of lading and UCC Article 7 (legacy) | Rejected: logistics industry page |
| Customs data for ISF and entry filings (legacy) | Rejected: Laredo owns import-side customs records (19 CFR); broker-adjacent (rule 16) |
| Aircraft part histories (Gulfstream) | Rejected: Huntsville owns aircraft part traceability |
| Hyundai Metaplant inbound parts / EV records | Rejected: plant opened March 2025 with no production figures from the company; supplier quality is Knoxville's and part traceability Huntsville's; named once as context |
| Hunter Army Airfield / Fort Stewart | Rejected: defense out of scope (rules 11, 22); not named on the page, boundary sentence only |
| Tourism and film production | Rejected: no record crossing organizations that a ledger helps with; one table row "not this design" |
| Export cargo (Corpus Christi), truck loads (Laredo), freight claims (Chattanooga), vessel sales (Fort Lauderdale) | Rejected: owned by those city pages |
| **Container demurrage and detention charge record, free time to invoice dispute** | **Chosen**: Chatham marine cargo handling LQ 34.92 and 5.67 million TEUs make container charges Savannah's defining money flow (rule 13); 46 CFR 541 states the record's contents in its own words (rule 41); the parties (cargo owners, truckers, distribution centers, billing parties) and the lead rule appear on no other city page |

## Differences from the closest pages

| | Logistics industry page | Chattanooga | Laredo | Corpus Christi | **Savannah** |
|---|---|---|---|---|---|
| Record | Tender to payment, events across a lane | Freight claim from exception to decision | Cross-border load, USMCA origin file | Export cargo shore tank to tanker | **One container's charges, terms to invoice dispute** |
| Lead rule | FMCSA, UCC 7, FMC (briefly) | 49 CFR 370 | 19 CFR | 15 CFR 30 | **46 CFR 541; 545.5; 46 U.S.C. 41310** |
| Parties | Shippers, brokers, carriers, forwarders | Shippers, carriers, insurers | Brokers, carriers, importers | Terminals, inspectors, buyers | **Cargo owners, truckers, distribution centers, billing parties** |
