# 06 — Fact-Check and Evidence

**Checked:** 4 December 2026. "Fetched" means the wording was found in the text of the cited page by a direct fetch on this date.

## 1. Live hub claims

| Claim | Verdict | Action |
|---|---|---|
| "20+ Documented case studies" | 20 exactly | Replaced by "20 client case studies in 11 industries" |
| "$48M Largest TVL result" | From one study (DeFi lending at 12 months), presented as a portfolio headline | Replaced by the selected-results table naming the project |
| "94% Cost reduction shown" | From one study (US–Philippines payments) | Replaced by the study's own before/after figures |
| "0 Critical launch incidents" | Portfolio-wide claim with no source | Removed |
| Card "Result" and "Timeline" fields | Several malformed by regex extraction (file 01 §4) | Not shown on the hub |

## 2. Client case study figures used on the hub

**Status update (7 December 2026, audit fix BCT-07):** on 4 December 2026 the company said all 20 case studies are real client projects, but no project records are in the repository, every detail page and the site navigation label them illustrative, and the December audit asked that unsupported results not be presented as client work. The hub, titles and descriptions now present them as illustrative scenarios with modeled figures. If the projects are confirmed with records (client permission, contract addresses, audit reports), revert the "illustrative" wording commit and update the detail-page notice at the same time. Figures below were checked against the text of each study, not against client records.

| Figure on hub | Matches study text | Notes |
|---|---|---|
| Lending: 140% minimum ratio; 40% ETH drop over 4 hours → $3.2M undercollateralized; $48M TVL, zero bad debt at 12 months | Yes | |
| Payment rail: 200 contractors; $24,000 → $1,400 a month; 3–5 days → 15 minutes | Yes | |
| Ticketing: 2.5× cap, 20% royalty, $47,200 secondary revenue, 312 attempts blocked | Yes | |
| Procurement: 34 → 7.5 complaints a year; 60 days → 4 hours audit preparation | Yes | |
| Clinical trial: FDA finding (alterable audit trail) resolved; 2–5 days → 15 minutes | Yes | |
| Projects "between 6 weeks and about 5 months" (FAQ 7) | Durations in the studies range from 6 weeks to 22 weeks | |
| Network mix (FAQ 8, diagram) | Arbitrum, Polygon, Ethereum and Hyperledger Fabric as named in the studies | Four studies name no network |

**Not used, because the studies disagree internally or repeat figures:** escrow ("21 Days → 48 Hours" in the title vs "23 days → 47 hours" in the body); both real estate studies; pharma and automotive ("$84,000 audit cost" in both); "+8% price premium" (luxury and carbon); "340" figures.

## 3. Public deployments

| Claim | Verdict | Source |
|---|---|---|
| Kinexys: over $4 trillion since launch; average daily transactions over $7 billion | Verified (fetched) | [J.P. Morgan](https://www.jpmorgan.com/payments/newsroom/kinexys-apac-blockchain-deposit-accounts), June 2026 |
| Broadridge DLR: $345B ADV; $7.6T in October 2026 | Verified (fetched) | [PR Newswire via Finviz](https://finviz.com/news/418197/broadridges-distributed-ledger-repo-processes-76-trillion-in-october), 6 Nov 2026 |
| Visa: $7B annualized run rate, nine blockchains, up 50% in a quarter; issuers and acquirers | Verified (fetched) | [Visa](https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-expands-stablecoin-settlement-adds-five-blockchains.html), April 2026. The later "$20B" figure was only on The Block (403) and was not used |
| BENJI: $1.98B as of 29 April 2026; first US-registered money market fund using a public blockchain as its system of record | Verified (fetched) | [Stellar Development Foundation](https://stellar.org/press/franklin-templeton-stellar-development-foundation-mark-five-years-of-benji-the-first-u-s-registered-tokenized-money-market-fund) |
| Siemens: €300M; settled within minutes in central bank money; first €60M bond needed two-day settlement | Verified (fetched) | [Siemens](https://press.siemens.com/global/en/pressrelease/siemens-remains-pioneer-another-digital-bond-successfully-issued-blockchain), Sept 2024 |
| Hong Kong: about HK$10B in four currencies; "first digital bond offering in the world that integrates tokenised central bank money"; T+1 | Verified (fetched) | [HKMA](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2025/11/20251111-6/), 11 Nov 2025 |
| Walmart: mango trace 7 days → 2.2 seconds; leafy-green suppliers required | Verified (fetched); the page is undated, so "pilot" is stated | [LF Decentralized Trust](https://lfdecentralizedtrust.org/case-studies/walmart-case-study) |
| TradeLens: over 300 members; "full global industry collaboration has not been achieved" | Verified (fetched) | [The Maritime Executive](https://maritime-executive.com/article/maersk-and-ibm-abandon-blockchain-tradelens-platform) |
| ASX: Accenture review; "significant challenges in the technology design"; A$245–255M pre-tax write-off | Verified (fetched) | [iTnews](https://www.itnews.com.au/news/asx-axes-blockchain-based-core-replacement-587904), 17 Nov 2022 |
| Marco Polo: liquidators; about €5.2M debt; we.trade forced to shut down in June 2022 | Verified (fetched) | [Global Trade Review](https://www.gtreview.com/news/fintech/marco-polo-brings-in-liquidators-as-funds-run-dry/), Feb 2023 |
| FTC expects a reasonable basis for objective claims | Supported (policy statement) | [FTC](https://www.ftc.gov/legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation). ftc.gov returns 404 to scripted requests, including its home page; URL confirmed by search |

## 4. `[CONFIRM]` items

1. Mutual NDA before the first call.
2. Reference calls and sharing audit reports or contract addresses with prospects (body and FAQ 3).

## 5. Legal notes (not legal advice)

- FTC Act Section 5 and the 1983 substantiation policy: keep records of the baseline, method and data behind every published figure.
- Endorsement Guides (16 CFR Part 255): if results are not typical, say what generally expected results are; the hub states that results depend on starting point and volume.
- Consumer Reviews and Testimonials Rule (16 CFR Part 465, effective 21 October 2024): bans testimonials that misrepresent the reviewer or their experience. The real estate study quotes "Investor #7"; keep the source of that quote on file.
- Naming third parties: the DeFi Arbitrum study names Trail of Bits as auditor. Confirm the client permits it, or link the public report.

## 6. Considered and left out

BlackRock BUIDL (2026 figures conflict across aggregators; the only fetched figure is from March 2025); De Beers Tracr (GIA page 403); Stripe stablecoin accounts (product availability, not an outcome); WEF and Constellation pilot statistics (snippet only).
