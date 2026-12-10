# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or left off the page (rule 14). Browser-impersonating fetches were not used.

**Answered that day:** `bls.gov` (Economy at a Glance through the fetcher; the 2024 area employment release), the BLS public data API (`api.bls.gov`, CES and LAUS series), the BLS QCEW open data files (`data.bls.gov/cew/data/api/2025/a/area/12099.csv` and `…/industry/523.csv`), `wpb.org` (Office of Economic Development page), `bdb.org` (financial services industry page), the eCFR versioner API (`ecfr.gov/api/versioner/v1`, title 17 up to date as of 8 Dec 2026, last amended 4 Dec 2026), `flsenate.gov` (2026 Florida Statutes and bill pages), `ic3.gov` (2025 Annual Report PDF, extracted with `python -I` + pypdf).
**Unreachable or not usable:** `flofr.gov` (connection refused, as on the Tallahassee and Fort Lauderdale checks), `wpb.org/Business/Why-West-Palm-Beach` (HTTP 404), `federalregister.gov` API (non-JSON response; FinCEN items not used), direct `bls.gov/eag` with curl (403; the fetcher answered).

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | BLS's West Palm Beach metropolitan division covers Palm Beach County, inside the Miami-Fort Lauderdale-West Palm Beach MSA with Broward and Miami-Dade | [BLS area employment release, 3 April 2024](https://www.bls.gov/regions/southeast/news-release/2024/areaemployment_miami_20240403.htm): "The West Palm Beach-Boca Raton-Delray Beach, FL Metropolitan Division includes Palm Beach County"; MSA "includes Broward, Miami-Dade, and Palm Beach Counties" | Verified. EAG shows heading "West Palm Beach-Boca Raton-Boynton Beach, FL" and subheading "West Palm Beach-Boca Raton-Delray Beach, FL"; the page names both |
| 2 | Oct 2026 (P, NSA): 708.9k nonfarm; PBS 139.5k (largest); TTU 127.3k; education and health 126.3k; leisure and hospitality 93.8k; government 68.2k; financial activities 47.4k; unemployment 4.3% | [BLS Economy at a Glance](https://www.bls.gov/eag/eag.fl_westpalmbeach_md.htm); BLS API SMU12484240000000001 (708.9 P), …6000000001 (139.5 P), …4000000001 (127.3 P), …6500000001 (126.3 P), …7000000001 (93.8 P), …9000000001 (68.2 P), …5500000001 (47.4 P); LAUDV124842400000003 (4.3 P) | Verified, EAG and API agree. Also on EAG: construction 43.4k, other services 29.9k, manufacturing 21.7k, information 11.2k; labor force 775.7k (API 775,651) |
| 3 | Palm Beach County 2025 annual averages, private: securities, commodity contracts and investments (NAICS 523) 1,596 establishments, 8,897 jobs, LQ 1.87, average annual pay $410,105; portfolio management and investment advice (523940) 961 establishments, 3,905 jobs, LQ 1.73; legal services (5411) 11,544 jobs, LQ 2.19; aerospace product and parts (3364) 3,929 jobs, LQ 1.61; ambulatory health care (621) 52,476 jobs, LQ 1.35; all private industries average annual pay $81,847 | BLS QCEW open data, [area 12099, 2025 annual](https://data.bls.gov/cew/data/api/2025/a/area/12099.csv) (own_code 5; `annual_avg_estabs`, `annual_avg_emplvl`, `lq_annual_avg_emplvl`, `avg_annual_pay`) | Verified (our extract; the selection is ours and the page says so — rule 17). "Almost twice" = LQ 1.87. NAICS 2022 code 523940 merges the former 523920/523930 |
| 4 | NAICS 523 national private average annual pay $313,052 (2025) | [QCEW industry 523, 2025 annual](https://data.bls.gov/cew/data/api/2025/a/industry/523.csv), row US000, own_code 5 | Verified |
| 5 | City of West Palm Beach describes the city as "the powerhouse behind Wall Street South movement" | [wpb.org Office of Economic Development](https://www.wpb.org/Business/Office-of-Economic-Development) (intro paragraph; focus areas listed are talent, business climate and marketing, infrastructure, quality of place, innovation and entrepreneurship; no target industry list) | Verified (quoted, attributed) |
| 6 | BDB: "Wall Street South® is a federally registered trademark of the Business Development Board", "an economic development initiative"; county home to "hedge funds, private equity firms, wealth managers, family offices and banks" | [bdb.org financial services](https://bdb.org/industries/financial-services/) (page undated; © 2026 footer) | Verified (quoted). **Not used:** the page's figures (19,433 companies; 118,965 jobs; $135,805 average salary; $43.8B GRP vs $131.1B GDP elsewhere on the same page; billionaire/millionaire counts; rankings) — no date or source given, and two GDP figures conflict (rule 18). Named firms on the BDB list not used (rule 4) |
| 7 | IC3 definition of business email compromise | [IC3 2025 Annual Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf), definitions appendix (p. 59 of the PDF): "BEC is a scam targeting businesses or individuals working with suppliers and/or businesses regularly performing wire transfer payments … to conduct unauthorized transfer of funds" | Verified (quoted). No loss figures used: the 2025 report's all-ages BEC loss table did not extract as text (only the 60+ table did), and the 2024 figure ($2,770,151,146) is no longer the latest |
| 8 | Florida Family Trust Company Act: ch. 662; s. 662.127 fiduciary books "separate and distinct from other records of the company", fiduciary assets segregated | [s. 662.127, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/662.127) (history: s. 18, ch. 2014-97); short title s. 662.10 | Verified (quoted) |
| 9 | s. 662.131(2): may not engage in fiduciary services with the public unless licensed under ch. 658; s. 662.134 may not advertise its services to the public | [s. 662.131](https://www.flsenate.gov/Laws/Statutes/2026/662.131) (history: s. 22, ch. 2014-97); [ch. 662](https://www.flsenate.gov/Laws/Statutes/2026/Chapter662/All) | Verified |
| 10 | Licence application fee $10,000 (s. 662.121); registration fee $5,000 (s. 662.122(3)) for a family trust company not seeking a licence and for a foreign licensed family trust company | ch. 662 (as row 9) | Verified. Page: "Licensed family trust companies apply with a $10,000 fee, others register with a $5,000 fee". Not used: renewal fees ($750/$1,500/$1,000), $250,000/$350,000 minimum capital (s. 662.124), 36-month exam cycle (s. 662.141(2)), 35 non-family employee limit |
| 11 | s. 662.1225: principal office in Florida where records are readily available for examination by the office | [s. 662.1225](https://www.flsenate.gov/Laws/Statutes/2026/662.1225) (history ends s. 14, ch. 2022-178) | Verified (fetcher summarized; the chapter page quoted "readily available for examination by the office") |
| 12 | Family trust company exclusively owned by family members; purpose to restrict fiduciary activity to family members (s. 662.102, 662.111(12)) | ch. 662 (as row 9) | Verified. Page: "Florida lets a family set up a family trust company to act as trustee for its own members" |
| 13 | SEC family office rule: not an investment adviser if only family clients, wholly owned by family clients and exclusively controlled by family members/entities, not holding itself out to the public as an investment adviser | [17 CFR 275.202(a)(11)(G)-1](https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.202%28a%29%2811%29%28G%29-1) via versioner API `full/2026-12-08/title-17.xml?part=275&section=…` | Verified (full text read). Page simplifies "wholly owned by them" and omits the control prong in the rules table; FAQ 6 refers the question to counsel |
| 14 | Custody rule: registered adviser with custody keeps client funds and securities with a qualified custodian (bank, registered broker-dealer, FCM, certain foreign institutions); pooled vehicle audited at least annually with audited statements distributed within 120 days of fiscal year end | [17 CFR 275.206(4)-2](https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206%284%29-2) via versioner API (source note 75 FR 1484, Jan. 11, 2010) | Verified. The 2023 safeguarding proposal is not law and is not mentioned |
| 15 | s. 668.50(7)(a): record or signature not denied legal effect solely because electronic | [s. 668.50, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/668.50) (history ends s. 139, ch. 2025-92) | Re-verified (rule 19) |
| 16 | Ch. 669 (UCC Article 12), HB 515, ch. 2025-92, effective 1 July 2025 | [HB 515 (2025)](https://www.flsenate.gov/Session/Bill/2025/515): approved 5/23/2025, effective 7/1/2025 | Re-verified |
| 17 | Virtual currency in money transmission from 1 Jan 2023 (HB 273, ch. 2022-113) | [HB 273 (2022)](https://www.flsenate.gov/Session/Bill/2022/273): approved 5/12/2022, effective 1/1/2023 | Re-verified |
| 18 | Payment stablecoin issuer licence from 1 Oct 2026 (HB 175, ch. 2026-176) | [HB 175 (2026)](https://www.flsenate.gov/Session/Bill/2026/175): approved 6/26/2026, "effective June 26, 2026, except as otherwise expressly provided" | Re-verified bill page; the 1 Oct 2026 licence date is from the enrolled text read for Tallahassee (section 5) and reused for Fort Lauderdale the same day |
| 19 | Kiosk registration from 1 Mar 2027 (HB 505, ch. 2026-178) | [HB 505 (2026)](https://www.flsenate.gov/Session/Bill/2026/505): approved 6/26/2026, effective 1 Jan 2027 except as otherwise provided | Re-verified bill page; the 1 Mar 2027 date is from the enrolled text read for Tallahassee |
| 20 | Florida Digital Bill of Rights: SB 262, ch. 2023-201, effective 1 July 2024; controller thresholds (over $1 billion global gross annual revenue plus one more test) | [SB 262 (2023)](https://www.flsenate.gov/Session/Bill/2023/262); [s. 501.702](https://www.flsenate.gov/Laws/Statutes/2026/501.702) (history: s. 5, ch. 2023-201) | Re-verified |
| 21 | OFR site refused the connection | Fetch log above | Stated on the page |
| 22 | Cost: assessment $15,000–$30,000 (2–4 weeks); focused pilot $100,000–$200,000 (12–18 weeks); consortium $430,000–$840,000+ (36–52 weeks); legacy system integration $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`, scope table ~line 934 and integration add-ons ~line 939) | Copied; labelled starting points, linked |

## Florida rows reused (rule 19) and where they moved

| Row | Tallahassee | Fort Lauderdale | West Palm Beach | Note |
|---|---|---|---|---|
| Constitution Art. I s. 24, ch. 119, s. 257.36 | Lead | Dropped | **Dropped** | No agency in the lead record |
| ch. 326, ch. 328 (yacht brokers, vessel titles) | — | Lead (Florida) | **Dropped** | No vessels; Fort Lauderdale owns them |
| s. 668.50 and ch. 669 | Row 6 | Row 4 | **Row 4** | Re-checked |
| Chapter 560 (HB 273, HB 175, HB 505) | Row 7 | Row 5 | **Row 5** ("a commitment record moves no money; banks move it") | Re-checked bill pages; flofr.gov still refused |
| Florida Digital Bill of Rights | Last | Last | **Last** | Re-checked |
| New for this page | — | — | SEC family office rule and custody rule (federal, first); **Florida ch. 662** (state lead) | Rules that fit the commitment record; the three Florida pages share no lead rule |

**For the next Florida city:** reuse ch. 560, FDBR and s. 668.50/ch. 669 after a same-day re-check; ch. 662 only if the lead involves a family trust company; ch. 326/328 only for vessels; ch. 119 only for agency work. OFR has refused the fetcher three times on 10 December 2026; try again first.

## Considered and not used

| Item | Why not |
|---|---|
| Elliott Management headquarters move (legacy) and BDB's named firms (Point72, Millennium, Tiger Global, Wells Fargo wealth management HQ, Andreessen Horowitz office) | Named private firms would need SEC EDGAR or own-filing checks and could read as relationships (rule 4); not needed for the record |
| BDB figures (19,433 companies, 118,965 jobs, $135,805 salary, GRP/GDP, millionaire counts, rankings) | Undated, unsourced, internally inconsistent (rule 18) |
| "Wall Street South" as a fact about relocations | Stated only as the City's description and the BDB's trademark; no relocation counts (secondary press figures such as "70 firms in five years" are older and secondary) |
| Hospital employment as a lead (622: 20,556 jobs, LQ 0.86) | Below the national share; ambulatory care (LQ 1.35) mentioned only to point away |
| Open-end investment funds 525910 (LQ 7.12) and trusts, estates and agency accounts 525920 (LQ 4.94) | Very small employment (133 and 82 jobs); high LQs on tiny bases could mislead |
| Trust, fiduciary and custody activities 523991 (105 jobs, LQ 1.11) | Small; not distinctive |
| FinCEN investment adviser AML rule (31 CFR part 1032) | Effective date has been moved; Federal Register API did not answer, so the latest step could not be confirmed (rule 20); the record does not depend on it |
| IC3 BEC loss figures | 2025 all-ages table not extractable; 2024 figure not latest |
| SEC private fund adviser rules (2023) | Vacated by a federal appeals court in 2024 (not re-verified today); not needed |
| Florida Chapter 517 (investment adviser registration) | Not needed for a record that gives no advice; counsel's question |
| Tokenized funds, Reg D 506(c) on-chain accreditation (legacy) | Tokenization pages own it; brief says keep clear |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "remote-first on US Eastern working hours", "Palm Beach County clients on US Eastern hours", "On-site sessions … can be arranged", "Optional in-person reviews" | Unapproved operational claims, implied local clients (rule 2) |
| "any secondary trading still needs a compliant venue" | "-compliant" wording (rule 12); tokenized secondary trading is out of scope |
| "since Elliott Management moved its headquarters here, a shift the county now markets as Wall Street South" | Unverified named firm and causal claim; replaced with the City's and BDB's own wording |
| Tokenized LP interests, Reg D 506(c) on-chain accreditation, waterfall logic, on-chain cap tables | Tokenized-fund marketing owned by other pages |
| "Qualified custodian and MPC wallet options compared side by side", "custody workflows" | Implied custody of client assets; replaced with the boundary "we hold no client assets or keys to them" |
| "Immutable audit trails for SEC exams and investor requests" | Implied regulatory acceptance |
| "Confidentiality terms agreed before any fund documents are shared" | Close to an NDA promise; replaced by placeholder-data working |
| Cost FAQ "$100,000 and $160,000 … indicative" | Unlinked, wrong upper bound; replaced with labelled starting points linked to `/cost/enterprise-blockchain-cost` |
| `LocalBusiness` schema | No local business; not emitted by the content page |
| `/blockchain-development-finance/`, `/blockchain-development-healthcare/` (trailing slash, non-canonical) | Replaced with canonical live links |
