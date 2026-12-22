# Research Report: Blockchain for Electronic Health Records

Market: United States. Date: 22 December 2026. Research was done before writing.

## 1. Keyword research

Keyword tool status: Ubersuggest is not connected in this environment (needs sign-in in claude.ai connector settings). Search volume, difficulty and CPC were **not measured** and are not estimated anywhere. Demand evidence is Google autocomplete (`hl=en&gl=us`), which shows only whether a phrase is a recorded query.

### Demand evidence (Google autocomplete, US, presence only)

| Candidate | Autocomplete | Intent | Owner on this site / decision |
|---|---|---|---|
| blockchain in healthcare | Confirmed (today, examples, diagram, pdf, ppt, market, industry) | Informational, broad | Owned by /industries/blockchain-development-healthcare (pillar). Not targeted |
| blockchain healthcare solutions | Confirmed (exact only) | Commercial | Pillar. Not targeted |
| healthcare blockchain interoperability / blockchain healthcare interoperability / blockchain interoperability healthcare | No suggestions | Informational | No evidence; used as secondary wording in H2s and FAQ |
| blockchain healthcare data exchange | No suggestions | Commercial | Head term of /services/healthcare-data-exchange-blockchain. Not targeted |
| healthcare data interoperability solutions | No suggestions | Commercial | Not targeted |
| **blockchain electronic health records** | **Confirmed, with many variants** ("blockchain based electronic health records", "...system", "using blockchain for electronic health records", "electronic health records and blockchain interoperability requirements a scoping review") | Informational / developer | **No page owns it. Selected as primary** |
| blockchain ehr / blockchain ehr system / blockchain based ehr | Confirmed | Informational | Secondary |
| blockchain ehr interoperability | No suggestions | Informational | The data-exchange service lists "blockchain EHR interoperability / integration services" as a commercial secondary; the blog uses the phrase only descriptively |
| blockchain medical records (project, health records, technology) | Confirmed | Informational | Secondary; FAQ "Can electronic health records be stored on a blockchain?" |
| blockchain patient data (management) | Confirmed | Informational | Supporting |
| fhir blockchain / blockchain and fhir | "fhir blockchain" confirmed | Developer | Supporting; reserved as primary for unwritten cluster #4 (FHIR blockchain integration), so used only as a supporting term |
| blockchain medical device / blockchain medical device data | No suggestions | — | Device section; service owns "blockchain for medical device manufacturers" |
| medical device data security | Redirects to "medical device cyber security…" | Informational | One sentence + FDA link only |
| blockchain pharmaceutical supply chain | Confirmed (many academic variants) | Informational | Owned by /services/blockchain-development-pharmaceutical ("pharmaceutical blockchain"); blog covers only the link from lot data to the patient record |
| pharmaceutical traceability blockchain | No suggestions | — | Not targeted |
| healthcare data integrity | Confirmed (mostly job titles) | Mixed/jobs | Weak; used descriptively |
| secure healthcare data exchange / healthcare interoperability architecture / blockchain vs health information exchange | No suggestions (architecture returns "architect" jobs) | — | Not targeted; "blockchain vs HIE" remains reserved for cluster #2 |
| interoperability in healthcare | Confirmed (examples, benefits, challenges) | Informational, broad | Not blockchain-specific; context only |

### Selected keywords

- **Primary:** blockchain electronic health records ("Blockchain for Electronic Health Records" in H1, title, slug, intro and FAQ).
  - Why: real demand with many variants, informational/developer intent that a blog can serve, a SERP of academic papers and agency pages with no practitioner guide, and no ClickMasters page targeting it. It avoids the head terms of the pillar and all three services.
- **Secondary:** blockchain EHR system, blockchain medical records, healthcare blockchain interoperability, FHIR Provenance, medical device data integrity, medication provenance / DSCSA product identifier, permissioned blockchain healthcare, HIPAA integrity safeguard.
- **Long-tail in H2/H3/FAQ:** can electronic health records be stored on a blockchain; how does blockchain improve healthcare data interoperability; does blockchain make an EHR HIPAA compliant; how can medical device data be verified with blockchain; how does pharmaceutical traceability connect to patient records; FHIR Provenance vs blockchain audit trail.
- **Entities:** EHR, HIE, TEFCA, MPI and `$match`, FHIR R4 DocumentReference / Provenance / Attachment.hash / Device.udiCarrier / DeviceMetric.calibration / Medication.batch.lotNumber, SMART on FHIR, UDI (DI/PI), GUDID, DSCSA product identifier (NDC + serial, lot, expiry), HIPAA 164.312(c), 164.526, Hyperledger Fabric private data collections and purge, HMAC/keyed fingerprints, SHA-1 retirement (NIST), canonicalization.

### WebSearch queries run (copied from the transcript)

- `blockchain electronic health records`
- `blockchain healthcare interoperability`
- `blockchain based EHR system architecture FHIR off-chain`
- `blockchain healthcare data exchange solutions development`
- `blockchain healthcare solutions development company`
- `IBM blockchain healthcare data exchange`
- `Hyperledger Fabric healthcare use case private data collections`
- `blockchain medical records interoperability FHIR provenance guide 2026`

## 2. Competitor matrix

Informational SERP (papers, reviews) and commercial SERP (agencies) are different sets of pages.

| Competitor and URL | Main topic | Intent | Covers | Strengths | Weaknesses / missing | Opportunity |
|---|---|---|---|---|---|---|
| [Han, Zhang, Vermund, PMC9739765](https://pmc.ncbi.nlm.nih.gov/articles/PMC9739765/) (2022) | Blockchain for EHRs, commentary | Informational/academic | MedRec, Ancile, OmniPHR, IoMT; privacy, interoperability, energy | Names real systems; honest about limits | No headings, no FHIR, no HIPAA, no identity matching, no pharma; PoW-era assumptions | Practitioner architecture with FHIR and US regulation |
| arXiv 2511.17464 and other prototypes (FHIRChain, WiraChain, PMC reviews) | Research frameworks | Academic | Off-chain encrypted FHIR, on-chain commitments | Correct off-chain pattern | Prototype-level; no device or medication data; no deployment guidance | Turn the pattern into an implementable design |
| [PixelPlex: blockchain healthcare app development](https://pixelplex.io/blog/blockchain-healthcare-app-development/) (Feb 2026) | App development guide | Commercial-informational | Use cases, comparison tables, budget, FAQ of 8 | Off-chain advice for large files; many tables | Says notes are "stamped onto the chain"; claims data "cannot" be deleted; FAQ overclaims HIPAA/GDPR; no FHIR resources; uncited costs and breach-price claims | Accurate deletion, HIPAA and FHIR treatment |
| [SoluLab: blockchain in healthcare](https://www.solulab.com/blockchain-in-healthcare/) | Service page | Commercial | Service list, features, stack table (HL7, FHIR, SMART) | Clear service structure | No architecture, no on/off-chain, unsourced metrics, unrelated logos | Architecture depth |
| [ScienceSoft: blockchain for personal health records](https://www.scnsoft.com/healthcare/blockchain-for-personal-health-records) | Service/explainer | Commercial | Use cases, architecture flow, tech list, costs | Honest "alone cannot provide… HIPAA" caveat | Misdescribes block linkage; "100% interoperability"; records appear on-ledger; no FHIR/DSCSA; outdated tech list | Correct ledger mechanics, FHIR, device and DSCSA |
| [IBM healthcare blockchain URL](https://www.ibm.com/blockchain/industries/healthcare) | Now serves a generic "What is blockchain?" explainer | Generic | Ledger basics | Authority | Not healthcare-specific any more; 2017 FDA/Watson material is dated | IBM no longer competes on this query |
| Oliver Wyman "Is blockchain the answer to healthcare interoperability?" (2018) | Opinion | Informational | — | Was a top result | Returns HTTP 410 | — |
| ONC blockchain challenge paper (healthit.gov 12-55) | Research | Informational | — | — | Returns HTTP 404 | — |
| AWS Public Sector blog on blockchain and healthcare interoperability | Vendor blog | Informational | — | — | Body not retrievable with the fetch tools (navigation only) | Not analysed |
| Microsoft (Azure blog, Grapevine pilot with IHE + Fabric) | Pilot announcement | Informational | Provenance with IHE standards | Shows provenance use | Old pilot announcement, no architecture detail | — |

Hyperledger: used as a technical source (Fabric private data and purge), not a competing article.

### Content gaps used

1. No competitor separates the EHR (system of record) from the ledger (evidence layer) clearly and consistently.
2. No competitor names FHIR resources or explains canonicalization, version chains for amendments, or the SHA-1 limit of `Attachment.hash`.
3. Device data: no competitor covers UDI-linked device identity, gateway signing or calibration history.
4. Medication: no competitor connects DSCSA product identifiers to administration records and recall lookup without sharing patient data.
5. Privacy: no competitor explains why plain hashes of PHI are risky, or how deletion works with an immutable ledger (Fabric purge, keyed fingerprints).
6. HIPAA: most overclaim; the article cites the exact integrity standard and states what it does not cover.

## 3. Site audit and cannibalization

- Pillar `/industries/blockchain-development-healthcare` keeps "blockchain development for healthcare" / "blockchain in healthcare".
- `/services/healthcare-data-exchange-blockchain` keeps "healthcare data exchange blockchain" and covers TEFCA/HIE fit, consent registries, record locators, audit anchoring, platforms and deletion. The blog links to it for those and does not repeat them.
- `/services/blockchain-medical-device-manufacturer` keeps "blockchain for medical device manufacturers" (UDI and recall tracing); `/services/blockchain-development-pharmaceutical` keeps "pharmaceutical blockchain" (DSCSA, GMP).
- Existing blogs: patient consent, break-glass, device traceability data validation, pharmaceutical traceability drill, Fabric governance — linked, not repeated.
- Supporting-cluster plan (`content/healthcare-data-exchange-blockchain-seo/12-supporting-blog-cluster.md`): this article is not on the list. It partly overlaps #5 ("can blockchain store medical records"), which it answers in one FAQ, and touches #4 (FHIR blockchain integration) only through Provenance. #2, #3, #4 and #6 remain available with their own primaries. #5 should be re-scoped or dropped (owner decision).

## 4. Angle

"What a blockchain EHR really is": records stay in EHRs; a permissioned ledger verifies the integrity, version and origin of records that cross organizations, extended to device-generated data and medication lot provenance, the two record types competitors ignore.

## 5. Second pass: multi-source keyword evidence (22 Dec 2026)

Sources: Google, Bing (DuckDuckGo returns the same list) and YouTube autocomplete, Stack Overflow question totals, and Google Trends relative interest (US, last 5 years, one comparison, 0–100). None of them gives search volume. Ubersuggest was unavailable.

| Keyword | Google AC | Bing AC | YouTube AC | Trends, last-12-month avg (5-year avg) |
|---|---|---|---|---|
| blockchain in healthcare (pillar term) | yes | yes | yes | 31.1 (14.6) |
| blockchain health records | yes | no | no | 1.8 (0.5) |
| blockchain ehr | yes | yes | no | 1.1 (0.2) |
| blockchain medical records | yes | yes | no | 0.7 (0.3) |
| blockchain electronic health records | yes | no | no | 0 (0) |
| blockchain for healthcare | yes | yes | no | — |
| fhir blockchain, blockchain patient data | yes | no | no | — |
| blockchain healthcare interoperability, blockchain ehr interoperability, blockchain healthcare data exchange | no | no | no | — |

**Change made:** the article now also uses "blockchain medical records" (intro of the first H2) and "blockchain health records" (first FAQ answer), which have more evidence than the exact primary. The primary, H1 and title are unchanged. "Blockchain for Electronic Health Records" already contains "health records", and a URL change was not justified. "Blockchain in healthcare" stays with the industry pillar.
