# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/services.ts`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), `config/content-redirects.json`, and the keyword files of the healthcare, pharmaceutical, supply chain and healthcare data exchange packages.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/blockchain-development-healthcare` (registered) | One H3 "Medical device and manufacturing quality records" with two sentences, which **links to this URL** for the manufacturing detail. Head keyword "blockchain development for healthcare" | Not a twin. Hub page; its keyword file (03 §7) assigns "medical device UDI blockchain" to this URL |
| `/services/blockchain-development-pharmaceutical` (registered) | DSCSA, EPCIS, VRS, GMP batch records. Head keyword "pharmaceutical blockchain". Links here for "medical device UDI" | Different regulated product (drugs vs devices) and different law. Its must-not-target list (03 line 42) names this URL as owner of "medical device blockchain; UDI" |
| `/services/healthcare-data-exchange-blockchain` (registered) | Patient data exchange, FHIR, TEFCA | Different intent; its 03 assigns "medical device blockchain" here |
| `/industries/blockchain-development-supply-chain` (registered) | Cross-industry traceability hub (FSMA 204, DSCSA, UFLPA). No device-specific section | Hub; linked from Related. This page keeps "supply chain blockchain" off title/H1 |
| `/services/blockchain-development-healthcare` | Already marked for 301 to the healthcare hub (`config/content-redirects.json`); its package lists this URL as "Keep" | No conflict |
| `/case-studies/case-study-supply-chain-blockchain-pharma`, `case-study-manufacturing-supply-chain-blockchain` | Pharma and general manufacturing | Not linked (case study claims not reviewed for this page) |
| `/hire/top-blockchain-use-cases-healthcare` (`data/hire.js` listicle) | One list item "Medical Device Provenance (FDA UDI)" among ten healthcare use cases | Different intent (listicle of use cases). No conflict |
| `/howto/*`, `/process/*`, `/comparison/*`, `/cost/*` | No medical device slug | None |
| `config/content-redirects.json` | No entry for this URL | None |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain for medical device manufacturers, medical device blockchain, UDI blockchain, device recall traceability, SBOM records for cyber devices | **This page** |
| healthcare blockchain | Healthcare industry hub |
| pharmaceutical blockchain, DSCSA | Pharmaceutical service page |
| supply chain blockchain | Supply chain industry hub |
| healthcare data exchange | Data exchange service page |
| enterprise blockchain cost | Cost guide |

## Inbound links

Already live: `/industries/blockchain-development-healthcare` ("blockchain for medical device manufacturers"), `/services/blockchain-development-pharmaceutical` (Related list and metadata). The data exchange page references it in its metadata comment only.

Recommended (not applied): the supply chain hub could link "medical devices" to this page if it gains a device line (owner approval; edits another package).

## Duplicate entries

`data/services.ts` has one entry for this slug. `data/md-services.js` has two entries whose `url` is the legacy `/blockchain-medical-device-manufacturer/` (slugs `healthcare_token_burn` and `medical_insurance_nonprofit_campaign_p2e`, source markdown files that bundle several pages). The services.ts entry is shadowed by the content page once registered; none of these files was edited.
