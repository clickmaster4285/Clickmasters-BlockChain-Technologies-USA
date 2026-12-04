# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status key: **Verified**, **Partly verified**, **Not verified**, **Wrong**. The full evidence table is in the appendix.

## 1. Live-page claims

| # | Live claim | Status | Outcome |
|---|---|---|---|
| 1 | "2–5% … 3–10 day settlement" | Partly verified (cost, some corridors) / Wrong (speed) | Replaced |
| 2 | "0.1–0.5% with 4-minute settlement" | Partly verified (on-chain leg) / Not verified (4 minutes) | Removed |
| 3 | "$50M/month … saves $750,000–$2,000,000" | Wrong (inputs imply $9.0m–$29.4m) | Removed |
| 4 | "$1.2M annual saving documented" | Not verified | Removed |
| 5 | Neobank deposits into Aave Arc / Compound Treasury at 4–7% | Wrong (deposits at partner banks; products defunct; no source for yield) | Withdrawn |
| 6 | Smart contracts automate KYC/AML/sanctions; reduce FTE cost | Wrong as worded; Not verified (FTE) | Reframed |
| 7 | FAQ: "most states require" a separate VC licence | Partly verified | Rewritten |
| 8 | "Since 2014", "1,000+ projects" | Company positioning | [CONFIRM] |

## 2. Claims used in the new page

| Page claim | Source | Source date | Status |
|---|---|---|---|
| Swift: 90% to beneficiary bank within 1 hour; 43% to end customer | Swift | Oct 2024 | Verified (403 to curl; search snippets of Swift pages) |
| World Bank: $200 transfer average 6.49% (Q1 2025) | World Bank RPW | Mar 2025 | Verified (403 to curl) |
| Visa US USDC settlement, Dec 2025 | Visa | 16 Dec 2025 | Verified |
| Mastercard stablecoin settlement, Jun 2026 | Mastercard | 3 Jun 2026 | Verified (403 to curl) |
| Synapse shortfall ~$60–90m | CFPB | Aug–Sep 2025 | Verified (403 to curl) |
| Stripe completed Bridge acquisition, Feb 2025 | Stripe | Feb 2025 | Verified |
| Western Union USDPT launched May 2026 | The Block | 4 May 2026 | Verified (403 to curl) |
| Coinbase/Morpho loans Jan 2025; $1bn+ by Oct 2025 | The Block | 2025 | Verified (403 to curl) |
| Aave Arc effectively empty | Aave governance forum | 20 Jun 2023 | Verified |
| Compound Treasury not operating; reported closed by 2023 | Secondary source | ~2023 | Partly verified (worded "reported") |
| Celsius, Voyager, BlockFi bankruptcies 2022 | The Block; Fortune | 2022 | Verified |
| FDIC misrepresentation rule (12 CFR 328 subpart B) | eCFR | 2022 | Verified |
| GENIUS Act: no interest to holders; effective 18 Jan 2027 | Statute; OCC | 2025–2026 | Verified |
| OCC final rule Oct 2026 (yield ban, two-day redemption) | OCC Bulletin 2026-50 | 21 Oct 2026 | Verified |
| Treasury AML and state-regime rules still proposed | Federal Register | Apr–Jun 2026 | Verified |
| BSA program for MSBs (31 CFR 1022.210) | eCFR | current | Verified |
| Travel Rule $3,000 | 31 CFR 1010.410(f); FinCEN | 2019 | Verified |
| OFAC virtual currency guidance | OFAC | 15 Oct 2021 | Verified |
| FATF: 83% of surveyed jurisdictions passed Travel Rule laws | FATF | Jul 2026 | Verified |
| FinCEN 2019 CVC guidance (exchangers/administrators are money transmitters) | FinCEN | 9 May 2019 | Verified (PDF moved; linked to FinCEN's current guidance page) |
| CSBS: 31 states enacted MTMA in full or part; VC article optional | CSBS | 17 Nov 2026 | Verified |
| California DFAL licensing mandatory 1 Jul 2026 | DFPI | Jul 2026 | Verified (403 to curl) |
| NY BitLicense regime | NYDFS | current | Verified |
| 2025 OCC, FDIC, Fed crypto letters | OCC IL 1183; FDIC FIL-7-2025; Fed | Mar–Apr 2025 | Verified |
| CLARITY Act: House Jul 2025; Senate cloture failed Sep 2026 | Law-firm reports | Sep–Oct 2026 | Verified (secondary) |
| CFPB 1033 final Oct 2024; reconsideration from 2025 | CFPB; trade press | 2024–2026 | Partly verified (current dates unconfirmed) |

## 3. Claims deliberately not used

- Stablecoin market size (~$282bn) and USDT/USDC figures — secondary aggregators.
- PYUSD supply, Zelle stablecoin details, MoneyGram — not confirmed.
- OCC conditional trust charters (Bridge, Circle, Paxos, 2026) — reported by competitor research, not fact-checked.
- FHFA crypto-in-mortgage directive — not relevant enough.
- FDIC custodial-account proposal — 2026 status unknown.

## 4. Company claims

| Claim | Status |
|---|---|
| Since 2014; 1,000+ projects | [CONFIRM] |
| Mutual NDA before the first call | [CONFIRM] |
| RAILS method, outputs and week ranges | [CONFIRM] |
| Timeline for provider integration (6–12 weeks) | [CONFIRM] |
| Independent review before go-live | [CONFIRM] |
| Scope: does not hold licences, custody funds, issue stablecoins or give legal advice | [CONFIRM] |
| Any real fintech client | None named; the cross-border payment case study is labelled illustrative |

---

## Appendix: full evidence table (research run, 3 December 2026)

Checked 3 Dec 2026. Status key: **Verified** / **Partly verified** / **Not verified** / **Wrong**.
Primary sources are used where they could be reached. Rows that rely on law-firm or trade-press summaries say so.

---

### PART A: Claims on the live page

#### A1. Cross-border cost and speed, and the savings maths

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| "Correspondent banking charges 2–5%" | Retail remittance costs are higher than this: the World Bank RPW global average for sending $200 was 6.49% in Q1 2025 (6.26% in Q4 2024). A later RPW site snapshot shows 6.36% (updated Aug 2025). The SDG target is 3% by 2030. For large B2B wires, cost is usually a flat wire fee plus an FX spread, not a 2–5% fee. No primary source supports one 2–5% figure for B2B. Vendor blogs quote 2–4% (Ramp) and 3–7% (Tazapay). | https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf ; https://remittanceprices.worldbank.org ; https://ramp.com/blog/b2b-stablecoin-payments | Mar 2025; Aug 2025 | **Partly verified**: the range fits some corridors and small payments, not B2B as a whole. Cite the RPW figure and say which segment it covers. |
| "3–10 day settlement" | Swift data for Oct 2024: 90% of cross-border payments on Swift reached the beneficiary bank within 1 hour. Only 43% reached the end customer's account within 1 hour. The G20 target is 75% to the end customer within 1 hour by 2027. A 3–10 day range is outdated as a general claim, though delays still happen on some corridors and at the last mile. | https://www.swift.com/news-events/news/swift-data-shows-focus-needed-beneficiary-leg-faster-international-payments (403 to our fetch; figures confirmed via search snippets of the Swift page) | Oct–Nov 2024 | **Wrong** as a general statement |
| "Blockchain rails reduce cost to 0.1–0.5%" | On-chain network fees are often under $1 per transfer (Stripe). Total cost depends on on-ramp and off-ramp fees and FX. Vendor ranges are 0.1–1.5% on-ramp and 0.5–2% off-ramp, or 0.5–2.5% all-in (Tazapay). I found no primary or official source for 0.1–0.5% all-in. | https://stripe.com/resources/more/b2b-stablecoin-payments ; https://tazapay.com/guides/stablecoin-payments-guide-global-businesses | 2025–2026 (vendor) | **Partly verified**: true for the on-chain leg only. Say that ramps and FX are extra. |
| "4-minute settlement" | No source found. On-chain finality on Solana, Base and similar chains is seconds to minutes. End-to-end time depends on the off-ramp, local payout rails and compliance holds. | — | — | **Not verified**: remove the exact figure or replace it with "minutes on-chain; payout timing depends on local rails" |
| "A FinTech processing $50M/month … saves $750,000–$2,000,000 annually" | The maths does not match the page's own inputs. $50M a month is $600M a year. A spread of (2–5%) minus (0.1–0.5%) gives 1.5% to 4.9%, which is **$9.0M to $29.4M** a year. The page's $0.75–2.0M figure implies a saving of only about 0.125–0.33%. That smaller saving is actually more realistic for B2B flows, but then the 2–5% baseline is wrong. | Calculation | — | **Wrong**: inputs and output are inconsistent. Use a worked example with stated assumptions, or drop it. |
| "Case study: $1.2M annual saving documented" | No client, date or documentation is given, and I found no public source. | — | — | **Not verified**: remove it, or attribute it to a named and approved client with the method shown |

#### A2. "Neobank holding $500M in user deposits can deploy a portion to permissioned DeFi (Aave Arc, Compound Treasury) earning 4–7%"

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Neobank "holding" user deposits | A non-bank neobank does not hold deposits. Funds sit at partner banks, usually in custodial/FBO accounts that rely on FDIC pass-through insurance. The Synapse collapse showed what goes wrong when ledgers don't match. Putting customer funds into DeFi would conflict with the bank program agreement and the basis for deposit insurance. | https://www.fdic.gov/news/financial-institution-letters/2024/requirements-custodial-deposit-accounts-transactional ; https://www.consumerfinance.gov/enforcement/actions/synapse-financial-technologies-inc/ | Sep 2024; Sep 2025 | **Wrong** framing |
| FDIC misrepresentation rule | 12 CFR 328 subpart B (final rule 2022, 87 FR 33420) prohibits false or misleading statements about deposit insurance, including implying that non-deposit products such as crypto are insured. A separate signs and advertising final rule was published 18 Jan 2024 (89 FR 3504). | https://www.ecfr.gov/current/title-12/chapter-III/subchapter-B/part-328/subpart-B ; https://www.federalregister.gov/documents/2024/01/18/2023-28629/fdic-official-signs-and-advertising-requirements-false-advertising-misrepresentation-of-insured | 2 Jun 2022; 18 Jan 2024 | **Verified** (the brief's "2024" date for subpart B is wrong: subpart B dates from 2022, and 2024 is the signs/ads rule) |
| Aave Arc as a live option | Launched 5 Jan 2022 with Fireblocks as whitelister and 30 institutions. By June 2023 the governance forum said TVL had peaked near $8M and Arc was "basically empty" after a withdrawal in November 2022. The community preferred V3 and GHO. I found no formal deprecation vote, but it is not a functioning venue. | https://www.theblock.co/news/defi/2022-01-05-aave-arc-permissioned-defi-platform-fireblocks-first-whitelister-129277 ; https://governance.aave.com/t/aave-arc-what-happened/13758 | 5 Jan 2022; 20 Jun 2023 | **Wrong** (defunct in practice) |
| Compound Treasury as a live option | Launched June 2021 (USD→USDC with Circle and Fireblocks, 4% fixed). One secondary source (TechFlow) says it was shut down by Q1 2023. I found no official Compound Labs closure notice, and nothing shows it operating now. | https://blockworks.co/news/compound-is-marrying-a-cefi-business-model-with-a-defi-protocol ; https://techflowpost.com/en-US/article/12314 | 2021; ~2023 | **Not verified** as live. Its discontinuation is reported by a single source. Do not cite it as current. |
| "4–7% yield" | No dated source. DeFi stablecoin rates float and track T-bill rates and demand. Any figure needs a date and a source. | — | — | **Not verified** |
| Regulator stance: OCC | IL 1179 (Nov 2021) required supervisory non-objection. IL 1183 (7 Mar 2025) rescinded it and reaffirmed custody, stablecoin and node activities as permissible. It is not a blanket authorisation, and it does not cover investing deposits in DeFi. | https://occ.gov/news-issuances/bulletins/2025/bulletin-2025-2.html ; https://comptrollerofthecurrency.gov/topics/charters-and-licensing/interpretations-and-actions/2025/int1183.pdf | 7 Mar 2025 | **Verified** |
| Regulator stance: Fed | On 24 Apr 2025 the Fed withdrew SR 22-6 (prior notification) and SR 23-8 (dollar-token non-objection). Note: the 2023 letter is **SR 23-8, not SR 23-7**. The Fed also withdrew from the Jan and Feb 2023 joint statements. | https://www.federalreserve.gov/newsevents/pressreleases/bcreg20250424a.htm | 24 Apr 2025 | **Verified** |
| Regulator stance: FDIC | FIL-7-2025 (28 Mar 2025) rescinded FIL-16-2022. Permissible crypto activities no longer need prior notice, but safety and soundness still apply. | https://fdic.gov/news/financial-institution-letters/2025/fdic-clarifies-process-banks-engage-crypto-related | 28 Mar 2025 | **Verified** |

#### A3. "Smart contracts executing KYC, AML monitoring and sanctions screening automatically … reduces compliance FTE cost"

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Compliance can be automated in smart contracts | BSA/AML program duties sit with the institution. MSBs (31 CFR 1022.210) must have a written program, a designated compliance officer, training and independent review, and must file SARs and CTRs. Code can support screening and allowlisting, but cannot replace the program or human SAR decisions. | https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022 | current | **Wrong** as worded: rephrase as "automates parts of screening and monitoring inside a compliance program" |
| Travel Rule applies | 31 CFR 1010.410(f) applies to transmittals of $3,000 or more. FinCEN's 2019 CVC guidance confirms it covers CVC transfers by MSBs. The 2020 FinCEN/Fed proposal to lower the cross-border threshold to $250 was **not confirmed** as finalised. | https://www.federalregister.gov/documents/2020/10/27/2020-23756/threshold-for-the-requirement-to-collect-retain-and-transmit-information-on-funds-transfers-and ; https://www.fincen.gov/sites/default/files/2019-05/FinCEN%20CVC%20Guidance%20FINAL.pdf | 9 May 2019; 27 Oct 2020 | **Verified** ($3,000); $250 status not verified |
| OFAC expectations | OFAC's Sanctions Compliance Guidance for the Virtual Currency Industry (15 Oct 2021) sets a risk-based program, list and geographic (IP) screening, testing and auditing. | https://ofac.treasury.gov/recent-actions/20211015 | 15 Oct 2021 | **Verified** |
| Stablecoin issuers must be able to freeze and block | The FinCEN/OFAC GENIUS Act AML NPRM (announced 8 Apr 2026; published in the FR on 10 Apr 2026) treats permitted payment stablecoin issuers (PPSIs) as BSA financial institutions, no longer MSBs. It requires a sanctions program and the technical ability to block, freeze and reject transactions. A CIP companion NPRM followed on 22 Jun 2026. Neither is final yet. | https://www.govinfo.gov/content/pkg/FR-2026-04-10/html/2026-06963.htm ; https://www.fincen.gov/news/news-releases/treasury-proposes-rule-implement-genius-acts-requirements-counter-illicit ; https://www.govinfo.gov/content/pkg/FR-2026-06-22/html/2026-12460.htm | 10 Apr 2026; 22 Jun 2026 | **Verified** (proposed) |
| "Reduces compliance FTE cost" | No quantified source. | — | — | **Not verified** |

#### A4. FAQ: "Can a FinTech with a money transmitter licence operate a crypto exchange?"

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| "Most states require amendment or a separate virtual currency licence" | This oversimplifies. The MTMA has an **optional Article XIII (virtual currency)**. Many adopting states left it out (for example, Indiana in 2023). Treatment varies by state, and some states issue guidance instead (Colorado interim guidance, Dec 2025). CSBS says **31 states** have enacted the MTMA in full or in part (page dated 17 Nov 2026). Other counts conflict: Womble Bond Dickinson cited 35 in August 2026, and Vixio in July 2026 reported 13 full plus 9 partial. | https://www.csbs.org/node/231461 ; https://banking.colorado.gov/sites/banking/files/documents/Interim_Guidance_Cryptocurrency_and_the_MTMA_Final_12.18.25.pdf ; https://www.csbs.org/sites/default/files/2023-08/2022%20and%202023%20MTMA%20update%208-30-2023.pdf | 17 Nov 2026; 18 Dec 2025 | **Partly verified**: "it depends on the state" is accurate, "most states" is not supported |
| NY BitLicense | 23 NYCRR Part 200 requires a separate licence (or a NY trust charter). About 26 BitLicense holders as of June 2026 (secondary count; about 38 including trust charters). Recent grants: Galaxy and Mastercard Transaction Services (both May 2026). | https://www.dfs.ny.gov/virtual_currency_businesses ; https://www.theblock.co/news/regulation/2026-05-18-galaxy-new-york-bitlicense-offer-digital-asset-services-state-401732 | Jun 2026 | **Verified** (licence regime); count **Partly verified** |
| California DFAL | Licensing became mandatory on 1 Jul 2026 (deadline moved from 2025 by AB 1934). Applications opened on NMLS on 9 Mar 2026. OAL approved the regulations on 29 Jun 2026. Firms that did not file by the deadline need a licence before operating. | https://dfpi.ca.gov/regulated-industries/digital-financial-assets/ ; https://www.mofo.com/resources/insights/260729-california-digital-assets-and-fintech-update | 29 Jul 2026 | **Verified** |
| Federal MSB registration | FinCEN FIN-2019-G001 (9 May 2019): exchangers and administrators of CVC are money transmitters and must register as MSBs. | https://www.fincen.gov/sites/default/files/2019-05/FinCEN%20CVC%20Guidance%20FINAL.pdf | 9 May 2019 | **Verified** |
| SEC and CFTC issues (missing from the FAQ) | An exchange listing tokens may raise securities or commodities questions. The CLARITY Act (market structure) passed the House on 17 Jul 2025 (294–134) and Senate Banking on 14 May 2026 (15–9). Cloture failed on 15 Sep 2026 (49–50), and enactment in 2026 is unlikely. No federal market-structure regime is in force. | https://www.dlapiper.com/en/insights/publications/2026/09/senate-fails-to-advance-the-clarity-act ; https://www.orrick.com/Insights/2026/10/The-CLARITY-Act-Stalls-in-the-Senate-Whats-Next-for-Digital-Asset-Regulation | Sep–Oct 2026 | **Verified** (via law-firm reports; confirm on congress.gov H.R. 3633) |

---

### PART B: Dated, sourced facts by topic

#### Stablecoin law (GENIUS Act)

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| GENIUS Act signed 18 Jul 2025 | Signed into law on 18 Jul 2025. | https://www.paulweiss.com/insights/client-memos/genius-act-ushers-in-comprehensive-federal-regulation-of-payment-stablecoins | Jul 2025 | **Verified** |
| Effective date | It takes effect on the earlier of 18 months after enactment (**18 Jan 2027**) or 120 days after the primary regulators issue final regulations. Rules finalised after about 20 Sep 2026 leave 18 Jan 2027 as the operative date. | https://www.law.cornell.edu/uscode/text/12/5913 ; https://www.bakermckenzie.com/-/media/files/newsroom/2026/law360-tips-for-issuers-left-in-lurch-without-genius-act-final-rules.pdf | 2025–2026 | **Verified** |
| OCC final rule | Issued 21 Oct 2026 (Bulletin 2026-50; new 12 CFR 15), effective **18 Jan 2027**. It keeps the statutory yield ban, keeps two-business-day redemption, uses a hybrid reserves approach, and does not require insured-deposit reserves. BSA/AML/OFAC rules are left to a separate Treasury rulemaking. The OCC is the first regulator to finalise; the FDIC, Fed and NCUA had not at the time of writing. | https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html ; https://clsbluesky.law.columbia.edu/2026/11/17/davis-polk-discusses-occs-final-regulatory-framework-to-implement-genius-act/ | 21 Oct 2026; 17 Nov 2026 | **Verified** |
| Treasury/FinCEN AML rules for issuers | NPRM 10 Apr 2026 (comments closed 9 Jun 2026); CIP NPRM 22 Jun 2026. No final rule was found. | https://www.govinfo.gov/content/pkg/FR-2026-04-10/html/2026-06963.htm | Apr–Jun 2026 | **Verified** (proposed) |
| State regime for issuers up to $10bn | Issuers with up to $10bn outstanding may opt into a "substantially similar" state regime approved by the Stablecoin Certification Review Committee. Above $10bn, they must move to federal oversight within 360 days unless granted a waiver. Treasury's principles NPRM was published 3 Apr 2026 (comments closed 2 Jun 2026) and is not yet final. | https://www.federalregister.gov/documents/2026/04/03/2026-06489/genius-act-broad-based-principles-for-determining-whether-a-state-level-regulatory-regime-is | 3 Apr 2026 | **Verified** (proposed) |
| Stablecoin market size | Total supply was about **$282.2bn** on 30 Nov 2026 (DefiLlama via Stablecoin Insider), down from a peak of about $309.7bn in May 2026. US-dollar stablecoin supply fell about $20.7bn so far in 2026. | https://stablecoininsider.org/stablecoin-supply-snapshot-2026-11-30/ ; https://cryptobriefing.com/stablecoin-market-cap-drops-21b-since-may/ | 30 Nov 2026 | **Partly verified** (secondary aggregators; check DefiLlama live before publishing) |
| USDT / USDC | USDT about **$174–175bn** (23–26 Nov 2026, CryptoQuant/DefiLlama), down from more than $190bn in May. USDC about **$70bn** (about 24% share, Nov 2026). Tether reported reserves of $191.5bn against $183.5bn of liabilities at 30 Sep 2026. | https://cryptobriefing.com/tether-usdt-market-cap-falls-60-days/ ; https://cryptoslate.com/the-digital-dollar-power-balance-cracks-as-circles-growth-spurt-closes-in-on-tethers-dominance/ | Nov 2026 | **Partly verified** (secondary) |

#### Payments industry

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Stripe and Bridge | Stripe completed its acquisition of Bridge (reported at $1.1bn) in Feb 2025. | https://stripe.com/newsroom/news/stripe-completes-bridge-acquisition | Feb 2025 | **Verified** (exact close day not shown on page) |
| Stripe and Privy | Deal announced 11 Jun 2025 (Bloomberg). Privy runs as a standalone product. | https://news.bloomberglaw.com/crypto/payment-company-stripe-to-acquire-crypto-wallet-provider-privy | 11 Jun 2025 | **Verified** |
| Visa stablecoin settlement | US USDC settlement launched **16 Dec 2025** with Cross River and Lead Bank on Solana. Stablecoin settlement ran at a $3.5bn annualised rate as of 30 Nov 2025. Broader access was expected through 2026. | https://investor.visa.com/news/news-details/2025/Visa-Launches-Stablecoin-Settlement-in-the-United-States-Marking-a-Breakthrough-for-Stablecoin-Integration/default.aspx | 16 Dec 2025 | **Verified** |
| Mastercard | Announced **3 Jun 2026** that its network will settle in regulated stablecoins (USDC, PYUSD, USDG, USDP, RLUSD). First partners: ARQ, CBW Bank, Cross River, Lead Bank and Nuvei (US and LatAm). | https://www.mastercard.com/gb/en/news-and-trends/press/2026/june/mastercard-expands-settlement-capabilities-to-include-stablecoin.html | 3 Jun 2026 | **Verified** |
| PayPal PYUSD | Launched Aug 2023. Market cap about $4.1bn in March 2026, when access expanded to 70 markets. Live trackers show about $2.7–2.8bn at an undated point. | https://www.theblock.co/news/business/2026-03-17-paypal-expands-pyusd-stablecoin-access-to-70-markets-393911 | 17 Mar 2026 | **Partly verified** (current supply unclear) |
| Western Union USDPT | Announced Oct 2025 and launched **4 May 2026** on Solana. Issued by Anchorage Digital Bank, with Fireblocks infrastructure. First markets: Philippines and Bolivia. | https://www.theblock.co/news/markets/2026-05-04-western-union-launches-usdpt-stablecoin-anchorage-solana-399890 | 4 May 2026 | **Verified** |
| Zelle / Early Warning | EWS announced international expansion using stablecoins on 23–24 Oct 2025. Bloomberg Law headline of 21 Jul 2026: "Zelle Starts Minting New Stablecoin". Details not verified. | https://www.zelle.com/press-releases/zelle-goes-international-early-warning-expands-1t-payments-network-stablecoin ; https://news.bloomberglaw.com/banking-law/zelle-starts-minting-new-stablecoin-eyeing-global-expansion | Oct 2025; Jul 2026 | **Partly verified** |
| MoneyGram / Stellar | Not researched in this pass. | — | — | **Not verified** |

#### Bank partnerships and BaaS

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Synapse | Filed Chapter 11 in April 2024. Partner-bank shortfall was roughly **$60–90M** (CFPB). A CFPB adversary complaint was filed 21 Aug 2025, and a stipulated judgment was entered 12 Sep 2025 that lets the Civil Penalty Fund compensate users. The "$95M" figure in the brief has no source. | https://www.consumerfinance.gov/enforcement/actions/synapse-financial-technologies-inc/ ; https://files.consumerfinance.gov/f/documents/cfpb_synapse-fin-tech_stipulated-final-judgment-order_2025-09.pdf | Aug–Sep 2025 | **Verified** ($60–90M); "$65–95M" **Wrong** |
| FDIC custodial recordkeeping NPRM | Approved Sep 2024 and published 2 Oct 2024 (RIN 3064-AG07). Banks would keep per-beneficial-owner records for custodial accounts with transactional features. Comment period extended into Jan 2025. It had not been withdrawn as of Mar 2025, and I found no final rule. | https://www.govinfo.gov/content/pkg/FR-2024-10-02/html/2024-22565.htm ; https://dwt.com/blogs/financial-services-law-advisor/2025/03/fdic-moves-to-rescind-controversial-bank-proposals | 2 Oct 2024; Mar 2025 | **Partly verified** (2026 status unknown) |
| 2025 crypto letters (OCC IL 1183, FDIC FIL-7-2025, Fed 24 Apr 2025) | See A2. | — | Mar–Apr 2025 | **Verified** |

#### Open banking (CFPB Section 1033)

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Final rule Oct 2024 | Finalised 22 Oct 2024. BPI sued the same day. Original compliance dates ran from 1 Apr 2026 (largest firms) to 1 Apr 2030. | https://www.consumerfinancemonitor.com/2024/10/24/trade-associations-sue-cfpb-on-same-day-as-it-issues-final-open-banking-rule-under-section-1033-of-dodd-frank/ | 24 Oct 2024 | **Verified** |
| Reconsideration | ANPR published 22 Aug 2025 covering representatives, fees, security and privacy. In Aug 2026 the CFPB sent a "Personal Financial Data Rights Reconsideration" NPRM to OIRA. I found no confirmation that it has been published. Compliance dates were stayed or pushed back (one report cites 30 Jun 2026 for the first date); the current schedule is unconfirmed. | https://public-inspection.federalregister.gov/2025-16139.pdf ; https://www.consumerfinancemonitor.com/2026/08/06/cfpb-sends-new-section-1033-open-banking-proposal-to-oira-for-review/ | 22 Aug 2025; 6 Aug 2026 | **Partly verified** |

#### Crypto-backed lending

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Coinbase and Morpho | Launched **16 Jan 2025**: USDC loans against BTC (as cbBTC) on Base, up to $100k at launch, not available in NY, liquidation at 86% LTV. Passed $1bn of originations by Oct 2025. Fixed-rate loans via Morpho added Sep 2026. More than $1.4bn variable loans outstanding. | https://www.theblock.co/news/markets/2025-01-16-coinbase-bitcoin-backed-onchain-loans-morpho-335007 ; https://www.theblock.co/news/defi/2025-10-01-coinbase-tops-1-billion-in-bitcoin-backed-onchain-loans-via-morpho-373032 ; https://theblock.co/news/defi/2026-09-22-coinbase-fixed-rate-bitcoin-loans-morpho-midnight-416050 | Jan 2025 – Sep 2026 | **Verified** |
| Cautionary failures | Voyager filed 6 Jul 2022, Celsius 13 Jul 2022 (SDNY, with a disclosed $1.3bn hole), BlockFi 28 Nov 2022 (after FTX). | https://www.theblock.co/news/regulation/2022-07-13-crypto-lender-celsius-declares-chapter-11-bankruptcy-in-new-york-157491 ; https://fortune.com/2022/11/28/crypto-lender-blockfi-files-for-bankruptcy-after-ftx-implosion/ | 2022 | **Verified** |
| FHFA directive | On 25 Jun 2025 FHFA Director Pulte ordered Fannie Mae and Freddie Mac to prepare proposals to count crypto held on US-regulated centralised exchanges as reserve assets, without requiring conversion to USD. Senators wrote to FHFA on 24 Jul 2025. This is a directive, not a finalised policy. | https://www.bloomberg.com/news/articles/2025-06-25/fannie-freddie-ordered-to-find-ways-to-count-crypto-as-an-asset ; https://www.banking.senate.gov/imo/media/doc/letter_to_pulte_on_crypto_directiv.pdf | 25 Jun 2025 | **Verified** (implementation status not checked) |

#### Licensing

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| MTMA adoption | **31 states** enacted in full or in part (CSBS, 17 Nov 2026). Other counts disagree (35 in Aug 2026 per Womble; 13 full plus 9 partial in Jul 2026 per Vixio). Use the CSBS figure with its date. | https://www.csbs.org/node/231461 | 17 Nov 2026 | **Verified** (CSBS) |
| NY BitLicense count | About 26 (June 2026, secondary source). | https://blockspot.io/bitlicense-crypto-exchanges/ | Jun 2026 | **Partly verified** |
| California DFAL | Licensing became required on 1 Jul 2026. | See A4 | Jul 2026 | **Verified** |

#### Travel Rule

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| US Travel Rule | Applies at $3,000 or more (31 CFR 1010.410(f)). It covers CVC under FIN-2019-G001. | See A3 | 2019 | **Verified** |
| FATF implementation | The 2025 (6th) targeted update reported 99 jurisdictions with Travel Rule legislation passed or in progress, and about 73% of surveyed jurisdictions with laws passed. The **2026 (7th) update (July 2026)** reports **83%** (91 of 109) with legislation passed, and almost half of those have taken no supervisory or enforcement action yet. | https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-update-virtual-assets-vasps-2025.html ; https://www.fatf-gafi.org/en/news/targeted-updated-va-vasps-2026.html | Jun 2025; Jul 2026 | **Verified** (91 of 109 via secondary summaries) |

---

### Could not verify / blocked sources

- **Swift press page**: returned 403 to WebFetch. The figures of 90% within 1 hour and 43% to the end customer come from search snippets of swift.com pages. Check them in a browser.
- **World Bank RPW 2026 issue**: the newest global average I could confirm is Q1 2025 (6.49%), plus a 6.36% site snapshot from Aug 2025. Check remittanceprices.worldbank.org before publishing.
- **Compound Treasury closure**: reported by a single secondary source; no official notice found.
- **Aave Arc**: no formal deprecation vote found. Evidence that it is defunct comes from a June 2023 governance forum thread.
- **FinCEN/Fed $250 Travel Rule threshold**: a 2026 Federal Register PDF (2026-22809) mentions it, but the PDF text could not be extracted, so whether it was withdrawn or finalised is unknown.
- **FDIC custodial-account NPRM**: status in 2026 unknown.
- **CFPB 1033 reconsideration NPRM**: publication and current compliance dates unconfirmed.
- **MoneyGram/Stellar, Zelle 2026 stablecoin details, current PYUSD supply**: not confirmed.
- **"4–7% DeFi yield", "4-minute settlement", "$1.2M case study", "reduces compliance FTE cost"**: no source exists. Remove these or substantiate them.
- **CSBS PDF updates** (Aug 2026) and the **FR 2026-22809 PDF** came back as unreadable binary.
