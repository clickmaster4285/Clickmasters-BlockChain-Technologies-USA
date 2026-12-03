# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status values: **Verified** (primary/official source read), **Verified (secondary)** (reputable secondary source; primary not reachable or not specific), **Company claim** (cannot be verified externally), **Unverified**, **Outdated**, **Wrong/Overstated**.

Each row states exactly what the source supports. Nothing in the draft cites a source for something it does not say.

## Part A — Claims on the current page

| # | Exact current claim | Evidence | Status | Action |
|---|---|---|---|---|
| A1 | "Supply chain fraud costs US businesses $950 billion annually." | No original source found in searches for the figure | **Unverified** | Remove |
| A2 | "1,000+ blockchain projects" (hero, credibility) | Approved style-guide positioning; not on homepage/About/Organization schema (finance audit, file 01 of that package) | **Company claim** | Removed from this page; [CONFIRM] |
| A3 | "Counterfeit goods alone account for 3.3% of global trade — $509 billion — according to the OECD." | That is the OECD/EUIPO 2019 estimate for **2016**. The latest edition, *Mapping Global Trade in Fakes 2025* (May 2025), gives **up to 2.3% of world trade, USD 467 billion, 2021 data**. https://www.oecd.org/en/about/news/press-releases/2025/05/global-trade-in-fake-goods-reached-USD-467-billion-posing-risks-to-consumer-safety-and-compromising-intellectual-property.html (oecd.org returns 403 to curl; content confirmed through the search index and the full-report URL https://www.oecd.org/en/publications/mapping-global-trade-in-fakes-2025_94d3b29f-en/full-report.html) | **Outdated** | Replaced with 2025 figure |
| A4 | "We have built supply chain traceability systems on blockchain since 2014" / "Supply chain since 2014" | No evidence of supply-chain-specific delivery since 2014 | **Company claim** | Qualified to "built blockchain systems since 2014"; [CONFIRM] |
| A5 | "FDA traceability-ready" | No FDA program certifies readiness | **Overstated** | Remove |
| A6 | "CBP import/export integration"; "CBP 10+2 Importer Security Filing data" | No delivered integration evidenced; ISF is an ocean-shipment filing (logistics scope) | **Unverified** | Remove |
| A7 | "USDA National Bioengineered Food Disclosure Standard" as alignment item | Real standard, not a traceability obligation | **Irrelevant** | Remove |
| A8 | FSMA 204 / DSCSA "compliance" (no dates) | Rules real; timelines changed (see B5–B9) | **Incomplete** | Rewrite with dates |
| A9 | "highest-value blockchain use case in manufacturing" | No source | **Unverified superlative** | Remove |
| A10 | Smart contracts "eliminating the 30–60 day payment cycle"; release "on GPS confirmation" | No source; payment terms are commercial | **Unverified** | Remove |
| A11 | Immutable temperature record "is a compliance requirement" | Rules require records, not immutability | **Overstated** | Qualified (cold chain use case) |
| A12 | Case study: "100% DSCSA Compliance, 40% Audit Cost Reduction"; Fabric network with "12 suppliers and 3 logistics providers"; "under 200ms"; "3 business days to 4 minutes" | `/case-studies/case-study-supply-chain-blockchain-pharma` is labelled "Illustrative case study: this scenario and its reported metrics are examples only and are not verified client results", and states **different** figures (90% audit cost reduction, $84,000 → $8,400, 3–5 days → 200ms, 4,200 pharmacy accounts) | **Not a verified result; internally inconsistent** | Remove section; link the illustrative page with label |
| A13 | Suppliers use API/web portal, no nodes | Standard architecture | **Accurate (design statement)** | Keep |
| A14 | ERP integration via API (SAP, Oracle, Dynamics) | Cost guide prices each integration | **Accurate** | Keep + ranges |

## Part B — Claims used in the new draft

| # | Draft claim | Source (date) | Status |
|---|---|---|---|
| B1 | Counterfeit and pirated goods up to 2.3% of world trade in 2021, about $467bn | OECD/EUIPO press release, May 2025 (URL in A3) | Verified (via search index; site blocks bots) |
| B2 | Walmart asked leafy green suppliers in 2018 to trace to farm by Sept 2019; pilot cut trace time ~7 days → 2.2 seconds; runs on Food Trust / Hyperledger Fabric | Walmart press release, 24 Sep 2018 https://corporate.walmart.com/news/2018/09/24/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens ; Fabric per TechCrunch 24 Sep 2018. Mango attribution per Walmart Global Tech blog https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/blockchain-in-the-food-supply-chain.html | Verified (pilot figure, 2018). Current scope of Walmart's use **not public**: stated as such |
| B3 | IBM still offers Food Trust | https://www.ibm.com/food (page live, undated) | Verified (secondary: product page) |
| B4 | NABP acquired the MediLedger Product Verification System from Chronicled (June 2023); used in Pulse by NABP for DSCSA | NABP news release, 14 Jun 2023 https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/ | Verified |
| B5 | Tracr: >5 million rough diamonds registered at source; GIA agreed (29 May 2026) to take a 30% stake | GIA release https://www.gia.edu/gia-news-press/gia-and-tracr | Verified |
| B6 | TradeLens closure announced 29 Nov 2022; planned offline by end of Q1 2023; not commercially viable; "full global industry collaboration" not achieved; 300+ members | Maersk release 29 Nov 2022 https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens ; member count per Maersk/IBM coverage (Computerworld, The Register, Nov 2022) | Verified (actual offline date not separately confirmed; draft says "planned") |
| B7 | "Other carriers had little reason to put their operating data on a platform run by a rival" | Widely reported analysis of TradeLens adoption (FreightWaves, Nov 2022); Maersk's statement refers only to collaboration not achieved | **Interpretation**, phrased as reasoning, not as a quote |
| B8 | FSMA 204: Food Traceability List; KDEs for CTEs (harvesting, cooling, initial packing, first land-based receiving, shipping, receiving, transformation); traceability plan; records within 24 hours; electronic sortable spreadsheet when needed | FDA rule page https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods (final rule FR 2022-24417, Nov 2022) | Verified |
| B9 | FSMA 204 compliance date 20 Jan 2026; FDA proposed 30-month extension (Aug 2025, FR 2025-14967); Public Law 119-37 (H.R. 5371, enacted 12 Nov 2025) bars FDA from enforcing before 20 July 2028 | FDA rule page ("Congress directed FDA not to enforce… before July 20, 2028"); https://www.federalregister.gov/documents/2025/08/07/2025-14967/… ; https://www.congress.gov/119/plaws/publ37/PLAW-119publ37.htm | Verified. Note: the FDA page still also shows "compliance date is January 20, 2026" in its Getting Started box; the draft states both facts accurately |
| B10 | FTL examples: leafy greens, fresh-cut fruit, shell eggs, finfish, soft cheeses | FDA Food Traceability List (linked from B8 page) | Verified |
| B11 | "The rule specifies the records, not the technology" | The rule text sets record content and availability; it does not mandate a technology | Verified (by reading of rule summary) |
| B12 | DSCSA: interoperable electronic package-level tracing; verification; notify FDA within 24 hours after determining illegitimacy | FDA DSCSA overview https://www.fda.gov/drugs/drug-supply-chain-integrity/drug-supply-chain-security-act-dscsa (content current as of 16 Oct 2025) | Verified |
| B13 | Enhanced requirements effective 27 Nov 2023 with one-year stabilization period | FDA stabilization-period guidance/communications; DLA Piper, 14 Jan 2025 https://dlapiper.com/insights/publications/2025/01/certain-dscsa-deadline-extensions-set-to-eclipse-in-2025 | Verified (secondary) |
| B14 | Exemptions ended 27 May 2025 (manufacturers, repackagers), 27 Aug 2025 (wholesale distributors), 27 Nov 2025 (dispensers with 26+ full-time pharmacists/technicians) | DLA Piper (above); HDA fact sheet https://hda.org/Accelerator/media/PDFs/Resources/Pharmaceutical%20Traceability/HDA%20Resources/HDA_FactSheet_FDAs-Updated-Exemptions.pdf | Verified (secondary) |
| B15 | Small dispensers exempt from certain requirements until 27 Nov 2027 | FDA exemptions page (last updated 26 Aug 2026) https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act | Verified |
| B16 | UFLPA rebuttable presumption effective 21 June 2022; Xinjiang or Entity List; exception needs clear and convincing evidence, tracing, complete responses to CBP | CBP UFLPA page (modified 14 Sep 2026) https://www.cbp.gov/trade/forced-labor/UFLPA | Verified |
| B17 | Entity List: 43 additions announced end of July 2026; DHS update 28 Oct 2026 | Covington, Aug 2026 https://www.cov.com/en/news-and-insights/insights/2026/08/dhs-expands-uflpa-entity-list-amid-intensifying-enforcement-landscape ; Thomson Reuters 4 Aug 2026; DHS list page "Last Updated: 10/28/2026" https://www.dhs.gov/uflpa-entity-list | Verified (43 additions secondary; update date primary) |
| B18 | EUDR applies from 30 Dec 2026 (large and medium operators), 30 June 2027 (micro and small); commodities cattle, cocoa, coffee, oil palm, rubber, soya, wood; plot geolocation | EC page https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en ; Regulation (EU) 2025/2650 (EY, 20 Jan 2026) | Verified |
| B19 | Battery passport required from 18 Feb 2027 for EV, LMT and industrial batteries >2 kWh; other product groups via ESPR delegated acts | EC page https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en ("indicative"); BSI blog on later delegated acts | Verified (EC marks timelines indicative) |
| B20 | GS1 EPCIS 2.0 adds REST API and JSON; GS1 US DSCSA guidance built on EPCIS; GS1 US FSMA 204 guidance maps CTEs | GS1 EPCIS page https://www.gs1.org/standards/epcis (403 to curl; via search index); GS1 EPCIS 2.0 launch PDF (June 2022); GS1 US FSMA 204 resources (Food Safety Magazine) | Verified (secondary) |
| B21 | W3C Verifiable Credentials 2.0 became W3C Recommendations in 2025 | W3C news https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation | Verified (year; exact day not used) |
| B22 | Hyperledger Fabric v2.5 LTS, 3.x BFT ordering; Besu removing Tessera privacy | Verified for the finance package on 3 Dec 2026 (file 06 there) | Verified (reused) |
| B23 | Hedera Consensus Service: public network, council governance, ordered timestamped messages; contents public unless encrypted | Hedera documentation (general product description) | Verified (general) |
| B24 | ERP integration: SAP $40k–$100k (+8–16 wks); Oracle Fusion $35k–$90k (+6–14); Dynamics $30k–$75k (+6–12); custom $25k–$80k (+4–12) | Live `/cost/enterprise-blockchain-cost` (fetched 3 Dec 2026) | Company published range; [CONFIRM] current |
| B25 | Assessment $15k–$30k / 2–4 wks; pilot from $80k / 12–18 wks; supply chain traceability pilot $120k–$200k; full from $350k; consortium from $430k / 36–52 wks; monitoring $2k–$5k/mo; node hosting $3k–$10k/mo | Style guide (pilot $80k) + live cost guide | Company published range; [CONFIRM] |
| B26 | "Building blockchain systems since 2014" | Style guide | Company claim [CONFIRM] |
| B27 | TRACE method, GS1 EPCIS-first design, independent review before go-live, no ready-made SaaS, mutual NDA before first call | Company process statements | Company claim [CONFIRM] |

## Part C — Claims deliberately not used

| Claim seen in research | Why not used |
|---|---|
| Forrester: >90% of enterprise DLT projects (2015–2017) discontinued | Quoted only second-hand (TechTarget 2019), no primary link |
| Market size figures (IMARC $1.17B 2024; Fortune Business Insights $20.16B 2024) | Contradict each other by ~17×; third-party estimates |
| CBP detention totals ("~$4bn", "24,300 shipments") | Sources disagree; not needed |
| "CBP June 2026 consolidated operational guidance" | Law-firm reports only; draft refers to "CBP importer guidance" without a date |
| Everledger status | Could not verify current status |
| MediLedger "15 nodes" | Dated (Computerworld, pre-2023) |
| Walmart current supplier mandate scope | No 2025–2026 source |
| Any Clickmasters supply chain client, outcome or metric | None verifiable; illustrative pages only |
