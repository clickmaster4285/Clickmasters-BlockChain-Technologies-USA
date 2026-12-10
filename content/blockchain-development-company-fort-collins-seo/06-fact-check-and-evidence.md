# 06 — Fact-Check and Evidence

All checks 10 December 2026. "Page read" = page fetched and read; "PDF read" = text extracted from the downloaded PDF (pypdf, `python -I`) and read; "Search" = confirmed from search result text and the named source only. Link status from `curl` the same day: leg.colorado.gov, fda.gov and ir.colostate.edu return 200; bls.gov, fortcollins.gov and sec.gov return 403 to `curl` (bot blocking) and were read through the web fetcher. `fcgov.com` (the City's older domain) refused connections and was not used.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| Fort Collins-Loveland, CO metro: total nonfarm 187.7 thousand; government 46.6; education and health services 23.5; professional and business services 23.5; manufacturing 14.5 (October 2026, preliminary, not seasonally adjusted, thousands of jobs) | https://www.bls.gov/eag/eag.co_fortcollins_msa.htm | Page read. "Government includes public universities and schools" is the standard BLS supersector definition, not a statement on this page |
| City of Fort Collins: "thriving industry clusters in technology, advanced manufacturing and biosciences"; "Colorado State University anchors the region…"; "manufacturing, IT and life sciences have seen 30% job growth since 2018"; "We provide reliable and sustainable electric and water utilities" | https://www.fortcollins.gov/Business/Business-Resources-and-Support/Growing-Your-Business/Site-Selection (© 2026) | Page read. The 30% figure has no source or date on the City page; the page attributes it to the City |
| CSU: land-grant; $622M total research expenditures FY2025, $439.0M federal; 34,412 total students fall 2025; 55 Extension offices serving every Colorado county | CSU Institutional Profile 2024–2025, https://www.ir.colostate.edu/wp-content/uploads/sites/21/2025/12/Institutional-Profile-2024-2025.pdf (created 3 Dec 2025) | PDF read |
| Woodward, Inc. business address 1081 Woodward Way, Fort Collins, CO 80524; most recent 10-K 19 Nov 2026 | SEC EDGAR company page, CIK 0000108312 | Page read. Named as a public example only, "no relationship" stated |
| HB22-1053 "Blockchain Agriculture And Uniform Commercial Code": signed 7 June 2022, effective 10 August 2022; commissioner of agriculture to create "an online program that educates agricultural producers about blockchain technology" | https://leg.colorado.gov/bills/hb22-1053 | Page read |
| FDA Food Traceability Rule: compliance date 20 July 2028; Congress directed FDA not to enforce before that date; electronic sortable spreadsheet within 24 hours on request | https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods ("Content current as of 11/04/2026") | Page read (the page also still contains an older "January 20, 2026" sentence; the extension language is newer) |
| SB24-180 "Repeal Colorado Digital Token Act": signed 17 May 2024, effective 7 August 2024; "The act repeals the 'Colorado Digital Token Act'" | https://leg.colorado.gov/bills/sb24-180 | Page read |
| HB25-1201 Model Money Transmission Modernization Act: repeals the Money Transmitters Act; signed 18 April 2025; effective 6 August 2025 | https://leg.colorado.gov/bills/hb25-1201 | Page read. The bill page does not mention virtual currency |
| Colorado Division of Banking interim guidance on virtual currency and the MTMA, December 2025 | banking.colorado.gov document "Interim_Guidance_Cryptocurrency_and_the_MTMA_Final_12.18.25.pdf" | **Search** (title and date from the Division's own URL and search snippet; PDF blocked to the fetcher). Page states only that it exists and its month, no content |
| Colorado Privacy Act (SB21-190): effective 1 July 2023; applies to businesses targeting Colorado residents that process data of ≥100,000 consumers a year, or ≥25,000 and earn revenue from selling data; access, correct, delete, portability, opt-out; enforced by attorney general and district attorneys | https://leg.colorado.gov/bills/sb21-190 | Page read |
| Token offers analysed under the Colorado Securities Act, administered by the Colorado Division of Securities | General statement; securities.colorado.gov not reachable by the fetcher | Hedged (no quote, no Division position claimed); "your counsel" decides |
| Cost: use case assessment $15,000–$30,000 (2–4 weeks); focused pilot $100,000–$200,000 total incl. audit; supply chain traceability pilot $120,000–$200,000; integrations separate | `data/costs.ts` `enterprise-blockchain-cost`, rendered at `/cost/enterprise-blockchain-cost` | Copied from our own cost guide |

## Hedged statements (kept general)

- "Integration … is usually the larger part of the work" — consistent with the cost guide's integration section; no figure.
- "A research consortium, a supplier network or a food chain usually spans several states" — general.
- Export controls and CUI kept off-chain — design rule, no regulation quoted.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "manufacturers such as Woodward and a mix of clean-energy, water and geospatial firms" | Unsourced list; replaced by BLS/City/CSU data and one EDGAR-verified example |
| "during Mountain Time business hours", "we can arrange on-site visits" | Not an approved claim |
| FSMA 204 without a date | Replaced with FDA's current date (20 July 2028) |
| Soil carbon / REC / water section | Owned by other pages; linked instead |
| "LocalBusiness" schema | Wrong for a remote firm with no local address |

## Researched but not used

- City of Fort Collins target-industry pages on fcgov.com (unreachable) and the 2017 cluster data (too old).
- Platte River Power Authority noncarbon goal (policy text changed; date of change not confirmed).
- Larimer County 2025 labor market profile (blocked by a bot challenge).
- Census QuickFacts (403; API needs a key).
