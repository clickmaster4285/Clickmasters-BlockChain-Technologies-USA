# 12 — Supporting Blog Cluster (proposal, 12 December 2026)

**Status: proposal only. No article was created.** The brief says not to publish until research and strategy are complete for each article; each needs its own competitor review and keyword file (per the site's standing rule) before writing.

## Method and limits

- **Demand:** search volume is unavailable (no keyword tool or GSC data connected). Demand is judged by whether the query returns a SERP at all and what kind of page answers it.
- **SERP:** queries run on 12 Dec 2026 (file 02 §1). For every topic tested, the top results were academic papers, patents or old vendor blogs. That is a content gap: practitioner guides for US buyers are missing.
- **Cannibalization:** checked against this page, the pillar `/industries/blockchain-development-healthcare`, `/comparison/on-chain-vs-off-chain-storage`, `/case-studies/case-study-clinical-trial-blockchain`, `/services/hyperledger-fabric-network-setup`, `/technologies/hyperledger-development`, `data/blogs.ts` and `md/BlogUrls.md`. No healthcare blog exists today.

## Recommended articles (priority order)

| # | Working title | Primary keyword (distinct) | Intent | SERP seen | Overlap risk and decision | Link to this page |
|---|---|---|---|---|---|---|
| 1 | Blockchain-Based Patient Consent Management, Explained | patient consent management blockchain | Informational / developer | arXiv/PMC prototypes, theses, a patent | Overlaps this page's consent H3. **Write**, but go deeper on consent vocabularies (FHIR Consent, Part 2, purpose codes), revocation, emergency access and multi-member conflicts; keep build/service intent here | "shared consent registry we build for HIEs and health networks" |
| 2 | Healthcare Blockchain vs Traditional Health Information Exchange | blockchain vs health information exchange | Informational | PMC/JMIR studies, a book chapter | Low: this page has a layer table only. **Write** | "where a ledger sits beside an HIE" |
| 3 | Healthcare Audit Trails With Merkle Trees and Ledger Anchoring | healthcare audit trail blockchain | Informational / technical | Not tested separately; anchoring is absent from competitor pages | Overlaps the audit H3. **Write** with batching, proof formats, verification walk-through, what it proves | "tamper-evident audit anchoring service" |
| 4 | How FHIR APIs Work With Permissioned Blockchain Networks | FHIR blockchain integration | Developer | FHIRChain, WiraChain papers | Overlaps FHIR H3/gateways. **Write** as a technical guide: Consent/Provenance/AuditEvent mapping, gateway patterns, SMART on FHIR auth | "FHIR integration gateways" |
| 5 | Can Medical Records Be Stored on a Blockchain? | can blockchain store medical records | Informational | PMC papers, IEEE, USPTO patents | **Covered, do not write (22 Dec 2026).** `/blogs/blockchain-electronic-health-records` answers it (FAQ "Can electronic health records be stored on a blockchain?" plus the on-chain vs off-chain table); a separate article would compete with it | Already linked: this page's Related list links the EHR blog |
| 6 | Blockchain Record Locators and Patient Data Discovery | blockchain record locator service | Informational | Not tested | Low. **Write after #1–#4**; tie to CMS Interoperability Framework criteria | "record locator services" |
| 7 | HIPAA Considerations for Blockchain Healthcare Applications | HIPAA blockchain | Informational | PMC, arXiv, Healthcare IT News 2017, Bloomberg Law | **High overlap** with the pillar's HIPAA H3 and FAQ "Is blockchain HIPAA compliant?". **Hold**: only write if GSC shows the pillar ranking poorly for it; needs counsel review | — |
| 8 | Blockchain for EHR Interoperability: Benefits and Limitations | blockchain EHR interoperability | Informational | PMC systematic and scoping reviews | Medium overlap with #2. **Merge into #2** | — |
| 9 | Healthcare Blockchain Architecture: A Technical Guide | healthcare blockchain architecture | Informational | Not tested | **High overlap** with this page and the pillar's reference architecture. **Do not write** | — |
| 10 | Hyperledger Fabric for Healthcare Data Exchange | hyperledger fabric healthcare | Developer | JMIR prototype, AWS 2019 blog (Fabric 1.4.1), Azure blog | Overlaps `/technologies/hyperledger-development` and Fabric setup. **Optional**; write only as a Fabric 2.5/3.x-specific guide (private data collections, purge, channels per consent domain) | "Fabric-based consent registry" |
| 11 | Blockchain in Healthcare Data Exchange: Architecture and Real-World Use Cases | blockchain healthcare data sharing examples | Informational | Not tested | **High overlap** with this page's deployments table and the pillar. **Do not write**; expand the deployments table instead if needed | — |
| 12 | On-Chain vs Off-Chain Storage for Healthcare Data | (same as #5 / existing comparison) | Informational | — | Duplicates #5 (now covered by `/blogs/blockchain-electronic-health-records`) and `/comparison/on-chain-vs-off-chain-storage`. **Do not write** | — |

**Recommended first wave:** #1, #2, #3, #4 (#5 is covered by `/blogs/blockchain-electronic-health-records`, 22 Dec 2026). Then #6, then #10 if Fabric demand shows in GSC.

## Outlines (first wave)

### 1. Blockchain-Based Patient Consent Management, Explained
H2 What "consent" means in US health data exchange (HIPAA TPO vs authorization, Part 2, state law) · H2 The consent record: scope, purpose, status, expiry, version · H2 Recording consent state vs storing the signed form · H2 How a shared registry works across organizations · H2 Revocation and emergency access · H2 Conflicts between members · H2 FHIR Consent mapping · H2 Privacy limits: pseudonyms, node visibility · H2 When a central consent service is better · FAQ.

### 2. Healthcare Blockchain vs Traditional Health Information Exchange
H2 How HIEs work (centralized, federated, hybrid) · H2 TEFCA and QHINs · H2 What a ledger changes and what it does not · H2 Side-by-side table (governance, trust, record location, consent, audit, cost, maturity) · H2 Evidence: deployments and stalled pilots · H2 Choosing: decision checklist · FAQ.

### 3. Healthcare Audit Trails With Merkle Trees and Ledger Anchoring
H2 Why audit logs need integrity (Security Rule 164.312(b), (c)) · H2 Merkle trees in plain language · H2 Batching and anchoring frequency · H2 Verifying a log extract (worked example with synthetic data) · H2 What anchoring proves and does not prove · H2 Permissioned vs public anchoring · H2 Operating it: keys, retention, incident response · FAQ.

### 4. How FHIR APIs Work With Permissioned Blockchain Networks
H2 FHIR R4 basics for ledger designers · H2 Consent, Provenance and AuditEvent resources · H2 Gateway pattern: check before release, log after · H2 SMART on FHIR and member identity · H2 Mapping ledger entries to FHIR (tables) · H2 Performance and failure handling (ledger unavailable = deny or fall back?) · H2 Testing with synthetic patients · FAQ.

### 5. Can Medical Records Be Stored on a Blockchain? (covered by /blogs/blockchain-electronic-health-records; do not write)
H2 Short answer · H2 Technical reasons (size, replication, immutability) · H2 Legal reasons (HIPAA disposal, encrypted ePHI guidance, state deletion rights) · H2 What does go on-chain instead · H2 Patterns that look safe but are not (plain hashes, encrypted blobs, IPFS) · H2 Examples · FAQ.

## How the cluster supports this page

Each article answers one informational query in depth and links to this page with a descriptive, non-exact anchor from a relevant paragraph. This page will add one link to each article from the matching section once it exists (consent H3 → #1, layer table → #2, audit H3 → #3, FHIR gateways H3 → #4, on-chain H2 → #5). The pillar keeps its broad healthcare intent; articles link to it only where use-case breadth is relevant.
