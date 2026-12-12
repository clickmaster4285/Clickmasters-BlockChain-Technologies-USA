# 02 — Competitor Research (v2, 12 December 2026)

Replaces the 8 December version, which scored 10 generic SERP results but did not review named providers. This version covers the four reference sites in the brief, the other market participants it names, and the agency pages that rank for the commercial queries. All pages were fetched on 12 December 2026. Statuses are what the pages showed that day; nothing below is copied into the page.

## 1. SERP picture (US, 12 Dec 2026)

| Query | What ranks | Page types |
|---|---|---|
| healthcare data exchange blockchain development | NIH/PMC papers (FHIRChain 2018, layered HIE architecture), an ONC 2016 ideation-challenge PDF, JMIR papers, a Microsoft Azure blog (Hyperledger Fabric provenance pilot) | Academic and old vendor content; no service page in the top results |
| healthcare blockchain development company services | Clutch directory (many pages), Mobisoft, Abto Software, QArea, Webisoft, SoluLab, PixelPlex, Redwerk | Agency service pages and listicles |
| blockchain healthcare interoperability FHIR consent management | WiraChain (2026 paper), FHIRChain, OpenPharma "Blockchain on FHIR", FHIRBlocks (Equideum, Azure Marketplace), an Ankara thesis | Papers plus one marketplace listing |
| healthcare blockchain solutions patient consent audit trail | arXiv prototypes (Ethereum consent platform 2025, treatment-team consent 2024), NSF-funded PHI consent framework | Research prototypes only |
| can blockchain store medical records | PMC papers, IEEE Computer Society piece, USPTO NFT-health-data patents | Informational, academic |
| blockchain vs health information exchange HIE | PMC/JMIR studies (patient and physician perspectives), Taylor & Francis chapter | Informational, academic |
| blockchain patient consent management explained | arXiv, PMC, a USPTO patent, TCD and TU Delft theses | Academic |
| HIPAA considerations blockchain healthcare applications | PMC, arXiv, Healthcare IT News (2017), Bloomberg Law, a vendor Medium post | Mixed, mostly dated |
| Hyperledger Fabric healthcare data exchange | JMIR 2020 prototype, AWS Public Sector blog (Fabric 1.4.1 private data), Azure blog, theses | Prototypes and old vendor blogs |
| blockchain EHR interoperability benefits and limitations | PMC systematic and scoping reviews (2019–2024), BMJ Health Informatics | Reviews |

**Takeaway:** the commercial query is served by thin agency pages; every informational query is served by research papers that are often five or more years old. No page in these results explains, for a US buyer, how a ledger works beside FHIR, HIEs, TEFCA and the 2027 CMS APIs. That is the gap this page fills.

## 2. Named market participants

| Organization | Type | Status (12 Dec 2026) | Positioning | Blockchain? | Consent | Identity / locator | Audit | Proof shown |
|---|---|---|---|---|---|---|---|---|
| HDX (hdxt.io) | Blockchain health data marketplace | Active site (© 2026), demo offered | "The Federated Marketplace for Health Data Exchange" | Yes: on-chain AccessGrant contracts on Solana (Anchor) | No patient consent model; access grants between buyers and sellers | Yes: "PersonaLink" HMAC tokens in Vault, Bloom-filter matching; a Discover step | On-chain grants | No named customers; Oracle Health integration described as working |
| BurstIQ (LifeGraph) | Blockchain + knowledge-graph data platform | Homepage now leads with "agentic AI"; last product news we found is June 2025 (AWS Marketplace) | Data management, "privacy-first AI-ready" | Historically yes; current homepage did not render enough to confirm | Claimed (vendor) | Not shown | Not shown | Not shown on fetch |
| Guardtime | KSI blockchain (Estonia e-health integrity, 2016) | guardtime.com did not resolve on 12 Dec 2026; no 2025–2026 Estonia status found | Integrity/timestamping | Yes (KSI) | No | No | Yes (integrity of logs) | 2016 announcements only |
| Patientory | Consumer health app + token | Active; site does not describe blockchain technically, links a $PTOY token | "One Identity. A Healthier Tomorrow." | Token only on the pages read | Not described | Brand claim only | Not described | Unsourced stats ("22% higher medication adherence") |
| Chronicled / MediLedger | Pharma trading-partner network | Active (© 2026) | Contract pricing and eligibility to reduce chargeback errors | Yes ("secure and compliant blockchain") | Not applicable | Not applicable | Not described | Named testimonials and logos (J&J, Premier, Cencora, Cardinal Health) |
| Avaneer Health | Payer–provider network | Active (© 2026) | "Simplifying the Business of Healthcare"; Coverage Direct | No mention of blockchain on home or security pages | Not explicit | "privacy preserving demographic hashing" | "logged, and auditable" | Logos (Aetna, CVS Health, Cleveland Clinic, Elevance…); SOC 2 Type 1 |
| Health Gorilla | QHIN and interoperability platform | Active | "national network, infrastructure, and APIs" | No | Not in text read | MPI and Record Locator Service | "every access logged" | HITRUST r2, SOC 2 Type 2; dual QHIN/QHIO in California |
| Redox | Integration platform | Active | "Your foundation for AI-ready healthcare data" | No | Not in text read | Not in text read | Not in text read | 12,200+ connected orgs, HITRUST, SOC 2 Type 2 |
| Rhapsody | Interface engine and EMPI | Active | "Agent-ready interoperability" | No | Not in text read | Identity EMPI | Not in text read | Best in KLAS claims; CyncHealth case |
| Particle Health | Record-retrieval API over national networks | Active | "TEFCA in a Box" | No | Not in text read | Proprietary RLS and universal identifier | Audit APIs | 320M+ records claim; named testimonials |
| 1upHealth | Payer FHIR data platform | Active | "Healthcare's Modern Data Platform" | No | "View and manage member consent" | Identity resolution before FHIR mapping | Governance "access, consent, lineage, and auditing" | HITRUST r2, Aetna/CVS quote |

**Direct blockchain platforms** (HDX, BurstIQ, Guardtime, Chronicled) and **conventional interoperability providers** (Health Gorilla, Redox, Rhapsody, Particle, 1upHealth, Avaneer) are not offering the same thing. The second group is what most buyers actually need, and it shapes what a ledger has to add to be worth paying for: shared consent and audit facts across organizations that do not trust one operator. Avaneer, which launched in 2022 described as built on blockchain, no longer mentions it.

## 3. Agency service pages (commercial SERP)

| Page | H1 | Depth | FHIR / TEFCA | PHI handling | Compliance language | Proof | FAQ |
|---|---|---|---|---|---|---|---|
| Abto Software | "Blockchain solutions development for Healthcare" (~800 words) | Low | None | "Encryption and permanent storage of device generated health data"; EHRs listed as a blockchain use case | "We understand and follow every government's regulatory mandate" | Medikit (Ukraine, 2018), Clutch badge | None |
| QArea | "Blockchain Healthcare App Development" (~1,250 words) | Low–medium | None | IPFS/Filecoin for "medical data storage"; "every record is encrypted" | "All solutions align with HIPAA, GDPR, and MDR requirements" | Non-healthcare projects and testimonials | 5 generic questions |
| PixelPlex (blog, Feb 2026) | "A Masterclass in Blockchain Healthcare App Development" (~2,700 words) | Medium | None | Advises off-chain imaging with hashes on-chain, but also "every time a doctor adds a note, it gets stamped onto the chain" | Architecture "meets all local and international medical regulations" | MediLedger, BurstIQ, Guardtime, Patientory (own client) | 8 questions incl. MRI storage, HIPAA, budget |
| Webisoft | Generic "Blockchain" services index | None for healthcare | None | None | None | None | None |
| Mobisoft | Redirected to a contact page (302) | — | — | — | — | — | — |
| SoluLab | Title only rendered | — | — | — | — | — | — |

**Recurring headings:** "use cases" lists (EHR, clinical trials, insurance claims, drug supply chain), "benefits of blockchain in healthcare", "blockchain vs traditional", "our process", "technologies we use", "why choose us".
**Recurring FAQs:** what is blockchain healthcare development; is it HIPAA compliant; can it integrate with EHRs; how much does it cost; can large files be stored on-chain.

## 4. What competitors explain better than our v1 page

- **Interoperability vendors** state who they serve and what the buyer gets in the first screen (Health Gorilla's "seven steps", Particle's LOCATE / VERIFY / ENRICH, Redox's connect / prepare / activate). Our v1 opening led with a definition, not with services and audiences.
- **HDX** explains identity resolution concretely (keyed tokens, matching thresholds). Our v1 page said "keyed pseudonym" but not where matching happens in the request flow.
- **Agencies** give a services list and a process with named stages; our v1 page had steps but no deliverables per stage and no named method.

## 5. What the market omits or gets wrong

1. **FHIR, HL7 and TEFCA:** no agency page mentions them. Only Health Gorilla and Particle position around TEFCA, and neither discusses ledgers.
2. **Consent as a defined model:** scope, purpose, status, expiry, version, revocation and who may record what. Nobody defines it; HDX's "access grants" are commercial, not patient consent.
3. **What a record locator does and does not grant**, and why location data is itself sensitive.
4. **What audit anchoring proves and does not prove.**
5. **On-chain/off-chain map:** only PixelPlex gives one example, and contradicts it. Nobody explains that Solidity `private` does not hide data from node operators, or why encrypted PHI and plain hashes are unsafe.
6. **Compliance:** QArea, PixelPlex, HDX ("Healthcare-compliant") and Avaneer ("HIPAA-compliant" network activity) make blanket compliance claims; none separates law from engineering practice.
7. **Deployment status:** agencies present Guardtime/Estonia and BurstIQ as current success stories without dates or status.
8. **When not to build:** no competitor says when a ledger is the wrong tool.

## 6. Clickmasters differentiation (applied in v2)

- Lead with services, audiences and the first-call agenda (gap 4.1).
- A nine-step request flow with a new reference-architecture diagram showing where matching, consent, authorization, exchange, logging and anchoring happen (gaps 4.2, 5.3, 5.4).
- A defined consent model and a versioned, compiled contract sketch (gap 5.2).
- "Proves / does not prove" for anchoring (gap 5.4).
- A two-sided on-chain/off-chain table and node-visibility explanation (gap 5.5).
- Law vs engineering recommendation separated in the HIPAA section; no compliance claims (gap 5.6).
- A deployments table with a "Stage" column: production, pilot, prototype, historical, vendor-reported (gap 5.7).
- "When Blockchain Is Not the Right Solution" kept prominent and expanded (gap 5.8).
- A named method (LEDGER) with deliverables per stage, and a comparison table against both agencies and interoperability platforms.

Competitor names are not used on the page except where a deployment is a public fact (MediLedger, Avaneer, Synaptic, Guardtime/Estonia, Change Healthcare).
