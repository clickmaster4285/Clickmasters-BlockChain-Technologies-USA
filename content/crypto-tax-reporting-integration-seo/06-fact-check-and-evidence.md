# 06 — Fact-Check and Evidence

All checks 9 December 2026. "PDF read" = text extracted with pypdf from the IRS PDF and read; "Page read" = official web page fetched and read; "Search" = confirmed from search result text and the source named; "Compiled" = verified by type-checking and running.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| T.D. 10000 published 9 July 2024 (89 FR 56480): Form 1099-DA gross proceeds for sales on or after 1 January 2025; adjusted basis for certain sales on or after 1 January 2026 | Notice 2025-33, section 2.01 (https://www.irs.gov/pub/irs-drop/n-25-33.pdf) | **PDF read**: "published Treasury Decision 10000 in the Federal Register (89 FR 56480) … gross proceeds for sales of digital assets effected on or after January 1, 2025 and, in certain circumstances, adjusted basis … on or after January 1, 2026" |
| Final regulations filed 28 June 2024; Rev. Proc. 2024-28 issued contemporaneously; § 1.1012-1(j) applies to acquisitions and dispositions on or after 1 January 2025 | Rev. Proc. 2024-28 (https://www.irs.gov/pub/irs-drop/rp-24-28.pdf) | **PDF read**: "On June 28, 2024, final regulations (T.D. 10000) were filed"; "will apply to all acquisitions and dispositions of digital assets on or after January 1, 2025"; "issued contemporaneously" |
| Notices 2024-56 and 2024-57 issued with Rev. Proc. 2024-28 | IRS GovDelivery bulletin "N-2024-56, N-2024-57 & RP-2024-28: Digital assets" | Search |
| Rev. Proc. 2024-28: specific unit or global allocation of unused basis to each wallet or account as of 1 January 2025; rules apply specific identification or FIFO within a single wallet or account | Rev. Proc. 2024-28 sections 2, 5.02 | **PDF read** |
| DeFi broker rule (89 FR 106928) has no force or effect; H.J.Res. 25 approved 10 April 2025 as Public Law 119-5 | https://www.congress.gov/119/plaws/publ5/PLAW-119publ5.htm ; Ways and Means release 10 April 2025; CBO (bars same or similar rule) | Search (public law text quoted in results: "Approved April 10, 2025"; "shall have no force or effect") |
| Broker reporting comes from the Infrastructure Investment and Jobs Act (Public Law 117-58), 2021 | House Report 119-7 / Ways and Means summary | Search |
| Notice 2025-33 (12 June 2025): no backup withholding on digital asset sales in calendar 2025 or 2026; for 2027, uncertified TINs of preexisting customers usable after TIN Matching; no penalties for pre-2026 accounts never classified as US persons with a non-US address; crypto-for-crypto withholding limited to proceeds of liquidating 24% of received assets | Notice 2025-33 sections 3.01–3.04; IRS release, EY (12 June 2025) | **PDF read** (quotes: "backup withholding tax obligations … will not be required on any digital asset sale effected by a broker during calendar year 2025 or calendar year 2026") |
| Backup withholding rate is 24 percent; W-9 certified TIN; Form 945 | Notice 2025-33 section 2.03 | **PDF read** |
| Basis reporting only for covered securities: acquired after 2025 and held in the broker's custodial account until sold; transferred-in units noncovered | Form 1099-DA instructions (2026), https://www.irs.gov/instructions/i1099da (last updated 30 April 2026) | Page read |
| Brokers include digital asset kiosk operators and processors of digital asset payments; validators and key hardware/software providers are not | i1099da | Page read |
| PDAP sales of $600 or less a year per customer not reported; optional $10,000 qualifying stablecoin method; optional $600 specified NFT method | i1099da | Page read |
| Default: earliest units first if no identification; specific identification by the customer; average basis only for tokenized securities; wash sale reporting for tokenized securities | i1099da | Page read |
| Customer-provided acquisition information may be used for lot selection only, not to report basis; box 8 flags reliance | i1099da; IRS "Frequently asked questions about broker reporting" (updated 30 October 2026) | Page read |
| Notice 2024-57: no reporting until further guidance for wrapping/unwrapping, liquidity provider, staking, lending, short sales, notional principal contracts | i1099da | Page read |
| Boxes 1a (DTI or "999999999"), 1b, 1c (units to 18 decimals), 1d, 1e, 1f, 1g, 2, 4, 8, 9, 12a, 12b; account number is the broker's number, not a wallet address; separate forms for covered short-term, covered long-term and noncovered | i1099da | Page read |
| 2025 statements due 17 February 2026; e-file due 31 March 2026; 10-or-more aggregate e-file threshold; Form 1099-DA only through IRIS, not FIRE | IRS General Instructions for Certain Information Returns (2025), https://www.irs.gov/instructions/i1099gi; EY 13 January 2025 | Page read ("Form 1099-DA may not be filed through the FIRE System and must be electronically filed through IRIS") |
| Proposed regulations (REG-105064-25) for electronic 1099-DA statements without a paper alternative; announced 5 March 2026 (IR-2026-29); brokers may follow them for statements furnished on or after 1 January 2027 | IRS newsroom release; Federal Register public inspection 2026-04431 (publication 6 March 2026) | Page read + **PDF read** (FR document header) |
| Notice 2026-20 (18 March 2026): relief period for adequate identification in the taxpayer's books and records extended to 31 December 2026 | https://www.irs.gov/pub/irs-drop/n-26-20.pdf ; EY, KPMG, Journal of Accountancy | **PDF read**: "'relief period' means the period beginning on January 1, 2025, and ending on December 31, 2026" |
| Notice 2025-7: original relief for 2025, books-and-records identification or a standing order | https://www.irs.gov/pub/irs-drop/n-25-07.pdf | **PDF read** |
| Form 1099-DA not in the Combined Federal/State Filing program for tax year 2025; state boxes 14–16 do not apply until it is | https://www.irs.gov/about-irs/form-1099-da-excluded-from-combined-federalstate-filing-program-for-tax-year-2025 (updated 12 November 2026) | Page read |
| Montana announced a direct 1099-DA filing requirement for brokers that file with the IRS | Sovos (5 February 2025), Bloomberg Tax, Accounting Today | Search (secondary only; start year reported as 2025 by one source and 2026 by another, so the page says "announced" with no year and tells readers to check each state) |
| Consumer tools (Koinly, CoinTracker, CoinLedger) use different import layouts | Octav export guide (CoinTracker 8 columns vs another tool 15); vendor docs | Search. Named as examples with "no relationship" |
| LotBook sketch | TypeScript 5.9.3 `tsc --strict`, run with node 24 against six cases (FIFO across lots, identified lots, partial lots with rounding 33/67 cents, oversell rejected without mutation, lot from wrong wallet rejected) in a scratch folder outside the repo | **Compiled and run**. Labelled illustrative, not tested in production or reviewed by a tax professional |

## Hedged statements (kept general)

- "after that, the identification generally has to reach the broker, so lot selection belongs in your product" — the default rule in § 1.1012-1(j)(3)(ii) (identification to the broker) applies after the Notice 2026-20 relief period; worded generally because further relief is possible.
- "Some states ask brokers to file directly" — only Montana named, as "announced".
- Tax treatment of individual DeFi events is deliberately not stated.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "some DeFi front-ends may be classified as brokers … remains contested" | DeFi broker rule repealed 10 April 2025 (Public Law 119-5) |
| "compatible with TokenTax, CoinTracker, Koinly" | Unverified; import layouts differ |
| Python tax-treatment table ("liquidity provision generally not taxable", "borrowing not a taxable event", etc.) | Unsourced tax positions; not the engineering firm's call |
| TypeScript export sample | Did not compile (three undefined functions), dropped the outgoing side of swaps, floating-point money, unescaped CSV |
| "Building Tax-Compliant DeFi Products" (md mirror H1) | "Compliant" is a forbidden claim; DeFi is not a filer |

## Not used

CARF (OECD Crypto-Asset Reporting Framework) US implementation — only secondary reports of White House review found, no Federal Register text; left out and listed for re-verification. Rev. Rul. 2023-14 (staking income) — verified via secondary sources but not needed once the page stopped describing tax treatment. Vendor capacity claims (e.g. "15 exchanges") — unverifiable.
