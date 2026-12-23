# Fact check and evidence: Blockchain Loan Management System for P2P Lending

Checked 23 December 2026. Every regulatory or payments claim in the article is listed with its source and the text it rests on.

## Claims and sources

| # | Claim in the article | Source | Supporting text |
|---|---|---|---|
| 1 | An R01 (insufficient funds) return "carries a standard return timeframe of two banking days" | Plaid, https://plaid.com/resources/ach/ach-return/ (updated 14 May 2026) | Quoted verbatim. R02 and R03 are also two banking days |
| 2 | Unauthorized consumer debits (R05, R07, R10, R11) can be returned for up to 60 calendar days from settlement | Plaid (same page); Dwolla, https://www.dwolla.com/updates/understanding-ach-return-process | Plaid: R10 "up to 60 calendar days from the settlement date"; R05, R07 and R11 are 60 calendar days. Dwolla: two banking days typical, 60 calendar days extended |
| 3 | Nacha confirms the 60-day return timeframe for R11 | Nacha, https://www.nacha.org/rules/differentiating-unauthorized-return-reasons | "The return timeframe is 60 days" (R11; rule effective 1 April 2021) |
| 4 | Credit to a consumer cannot be conditioned on repayment by preauthorized EFT | 12 CFR 1005.10(e)(1), read through the eCFR API (`api/versioner/v1/full/2026-12-21/title-12.xml`); linked page https://www.consumerfinance.gov/rules-policy/regulations/1005/10/ | "No financial institution or other person may condition an extension of credit to a consumer on the consumer's repayment by preauthorized electronic fund transfers, except for credit extended under an overdraft credit plan or extended to maintain a specified minimum balance in the consumer's account." The article quotes the first part and does not need the exceptions, which do not apply to P2P loans The linked CFPB page was loaded in headless Chrome on 23 December 2026 and contains the same text; its 403 to curl is bot blocking |
| 5 | Loan notes sold to lenders can be securities; the SEC found Prosper's were (2008 order) | SEC digest, https://www.sec.gov/news/digest/2008/dig112408.htm, fetched 23 December 2026 with a declared user agent (SEC fair-access policy) | "The loan notes offered by Prosper are securities." The order found that Prosper violated Sections 5(a) and (c) of the Securities Act of 1933 through an unregistered offering, January 2006 to October 2008. Prosper consented without admitting or denying the findings (Rel. 33-8984) |
| 6 | The FTC Safeguards Rule requires encryption of customer information for non-bank financial institutions within its scope | 16 CFR 314.1(b) and 314.4, read through the eCFR API (title 16 > chapter I > subchapter C > part 314) | 314.1(b): applies to financial institutions under FTC jurisdiction. 314.4: "Protect by encryption all customer information held or transmitted by you both in transit over external networks and at rest." The linked URL https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314/section-314.4 matches that hierarchy. It answers bots with a 302 to an unblock page The URL could not be opened in a browser from this environment (eCFR blocks this IP); the text and hierarchy come from the eCFR API |
| 7 | Late fees, grace periods and licensing vary by state | General statement, no figure given | The article gives no state numbers. The code's fees are marked illustrative |
| 8 | ACH returns follow the Nacha Operating Rules, through the bank or processor | Nacha (row 3) | — |

## Numbers from the reference code

All of these come from `code/p2p.test.mjs.txt`. 12 of 12 tests pass.

| Figure | Test value |
|---|---|
| Monthly payment on $10,000, 11.99%, 36 months (30/360) | 33,210¢ ($332.10); last payment 33,190¢ |
| First-month interest; total interest | 9,992¢; 195,540¢ |
| Split of 32,870¢ across 7 notes | 8,218 / 8,217 / 6,574 / 3,287 / 3,287 / 2,465 / 822; naive rounding totals 32,871 |
| $100.00 partial payment | 9,760¢ interest, 240¢ principal; 23,210¢ principal still due |
| Late fee | min(5%, $15.00) = 1,500¢, charged once per unpaid installment after a 15-day grace period, including when 1¢ short |
| Returned payment (R01) | 9 days past due, full 33,210¢ owed again |
| Prepayment of P + $2,000.00 | Shorten-term: payment stays 33,210¢, paid off after 28 installments. Reduce-payment: payment drops to 26,410¢ |
| Payoff on 16 Feb 2026 | Principal 976,782¢ + 15 days at actual/365 (4,813¢) = 981,595¢ ($9,815.95) |
| Lender distribution | 1% fee (332¢); 19,727 / 9,863 / 3,288¢ |
| Contract cancel | $328.78 refunded to the servicer |
| Reversal 40 days after release | Lender 1 had claimed $197.27, which becomes a debt; the next $300.00 payout pays $102.73 and clears it |
| Gas (local Hardhat) | Post 3 lenders 313,772; release 125,820; post 50 lenders 2,434,272; release 782,081 |

## Claims deliberately not made

- No market size, default rate, return rate or platform statistics.
- No cost or timeline figures.
- No statement that any particular state's late fee cap applies.
- No claim that blockchain removes any regulatory requirement. The article says the opposite.
- No statement that loan tokens are or are not securities in a particular structure, beyond the SEC's 2008 Prosper order.

## Owner flags

1. A lawyer should review "Rules That Shape the Servicing Core" before publication.
2. The code is not audited. The article says so, and recommends an independent audit.
3. `/services/defi-lending-platform` does not exist. The article links `/services/defi-development-company` instead.
