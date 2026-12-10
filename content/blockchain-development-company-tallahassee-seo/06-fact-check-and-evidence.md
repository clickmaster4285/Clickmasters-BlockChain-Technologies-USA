# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or left off the page. Browser-impersonating fetches were not used.

**Answered that day:** `flsenate.gov` (2026 Florida Statutes, Constitution, bill pages and enrolled PDFs, all HTTP 200), `bls.gov` (through the fetcher; plain curl got 403) and the BLS public data API, `data.bls.gov`, `oevforbusiness.org`, `fsu.edu`, `nationalmaglab.org`, `nsf.gov`, `talgov.com` (Commission Policy 140 PDF). **Unreachable:** `leg.state.fl.us` (connection refused on HTTPS, no answer on HTTP; the Senate's copy of the same 2026 statutes was used), `flofr.gov` (Office of Financial Regulation: connection refused and timeouts), `dos.fl.gov` (Department of State records management pages: HTTP 403), `laws.flrules.org` (HTTP 522).

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | Tallahassee MSA = Gadsden, Jefferson, Leon and Wakulla counties | [BLS OEWS release, Tallahassee, 7 July 2026](https://www.bls.gov/regions/southeast/news-release/2026/occupationalemploymentandwages_tallahassee_20260707.htm) | Verified |
| 2 | Oct 2026 (p, NSA): 206.1k nonfarm; government 64.5k (largest); professional and business services 30.3k; education and health 28.0k; TTU 27.5k; unemployment 4.5% | [BLS Economy at a Glance, Tallahassee](https://www.bls.gov/eag/eag.fl_tallahassee_msa.htm); BLS API series SMU12452200000000001 and SMU12452209000000001 agree | Verified. Other supersectors: leisure 21.9k, construction 10.4k, financial 9.8k, other 6.3k, manufacturing 4.4k, information 3.0k. "About 31 percent" = 64.5 / 206.1 = 31.3%, our arithmetic; "by far" = more than twice the next supersector |
| 3 | State government 47.8k, Oct 2026 (p); the category includes state universities | BLS API, series SMU12452209092000001 (Sept 2026 47.5k; local government 14.7k; federal 2.0k); [data.bls.gov timeseries page](https://data.bls.gov/timeseries/SMU12452209092000001) answered 200 | Verified (figure). The inclusion of state universities in CES state government is BLS's industry definition (state government education), not a Tallahassee-specific statement |
| 4 | May 2025: business and financial operations 11.3% vs 6.8% US; legal 1.8% vs 0.8%; computer and mathematical 4.2% vs 3.4% | BLS OEWS release, 7 July 2026 (as row 1) | Verified. The release's significance wording was not captured, so the page gives shares only |
| 5 | OEV's four target industry sectors, named as on the page | [OEV, Targeted Industries](https://oevforbusiness.org/targeted-industries/) | Verified (quoted names) |
| 6 | OEV: colocation of universities "along with the state government has organically grown a critical mass of innovative companies" | [OEV, Talent and Education](https://oevforbusiness.org/why-tallahassee/talent-and-education/) | Verified (quoted) |
| 7 | OEV: more than 50,000 students at FSU and FAMU | [OEV, Business Climate](https://oevforbusiness.org/why-tallahassee/business-climate/) | Verified, attributed to OEV. FAMU's own enrollment figure not used |
| 8 | FSU: 46,184 students; "a prime location in the heart of the state capital" | [FSU About](https://www.fsu.edu/about); FSU 2025-26 Pocket Fact Book (search index) dates 46,184 to 2025 | Verified (quoted). FSU's research spending is **not** used: fsu.edu/about says $488M for FY2025 and the highlights page says $485M |
| 9 | Tallahassee Community College became Tallahassee State College on 1 July 2024 | [Florida Senate, SB 522 (2024)](https://www.flsenate.gov/Session/Bill/2024/522): effective 7/1/2024; approved 27 March 2024; ch. 2024-43 | Verified |
| 10 | MagLab headquartered on FSU's Southwest Campus; NSF: partnership among NSF, FSU, UF, Los Alamos National Laboratory and the State of Florida; $195.5M over five years through 2027, announced December 2022 | [NSF, 13 Dec 2022](https://www.nsf.gov/news/nsf-sustain-worlds-most-powerful-magnet-lab-through-2027); [nationalmaglab.org/about-the-maglab](https://nationalmaglab.org/about-the-maglab/) ("funded by the National Science Foundation and the State of Florida", "headquarters in Tallahassee") | Verified. MagLab user counts are **not** used (the page gives three different figures). Los Alamos is named only inside NSF's description; no DOE or national-security work is discussed (rule 22 spirit) |
| 11 | Florida Constitution Art. I s. 24(a): right to inspect or copy public records of public bodies "or persons acting on their behalf" | [Florida Senate, Constitution](https://www.flsenate.gov/Laws/Constitution) | Verified (quoted) |
| 12 | s. 119.011(2): "agency" includes any private business "acting on behalf of any public agency"; (12) public records "regardless of the physical form, characteristics, or means of transmission" | [s. 119.011, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/119.011) | Verified (quoted) |
| 13 | s. 119.0701: contracts for services entered into or amended on or after 1 July 2016 must include the custodian statement and contractor duties ((2)(b)1–4); requests go to the agency, which must "immediately notify the contractor"; contractor provides records "within a reasonable time"; (4) enforcement costs against contractor only if unlawful refusal and written notice to custodian and contractor at least 8 business days before suit, sent by common carrier or by registered, certified or another statute-named tracked mail service, with evidence of delivery; compliance within 8 business days after notice avoids costs; history ch. 2013-154, ch. 2016-20 | [s. 119.0701, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/119.0701) | Verified (full text read) |
| 14 | s. 119.07(1)(c) acknowledge promptly and respond in good faith; (d) redact only the exempt portion; (e) state the basis of the exemption including the statutory citation; (f) on request, in writing and with particularity; charges limited to the chapter's fees | [s. 119.07, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/119.07) | Verified |
| 15 | s. 119.12: enforcement costs against an agency require written notice to the custodian at least 5 business days before suit (exception when the custodian's contact is not posted) | [s. 119.12, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/119.12) | Verified |
| 16 | s. 119.01(2)(a)–(c): automation must not erode access; consider a common format such as ASCII; no contract that impairs public inspection of a public records database | [s. 119.01, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/119.01) | Verified |
| 17 | s. 257.36(6): public records may be destroyed only under retention schedules established by the Division of Library and Information Services | [s. 257.36, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/257.36) | Verified. Schedule items (GS1-SL, GS5) **not** cited: dos.fl.gov returned 403 (rule 14) |
| 18 | s. 668.50(7)(a): a record or signature may not be denied legal effect solely because it is electronic | [s. 668.50, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/668.50) (applies to records on or after 1 July 2000; amended by ch. 2025-92) | Verified |
| 19 | Ch. 669 (UCC Article 12, controllable electronic records), HB 515, ch. 2025-92, effective 1 July 2025 | [HB 515 (2025)](https://www.flsenate.gov/Session/Bill/2025/515): effective 7/1/2025, approved 23 May 2025; [ch. 669, 2026 F.S.](https://www.flsenate.gov/Laws/Statutes/2026/Chapter669/All) | Verified |
| 20 | Virtual currency in money transmission from 1 January 2023 (HB 273, ch. 2022-113) | [HB 273 (2022)](https://www.flsenate.gov/Session/Bill/2022/273): effective 1/1/2023, approved 12 May 2022; s. 560.103(27) and (42) in the 2026 F.S. include virtual currency | Verified |
| 21 | Payment stablecoin issuers need an OFR license from 1 October 2026 (HB 175, ch. 2026-176) | [HB 175 (2026)](https://www.flsenate.gov/Session/Bill/2026/175): approved 26 June 2026, ch. 2026-176; enrolled text (pypdf): "Section 5. Effective October 1, 2026, section 560.501 ... License requirement"; rest of act effective on becoming law | Verified. Federally qualified issuers exempt (not stated on page) |
| 22 | Virtual currency kiosk registration from 1 March 2027 (HB 505, ch. 2026-178) | [HB 505 (2026)](https://www.flsenate.gov/Session/Bill/2026/505): approved 26 June 2026, ch. 2026-178; enrolled text: registration section "Effective March 1, 2027"; act otherwise effective 1 January 2027 | Verified. Section numbers not cited (HB 175 and HB 505 both create a s. 560.502; the codified numbering was not checked) |
| 23 | Florida Digital Bill of Rights: SB 262, ch. 2023-201, effective 1 July 2024; controller = for-profit, >$1 billion global gross annual revenue and one of: 50% of revenue from online ads, a smart speaker/voice service, or an app store with at least 250,000 apps; s. 501.703(2) excludes state agencies and political subdivisions, nonprofits and postsecondary institutions (also GLBA and HIPAA entities) | [SB 262 (2023)](https://www.flsenate.gov/Session/Bill/2023/262): "Effective Date: 7/1/2024 except as otherwise provided", ch. 2023-201; [s. 501.702](https://www.flsenate.gov/Laws/Statutes/2026/501.702), [s. 501.703](https://www.flsenate.gov/Laws/Statutes/2026/501.703) | Verified. Page says "controller duties apply only to …", which follows the definition |
| 24 | Office of Financial Regulation site did not answer; Department of State records management pages refused | Fetch log above | Stated on the page |
| 25 | Cost: assessment $15,000–$30,000 (2–4 weeks); focused pilot (1 process, limited participants) $100,000–$200,000 (12–18 weeks); legacy system integration (custom API) $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`, "Enterprise Blockchain Development Cost by Scope" and integration add-ons) | Copied; labelled starting points, linked |

## Florida rows the Fort Lauderdale page can reuse (rule 19)

Re-check each on the day; the Senate site answered, `leg.state.fl.us`, `flofr.gov` and `dos.fl.gov` did not.

| Row | Reuse for Fort Lauderdale | Note |
|---|---|---|
| Chapter 560: HB 273 (virtual currency, 1 Jan 2023); HB 175 (stablecoin issuer license, 1 Oct 2026); HB 505 (kiosk registration, 1 Mar 2027) | **Yes, likely higher in the table** (the legacy Fort Lauderdale entry already raises crypto payments and escrow) | Also verified, not used here: SB 1568 (2026), Florida Stablecoin Pilot Program within the Department of Financial Services, effective 26 June 2026, ch. 2026-175; HB 1087 (2026) extends an OFR public records exemption to virtual currency and stablecoin documents, effective 11 June 2026, ch. 2026-130 |
| Florida Digital Bill of Rights | Yes | Same thresholds and exclusions |
| s. 668.50 and ch. 669 (UCC Article 12) | Yes; ch. 669 matters more if a page discusses transferable tokens (e.g. vessel or asset tokens) | |
| Chapter 119 rows (Art. I s. 24, 119.011, 119.0701, 119.07, 119.12, 119.01(2)) and s. 257.36 | Only if the Fort Lauderdale lead touches an agency (e.g. Port Everglades is run by Broward County); otherwise leave out so the two Florida pages share no lead rule | |
| Miami `/locations` error | Do not link the Miami page until its "Florida Digital Assets Bill (2023)" FAQ is fixed | See 10 §6 |

## Considered and not used

| Item | Why not |
|---|---|
| City of Tallahassee Commission Policy 140 (adopted 19 Oct 1990, last revised 21 Mar 2018): goal to fulfil requests within 3 business days when records are readily accessible and contain nothing exempt | Verified (talgov.com PDF via pypdf), but it describes the City's own practice; using it risked reading as a relationship with the City, and the 2018 revision date is old. Kept here for reference |
| FSU research spending ($485M vs $488M, FY2025) | Two FSU pages disagree |
| MagLab user numbers ("more than a thousand", "more than 1,800", "nearly 2,000") | Inconsistent on the lab's own page |
| "Magnetic Capital of the World" (OEV branding) and OEV's "28 preeminent university research facilities" | Promotional superlative (rule 18) |
| FAMU enrollment, TMH, Danfoss Turbocor and other employers | Not needed for the lead; no employer list fetched |
| Florida Single Audit Act, s. 1004.22 sponsored research records, subaward rules | Pull toward grant management and research provenance (owned elsewhere) |
| s. 119.10 penalties | Not needed; the page does not discuss criminal penalties |
| GS1-SL / GS5 retention schedule items | dos.fl.gov 403 |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "We work in Eastern Time", "Sprint demos in Eastern Time", "can arrange on-site sessions" | Unapproved operational claims (rule 2) |
| "For public bodies we follow your procurement process"; "Documentation suited to state procurement and security review" | Reads as an offer to bid; no government relationship may be implied |
| Verifiable credentials for licences, permits and diplomas (lead) and the diploma FAQ | Owned by the education and government industry pages |
| "Research data provenance for shared instruments and datasets" | Fort Collins owns research provenance (rule 24) |
| "Employers verify it instantly" | Outcome promise |
| "Tallahassee Community College" | Renamed 1 July 2024 |
| "$100,000-$200,000 including a security audit ... indicative" (unlinked) | Replaced with labelled, linked starting points |
| `LocalBusiness` schema | No local business; not emitted by the content page |
| `/blockchain-development-education-institutions/` (dead), `/industries/blockchain-development-government/` (trailing slash) | Replaced with canonical live links |
