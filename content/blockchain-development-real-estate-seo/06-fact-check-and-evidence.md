# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status codes: **VP** verified against a primary source (regulator, statute, court/agency page, the organization's own site); **VS** verified through reputable secondary sources only; **NV** not verifiable; **W** wrong. Where a primary site returns 403 to `curl` (sec.gov, consumerfinance.gov, cookcountyil.gov, ir.theice.com), the page was read with a web fetch tool during research.

## 1. Live-page claims (21)

See file 01 §4 for the full wording. Outcomes:

| # | Claim | Status | Evidence | Action |
|---|---|---|---|---|
| 1 | Real estate delivery "since 2014" | NV | No real estate client named on the site | Generic "since 2014" kept once [CONFIRM] |
| 2 | 1,000+ projects | NV | Approved positioning (style guide) | Kept once [CONFIRM] |
| 3 | "SEC Reg D compliant" | W (framing) | Compliance is a property of an offering, not software. SEC staff statement, 28 Jan 2026: format "does not affect application of the federal securities laws" | Removed |
| 4 | "Every contract audited" | NV | — | Replaced by "Independent contract review before launch" [CONFIRM] |
| 5 | 30–45 days to close | NV / outdated | ICE: 36.8 days for purchase loans, March 2026 (MBA Newslink) | Replaced |
| 6 | 4–7 intermediaries | NV | No source found | Removed |
| 7 | 6–10% of transaction value | NV | No source found; conflates commissions and closing costs | Removed |
| 8 | BCG $16T by 2030, "primarily real estate" | W | BCG–ADDX, Sept 2022: $16.1T for tokenized illiquid assets broadly (pre-IPO stock, real estate, private debt, funds, art…) | Removed |
| 9 | $5M → 5,000 tokens × $1,000 | Arithmetic | — | Kept as labelled worked example |
| 10 | "Thousands of accredited investors"; minimum from $500,000 | NV | — | Removed |
| 11 | Secondary trading creates "an active market" | W (misleading) | Rule 144 one-year hold for non-reporting issuers (SEC); ATS requires broker-dealer registration (SEC guide); Aspen's further offering put on hold Nov 2024 | Corrected (failure mode 2) |
| 12 | Reg D access "today" | VP (partial) | Reg D limited to accredited investors (506(c)) or ≤35 non-accredited (506(b)) | Expanded |
| 13 | Oracle / multi-signature escrow conditions | Design (accurate) | — | Kept |
| 14 | Release "within minutes" | Qualified | True only for on-chain funds the contract holds | Qualified |
| 15 | 21 days → 48–72 hours on institutional transactions | NV | Matches the site's illustrative escrow case study | Removed |
| 16 | $8M / 340 investors / 22 days case study | NV / inconsistent | Site version: $5M, labelled illustrative | Removed as result; illustrative case linked |
| 17 | Case study stack (Delaware SPV, ERC-20, Jumio, DocuSign, USDC, P2P at 1%) | Plausible components | — | Generic components kept; ERC-20 → ERC-3643; P2P → ATS |
| 18 | Paper SPV placement 60–90 days | NV | — | Removed |
| 19 | FAQ 1 (legal under exemptions; LLC; counsel first) | VP | SEC exemption rules | Kept, expanded |
| 20 | FAQ 2 (contracts automate; attorney confirms; days → hours) | Partly NV | Licensing, trust-account duties under state law | Kept, time claim removed |
| 21 | "SEC-compliant platform" (CTA) | W (framing) | As #3 | Rewritten |

## 2. Draft claims with sources

| # | Claim in the new page | Source (publisher, date) | Status |
|---|---|---|---|
| 1 | About 3,600 recording jurisdictions | ALTA citing PRIA, 20 Aug 2019 — https://alta.org/news-and-publications/news/20190820-Number-of-E-recording-Enabled-Jurisdictions-Passes-2000 | VS (ALTA quoting PRIA) |
| 2 | 2,750 e-recording jurisdictions in 49 states as of 31 Oct 2026; Vermont none | PRIA list dated 18 Nov 2026 — https://pria.us/wp-content/uploads/eRecordingCountyListPublic-11.18.2026.xlsx (page links to https://pria.us/) | VP |
| 3 | Race-notice recording acts give priority to the first bona fide purchaser to record | Cornell LII Wex, reviewed June 2025 — https://www.law.cornell.edu/wex/race-notice_statute | VS (legal reference) |
| 4 | Nearly 60% of transactions need 3–5 title issues cleared; payoffs in >90% | ALTA, March 2026 — https://www.alta.org/file/Measuring-the-Complexity-of-Title-Production.pdf | VP |
| 5 | Owner's policy ~0.5% of price, one-time fee | ALTA homeowner FAQ — https://www.alta.org/business-operations/marketing/resource-files/homeowner-the-faqs-of-title-insurance-for-homeowners.pdf | VP (undated) |
| 6 | ALTA Best Practices 5.0 effective 8 Oct 2026 | ALTA Best Practices document — https://www.alta.org/policies-and-standards/best-practices/download?bestPracID=117&type=pdf | VP |
| 7 | At least 45 states had passed RON laws by Sept 2023 | ALTA, 14 Sep 2023 — https://www.alta.org/news-and-publications/news/20230914-California-Passes-RON-Legislation | VP (dated; 2026 count NV) |
| 8 | SECURE Notarization Act H.R. 1777 / S. 1561 in committee | govinfo bill status XML, updated 23 Nov 2026 — https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr1777.xml | VP |
| 9 | MERS eRegistry passed 3 million eNotes (March 2026) | ICE, 11 Mar 2026 — https://ir.theice.com/press/news-details/2026/ICE-Announces-MERS-eRegistry-Surpasses-3-Million-eNotes/default.aspx | VP |
| 10 | Fannie Mae requires eNote registration on the MERS eRegistry within one business day | Fannie Mae Selling Guide B8-8-02 — https://selling-guide.fanniemae.com/sel/b8-8-02/requirements-creating-closing-and-correcting-enotes | VP (read via search extract) |
| 11 | 36.8-day average purchase-loan close, March 2026; ~26 days lock to close | MBA Newslink citing ICE Mortgage Monitor, May 2026 — https://newslink.mba.org/mba-newslinks/2026/may/ice-mortgage-monitor-home-prices-post-strongest-monthly-gain-in-nearly-two-years/ | VS (ICE page itself did not show the figure) |
| 12 | Cook County Velox.RE pilot 2016–17; final report May 2017 (digitize and standardize first); Recorder merged into Clerk 7 Dec 2020 | Illinois Blockchain Initiative (Medium), 31 May 2017 — https://medium.com/the-illinois-blockchain-initiative/blockchain-cook-county-final-report-1f56ab3bf89 ; Cook County — https://www.cookcountyil.gov/agency/recorder-deeds | Pilot VS; merger VP |
| 13 | Lantmäteriet testbed 2016–2018 (ChromaWay, Telia, Kairos Future, banks); live demo June 2018; handwritten-signature requirement blocked adoption | CoinDesk 2017–2018; CIO Dive; Kairos Future report 2017 | VS |
| 14 | South Burlington, Vermont pilot with Propy, 2018; deed recorded in city land records | Cointelegraph; Inman, 15 Mar 2018 | VS |
| 15 | Teton County MOU with Medici Land Governance, 2018; later use not confirmed | Ledger Insights; ALTA news, 8 Jan 2019 | VS (current use NV) |
| 16 | Bergen County five-year agreement with Balcony, May 2025, ~370,000 deeds, Avalanche; rollout status not confirmed | Bergen County Clerk — https://www.bergencountyclerk.gov/News/View/2335 ; Balcony press release | Contract VP; go-live NV |
| 17 | Propy: Kyiv sale on Ethereum (2017); Gulfport, FL NFT-linked sale via LLC (Feb 2022); title and escrow from 2022; acquisitions in Alabama (Nov 2025) and Florida (Mar 2026); deeds still recorded with county | Newsweek; CoinDesk 11 Feb 2022; ALTA 7 Jun 2022; HousingWire 2026; propy.com | VS / company |
| 18 | Aspen Digital: ~$18M, ~18.9% indirect equity, Rule 506(c), 2018; tZERO ATS trading 2020; RSRV further offering on hold Nov 2024 | Aspen Times / Commercial Observer 2018; CoinDesk July 2020; tZERO releases | VS + company |
| 19 | RealT: Detroit suit (July 2025) over code violations at 400+ homes; TRO 22 July 2025 barring rent at non-compliant homes; special fiduciary approved April 2026 over ~700 properties; voluntary liquidation announced July 2026 | City of Detroit — https://detroitmi.gov/news/city-scores-major-win-tenants-living-troubled-real-token-properties-are-subject-sweeping-lawsuit ; Michigan Public 2 May 2026; Outlier Media July 2026 | Suit and TRO VP; fiduciary and liquidation VS |
| 20 | Figure on Provenance; Nasdaq listing Sept 2025 | HousingWire; Decrypt, Sept 2025 | VS |
| 21 | Dubai Land Department Prypco Mint, May 2025, XRP Ledger, UAE ID holders at launch | Ledger Insights; The Defiant, May 2025 | VS |
| 22 | CityDAO bought ~40 acres in Park County, WY in 2021 via a Wyoming DAO LLC | Wyoming Public Media, 12 Nov 2021 and 25 Jan 2022 | VS |
| 23 | Wyoming DAO supplement in force 1 July 2021 | Wyoming Legislature, SF0038 enrolled act — https://www.wyoleg.gov/2021/Enroll/SF0038.pdf | VP |
| 24 | 506(c) minimum-investment verification relief at $200,000 (individuals) / $1,000,000 (entities), 12 Mar 2025 | SEC no-action letter to Latham & Watkins — https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-corporation-finance-no-action/latham-watkins-503c-031225 | VP |
| 25 | Reg A Tier 2 $75M; Reg CF $5M | SEC compliance guide — https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/facilitating-capital-formation-expanding-investment-opportunities-improving-access-capital-private | VP |
| 26 | Rule 144: one year for non-reporting issuers | SEC Rule 144 guide — https://www.sec.gov/files/info/smallbus/secg/rules144-145-secg.htm | VP |
| 27 | ATS must register as broker-dealer and file Form ATS | SEC broker-dealer guide | VP |
| 28 | Transfer agent registration required for Section 12 securities | 15 U.S.C. 78q-1(c) — https://www.law.cornell.edu/uscode/text/15/78q-1 | VP |
| 29 | SEC staff statement on tokenized securities, 28 Jan 2026 | https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities | VP |
| 30 | DTC tokenization no-action letter, 11 Dec 2025 | https://www.sec.gov/files/tm/no-action/dtc-nal-121125.pdf | VP |
| 31 | SEC exemptive order for tokenized NMS stock venues, 17 Sep 2026 (Release 2026-90) | SEC press release 2026-90 | VP |
| 32 | eNote = transferable record under E-SIGN | 15 U.S.C. 7021 — https://www.law.cornell.edu/uscode/text/15/7021 | VP |
| 33 | UCC Article 12 excludes transferable records; enacted in a majority of states (33 by end of 2025) | Maine 11 MRSA §12-102 (enacted text); Wolters Kluwer, 6 Jan 2026 | Exclusion VP; count VS |
| 34 | FinCEN RRE rule postponed from 1 Dec 2025 to 1 Mar 2026 | FinCEN, 30 Sep 2025 — https://www.fincen.gov/news/news-releases/fincen-announces-postponement-residential-real-estate-reporting-until-march-1 | VP |
| 35 | Rule vacated 19 Mar 2026 (Flowers Title Companies v. Bessent, E.D. Tex.); FinCEN: no filing required while order stands; government appealed | FinCEN — https://www.fincen.gov/resources/rre/ ; Holland & Knight, 18 Jun 2026 | VP (case caption VS) |
| 36 | Residential real estate GTOs ran to 28 Feb 2026; no later renewal found | FinCEN, Oct 2025 renewal | VP (absence of renewal NV) |
| 37 | Reg X escrow cushion ≤ 1/6 of annual disbursements; annual analysis | 12 CFR 1024.17 — https://www.consumerfinance.gov/rules-policy/regulations/1024/17/ | VP |
| 38 | TRID: Closing Disclosure received ≥3 business days before consummation | 12 CFR 1026.19(f)(1)(ii)(A) (eCFR) | VP |
| 39 | GENIUS Act signed 18 Jul 2025; effective by Jan 2027 at the latest | White House fact sheet; CRS IN12553 | VP |
| 40 | FHFA June 2025 order on crypto as reserves; no evidence of implementation | Senate Banking Committee letter, 24 Jul 2025 (confirms directive) | VS |
| 41 | IC3 2025: real estate 12,368 complaints / $275.1M; BEC 24,768 / ~$3.05B | IC3 2025 Annual Report — https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf | VP (BEC count aligned from a scrambled table extract) |
| 42 | Cost ranges | Site's `/cost/asset-tokenization-cost` page; style guide (enterprise pilot from $80,000) | Company [CONFIRM for assessment and pilot rows] |

## 3. Claims deliberately not used

- **"Meridio shut down in 2020"**, **Elevated Returns/hotel sold**: not verified.
- **CityDAO wind-down figures** (May 2024 vote, $3.08M returned): low-grade secondary sources only. The page mentions only the 2021 purchase.
- **Lofty**: model (Algorand, LLC per property) is secondary only; a California DFPI enforcement record dated Nov 2022 could not be read (403). Not named on the page.
- **RedSwan** figures ($300M tranche, "$5B tokenized"): company claims, unverified. Not named.
- **Harbor**: failed South Carolina student-housing tokenization and BitGo acquisition (Feb 2020) are secondary; left out to keep the table to verifiable outcomes.
- **URPERA adoption count** (37 + DC per 2021 secondary): not verified; page says "many states".
- **2026 RON state count** (vendor claims of 49 + DC): not verified.
- **Georgia NAPR / Bitfury**: secondary; outside US focus.
- **Balcony's "90% faster processing"**: company claim.
- **Propy "licensed in all 50 states"**: unreliable source.
- **SEC proposed "Regulation Crypto Assets"** (18 Aug 2026): not adopted and aimed at non-security crypto assets; not relevant to property tokens.
- **BCG–ADDX $16.1T and other forecasts**: not used to size anything.

## 4. Company claims needing confirmation

1. "Built blockchain systems since 2014 across 1,000+ projects" (no real estate client named on the site).
2. "Mutual NDA before the first call."
3. DEED method name, stage outputs and week ranges.
4. Cost rows not on the cost page: assessment from $15,000; closing/escrow/deed-record pilot from $80,000, 12–20 weeks.
5. Independent smart contract review and a parallel run before launch.
6. Scope statement: not a title insurer, escrow agent, broker-dealer, transfer agent or law firm; does not sell or market tokens.
7. Whether any real (non-illustrative) real estate project can be named with permission.
