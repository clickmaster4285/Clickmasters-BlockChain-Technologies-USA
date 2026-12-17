# 05 — Cannibalization Audit

**Checked:** 10 December 2026.

## Twin check

| Source | Columbia / overlap found | Result |
|---|---|---|
| `data/locations.js` | No Columbia or South Carolina page (20 `/locations` cities; none in SC) | No twin |
| `data/industries.js` | `/industries/blockchain-development-insurance` (parametric, claims processing and data exchange, subrogation, fraud registry, reinsurance, certificates of insurance, ILS; NAIC #668 in its rules) | Different head term and record; linked, not targeted |
| `data/hire.js`, `comparisons.js`, `process.js`, `howtos.js`, `costs.ts` | No Columbia entries; "stop-loss" appears only as a trading order type in `services.ts` | No twin |
| `scripts/content-pages/pages.mjs` | Insurance industry page, healthcare industry page (provider credentialing, claims and prior authorization status), healthcare data exchange, thirteen city pages. `grep` for "third-party administrator", "fiduciary account", "self-funded", "38-51": no hits in any 11-page-content.md | No twin; administrator records are new to the site |
| `config/content-redirects.json` | No `/services/…columbia-sc` or `/faqs/…columbia-sc` key. `/services/blockchain-insurance-solutions`, `/services/blockchain-insurance-claims-processing`, `/services/blockchain-development-insurance` and `/services/enterprise-blockchain-insurance` → `/industries/blockchain-development-insurance` | Nothing to keep or add (brief: add none); the insurance head terms belong to the industry page |

**Decision: distinct, keep. Full package; no redirect.**

## Lead record choice (rules 24, 25 and 40)

| Candidate | Verdict |
|---|---|
| Public records requests / state agency records (legacy, "state capital") | Rejected: Tallahassee owns it (rule 28); state government named only as context (Richland state government LQ 4.02 left off the page to keep the focus) |
| Verifiable credentials for graduates and service members (legacy) | Rejected: education industry page; service-member records are military-adjacent (rule 11) |
| Claims and subrogation events between insurers (legacy) | Rejected: insurance industry page H3s |
| Provider credentialing | Rejected: healthcare industry page H3 "Provider credentialing and directory data" |
| SC 38-99 cybersecurity event records | Rejected as a lead: Augusta owns incident and breach notice records; kept as one rules row and FAQ 8 (audit trail clause only) |
| Scout Motors (Blythewood) | Rejected: plant not in production; no dated status on the company's own pages we could read; manufacturing records named only as context |
| University of South Carolina research | Rejected: Fort Collins owns research provenance |
| Fort Jackson / PGBA / Palmetto GBA federal programs | Rejected: defense and federal program work out of scope (rules 11, 22); named only as a boundary ("no defense, military, Medicare, TRICARE or other federal program work") without naming the installation or companies |
| **Third-party administrator record, premium received to claim paid** | **Chosen**: insurance carriers are Richland County's most concentrated large private industry (LQ 7.56, ~1 in 13 private jobs); the BCBS SC family includes a TPA for self-funded plans; S.C. Code 38-51-90/-100 states the record's purpose in its own words (fiduciary capacity, six permitted withdrawals, no claims from the fiduciary account, claims only as the insurer authorizes) (rule 41). Parties (insurer or plan sponsor, administrator, bank, auditors) and the lead rule appear on no other page |

## Differences from the closest pages

| | Insurance industry page | West Palm Beach | Augusta | **Columbia, SC** |
|---|---|---|---|---|
| Record | Trigger, claim, subrogation, ceded entries between carriers | Investor's fund commitment, capital call, distribution | Security incident from alert to notice | **Administrator's fiduciary account and claim authority trail** |
| Lead rule | State insurance law generally, NAIC #668, OFAC | Advisers Act custody rule | 45 CFR 164 breach; SEC Item 1.05 | **S.C. Code 38-51 (administrators)** |
| Parties | Carriers, MGAs, reinsurers, brokers | Family offices, trustees, fund administrators | Hospitals, IR firms, counsel | **Insurers or plan sponsors, TPAs, banks, auditors** |
