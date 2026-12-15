# 06 — Fact-check and evidence

Every factual claim in the article, its status and source. Status labels: **Binding** (law/regulation/standard), **Guidance** (supervisory guidance or letter), **Report** (analysis, not a requirement), **Docs** (product documentation), **News**.

| Claim | Status | Source | Verified |
|---|---|---|---|
| PRA encourages firms to focus on risk characteristics "rather than the specific technology or type of ledger (eg permissioned vs permissionless)", on the prudential treatment of tokenised traditional assets | Guidance | PRA Dear CEO letter, 18 May 2026 (PDF, 200) | Quote verbatim from the letter text; the guessed HTML URL 404'd and was replaced by the PDF |
| Basel SCO60 in force 1 Jan 2026; node validators may meet risk management standards; targeted review continuing | Binding (as a standard; national implementation varies) | bis.org SCO60, d579 | Yes; the article notes that application depends on the asset and national implementation |
| EBA: outsourcing a shared ledger "could increase critical third-party dependency risks" | Report | EBA Report on tokenised deposits, Dec 2024 | Yes |
| DORA applicable 17 Jan 2025; financial entities remain fully responsible when using ICT third parties | Binding | Regulation (EU) 2022/2554 | Yes |
| US interagency guidance: using third parties "does not diminish" responsibility | Guidance | FR 2023-12340 | Yes |
| OCC IL 1183 (2025): banks may participate in DLT node networks and outsource subject to TPRM | Guidance (interpretive letter) | OCC nr-2025-16 | Yes |
| Fabric channel config updates need signatures per mod_policy; default admin policy is MAJORITY Admins | Docs | Fabric policies docs | Yes |
| Fabric chaincode definition needs approval satisfying LifecycleEndorsement | Docs | Fabric chaincode lifecycle docs | Yes |
| Fabric private data collections; hash recorded for all | Docs | Fabric private data docs | Yes |
| Besu QBFT: at least 4 validators to tolerate one faulty; >50% vote to add/remove | Docs | Besu QBFT docs | Yes |
| Contour: 9 bank shareholders, 20+ bank members, closed Nov 2023 when no shareholder led a funding round | News | GTR, Oct 2023 | Yes |
| DLT Innovation Challenge 2025 final report published May 2026; not a policy position | Report | bankofengland.co.uk (200) | Yes |

## Removed or not used (unverified)
- CBUAE rulebook node reference: unverifiable.
- Partior governance/board structure: no public source.
- Exact Basel clause on permissionless chains: not stated.
- Canton SV counts and vote weights: sources conflict.
- No ROI figures, statistics, case studies or client claims are used.

---

## Full source notes
# Source facts: governance of shared bank DLT networks (checked 15 Dec 2026)

Status key: BINDING = binding law/standard; GUIDANCE = supervisory guidance/letter; REPORT = research/report (no policy force); REC = recommendation/standard-setter guidance; COMPANY = company/press release; PRESS = trade press only (secondary).

## 1. Bank of England: DLT Innovation Challenge 2025 + UK statements
- URL: https://www.bankofengland.co.uk/research/fintech/dlt-innovation-challenge-2025, "DLT Innovation Challenge 2025: Final Report", published 12 May 2026. REPORT. It says the report is NOT a policy position or commitment of the Bank or the BIS.
- It was run jointly by the BoE and the BIS Innovation Hub London Centre. The challenge launched 23 June 2025 and took applications until 23 July 2025. Selected firms were notified in late August. Work ran Sept–Oct 2025, with a showcase in London on 21 Oct 2025. The problem statement: how central bank money could be transacted and settled on an external ledger that the central bank does not control and where trust is not inherent. Sources: https://www.bankofengland.co.uk/research/fintech/dlt-innovation-challenge ; https://www.bis.org/about/bisih/2025_innovation_challenge.htm ; https://www.bankofengland.co.uk/speech/2025/october/victoria-cleland-opening-remarks-at-the-boe-bis-dlt-innovation-challenge-showcase
- Themes: settlement finality and security; scalability; network and asset control; interoperability (with other DLTs and with non-DLT systems incl. RTGS).
- Governance points:
  - Stronger control and compliance usually came with more permissioned or layered architectures.
  - "More open network designs relied on additional governance and trust arrangements to achieve asset controls" (foundations / decentralised organisations).
  - Off-chain components are needed to govern permissionless ledgers.
  - Interoperability is "often shifting, rather than removing, trust and operational dependencies across systems".
  - An ordering component introduces "an element of centralisation in how finality is achieved".
  - Participant count not verified.
- Digital Securities Sandbox (DSS), joint BoE/FCA:
  - FSMA 2023 (Digital Securities Sandbox) Regulations 2023 commenced 8 Jan 2024 (BINDING SI).
  - Joint consultation 3 Apr 2024. Final guidance published 30 Sep 2024 (GUIDANCE).
  - https://www.bankofengland.co.uk/financial-stability/digital-securities-sandbox ; https://www.bankofengland.co.uk/paper/2024/policy-statement/boe-fca-joint-approach-to-the-digital-securities-sandbox
  - BoE/FCA news of 18 May 2026: they are working with 16 firms in the DSS. The DSS supports HM Treasury's DIGIT digital gilt pilot. They set out a shared vision for tokenisation in wholesale markets; feedback closed 3 Jul 2026. A BoE synchronisation service is targeted for 2028. https://www.bankofengland.co.uk/news/2026/may/fca-and-boe-set-out-shared-vision-for-tokenisation-in-uk-wholesale-markets
- PRA Dear CEO letter "Prudential treatment of tokenised assets, stablecoins, and other cryptoasset exposures", 18 May 2026 (GUIDANCE). Signed by Gerken, Jackson and Bailey. https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/letter/2026/tokenised-assets-stablecoins-and-other-cryptoasset-exposures.pdf
  - It replaces the 2022 letter.
  - Tokenised traditional assets generally get the same treatment as non-tokenised equivalents where legal rights are identical and risks comparable.
  - Firms should focus on risk characteristics "rather than the specific technology or type of ledger (eg permissioned vs permissionless)".
  - The BCBS classification conditions are a "useful reference point".
  - The PRA expects to consult on a future framework "in 2028 at the earliest", after the BCBS targeted review. The UK has not yet implemented SCO60 as rules.
- Companion PRA letter, also 18 May 2026: on innovations in deposits, e-money and stablecoins. It supersedes the Nov 2023 Dear CEO letter. It defines tokenised deposits as deposit claims on programmable ledgers. https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/letter/2026/innovations-in-the-use-of-deposits-emoney-and-regulated-stablecoins

## 2. CBUAE rulebook node 2413: UNVERIFIED
- https://rulebook.centralbank.ae/en/node/2413 returned HTTP 403 to automated fetch. No search result identifies the node. DO NOT describe its content.
- Related, verified via search snippets only. Payment Token Services Regulation:
  - Effective 21 Aug 2024 (BINDING).
  - DLT service providers are carved out of scope.
  - Licensees must "maintain a copy of each Distributed Ledger Technology on which it provides Payment Token Services".
  - Issuers must have a redemption process that does not depend on the DLT working.
  - Tech-risk controls cover smart contracts.
  - URL: https://rulebook.centralbank.ae/en/entiresection/5734 (not opened directly).
- CBUAE Outsourcing Regulation for Banks (Circular 14/2021), effective 31 May 2021:
  - Requires a CBUAE non-objection before outsourcing a material activity.
  - Standards at https://rulebook.centralbank.ae/node/2327.
  - Possibly related to node 2413 (nearby numbering) but NOT confirmed.

## 3. BIS Annual Economic Report 2026: EXISTS
- Chapter III, "Anchoring trust in money: innovation beyond stablecoins". https://www.bis.org/publ/arpdf/ar2026e3.htm (pdf ar2026e3.pdf).
- Chapter released 23 Jun 2026; full AER 28 Jun 2026. Press release: https://www.bis.org/press/p260623.htm. REPORT.
- Quotes:
  - "a unified ledger – eg implemented as a system of interoperable networks – could uphold the attributes of money".
  - "Interoperability thus acts as money's connective tissue".
  - "Private permissioned networks restrict participation to approved entities" and "can embed governance to reflect regulatory safeguards".
  - "Integrity by design is essential if programmable rails are to support large-scale coordination".
  - "any move to production would require further measures to strengthen resilience".
  - Stablecoins fall short on singleness.
  - "Commercial banks and other (non-bank) regulated intermediaries are indispensable".
- The full AER PDF URL https://www.bis.org/publications/aer-2026_0.pdf was not opened, and other chapter titles were not verified.
- Earlier report: AER 2025 Ch III, "The next-generation monetary and financial system", https://www.bis.org/publ/arpdf/ar2025e3.htm, 24 Jun 2025 (press p250624). Tokenised unified ledger; singleness, elasticity, integrity tests.

## 4. Basel Committee cryptoasset standard (SCO60)
- "Prudential treatment of cryptoasset exposures" (d545), 16 Dec 2022. Original implementation date 1 Jan 2025. https://www.bis.org/bcbs/publ/d545.htm (BINDING for BCBS members only once transposed nationally).
- "Cryptoasset standard amendments" (d579), 17 Jul 2024:
  - Mainly Group 1b stablecoin criteria plus technical clarifications.
  - Implementation set to 1 Jan 2026.
  - https://www.bis.org/bcbs/publ/d579.htm
- SCO60 in the Basel Framework: version effective 1 Jan 2026, last updated 27 Nov 2024. https://www.bis.org/basel_framework/chapter/SCO/60.htm
  - SCO60.17(2): all key network elements must be well-defined so all transactions and participants are traceable.
  - SCO60.18: entities doing redemptions, transfers, storage or settlement must be regulated and supervised or subject to appropriate risk management standards, with a disclosed governance framework.
  - SCO60.19: "Node validators may be subject to appropriate risk management standards as an alternative to being regulated and supervised."
  - SCO60.20: banks need appropriate risk management policies, procedures, governance, human and IT capacities.
  - SCO60.52–53: infrastructure risk add-on for Group 1. It is initially set at zero and is to be increased by authorities based on any observed weakness in the infrastructure.
  - The add-on paragraph does not explicitly mention permissionless chains. NOT verified in text: the claim that permissionless chains are excluded from Group 1 (the Dec 2022 standard is widely reported to make permissionless chains ineligible for Group 1 pending review; I did not quote the clause).
- Review timeline:
  - 19 Nov 2025: BCBS agreed "to expedite a review of targeted elements of the standard". https://www.bis.org/press/p251119.htm
  - 25 Feb 2026: discussed the targeted review. https://www.bis.org/press/p260225.htm
  - 20 May 2026: progressed the review. https://www.bis.org/press/p260520.htm
  - 3 Dec 2026: "continuing its review of targeted elements"; "An update on this work will be provided in the first quarter of 2027". https://www.bis.org/media-releases/20261203-basel-committee-review-prudential-standard-banks-cryptoasset-exposures
  - There has been no formal deferral of the 1 Jan 2026 date by BCBS. Implementation is national: the UK has not implemented it (see PRA above). US status not verified.

## 5. EBA Report on Tokenised Deposits
- EBA/REP/2024/24, December 2024; press release 12 Dec 2024. REPORT.
- PDF: https://eba.europa.eu/sites/default/files/2024-12/4b294386-1235-463f-b9b5-08f255160435/Report%20on%20Tokenised%20deposits.pdf
- Press release: https://www.eba.europa.eu/publications-and-media/press-releases/eba-assesses-potential-benefits-and-challenges-tokenised-deposits
- Para 15: "very few examples". National authorities reported one use case and one project in the EEA, mostly for wholesale securities settlement.
- Para 42: DLT introduces specific operational risks: 51% attacks on permissionless DLT, protocol/software vulnerabilities "could potentially compromise the entire network", and outages.
- Para 43: credit institutions prefer permissioned solutions "to ensure that only prior authorised users are allowed to access the blockchain and instruct orders". There is also an incentive for permissioned DLT to get Group 1a under SCO60.
- Para 44: outsourcing DLT infrastructure "could increase critical third-party dependency risks". With a "shared or unified ledger", more institutions rely "on a same infrastructure provider", which "could complexify operational risk identification and management, both at individual and aggregate levels".
- AML section: an obliged entity deploying a smart contract, including via third parties, "will remain liable" for CDD/AML obligations.
- Conclusion: no immediate need to change the framework; the EBA will keep monitoring.

## 6. IMF
- "Tokenized Finance" (IMF Notes), Tobias Adrian, 2 Apr 2026 (PDF insea2026001). REPORT.
  - Cites "permissioned shared ledgers"; "robust governance of code" as a prerequisite; governance of smart contracts and interoperability as regulatory focus areas.
  - https://www.imf.org/en/publications/imf-notes/issues/2026/04/01/tokenized-finance-574921
- Fintech Note 2025/011, "Central Bank Exploration of Tokenized Reserves", 18/19 Nov 2025 (URL path 2025/11/18). Authors: Kunaratskul, Lannquist, Reslow, Zhang.
  - URL: https://www.imf.org/en/publications/fintech-notes/issues/2025/11/18/central-bank-exploration-of-tokenized-reserves-571876
  - Box 2 operating models:
    - Integration: the central bank "controls operation and governance of the ledger".
    - Distribution: "operated and governed jointly by the central bank and other stakeholders".
    - Separation: a third party operates the ledger.
    - Permissionless: "no single entity controlling the ledger"; PFMI governance is hard to apply.
  - Hybrids are possible. Cites PFMI Principle 2 ("clear and transparent" governance).
- IMF Note insea2026006 (2026; intro "The Rise of Tokenization", Adrian/Cabedo/Mancini-Griffoli). Date and full title NOT confirmed.
  - URL: https://www.imf.org/-/media/files/publications/imf-notes/2026/english/insea2026006.pdf
  - Single ledger "Creates single point of failure and concentration risks" and requires all participants to accept the same rulebook.
  - Compatible ledgers "impose fewer governance constraints".
  - "In environments without a single operator, accountability is likely to shift away from the operators of infrastructure".
- Fintech Note 2025/001, "Tokenization and Financial Market Inefficiencies", Jan 2025 (not opened).

## 7. EU DORA, Regulation (EU) 2022/2554: BINDING
- Done at Strasbourg 14 Dec 2022. Applies from 17 Jan 2025 (Art 64). EUR-Lex: https://eur-lex.europa.eu/eli/reg/2022/2554/oj (EUR-Lex blocked the fetch; text checked via the mirror https://www.digital-operational-resilience-act.com/Article_28.html).
- Art 28(1)(a): financial entities using ICT services "shall, at all times, remain fully responsible for compliance with, and the discharge of, all obligations under this Regulation and applicable financial services law".
- Art 30: key contractual provisions; Art 31: designation of critical ICT third-party service providers. Article titles from general knowledge; text not re-fetched.
- The ESAs designated critical ICT third-party providers on 18 Nov 2025 (19 providers per Morgan Lewis; the list was not opened). https://www.eba.europa.eu/publications-and-media/press-releases/european-supervisory-authorities-designate-critical-ict-third-party-providers-under-digital
- Relevance (inference, not a source statement): a bank on a shared DLT network operated by a third party remains responsible under Art 28. The network operator may be an ICT third-party provider. No DLT network has been verified as a designated critical provider.

## 8. United States
- Interagency Guidance on Third-Party Relationships: Risk Management (Fed, FDIC, OCC). Final 6 Jun 2023; published in the Federal Register 9 Jun 2023 (88 FR 37920, doc 2023-12340). GUIDANCE (footnote: no force of law).
  - URL: https://www.govinfo.gov/content/pkg/FR-2023-06-09/html/2023-12340.htm
  - Fed SR 23-4: https://www.federalreserve.gov/supervisionreg/srletters/SR2304.htm
  - Quote (Section IV.A): "A banking organization's use of third parties does not diminish its responsibility to meet these requirements to the same extent as if its activities were performed by the banking organization in-house."
  - Lifecycle: planning, due diligence, contract negotiation, ongoing monitoring, termination.
- OCC Interpretive Letter 1183, 7 Mar 2025 (News Release 2025-16): https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-16.html
  - Reaffirms custody, certain stablecoin activities and "participation in independent node verification networks such as distributed ledger".
  - Rescinds IL 1179's supervisory non-objection requirement.
  - The OCC withdrew from two interagency crypto statements.
  - Hood: banks need "the same strong risk management controls".
- OCC Interpretive Letter 1184, 7 May 2025 (NR 2025-42): https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-42.html ; letter https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2025/int1184.pdf
  - Banks may execute trades in custodied crypto at customer direction.
  - Banks may outsource custody and execution "subject to appropriate third-party risk management practices".
  - Must be done "in a safe and sound manner".
- Federal Reserve, 15 Aug 2025: sunset of the Novel Activities Supervision Program (created 2023). Monitoring returns to the normal supervisory process, and the related SR letter is rescinded. https://www.federalreserve.gov/newsevents/pressreleases/bcreg20250815a.htm

## 9. CPMI / IOSCO PFMI and DLT
- CPMI, "Distributed ledger technology in payment, clearing and settlement: an analytical framework", 27 Feb 2017. REPORT.
  - Four components: scope, efficiency, safety, broader implications.
  - Focused on restricted ledgers.
  - Said DLT "has not yet been proven sufficiently robust for wide scale implementation".
  - https://www.bis.org/cpmi/publ/d157.htm
- CPMI-IOSCO, "Application of the PFMI to stablecoin arrangements", final 13 Jul 2022. REC/guidance; no new standards.
  - Systemically important stablecoin arrangements performing a transfer function are expected to observe the PFMI.
  - Principle 2 governance: clear lines of accountability to identifiable legal entities, ultimately controlled by natural persons; timely human intervention; governance may be partly or fully decentralised.
  - https://www.bis.org/cpmi/publ/d206.htm ; press https://www.bis.org/press/p220713.htm
- "2023 note" not verified.

## 10. Real bank networks
- **Partior.** Founded 2021 by J.P. Morgan, DBS and Temasek. Standard Chartered led the Series A (Nov 2022) and is described as a founding shareholder.
  - Series B >$60m in Jul 2024, led by Peak XV, with Valor and Jump.
  - Deutsche Bank invested Nov 2024 (Series B total ~$80m per press). Deutsche Bank signed a platform agreement May 2025 and made its first euro transaction 25 Sep 2025.
  - Partior boilerplate lists Emirates NBD among backers.
  - URLs: https://partior.com/about-us/our-story ; https://partior.com/news-and-insights/partior-announces-60m-series-b-round-to-transform-clearing-and-settlement-infrastructure-worldwide ; https://www.sc.com/en/press-release/standard-chartered-makes-strategic-investment-in-partior-accelerating-transformation-of-the-global-financial-network/ ; https://www.db.com/news/detail/20250925-deutsche-bank-conducts-first-euro-transaction-via-blockchain
  - Board/governance detail NOT verified.
- **Kinexys.** Onyx was renamed Kinexys by J.P. Morgan; announced at Singapore FinTech Festival, early Nov 2024 (press dated 6 Nov 2024). JPM Coin became Kinexys Digital Payments.
  - https://www.jpmorgan.com/insights/payments/blockchain-digital-assets/introducing-kinexys (COMPANY)
  - Exact JPM press release date not opened.
- **Canton.** Global Synchronizer Foundation formed 1 Jul 2024 with Linux Foundation support (the press release says LF will "help facilitate its transparent and fair governance"). The GSF governs one Global Synchronizer node and oversees its governance. Global Synchronizer and Canton Coin went live the same day.
  - https://www.linuxfoundation.org/press/leading-market-participants-partner-with-the-linux-foundation-to-form-the-global-synchronizer-foundation
  - The year is 2024 and the date July, not November.
  - Renamed the Canton Foundation in Sep 2025 (per sync.global; secondary-checked only).
  - Goldman Sachs, HKFMI and Moody's joined Mar 2025.
- **Project Agorá.** BIS + IIF-convened group of >40 private firms.
  - Central banks: BoF (Eurosystem), BoJ, BoK, Banxico, SNB, FRBNY, BoE; Bank of Canada since May 2026, making eight.
  - Started Apr 2024. Prototype report 27 May 2026. Real-value test Jul 2026 (BIS Q&A, PDF metadata 30 Nov 2026).
  - Settlement finality was legally achievable in all seven original jurisdictions.
  - Experimental: "not intended to create or prescribe a platform for future implementation". Next steps under discussion, "enhanced role for the private sector".
  - https://www.bis.org/media-releases/20260527-project-agora-shows-how-tokenisation-can-improve-wholesale-cross-border-payments-work-will ; https://www.bis.org/publ/othp110.htm ; https://www.bis.org/2026-07/agora_faq.pdf
- **Fnality.**
  - BoE omnibus account policy: 19 Apr 2021.
  - HM Treasury recognised £FnPS as a regulated payment system in Aug 2022 (per search snippet; the HMT doc was not opened).
  - The BoE FMI annual report says initial operations began 27 Nov 2023. Fnality announced first live payments 14 Dec 2023 (Lloyds, Santander, UBS), limits set by the BoE.
  - Settlement finality designation from Dec 2024 (company claim).
  - https://fnality.com/news/fnality-commences-initial-phase-of-sterling-payment-operations-in-a-world-first ; https://fnality.com/news/sterling-fnality-payment-system-receives-settlement-finality-designation ; https://www.bankofengland.co.uk/-/media/boe/files/annual-report/2023/supervision-of-financial-market-infrastructures-annual-report-2023.pdf
- **we.trade.** Insolvent mid-2022 after shareholder banks declined more funding. Contour bought its rulebook and legal documents. PRESS only (Ledger Insights).
- **Marco Polo.** Irish operating company went into administration/insolvency by court ruling 22 Feb 2023; built on Corda. PRESS only (GTR, Trade Finance Global).
- **Contour.** Closure announced 2023; operations ended ~30 Nov 2023; insufficient shareholder-bank funding; up to 21 banks. PRESS only (https://www.ledgerinsights.com/contour-blockchain-trade-finance-network-shutter/).
- **Komgo.** Still operating in 2026: MUFG Konsole API integration 21 Jan 2026, Finastra partnership 14 Sep 2026, Centalion Oct 2026 (https://www.komgo.io/newsroom). No acquisition found.

## 11. Platform docs (Fabric "latest", Besu, Corda)
- **Fabric policies** (https://hyperledger-fabric.readthedocs.io/en/latest/policies/policies.html):
  - Default /Channel/Application/Admins = "MAJORITY Admins".
  - "Modification policies specify the group of identities required to sign (approve) any configuration update".
  - LifecycleEndorsement default "MAJORITY Endorsement".
  - Endorsement default "MAJORITY Endorsement".
- **Fabric chaincode lifecycle** (https://hyperledger-fabric.readthedocs.io/en/latest/chaincode_lifecycle.html):
  - Install, approve per org, commit.
  - The definition must be "approved by a sufficient number of organizations to satisfy the channel's LifecycleEndorsement policy".
  - "By default, this policy requires that a majority of organizations in the channel endorse".
- **Fabric private data** (https://hyperledger-fabric.readthedocs.io/en/latest/private-data/private-data.html):
  - Collections "allow a defined subset of organizations on a channel the ability to endorse, commit, or query private data".
  - A hash goes to all peers' ledgers.
  - The orderer doesn't see private data.
- **Besu QBFT** (https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft; old besu.hyperledger.org redirects):
  - Validators are added or removed by qbft_proposeValidatorVote. The change takes effect when "more than 50% of the existing validators have published a matching proposal".
  - Alternatively, a validator smart contract (then JSON-RPC voting is disabled).
  - "QBFT requires four validators to be Byzantine fault tolerant".
  - Don't lose more than 1/3 of validators, or block production stops.
- **Corda** (Enterprise 4.9 docs, https://docs.r3.com/en/platform/corda/4.9/enterprise/network/business-network-membership.html; R3 site 403 to the fetcher, verified via search snippets):
  - Business Network Operator holds all admin permissions; authorised members have task-specific permissions; members have none.
  - A membership request stays pending until activated; members can be suspended or revoked.
  - Network map = signed NodeInfo objects; the operator runs the identity manager / network map (CENM).
