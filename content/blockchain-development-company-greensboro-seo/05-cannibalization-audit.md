# 05 — Cannibalization Audit

**Checked:** 10 December 2026.

## Twin check

| Source | Greensboro / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Greensboro or Piedmont Triad page; the only North Carolina page is `/locations/blockchain-development-charlotte` (banking) | No twin |
| `data/industries.js` | Supply chain, retail, logistics, energy pages; none covers textile fiber or recycled content claims | No twin; linked, not targeted |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts` | No Greensboro or textile entries | No twin |
| `scripts/content-pages/pages.mjs` | Eleven city pages; none in North Carolina; Green Guides appear only on the energy and regenerative agriculture pages (energy and carbon claims) | No twin |
| `config/content-redirects.json` | No `/services/…greensboro` or `/faqs/…greensboro` key | Nothing to keep or add |
| `/services/blockchain-development-supply-chain` | Lightweight package recommends a 301 to the supply chain industry page | Not relevant to this slug |

**Decision: distinct, keep. Full package; no redirect.**

## Lead record choice (rule 24)

| Candidate | Verdict |
|---|---|
| Aircraft MRO and part records at PTI (the Chamber's "aviation … lead recent growth") | Rejected: Huntsville owns part traceability and FAA/EASA release records |
| Battery supply chain (Toyota plant, Randolph County) | Rejected: the plant is in Liberty, outside Greensboro; the federal battery credit and foreign-entity rules and the EU battery passport timing would each need a fresh primary-source check that this package did not make, and the record would sit close to Knoxville's supplier quality records |
| Parcel and courier records (Guilford couriers LQ 3.02) | Rejected: Chattanooga (freight claims), Laredo (loads) and the logistics industry page |
| Furniture (High Point; Randolph LQ 26.11) | Rejected: High Point is the metro's second city; leave it for a possible High Point page |
| Cotton origin under UFLPA (legacy lead) | Demoted to one rules row: an import-side customs question, close to Laredo |
| **Textile fiber and recycled content claims, yarn lot to label** | **Chosen**: QCEW concentration in all three counties, two Greensboro companies whose filings describe recycled yarns and apparel brands, a federal rule that literally asks for "a traceable line of continuity from raw material through processing to finished product", and a state rule (G.S. 75-1.1) that fits it. New to the site |

## Room left for Winston-Salem

Healthcare and research data, tobacco and banking heritage are untouched. Apparel (Hanes heritage) should not lead Winston-Salem, since Greensboro now owns textile claims.
