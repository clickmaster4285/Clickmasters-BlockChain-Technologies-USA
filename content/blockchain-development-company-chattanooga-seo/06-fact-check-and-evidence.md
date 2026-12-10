# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Primary sources preferred. Where a primary site refused or did not answer the fetcher, that is stated and the claim is either phrased generally, attributed, or left off the page. Browser-impersonating fetches were not used.

**Unreachable that day:** `wapp.capitol.tn.gov` (Tennessee General Assembly; curl status 000, as for Knoxville), `tn.gov` (TDFI, Attorney General, TDOT news and freight PDFs: HTTP 403), `epb.com` (connection refused), `uscode.house.gov` (404 on the section URLs tried; govinfo used instead). `chattanooga.gov` and `utc.edu` answered (200).

## Claims on the page

| # | Claim on page | Source | Status |
|---|---|---|---|
| 1 | Chattanooga MSA = Hamilton, Marion, Sequatchie (TN) and Catoosa, Dade, Walker (GA) counties | [BLS OEWS release, Chattanooga, 10 July 2026](https://www.bls.gov/regions/southeast/news-release/2026/occupationalemploymentandwages_chattanooga_20260710.htm) | Verified |
| 2 | Chattanooga TN-GA metro Oct 2026 (p, NSA): 295.3k nonfarm; TTU 54.3k (largest supersector); education and health 47.2k; manufacturing 38.7k; government 34.0k; unemployment 3.4% | [BLS Economy at a Glance, Chattanooga](https://www.bls.gov/eag/eag.tn_chattanooga_msa.htm) | Verified. Other supersectors: leisure 31.1k, PBS 30.9k, financial 28.3k, construction 14.7k, other 13.0k, information 3.1k, so TTU is the largest. "About 18 percent" = 54.3 / 295.3 = 18.4%, our arithmetic |
| 3 | May 2025: transportation and material moving occupations 10.4% of local employment vs 8.8% nationally | BLS OEWS release, 10 July 2026 (as row 1) | Verified |
| 4 | Interstates 75 and 24 meet in Chattanooga | General geography; TDOT pages on the I-75/I-24 interchange (completion celebrated 24 April 2026) seen only in the search index (tn.gov 403) | Stated without figures, date or link (rule 14). The TDOT completion date and ATRI bottleneck ranks are **not** used |
| 5 | Chamber 2026 Major Employers List (employment as of 31 Dec 2025, self-reported) includes Volkswagen Group of America Chattanooga Plant (Mfr. Automobiles), Amazon.com Services LLC (Distribution Center), Kenco Group (3PL), U.S. Xpress Enterprises (Transportation Services), Schnellecke Logistics USA, BlueCross BlueShield of Tennessee (Health Care Financing), Unum Group (Insurance), EPB (Electric Power & Fiber Optics) | [Chattanooga Chamber, Major-Employers.pdf (uploaded July 2026)](https://chattanoogachamber.com/wp-content/uploads/2026/07/Major-Employers.pdf), text extracted with pypdf (PDF created 15 July 2026) | Verified. The list says it is self-reported, incomplete and "should not be used for statistical purposes", so **no employee counts** are used and no ranking ("largest employer") is implied |
| 6 | The City of Chattanooga describes EPB as "Chattanooga's municipal utility" with "a 100% fiber optic network" | [City of Chattanooga news, 25 Aug 2022](https://register.chattanooga.gov/index%2Ephp/stay-informed/latest-news/epb-launches-americas-first-community-wide-25-gig-internet-service) | Verified (quoted). The release's "America's first" claims are **not** repeated (rule 18) |
| 7 | Since 2022 EPB has run a commercially available quantum network across downtown Chattanooga with Qubitekk equipment | [ORNL news, 11 Sept 2024](https://www.ornl.gov/news/epb-quantum-network-powered-qubitekk-hosts-ornls-first-run-commercial-quantum-network) ("EPB Quantum Network powered by Qubitekk"; established 2022; "across downtown Chattanooga") | Verified. ORNL's and EPB's "nation's first commercially available" wording is **not** repeated (rule 18); epb.com refused the fetcher |
| 8 | 49 CFR 370.3(b): written claim identifies the shipment, asserts liability, demands a specified or determinable amount; 370.3(c): bad order reports and damage notations on delivery receipts are not claims standing alone; 370.3(e): overlapping claims — investigating carrier communicates with other carriers and, before agreement, notifies all claimants and requires substantiation of title or right | eCFR versioner API, title 49 part 370, as of 8 Dec 2026 (latest issue 2 Dec 2026); [eCFR Part 370](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-370) | Verified (text read from XML) |
| 9 | 370.5: acknowledge in writing within 30 days of receipt unless paid or declined in writing within 30 days; separate file with successive claim file number; date of receipt recorded | As row 8 | Verified |
| 10 | 370.9(a): pay, decline or firm compromise offer in writing within 120 days; if not, written status at that time and at each succeeding 60-day period | As row 8 | Verified |
| 11 | 370.11: notice where practicable to owner and interested parties; sell or dispose directly or through a competent salvage agent; itemized record; successive lot number noted on shipment and claim records; money recovered recorded | As row 8 | Verified |
| 12 | Carmack Amendment, 49 U.S.C. 14706(a)(1) liability "for the actual loss or injury to the property"; 14706(e)(1): carrier may not provide less than 9 months for filing a claim or less than 2 years for a civil action, computed from written notice of disallowance | [govinfo, US Code 2023 edition, 49 U.S.C. 14706](https://www.govinfo.gov/content/pkg/USCODE-2023-title49/html/USCODE-2023-title49-subtitleIV-partB-chap147-sec14706.htm); Cornell LII copy agrees | Verified (2023 edition; no later amendment found) |
| 13 | 49 CFR 379.1 (motor carriers and brokers; HHG forwarders); 379.7(a) records "may be preserved by any technology that accurately reflects all of the information in the record"; Appendix A, F.2(a)/(b) claim registers and records 1 year after settlement; F.2(f) authorities for disposal of unclaimed, damaged and refused freight 3 years | eCFR versioner API, title 49 part 379, as of 8 Dec 2026; [eCFR Part 379](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-379) | Verified (quoted). F.2(e) OS&D reports (1 year) not stated on the page |
| 14 | Tenn. Code 47-10-201/202: DLT signature is an electronic signature; DLT-secured record is an electronic record; smart contracts may exist in commerce; a contract may not be denied legal effect solely because executed through a smart contract; enacted 2018 | [FindLaw copy of 47-10-202](https://codes.findlaw.com/tn/title-47-commercial-instruments-and-transactions/tn-code-sect-47-10-202/) re-read 10 Dec 2026 ("current as of 2 January 2024"); 2018 passage per Knoxville file 06 (LegiScan, search index) | **Partly verified** (rule 19 re-check: capitol.tn.gov still status 000). Year and effect stated; no chapter number or official link |
| 15 | Tennessee money transmission law (title 45 ch. 7) modernized 2023, most changes effective 1 Jan 2024; TDFI 2015 memo treats cryptocurrency as not money under the Act; 2026 law bans virtual currency kiosks from 1 July 2026; court challenge pending when last reported | Knoxville file 06 rows 16–17 (Orrick/Law360 PDF; TDFI pages via search index); re-check 10 Dec 2026: tn.gov still 403; search index shows the TDFI "Virtual Currency Kiosks" bulletin, Orrick InfoBytes (16 Apr 2026), ABA Banking Journal (May 2026) and coverage of the 7 July 2026 ruling denying a temporary block, with the broader suit still active | **Partly verified.** "Pending when last reported" is phrased that way because no later ruling was found |
| 16 | TIPA (Tenn. Code 47-18-3201 et seq.) effective 1 July 2025; revenue over $25M and personal information of at least 175,000 Tennessee consumers in a year; AG enforces | Knoxville file 06 row 18 (AG release via search index; Baker Donelson guide); tn.gov still 403 on 10 Dec 2026 | **Partly verified** (reused per rule 19) |
| 17 | Cost: assessment $15,000–$30,000 (2–4 weeks); focused pilot (1 process, limited participants) $100,000–$200,000 (12–18 weeks); consortium from $430,000; legacy system integration (custom API) $25,000–$80,000 | `data/costs.ts` (`enterprise-blockchain-cost`, "Enterprise Blockchain Development Cost by Scope" table and integration add-ons) | Copied; labelled starting points, linked |

## Tennessee rows reused from Knoxville (rule 19)

| Row | Re-check on 10 Dec 2026 | Position on this page |
|---|---|---|
| Tenn. Code 47-10-201/202 | capitol.tn.gov status 000 again; FindLaw copy re-read, unchanged | Fifth row (demoted below federal rows and money transmission) |
| Money transmission, TDFI 2015 memo, kiosk ban | tn.gov 403 again; kiosk litigation status re-searched (no ruling after July 2026 found) | **Fourth row, first Tennessee row**: the Knoxville note said to move it up if Chattanooga touched payments, and claim payments are in scope (we record references only) |
| TIPA | tn.gov 403 again; nothing new found | Sixth row |
| 10 CFR 50 App. B, Part 21, Part 810, NQA-1 | Not used | Knoxville-specific |

**Georgia:** the metro includes three Georgia counties (row 1). No Georgia rules table was added: the lead record is governed by federal law (Carmack, Parts 370 and 379), and the page tells Georgia-side companies to ask their own counsel. No Georgia statute is described.

## Considered and not used

| Item | Why not |
|---|---|
| Employee counts from the Chamber list (e.g. VW 3,937; BCBST 6,303) | The list says it should not be used for statistical purposes |
| "Volkswagen's only US assembly plant" (legacy) | Ranking claim; not needed |
| VW ID.4 production, EU Battery Regulation passport | Not verified for this package; no Chattanooga fact shows EU-bound batteries; would pull toward Huntsville/Knoxville-style part records |
| "Unum and BCBST are headquartered here" (legacy) | The Chamber PDF's "locally owned and/or headquartered" marker did not extract cleanly; not claimed |
| EPB ownership history (1935 independent board), customer counts, "25 Gig", "first" claims | epb.com refused; City quote used instead; superlatives dropped |
| EPB smart grid / peer-to-peer energy trading (legacy) | Unsourced superlative; energy page owns the topic |
| Blockchain in Transport Alliance (BiTA) lists its headquarters in Chattanooga, founded August 2017 (bita.studio) | Its site describes itself with a superlative ("largest") and we could not confirm current activity; mentioning it could imply a relationship or membership |
| ATRI 2026 truck bottleneck ranks for I-75/I-24; TDOT interchange completion (24 Apr 2026) | Search index only; tn.gov 403; ranks vary by year (rule 18) |
| FreightWaves "Freight Alley" claims (logistics share of economy, "No. 1 for freight movement") | Trade press, unsourced study figures, superlative |
| Chattanooga Climbs plan (through 2029) target industries | Current page names no sectors; 2022 PDF dated |
| 49 CFR 371.3 broker records; FMCSA broker transparency rulemaking | Owned by the logistics industry page; not needed for the claim record |
| Cargo insurance filing rules (49 CFR 387) | Not fetched; the page makes no statement about required cargo insurance |
| UTC figures | Not needed; UTC appears only on the Chamber list (not named on the page) |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| Title "— Smart Grid Pioneer"; "EPB ... one of the most advanced municipal electric grids in the US" (markdown) | Unsourced superlative (rule 18); topic owned by the energy page |
| "We work in Eastern Time", "Sprint demos in Eastern Time", "on-site visits to terminals, plants or offices ... Travel is agreed and scoped in advance" | Unapproved operational claims (rule 2) |
| "home to carriers such as Covenant Logistics, and to Volkswagen's only US assembly plant" | Unsourced; ranking |
| "Freight fraud ... costs shippers and brokers heavily"; "speeds up payment disputes"; "Faster detention and accessorial dispute resolution" | Unsourced cost and outcome claims; accessorials are Laredo's |
| Double-brokering FAQ and carrier identity section | Owned by the logistics page |
| Automotive part/lot traceability, EU battery passport FAQ | Overlaps Huntsville/Knoxville; unverified |
| "$120,000 and $200,000, including a security audit ... indicative" (unlinked) | Replaced with labelled, linked starting points |
| `LocalBusiness` schema | No local business; not emitted by the content page |
| `/blockchain-development-utilities/` (dead), `/enterprise-blockchain-solutions/` (non-canonical) | Replaced with canonical live links |
