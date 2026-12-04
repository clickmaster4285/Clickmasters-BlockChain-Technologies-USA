# 06 — Fact Check and Evidence

**Checked:** 4 December 2026. Primary sources preferred: statutes, enrolled acts, court orders, agency releases, bar ethics opinions. Wyoming enrolled acts were read in full (PDF text extracted). **Confidence:** High = primary text read; Med = primary source seen in part or several consistent secondary sources; Low = single secondary source.

Nothing on this page is legal advice; the page says so.

## 1. Claims on the live page

| # | Live claim | Verdict | Evidence | Action |
|---|---|---|---|---|
| L1 | "21-day closing to 48 hours — documented" | **Unsupported.** No source found. The nearest public examples (Propy's 2022 Arizona deed transfer, confirmed by a licensed title company and recorded by the county; a 2018 Canadian M&A escrow pilot using OpenLaw) give no such figure | ALTA, 7 Jun 2022 | Removed |
| L2 | Smart contract escrow is "proven, in production" for M&A, real estate and litigation settlements | **Overstated.** No public M&A or litigation-settlement escrow run by a smart contract found. Real estate examples run through licensed title and escrow companies | ALTA 2022; Propy releases | Reframed |
| L3 | E-signatures are binding under ESIGN and UETA | **Verified, with exceptions.** ESIGN §7003 excludes wills, codicils and testamentary trusts; adoption, divorce and family law; most UCC articles; court orders and filings; notices of default, foreclosure and eviction on a primary residence; utility shutoff and insurance cancellation notices; recalls; hazmat documents. UETA is adopted in 49 states and DC; New York uses its Electronic Signatures and Records Act | 15 U.S.C. §7001, §7003; NYC Bar 2026 | Kept with exceptions |
| L4 | On-chain hash gives proof the document has not changed since signing | **Partly.** A hash recorded at time T proves that a file with that exact content existed by T and that a later copy matches. It does not prove who signed, intent, consent or that the content is true | FRE 902(14) committee note (hash authentication) | Kept with limits |
| L5 | Wyoming DAO LLC lets a DAO incorporate with on-chain governance | **Verified.** W.S. 17-31-101 et seq., effective 1 Jul 2021; amended 2022 and 2023 | SF0038 (2021), SF0068 (2022), SF0075 (2023) | Kept |
| L6 | "Members are the token holders" | **Not as a rule.** Membership is set by the articles, smart contract or operating agreement; by default, holding an interest conferring voting or economic rights makes a person a member | SF0068 (2022) | Corrected: membership *can* be defined by tokens |
| L7 | "The operating agreement references the smart contracts as governing documents" | **Inaccurate.** The articles and smart contracts govern; the operating agreement supplements them and may itself be a smart contract; the smart contract prevails over the articles except for required statements (§17-31-115) | SF0038; SF0068 | Corrected |
| L8 | Smart contracts cannot replace attorney-drafted agreements (FAQ) | Sound; consistent with UK Law Commission 2021 analysis and US practice | — | Kept |
| L9 | "Legal since 2014; 1,000+ projects" | Company positioning; no named legal client | — | [CONFIRM] |

## 2. Claims used in the new page

| # | Claim (as written) | Source | Date | Conf. |
|---|---|---|---|---|
| N1 | FRE 902(13) and 902(14) took effect 1 December 2017; 902(14) lets data copied from a device or file be authenticated by certification, ordinarily by hash value | FJC transcript; FRE 902 | 1 Dec 2017 | High |
| N2 | Proposed FRE 707 (machine-generated evidence) was published for comment in 2025; in May 2026 the advisory committee declined to advance it | uscourts.gov May 2026 agenda book; Bloomberg Law | May 2026 | Med |
| N3 | Vermont 12 V.S.A. §1913 (added 2016, amended 2017 and 2023, the last effective 6 Jun 2024): a blockchain record with a qualified person's declaration is self-authenticating, with presumptions about the record's date and authenticity; the presumption does not extend to the truthfulness, validity or legal status of the contents | Vermont legislature (read by the competitor research fetch) | 2024 | High |
| N4 | Arizona A.R.S. §44-7061 (2017): blockchain-secured signatures and records are electronic signatures and records; smart contract terms do not defeat enforceability | azleg.gov | 29 Mar 2017 | High |
| N5 | Tennessee T.C.A. §47-10-201 (2018): recognises DLT signatures, records and smart contracts | LegiScan | 2018 | Med |
| N6 | Illinois Blockchain Technology Act, 205 ILCS 730, effective 1 Jan 2020: evidence may not be excluded solely because a blockchain was used | ilga.gov | 2020 | High |
| N7 | Delaware SB 69 (effective 1 Aug 2017) allows stock ledgers on distributed electronic networks (DGCL §§219, 224, 232) | legis.delaware.gov | 2017 | Med-High |
| N8 | Wyoming DAO LLC: name includes "DAO", "LAO" or "DAO LLC"; articles must include a publicly available identifier of each smart contract used to manage it; articles state to what extent management is algorithmic; smart contracts must be upgradeable; operating agreement may be a smart contract; 30 days to cure a missing identifier | SF0038, SF0068, SF0075 | 2021–2023 | High |
| N9 | Wyoming DUNA Act (W.S. 17-32-101), effective 1 Jul 2024: at least 100 members, nonprofit purpose, members not liable merely as members; 2026 amendment (effective 1 Jul 2026) converts a DUNA below 100 members into an ordinary UNA | SF0050 (2024); SF0022 (2026) | 2024 / 2026 | High |
| N10 | Uniswap governance adopted "DUNI", a Wyoming DUNA, executed 12 Sep 2025 | vote.uniswapfoundation.org/proposals/90 | 12 Sep 2025 | High |
| N11 | Utah DAO Act (HB 357, 2023), effective 1 Jan 2024 | le.utah.gov | 2023–24 | Med-High |
| N12 | Tennessee DAO LLC law (HB 2645 / SB 2854), effective 20 Apr 2022 | LegiScan | 2022 | Med |
| N13 | Vermont BBLLC, effective 1 Jul 2018 (11 V.S.A. §§4171–4176) | Vermont legislature | 2018 | High |
| N14 | CFTC v. Ooki DAO: default judgment 8 Jun 2023; DAO is a "person" under the CEA; $643,542 penalty; ordered to shut down | CFTC release 8715-23 | Jun 2023 | High |
| N15 | Sarcuni v. bZx DAO (S.D. Cal., 27 Mar 2023): plausibly alleged that the DAO is a general partnership with jointly liable token holders (pleading stage) | Justia | Mar 2023 | High |
| N16 | Samuels v. Lido DAO (N.D. Cal., 18 Nov 2024): plausibly a general partnership; motions to dismiss by several venture investors denied (pleading stage) | CourtListener | Nov 2024 | High |
| N17 | UCC Article 12 (controllable electronic records), approved by ALI and ULC in 2022; enacted in 33 states by end-2025, with New York effective 3 Jun 2026; written as "more than 30 states" | Wolters Kluwer, 6 Jan 2026 | Jan 2026 | Med |
| N18 | California Escrow Law requires a licence for internet escrow serving Californians; attorney exemption limited to bona fide client matters | DFPI | current | Med |
| N19 | NC 2019 FEO 5: crypto is property and cannot go in a trust account; Nebraska Op. 17-03: convert to dollars immediately; Ohio 2022-07, Virginia LEO 1898 and Maryland 2022-01: crypto may be held as client property with safeguards, not in IOLTA; DC Op. 378 (2020) | State bars | 2017–2022 | High / Med |
| N20 | No ABA formal opinion on lawyers holding crypto found as of Dec 2026; ABA Model Rule 1.1 comment 8 (technology competence) adopted 2012 | LawNext tracker; ABA | 2012 | Med-High |
| N21 | DocuSign acquired Clause's IP and team (closed 1 Jun 2021); Clause founded the Accord Project | DocuSign blog | Jun 2021 | High |
| N22 | DocuSign shipped an opt-in Ethereum hash integration in September 2018; only a one-way hash was written | DocuSign press release | 2018 | High |
| N23 | OpenLaw rebranded as Tribute Labs in 2021 | Decrypt | 2021 | Med |
| N24 | Kleros (decentralized arbitration) published development updates in 2026; no case count cited | blog.kleros.io | Feb 2026 | Med |
| N25 | Global Legal Blockchain Consortium formed Aug 2017; no activity found after about 2019 | LawNext | 2017 | Med |
| N26 | Bergen County, NJ clerk contracted Balcony in May 2025 to digitise about 370,000 deeds on an Avalanche-based chain; the clerk does not say it is the official record | bergencountyclerk.gov | May 2025 | Med |
| N27 | Propy launched blockchain title and escrow services in 2022; the deed was recorded by the county after a licensed title company confirmed it | ALTA | 2022 | Med |
| N28 | CLARITY Act passed the House in July 2025; Senate cloture failed 15 Sep 2026; not law | DLA Piper | Sep 2026 | Med-High |
| N29 | SEC Chair Atkins previewed a non-binding token taxonomy on 12 Nov 2025 | sec.gov | Nov 2025 | High |

## 3. Claims considered and not used

| Claim | Why not used |
|---|---|
| "Blockchain evidence is admissible in all US courts" | No such rule; admissibility depends on authentication, hearsay and relevance per case |
| Kleros case totals | Third-party counts vary from 4,000 to 10,000+ |
| Propy closing volumes; Bergen County "$240 billion" as an outcome | Vendor figures |
| Accord Project under the Linux Foundation | Not verified |
| Status of Agrello, Lexon, Integra Ledger, Bernstein.io, Chainlink law-firm partnerships | No 2025–26 sources |
| Post-2024 rulings in Lido and bZx | Dockets not accessible; not asserted |
| UK, EU and China developments (Property (Digital Assets etc) Act 2025; eIDAS 2 Art. 45k; SPC Online Litigation Rules 2021) | Verified but outside US calibration (style guide §4); kept in this file for cross-border matters only |
| Marshall Islands DAO Act | Non-US; commencement date inconsistent between sources |
| An NYC Bar 2024 crypto opinion | None found |

## 4. Company claims (need confirmation)

| Claim | Status |
|---|---|
| Building blockchain systems since 2014; 1,000+ projects | [CONFIRM] approved positioning; no legal client named |
| Mutual NDA before the first call | [CONFIRM] |
| BRIEF method name, outputs and week ranges | [CONFIRM] |
| Cost ranges for attestation and escrow-records builds | [CONFIRM]; derived from the style guide's single smart contract and Web3 integration ranges |
| Does not act as escrow agent, hold client funds or give legal advice | [CONFIRM] |
| `/partners/partners-blockchain-legal-counsel` ("Cooley LLP Partnership") | Not linked until the relationship is confirmed (file 05) |

## 5. Evidence appendix (URLs)

| Topic | URL |
|---|---|
| ESIGN exceptions | https://www.law.cornell.edu/uscode/text/15/7003 |
| ESIGN general rule | https://www.law.cornell.edu/uscode/text/15/7001 |
| UETA / NY ESRA | https://www.nycbar.org/issues-policy/advocacy-campaigns/ueta-esra-new-york-electronic-transactions-law/ |
| Wyoming DAO 2021 | https://www.wyoleg.gov/2021/Enroll/SF0038.pdf |
| Wyoming DAO 2022 | https://wyoleg.gov/2022/Enroll/SF0068.pdf |
| Wyoming DAO 2023 | https://wyoleg.gov/2023/Enroll/SF0075.pdf |
| Wyoming DUNA 2024 | https://www.wyoleg.gov/2024/Enroll/SF0050.pdf |
| Wyoming DUNA 2026 | https://www.wyoleg.gov/2026/Enroll/SF0022.pdf |
| Uniswap DUNI | https://vote.uniswapfoundation.org/proposals/90 |
| Utah DAO Act | https://le.utah.gov/~2023/bills/static/HB0357.html |
| Tennessee DAO | https://legiscan.com/TN/text/HB2645/id/2573944/Tennessee-2021-HB2645-Chaptered.pdf |
| Vermont BBLLC | https://legislature.vermont.gov/statutes/section/11/025/04172 |
| Vermont §1913 | https://legislature.vermont.gov/statutes/section/12/081/01913 |
| Arizona §44-7061 | https://www.azleg.gov/ars/44/07061.htm |
| Tennessee DLT 2018 | https://legiscan.com/TN/bill/SB1662/2017 |
| Illinois BTA | https://www.ilga.gov/Legislation/PublicActs/PrinterFriendly/101-0514 |
| Delaware SB 69 | https://legis.delaware.gov/billdetail/25730 |
| FRE 902(13)/(14) | https://www.fjc.gov/sites/default/files/materials/35/Evidence%20Rules%20902%2013%20and%2014%20Video%20Transcript.pdf |
| FRE 902 text | https://www.law.cornell.edu/rules/fre/rule_902 |
| FRE 707 status | https://www.uscourts.gov/sites/default/files/document/2026-05_evidence_rules_agenda_book.pdf |
| CFTC v. Ooki DAO | https://www.cftc.gov/PressRoom/PressReleases/8715-23 |
| Sarcuni v. bZx | https://law.justia.com/cases/federal/district-courts/california/casdce/3:2022cv00618/732409/49 |
| Samuels v. Lido | https://storage.courtlistener.com/recap/gov.uscourts.cand.422388/gov.uscourts.cand.422388.115.0.pdf |
| UCC Article 12 | https://www.wolterskluwer.com/en/expert-insights/new-york-enacts-ucc-amendments-on-digital-assets |
| California Escrow Law | https://dfpi.ca.gov/regulated-industries/escrow-law/about-the-escrow-law/ |
| NC 2019 FEO 5 | https://www.ncbar.gov/for-lawyers/ethics/adopted-opinions/2019-formal-ethics-opinion-5/ |
| NYC Bar 2019-5 | https://www.nycbar.org/reports/formal-opinion-2019-5-requiring-cryptocurrency-in-payment-for-legal-services/ |
| DC Bar Op. 378 | https://dcbar.org/for-lawyers/legal-ethics/ethics-opinions-210-present/ethics-opinion-378 |
| Ohio 2022-07 | https://www.courtnewsohio.gov/happening/2022/BPCCryptocurrency_081122.asp |
| Virginia LEO 1898 | https://www.vsb.org/common/Uploaded%20files/LEOs/1898.pdf |
| Tech competence tracker | https://www.lawnext.com/tech-competence |
| Clause → DocuSign | https://www.docusign.com/blog/clause-docusign-smart-agreement-journey |
| DocuSign Ethereum 2018 | https://www.docusign.com/press-releases/docusign-unveils-system-of-agreement-vision-at-momentum-2018 |
| OpenLaw → Tribute Labs | https://decrypt.co/81469/ethereum-startup-openlaw-rebrands-tribute-labs-dao-incubator |
| Kleros 2026 | https://blog.kleros.io/kleros-development-update-february-2026 |
| GLBC | https://www.lawnext.com/2017/08/consortium-formed-drive-blockchain-adoption-legal-industry.html |
| Bergen County | https://www.bergencountyclerk.gov/News/View/2335 |
| Propy 2022 | https://alta.org/news-and-publications/news/20220607-Propy-Launches-Blockchain-based-Title-and-Escrow-Services |
| CLARITY Act | https://www.dlapiper.com/en/insights/publications/2026/09/senate-fails-to-advance-the-clarity-act |
| SEC Project Crypto | https://www.sec.gov/newsroom/speeches-statements/atkins-111225-secs-approach-digital-assets-inside-project-crypto |
| UK Law Commission (reference only) | https://www.lawcom.gov.uk/project/smart-contracts/ |
| UK Property (Digital Assets etc) Act 2025 (reference only) | https://bills.parliament.uk/bills/3766 |
| eIDAS 2 (reference only) | https://eur-lex.europa.eu/eli/reg/2024/1183/oj/eng |

## 6. Claims to avoid

1. Any closing-time reduction from smart contract escrow.
2. FRE 902(13)/(14) "from 2018" (correct: 1 Dec 2017).
3. FRE 707 as adopted or pending adoption.
4. "Members are the token holders" as a rule; "the operating agreement references the smart contracts".
5. "Algorithmically managed DAO" as a separate statutory type after 2022.
6. "E-signatures make all legal documents binding"; "UETA in all 50 states".
7. "Smart contract escrow satisfies trust-account rules."
8. "DAO cases held DAOs are partnerships" (they were pleading-stage or default rulings).
9. "CLARITY Act passed."
10. Vendor volume figures without attribution.
