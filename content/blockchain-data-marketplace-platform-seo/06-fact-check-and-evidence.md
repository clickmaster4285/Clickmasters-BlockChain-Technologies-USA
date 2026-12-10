# 06 — Fact-Check and Evidence

**All checks: 10 December 2026.** Primary sources preferred (eCFR, EDPB, European Commission, California Privacy Protection Agency, DOJ, official protocol docs, EIPs). EUR-Lex returned a bot challenge (HTTP 202, empty body) to both WebFetch and curl, so the Data Act Article 36 wording was read from an unofficial consolidated mirror and the application date from the Commission's own page. The EDPB PDF was downloaded and its text extracted with `python -I` + pypdf.

## Claims on the page

| # | Claim (as on page) | Source | Status |
|---|---|---|---|
| 1 | EDPB Guidelines 02/2025 on processing of personal data through blockchain technologies, version 2.0 adopted 7 July 2026 (v1.1 adopted 8 April 2025 before consultation) | [EDPB PDF v2](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) (cover and version table, text extracted) | Verified |
| 2 | Plain-text personal data on a blockchain "strongly discouraged" (para 35); Recommendation 2: store any additional personal data off-chain (para 109); salted or keyed hash of personal data is still personal data, unsalted/unkeyed hashes generally not sufficient (para 52); wallet addresses/public keys personal data when linkable to a natural person (para 26, fn 12, glossary 137); personal data must be erased or rendered anonymous on an Article 17 erasure request (Annex A) | Same PDF | Verified (quotes from extracted text) |
| 3 | CCPA rights: delete personal information collected from the consumer, opt out of sale or sharing, correct, know, limit use of sensitive PI | [CPPA FAQ](https://cppa.ca.gov/faq.html) | Verified |
| 4 | DROP launched January 2026; data brokers began processing requests in August 2026; download lists at least once every 45 days | [CalPrivacy, About DROP and the Delete Act](https://privacy.ca.gov/drop/about-drop-and-the-delete-act/) ("DROP launched in January 2026 and data brokers began processing requests in August 2026"); [CalPrivacy, Processing DROP requests](https://privacy.ca.gov/drop-for-data-brokers/process-drop-requests/) ("Beginning August 1, 2026 … at least once every 45 days") | Verified. The processing page is titled "(old, do not use)" and mentions AB 883 (30-day cycle from 1 January 2027); the page states the 45-day cycle without the 2027 change. **Re-verify in January 2027** |
| 5 | DOJ Data Security Program in effect since 8 April 2025 | [DOJ NSD Data Security](https://www.justice.gov/nsd/data-security) | Verified |
| 6 | 28 CFR 202.301: no US person may knowingly engage in a covered data transaction involving data brokerage with a country of concern or covered person | [eCFR 202.301](https://www.ecfr.gov/current/title-28/chapter-I/part-202/subpart-C/section-202.301) | Verified |
| 7 | 28 CFR 202.302: data brokerage with other foreign persons giving access to government-related data or bulk US sensitive personal data is prohibited unless the contract bars onward covered transactions and known or suspected violations are reported within 14 days | [eCFR 202.302](https://www.ecfr.gov/current/title-28/chapter-I/part-202/subpart-C/section-202.302) | Verified |
| 8 | Countries of concern: China, Cuba, Iran, North Korea, Russia, Venezuela | [eCFR 202.601](https://www.ecfr.gov/current/title-28/section-202.601) (current text) | Verified (current eCFR) |
| 9 | EU Data Act applies since 12 September 2025; sets requirements for vendors of smart contracts for automated execution of data-sharing agreements | [Commission, Data Act explained](https://digital-strategy.ec.europa.eu/en/policies/data-act-explained) | Verified |
| 10 | Article 36(1)(a)–(e): robustness and access control; safe termination and interruption; data archiving and continuity; access control at governance and smart contract layers; consistency with the agreement. Applies to the vendor, or failing one the person deploying smart contracts for others; conformity assessment and EU declaration of conformity (36(2)–(3)) | [Article 36 text (unofficial mirror)](https://www.eu-data-act.com/Data_Act_Article_36.html) | Verified against the mirror; EUR-Lex unreachable to automated fetch. Consistent with law-firm summaries (EDRi, CMS) |
| 11 | DGA: data intermediation services notify the competent authority before starting; may charge for facilitating sharing but may not use intermediated data for their own gain (e.g. selling it, building products from it); legal separation from other services; EU label and central register | [Commission, DGA explained](https://digital-strategy.ec.europa.eu/en/policies/data-governance-act-explained); notification also on [CCPC (Ireland)](https://www.ccpc.ie/enforcement-and-regulation/data-regulation/data-governance-act) | Verified. DGA application date (24 Sept 2023) **not verified** (EUR-Lex unreachable); not stated on the page |
| 12 | Digital Omnibus proposal, November 2025: removes Article 36 smart contract essential requirements; folds DGA intermediation into the Data Act; removes mandatory registration and label for intermediaries | [Commission Q&A](https://digital-strategy.ec.europa.eu/en/faqs/digital-package) ("Remove mandatory registration and label for data intermediation service providers"; last update 20 Nov 2025); [CMS, 20 Nov 2025](https://cms.law/en/gbr/legal-updates/the-eu-s-digital-omnibus-simplification-consolidation-and-a-sharper-edge-on-compliance) ("repeals the 'smart contracts' essential requirements under Article 36"); Greenberg Traurig (15 Jul 2026) on the Council compromise moving DGA provisions into Data Act chapters VIIa–VIIc | Verified as a proposal |
| 13 | No adopted text for the data part of the omnibus as of 10 December 2026 | Searches: AI omnibus agreed (May 2026) and adopted; data part reported awaiting Council mandate / Parliament position in Oct 2026; GT July 2026 "not yet final" | Verified to the extent searchable; phrased as "we found no adopted text". **Re-verify monthly** |
| 14 | Ocean compute-to-data: monetize sensitive datasets "while keeping the data private"; "enables the data to remain on-premise while granting third parties the ability to perform specific compute tasks on it"; owner controls which algorithms run | [Ocean docs, Compute to data (C2Dv2)](https://docs.oceanprotocol.com/developers/compute-to-data) | Verified (page undated) |
| 15 | Ocean datatoken: ERC-20 token serving as access control for a data/service represented by a data NFT; each a sub-licence from the base IP owner | [Ocean docs, Datatokens](https://docs.oceanprotocol.com/developers/contracts/datatokens) | Verified (paraphrased on page) |
| 16 | ASI Alliance launched March 2024 by Fetch.ai, SingularityNET and Ocean; AGIX and OCEAN consolidated into FET; 9 October 2025 Ocean Protocol Foundation withdrew its directors and resigned as a member | [The Block, 9 Oct 2025](https://www.theblock.co/post/373977/ocean-protocol-withdraws-from-artificial-superintelligence-alliance) (quotes Ocean's own post) | Verified via reputable news; Ocean's blog returned 403 |
| 17 | oceanprotocol.com lists Ocean Network, Ocean Nodes, Data NFTs, Datatokens, Compute-to-Data (and Predictoor, not mentioned) | [oceanprotocol.com](https://oceanprotocol.com/) (© 2026 Ocean Protocol Foundation Ltd.) | Verified 10 Dec 2026 |
| 18 | ERC-4907 Final; user role with expiry | [EIP-4907](https://eips.ethereum.org/EIPS/eip-4907) | Verified |
| 19 | Fabric private data collections: private data sent peer-to-peer only to authorised organisations; only a hash endorsed, ordered and written to every peer's ledger; purge supported | [Fabric docs](https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html) | Verified |
| 20 | Cost: Web3 marketplace (non-NFT) total $105,000–$255,000, 16–28 weeks; consortium network (multi-organization) total $430,000–$840,000+, 36–52 weeks | `data/costs.ts` `web3-development-cost` table (~line 1664) and `enterprise-blockchain-cost` table (~line 934) | Copied exactly (Total Range column, which includes audit); labelled starting points |
| 21 | DataLicenceMarket sketch compiles | solc 0.8.28 + OpenZeppelin Contracts 5.4.0 (scratch folder outside the repo): 0 errors, 0 warnings | Verified; labelled "illustrative, not tested or audited" |
| 22 | Legacy `DataMarketplace` code would not compile as published | Read: no pragma, `IERC20` used without import | Verified by reading (not compiled; missing import is a hard error) |

## Claims considered and not used

- Ocean "relaunch" and March 2026 compute network beta: promotional posts and a Coin Bureau review only; not on an Ocean page we could open. Not used.
- OCEAN/FET bridge rate (0.433226 FET per OCEAN) and holder counts: news only, and token detail is out of scope.
- Fetch.ai CEO class-action reports: news only; not relevant.
- Lit Protocol as the key-release default (legacy page): not re-verified this session; replaced with a generic "split key release / HSM" description.
- AB 883 30-day DROP cycle from 1 January 2027: on a CalPrivacy page marked "old, do not use"; not used.
- DGA application date (24 September 2023): EUR-Lex unreachable; omitted.
- Chainscore pricing and timelines: competitor marketing; not used.
- Count of US state privacy laws: not verified; page says "many other US state privacy laws" without a number.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| `DataMarketplace` contract (md mirrors) | Does not compile; permanent access; unchecked transfer; on-chain data-type labels |
| "Ocean Protocol popularised this compute-to-data pattern" (undated) | Replaced with the docs' own description and dated status |
| Lit Protocol named as the key-release mechanism | Vendor as default, unverified; replaced with generic pattern |
| Link `/blockchain-customer-identity-management/` | No page at that path |
