# Fact check and evidence

Every external factual claim in `11-page-content.md` is listed below with its source and how it was checked on 19 December 2026.

## Regulatory and standards claims

| Claim in the article | Source | How it was checked |
|---|---|---|
| CFPB examiners found "inadequacies in servicers' policies and procedures for transferring all the loan information and documents to the new servicer in a timely and accurate manner" | CFPB Bulletin 2020-02 (24 Apr 2020), p. 3 | Read the PDF in full |
| Example of a missing executed modification agreement, found only after a borrower complained | Bulletin 2020-02, p. 7 | Read |
| Foundational transfer information: unique identifier, terms, unpaid principal balance as of a date, payment histories, loss-mitigation terms, "any other modifications or other information needed to adequately service the loan" | Bulletin 2020-02, p. 9 | Read |
| "A common data standard and data dictionary"; MISMO named | Bulletin 2020-02, pp. 8–9 | Read |
| "Tailored testing protocols…data mapping protocols"; splitting into "several smaller bundles of accounts to be transferred in subsequent months" | Bulletin 2020-02, p. 5 | Read |
| Monitor "for at least four to six months post-transfer" | Bulletin 2020-02, p. 6 | Read |
| 12 CFR 1024.33: notices 15 days before and after; 60-day period in which an on-time payment to the transferor "may not be treated as late for any purpose"; prompt forwarding under (c)(2) | consumerfinance.gov, Regulation X § 1024.33 | Read the regulation page |
| § 1024.33 applies to "mortgage loans" as defined in § 1024.31 (federally related mortgage loans) | Regulation X §§ 1024.31 and 1024.33 | Read |
| § 1024.38(b)(4) requires transfer policies and procedures (mortgage servicers) | Bulletin 2020-02 pp. 4–5 cites 12 CFR 1024.38(b)(4)(i)–(ii) | Read through the bulletin |
| FDCPA "debt collector" definition excludes a debt "which was not in default at the time it was obtained" | 15 U.S.C. 1692a(6)(F)(iii) | Statutory text; the article qualifies it ("possibly", "ask counsel") |
| Furnishers need written policies on the accuracy and integrity of furnished information | 12 CFR 1022.42 (Regulation V) | Regulation text; stated generally |
| R11 return timeframe is 60 days | Nacha, "Differentiating unauthorized return reasons" | Read ("The return timeframe is 60 days") |
| R10 uses a 60-calendar-day window | Modern Treasury R10 page; Lead Bank and Plaid documentation | Several processor sources agree. The Nacha page does not state R10's window, so the article cites Modern Treasury for it |
| Most returns, including R01, must be sent within two banking days | Plaid, Column and Lead Bank return documentation | Several sources agree. Stated as "most" |
| RPO definition: "the point in time to which data must be recovered after an outage" | NIST CSRC glossary (source: SP 800-34 Rev. 1) | Glossary entry |
| MISMO Loan Boarding Dataset released in October 2025 | MBA newsroom, 2 Oct 2025 | Search result title and date |
| Prosper Funding / First Associates backup servicing agreement (2014), filed with the SEC | Justia contracts listing; SEC EDGAR exhibit | Title and parties confirmed from the listing. **The page body could not be read (403)**, so the article states only that the agreement exists |

## Not used

These were found but left out because they could not be verified:

- the date and figures in Finextra's Prosper platform-switch article (blocked with a 403);
- details of the Prosper and LendingClub backup agreements (data frequency, conversion days);
- "hot, warm and cold" backup servicer tiers.

## Worked example

The example is fictional and labelled as such. All amounts were computed with a script and reconcile to the cent:

- $12,000 at 13.99% over 36 months gives a $410.07 payment;
- interest is computed per installment, rounded half-up;
- principal after four installments is $10,900.27;
- net investor distributions are $811.95, $487.16 and $324.77, totalling $1,623.88, plus $16.40 in fees, for $1,640.28 collected;
- tracked note balances are $5,450.13, $3,270.08 and $2,180.06, against share-recomputed balances of $5,450.14, $3,270.08 and $2,180.05;
- the August installment is $127.08 interest and $282.99 principal, leaving $10,617.28;
- the actual/365 misconfiguration gives $129.52 interest.

Calendar dates in 2026 are checked: 1 June is a Monday, 2 August a Sunday and 3 August a Monday.

## Company claims

The article makes no client, project, metric or partnership claims. The service description uses only owner-confirmed wording: free strategy call, solution architect, and "you own the code, the keys and the data".
