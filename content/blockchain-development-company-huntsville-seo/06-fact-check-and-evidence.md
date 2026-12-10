# 06 — Fact-Check and Evidence

All checks 10 December 2026. "Page read" = page fetched and read; "PDF read" = text extracted from the downloaded PDF (pypdf, `python -I`) and read; "eCFR read" = section text from the eCFR versioner API (as of 8 December 2026); "Search" = confirmed from search result text and the named source only. Link status from `curl` the same day: cityblog.huntsvilleal.gov, nasa.gov, uah.edu, federalregister.gov ×2, asc.alabama.gov ×2 and the Alabama Legislature PDFs ×2 return 200; bls.gov and hsvchamber.org return 403 to `curl` (bot blocking) and were read through the web fetcher. home.army.mil, mda.mil, cummingsresearchpark.com and dodcio.defense.gov refused connections or returned 403 to both `curl` and the fetcher and were not used.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| Huntsville, AL metro: total nonfarm 300.0 thousand; professional and business services 72.5; government 61.0; manufacturing 35.7 (October 2026, preliminary, not seasonally adjusted; data extracted 8 December 2026). "About one job in four" = 72.5 / 300.0 = 24.2% | https://www.bls.gov/eag/eag.al_huntsville_msa.htm | Page read. "Includes engineering, research and technical consulting firms" is the standard BLS supersector content, not a statement on this page |
| Redstone Arsenal workforce "about 45,500", attributed to Arsenal officials at the Redstone Update | City of Huntsville blog, 13 December 2024, https://cityblog.huntsvilleal.gov/redstone-arsenal-driving-economic-impact-and-shaping-huntsvilles-future/ | Page read. Attributed on the page to the City and Arsenal officials, with the date. Not used: the article's "$36.2 billion" and "more than $32 billion" economic impact figures, which conflict within the article |
| "NASA's Marshall Space Flight Center is situated on the U.S. Army's Redstone Arsenal in Huntsville, Alabama" | https://www.nasa.gov/marshall/visit-marshall-space-flight-center/ (last updated 16 January 2025) | Page read; quoted |
| Chamber primary sectors "aerospace, defense, information technology, bioscience, and advanced manufacturing"; Cummings Research Park "the second largest research park in the country" | https://hsvchamber.org/expand-here/ (© Chamber, no year; events dated December 2026) | Page read; quoted and attributed |
| UAH: $163.1 million R&D expenditures FY2025; 13th nationally for NASA-funded and 32nd for DoD-funded research | https://www.uah.edu/news/news/uah-sustains-top-tier-research-rankings-thirteenth-year-in-row (20 May 2026) | Page read |
| DFARS 246.870-2(a): contractors and subcontractors at all tiers buy electronic parts from original manufacturers, authorized suppliers, or suppliers buying only from them; other sources trigger inspection/testing/authentication | eCFR 48 CFR 246.870-2 | eCFR read |
| DFARS 252.246-7008(c): risk-based processes "that enable tracking of electronic parts from the original manufacturer to product acceptance by the Government"; maintain documentation; available to the Government on request | eCFR 48 CFR 252.246-7008 | eCFR read; quoted |
| DFARS 252.246-7007 (JAN 2023): applies to contractors subject to CAS; system criteria include traceability, reporting to contracting officer and GIDEP, quarantine, flowdown to subcontractors at all levels | eCFR 48 CFR 252.246-7007 | eCFR read |
| DFARS 252.204-7012 "Safeguarding Covered Defense Information and Cyber Incident Reporting (MAY 2024)", with a subcontracts paragraph | eCFR 48 CFR 252.204-7012 | eCFR read (title, date, (c) and (m) headings) |
| 32 CFR 170.3(a): CMMC applies to DoD contract and subcontract awardees that process, store or transmit FCI or CUI on contractor information systems; 170.3(e): four phases; Phase 1 begins on the effective date of the 48 CFR CMMC acquisition rule; Phase 2 one calendar year later, when DoD "intends to include" Level 2 (C3PAO) as a condition of award for applicable contracts | eCFR 32 CFR 170.3 | eCFR read |
| CMMC program rule effective 16 December 2024; DFARS acquisition rule (DFARS Case 2019-D041) effective 10 November 2025 | Federal Register API and documents 2024-22905 and 2025-17359 | Page read (API fields `effective_on`) |
| "The security requirements in CMMC Level 2 are identical to the requirements in NIST SP 800-171 R2" | eCFR 32 CFR 170.14 | eCFR read; quoted |
| ITAR 22 CFR 120.54(a)(5): sending, taking or storing unclassified technical data secured with end-to-end encryption (FIPS 140-2 or successors, or at least AES-128 strength), not sent to or stored in a § 126.1 country, is not an export | eCFR 22 CFR 120.54 (amended through 91 FR 58610, 16 September 2026) | eCFR read; summarized, "your empowered official decides" |
| Alabama Monetary Transmission Act (Ala. Code § 8-7A): signed 2017, effective 1 August 2017; drafted and administered by the ASC; "codifies a broad definition of monetary transmissions to include 'virtual' currency such as Bitcoin" | ASC release 16 August 2017, https://asc.alabama.gov/wp-content/uploads/2023/11/8-16-17-Money-Transfers-Act-Signed-etc.pdf; ASC filing instructions page (license required, § 8-7A-5) | PDF read; page read |
| HB259 (2026) Financial Innovation and Market Expansion Act: prohibits issuing a payment stablecoin unless a permitted issuer; prohibits offer or sale of non-permitted payment stablecoins "beginning in 2028"; ASC licenses Alabama qualified payment stablecoin issuers; effective 1 October 2026; signed by Governor Ivey 9 April 2026 | Enrolled bill, https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB259-enr.pdf; ASC release 9 April 2026, https://asc.alabama.gov/wp-content/uploads/2026/04/Stablecoin-Legislation.pdf | PDF read (both) |
| HB351 (2026) Alabama Personal Data Protection Act: applies to persons conducting business in Alabama or targeting residents that process personal data of more than 25,000 consumers (excluding payment-only data) or derive more than 25% of gross revenue from selling personal data; rights to correct and delete; Attorney General enforces after a notice and 45-day cure; effective 1 May 2027 | Enrolled bill, https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB351-enr.pdf (passed House 24 Feb 2026, final passage 7 Apr 2026) | PDF read. **Signing date not on a primary source**: the Legislature's bill-status page is a JavaScript app the fetcher could not read; FPF and law-firm notes (Hunton, DLA Piper, WilmerHale, Mayer Brown) report signing on 16 or 17 April 2026. The page therefore states no signing date, only the effective date from the act |
| ASC administers the Alabama Securities Act | ASC site navigation and statute pages (asc.alabama.gov) | Page read (general; no ASC position on tokens claimed) |
| Cost: use case assessment $15,000–$30,000 (2–4 weeks); supply chain traceability pilot $120,000–$200,000; consortium network $430,000–$840,000+; integrations separate | `data/costs.ts` `enterprise-blockchain-cost`, rendered at `/cost/enterprise-blockchain-cost` | Copied from our own cost guide |

## Hedged statements (kept general)

- "What decides whether this works is participation, not code" — consistent with University of Maryland CALCE research noted in 02; no figure quoted.
- "Even metadata can be sensitive" — design caution; no rule quoted.
- "Encrypted data on a replicated ledger is copied to every node and kept forever" — a property of replicated ledgers.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "ITAR-compliant supply chain traceability" (markdown source) | Forbidden "-compliant" claim; implies export-control status |
| "highest concentration of defense contractors outside of Northern Virginia" | Unsourced superlative |
| "Cummings Research Park, one of the largest research parks in the US" | Replaced by the Chamber's attributed quote |
| "US Space Command headquarters relocating to Redstone" | Not needed; not used |
| "can travel for workshops", "Central Time", "on-site sessions or work inside your environment under your security rules", "we follow your program's personnel and access requirements" | Unapproved operational claims; imply cleared access |
| "A permissioned ledger can sit inside a compliant environment" | Replaced by the 32 CFR 170.3 scope statement without "compliant" |
| "government-approved cloud regions", "Hosting in a government cloud region" as a cost driver | Implies government hosting experience; replaced by "an environment your program already approves" |
| "LocalBusiness" schema | Wrong for a remote firm |
| `md/locations/05_…`: ULA, Boeing, Aerojet Rocketdyne, Lockheed Martin, "DARPA's Huntsville connections" | Never routed; unverified company list; not used |

## Researched but not used

- Redstone tenant list and "more than 65 tenant activities" (home.army.mil unreachable); Missile Defense Agency location (mda.mil unreachable; secondary sources conflict on headquarters). MDA is therefore not named on the page.
- Cummings Research Park figures (3,843 acres, ~300 companies, 26,000+ employees): official site unreachable; search snippets only.
- NASA Marshall workforce (6,000–7,000 in different NASA pages of different dates).
- Alabama DUNA Act (SB277, effective 1 October 2026): verified in the enrolled text, but not relevant to part and test records.
- City of Huntsville 2025 article (FBI growth, ISS figures): not relevant.
