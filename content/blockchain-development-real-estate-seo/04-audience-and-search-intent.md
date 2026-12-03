# 04 — Audience and Search Intent

**Date:** 3 December 2026. Evidence labels: **[V]** verified fact with source; **[R]** research finding from competitor/SERP analysis (file 02); **[A]** assumption from experience, not verified.

## 1. Audience segments

| Segment | What they want | Main concern |
|---|---|---|
| Real estate sponsors and syndicators | Raise equity from more investors at lower minimums | Which exemption, cost, and whether tokens add anything over a portal [A] |
| Fund managers and REIT sponsors | Tokenized fund interests, automated distributions, investor records | Transfer agent and custody rules; secondary trading [A] |
| Title and escrow companies | Fewer fraud losses, faster clearance, shared status with lenders | Liability, licensing, underwriter acceptance [A] |
| Mortgage lenders and servicers | eNotes, lien records, investor reporting | Fannie/Freddie eligibility, MERS eRegistry [V: Fannie Mae requires eRegistry registration] |
| County recorders and clerks | Tamper evidence, ransomware resilience, searchable chain of title | Statutory duties, vendor lock-in, cost [V: Bergen County's stated goals] |
| Proptech and tokenization platforms | A build partner for investor onboarding, token contracts and integrations | Speed, ATS and transfer agent connectivity [A] |
| Investors researching tokenized property | Whether it is legal and whether they can sell | Liquidity, fraud [R] |

## 2. Buyer questions (from SERPs, competitor FAQs and regulation)

1. Is tokenized real estate legal in the US, and under which exemption? [R]
2. Does a token transfer title, or do we still record a deed? [R]
3. What does it cost, including legal work, and how long does it take? [R]
4. Can investors sell their tokens? [R]
5. Which chain and token standard (ERC-3643, ERC-1400)? [R]
6. Can smart contracts replace escrow or closing attorneys? [R]
7. Do investors need crypto, and can closings settle in stablecoins? [R]
8. What happened to earlier projects (Propy, RealT, Cook County)? [A, supported by news coverage]
9. What AML and reporting duties apply (FinCEN rule, OFAC)? [A]
10. Does it reduce wire fraud? [R]

## 3. Search intent

- **Primary keyword:** mixed. Informational pages dominate, but commercial readers arrive to judge whether a vendor understands US title and securities rules. The page must answer the informational questions credibly, then convert.
- **Title transfer and escrow queries:** "can it legally work?" intent. Answer directly, with what still has to happen at the county and the title company.
- **Tokenization queries:** commercial investigation. Exemption comparison, steps, costs and failure modes.

## 4. Statistics with original sources

| Statistic | Source (publisher, date, URL) | Label |
|---|---|---|
| Average purchase loan closed in 36.8 days in March 2026, fastest since tracking began in 2019; about 26 days from rate lock to close | ICE Mortgage Monitor, reported by MBA Newslink, May 2026 — https://newslink.mba.org/mba-newslinks/2026/may/ice-mortgage-monitor-home-prices-post-strongest-monthly-gain-in-nearly-two-years/ | [V, secondary report of ICE data] |
| About 3,600 US recording jurisdictions | ALTA citing PRIA, 20 Aug 2019 — https://alta.org/news-and-publications/news/20190820-Number-of-E-recording-Enabled-Jurisdictions-Passes-2000 | [V, via ALTA] |
| 2,750 e-recording jurisdictions in 49 states as of 31 Oct 2026; Vermont none | PRIA public county list, file dated 18 Nov 2026 — https://pria.us/wp-content/uploads/eRecordingCountyListPublic-11.18.2026.xlsx | [V, primary] |
| Nearly 60% of transactions need three to five title issues cleared; mortgage payoffs in more than 90% | ALTA, "Measuring the Complexity of Title Production", March 2026 — https://www.alta.org/file/Measuring-the-Complexity-of-Title-Production.pdf | [V, primary] |
| Owner's policy: one-time fee around 0.5% of the purchase price | ALTA homeowner FAQ (undated) — https://www.alta.org/business-operations/marketing/resource-files/homeowner-the-faqs-of-title-insurance-for-homeowners.pdf | [V, primary] |
| 12,368 real estate fraud complaints, $275,110,419 losses (2025); BEC 24,768 complaints, $3,046,598,558 | FBI IC3 2025 Annual Report, April 2026 — https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf | [V, primary] |
| MERS eRegistry passed 3 million eNotes | ICE press release, 11 Mar 2026 — https://ir.theice.com/press/news-details/2026/ICE-Announces-MERS-eRegistry-Surpasses-3-Million-eNotes/default.aspx | [V, primary] |
| At least 45 states had passed RON laws (California the 45th) | ALTA, 14 Sep 2023 — https://www.alta.org/news-and-publications/news/20230914-California-Passes-RON-Legislation | [V, primary but dated; 2026 count not verifiable] |

Statistics deliberately **not** used: "30–45 days", "4–7 intermediaries", "6–10% of transaction value" (no source found); BCG–ADDX $16.1T (2022 forecast for all illiquid assets, not real estate); vendor market forecasts ($3.2T, $4T, $5T by 2030, mutually inconsistent); "$100,000 per wire fraud incident" (unsourced).

## 5. Content requirements derived from the research

1. A direct 40–60 word definition stating that the recorded deed and title insurance still decide ownership.
2. A table of who does what in a US closing today, and what that means for a ledger.
3. A dated status table of pilots and tokenized deals, including failures.
4. Three failure modes with real examples.
5. Use cases keeping the live page's three topics, each with mechanism, limits and links.
6. Step-by-step offering flow and an SEC exemption comparison.
7. On-chain vs off-chain table and platform table starting from "no blockchain".
8. US regulatory section (SEC, recording/RON, eNotes/E-SIGN/UCC 12, FinCEN, RESPA/TRID, GENIUS Act/FHFA) with a not-legal-advice note.
9. Named method with outputs, cost ranges from the site's cost page, a not-the-right-fit list and an honest vendor comparison.
10. Twelve FAQs that answer the questions in §2.
