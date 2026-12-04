# 02 — Competitor Research

**Researched:** 4 December 2026. Pages read with a fetch tool; SERP make-up from a search API (result order is not a verified Google ranking; no SERP features such as People Also Ask or AI Overviews were visible). Word counts are estimates from extracted text. Schema could not be read through the fetch tool.

## 1. SERP make-up (7 queries)

| Query | What ranks | Agency service pages? | Freshness |
|---|---|---|---|
| blockchain development for legal | arXiv (blockLAW 2024), FindLaw explainers, Deloitte 2018, OneLegal blog, Toptal case study (blockchain mediation platform) | Almost none | Mostly 2016–2019 |
| blockchain for law firms | Bloomberg Law (2019 insight), Law Society of Scotland, FindLaw, Medium, Notarize blog, IBA, Lockton | None | 2016–2019 |
| blockchain in legal industry | Consensys use-case page, CIO, FindLaw, arXiv, Bloomberg Law, TechRadar; agency blogs (LeewayHertz, Debut, iFour, Webisoft) on variants | Blog posts only | Mixed |
| smart contract escrow law firm | Mintz 2019, Fasken 2019 (Canadian OpenLaw M&A escrow pilot), Frost Brown Todd software escrow app, lexDAO, Info-Tech note, academic papers | None | 2018–2019 |
| blockchain evidence admissibility | Frontiers in Blockchain 2024, U. Oregon, FindLaw 2016, NYLJ 2019, Purdue Global 2019, TRM Labs 2026, Skadden 2019 | None | Mixed; TRM current |
| DAO LLC legal structure | Bloomberg Law/EY 2023, Paradigm DAO entity matrix, a16z PDFs, Heritage, Stanford symposium | None | 2021–2023 |
| blockchain timestamping legal documents | Zoho Sign help (OpenTimestamps), USPTO patents, Wikipedia (trusted timestamping), Acronis | None | Mixed |

**Pattern:** head terms are owned by old editorial content; niche legal queries by law firms, academics, forensics vendors and VC legal papers; timestamping by e-signature vendors. No current (2025–2026), US-law-accurate page from a builder appears for any of the seven queries.

## 2. Pages analysed

Rubric used for competitors (/100): intent 15, depth 20, accuracy and sourcing 20, freshness 10, practical detail 15, trust 10, UX 10.

| # | Page | Type | Date | Words | Score |
|---|---|---|---|---|---|
| C1 | consensys.com/blockchain-use-cases/law | Protocol vendor | Undated | ~1,200 | 52 |
| C2 | ifourtechnolab.com — "Blockchain in the Legal sector: 12 ways" | Agency blog | 2022, upd. May 2025 | ~3,000 | 39 |
| C3 | pixelplex.io — "Blockchain in legal document management" | Agency blog | Feb 2021 | ~2,500 | 53 |
| C4 | pixelplex.io/work/legal | Agency case-study hub | Current | ~150 | 50 |
| C5 | ideausher.com — "Blockchain for lawyers: development and use cases" | Agency blog | Oct 2023 | ~2,300 | 60 |
| C6 | solulab.com/ai-web3-legal-consulting | Agency service (adjacent intent) | ©2026 | ~1,800 | 57 |
| C7 | blog.crypton.studio — legal services | Agency blog | Jun 2023 | ~700 | 40 |
| C8 | appinventiv.com — evolution of legal technology | Agency blog | "1 Dec 2026", stale content | ~1,300 | 33 |
| C9 | practicepanther.com / natlawreview.com — "10 ways blockchain will change legal" | Legal software blog | Nov 2018 | ~2,700 | 51 |
| C10 | Bloomberg Law — "Permanent verification" (Urban) | Legal press | Nov 2019 | ~1,050 | 56 |
| C11 | Purdue Global Law School — admissibility | Law school | Apr 2019 | ~1,100 | 54 |
| C12 | TRM Labs — "Building strong cases with blockchain evidence" | Forensics vendor | Feb 2026 | ~3,400 | **77** |
| C13 | Bloomberg Law/EY — "Right legal wrapper for a DAO" | Legal press | Jul 2023 | ~950 | 57 |

Could not be read: LeewayHertz legal page (404), Debut Infotech (403), ABA GP Solo 2024 (403), 101 Blockchains (403), A3logics (403), Aetsoft (404). Intellectsoft and Appinventiv have no dedicated legal blockchain page.

### C1. Consensys — Blockchain in the Legal Industry (52)

- H1 plus "Benefits" (7 question headings) and "Use cases" (10: e-signatures, IP, property rights, chain of custody, tokenization, DAOs, LAOs, regulatory compliance, M2M payments, arbitration).
- Sourcing: one Clio 2018 statistic; an unsourced "7–8 cents to sign a smart contract on Ethereum".
- Weaknesses: absolutes ("no room for misinterpretation"), no risks (bugs, keys, enforceability), no implementation, no costs. LAOs are a 2019–2020 concept.
- Score split: intent 10, depth 12, accuracy 10, freshness 3, practical 4, trust 7, UX 6.

### C2. iFour Technolab (39)

- Twelve H2 "ways" (efficiency, e-sign, records, evidence, property, cross-border).
- No statistics or sources; built on quotes attributed to non-legal sites. Claims blockchain "eliminates evidence tampering in the court".
- Score split: 9, 11, 6, 4, 2, 3, 4.

### C3. PixelPlex — legal document management (53)

- Strongest point: law-firm document management needs (matter-centric design, integrations, tagging, encryption).
- Statistics sourced but five or more years old (PwC law firm survey, 2019–2020 data). "Completely eliminates the risk of corruption"; ignores deletion and privacy duties. Promotes the vendor's own DocFlow.
- Score split: 8, 12, 11, 3, 6, 6, 7.

### C4. PixelPlex — legal case-study hub (50)

- Good positioning line ("records that hold up in a dispute") and real portfolio items (claims settlement, IP monitoring, notarization, Hyperledger document flow, Blockcerts).
- Thin; promised metrics not shown; does not explain what standard a record must meet in a dispute.
- Score split: 12, 5, 8, 8, 4, 7, 6.

### C5. Idea Usher (60) — best agency match for "development" intent

- Use cases (escrow, IP, proof of service, corporate filings, settlements, chain of custody, arbitration, crypto fees); examples; seven-step "how to start"; tech stack; 3 FAQs.
- Weaknesses: no sources; presents Agrello as current; archived or discontinued stack items (Hyperledger Composer, uPort); no US law, evidence rules, privilege or trust-account treatment; no costs.
- Score split: 12, 13, 9, 5, 10, 4, 7.

### C6. SoluLab — legal consulting for tokenization, AI and Web3 (57)

- Targets legal compliance for crypto projects, not technology for law firms (adjacent intent).
- Current regulatory vocabulary; 10 FAQs; process; no pricing; unsourced performance claims.
- Score split: 6, 11, 10, 9, 7, 6, 8.

### C7. Crypton Studio (40)

- ~700 words; names OpenLaw, DocFlow, Civic, WIPO PROOF and ChromaWay without status checks; "tamper-proof" absolutes; no sources.

### C8. Appinventiv (33)

- Legal-tech overview with a passing blockchain mention; forecasts for 2022 still in future tense under a December 2026 date.

### C9. PracticePanther / National Law Review (51)

- Broad and concrete (corporate filings in Delaware and Wyoming, Kleros, notarization, Accord Project, GLBC, land registries).
- 2018; many named platforms since defunct or changed; expired forecasts; "unhackable".

### C10. Bloomberg Law — "Permanent verification" (56)

- Correctly explains that hashes are fingerprints, not documents, as the privacy approach; ~30 links.
- 2019; "impossible to alter"; no costs or build guidance.

### C11. Purdue Global — admissibility (54)

- Hearsay (*Lizarraga-Tirado*), FRE 803(6), Vermont §1913, Arizona, Delaware §224.
- 2019; omits FRE 902(13)/(14) and Vermont's later amendments.

### C12. TRM Labs — blockchain evidence (77) — the bar for the evidence section

- Authentication, hearsay, reliability, chain of custody, FRE 702/Daubert, reporting standards, juries, defence challenges, 5 FAQs.
- Focus is crypto-tracing for prosecutors, not document integrity; FRE 902(13)/(14) only in the FAQ; unsourced self-claims.
- Score split: 7, 17, 15, 10, 12, 7, 9.

### C13. Bloomberg Law / EY — DAO legal wrapper (57)

- Wyoming DAO LLC, Dutch cooperative, foundation, LCA; cites *Sarcuni v. bZx*.
- 2023; no DUNA, Utah, Ooki or Lido.

## 3. Outdated platform references seen in competitors

| Platform | How competitors present it | Status (file 06) |
|---|---|---|
| OpenLaw | Live tool | Rebranded as Tribute Labs in 2021 |
| Clause | Live tool | IP and team acquired by DocuSign, closed 1 Jun 2021 |
| Agrello, Lexon, Integra Ledger | Live examples | Not verified; not named on our page |
| Global Legal Blockchain Consortium | Active standards body | No activity found after about 2019 |
| Hyperledger Composer, uPort | Recommended stack | Archived / discontinued |

## 4. Gaps this page can own

1. **Current US evidence rules:** FRE 902(13)/(14) (2017), Vermont §1913 as amended to 2024, Arizona, Tennessee and Illinois statutes; and the plain limit: anchoring proves existence and integrity, not truth.
2. **Honest limits:** wrong data in, oracles, key loss, contract bugs, immutability against deletion and confidentiality duties.
3. **Privilege-safe architecture:** hash-only anchoring, documents stay in the firm's DMS, public vs permissioned choice.
4. **Escrow with ethics guardrails:** trust-account opinions (NC, Nebraska, Ohio, Virginia, Maryland, DC), escrow licensing, who holds keys; no competitor covers this.
5. **Current DAO law:** Wyoming DAO LLC as amended, DUNA (2024, amended 2026), Utah, Tennessee, Vermont BBLLC; Ooki, bZx and Lido, described accurately as default or pleading-stage rulings.
6. **Costs, timelines and a delivery method:** no legal-vertical competitor publishes ranges.
7. **Integrations:** DMS, e-signature, practice management, e-discovery, trust accounting.
8. **Freshness:** dated facts and current status of named programs.
9. **A real buyer FAQ** (12 questions) with FAQPage schema.
10. **IP timestamps described correctly:** evidence of prior existence, not copyright or patent registration.

## 5. Scorecard summary

| Criterion (competitor rubric) | Best agency (Idea Usher) | Best overall (TRM Labs) | Live Clickmasters page |
|---|---|---|---|
| Intent (15) | 12 | 7 | 9 |
| Depth (20) | 13 | 17 | 3 |
| Accuracy & sourcing (20) | 9 | 15 | 5 |
| Freshness (10) | 5 | 10 | 2 |
| Practical (15) | 10 | 12 | 1 |
| Trust (10) | 4 | 7 | 3 |
| UX (10) | 7 | 9 | 5 |
| **Total** | **60** | **77** | **28** |

File 10 converts these into the house SEO rubric used across the industry packages.
