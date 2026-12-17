# 05 — Cannibalization Audit

**Checked:** 10 December 2026.

## Twin check

| Source | Winston-Salem / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Winston-Salem, Forsyth or Piedmont Triad page; the only North Carolina page is `/locations/blockchain-development-charlotte` (banking) | No twin |
| `data/industries.js` | `/industries/blockchain-development-healthcare` (consent registry, access audit, clinical trial data integrity, credentialing, DSCSA) | Different head term and record; linked, not targeted |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts` | No Winston-Salem entries; `hire.js` has healthcare use-case and pharma case-study entries (not live as content pages for this term) | No twin |
| `scripts/content-pages/pages.mjs` | Healthcare data exchange (consent registry beside TEFCA), pharmaceutical (DSCSA, GMP, clinical trial supply), medical device (UDI, Part 11/QMSR), clinical trial case study (Part 11 audit ledger for a clinical database), twelve city pages (Greensboro is the only NC one). `grep` for "specimen", "biobank", "aliquot", "1271": no hits in any package | No twin; biospecimen custody is new to the site |
| `config/content-redirects.json` | No `/services/…winston-salem` or `/faqs/…winston-salem` key | Nothing to keep or add (brief: add none) |

**Decision: distinct, keep. Full package; no redirect.**

## Lead record choice (rules 24 and 25)

| Candidate | Verdict |
|---|---|
| Clinical trial data integrity / Part 11 audit trail (legacy lead) | Rejected: the healthcare industry page and the clinical trial case study own it |
| Patient consent registry and access logs (legacy) | Rejected: healthcare industry page and healthcare data exchange page |
| Research dataset provenance | Rejected: Fort Collins's lead |
| Security incident record at a medical district | Rejected: Augusta's lead |
| DSCSA tracing (legacy) | Rejected: pharmaceutical page |
| Banking (Truist / BB&T heritage) | Rejected: Truist's filings list Charlotte; bank pages own settlement; would echo the Charlotte `/locations` page |
| Tobacco (QCEW LQ 99) | Rejected: no record type the site can support honestly without new research on FDA tobacco rules; left out of the lead |
| Apparel (Hanesbrands) | Rejected per brief and rule 19: Greensboro owns textile claims; Hanesbrands is now part of Gildan |
| HCT/P tracking for regenerative medicine products (21 CFR 1271.290) | Demoted to one rules row and the coded-ID design point: product manufacturing records are a separate design and close to the medical device page |
| **Research specimen record, signed consent to last aliquot** | **Chosen**: hospitals are the county's most concentrated large industry (LQ 3.70, ~1 in 7 private jobs); the Innovation Quarter and NSF Engine are research-and-regenerative-medicine institutions; the Common Rule names biospecimen consent elements and bars waiving a refused broad consent, so the record has a federal reason to exist. The record type (physical specimen custody plus consent scope) is not used on any other page |

## Differences from the two closest pages

| | Healthcare industry page | Fort Collins | **Winston-Salem** |
|---|---|---|---|
| Record | Consent registry for data access; trial document fingerprints | Dataset and derived-result hashes | **Physical specimen and its aliquots, custody, consent scope, withdrawals** |
| Lead rule | HIPAA, Cures Act, Part 11 | Colorado rules | **45 CFR 46.116 biospecimen elements and refusal limit; 21 CFR 50/56/312** |
| Parties | Health systems, payers, sponsors | University and lab partners | **Collecting hospitals, biorepositories, receiving labs and companies, IRBs** |
