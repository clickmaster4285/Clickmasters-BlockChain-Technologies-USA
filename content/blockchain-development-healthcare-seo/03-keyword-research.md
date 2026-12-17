# 03 — Keyword Research

**Method:** SERP observation with a web search tool on 3 December 2026, competitor headings and FAQs (file 02), and the live page's own topics (file 01). **No search volumes, keyword difficulty or ranking positions are given anywhere in this package: no keyword tool was authorised** (the Ubersuggest connector needs authorisation in claude.ai connector settings). Intent labels are qualitative. Geographic relevance is US throughout.

## 1. Primary keyword

**blockchain development for healthcare**

- Exact match to the slug, the existing title and H1, and the page type (industry service page).
- Intent: commercial investigation. SERP mixes agency service pages and guides (file 02).
- Already used by the live title, so changing it would lose continuity for no gain.

## 2. Secondary keywords (commercial)

| Keyword | Intent | Business relevance | Placement |
|---|---|---|---|
| healthcare blockchain development company | Commercial / transactional | High | Comparison H2, CTA, FAQ 1 |
| healthcare blockchain solutions | Commercial investigation | High | Use cases H2, intro |
| blockchain in healthcare development services | Commercial | High | Intro, related services |
| HIPAA compliant blockchain | Informational → commercial | High (compliance concern decides vendor choice) | FAQ 4, HIPAA H3 |
| blockchain for patient consent management | Commercial investigation | High | Consent use case H3, FAQ 3 |
| clinical trial blockchain / blockchain for clinical trial data integrity | Commercial investigation | Medium-high | Trial use case H3, FAQ 7 |

## 3. Supporting / long-tail keywords

| Keyword | Intent | Section |
|---|---|---|
| can PHI be stored on a blockchain | Informational | FAQ 3, failure mode 1 |
| blockchain right to amend HIPAA / immutability HIPAA | Informational | H3 "How immutability fits HIPAA's right to amend", FAQ 5 |
| blockchain 21 CFR Part 11 | Informational | FDA H3, FAQ 7 |
| TEFCA blockchain / does TEFCA use blockchain | Informational | Cures Act H3, FAQ 8 |
| blockchain EHR integration FHIR | Commercial investigation | Data standards H2, FAQ 9 |
| healthcare blockchain business associate agreement | Informational | HIPAA H3, FAQ 10 |
| permissioned vs public blockchain healthcare | Commercial investigation | Platform H2, FAQ 6 |
| healthcare blockchain cost | Commercial | Cost H2, FAQ 1 |
| provider credentialing blockchain | Commercial investigation | Credentialing H3 |
| pharmaceutical chargeback blockchain | Commercial investigation | Chargebacks H3 |
| why healthcare blockchain projects fail | Informational | Failure modes H2, FAQ 12 |

## 4. Semantic terms used naturally

protected health information (PHI), covered entity, business associate, Security Rule, Privacy Rule, consent registry, record locator, FHIR R4, HL7 v2, X12, USCDI, TEFCA, QHIN, information blocking, ASTP/ONC, 42 CFR Part 2, 21 CFR Part 11, ICH E6(R3), EDC, eTMF, DSCSA, permissioned ledger, Hyperledger Fabric, keyed hash, pseudonymous identifier, audit trail, provider directory, prior authorization, chargebacks.

## 5. Question set (inferred, mapped to FAQs)

People Also Ask boxes were not visible to the tool, so these questions are inferred from competitor FAQs, the live FAQs and the compliance long tail (labelled "inferred").

| Question | FAQ |
|---|---|
| How much does healthcare blockchain development cost? | Q1 |
| How long does it take? | Q2 |
| Can PHI be stored on a blockchain? (live FAQ) | Q3 |
| Is blockchain HIPAA compliant? (live FAQ) | Q4 |
| How does immutability work with the right to amend? | Q5 |
| Permissioned or public blockchain for healthcare? | Q6 |
| Does blockchain meet Part 11? | Q7 |
| Does TEFCA or the Cures Act require blockchain? | Q8 |
| How does it connect to an EHR? | Q9 |
| Do node operators need BAAs? | Q10 |
| Can blockchain help with DSCSA? | Q11 |
| Why did healthcare blockchain consortia stall? | Q12 |

## 6. Placement map

| Element | Primary keyword | Secondary / supporting |
|---|---|---|
| SEO title | "Blockchain Development for Healthcare" | — |
| Meta description | Opens with the primary keyword | consent registries, audit trails, clinical trial records, PHI, HIPAA, Part 11 |
| H1 | "Blockchain Development for Healthcare: Consent, Records and Trials" | consent, records, trials |
| Featured answer (first 60 words) | "Blockchain development for healthcare is…" | permissioned ledger, PHI |
| First H2 | "What Blockchain Development for Healthcare Covers" | — |
| Other H2s | "Healthcare Blockchain" in 2 H2s | platform, regulation, cost, fit |
| FAQ Q1 | "blockchain development for healthcare cost" | — |
| Image alts | "healthcare blockchain" in each | on-chain/off-chain, platform, regulation |

Exact-match primary keyword appears in title, meta, H1, definition, first H2 and FAQ 1: six placements in ~5,800 words, with no stuffing.

## 7. Keywords deliberately not targeted here

| Keyword | Owner |
|---|---|
| DSCSA blockchain, pharmaceutical traceability | `/industries/blockchain-development-supply-chain` |
| healthcare data exchange TEFCA blockchain (service intent) | `/services/healthcare-data-exchange-blockchain` |
| GMP / CMC blockchain, pharma manufacturing data integrity | `/services/blockchain-development-pharmaceutical` |
| medical device UDI blockchain | `/services/blockchain-medical-device-manufacturer` |
| insurance claims blockchain, parametric insurance | `/industries/blockchain-development-insurance` |
| health data token, healthcare tokenomics | Not targeted (no verified offering; see file 05 on `/services/healthcare-token-burn-mechanisms`) |
