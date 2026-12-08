# 02 — Competitor Research

**Reviewed:** 8 December 2026. Queries: "healthcare data exchange blockchain", "blockchain health information exchange", "blockchain for healthcare data sharing development company", "blockchain patient consent management". No keyword-volume tool was connected (Ubersuggest needs re-authorization) and the search tool returned no People Also Ask panels, so this is an approximation of the SERP, not a measured Google top 10.

## Who ranks

| Query cluster | What ranks |
|---|---|
| "healthcare data exchange blockchain" / "blockchain health information exchange" | Mostly academic papers (JMIR, PMC reviews, AMIA proceedings), an ONC 2016 challenge paper, trade-press explainers |
| "blockchain for healthcare data sharing development company" | Agency/vendor pages (QArea, ScienceSoft, Abto Software) and listicles (SoluLab) |
| "blockchain patient consent management" | Academic prototypes; vendor blog posts |

The SERP is split between academic prototypes and thin vendor pages. None ties a ledger design to TEFCA, CMS-0057-F, the CMS Interoperability Framework or 2025–2026 rule changes, and several vendor pages imply health records on-chain.

## Pages assessed

| Page | Type | Strength | Weakness | PHI on-chain / "HIPAA-compliant blockchain" | Cites TEFCA / CMS / 2025–26 rules | Score /100 |
|---|---|---|---|---|---|---|
| [HealthChain, JMIR 2019](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6743266/) | Academic | FHIR plus proof of concept | 2019; prototype | Off-chain pointers | No | 55 |
| [PMC6068317 review (2018)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6068317/) | Academic review | Clear framing of patient-driven interoperability | 2018 | n/a | No | 45 |
| [PMC10935374](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10935374/) | Academic | Searchable HIE design | Theoretical | Hashes on-chain | No | 40 |
| [Promoting TEFCA with Blockchain, AMIA 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10785864/) | Academic | Only result tying blockchain to TEFCA | Proposal; pre-2025 rules | Off-chain | TEFCA yes, CMS no | 55 |
| [ONC 2016 challenge paper](https://www.healthit.gov/sites/default/files/7-29-poweringthephysician-patientrelationshipwithblockchainhealthit.pdf) | Government challenge paper | Authority | 2016 | PHI at source | No | 40 |
| [QArea healthcare blockchain](https://qarea.com/industries/healthcare/blockchain) | Vendor | Commercial intent | No healthcare evidence; unsupported "30%" claim | "align with HIPAA" | No | 30 |
| [ScienceSoft PHR blockchain](https://www.scnsoft.com/healthcare/blockchain-for-personal-health-records) | Vendor | Cost ranges; says blockchain alone cannot meet HIPAA | On/off-chain split unclear; only case is MedRec | "HIPAA-compliant way" | No | 55 |
| [Abto Software](https://www.abtosoftware.com/expertise/blockchain-development-healthcare) | Vendor | One named 2018 project | Implies EHR data on-chain; no FHIR | Implied on-chain | No | 30 |
| [SoluLab listicle](https://www.solulab.com/top-healthcare-blockchain-companies/) | Listicle | Names real companies | 2023 content titled "2026"; no sources; ranks itself first | Repeats vendor HIPAA claims | No | 25 |
| [Becker's: benefits of blockchain HIE](https://www.beckershospitalreview.com/healthcare-information-technology/three-benefits-of-blockchain-powered-health-data-exchange/) | Trade explainer | Trade brand | Shallow, old | n/a | No | 35 |

**Typical competitor page (median of the 10): ~40/100.** Vendor pages alone: ~30.

## Gaps this page fills

1. A plain statement of what a ledger does not do in exchange (move, map or match records) and the three jobs it can do (consent, locator, audit), mapped to existing exchange.
2. The CMS Interoperability Framework's record locator, consent and audit criteria (in effect July 2026) and CMS-0057-F opt-in/opt-out needs, as the current commercial reason for a shared consent and audit record.
3. A dated 2025–2026 change log: Security Rule NPRM and its delay, Part 172, HTI-4/HTI-5, information blocking enforcement, Part 2 compliance, Privacy Rule 15-day access, TEFCA growth, DSCSA small-dispenser extension.
4. A concrete "never on-chain" table (encrypted PHI, guessable hashes, reused IDs, facility type) and the Fabric purge / Besu privacy removal platform facts.
5. An honest deployment table: what lasted (administrative networks) and what stalled.
6. Information blocking exposure for consortia (the functional HIN/HIE definition), which no competitor covers.
7. A corrected consent contract, with the legacy page's own flawed code as the counter-example.
