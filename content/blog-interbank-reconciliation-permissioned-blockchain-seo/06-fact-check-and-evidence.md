# Fact check and evidence

| Claim in the article | Source | Status |
|---|---|---|
| Spunta: ABI Lab, Corda Enterprise, SIA network operator, NTT DATA designer | R3 Spunta case study, Nov 2020 (PDF text extracted locally): "Platform: Corda Enterprise … Business Network Operator: SIA … Application Designer: NTT data" | Verified |
| Spunta: 100 banks, only reconciliation method since Oct 2020; 204 million transactions in 6 months; 97.6% automatic match | Same: "Within the first 6 months, Spunta Banca DLT has processed 204 million transactions—achieving an automatic match rate of 97.6%" | Verified, labelled vendor-published |
| Spunta: archiving for GDPR; bilateral channels; communication channel a key benefit; attention points list | Same: Attanasio quote; "Attention points: Governance definition, Use case costs, Integration with internal systems, Migration plan, Testing in a production-like scenario, Avoid any lock-in, Legal and contractual model" | Verified |
| Spunta: 14-node PoC 2018 → March 2020 go-live → legacy halted Sept 2020 | Same | Verified ("about two years" in FAQ) |
| Spunta: 8.4 billion projected yearly; processing one hour per night | Same | Verified |
| Spunta does not move money in tokenized form | Euromoney, 5 May 2020: "still does not move money itself in tokenized form" | Verified |
| SWIFT PoC: 34 banks, own nodes, Fabric v1.0, report published 8 March 2018; real-time event handling, status updates, audit trails, expected and available balances; prerequisite: account servicers move to real-time liquidity reporting and processing; 528 channels used vs 10,000 needed for all nostro relationships | Cointelegraph, 8 March 2018, reporting SWIFT's press release (read in full; swift.com itself returns 403 to fetchers) | Verified via secondary source. The 10,000 figure is attributed to Cointelegraph's report. An earlier draft line saying SWIFT named ISO 20022 as a prerequisite was removed: it came only from a search summary |
| Fedwire moved to ISO 20022 on 14 July 2025 | frbservices.org disclosure and FAQ | Verified |
| SWIFT ended MT/MX coexistence for payment instructions on 22 November 2025 | SWIFT press release (search listing) | Verified |
| CPMI lists settlement-finality ambiguity among DLT challenges | BIS CPMI d157 (Feb 2017) | Verified |
| Implicit collections `_implicit_org_<MSPID>` since Fabric 2.0; hashes on every peer; GetPrivateDataHash since 1.4.2 | Fabric docs, private-data.md | Verified |
| Implicit collection endorsement = owning org's peer; salt against dictionary attacks | Fabric docs, secured asset transfer tutorial | Verified |
| PurgePrivateData and automatic purge (block-to-live) | Fabric docs, private-data.md | Verified |
| MVCC: tx invalid if a read key's version changed | Fabric docs, readwrite.rst | Verified |
| Gateway since v2.4 | Fabric docs, gateway.md | Verified |
| BFT ordering (SmartBFT) new in 3.0; Raft is CFT | Fabric docs, ordering_service.md | Verified |
| Fabric 3.1 write batching | Fabric docs, whatsnew.rst | Verified |
| Current lines 3.1 and 2.5 LTS | GitHub releases: v3.1.5 (Jun 2026), v2.5.17 (Dec 2026) | Verified |
| 2023 interagency third-party guidance; proposal 15 Sep 2026; comment period extended | Federal Register API: 2023-12340, 2026-18859, 2026-23416 | Verified |
| Pairwise counts 10 / 45 / 561 / 4,950 | n(n−1)/2 | Computed |
| `endorsingOrganizations`, `transientData` in Gateway ProposalOptions | @hyperledger/fabric-gateway 1.13.0 type definitions; tsc passes | Verified |

## Claims deliberately not made

- No transactions-per-second figure for Fabric or for this design.
- No cost or timeline promises beyond "months" for a pilot.
- No claim that Fabric gives legal settlement finality.
- No client names, no invented case study. Bank A and Bank B, the BICs and the UETR are fictional.
- No statement that SWIFT's PoC went to production.

## Owner flag resolved (23 Dec 2026, user: "fix all")

`/services/enterprise-blockchain-banking` (legacy `data/services.ts`) is linked from this post but contains claims that look outdated or unsourced:

- It calls Contour, WeTradeGo and Marco Polo "live" trade finance platforms. Public reporting says Contour and Marco Polo shut down in 2023 and we.trade closed in 2022. Not re-verified here.
- It gives "JPMorgan Onyx processes $1B+ daily" (Onyx was renamed Kinexys), plus unsourced ROI and buffer figures ("20–40% reduction", "$39M annual saving", "4 minutes on Polygon").
- It says "FedNow (launched 2023)". That is correct, but the page as a whole predates the GENIUS Act.

Fixed in `data/services.ts`:
- The title drops "Proven".
- The unsourced figures are removed ($10B+, 5–10% buffers, 20–40% savings, $875M/$39M ROI, LC costs, per-hop fees, "4 minutes on Polygon").
- Onyx is now Kinexys, with J.P. Morgan's own figure of more than $2B a day (2024 average).
- Trade finance moves to its own section stating that we.trade (2022), Marco Polo (early 2023) and Contour (30 Nov 2023) closed. This matches the dates already on the finance industry page, the consortium governance blog and the "does my business need blockchain" blog.
- A sourced interbank reconciliation use case (Spunta) is added.
- Cross-border settlement now reflects Swift gpi and UETR, the end of MT coexistence on 22 Nov 2025, the GENIUS Act and Project Agorá.

Sources: GTR (Contour shutdown), Ledger Insights (Marco Polo), J.P. Morgan "Introducing Kinexys".
