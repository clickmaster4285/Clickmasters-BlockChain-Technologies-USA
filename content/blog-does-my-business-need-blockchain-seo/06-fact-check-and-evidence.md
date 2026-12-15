# 06 — Fact-check and evidence

Checked 15 December 2026. Full notes appended.

| Claim | Source | Status |
|---|---|---|
| "investigate it and use it if it is appropriate – not because it is new" | NIST IR 8202 p.44 | Verified (quote) |
| NIST suitability signals; "tamper evident and tamper resistant"; warning against "we want to use blockchain somewhere" | NIST IR 8202 | Verified |
| DHS flowchart reproduced in NIST IR 8202 | NIST IR 8202 Fig. 6 | Verified (figure exists; boxes not quoted) |
| Wüst & Gervais decision flow | IACR ePrint 2017/375 | Paraphrased only (PDF blocked; flow from secondary write-ups) |
| ACT-IAC: 13 questions; negative weights for "other technologies", "existing system… trusted source of the truth", high performance | ACT-IAC Playbook phase 1 | Verified (quoted fragments) |
| EDPB Guidelines 02/2025 v2.0 adopted July 2026; not advisable to store personal data on-chain (clear, encrypted or hashed); technical impossibility no excuse; document necessity and alternatives | EDPB PDF | Verified |
| Fabric v2.5 added purge of private data history keeping a hash | Fabric docs (whatsnew 2.5) | Verified |
| Besu node/account permissioning | Besu docs | Verified |
| Gas fees on Ethereum | ethereum.org | Verified |
| TradeLens discontinued; "full global industry collaboration has not been achieved"; commercial viability | Maersk, 29 Nov 2022 | Verified (quote) |
| we.trade closed 2022 over shareholder financing | GTR | Verified |
| Contour shut down 2023 after bank shareholders withdrew funding | GTR | Verified |
| ASX CHESS paused Nov 2022; A$245–255m pre-tax write-off; "significant technology, governance and delivery challenges" | iTnews | Verified |
| Hurdles: technical-to-business value gaps, collaboration complexity, regulatory challenges | Zhang et al. 2024, TFSC 208 | Verified (paper highlights) |

**Not used:** Gartner 2018 adoption percentages (dated, second-hand), any "X% of blockchain projects fail" statistic (no primary source), WEF decision tree (unverified), IBM Food Trust status (unverified), Walmart mango claim, fixed TPS figures, Marco Polo (insolvency tied to a partner's collapse, less instructive).
**Company claims:** none new. "An assessment can end with a recommendation not to build" mirrors the service page FAQ. No prices, durations as commitments, ROI figures or client results. "Most assessments take a few weeks" is a general statement, not a ClickMasters commitment.

---

# Source facts: "Does your business need blockchain?" (fact-check, 15 Dec 2026)

Legend: VERIFIED = read in primary source this session. PARTIAL = primary source located but key detail read only via secondary source/search excerpt. UNVERIFIED = could not confirm; do not state as fact.

---------------------------------------------------------------------
## A. Decision frameworks
---------------------------------------------------------------------

### A1. NIST IR 8202, Blockchain Technology Overview (VERIFIED, full PDF text read)
- Authors: Dylan Yaga, Peter Mell, Nik Roby, Karen Scarfone. Published October 2018. 66 pages.
- DOI: https://doi.org/10.6028/NIST.IR.8202 (PDF: https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf)
- Section 8 "Application Considerations" (p. 41-44):
  - Warns against FOMO: organizations approach it as "we want to use blockchain somewhere, where can we do that?" which "leads to frustrations with the technology as it cannot be applied universally."
  - "Blockchain technology solutions may be suitable if the activities or systems require features such as:" Many participants; Distributed participants; Want or need for lack of trusted third party; Workflow is transactional in nature; A need for a globally scarce digital identifier; A need for a decentralized naming service or ordered registry; A need for a cryptographically secure system of ownership; A need to reduce or eliminate manual efforts of reconciliation and dispute resolutions; A need to enable real time monitoring of activity between regulators and regulated entities; A need for full provenance of digital assets and a full transactional history to be shared amongst participants.
  - Exact quote (p. 44): "Most of the advice surrounding blockchain technology is: investigate it and use it if it is appropriate - not because it is new." (hyphen/dash in PDF; user's en-dash wording is fine.)
  - On Wüst & Gervais flowchart: "most paths lead to 'no' with only a few leading to 'maybe.' This critical view on the technology is one that most organizations should take; organizations should examine whether existing technologies can better solve their problems."
  - Reproduces DHS S&T flowchart as Figure 6 (p. 42), "reproduced here, with permission."
  - Mentions ACT-IAC playbook: "provides a set of questions with weights to help organizations in their consideration of the technology."
  - 8.1 Additional considerations: data visibility; PII/GDPR data "may or may not be appropriate to store even within a permissioned blockchain network."

### A2. Wüst & Gervais, "Do you need a Blockchain?" (PARTIAL)
- Karl Wüst (ETH Zurich), Arthur Gervais (Imperial College London). IACR ePrint 2017/375 (https://eprint.iacr.org/2017/375); published 2018 Crypto Valley Conference on Blockchain Technology (CVCBT), IEEE, DOI 10.1109/CVCBT.2018.00011 (per ePrint metadata via search; ePrint returned 403 to fetcher). NIST IR 8202 ref [33] cites it as IACR ePrint 2017/375 (VERIFIED).
- Flowchart (paper PDF not readable here; reconstructed from David Gerard's text version https://davidgerard.co.uk/blockchain/2018/02/10/do-you-need-a-blockchain-probably-less-than-wust-and-gervais-think-you-do/ and DSHR blog https://blog.dshr.org/2018/02/do-you-need-blockchain.html, consistent with my knowledge of the paper):
  1. Do you need to store state? No -> don't need a blockchain.
  2. Are there multiple writers? No -> don't need a blockchain.
  3. Can you use an always-online trusted third party (TTP)? Yes -> don't need a blockchain.
  4. Are all writers known? No -> permissionless blockchain.
  5. Are all writers trusted? Yes -> don't need a blockchain.
  6. Is public verifiability required? Yes -> public permissioned blockchain; No -> private permissioned blockchain.
- Abstract (cdecker summary page https://cdecker.github.io/btcresearch/2017/wustyou.html): "structured methodology to determine the appropriate technical solution"; compares permissionless, permissioned and a centrally managed database.
- Recommend citing as "Wüst & Gervais (2018)" with DOI; describe the flow in paraphrase.

### A3. DHS S&T flowchart (PARTIAL; no stable dhs.gov URL found)
- Best stable citation: NIST IR 8202 Figure 6 (p. 42), "DHS Science & Technology Directorate Flowchart", reproduced with permission. Text says DHS S&T "created a flowchart to help one determine whether a blockchain may be needed for a development initiative."
- Flowchart content is an image; not text-verified. Anil John (DHS S&T) slides (https://www.acsac.org/2018/program/Wed-1030-John.pdf) reportedly open with "Do you need a distributed, historical data store?" (search excerpt only). Recommend: cite via NIST, do not quote nodes.

### A4. ACT-IAC Blockchain Playbook for the U.S. Federal Government (VERIFIED for questions)
- ACT-IAC white paper page: https://actiac.org/act-iac-white-paper-blockchain-playbook-us-federal-government (NIST ref [32] dates it April 23, 2018; other reports say released April 2018; updated June 2019 with implementation phase - search excerpt).
- Online version, Phase 1 Problem Assessment: https://blockchain-working-group.github.io/blockchain-playbook/phases/1
- Questions (exact wording, read this session):
  1. "Will the use case involve a business network, which spans multiple organizations/agencies?"
  2. "Is there a current lack of trust among the business network participants and/or sources of data?"
  3. "Would the organizations in your use case benefit from a shared governance and data standards approach?"
  4. "Is this a use case that can be more efficiently solved with other technologies (e.g. distributed database)?" (negative weight)
  5. "Does the use case require or can it benefit from strict transaction immutability?"
  6. "Does the use case require or can it benefit from using distributed ledgers and a decentralized authority approach?"
  7. "Can your organization benefit from transforming respective business capabilities into a decentralized organization?"
  8. (repurposing business logic to a distributed organization - truncated)
  9. "Are there existing inter-organization business process inefficiencies?"
  10. "Are you looking for a vehicle to securely share reference data among members of the business network?"
  11. (provenance of a digitized asset - truncated)
  12. "For this use case, is there an existing system that could serve as a trusted source of the truth for all parties?" (negative weight)
  13. "Does the use case have high performance requirements? (transactions per second (TPS) > 3K/sec)?" (negative weight)
- Scoring: 0-5 (Critical=5 ... Not at all=0); Q4, Q12, Q13 subtract 0 to -5. Weights adjustable.

### A5. WEF Redesigning Trust: Blockchain Deployment Toolkit (PARTIAL)
- Released April 2020 (WEF press release URL https://www.weforum.org/press/2020/04/blockchain-to-tackle-supply-chain-failures-exposed-by-covid-19-and-boost-economic-recovery - 403 to fetcher; date from URL and search excerpt). Built with Centre for the Fourth Industrial Revolution fellows from Hitachi, Deloitte, Saudi Aramco (search excerpt).
- Osborne Clarke (15 May 2020, https://osborneclarke.com/node/12449, VERIFIED): 14 modules; covers consortia formation/governance, data protection & cybersecurity, legal/regulatory compliance.
- Decision tree / "is blockchain right" module: UNVERIFIED. Do not claim WEF provides a decision tree unless the toolkit page is checked manually (https://www.weforum.org/publications/redesigning-trust-blockchain-deployment-toolkit/ returned 403).

---------------------------------------------------------------------
## B. Data protection
---------------------------------------------------------------------

### B1. EDPB Guidelines 02/2025 on processing of personal data through blockchain technologies (VERIFIED, full v2 PDF read)
- PDF v2: https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf
- Consultation page: https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-022025-processing-personal-data_en (consultation 14 April - 9 June 2025)
- Version history (from PDF): v1.1 adopted 08 April 2025 "before public consultation"; v2.0 adopted 07 July 2026 "after public consultation". => FINAL version is v2.0, 7 July 2026.
- Consultation report: https://www.edpb.europa.eu/system/files/2026-07/edpbreport_publicconsultaton_guidelines_blockchain_202502_en.pdf (search excerpt: only minor changes; declined to exclude wallet addresses from personal data per se).
- Key content (v2.0):
  - Para 46 / Annex A Rec. 1: controllers should evaluate/document: (i) Will the data on the blockchain contain personal data? (ii) If so, why is a blockchain necessary [and proportionate] for this processing? What are the alternatives? (iii) What type of blockchain? "Is a private blockchain sufficient? Can a permissioned blockchain be used? Is a 'zero-knowledge' architecture possible?" (iv) Technical/organisational measures - on- or off-chain storage, PETs.
  - Para 50: "Once stored on a blockchain, the data will, in most cases, stay on the blockchain with no practical possibility of deletion or modification." "The EDPB emphasises that technical impossibility cannot be invoked to justify non-compliance with GDPR requirements."
  - Para 52: unsalted/unkeyed hashes "should, in general, not be considered sufficient" for personal data on a public blockchain.
  - Para 53: cryptographic commitments as a measure; para 55: storing directly identifiable data on a public chain only if purpose justifies it and a DPIA concluded risks mitigated.
  - Para ~103: "the EDPB recommends looking at other tools if the strong integrity property of blockchains is not needed."
  - Para 104: "It is therefore not advisable to register personal data in those forms [clear text, encrypted or hashed] on a blockchain. Instead, personal data in those forms should be stored off-chain."
  - Annex A Rec. 2 (para 109): "The EDPB recommends controllers to store any additional personal data off-chain, beyond the identifiers already present on-chain in transaction metadata".
  - Para 91: DPIA mandatory where high risk; para 92: if risks can't be mitigated, use a different model of blockchain (or other technology).
  - Paras 83-86 / Rec. 7-8: safeguards vs 51% attacks, emergency plan for algorithm failures, documented governance of software changes; permissions "should be closely governed".

### B2. CNIL (France) blockchain & GDPR guidance (VERIFIED)
- English page: https://cnil.fr/en/blockchain-and-gdpr-solutions-responsible-use-blockchain-context-personal-data (page dated 29 Oct 2018; French original Sept 2018 - search excerpts say 20/24 Sept 2018).
- Assess "real necessity to use blockchain technology"; choice of public vs permissioned affects risk; avoid storing personal data in readable form; commitments/keyed hashes/encryption as alternatives; DPIA recommended.

---------------------------------------------------------------------
## C. Platform facts
---------------------------------------------------------------------

### C1. Hyperledger Fabric private data + purge (VERIFIED)
- https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html : collection = private data (gossiped only to authorized orgs) + "A hash of that data" written to ledgers of every peer on the channel. Use `PurgePrivateData` instead of `DelPrivateData` to remove history; purge leaves behind a hash on the blockchain as evidence; notes some orgs "might be required by government regulations" to purge.
- https://hyperledger-fabric.readthedocs.io/en/release-2.5/whatsnew.html : v2.5 added purge of private data history: "enables purging the history of private data from a peer while preserving a hash of the private data"; requires channel application capability V2_5. "Fabric v2.5.x is the current long-term support (LTS) release" (as stated on that page).
- Also: blockToLive for automatic expiry (search excerpt from tutorial).

### C2. Besu permissioning (VERIFIED, local only)
- Docs moved: https://besu.hyperledger.org/... now 308-redirects to https://docs.besu-eth.org/private-networks/concepts/permissioning
- Local permissioning "works at the node level"; node permissioning to "restrict access to known participants only"; account permissioning can enforce onboarding/identity requirements, suspend accounts, "Restrict the actions an account can perform."
- The page as fetched did not mention onchain permissioning (UNVERIFIED whether deprecated/removed - don't claim either way).

### C3. Ethereum docs (VERIFIED)
- Gas: https://ethereum.org/en/developers/docs/gas/ - gas "refers to the unit that measures the amount of computational effort required to execute specific operations"; paid in ETH, priced in gwei; base fee (protocol-set, changes max 12.5% per block) is burned; priority fee (tip) to validators, rises with demand. Example: 21,000-gas transfer at 10 gwei base + 2 gwei tip = 0.000252 ETH.
- Networks: https://ethereum.org/en/developers/docs/networks/ - Mainnet "the primary public Ethereum production blockchain"; testnets (Sepolia "the recommended default testnet for application development"; Hoodi for validators; Holesky deprecated Sept 2025); private networks: "private only means reserved or isolated, rather than protected or secure"; consortium networks governed by predefined set of trusted nodes.

### C4. LF Decentralized Trust (VERIFIED)
- Intent announced 25 June 2024 (LF press release https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-form-lf-decentralized-trust - date from search excerpt).
- Launched 16 September 2024 (dateline San Francisco & Vienna): https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members - "The blockchain and related technologies developed under Hyperledger Foundation will now be LF Decentralized Trust projects." Hyperledger brand continues for many projects (e.g., Fabric); Hyperledger Besu renamed "Besu" (search excerpt). Note: phrase as "Hyperledger Foundation's projects moved under LF Decentralized Trust (launched Sept 2024)" rather than a simple "rename".

---------------------------------------------------------------------
## D. Project outcomes
---------------------------------------------------------------------

### D1. TradeLens (VERIFIED)
- Maersk release 29 Nov 2022: https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens
- Reason: "the need for full global industry collaboration has not been achieved"; Rotem Hershko (Maersk): TradeLens "has not reached the level of commercial viability necessary to continue work" (and meet financial expectations as an independent business).
- Timeline: "the platform will go offline by end of quarter one, 2023."
- Academic follow-up: Najati (2025), Frontiers in Blockchain 8, DOI 10.3389/fbloc.2025.1503595 (https://www.frontiersin.org/articles/10.3389/fbloc.2025.1503595/full) - 12 expert interviews; obstacles: stakeholder reluctance to share data with a for-profit platform, unclear governance / perceived IBM-Maersk dominance, interoperability, complexity, business model fees. Single-case, small sample (author's own limitation).

### D2. we.trade (VERIFIED via trade press, no official site)
- GTR, 6 June 2022: https://www.gtreview.com/news/fintech/we-trade-calls-it-quits-after-running-out-of-cash/ - internal memo dated 26 May 2022; company "forced to discontinue" activities; "unable to reach an agreement with its joint venture shareholders on the financing of these investments." Insolvency procedure early June 2022 (TXF; Dublin-based, owned by 12 banks - search excerpt). Contour bought assets Sept 2022 (search excerpt).
- Reason = funding/shareholder agreement, NOT stated as "lack of adoption" in the memo.

### D3. ASX CHESS replacement (VERIFIED)
- iTnews, 18 Nov 2022: https://www.itnews.com.au/news/asx-halts-its-blockchain-based-core-replacement-587974 (ASX announcement 17 Nov 2022 per Euromoney PDF title / Bloomberg 16 Nov - dating varies by timezone/report; safest: "November 2022").
- ASX paused the project to revisit solution design after Accenture independent review (commissioned Aug 2022, after go-live slipped 18 months to late 2024) found significant challenges with solution design. Write-off: A$245-255 million pre-tax (A$172-179 million after tax) in 1H23; no dividend impact.
- Chair Damian Roche: "the path we were on will not meet ASX's and the market's high standards"; "significant technology, governance and delivery challenges".
- Independent assessment report (ASX-hosted): https://www.asx.com.au/content/dam/asx/markets/clearing-and-settlement-services/asx-independent-assessment-of-the-chess-replacement-project-(define-plan-phase)-final-report.pdf (not read).
- Avoid "US$170m" headlines (that's the after-tax AUD figure misconverted in some crypto media).

### D4. Marco Polo Network (VERIFIED)
- Irish Times, 22 Feb 2023: https://www.irishtimes.com/business/2023/02/22/provisional-liquidators-appointed-to-software-company-with-52m-debts - High Court appointed joint provisional liquidators to Marco Polo Network Operations (Ireland) Ltd (formerly TradeIX); debts > EUR 5.2m. Stated cause: proposed Bank of America partnership collapsed after FTX collapse; BofA said late January 2023 it would not proceed; no replacement funding.
- Later revived as Kanexa (GTR, search excerpt).

### D5. Contour (VERIFIED)
- GTR exclusive: https://www.gtreview.com/news/fintech/exclusive-contour-to-shut-down-as-bank-shareholders-pull-funding/ - memo dated 27 Oct 2023; could not raise sufficient funds from bank shareholders; difficult investment climate "has affected our ability to raise funds and sustain our operations"; CEO Carl Wegner cited lack of a lead investor; shutdown 30 Nov 2023. Later acquired by Xalts (Feb 2024) then XDC Ventures (search excerpts).

### D6. IBM Food Trust (UNVERIFIED current status)
- IBM newsroom 18 Sept 2023: iFoodDS Trace Exchange (with IBM Food Trust) for FDA FSMA 204: https://newsroom.ibm.com/2023-09-18-iFoodDS-and-IBM-Launch-New-Solution-to-Help-Organizations-Address-the-FDAs-FSMA-204-Food-Traceability-Rule
- https://www.ibm.com/food no longer shows Food Trust content when fetched (Dec 2026). No shutdown announcement found. Do NOT claim it is discontinued or that it is active; at most "IBM partnered with iFoodDS in 2023 on a Food Trust-based traceability offering."

---------------------------------------------------------------------
## E. Why projects fail/stall - non-vendor research
---------------------------------------------------------------------
- Zhang, Tavalaei, Parry & Zhou (2024), "Evolution or involution? A systematic literature review of organisations' blockchain adoption factors", Technological Forecasting & Social Change 208, DOI 10.1016/j.techfore.2024.123710 (open access: https://orca.cardiff.ac.uk/id/eprint/171605/; RePEc https://ideas.repec.org/a/eee/tefoso/v208y2024ics0040162524005080.html). VERIFIED: 880 factors, 29 themes, TOE + barriers/enablers/ambiguous. PARTIAL (highlights via search excerpt): "Adoption barriers are mostly unambiguous, while enablers are often conditional"; three hurdles "technical-to-business value gaps, collaboration complexity, and regulatory challenges".
- Najati (2025) TradeLens case study (see D1). VERIFIED.
- Gartner 2018 CIO survey press release (3 May 2018): https://www.gartner.com/en/newsroom/press-releases/2018-05-03-gartner-survey-reveals-the-scarcity-of-current-blockchain-developments - "only 1 percent" of CIOs reported any blockchain adoption, 8% short-term planning/active experimentation; David Furlonger warned of "failed innovation, wasted investment, rash decisions". PARTIAL: Gartner page 403 to fetcher; figures consistent across multiple news reports. Old (2018) - if used, date it clearly.
- Other leads not verified: EUI 2023 thesis on TradeLens (https://cadmus.eui.eu/handle/1814/76074); Univ. Regensburg "Comparing Successful DLT Consortia: A Lifecycle Perspective"; Queen's Smith School SeaLedger piece.
- No accessible primary source found for any "X% of enterprise blockchain projects fail" statistic. Do not use such stats (the often-cited Gartner "90% of enterprise blockchain projects will need replacement by 2021" etc. are second-hand only).
