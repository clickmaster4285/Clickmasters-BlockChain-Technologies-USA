# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or left off the page (rule 14). Browser-impersonating fetches were not used.

**Answered that day:** `bls.gov` (Economy at a Glance, Brownsville-Harlingen), the BLS public data API (`api.bls.gov`, series SMU48151800000000001, SMU48151806500000001, LAUMT481518000000003), the BLS QCEW open data files (`data.bls.gov/cew/data/api/2025/a/area/48061.csv`, `C1518.csv`, `US000.csv`; `2024/a/area/48061.csv`), `comptroller.texas.gov` (Port of Brownsville 2024), the eCFR versioner API (titles 29 and 40 up to date as of 8 Dec 2026; 29 CFR 1915.4, 1915.7, 1915.14, 1915.1001; 40 CFR 761.97, 761.207), `govinfo.gov` (46 U.S.C. 57102 with statutory notes), `imo.org` (ship recycling page), `treatydatabase.overheid.nl` (Hong Kong Convention parties), `environment.ec.europa.eu` (27 Feb 2026 news), `brownsvillecic.com` (via the `bedc.com` redirect), `starbase.texas.gov`, `dir.texas.gov` (TDPSA portal).
**Unreachable:** `portofbrownsville.com` (no answer to curl; 403 to the fetcher, including its PDF), `brownsvilletx.gov` (403), `maritime.dot.gov` (403), `osha.gov` eTool pages (403), `census.gov/naics` (403), `eur-lex.europa.eu` (empty/202 challenge), and the Texas state sites `dob.texas.gov`, `capitol.texas.gov`, `statutes.capitol.texas.gov`, `dps.texas.gov`, `tdlr.texas.gov` (curl status 000), as for Laredo and Corpus Christi.

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | Brownsville-Harlingen MSA is Cameron County; 2025 QCEW totals match (154,673) | QCEW `C1518.csv` and `48061.csv`, own code 0, industry 10 | Verified (our comparison; the page says so) |
| 2 | Oct 2026 (p): 159.7k nonfarm; education and health 46.5k; government 27.8k; TTU 26.4k; leisure and hospitality 19.6k; professional and business 18.5k; manufacturing 6.4k; unemployment 5.8% | [BLS EAG Brownsville-Harlingen](https://www.bls.gov/eag/eag.tx_brownsville_msa.htm); BLS API (159.7, 46.5, 5.8 all "P") | Verified; supersectors sum to 159.7 |
| 3 | Cameron 2025: home health care (621610) 15,764 jobs, LQ 8.80, avg pay $19,407 | QCEW 48061, private | Verified |
| 4 | Ship and boat building (33661) 749 jobs, 13 establishments, LQ 5.09, −49.5%; 1,484 in 2024 | QCEW 48061 2025 and 2024 | Verified (2024 LQ 9.77, not on page). 336611 suppressed (10 establishments) |
| 5 | Recyclable material merchant wholesalers (423930) 519 jobs, 22 establishments, LQ 5.21, +34.1%; avg pay $51,145 vs US $71,893 | QCEW 48061, US000 | Verified. "Includes scrap metal dealers" is the standard NAICS 423930 description; census.gov/naics returned 403, so the page says "includes", not "is" |
| 6 | QCEW has no separate count for ship recycling; selection of industries is ours | Our reading | Stated as such (rule 31). Not claimed which NAICS code recyclers report under |
| 7 | Port of Brownsville trade $22.7B in 2024; Mexico 93% of exports; iron and steel among top five imports, $522.8M | [Texas Comptroller](https://comptroller.texas.gov/economy/economic-data/ports/2024/brownsville.php) (Census USA Trade Online data) | Verified. **Inconsistency on the source:** text and Exhibits 3–5 give exports $12.1B / imports $10.6B; Exhibit 2's 2024 row gives the opposite. Page quotes only the total, the Mexico share and the commodity table, and notes the inconsistency |
| 8 | Port markets itself as a ship recycling port; no figures quoted | Port site unreachable; search index shows a page "America's Premier Ship Recycling Port" and a 2022 release claiming "over 85 percent" of Navy and MARAD recycling | Phrased generally (rule 14). The 85% and "first EU-accredited" claims are **not** on the page |
| 9 | European List, 15th edition, adopted 27 Feb 2026: 41 facilities, "1 in the United States"; EU-flagged large seagoing vessels must use approved facilities; applies since 31 Dec 2018 | [European Commission news, 27 Feb 2026](https://environment.ec.europa.eu/news/new-eu-ship-recycling-list-includes-first-german-facility-2026-02-27_en) | Verified (quoted). Which US facility and where: EUR-Lex blocked; the search index shows Decision 2023/2726 renewing "International Shipbreaking Limited L.L.C." in the US. **Not named on the page and not placed in Brownsville** |
| 10 | BCIC: Type B economic development corporation funded by a quarter-cent sales tax; target industries aerospace, health and life sciences, logistics and distribution, manufacturing and production; "a major tourism, international trade, and logistics hub" | [brownsvillecic.com](https://brownsvillecic.com/) (bedc.com redirects there) | Verified (quoted). Ship recycling is not on its list (stated). BCIC's population and manufacturing figures not used |
| 11 | City of Starbase describes itself as "the newest city in the Rio Grande Valley" | [starbase.texas.gov](https://www.starbase.texas.gov/) | Verified (quoted). Incorporation vote of 3 May 2025 and county certification read only in news (Texas Tribune, HPPR, Ballotpedia); **not stated on the page** |
| 12 | 29 CFR 1915.4: shipbreaking definition (quoted) | eCFR versioner, title 29 as of 1 Dec 2026 (titles API: up to date as of 8 Dec 2026) | Verified |
| 13 | 1915.14(a)(1) "tested and certified by a Marine Chemist or a U.S. Coast Guard authorized person as 'Safe for Hot Work'"; (a)(2) posted and kept at least three months | eCFR, as above | Verified (quoted). The page uses "certified" only inside the quote and in "certifying organization" |
| 14 | 1915.7(d): tester records location, time, date, spaces, operations, results and instructions; posted; kept at least three months | eCFR, as above | Verified |
| 15 | 1915.1001(n)(2): exposure monitoring records incl. "Name and exposure of the employees" kept at least 30 years | eCFR, as above | Verified |
| 16 | 40 CFR 761.97(a): "No person may export PCBs or PCB Items for disposal without an exemption"; <50 ppm exception; unknown treated as ≥50 ppm | eCFR title 40 | Verified (quoted) |
| 17 | 40 CFR 761.207(a): manifest on EPA Form 8700-22; earliest removal date and weight in kg, item by item | eCFR title 40 | Verified |
| 18 | Hong Kong Convention adopted May 2009, in force 26 June 2025; IHM; ship recycling plan "specific to each vessel that is to be recycled"; facility plan; authorized facilities for ships flying a Party's flag | [IMO ship recycling page](https://www.imo.org/en/ourwork/environment/pages/ship-recycling.aspx) | Verified (quoted) |
| 19 | US not among the 36 states listed for the Convention | [Dutch treaty database](https://treatydatabase.overheid.nl/en/Treaty/Details/012036_p) (latest entries Nov 2026) | Verified for that database; IMO's own status document not fetched. Page says "does not appear among the 36 states listed in the Dutch government's treaty database", not "the US has refused" |
| 20 | Pub. L. 110-417 §3502 (2008): no US government vessel approved for export for dismantling, recycling or scrapping unless MARAD certifies conditions to Congress | [govinfo, 46 U.S.C. 57102 and notes](https://www.govinfo.gov/link/uscode/46/57102?link-type=html) | Verified (paraphrased). MARAD's program page refused the fetcher; no MARAD figures used |
| 21 | Texas Occupations Code ch. 1956: DPS registers metal recycling entities; records of regulated metal received | DPS pages and statute read only in the search index ("Records Retained by Registered Metal Recycling Entity", §1956.033); dps.texas.gov and statutes site unreachable | **Partly verified.** Phrased generally, no section detail, page says the sites did not answer. Re-verify |
| 22 | TDPSA effective 1 July 2024; access, correction, opt-out; AG enforces | [Texas DIR portal](https://dir.texas.gov/technology-legislation/texas-data-privacy-and-security-act-public-portal) (last updated 30 Dec 2024) | Verified (re-read 10 Dec 2026, rule 19) |
| 23 | Texas Finance Code ch. 152; SM 1037 revised 28 Jan 2025; "money or monetary value" | Laredo file 06 rows 12–13; re-checked 10 Dec 2026: dob.texas.gov and capitol sites again status 000 | **Partly verified** (as for Laredo and Corpus Christi); page says the sites did not answer. Re-verify |
| 24 | Cost: assessment $15,000–$30,000 (2–4 weeks); focused pilot $100,000–$200,000 (12–18 weeks); consortium $430,000–$840,000+ (36–52 weeks); legacy integration $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`) | Copied; labelled starting points, linked |

## Texas rows (rule 19: re-checked and demoted)

| Row | Laredo position | Corpus Christi position | Brownsville position | Re-check 10 Dec 2026 |
|---|---|---|---|---|
| Money Services Modernization Act + SM 1037 | 1–2 | 6 | 9 (last, merged) | DOB and Legislature sites: status 000 |
| TDPSA | 3 | 7 | 8 | DIR portal answered; unchanged |
| Metal recycling entities (ch. 1956) | — | — | 7 (new) | DPS and statutes sites: status 000 |

Federal and international rows that fit this city's angle (29 CFR 1915, 40 CFR 761, Hong Kong Convention, EU 1257/2013) come first; no lead rule is shared with Laredo (19 CFR) or Corpus Christi (15 CFR 30).

**For the next Texas city:** the TDPSA row can be reused after a re-read of the DIR portal; the money transmission and metal recycling rows still need dob.texas.gov, dps.texas.gov or the statutes site to answer.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "remotely on US Central hours"; site visits by arrangement | Rule 2 |
| "the Port of Brownsville ships large steel volumes into Mexico" | Unsourced; port site unreachable |
| "Rio Grande LNG is under construction at the port" | Unsourced; Corpus Christi's lead |
| "SpaceX's Starbase is nearby" | Replaced with the City's own description and a no-relationship, no-launch-work sentence |
| "FDA plans to enforce from July 20, 2028" and the FSMA 204 section | Agriculture industry page's subject; not verified for this page |
| USMCA origin evidence; customs broker access | Laredo's lead; rule 16 |
| Mill certificates for steel cargo | Knoxville's lead |
| "Indicatively … $120,000 and $200,000" | Wrong cost row, unlinked |
| "FSMA 204 compliance" (md copies) | Forbidden word; owned elsewhere |

## Considered and not used

| Item | Why not |
|---|---|
| Port "85 percent of Navy and MARAD ship recycling", "first US site accredited by the EU" | Port site unreachable; undated; Navy/MARAD work is government (out of scope) |
| Port 28 million tons (2024 or FY2025; sources disagree on the period), Ternium terminal, "most steel into Mexico" | Port site unreachable; secondary sources conflict on the period (rule 18) |
| Saronic Technologies $3.2B plan | Defense manufacturing; out of scope (rules 11, 22) |
| UTRGV enrollment | No fall 2026 figure on a primary source |
| BCIC "192,957 residents in 2025" | No source named on its page |
| OSHA shipbreaking fact sheet and eTool | osha.gov returned 403; eCFR text used instead |
| EPA "A Guide for Ship Scrappers" (2000) | Archived only; current status not confirmed |
| 40 CFR 61 subpart M (asbestos NESHAP) for ships | Applicability to vessels not confirmed from a primary source on the day |
