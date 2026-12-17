# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Field | Value | Check |
|---|---|---|
| Title | Pharmaceutical Blockchain for DSCSA & GMP \| Clickmasters | 56 chars, 544px (limit 60 chars / 561px, `scripts/check-titles.cjs` glyph table). New override in `config/title-overrides-2026.ts` (there was none). Rejected: "Blockchain for Pharmaceutical Companies: DSCSA \| Clickmasters" (61 chars, 586px), "Pharmaceutical Blockchain: DSCSA & Batch Data \| Clickmasters" (574px) |
| Meta description | Pharmaceutical blockchain development for DSCSA: package-level tracing, product verification, saleable returns, suspect product records and GMP data. | 149 chars (validator limit 155); in `config/description-overrides.ts` and `pages.mjs` meta |
| H1 | Pharmaceutical Blockchain Development: DSCSA Tracing, Product Verification and GMP Records | 90 chars; primary keyword first |
| URL | /services/blockchain-development-pharmaceutical | Unchanged |
| OG | og-blockchain-development-pharmaceutical.webp, 1200×630 | Replaces the site-wide fallback |

## 2. Heading tree

- H1 Pharmaceutical Blockchain Development: DSCSA Tracing, Product Verification and GMP Records
  - H2 What Pharmaceutical Blockchain Covers
  - H2 DSCSA Dates and Who They Apply To
  - H2 What DSCSA Requires at the Package Level
  - H2 EPCIS Exchange First: What a Ledger Adds and What It Doesn't
  - H2 Product Verification, the VRS and Saleable Returns
  - H2 Suspect and Illegitimate Product Investigations
  - H2 GMP Batch Records and Data Integrity
  - H2 Clinical Trial Supply
  - H2 Cold Chain Records
  - H2 Reference Architecture: What Goes On-Chain and What Stays Off-Chain
  - H2 How an Engagement Works
  - H2 Cost and Timeline
  - H2 When Blockchain Is Not the Right Fit
  - H2 Related
  - H2 FAQ (11 × H3)
  - H2 Plan Your DSCSA Records Project

## 3. Snippet targets

| Target | Block |
|---|---|
| "does DSCSA require blockchain" | Hero short version; FAQ 1 |
| "DSCSA small dispenser exemption 2027" / "DSCSA exemption dates" | Dates table (last row); FAQ 2 |
| "EPCIS vs blockchain" | EPCIS H2 bullets; FAQ 3 |
| "VRS blockchain" | Verification H2; FAQ 4 |
| "DSCSA illegitimate product 24 hours" | Investigations H2 list; FAQ 5 |
| "do 3PLs have DSCSA requirements" | 3PL paragraph; FAQ 6 |
| "blockchain ALCOA data integrity" | ALCOA table; FAQ 7 |

## 4. Internal links (body: 19 destinations + 1 anchor)

| Destination | Anchor | Role |
|---|---|---|
| /industries/blockchain-development-supply-chain (×3) | blockchain development for supply chain | **Hub** (traceability) |
| /industries/blockchain-development-healthcare (×3) | Blockchain development for healthcare / healthcare | **Hub** (healthcare) |
| /services/healthcare-data-exchange-blockchain | Healthcare data exchange blockchain | Lateral |
| /services/blockchain-medical-device-manufacturer | Blockchain for medical device manufacturers | Lateral |
| /services/blockchain-development-food-safety | Blockchain for food safety | Lateral |
| /case-studies/case-study-clinical-trial-blockchain | illustrative clinical trial case study | Evidence (labelled illustrative) |
| /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Lateral (general) |
| /technologies/hyperledger-development | Hyperledger development | Depth |
| /comparison/hyperledger-fabric-vs-ethereum | Hyperledger Fabric vs Ethereum | Depth |
| /comparison/blockchain-vs-traditional-database | blockchain vs a traditional database | Fit check |
| /process/enterprise-blockchain-governance | enterprise blockchain governance | Process |
| /process/crypto-wallet-key-management | crypto wallet key management | Process |
| /process/smart-contract-audit-process | Smart contract audit process | Process |
| /services/blockchain-post-launch-support | blockchain maintenance and support | Process |
| /cost/enterprise-blockchain-cost | enterprise blockchain cost guide | Cost owner |
| /partners/partners-blockchain-legal-counsel, /partners/partners-trail-of-bits, /partners/partners-certora | Cooley LLP, Trail of Bits, Certora | Trust |
| /contact (×2) | Book a Free Strategy Call | Conversion |
| `#dscsa-dates-and-who-they-apply-to` | See the DSCSA dates and who they apply to | Hero jump link |

Every destination exists in `data/content-pages/paths.json` or the legacy data files (`services.ts`, `process.js`, `comparisons.js`, `technology.js`, `costs.ts`, `partners.js`); the anchor exists in the generated JSON. `/case-studies/case-study-supply-chain-blockchain-pharma` is deliberately not linked (file 05 §5.2). Rendered-page link status was not checked (file 10 §2).

## 5. External citations

21 unique external URLs (FDA ×10 incl. 5 PDFs, Cornell LII statute ×2 and CFR ×6, GS1, PDG, NABP, AWS), dated in context (file 06).

## 6. Inbound links and nav (recommended, not applied)

| From | Anchor | Where |
|---|---|---|
| /industries/blockchain-development-supply-chain | pharmaceutical blockchain | Change the existing anchor "blockchain for pharmaceutical manufacturers" (DSCSA use-case H3) to "pharmaceutical blockchain"; also link "DSCSA" in its regulatory H3 and FAQ to this page |
| /industries/blockchain-development-healthcare | DSCSA tracing and verification records | In the "Drug supply chain records under DSCSA" H3 and FAQ, which currently send DSCSA readers only to the supply chain page |
| /case-studies/case-study-supply-chain-blockchain-pharma | pharmaceutical blockchain | Related list, once its framing is settled |
| /services/blockchain-medical-device-manufacturer | pharmaceutical blockchain (DSCSA) | When it gets its package, replacing "DSCSA" in its title |

Nav: optional entry under Who We Serve beside "Healthcare" ("Pharmaceutical" → this URL). Do not add the hubs' head terms to this page.

## 7. Schema

Emitted by the content-page template: Service, BreadcrumbList (Home › Services › Pharmaceutical Blockchain), FAQPage with 11 Q&As (from the generated JSON; render not checked). `paths.json` includes this path, so the URL-derived BreadcrumbList is skipped (single BreadcrumbList), as for other registered pages.
