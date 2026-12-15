# Location pages fact-check, batch 2 (data/locations.js)

Cities: dallas, atlanta, houston, las-vegas, charlotte, nashville, portland, detroit, indianapolis, san-diego
Checked: 15 Dec 2026, using WebSearch in standard mode plus a few fetches. Several official pages (tn.gov, dfpi.ca.gov) refused or timed out on direct fetch. Where that happened, the official URL is cited from search-result content. Re-open those pages before publishing.

Status keys: VERIFIED / OUTDATED / UNSUPPORTED / FALSE / UNSUBSTANTIATED-PRESENCE (an implied local client, experience or expertise that ClickMasters cannot document).

## Issues that apply to every city in this batch

| Claim | Status | Correction | Source |
|---|---|---|---|
| "Founded in 2022", "1,000+ projects" | VERIFIED (owner-confirmed) | none | owner |
| Excerpt/hero lines starting "Building for <city>'s ... companies" | UNSUBSTANTIATED-PRESENCE | Change to "For <city> businesses planning ..." | n/a |
| Credibility chips naming sector expertise ("Insurance cluster", "Energy expertise", "Gaming expertise", "Banking expertise", "Healthcare expertise", "Music royalty automation", "Automotive expertise", "Pharmaceutical expertise", "Biotech expertise", "Defense supply chain", "Payments expertise", "Carbon credit tokenization", "Hospitality loyalty", "Semiconductor supply chain", "Sustainability focus", "Regulatory compliance", "Parts traceability", "Logistics hub") | UNSUBSTANTIATED-PRESENCE | Present these as topics the page covers, not as credentials, or remove them | n/a |
| `readTime`/`date: "2025-06-23"` | n/a | The pages contain 2025-dated claims ("in 2025") that are now stale | n/a |

---

## Dallas (`blockchain-development-dallas`)

Data defects: content[0] has `type: "er"` and its text contains the corrupted string "insufeaturedAnswrance" (a find-and-replace accident for "insurance").

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| The DFW "financial services ecosystem" includes American Airlines, AT&T and ExxonMobil | FALSE / OUTDATED | These three are not financial-services firms. ExxonMobil moved its HQ from Irving to its Spring (Houston-area) campus. The move was announced Jan 2022 and planned for completion by mid-2023. AT&T is still HQ'd in downtown Dallas (Whitacre Tower) but announced in Jan 2026 a move to a new Plano HQ, with partial occupancy targeted for 2H 2028. That AA's HQ is in Fort Worth is widely reported, but no source was retrieved in this pass. | https://dallasnews.com/business/energy/2022/01/31/exxon-mobil-to-exit-irving-headquarters-for-houston-area-megacampus ; https://www.axios.com/local/dallas/2026/01/05/att-moving-headquarters-to-plano |
| DFW has "the largest insurance concentration in the US" | UNSUPPORTED | Safe version: DFW hosts national or regional HQs for major insurers, including State Farm and Liberty Mutual (Dallas Regional Chamber) | https://www.dallaschamber.org/wp-content/uploads/2026/03/EDG2026_Industry-Financial.pdf |
| "Dallas-based energy companies (ExxonMobil, Kinder Morgan)" | FALSE | ExxonMobil is HQ'd in Spring, TX (Houston area). Kinder Morgan is HQ'd at 1001 Louisiana St, Houston. | https://kmbuilding.kindermorgan.com/pages/building/default.aspx ; dallasnews link above |
| "Carbon credit tokenization for Texas energy producers" | UNSUPPORTED (use-case opinion) | Keep only as a hypothetical use case | n/a |
| DFW CRE is "one of the fastest-growing CRE markets in the US" | UNSUPPORTED | Remove, or cite a named CRE report | n/a |
| A Texas money transmitter license is required for exchange businesses handling fiat | OUTDATED / IMPRECISE | Texas money services law is now Finance Code ch. 152, the Money Services Modernization Act (SB 895, effective 1 Sep 2023). Under Texas DOB Supervisory Memorandum 1037 (latest revision 28 Jan 2025), certain stablecoins are treated as money, so transmitting them can trigger licensing. Other ("non-stablecoin") virtual currency is not "money" under the Act. Whether a license is needed depends on how fiat or stablecoins flow. | https://statutes.capitol.texas.gov/Docs/FI/htm/FI.152.htm ; https://www.dob.texas.gov/laws-regulations/recent-policy-and-guidance-actions ; https://www.dob.texas.gov/public/uploads/files/consumer-information/sm1037.pdf |
| "Texas has been proactive in providing banking guidance for crypto businesses" | VERIFIED (general) | DOB has published virtual-currency guidance since 3 Apr 2014 (SM 1037, revised several times) | https://www.dob.texas.gov/public/uploads/files/news/press-releases/2014/04-03-14pr.pdf |
| "The Texas Blockchain Council is headquartered in Austin" | UNSUPPORTED (likely FALSE) | The council's 2020 launch was datelined Austin and it holds a summit there. Its reported office (2021) is at 1900 Jay Ell Dr, Richardson (DFW). Remove the HQ claim. | https://communityimpact.com/richardson/impacts/texas-blockchain-council-works-to-influence-cryptocurrency-regulations-from-new-office-in-richardson/ |

### Verified additions
- Texas Finance Code ch. 152, the Money Services Modernization Act, was added by SB 895 (2023) and took effect 1 Sep 2023. The Texas Department of Banking administers it. Source: https://statutes.capitol.texas.gov/Docs/FI/htm/FI.152.htm. As of Dec 2026.
- Texas DOB Supervisory Memorandum 1037, "Regulatory Treatment of Virtual Currencies Under the Money Services Modernization Act", was last revised 28 Jan 2025. Certain stablecoins are treated as money, so transmitting them requires a license. Other virtual currency is not "money" under the Act. Sources: https://www.dob.texas.gov/laws-regulations/recent-policy-and-guidance-actions ; https://www.dob.texas.gov/public/uploads/files/consumer-information/sm1037.pdf. As of Dec 2026.
- HB 1666 (2023) added Finance Code ch. 160 (effective 1 Sep 2023). It applies to digital asset service providers that are not required to hold a money transmission license. They may not commingle customer funds with their own and must keep reserves sufficient to meet customer obligations. The Department of Banking administers it. Source: https://statutes.capitol.texas.gov/Docs/FI/htm/FI.160.htm. As of Dec 2026.
- HB 4474 (2021, effective 1 Sep 2021) added virtual currency to the Texas UCC as Business and Commerce Code ch. 12. It covers purchaser rights, control, and perfection of security interests. Sources: https://capitol.texas.gov/tlodocs/87R/analysis/html/HB04474E.htm ; https://omm.com/insights/alerts-publications/texas-uniform-commercial-code-updated-to-recognize-cryptocurrency. As of Dec 2026.
- The Dallas Regional Chamber's 2026 financial-services brief says the Federal Reserve Bank of Dallas (11th District) is located there, the FDIC has a regional office, and most major insurers have national or regional HQs in the area. Per the Dallas Fed, the DFW financial-services cluster grew 22% from 2016 to 2023. Sources: https://www.dallaschamber.org/wp-content/uploads/2026/03/EDG2026_Industry-Financial.pdf ; https://www.dallasfed.org/research/heart/dallas. As of 2026.

---

## Atlanta (`blockchain-development-atlanta`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Atlanta processes more US payment transactions than any other city" | UNSUPPORTED | No ranking source exists. The real, citable claim is an industry estimate: Georgia-based companies process or "touch" about 70% of US payment card transactions (TAG, 2016). The Metro Atlanta Chamber says "more than 2/3 of U.S. card transactions are processed here." Attribute it as a claim and keep it to card transactions. | https://www.tagonline.org/wp-content/uploads/2020/04/2016-TAG-FinTech-Ecosystem-Report.pdf ; https://www.metroatlantachamber.com/industries/fintech |
| FAQ: "Atlanta processes approximately 70% of US payment transactions" | UNSUPPORTED / overstated | The figure covers card transactions (debit, credit, gift), is about Georgia companies rather than "Atlanta", and has no published methodology. Attribute it to TAG or the Chamber. | as above |
| "Global Payments, NCR ... are evaluating blockchain integration for settlement" | UNSUPPORTED | Remove. Global Payments is HQ'd in Atlanta (3550 Lenox Rd). It completed its Worldpay acquisition on 12 Jan 2026 and sold its Issuer Solutions business (formerly TSYS) to FIS. | https://www.businesswire.com/news/home/20260112224066/en |
| NCR headquartered in Atlanta | OUTDATED | In Oct 2023 NCR split into NCR Voyix (legal successor, HQ 864 Spring St NW, Atlanta) and NCR Atleos (ATM business). Atleos's HQ was not verified in this pass. | https://www.ncrvoyix.com/company/about-us |
| "First Data (Fiserv) ... headquartered in the Atlanta metro area" | FALSE | Fiserv bought First Data in July 2019. Fiserv is HQ'd in Milwaukee, WI, and has large operations in Alpharetta, GA. | https://biztimes.com/fiserv-to-acquire-first-data-in-22-billion-stock-deal ; https://urbanmilwaukee.com/2024/03/04/see-inside-fiservs-new-headquarters/ |
| "hundreds of smaller fintech companies" | UNSUPPORTED | Remove, or cite TAG's current count | n/a |
| Home Depot, Coca-Cola, UPS are "Atlanta-based" | VERIFIED (metro Atlanta; UPS is in Sandy Springs) | The "significant supply chain blockchain potential" part is opinion | https://www.selectgeorgia.com/discover-georgia/industries/why-atlanta/top-companies |
| H1 "Fintech, Supply Chain, and Payments"; "Payments expertise" chip | UNSUBSTANTIATED-PRESENCE (chip) | see global | n/a |

### Verified additions
- The Georgia Department of Banking and Finance licenses money transmitters under O.C.G.A. § 7-1-680 et seq. DBF states that transmitting Bitcoin and other virtual currencies is money transmission under § 7-1-680(30). Under § 7-1-681(b), anyone transmitting money or monetary value, including virtual currency, needs a license unless exempt under § 7-1-682. Sources: https://dbf.georgia.gov/node/106 (Money Transmission) ; https://dbf.georgia.gov/node/1326 (MSB Laws and Rules). As of Dec 2026.
- DBF kiosk guidance says an operator whose kiosks let users deposit virtual currency into a wallet the operator does not control is engaged in money transmission and must be licensed unless exempt. DBF has issued cease-and-desist orders, for example against Virtual Assets LLC dba Crypto Dispensers, final 16 Jan 2026. Sources: https://dbf.georgia.gov/document/document/virtual-currency-kiosk-guidance/download ; https://dbf.georgia.gov/node/16476. As of Dec 2026.
- Georgia's Electronic Transactions Act (O.C.G.A. Title 10, ch. 12) covers electronic records and signatures generally. It has no blockchain-specific provision, unlike Tennessee and Nevada. Source: https://law.justia.com/codes/georgia/title-10/chapter-12/. As of Dec 2026.
- The Metro Atlanta Chamber lists its key industries as supply chain and advanced manufacturing, life sciences and healthcare, cleantech, fintech, and creative industries. Metro Atlanta has 17 Fortune 500 HQs per Georgia's 2026 state page; the City of Atlanta counts 13. Sources: https://www.metroatlantachamber.com/built-for-business ; https://georgia.org/why-georgia/regions-georgia/metro-atlanta. As of 2026.
- The Global Payments–Worldpay deal closed 12 Jan 2026. The combined company, HQ'd in Atlanta, reports more than 6M merchant locations and about 94 billion transactions a year. Source: https://www.businesswire.com/news/home/20260112224066/en. As of Jan 2026.

---

## Houston (`blockchain-development-houston`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Major Houston energy companies (ExxonMobil, Chevron, Shell Americas)" | VERIFIED (with updates) | ExxonMobil's HQ is in Spring, TX (Houston area), moved from Irving (2022–23). Chevron announced on 2 Aug 2024 that its HQ would move from San Ramon to Houston by end-2024, with corporate functions shifting over five years. Use "Shell USA" rather than "Shell Americas"; its Houston HQ was not verified in this pass. | https://www.houston.org/news/chevron-relocates-headquarters-houston ; dallasnews Exxon link |
| These companies "face increasing pressure to offset carbon" | UNSUPPORTED (opinion) | Remove or soften | n/a |
| Blockchain carbon platforms give "verifiable, non-double-counted" offsets | UNSUPPORTED / overreach | Blockchain does not by itself prevent double counting. That depends on registry rules. | n/a |
| Counterfeit offshore parts are a risk "comparable to aerospace" | UNSUPPORTED | Remove | n/a |
| FAQ: "highest-value blockchain applications for Houston energy companies in 2025" | UNSUPPORTED (opinion, stale year) | Remove the superlative and the year | n/a |
| Credibility chips "Energy expertise", "Carbon credit tokenization" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- Texas regulation, shared with Dallas: Money Services Modernization Act (Fin. Code ch. 152, effective 1 Sep 2023), DOB SM 1037 (rev. 28 Jan 2025) on stablecoins, Fin. Code ch. 160 for digital asset service providers (HB 1666), and Bus. & Com. Code ch. 12 on virtual currency in the UCC (HB 4474). Sources are as listed under Dallas. As of Dec 2026.
- Chevron announced on 2 Aug 2024 that its HQ would move to Houston, where about 7,000 of its employees already worked, versus about 2,000 in San Ramon. Sources: https://www.houston.org/news/chevron-relocates-headquarters-houston ; https://www.texastribune.org/2024/08/02/chevron-houston-texas-california. As of Aug 2024.
- The 2026 Fortune 500 includes 27 Houston-area companies, many of them in energy. Source: https://energycapitalhtx.com/fortune-500-2026-houston-hq (Greater Houston Partnership data: https://houston.org/why-houston/industries/energy). As of 2026.
- The Greater Houston Partnership runs an energy-transition initiative (HETI) and calls Houston the "Energy Capital of the World." Quote the label as the Partnership's own branding, not as a fact. Source: https://www.houston.org/energy-transition. As of 2026.

---

## Las Vegas (`blockchain-development-las-vegas`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| Nevada "was among the first states to legally recognize blockchain records (NRS 719) and smart contracts" | VERIFIED (with nuance) | SB 398 (signed and effective 5 Jun 2017) defined blockchain as an electronic record under Nevada's UETA (NRS 719). Arizona's HB 2417 (March 2017) came slightly earlier. SB 398 also bars counties and cities from taxing, licensing or otherwise restricting blockchain use (NRS 244.3535, 268.0979). In 2019, SB 162 clarified that "blockchain" includes public blockchains. | https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB398_EN.pdf ; https://archive.leg.state.nv.us/Session/79th2017/Reports/history@ID=870.html |
| "Nevada does not have a state income tax" | VERIFIED | Nevada levies no personal or corporate income tax. Note that it does levy a Commerce Tax on gross revenue (not checked here). | https://tax.nv.gov/FAQs/Information_About_Nevadas_Taxes_and_The_Department/ |
| MGM, Caesars and Wynn "operate loyalty programs with hundreds of millions of members" | FALSE / overstated | Caesars Rewards reports 65M+ members, the largest in the industry. No MGM figure was found. | https://www.casino.org/news/caesars-rewards-ranks-as-top-players-club-for-fifth-year-in-a-row/ |
| "(M life, Caesars Rewards)" | OUTDATED | M life became MGM Rewards in Feb 2022 (announced 6 Jan 2022) | https://cdcgaming.com/mgm-rebrands-m-life-to-mgm-rewards-to-include-non-gaming-guests/ |
| "Las Vegas hosts thousands of concerts, fights, conventions ... annually" | UNSUPPORTED (vague) | Use LVCVA data instead: 38.5M visitors in 2025 (down 7.5%), about 6.0M convention attendees | https://press.lvcva.com/news-releases/las-vegas-welcomes-38-5-million-visitors-in-a-complex-year-marked-by-shifting-travel-dynamics/s/eb1a5d19-71e6-4df5-b0da-c20fc38fa2ac |
| "Blockchain integration with licensed casino systems requires NGCB approval" | UNSUPPORTED as stated | Nevada gaming regulation is a two-tier system (Gaming Control Board and Nevada Gaming Commission). Approval needs depend on whether the system is gaming equipment or an associated system. Say "may require regulatory approval", or cite NGC regulations. | n/a |
| "Back-office blockchain faces fewer regulatory hurdles" | UNSUPPORTED (opinion) | Soften | n/a |
| Excerpt mentions "trust company options" | not checked | Nevada FID charters trust companies (NRS 669), but this was not verified in this pass | n/a |
| Credibility chips "Hospitality loyalty", "Gaming expertise" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- The Nevada Financial Institutions Division licenses money transmitters under NRS ch. 671. AB 21 (2023) adopted the Money Transmission Modernization Act, effective 1 Jul 2023. A 2019 FID statement says entities that transmit or hold fiat or digital currency by kiosk, online, mobile or brick-and-mortar need a license. Sources: https://archive.leg.state.nv.us/Session/82nd2023/Reports/history@ID=50.html ; https://www.business.nv.gov/news-media/press-releases/2019/financial-institutions/nevada-financial-institutions-division-statement-on-regulation-of-cryptocurrency-in-nevada. As of Dec 2026.
- SB 398 (2017) treats blockchain records as electronic records under NRS 719 and stops local governments taxing or licensing blockchain use (NRS 244.3535, 268.0979). Source: https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB398_EN.pdf. As of Dec 2026.
- SB 161 (2019) created the Nevada "Regulatory Experimentation Program for Product Innovation" (fintech sandbox), run by the Department of Business and Industry. The Director's power to approve new applications expired 31 Dec 2022. Sources: https://business.nv.gov/Programs/Nevada_Sandbox_Program ; https://archive.leg.state.nv.us/Session/80th2019/Bills/SB/SB161_R3.pdf. As of Dec 2026.
- Nevada levies no personal or corporate income tax (Nevada Department of Taxation). Source: https://tax.nv.gov/FAQs/Information_About_Nevadas_Taxes_and_The_Department/. As of Dec 2026.
- LVCVA reports 38,545,700 visitors in 2025 (down 7.5% from 41.7M in 2024), about 6.0M convention attendees, and 80.3% hotel occupancy. Source: LVCVA press release, link above. As of Jan 2026.

---

## Charlotte (`blockchain-development-charlotte`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| Title: "Banking Capital of the US" | FALSE / overreach | New York is the largest banking center. Charlotte is usually ranked #2 by assets of HQ'd banks, a ranking that has been contested and at times lost to San Francisco. Use "one of the largest US banking centers" or "home to Bank of America and Truist." | https://qz.com/1545417/charlotte-becomes-major-banking-hub-due-to-bbt-suntrust-merger ; https://www.bisnow.com/news/charlotte/retail/charlotte-shrinks-as-a-banking-hub-76902 |
| "Bank of America has filed over 80 blockchain patents — more than any other financial institution" | OUTDATED / UNSUPPORTED | The "most blockchain patents" claim comes from a 2018 EnvisionIP study (BofA led with 43 filings). BofA's own releases say blockchain made up 6% of its 644 patents granted in 2023 and 10% of first-half 2024 grants, with no current ranking. A safe version: BofA holds the most US patents of any financial-services company (about 7,000 granted and pending, Oct 2024), and blockchain is one of its patent areas. | https://newsroom.bankofamerica.com/content/newsroom/press-releases/2024/03/bofa-patents-increase-nearly-70--in-5-years.html ; https://newsroom.bankofamerica.com/content/newsroom/press-releases/2024/10/ai-patents-at-bofa-increase-94--since-2022.html ; https://www.americanbanker.com/payments/articles/bofa-tops-ibm-and-payments-firms-with-most-blockchain-patents |
| "Their internal blockchain research program is among the most active in banking" | UNSUPPORTED | Remove | n/a |
| "Truist (SunTrust + BB&T merger)" | VERIFIED | The merger closed 6 Dec 2019. Truist Bank is HQ'd in Charlotte (214 N. Tryon St). | https://www.fdic.gov/news/press-releases/2019/pr19111.html ; https://media.truist.com/bbt-and-suntrust-choose-building-in-charlotte-for-new-headquarters |
| "Truist ... has explored blockchain for commercial banking operations" | UNSUPPORTED | Remove unless a source is found | n/a |
| OCC FAQ: IL 1170 and 1174 allow custody, stablecoin payment activity and node participation | OUTDATED / incomplete | IL 1170 (July 2020) covers custody and IL 1174 (Jan 2021) covers INVN nodes and stablecoin payments. IL 1179 (Nov 2021) then required supervisory non-objection before banks could do these activities. IL 1183 (7 Mar 2025) rescinded IL 1179 and reaffirmed that the activities are permissible, but it is not a blanket authorization: risk-management expectations still apply. | https://occ.gov/news-issuances/bulletins/2025/bulletin-2025-2.html ; https://comptrollerofthecurrency.gov/topics/charters-and-licensing/interpretations-and-actions/2025/int1183.pdf |
| "Banks with OCC charters can engage ... without requiring additional licensing" | UNSUPPORTED / overreach | Remove "without requiring additional licensing" | as above |
| Credibility chips "Banking expertise", "Regulatory compliance" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- The North Carolina Money Transmitters Act (N.C.G.S. 53-208.41 et seq., rewritten by S.L. 2016-81) defines virtual currency and includes "maintaining control of virtual currency on behalf of others" in money transmission. The NC Commissioner of Banks licenses through NMLS. Sources: https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_53/GS_53-208.42.html ; https://www.ncleg.gov/EnactedLegislation/SessionLaws/HTML/2015-2016/SL2016-81.html. As of Dec 2026.
- The NCCOB FAQ lists "Virtual Currency exchange or holding" as a licensable activity and says NC money transmitter licenses are perpetual (no renewal). The Commissioner may require licensees to verify outstanding virtual-currency obligations and virtual currency held as permissible investments. Source: https://nccob.nc.gov/financial-institutions/money-transmitters/money-transmitter-frequently-asked-questions. As of Dec 2026.
- OCC IL 1183 (7 Mar 2025) rescinded IL 1179's prior non-objection requirement for national banks' crypto custody, stablecoin-reserve deposits and node activities. Source: https://occ.gov/news-issuances/bulletins/2025/bulletin-2025-2.html. As of Mar 2025.
- The Charlotte Regional Business Alliance lists financial services, advanced manufacturing, logistics, life sciences and health care, and technology as core sectors. In 2022 it reported more than 91,000 financial-services jobs, up 32% since 2016. Sources: https://charlotteregion.com/do-business-here/industries-and-major-employers/financial-services ; https://charlotteregion.com/blog/charlotte-is-a-hot-spot-in-the-financial-services-industry/. As of 2022 (job figure).

---

## Nashville (`blockchain-development-nashville`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Nashville hosts more healthcare companies per capita than any US city outside of Minneapolis" | UNSUPPORTED | No source. Use the Nashville Health Care Council's figures: about 900 healthcare companies and 17 publicly traded healthcare companies HQ'd in Nashville. | https://healthcarecouncil.com/health-care-industry/ |
| "HCA Healthcare alone operates 180+ hospitals" | VERIFIED (update the number) | 190 hospitals at 31 Dec 2025 (179 general acute, 7 behavioral, 4 rehab), 8 of them in England, plus 121 ambulatory surgery centers. HQ: One Park Plaza, Nashville. | https://www.sec.gov/Archives/edgar/data/860730/000119312526044769/hca-20251231.htm |
| Healthcare blockchain uses have "massive addressable markets" | UNSUPPORTED | Remove the superlative | n/a |
| "The music publishing industry is headquartered in Nashville" | FALSE / overstated | Nashville has a large music-industry cluster, and major publishers (for example Universal Music Publishing Nashville) have offices on Music Row. The industry as a whole is not HQ'd there. The Nashville Area Chamber's 2020 report put the music industry's total impact at $15.6B and 80,757 jobs in the Nashville area. | https://nashvillechamber.com/blog/nashville-area-chamber-of-commerce-and-exploration-partner-release-the-music-industry-report-2020/ |
| Nashville CRE/residential "among the fastest-growing in the US" | UNSUPPORTED | Remove, or cite a named report | n/a |
| FAQ: "Tennessee has enacted a blockchain definition and recognition statute" | VERIFIED | Public Chapter 591 (2018, SB 1662/HB 1507) is codified at Tenn. Code Ann. § 47-10-201 and 47-10-202. It uses the term "distributed ledger technology". DLT signatures and records count as electronic signatures and records, and a contract cannot be denied legal effect solely because it contains a smart-contract term. | https://legiscan.com/TN/bill/SB1662/2017 ; https://codes.findlaw.com/tn/title-47-commercial-instruments-and-transactions/tn-code-sect-47-10-202/ |
| FAQ: no crypto licensing "beyond standard money transmitter requirements for exchange operations" | OUTDATED / misleading | Tennessee's Money Transmission Modernization Act (Pub. Ch. 115 of 2023) took effect 1 Jan 2024. TDFI states that it does not regulate virtual currency and that the TN money transmitter license does not cover virtual-currency transmission. Transactions that involve sovereign currency may still be money transmission. In 2026, Pub. Ch. 766 regulates virtual-currency kiosks; per the TDFI bulletin (4 Jun 2026), some kiosk operations become impermissible from 1 Jul 2026. Re-check the bulletin before quoting. | https://www.tn.gov/tdfi/mortgage-consumer-lending/money-transmitter/virtual-currency-guidance-.html ; https://www.tn.gov/tdfi/mortgage-consumer-lending/mort-lending-bulletins/virtual-currency-kiosks.html ; https://infobytes.orrick.com/2023-04-14/tennessee-enacts-money-transmission-modernization-act/ |
| Credibility chips "Healthcare expertise", "Music royalty automation" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- Tenn. Code Ann. § 47-10-201 and 47-10-202 (Pub. Ch. 591, 26 Mar 2018) recognize signatures and records secured by distributed ledger technology and protect contracts that contain smart-contract terms. Sources: https://legiscan.com/TN/bill/SB1662/2017 ; https://statescoop.com/blockchain-smart-contracts-now-legally-binding-in-tennessee/. As of Dec 2026.
- The Tennessee Department of Financial Institutions administers the MTMA (Tenn. Code Ann. § 45-7-101 et seq., effective 1 Jan 2024). TDFI's published position is that it does not regulate virtual currency and that its license and bond do not cover virtual-currency transmission. Sources: https://www.tn.gov/tdfi/mortgage-consumer-lending/money-transmitter.html ; https://tn.gov/content/dam/tn/financialinstitutions/new-docs/TDFI%20Memo%20on%20Virtual%20Currency.pdf. As of Dec 2026.
- 2026 Pub. Ch. 766 regulates virtual-currency kiosks. The TDFI bulletin dated 4 Jun 2026 asked licensees running kiosks that would be impermissible on 1 Jul 2026 to notify TDFI by 18 Jun 2026. The text was seen only in a search snippet. Source: https://www.tn.gov/tdfi/mortgage-consumer-lending/mort-lending-bulletins/virtual-currency-kiosks.html. As of Jun 2026.
- HCA Healthcare (HQ Nashville) operated 190 hospitals at 31 Dec 2025 (FY2025 10-K). Source: SEC link above. As of Dec 2025.
- The Nashville Health Care Council counts about 900 healthcare companies and 17 publicly traded healthcare HQs in Nashville. Source: https://healthcarecouncil.com/health-care-industry/. As of 2025–26.

---

## Portland (`blockchain-development-portland`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Intel's Hillsboro campus employs 20,000+ semiconductor engineers" | FALSE / OUTDATED | Intel's total Oregon workforce, across all roles and not only engineers, peaked around 23,000. After more than 3,100 layoffs in 2025 it is about 18,000. Hillsboro is Intel's main R&D hub. | https://www.opb.org/article/2025/11/13/intel-will-cut-more-workforce-oregon-2025/ |
| Intel "has invested in blockchain research for supply chain provenance of semiconductor components" | UNSUPPORTED | What is documented: Intel developed Sawtooth (Hyperledger) and in April 2017 demoed seafood supply-chain tracking on it. There is no evidence of semiconductor-component provenance work. | https://www.coindesk.com/intel-demos-seafood-tracking-sawtooth-lake-blockchain |
| "Nike (headquartered in nearby Beaverton) has explored blockchain for product authenticity" | VERIFIED (dated) | Nike patented "CryptoKicks" (blockchain-linked sneakers) in 2019 and acquired RTFKT. It announced RTFKT's wind-down in Dec 2024, closed it in Jan 2025, and later sold it. Write in the past tense. | https://www.theblock.co/post/329097/nike-owned-nft-wearables-startup-rtfkt-is-winding-down ; https://news.bloomberglaw.com/mergers-and-acquisitions/nike-sells-nft-subsidiary-rtfkt-one-year-after-shuttering-unit |
| "Portland's strong consumer preference for sustainability creates demand ..." | UNSUPPORTED | Remove | n/a |
| "Patagonia, REI (Seattle-based ...)" | FALSE / irrelevant | Patagonia is HQ'd in Ventura, CA, not the Pacific Northwest. REI is HQ'd in Kent, WA. Neither was re-verified in this pass. Remove both. | n/a |
| "The Willamette Valley's significant organic agriculture creates demand ..." | UNSUPPORTED | Remove, or cite USDA or Oregon data | n/a |
| FAQ: Oregon UETA recognizes electronic contracts | VERIFIED | ORS 84.001–84.061 | https://www.oregonlegislature.gov/bills_laws/ors/ors084.html |
| FAQ: "Oregon has not enacted blockchain-specific legislation" | OUTDATED | Oregon has adopted UCC Article 12 on controllable electronic records (ORS ch. 80, 2025 c.33), which governs transferable digital assets such as many crypto tokens | https://www.oregonlegislature.gov/bills_laws/ors/ors080.html |
| FAQ: "regulatory environment is technology-neutral and not hostile" | UNSUPPORTED (opinion) | Replace with the DFR licensing fact below | n/a |
| Credibility chips "Sustainability focus", "Semiconductor supply chain" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- Oregon's Division of Financial Regulation (part of DCBS) requires a money transmitter license (ORS ch. 717) for anyone selling or issuing virtual currency or operating a virtual-currency exchange. The statutory definition of "money" is drafted to reach virtual currency. DFR has fined unlicensed virtual-currency transmitters, for example in consent order MT-21-0023. Sources: https://dfr.oregon.gov/help/Documents/5342-virtual-currencies.pdf ; https://www.oregonlegislature.gov/bills_laws/ors/ors717.html. As of Dec 2026.
- Since 1 Mar 2025 the Oregon money-transmitter license fee is $1,000 and the annual renewal fee is $1,000. Source: https://dfr.oregon.gov/laws-rules/Documents/fsr02-2025_rule-order.pdf. As of 2025.
- ORS ch. 80, "Uniform Commercial Code – Controllable Electronic Records" (2025 c.33), is Oregon's UCC Article 12. It sets rules for control and transfer of controllable electronic records. Source: https://www.oregonlegislature.gov/bills_laws/ors/ors080.html. As of Dec 2026.
- Greater Portland Inc names computers and electronics (including semiconductors), apparel and outdoor (about 23,000 jobs), and metals and machinery (about 22,700 jobs) among the region's key clusters. Sources: https://www.greaterportlandinc.com/industries ; https://www.greaterportlandinc.com/media/userfiles/subsite_214/files/resources/Regional-Overview-5-5-2025-WEB.pdf. As of May 2025.
- Intel employs about 18,000 people in Oregon after 2025 layoffs of more than 3,100. Source: OPB link above. As of Nov 2025.

---

## Detroit (`blockchain-development-detroit`)

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "A modern automobile contains 600,000+ components" | FALSE | The commonly cited figure is about 30,000 parts counting every screw and seal, and engineering sources give 20,000–35,000 | https://www.edmunds.com/car-technology/parts-of-a-car.html |
| "... from 1,000+ tier-1, tier-2 and tier-3 suppliers" | UNSUPPORTED | Remove | n/a |
| "Recall traceability ... currently takes 3–5 business days using manual paper-based records" | UNSUPPORTED | Remove | n/a |
| "We delivered an automotive supply chain blockchain for a US Tier 1 supplier that reduced traceability query time from 3–5 days to 5 seconds" | UNSUBSTANTIATED-PRESENCE | Remove unless the owner can document the case study | n/a |
| IATF 16949 requires documented traceability | VERIFIED in substance (not re-checked in this pass) | Keep it short | n/a |
| Blockchain gives "zero document manipulation risk" | FALSE / overreach | Write "makes changes to shared records detectable" | n/a |
| "EU battery passport regulations (effective 2027) require cradle-to-grave traceability ... including carbon footprint" | VERIFIED (be precise) | Regulation (EU) 2023/1542, Art. 77: the battery passport is mandatory from 18 Feb 2027 for EV, LMT and industrial batteries above 2 kWh. Due-diligence obligations were moved to 18 Aug 2027. | https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en |
| "Blockchain is the only practical architecture" for EV traceability | FALSE / overreach | The regulation is technology-neutral. Drop the claim. | n/a |
| FAQ: Ford, BMW, VW, Renault and GM have run blockchain pilots or production systems | PARTLY VERIFIED | BMW, Ford, GM and Renault were founding members of MOBI (May 2018). VW was not verified in this pass. | https://techcrunch.com/2018/05/02/the-mobility-open-blockchain-initiative-bmw-gm-ford-renault/ |
| Most active consortia include "CarIQ, and AutoXchange" | UNSUPPORTED (likely FALSE) | No evidence that these are automotive blockchain consortia. Keep MOBI only. | n/a |
| Credibility chips "Automotive expertise", "Parts traceability" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- Michigan's Department of Insurance and Financial Services licenses money transmitters under the Money Transmission Services Act (2006 PA 250), through NMLS. Net worth runs from $100,000 to $1.5M. DIFS says holding funds for others, for example in an e-wallet, needs a license, but pure currency exchange is outside the MTSA. Sources: https://www.michigan.gov/difs/industry/licensing-cf/money-transmit ; https://www.michigan.gov/difs/news-and-outreach/faq/consumer-finance/money-transmission. As of Dec 2026.
- Michigan HB 5544 (introduced 19 Feb 2026) would replace the MTSA with a Money Transmission Modernization Act. As of the CSBS August 2026 update it was listed as introduced, not enacted. Check legislature.mi.gov before citing. Sources: https://www.michiganvotes.org/legislation/2026/house/bill-5544 ; https://www.csbs.org/mtma-legislative-update-august-2026. As of Aug 2026.
- MOBI (Mobility Open Blockchain Initiative) launched in May 2018 with BMW, Ford, GM and Renault among more than 30 founding members. Its first project was a vehicle-identity standard. Source: https://techcrunch.com/2018/05/02/the-mobility-open-blockchain-initiative-bmw-gm-ford-renault/. As of 2018.
- The EU battery passport is mandatory from 18 Feb 2027 (Reg. 2023/1542). This matters to Michigan suppliers that sell EV batteries into the EU. Source: EC link above. As of Dec 2026.
- The Detroit Regional Partnership's 2024 snapshot counts 26 OEM vehicle manufacturers in Michigan and 96 of the top 100 suppliers. The regional advanced-manufacturing cluster has about 290,000 jobs (2023 data, Lightcast). Source: https://detroitregionalpartnership.com/wp-content/uploads/2024/10/Adv-Mnfg-Cluster-2024.pdf. As of 2024.

---

## Indianapolis (`blockchain-development-indianapolis`)

Data defect: the featuredAnswer repeats the Eli Lilly and logistics paragraphs word for word.

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Eli Lilly's global headquarters is in Indianapolis" | VERIFIED | none | https://en.wikipedia.com/wiki/Economy_of_Indianapolis (company HQ; Lilly's own site is the better cite) |
| DSCSA traceability is "a natural blockchain application for Lilly's supply chain operations" | UNSUPPORTED (implies Lilly interest) | Write it as a generic DSCSA use case without naming Lilly | n/a |
| "Drug authentication for the billion+ prescription fills annually" | OUTDATED / understated | The US filled about 7 billion prescriptions in 2024 (IQVIA) | https://www.iqvia.com/locations/united-states/blogs/2025/10/us-life-sciences-industry-thrives-with-robust-growth-and-innovation |
| "... is the largest healthcare blockchain use case in the US" | UNSUPPORTED | Remove | n/a |
| "Indianapolis International Airport is one of the largest air cargo hubs in the world" | PARTLY VERIFIED | IND hosts FedEx's second-largest hub (the National Hub, after Memphis) and consistently ranks among the top-10 US cargo airports. "Largest in the world" is not supported. | https://indyencyclopedia.org/fedex-express-national-hub/ ; https://en.wikipedia.org/wiki/Indianapolis_International_Airport |
| "(FedEx second hub, UPS major hub)" | FedEx VERIFIED; UPS FALSE | UPS's Indiana "super hub" is a ground facility in Plainfield, not at IND | https://www.parcelandpostaltechnologyinternational.com/news/construction-development/ups-opens-indianapolis-super-hub.html |
| Credibility chips "Pharmaceutical expertise", "Logistics hub" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- The Indiana Department of Financial Institutions administers Indiana's Money Transmission Modernization Act (SEA 458, 2023). Indiana did not adopt the MTMA's virtual-currency article, and DFI states that a money transmitter license does not cover virtual-currency transactions. Businesses that move fiat may still need a license. Sources: https://www.in.gov/dfi/files/MTMA-Licensing-Guidance.pdf ; https://secure.in.gov/dfi/files/SEA-458-Guidance.pdf. As of Dec 2026.
- HEA 1116 (2026), signed 9 Mar 2026 and effective on passage as an emergency, bans virtual-currency kiosks in Indiana. The Attorney General enforces it as a deceptive act. Sources: https://infobytes.orrick.com/2026-03-20/indiana-governor-signs-law-prohibiting-operation-of-virtual-currency-kiosks/ ; https://secure.in.gov/dfi/DFI%20Legislation of Interest 2026.docx. As of Mar 2026.
- The Indy Partnership (Indy Chamber) target sectors are advanced manufacturing, agribusiness, IT, life sciences, logistics and sports. Logistics employs about 110,000 people in the region, life sciences more than 20,000, and IT more than 23,000. Source: https://indychamber.com/partnership-talent/. As of 2025–26.
- FedEx's Indianapolis National Hub, opened 1988, is FedEx's second-largest hub. FedEx committed $1.5B (Jan 2018) to expand it. Source: https://indyencyclopedia.org/fedex-express-national-hub/. As of 2018.

---

## San Diego (`blockchain-development-san-diego`)

Data defect: the featuredAnswer and the "Biotech" paragraph are identical.

### Existing claims
| Claim | Status | Correction | Source |
|---|---|---|---|
| "Pfizer (La Jolla campus)" | VERIFIED (update) | Pfizer's La Jolla campus houses its Centers for Therapeutic Innovation. Since late 2024 its oncology R&D has been moving to a leased site at Torrey Heights (Del Mar Heights/Carmel Valley). | https://www.pfizer.com/la-jolla-california ; https://www.costar.com/article/2141268254/pfizer-sells-san-diego-biotech-office-campus-in-top-dollar-deal |
| "Johnson & Johnson (Janssen)" | OUTDATED | Janssen was renamed Johnson & Johnson Innovative Medicine in Sept 2023. It has a La Jolla R&D site. | https://innovativemedicine.jnj.com/about-us/our-heritage |
| "Illumina" | VERIFIED (HQ San Diego; not re-checked in this pass) | none | n/a |
| "Vertex" | VERIFIED | Vertex's San Diego research site was established in 2001 and had about 240 employees (2023) | https://global.vrtx.com/sites/en-us/files/San-Diego-One-Page-Overview-2023.pdf |
| "hundreds of biotech companies in the Torrey Pines and Sorrento Valley clusters" | UNSUPPORTED as a count | Use the EDC's framing: San Diego is a top-3 US life-sciences cluster (JLL 2024, cited by EDC) | https://www.sandiegobusiness.org/about-the-region/ |
| "General Dynamics, L3Harris" | not checked | General Dynamics NASSCO builds ships in San Diego. L3Harris's local presence was not checked. Keep or drop with care. | n/a |
| "Naval Station San Diego is the largest Navy base in the US" | FALSE | Naval Station Norfolk is the world's largest naval station. The correct name is Naval Base San Diego, the principal homeport of the Pacific Fleet with 60+ ships. | https://cnrma.cnic.navy.mil/Installations/NAVSTA-Norfolk ; https://history.navy.mil/browse-by-topic/organization-and-administration/installations/naval-station-norfolk.html |
| Supply-chain blockchain for defense components is "a major acquisition priority under DFARS" | UNSUPPORTED | DFARS has counterfeit-electronic-parts rules, but there is no DFARS blockchain priority. Remove. | n/a |
| Excerpt mentions "California licensing questions" (no facts given) | n/a | Add the DFAL facts below | n/a |
| Credibility chips "Biotech expertise", "Defense supply chain" | UNSUBSTANTIATED-PRESENCE | see global | n/a |

### Verified additions
- California's Digital Financial Assets Law is administered by the DFPI. AB 1934 (signed 29 Sep 2024) moved the licensing date from 1 Jul 2025 to 1 Jul 2026. From 1 Jul 2026, covered businesses serving California residents must be licensed, have submitted a complete DFAL application, or be exempt. Applications opened on NMLS in March 2026; sources give 9 Mar or 18 Mar. Sources: https://dfpi.ca.gov/regulated-industries/digital-financial-assets/ ; https://dfpi.ca.gov/news/monthly-bulletins/monthly-bulletin-march-2026/ ; https://www.goodwinlaw.com/en/insights/publications/2026/04/alerts-finance-dcb-california-dfal-license-application-open. As of Dec 2026.
- After 1 Jul 2026, firms that had not filed a complete application, including new entrants, must obtain a DFPI license before starting covered activity. DFPI has a conditional-license pathway. Source: https://www.mofo.com/resources/insights/260729-california-digital-assets-and-fintech-update. As of Jul 2026.
- DFPI's DFAL implementing regulations (PRO 02-23) were reported disapproved by the Office of Administrative Law on 12 May 2026. This is a secondary report; check DFPI's rulemaking page. Source: https://cryptoslate.com/crypto-laws/california-digital-financial-assets-law-dfal/. As of May 2026.
- The San Diego Regional EDC lists aerospace, cleantech, cybersecurity, defense, life sciences, manufacturing and software as key industries. It puts defense-related spending at about 20% of gross regional product. Source: https://www.sandiegobusiness.org/about-the-region/. As of 2025–26.
- California's UETA (Civ. Code § 1633.1 et seq.) covers electronic records. There is no blockchain-specific record statute, and this was not re-checked in this pass. Do not add it unless verified.
