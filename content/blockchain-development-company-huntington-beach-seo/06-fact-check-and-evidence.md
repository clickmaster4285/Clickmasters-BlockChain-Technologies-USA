# 06 — Fact-Check and Evidence

All checked **11 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or left off the page (rule 14). Browser-impersonating fetches were not used.

**Answered that day:** `bls.gov` (Economy at a Glance, `eag.ca_santaana_md.htm`, via the fetcher; the `eag.ca_anaheim_md.htm` guess returned 404), the BLS public data API (`api.bls.gov`, series SMU06112440000000001 and the supersector series SMU0611244[1–9]…01, LAUDV061124400000003), the BLS QCEW open data files (`data.bls.gov/cew/data/api/2025/a/area/06059.csv`, `US000.csv`), `surfcityusa.com/history/` (fetcher; plain curl later returned 403), `codes.findlaw.com` (PRC 3208, 3208.1, 3215, fetcher; "Current as of January 01, 2026"; curl later 403), `law.cornell.edu` (14 CCR 1723), `cppa.ca.gov/regulations/`.
**Unreachable:** `conservation.ca.gov` (CalGEM; connection refused to fetcher and curl), `leginfo.legislature.ca.gov` (403), `law.justia.com` (403), `huntingtonbeachca.gov` (403), `ecode360.com` (Huntington Beach Municipal Code host; 403), `ceqanet.lci.ca.gov` (403), `dfpi.ca.gov` (403), `census.gov` QuickFacts (403; the Census API redirected), `nationalacademies.org` (bot challenge).

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | Anaheim-Santa Ana-Irvine, CA Metropolitan Division is Orange County | BLS EAG page (area also titled Santa Ana-Anaheim-Irvine); BLS search result describing the division as Orange County | Verified |
| 2 | Oct 2026 (p): 1,708.7k nonfarm; professional and business 322.5k; education and health 300.2k; TTU 259.4k; leisure and hospitality 239.5k; manufacturing 147.9k; mining and logging 0.3k; unemployment 4.0% | [BLS EAG](https://www.bls.gov/eag/eag.ca_santaana_md.htm); BLS API: all October 2026 values footnoted "P", latest = true | Verified. The fetcher's reading labelled the last column "Nov 2026"; the API shows the latest month is October 2026, which the page uses |
| 3 | "remained a quiet seaside town until the famous oil boom in the 1920s"; Surf City USA "became official in the 1991" (page wording) | [Visit Huntington Beach, history](https://www.surfcityusa.com/history/) | Verified (quoted; the page paraphrases the 1991 sentence). Publisher: Visit Huntington Beach, the city's tourism site. Oil discovery date (1919/1920), well counts and production totals read only in Wikipedia and a library guide: **not on the page** |
| 4 | Orange County 2025: 12 private oil and gas extraction establishments (NAICS 211), employment not disclosed | QCEW 06059, own code 5, industry 211, disclosure code N | Verified (rule 57: establishments only, no estimate) |
| 5 | Private mining sector (NAICS 21): 308 jobs, LQ 0.05, −24.1% | QCEW 06059, industry 21 | Verified |
| 6 | Environmental consulting services (541620): 2,566 jobs, 182 establishments, LQ 2.32 | QCEW 06059 | Verified |
| 7 | Remediation services (562910): 1,761 jobs, 90 establishments, LQ 1.64, +13.2% | QCEW 06059 | Verified |
| 8 | Among industries with ≥1,000 jobs, the highest LQs are in medical device and electronics manufacturing; surgical and medical instruments (339112) 10,274 jobs, LQ 6.85 | QCEW 06059, all disclosed six-digit private industries with ≥1,000 jobs, sorted by LQ: dental laboratories 339116 (11.04), dental equipment 339114 (9.90), electromedical instruments 334510 (9.61), bare printed circuit boards 334412 (8.60), 339112 (6.85), bolts and nuts 332722 (6.51) | Verified by a full scan. A first draft said 339112 was "the strongest"; corrected during review |
| 9 | CalGEM published 2026 materials for Huntington Beach residents about plugging wells | Search index only: a CalGEM "Huntington Beach Full Page Resident Handout 3.20.26" PDF and a "Public Agenda for Huntington Beach Public Meeting March 25 2026"; snippets name 2026 state plugging at residential addresses | **Partly verified** (index only; CalGEM unreachable). Page gives no figures, addresses or dates beyond "2026" and says the site did not answer |
| 10 | City of Huntington Beach and its code host refused the fetcher (403) | Our fetch log | Verified |
| 11 | PRC 3208: properly abandoned when the supervisor is satisfied "all proper steps have been taken to isolate all oil-bearing or gas-bearing strata encountered in the well", usable water and people and property protected | [FindLaw PRC 3208](https://codes.findlaw.com/ca/public-resources-code/prc-sect-3208/), current as of 1 January 2026 | Verified (published copy; official leginfo 403, rule 23) |
| 12 | PRC 3208.1: state may order re-abandonment if it doubts the earlier work or the well is not accessible or visible; operator normally responsible; three exceptions (owner whose planned construction would impede access; construction on or after 1 January 1988 without the state's opinion or against its advice; disturbance shown by "credible evidence, including circumstantial evidence") | [FindLaw PRC 3208.1](https://codes.findlaw.com/ca/public-resources-code/prc-sect-3208-1/) | Verified (published copy). Each exception also requires the original operator to have plugged to the rules then in effect; the page says "a well plugged to the rules of its day" for (1) and "a sound abandonment" for (3) |
| 13 | PRC 3215: within 60 days after abandonment operations, the operator files copies of the well log, core record, work history and any logs, tests or surveys | [FindLaw PRC 3215](https://codes.findlaw.com/ca/public-resources-code/prc-sect-3215/) | Verified (published copy; files with the district deputy) |
| 14 | 14 CCR 1723: "cement plugs will be placed across specified intervals to protect oil and gas zones", prevent degradation of usable waters; surface pour only in an empty hole of at least 5 inches; last substantive amendment operative 10 Aug 2006 | [Cornell LII, 14 CCR 1723](https://www.law.cornell.edu/regulations/california/14-CCR-1723) | Verified |
| 15 | CalGEM's construction site well review helps local permitting agencies identify and review wells near or under proposed construction and gives property owners an opinion on whether re-abandonment is needed before building | Search index of CalGEM's Construction Site Plan Review page and FAQ (PRC 3208.1 basis; owner can request an opinion; CalGEM has no funds for construction-caused re-abandonment) | **Partly verified** (index only; CalGEM unreachable). Phrased generally; no review times or cost statements on the page. The cost point is supported by the statute (row 12) |
| 16 | City oil code: building and grading permits on parcels with active or abandoned wells need the Fire Department's (Fire Code Official's) approval; abandonment follows a City specification | Search index of the ecode360 Huntington Beach Municipal Code (Title 15 Oil Code; "no building or grading permit shall be issued for a parcel upon which there are any active or abandoned oil wells without the approval of the Fire Code Official"; "City Specification No. 422 shall be followed throughout the abandonment process") | **Partly verified** (index only; ecode360 and the City 403). Page gives no section or specification numbers and says the requirements are confirmed with the City. Specification 429 (methane district) and 431-92 (soil) read in the index: **not on the page** |
| 17 | CCPA statute and regulations listed as effective 1 January 2026 | [CPPA regulations page](https://cppa.ca.gov/regulations/) | Verified ("California Consumer Privacy Act (Effective January 1, 2026)", "CCPA Regulations (Effective January 1, 2026)") |
| 18 | DFAL licensing for digital financial asset business activity with California residents began 1 July 2026, after a one-year delay | Search index of DFPI's DFAL pages (AB 1934 moved the date from 1 July 2025 to 1 July 2026); MoFo update of 29 July 2026 ("licensing requirements went live on July 1, 2026") | **Partly verified** (DFPI 403; index plus a dated law-firm reading, rule 23). Not linked |
| 19 | Cost: assessment $15,000–$30,000 (2–4 weeks); focused pilot $100,000–$200,000 (12–18 weeks); consortium $430,000–$840,000+ (36–52 weeks); legacy integration $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`) | Copied; labelled starting points, linked |

## California rows (first California city: reuse notes)

| Row | Huntington Beach position | Re-check 11 Dec 2026 | For the next California city |
|---|---|---|---|
| CCPA | 7 (privacy; owner data off-chain) | cppa.ca.gov answered | Reusable after a re-read of the CPPA regulations page; note the proposed data broker and opt-out preference signal rules (comment periods to Jan 2027) |
| DFAL | 8 (last; no money) | dfpi.ca.gov 403; index + MoFo | Reusable as a general row; try dfpi.ca.gov first; do not repeat "effective 2025" (the Bay Area /locations text, file 10 §6) |
| PRC oil and gas sections | 1–3 | FindLaw copy current to 1 Jan 2026; leginfo 403 | Only for a city whose lead is wells |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "ITAR-compliant supply chain traceability" (md copies) | Forbidden "-compliant" (rule 12); export-controlled work out of scope (rule 11) |
| "Huntington Beach hosts Boeing's Space Launch Systems operations" (md copies) | Unsourced; names a company; space and defense out of scope |
| "the campus now run by Boeing was dedicated in 1963"; "AS9100-certified … suppliers operates in the city" | Unsourced; company named; third-party certification claim |
| AS9100 traceability, counterfeit parts, heat lots and mill certs | Huntsville's and Knoxville's leads |
| ITAR/CUI/DFARS/CMMC/NIST SP 800-171 section and FAQ | Defense content; advice we are not qualified to give |
| "remotely on US Pacific hours"; on-site and plant visits | Rule 2 |
| "Indicatively … $120,000 and $200,000" | Wrong cost row (supply chain pilot), unlinked |
| LocalBusiness schema | Rule 3 |

## Considered and not used

| Item | Why not |
|---|---|
| Oil discovered December 1919 at Goldenwest and Clay; Huntington A-1 on 24 May 1920; 59 wells by October 1921; over a billion barrels by 2000 | Read only in Wikipedia, a library guide snippet and a news piece; the City's library PDF returned 404 |
| Huntington Beach population | Census QuickFacts 403; Census API redirected |
| National Academies 2026 orphan well plugging report (barrier verification plans, post-plugging reports) | Bot challenge; not read |
| City Specifications 422, 429, 431-92 detail | ecode360 and City 403 |
| CEQAnet "Oil Well Abandonment - HB Civic Center" (2024) | 403; also a City project (government work) |
| Offshore platforms, pipeline, 2021 spill | Out of scope; named companies; federal/state offshore regimes |
| SB 1137 (2022) health protection zones, AB 1057 and other oil statutes | Concern new wells and operator bonding, not this record; leginfo 403 |
| Directory-listed Huntington Beach software firms | Competitor names not needed; not verified |
