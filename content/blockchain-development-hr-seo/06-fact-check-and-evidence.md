# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status key: **Verified**, **Partly verified**, **Not verified**, **Wrong**. The full evidence table is in the appendix.

## 1. Live-page claims

| # | Live claim | Status | Outcome |
|---|---|---|---|
| 1 | "$3,400 per hire on average" | Wrong (no source; SHRM 2025 median $1,200 nonexecutive) | Removed |
| 2 | "85% of employers catch applicants lying (CareerBuilder, 2024)" | Wrong (HireRight 2017; CareerBuilder 2017 = 75%) | Replaced with HireRight 2025 |
| 3 | "Eliminate resume fraud … cannot be faked" | Wrong (absolute) | Corrected |
| 4 | "3–7 business days … 3–5% fees" | Wrong/outdated; Not verified | Replaced with Swift Oct 2024 |
| 5 | "$0.10–$2.00 per payment" | Partly verified (network fee only) | Removed |
| 6 | Case study (340 contractors, 94%, $41/mo vs $42k–$63k/mo, etc.) | Not verified; internally inconsistent; labelled illustrative on its own page | Removed figures; linked as illustrative |
| 7 | FAQ: USDC payroll legality | Partly verified | Expanded |
| 8 | "Since 2014", "1,000+ projects" | Company positioning | [CONFIRM] |

## 2. Claims used in the new page

| Page claim | Source | Source date | Status |
|---|---|---|---|
| Over three-quarters found discrepancies; employment history most common in some regions; 1,000+ respondents | HireRight 2025 via Business Wire | 5 Jun 2025 | Verified (release coverage; Business Wire timed out to curl) |
| FBI warning on deepfakes and stolen PII in remote job applications | FBI IC3 PSA | 28 Jun 2022 | Verified |
| DOJ DPRK IT worker actions; 29 laptop farms in 16 states | DOJ | 30 Jun 2025 | Verified |
| Swift: 90% reach destination bank within 1 hour; 43% end customer | Swift press release | 17 Oct 2024 | Verified (403 to curl; multiple reports) |
| LinkedIn 100M+ verified members, mostly workplace verification | LinkedIn | Dec 2025 | Verified |
| The Work Number listed as a consumer reporting company | CFPB | current | Verified (403 to curl) |
| LinkedIn verification with CLEAR and Microsoft Entra Verified ID from Apr 2023 | LinkedIn | 12 Apr 2023 | Verified |
| Velocity Network: W3C credentials, 1EdTech partnership 2024; no 2026 news | 1EdTech; Velocity | 2024–2025 | Partly verified |
| HR Open LER-RS with 1EdTech (Jan 2024) | 1EdTech | 23 Jan 2024 | Verified |
| Deel stablecoin payouts with MoonPay, live ~May 2026 | Deel; CPA Practice Advisor | Feb–May 2026 | Verified (vendor-reported) |
| Visa USDC settlement for US issuers and acquirers | Visa | 16 Dec 2025 | Verified |
| Wages in cash or negotiable instrument payable at par | 29 CFR 531.27 | current | Verified |
| FCRA disclosure, authorization, adverse action | 15 USC 1681b, 1681m | current | Verified |
| EEOC rescinded 2012 arrest/conviction guidance | EEOC | 29 Oct 2026 | Verified |
| Remote I-9 examination for E-Verify employers from 1 Aug 2023 | USCIS | Jul–Aug 2023 | Verified |
| DOL final rule rescinding the 2024 contractor rule, effective 22 Jan 2027 | DOL | 19 Nov 2026 | Verified (dol.gov 403 to curl) |
| Crypto wages are W-2 wages at FMV; 1099-NEC for contractors; threshold $2,000 after 2025 | IRS FAQ; OBBBA coverage | 2014–2025 | Verified |
| 1099-DA from 2025 | IRS | 2025 | Verified |
| GENIUS Act effective 18 Jan 2027; OCC final rule Oct 2026 | Cornell; MoFo | Jul 2025; Oct 2026 | Verified |
| OFAC sanctions guidance for virtual currency | OFAC | 15 Oct 2021 | Verified |
| W3C VC 2.0 family Recommendations | W3C | 15 May 2025 | Verified |

## 3. Claims deliberately not used

- SHRM cost-per-hire figures — accurate but not needed once the $3,400 claim was removed.
- World Bank remittance average (6.36%) — consumer remittances, not business payouts.
- Rise, Bitwage, Toku volume claims — vendor-reported.
- USDC circulation ($73.9bn, Sep 2026) — not needed.
- ResumeBuilder self-reported lying surveys — commercial, self-reported.
- Ban-the-box state counts — sources disagree.
- National Student Clearinghouse coverage — snippet only.

## 4. Company claims

| Claim | Status |
|---|---|
| Since 2014; 1,000+ projects | [CONFIRM] |
| Mutual NDA before the first call | [CONFIRM] |
| HIRED method, outputs and week ranges | [CONFIRM] |
| Timelines not on the cost pages (ATS integration 6–12 weeks; single contract 4–10 weeks) | [CONFIRM] |
| Independent review before go-live | [CONFIRM] |
| Scope: does not run background checks, act as EOR, give legal or tax advice or hold customer funds | [CONFIRM] |
| Any real HR client | None named; both payroll case studies are labelled illustrative on their own pages |

---

## Appendix: full evidence table (research run, 3 December 2026)

Live page source: `data/industries.js` ~L8150–8195 (featuredAnswer, use cases, case study), FAQ "Is USDC payroll legal in the US?" (also `data/services.ts` L3212). Linked case study: `data/case-studies.js` ~L1500–1560.

Status key: Verified / Partly verified / Not verified / Wrong.

---

### PART A — Live page claims

| # | Claim (live) | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|---|
| A1 | "US employers spend $3,400 per hire on average" | No SHRM figure of $3,400 found. SHRM history: $4,129 average (2016 Human Capital Benchmarking, published 2016/17); "nearly $4,700" average (SHRM "Real Costs of Recruitment", 2022). SHRM 2025 Recruiting Benchmarking: **median** nonexecutive cost-per-hire $1,200 (down 27% vs 2017), executive median $10,625; SHRM 2025 press release cites **averages** of $5,475 nonexecutive / $35,879 executive. SHRM 2026 data reportedly: nonexec median $1,300, exec median $15,000 (from search snippet, page not readable). $3,400 matches none. | https://www.shrm.org/topics-tools/news/shrm-benchmarking-report-4129-average-cost-per-hire ; https://www.shrm.org/topics-tools/news/talent-acquisition/real-costs-recruitment ; https://www.shrm.org/topics-tools/research/2025-recruiting-benchmarking ; https://www.shrm.org/topics-tools/research/recruiting-benchmarking/full-data-brief | 2016/17; 2022; 2025; 2026 | **Wrong** (unsourced figure). Use "SHRM 2025: median $1,200 nonexecutive / $10,625 executive" and say median vs average. Also "significant portion on background checks" is unsupported. |
| A2 | "85% of employers catch applicants lying on resumes (CareerBuilder, 2024)" | 85% is **HireRight's** 10th annual Employment Screening Benchmark Report (released 19 Apr 2017): "85% of employers have spotted lies on resumes" (HR Dive headline). CareerBuilder/Harris Poll (May 24–Jun 16, 2017; 2,500+ employers) found **75% of HR managers** caught a lie on a resume. No CareerBuilder 2024 survey with 85% found. Current replacement: HireRight 2025 Global Benchmark Report (June 2025, 1,000+ respondents): "over three-quarters" found candidate discrepancies in prior 12 months; employment-history discrepancies most common (72% APAC, 64% EMEA); education 47% EMEA. | https://www.hrdive.com/news/hireright-85-of-employers-have-spotted-lies-on-resumes/440743/ ; https://www.cnbc.com/2017/09/13/75-percent-of-human-resource-managers-have-caught-a-resume-lie.html ; https://hireright.com/company/newsroom/hireright-releases-2025-global-benchmark-report ; https://www.businesswire.com/news/home/20250605004980/en | 19 Apr 2017; 13 Sep 2017; 5 Jun 2025 | **Wrong** (wrong source and year) |
| A3 | "Blockchain-issued credentials eliminate resume fraud: a verifiable blockchain credential cannot be faked." | Overstated. A VC proves the credential was signed by a given key and not altered; it does not prove the issuer is legitimate (diploma mills can issue signed credentials), and it fails if issuer keys are compromised or revocation isn't checked. W3C VC 2.0 explicitly relies on issuer trust + status lists (Bitstring Status List) for revocation. Most resume discrepancies are employment history/skills/criminal records (HireRight 2025), which a degree credential does not cover unless employers also issue employment credentials. Identity fraud (deepfakes, DPRK IT workers) is a separate problem — a credential is only as good as the holder-binding/ID proofing. Velocity/Infor docs note recruiters must still check issuer is certified, not tampered, not expired/revoked. | https://www.w3.org/TR/vc-data-model-2.0/ ; https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation ; https://docs.infor.com/ghrtm/2026.x/en-us/ghrtmolh/ghrtmtacqug/sgu1719891356659.html | 15 May 2025; 2026 | **Wrong** (absolute claim). Reword: "makes tampering detectable and verification instant for credentials issued by trusted issuers". |
| A4a | Correspondent banks "3–7 business days" | Swift (17 Oct 2024): 90% of cross-border payments over Swift reach the **destination bank** within 1 hour; but only **43%** reach the end customer's account within 1 hour (delay is the beneficiary domestic leg). Aug 2023: 89%. BIS/CPMI 2020 gpi study: median 1h38m, mean 8h36m. "3–7 days" is outdated for major corridors; still occurs for exotic corridors/compliance holds. | https://www.swift.com/news-events/press-releases/swift-cross-border-payment-processing-speed-stretches-further-ahead-g20-target ; https://www.swift.com/news-events/news/swift-data-shows-focus-needed-beneficiary-leg-faster-international-payments (403 to fetch) ; https://www.bis.org/cpmi/publ/swift_gpi.pdf | 17 Oct 2024; 22 Aug 2023; 2021 | **Wrong / outdated** as a general claim — use "same day to several days depending on corridor; Swift: 90% reach beneficiary bank <1h, 43% end customer <1h". |
| A4b | Correspondent banks "3–5% in fees" | World Bank RPW (consumer remittances, $200): global average 6.49% Q1 2025 (up from 6.26% Q4 2024); RPW site update Aug 2025: 6.36%. $500 sends: ~4.26% (Q1 2025). These are **consumer remittance** costs, not B2B contractor wires (which are typically flat fees $15–$50 + FX markup). No source for "3–5%". FSB/G20 2027 targets: remittances ≤3%. No 2026 RPW global figure found. | https://remittanceprices.worldbank.org ; https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf ; https://www.fsb.org/work-of-the-fsb/financial-innovation-and-structural-change/cross-border-payments/ | Mar 2025; Aug 2025 | **Not verified** (no source; mixes metrics) |
| A4c | "Stablecoin payroll settles in minutes at $0.10–$2.00 per payment" | On-chain settlement in seconds–minutes is accurate for L2/Solana/Polygon; network fees are often <$0.01 there and can be several dollars on Ethereum L1 at congestion. But the all-in cost excludes on/off-ramp, FX to local currency, wallet/KYC, and payroll-platform fees (vendor pricing varies; e.g., Deel uses MoonPay for conversion). Per-payment network figure plausible; "per payment" all-in figure not supported. | https://www.deel.com/blog/introducing-stablecoin-salary-payouts/ ; https://solana.com/docs/core/fees | 2026; n.d. | **Partly verified** (network fee only) |
| A5 | Case study: 340 contractors, 47 countries, 94% cost reduction, $41/mo vs $42k–$63k/mo, satisfaction 91% vs 54%, dev $38k, payback 3–4 weeks | No published/named case found; client unnamed — illustrative/unverifiable. **Internal inconsistencies:** (1) 340 contractors × $35–$45 wire fee = $11,900–$15,300/month for one monthly pay run, not $42k–$63k (that implies ~$124–$185 per contractor/month or ~3.5–4.6 wires each). (2) $41/mo vs $52,500/mo = 99.9% reduction, not 94%; case-study page says "94%" is actually **onboarding completion**. (3) Case-study page states annual cost $630,000 → $2,160 ($180/mo), contradicting $41/mo. (4) Payback "3–4 weeks" here vs "22 days" on case page. (5) Gas "$0.08–$0.12 per pay run" vs "$41/month" unexplained (on-ramp/ops fees?). (6) Prior provider "SVB/Chase" — SVB failed 10 Mar 2023, odd for a 12-month study. | Repo: `data/case-studies.js` L1500–1560; https://www.fdic.gov/resources/resolutions/bank-failures/failed-bank-list/silicon-valley | — ; 10 Mar 2023 | **Not verified** + **internally inconsistent** — label as illustrative or remove numbers |
| A6 | FAQ: "Paying US employees in USDC requires careful treatment under federal and state wage laws, which generally require payment in US dollars. Most employers use USDC for contractor payments (where wage law is more flexible)…" | Directionally correct. FLSA: wages must be paid "in cash or negotiable instrument payable at par" (29 CFR 531.27); law firms (Littler, Fisher Phillips) say crypto is neither; DOL has not ruled. States add stricter rules (e.g., Colorado CDLE INFO #3B: payable on demand without discount; California). Contractors are not covered by FLSA wage-payment rules, but contract/local law applies. "Most employers use USDC for contractors" — unsourced. Missing: IRS (virtual currency wages = W-2 wages at FMV on date paid, subject to withholding/FICA/FUTA; contractor payments = 1099-NEC; threshold $600 through 2025 → **$2,000 for payments after 31 Dec 2025** under OBBBA, indexed from 2027); OFAC sanctions screening (Oct 2021 guidance); GENIUS Act (signed 18 Jul 2025, effective **18 Jan 2027**); FinCEN MSB status for intermediaries. | https://www.law.cornell.edu/cfr/text/29/531.27 ; https://www.littler.com/news-analysis/dear-littler/dear-littler-paying-employees-cryptocurrency-option ; https://cdle.colorado.gov/sites/cdle/files/info_%233b_permissible_and_impermissible_methods_of_payment_07.11.23.pdf ; https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions | 29 CFR current; Littler 2022; CDLE 11 Jul 2023; IRS FAQ current | **Partly verified** (correct direction; "most employers" unsourced; incomplete) |

---

### PART B — Dated, sourced facts

#### B1. Background checks & employment verification

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| FCRA standalone disclosure + authorization | 15 USC 1681b(b)(2): before procuring a consumer report for employment, employer must give clear and conspicuous written disclosure in a document consisting solely of the disclosure, and obtain written authorization. 9th Cir. *Walker v. Fred Meyer* (2020) enforced the standalone requirement. | https://www.law.cornell.edu/uscode/text/15/1681b ; https://law.justia.com/cases/federal/appellate-courts/ca9/18-35592/18-35592-2020-03-20.html | Current code; 20 Mar 2020 | Verified |
| FCRA pre-adverse / adverse action | 1681b(b)(3): before adverse action based on a report, provide a copy of the report + CFPB "Summary of Rights"; 1681m(a): adverse action notice (CRA contact info, right to dispute, free report within 60 days). | https://www.law.cornell.edu/uscode/text/15/1681b ; https://www.law.cornell.edu/uscode/text/15/1681m ; https://www.ftc.gov/business-guidance/resources/using-consumer-reports-what-employers-need-know | Current | Verified |
| CFPB/FTC roles | CFPB has FCRA rulemaking authority (since Dodd-Frank 2011) and maintains Summary of Rights; FTC enforces against non-bank employers/CRAs. CFPB lists The Work Number (Equifax Workforce Solutions, formerly TALX) as a consumer reporting company. No 2024–2025 CFPB enforcement action against The Work Number found. | https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/work-number/ | Current | Verified (roles); Not verified (any CFPB action) |
| EEOC 2012 arrest/conviction guidance | Issued 25 Apr 2012 (4–1 vote). **Rescinded**: EEOC voted 28 Oct 2026 (release 29 Oct 2026), effective immediately; does not revive prior policy statements; Title VII still prohibits race/national-origin discrimination. Do not cite the 2012 guidance as current. | https://www.eeoc.gov/newsroom/eeoc-votes-rescind-enforcement-guidance-arrest-and-conviction-records ; https://www.eeoc.gov/laws/guidance/enforcement-guidance-consideration-arrest-and-conviction-records-employment-decisions | 25 Apr 2012; 29 Oct 2026 | Verified |
| Ban-the-box count | NELP: 37 states + DC + 150+ cities/counties have fair-chance policies; 15 states (and 22 localities) cover private employers (NELP 2021 guide; no newer NELP count found). 2026 secondary sources: ~17 states + DC cover private employers; Texas public-sector law effective Sept 2025. | https://www.nelp.org/ban-the-box-fair-chance-hiring ; https://onrec.com/node/129091 | 2021; 2026 | Partly verified (count dated 2021) |
| Form I-9 remote examination | USCIS final rule (88 FR, published 25 Jul 2023, Doc 2023-15532) authorizes DHS alternative procedures; remote examination available from **1 Aug 2023** only to employers **in good standing in E-Verify**; new Form I-9 edition 08/01/23 with checkbox; must retain document copies; must offer in-person option. | https://www.uscis.gov/i-9-central/remote-examination-of-documents ; https://www.govinfo.gov/content/pkg/FR-2023-07-25/pdf/2023-15532.pdf | 25 Jul 2023; 1 Aug 2023 | Verified |
| National Student Clearinghouse | DegreeVerify covers ~74% of students at Title IV institutions (by enrollment); 38% by institution count. Enrollment reporting covers 97% of Title IV enrollments (fall 2024). Relevant: degree verification is already largely automated in the US — blockchain advantage is portability/holder control, not just speed. | https://nscresearchcenter.org/workingwithourdata/ ; https://nscresearchcenter.org/wp-content/uploads/ude2026-MethodNotes.pdf | 2025–2026 | Partly verified (NSC methodology notes via snippet) |
| The Work Number | Equifax-owned employment/income verification database; employee data accessible via Employment Data Report (consumer report under FCRA). | https://theworknumber.com ; CFPB list above | Current | Verified (vendor-reported) |

#### B2. Worker classification

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| 2024 DOL IC rule | Effective 11 Mar 2024 (totality-of-circumstances, six-factor economic reality test). | https://www.dol.gov/agencies/whd/flsa/misclassification/rulemaking | Jan 2024 | Verified |
| 2025 non-enforcement | WHD Field Assistance Bulletin 2025-1 (1 May 2025): investigators stop applying 2024 rule in enforcement; use 2008 Fact Sheet #13 / 2019 opinion-letter approach. | https://www.dol.gov/agencies/whd/field-assistance-bulletins/2025-1 | 1 May 2025 | Verified |
| 2026 rescission | NPRM published 27 Feb 2026 (60-day comment, 16,000+ comments). **Final rule announced 19 Nov 2026**: rescinds 2024 rule, adopts analysis similar to 2021 rule (control and opportunity for profit/loss as core factors); **effective 22 Jan 2027**. | https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking ; https://www.dol.gov/newsroom/releases/WHD/whd20260226 | 26–27 Feb 2026; 19 Nov 2026 | Verified |
| 1099-NEC | Contractor payments (incl. FMV of crypto) reported on Form 1099-NEC. Threshold $600 for payments through 31 Dec 2025; **$2,000 for payments after 31 Dec 2025** (One Big Beautiful Bill Act, signed 4 Jul 2025), inflation-indexed from 2027. Backup withholding threshold aligned. | https://www.irs.gov/forms-pubs/about-form-1099-nec ; https://www.cpapracticeadvisor.com/2025/07/30/one-big-beautiful-bill-act-changes-1099-thresholds/165863/ | 4 Jul 2025; Jul 2025 | Verified (secondary + IRS form page) |
| Foreign contractors | Non-US persons performing services outside the US: generally no 1099-NEC; collect Form W-8BEN. Local-law misclassification and permanent-establishment risk are governed by the worker's country — engaging long-term full-time "contractors" abroad can trigger employee status/PE; EOR is the usual alternative. (General principle; country specific.) | https://www.irs.gov/forms-pubs/about-form-w-8-ben | Current | Partly verified (general) |

#### B3. Payments & stablecoins

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| Remittance cost | World Bank RPW global average to send $200: 6.49% (Q1 2025); 6.36% (Aug 2025 site update). SSA 8.78% (Q1 2025). No 2026 global figure found. Consumer remittances, not B2B. | https://remittanceprices.worldbank.org ; https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf | Mar 2025; Aug 2025 | Verified |
| Swift speed | 90% of Swift cross-border payments reach destination bank within 1 hour; 43% reach end customer within 1 hour; G20 target: 75% credited to end customer within 1 hour by end-2027. | https://www.swift.com/news-events/press-releases/swift-cross-border-payment-processing-speed-stretches-further-ahead-g20-target | 17 Oct 2024 | Verified (via multiple reports of the release) |
| GENIUS Act | Signed 18 Jul 2025. Effective earlier of 18 Jan 2027 or 120 days after final regs → **18 Jan 2027**. OCC final rule issued **21 Oct 2026**, effective 18 Jan 2027 (2-business-day redemption; 5% min. in deposits/Fed balances; $5M min. capital). BSA/AML/sanctions rules for issuers via separate Treasury rulemaking. Regulators missed the 18 Jul 2026 rulemaking deadline. | https://www.law.cornell.edu/uscode/text/12/5913 (codified) ; https://www.mofo.com/resources/insights/261028-occ-finalizes-rule-implementing ; https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-9.html (proposal 25 Feb 2026) | 18 Jul 2025; 25 Feb 2026; 21 Oct 2026 | Verified |
| USDC circulation | Circle Q3 2026 results (4 Nov 2026): USDC in circulation **$73.9B at 30 Sep 2026** (~flat YoY); Q3 average $73.3B (+8%); on-chain transaction volume $13.9T (+49%). Weekly transparency data: ~$69.2B (early Nov 2026), ~$67.9B (mid-Nov 2026). | https://www.financialcontent.com/article/bizwire-2026-11-4-circle-reports-third-quarter-2026-results ; https://www.circle.com/transparency | 4 Nov 2026; Nov 2026 | Verified (Circle release via Business Wire); weekly figures Partly verified |
| Visa stablecoin settlement | 16 Dec 2025: Visa launched USDC settlement for US issuers/acquirers (Cross River Bank, Lead Bank; Solana); monthly stablecoin settlement >$3.5B annualized run rate (as of 30 Nov 2025); broader availability through 2026. Later ">$25B run rate" claim is secondary only. | https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21951.html | 16 Dec 2025 | Verified ($3.5B); Not verified ($25B) |
| Deel | Stablecoin salary payouts via MoonPay partnership (announced Feb 2026; employee payouts live ~20 May 2026, US + Eurozone first); USDC/EURC. "10,000+ contractors paid in stablecoins" = vendor-reported. | https://www.deel.com/blog/introducing-stablecoin-salary-payouts/ ; https://www.cpapracticeadvisor.com/2026/05/26/deel-announces-stablecoin-salary-payouts-new-head-of-crypto/183971/ | Feb–May 2026 | Verified (vendor-reported) |
| Rise | Vendor-reported: passed $1B total payroll volume (Nov 2025); USDC/USDT. | https://www.riseworks.io | Nov 2025 | Partly verified (vendor-reported) |
| Bitwage | Operating since 2014; contractor-focused crypto/stablecoin payouts; "$400M+ processed" (vendor/secondary). | https://www.bitwage.com | n.d. | Partly verified (vendor-reported) |
| Toku | 13 Jan 2026: global stablecoin payroll on Polygon; claims integration with ADP/Workday/UKG/Gusto; "$1B annual token payroll volume" (vendor-reported). | https://www.toku.com | 13 Jan 2026 | Partly verified (vendor-reported) |
| IRS wages in crypto | FMV of virtual currency paid as wages (USD on date paid) is subject to income tax withholding, FICA, FUTA; reported on W-2. Contractor payments = self-employment income; 1099-NEC. (Notice 2014-21; IRS digital asset FAQ.) | https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions ; https://www.irs.gov/irb/2014-16_IRB#NOT-2014-21 | 2014; FAQ current | Verified |
| Form 1099-DA | Brokers report gross proceeds for digital-asset sales effected on/after 1 Jan 2025; basis for covered securities from 1 Jan 2026 (T.D. 10000). Affects contractors cashing out stablecoins via custodial brokers. | https://www.irs.gov/instructions/i1099da ; https://www.irs.gov/newsroom/final-regulations-and-related-IRS-guidance-for-reporting-by-brokers-on-sales-and-exchanges-of-digital-assets | Jul 2024; 2025–2026 | Verified |
| OFAC | "Sanctions Compliance Guidance for the Virtual Currency Industry", 15 Oct 2021: sanctions obligations apply equally to virtual currency; risk-based program, geolocation/IP blocking, wallet screening, build compliance into product design. Relevant: paying contractors in 47 countries requires sanctions screening of persons, jurisdictions and wallet addresses. | https://ofac.treasury.gov/recent-actions/20211015 ; https://ofac.treasury.gov/media/913571/download?inline | 15 Oct 2021 | Verified |
| FLSA payment medium | 29 CFR 531.27: wages "in cash or negotiable instrument payable at par"; no DOL ruling that crypto/stablecoins qualify (GENIUS Act does not make stablecoins legal tender). | https://www.law.cornell.edu/cfr/text/29/531.27 ; https://www.mofo.com/resources/insights/220407-paying-employees-cryptocurrency-lawful.html | Current; 7 Apr 2022 | Verified (rule); open question (crypto status) |

#### B4. Credentials, portable records, identity

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| W3C VC 2.0 | Seven VC 2.0-family specs became W3C Recommendations on **15 May 2025** (VC Data Model v2.0, Data Integrity 1.0, EdDSA & ECDSA cryptosuites, JOSE/COSE, Controlled Identifiers 1.0, Bitstring Status List 1.0). | https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation | 15 May 2025 | Verified |
| HR Open LER-RS | HR Open Standards' Learning and Employment Record Resume Standard; carries 1EdTech Open Badges 3.0 / CLR 2.0; 1EdTech–HR Open partnership announced 23 Jan 2024. IEEE 1484.2-2024 LER ecosystem recommended practice. | https://1edtech.org/1edtech-article/1edtech-and-hr-open-improve-learning-to-employment-with-updated-standard/410921 ; https://sagroups.ieee.org/1484-2 | 23 Jan 2024; 2024 | Verified |
| T3 Innovation Network | U.S. Chamber of Commerce Foundation initiative on LERs/talent data; LER ecosystem map with SHRM. No direct T3–LER-RS link confirmed in this pass. | https://www.uschamberfoundation.org/t3-innovation ; https://www.shrm.org/resourcesandtools/hr-topics/organizational-and-employee-development/pages/shrm-partners-in-launch-of-interactive-ler-ecosystem-map.aspx | n.d. | Partly verified |
| Velocity Network Foundation | Nonprofit founded 2019 (network launched 2020); Velocity Career Wallet (2022) uses W3C VC/DID; 1EdTech partnership Jul 2024; data insights report/API Sept 2025. No 2026 status news found; do not confuse with "Velocity" stablecoin startup ($48M Series A, 2026). | https://www.velocitynetwork.foundation ; https://www.1edtech.org/1edtech-article/1edtech-consortium-and-velocity-network-foundation-partner-to-expand-the-use-of | 2019–2025 | Partly verified |
| LinkedIn verification | Apr 2023: free ID verification (CLEAR in US) and workplace verification (Microsoft Entra Verified ID, work email). Dec 2025: **100M+ members verified** (~60% workplace, ~27% government ID; ~30M verifications/yr); "Verified on LinkedIn" portable verification launched 2025; later figure 115M+ (date unconfirmed). | https://news.linkedin.com/2023/april/linkedin-s-new-verification-features-include-clear--microsoft-en ; https://news.linkedin.com/2025/verified--linkedin-crosses-100m-member-milestone | 12 Apr 2023; Dec 2025 | Verified |
| Deepfake applicants | FBI IC3 PSA I-062822-PSA (28 Jun 2022): rise in complaints of deepfakes + stolen PII used to apply for remote IT/programming/database roles; voice spoofing; background checks revealed PII belonged to others. | https://www.ic3.gov/PSA/2022/PSA220628 | 28 Jun 2022 | Verified |
| DPRK IT workers | DOJ 30 Jun 2025 "DPRK RevGen" coordinated actions: searches of 29 suspected laptop farms across 16 states, indictments, ~200 computers seized. Oct 2026 "Lonestar Roundup": 40+ Texas laptop farms searched (21–25 Sep 2026), 14 charged, ~187 devices (announced ~13 Oct 2026; secondary coverage). Further actions Nov 2025, Apr 2026, May 2026. | https://www.justice.gov/opa/pr/justice-department-announces-coordinated-nationwide-actions-combat-north-korean-remote ; https://thehackernews.com/2026/10/us-shuts-down-over-40-laptop-farms.html | 30 Jun 2025; Oct 2026 | Verified (2025); Partly verified (2026 details) |

#### B5. Resume fraud statistics (exact wording)

| Claim | Finding | Source (URL) | Source date | Status |
|---|---|---|---|---|
| HireRight 2025 | "Over three-quarters" of respondents found candidate discrepancies in prior 12 months; undisclosed criminal convictions, education and employment discrepancies most common; employment history: 72% APAC, 64% EMEA; education issues 47% EMEA; 1,000+ HR/risk/TA respondents. | https://hireright.com/company/newsroom/hireright-releases-2025-global-benchmark-report ; https://www.businesswire.com/news/home/20250605004980/en | 5 Jun 2025 | Verified (via release coverage) |
| HireRight 2017 | "85% of employers have spotted lies on resumes" (up from 66% five years earlier); 2016 edition: 88%. | https://www.hrdive.com/news/hireright-85-of-employers-have-spotted-lies-on-resumes/440743/ | 19 Apr 2017 | Verified |
| CareerBuilder 2017 | "75 percent of human resource managers have caught a lie on a resume" (Harris Poll, May 24–Jun 16, 2017, 2,500+ employers incl. 221 HR managers). | https://www.cnbc.com/2017/09/13/75-percent-of-human-resource-managers-have-caught-a-resume-lie.html | 13 Sep 2017 | Verified |
| ResumeBuilder | Jan 2025 (Pollfish, 2,000 US job applicants): 24% admit lying on resume. Jul 2021 (1,250): 32% admit. Jan 2023 survey (screened sample of people who lied in hiring): 72% lied on resume — not a population rate. Self-reported, commercial surveys. | https://www.resumebuilder.com/1-4-americans-have-lied-on-their-resume/ ; https://www.resumebuilder.com/1-in-3-americans-admit-to-lying-on-resume/ | Jan 2025; Jul 2021 | Verified (vendor survey) |
| Checkster | Checkster 2020 "Apple of Eye" survey often cited ("78% of job applicants lie / would consider lying") — not checked in this pass. | — | 2020 | Not verified |

---

### Could not verify / blocked sources

- SHRM 2025/2026 benchmarking pages and PDF: page renders without data / PDF >10MB; figures taken from search snippets of SHRM pages (median $1,200 / $10,625 for 2025; $1,300 / $15,000 for 2026). Confirm in SHRM full data brief before publishing.
- Swift "beneficiary leg" news page returned HTTP 403; 90%/43% figures confirmed via multiple reports of the 17 Oct 2024 press release.
- HireRight newsroom page returned no body text; figures from Business Wire / trade coverage.
- No CareerBuilder 2024 survey with "85%" exists in search results.
- No public source for the "340 contractors / 47 countries" case study (unnamed client).
- No CFPB 2024–2025 enforcement action against The Work Number found.
- World Bank RPW 2026 quarterly global average not found (latest 6.36%, Aug 2025).
- "Velocity Network Foundation" 2026 status: no news found.
- Vendor volume claims (Rise $1B, Toku $1B, Bitwage $400M, Deel 10,000+ contractors) are vendor-reported only.
- Visa ">$25B stablecoin settlement run rate" — secondary report only.
- Checkster statistics not checked.
