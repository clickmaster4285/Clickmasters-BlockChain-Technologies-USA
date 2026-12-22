# Fact check and evidence (22 Dec 2026)

"Read" = the primary page or PDF was opened and the wording checked.

| Claim in the article | Source | Status |
|---|---|---|
| FSB: holder claims "may lack legal clarity and may not be legally enforceable in some jurisdictions" | FSB, The Financial Stability Implications of Tokenisation, 22 Oct 2024 (PDF P221024-2) | Read |
| IOSCO: in hybrid ledgers it is essential to know which "is the official legal record of ownership" | IOSCO FR/17/25, Tokenization of Financial Assets, Nov 2025 | Read |
| LBMA: "The legal rights represented by any tokenised arrangement should be clear"; responsible sourcing; retail disclosure; infrastructure failure; CIS/AIF and classification certainty | LBMA response to FCA Call for Input: Tokenised Gold, dated 23.10.2026 | Read (pdftotext) |
| Property (Digital Assets etc) Act 2025, Royal Assent 2 Dec 2025; third category left to courts | Law Commission news item; bills.parliament.uk/bills/3766 | Read |
| LBMA OTC Guide allocated / unallocated wording, insurance on allocated accounts | lbma.org.uk/publications/the-otc-guide/precious-metal-accounts | Read. "Unsecured creditor" is not LBMA wording, so the article says "creditor" and "credit exposure" |
| WGC pool-allocated definition | gold.org Digital Gold glossary | Read (search result text) |
| PAXG: "one fine troy ounce of London Good Delivery gold held in custody by Paxos Trust Company, N.A." | paxos.com/pax-gold | Read |
| PAXG: full bar redemption from 430 oz; smaller holdings to USD, unallocated gold or partner retailers | paxos.com/blog/how-gold-becomes-tokenized-paxg (dated 23 Jan 2026 in page metadata) | Read. The 2019 whitepaper said "more than 430 oz"; the article follows the newer blog |
| PAXG regulator and attestor | Paxos newsroom: OCC national trust charter conversion 12 Dec 2025; transparency page: KPMG from 28 Feb 2025 report | Read. Not stated in the article; no NYDFS claim appears anywhere on the related pages (checked) |
| XAUt: redeemed "in minimum increments of one full gold bar"; delivers "to any address in Switzerland"; bars "can be as big as 430 fine troy ounces" | tether.io/news/tether-gold-digital-gold-for-the-modern-era/ | Read |
| PCAOB advisory quotes on PoR limits | PCAOB Office of the Investor Advocate, 8 Mar 2023 | Read |
| 7 U.S.C. §1a(9) "all other goods and articles" | Cornell LII | Read |
| Leveraged/financed retail commodity transactions without actual delivery within 28 days treated as futures | 7 U.S.C. §2(c)(2)(D), Cornell LII (exception (III)(aa): "results in actual delivery within 28 days") | Read |
| SEC staff Statement on Tokenized Securities, 28 Jan 2026; issuer vs third-party (custodial, synthetic); staff views only | sec.gov statement | Read twice (22 Dec): HTTP 200 via fetch tool; header lists the three divisions; footnote 2: "has no legal force or effect". sec.gov returns 403 to curl without a declared contact user-agent, which is a bot block, not a broken link |
| CFTC GMAC tokenized non-cash collateral recommendation, 21 Nov 2024 | CFTC release 9009-24 | Read (brief said Dec 2024; corrected) |
| CFTC Staff Letter 25-39 "technology-neutral"; pilot 8 Dec 2025; does not name gold | CFTC release 9146-25 | Read |
| MiCA Art. 3(1)(6) ART definition wording; Art. 2(4) financial-instrument exclusion; Art. 39 redemption "at all times", no fee | ESMA Interactive Single Rulebook | Read. The definition does **not** name commodities; the article says a commodity-referencing token "can fall within it" |
| ESMA guidelines on qualification as financial instruments, Dec 2024 | ESMA press release 17 Dec 2024 and final report PDF | Read (application date not stated in the article) |
| Hogan Lovells Cadwalader article on tokenized commodity structure | hlc.com | Read; publisher confirmed from the page footer (the research agent had misattributed it to Hughes Hubbard) |

| Tokenized gold H3: PAXG backed by London Good Delivery gold held in custody by Paxos Trust Company | paxos.com/pax-gold | Read. The H3 makes no market-share claim (an unsourced "largest use" draft line was removed) |

## Hypothetical example

All figures come from `code/commodity-structure-example.mjs.txt` (rename to .mjs, run with node). Gold price ($4,000/oz), fee (0.25%), advance rate, coupons, trigger levels and sale price are assumptions, labelled as such in the article. Output checked 22 Dec 2026:

- Program A: 6 bars, 2,402.517 fine oz = supply. Fund X redeems A-1001..A-1003 = 1,204.107 oz; fee 3.010; keeps 42.883; after burn supply 1,198.410 = bar list 1,198.410.
- Program B: collateral $16.0m, facility $12.0m, senior $9.6m, junior $2.4m; margin call below ≈$3,529 (−11.8%), enforcement below ≈$3,333 (−16.7%); month: fees 6,000, senior 56,000, junior 10,000 of 24,000 (14,000 arrears); enforcement at $2,700 less 2% = $10,584,000; senior 100%, junior $984,000 (41.0%), junior loss $1,416,000.

## Deliberately left out

- Market-size and market-cap figures (competitors' numbers are unsourced or inconsistent; they change monthly).
- Current PAXG and XAUt fee levels (not confirmable on issuer pages that loaded).
- The Standard Chartered/Linklogis tranched receivables deal (only secondary reporting found; receivables, not commodity inventory).
- Any ClickMasters client stories, results or credentials.
