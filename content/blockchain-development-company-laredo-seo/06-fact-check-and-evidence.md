# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or flagged for re-verification. Browser-impersonating fetches were not used.

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | Laredo metro: 117.2k nonfarm jobs, Oct 2026 (p); trade, transportation and utilities 36.9k; government 25.6k; education and health services 19.6k; manufacturing 1.2k | [BLS Economy at a Glance, Laredo](https://www.bls.gov/eag/eag.tx_laredo_msa.htm) | Verified (preliminary, not seasonally adjusted). "Almost one job in three" = 36.9/117.2 = 31.5% |
| 2 | 2,945,388 inbound truck crossings at the Laredo port of entry in 2025; 38.8% of inbound trucks on the US-Mexico border (7,589,315); 3,867 inbound trains | BTS Border Crossing Entry Data, dataset `keg4-3bc2` on [data.bts.gov](https://data.bts.gov/Research-and-Statistics/Border-Crossing-Entry-Data/keg4-3bc2), queried through its public API (sum of 2025 monthly values, port "Laredo", measures "Trucks" and "Trains") | Verified (our sum; the page says so). The 38.8% share matches the BTS 2025 annual release as quoted in the search index (bts.gov newsroom returned 403 to the fetcher) |
| 3 | Port Laredo trade $339.7B in 2024, 62 percent of Texas land port trade; largest import vehicle parts $64.4B; data from Census Bureau USA Trade Online | [Texas Comptroller, Port of Laredo 2024](https://comptroller.texas.gov/economy/economic-data/ports/2024/laredo.php) | Verified (state agency citing Census USA Trade Online). The page's Exhibit 2 shows $339.5B; we use the text figure. Census USA Trade itself needs a login/API key and was not queried directly |
| 4 | Laredo EDC reports more than $354B in imports and exports in 2025, citing WorldCity trade data | [Laredo EDC](https://www.laredoedc.org/?p=320) | Verified as an attributed claim. The EDC page is undated and mixes periods; its national-ranking statements are **not** used |
| 5 | CBP described "the high volume of commercial truck traffic at the World Trade Bridge"; CBP, GSA and the City of Laredo agreed in 2021 to build four FAST lanes for pre-approved, low-risk carriers; the City outfits the lanes | [CBP national media release](https://www.cbp.gov/newsroom/national-media-release/cbp-and-gsa-partner-city-laredo-facilitate-commercial-truck), 21 May 2021 | Verified (quoted). Completion and lane counts from GSA/trade press not used |
| 6 | USMCA entered into force 1 July 2020 | [USTR](https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement) | Verified |
| 7 | 19 CFR 182.12: certification may be completed by importer, exporter or producer (f)(1); "need not be in a prescribed format but must be in writing or must be transmitted electronically pursuant to any electronic means authorized by CBP" (a)(1); required data elements (a)(4); signed and dated by a responsible official or authorized agent (d); blanket period not exceeding 12 months (g)(2); valid four years after completion (h) | eCFR versioner API, title 19 as of 1 December 2026 ([eCFR part 182](https://www.ecfr.gov/current/title-19/chapter-I/part-182)) | Verified (quoted) |
| 8 | 19 CFR 182.15(a): importer keeps for at least five years from importation all records and documents, including the certification of origin and records related to transit and transshipment | eCFR versioner API, as above | Verified |
| 9 | 19 CFR 123.92: incoming truck carrier sends cargo information through a CBP-approved EDI system no later than 30 minutes or 1 hour before reaching the first US port; importer or broker may present part of it | eCFR versioner API, as above ([eCFR 123.92](https://www.ecfr.gov/current/title-19/chapter-I/part-123/subpart-J/section-123.92)) | Verified. The section itself does not tie 30 minutes to FAST, so the page does not either |
| 10 | ACE is "the U.S. electronic Single Window platform for all trade processing" | [CBP ACE](https://www.cbp.gov/trade/automated), last modified 31 August 2026 | Verified (quoted) |
| 11 | SAT requires an electronic invoice (CFDI) with the Carta Porte complement to move goods by road in Mexico, including import and export goods on the Mexican leg | SAT Carta Porte minisite and FAQ PDFs (sat.gob.mx) | **Partly verified:** sat.gob.mx did not answer the fetcher (ECONNREFUSED / no data in 30 s). Content read through the search index of SAT's FAQ documents and consistent Mexican tax publications. **No version number, dates or link** on the page; the page says the SAT site did not answer and that the client's Mexican tax adviser confirms the current version. Re-verify |
| 12 | Texas Money Services Modernization Act: Finance Code chapter 152, SB 895 (2023), effective 1 September 2023; Department of Banking administers | Texas Legislature (statutes.capitol.texas.gov, capitol.texas.gov SB 895 bill analysis) read through the search index; [Lowenstein Sandler, 4 Mar 2025](https://www.lowenstein.com/news-insights/publications/articles/texas-banking-dept-memo-demystifies-crypto-classifications) | **Partly verified:** capitol.texas.gov and statutes.capitol.texas.gov refused the connection (ECONNREFUSED). Statute history line "Added by Acts 2023, 88th Leg., R.S., Ch. 277 (S.B. 895), Sec. 1.01, eff. September 1, 2023" read in the index. Page states the fetch problem. Re-verify |
| 13 | Supervisory Memorandum 1037 revised 28 January 2025, titled "Regulatory Treatment of Virtual Currencies Under the Money Services Modernization Act"; licensing turns on whether a transaction involves "money or monetary value"; summaries say stablecoins get closer scrutiny than bitcoin or ether | Texas Department of Banking SM 1037 PDF and policy-actions page (dob.texas.gov) read through the search index; Lowenstein Sandler (above) | **Partly verified:** dob.texas.gov refused the connection. Title, date and the "money or monetary value" wording read in the index of the DOB pages; the stablecoin point is attributed to "published summaries". Re-verify on dob.texas.gov |
| 14 | TDPSA: HB 4 (2023), Business and Commerce Code chapter 541, effective 1 July 2024; access, correction, opt-out; Attorney General has exclusive enforcement authority | [Texas DIR TDPSA portal](https://dir.texas.gov/technology-legislation/texas-data-privacy-and-security-act-public-portal) (last updated 30 Dec 2024) | Verified for effective date, access, correction, opt-out and AG enforcement. HB 4 and chapter 541 from the AG and Legislature pages via the search index (texasattorneygeneral.gov returned 402) |
| 15 | TDPSA deletion right ("published summaries add deletion") | [Baker Donelson Texas guide](https://www.bakerdonelson.com/consumer-data-privacy-law-guide-texas) | Secondary; attributed on the page |
| 16 | Cost: assessment $15,000–$30,000 (2–4 weeks); supply chain traceability pilot $120,000–$200,000; trade finance pilot $130,000–$220,000; consortium from $430,000; custom ERP / legacy integration $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`) | Copied; labelled starting points, linked |

## Considered and not used

| Item | Why not |
|---|---|
| Port Laredo "No. 1 / top US trade gateway" (legacy page, City, EDC) | 2025 national rank disputed (Laredo EDC says top through September; a trade outlet reports third for full-year 2025). Not needed |
| Laredo EDC "213,008 rail cars" (2025) and "about 14,000 trucks a day … 40% of capacity" | EDC page undated and ambiguous about which bridges; BTS train count used instead |
| BTS TransBorder Freight annual report 2025 | bts.gov newsroom returned 403; dataset not queried. Comptroller (Census) figure used instead |
| TAMIU Texas Center reports (Vision 2026, Crossing Paths 2025) | PDFs returned 404 on 10 Dec 2026; the Center's home page describes its Laredo Vision report but gives no figures. TAMIU is not cited on the page. Re-check for a future update |
| City of Laredo bridge system page (cityoflaredo.com) | 403 to the fetcher; ownership and bridge counts read only in the index. The City is named only through the CBP release |
| GSA: four FAST lanes completed, 36% capacity gain | GSA release and trade press; not needed |
| Texas SB 21 (2025, Strategic Bitcoin Reserve) and HB 4488 | Signed June 2025 per secondary sources; not relevant to shipment records |
| Texas SB 1705 (2025, virtual currency kiosks) | Did not pass per secondary sources; not relevant |
| Carta Porte version 3.1 and its 2024 dates | Secondary sources only; SAT site unreachable |
| CBP blockchain pilots (2018 NAFTA/CAFTA origin) | Already covered on the logistics industry page; avoided to keep the pages distinct |
| USMCA 2026 joint review | Not on the USTR page; status unclear |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "Workshops and sprint reviews run over video in Central Time", "Sprint demos in Central Time", on-site visits to warehouses, broker offices or distribution centres, "Travel is agreed in advance" | Unapproved operational claims |
| "Port Laredo is the top US port of entry by total trade value in Texas Comptroller data" | Misattributed; rank not on the Comptroller page; replaced with the Comptroller's actual figure and share |
| "the Laredo rail bridge is one of the busiest rail crossings on the US-Mexico border" | Unsourced; replaced with the BTS train count |
| "busiest US-Mexico land border crossing … over $300B" (markdown) | Undated, unsourced |
| "makes those claims easier to defend in an audit"; "reduces re-keying, version conflicts and disputes" | Unsourced outcomes; replaced with what the ledger records and the 19 CFR 182 rules it is designed around |
| "Certification records retained for the required period" | Replaced with the five-year minimum in 182.15(a) |
| "$120,000 and $200,000 … indicative" (unlinked) | Replaced with labelled, linked starting points incl. trade finance and integration rows |
| `LocalBusiness` schema | No local business; not emitted by the content page |
| `/blockchain-cross-border-payments/`, `/blockchain-development-supply-chain/` links | Dead / non-canonical |
