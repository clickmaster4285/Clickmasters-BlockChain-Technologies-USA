# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Read" = primary text read (eCFR API XML, statute site or regulator page); "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| DGCL §224: records incl. stock ledger may be kept on "1 or more electronic networks or databases (including 1 or more distributed electronic networks or databases)"; conditions: legible paper form, stockholder list under §§219–220, info in §§156, 159, 217(a), 218, transfers under Article 8 of subtitle I of Title 6 | https://delcode.delaware.gov/title8/c001/sc07/index.html | **Read** (current text; history note cites 81 Del. Laws c. 86, §7) |
| 2017 amendment (SB 69, 81 Del. Laws c. 86) signed 21 July 2017, effective 1 August 2017 | legis.delaware.gov bill detail 25730; Proskauer, Loeb, Harvard Law corp-gov summaries | Search (bill record text quoted in results: sections 1–7 effective 1 August 2017) |
| SEC staff Statement on Tokenized Securities, 28 January 2026, Corp Fin + IM + Trading and Markets; "The format in which a security is issued … does not affect application of the federal securities laws"; issuer-sponsored model integrates DLT into the master securityholder file; "has no legal force or effect" | https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities | **Read** |
| Release 33-11412 (SEC/CFTC), effective 23 March 2026: "A security is a security regardless of whether it is issued, or otherwise represented, offchain or onchain"; five categories; digital commodities, collectibles and tools not themselves securities; fn 142: interpretation "does not apply to or otherwise affect existing Commission or staff positions regarding employee compensation and benefit arrangements involving the issuance or award of securities" | https://www.sec.gov/files/rules/interp/2026/33-11412.pdf (Federal Register-conformed text, saved locally earlier today) | **Read** (text search of the release). Page says the footnote relates to its airdrop interpretation, which is where it sits |
| Rule 701(b): only non-reporting issuers; (c): employees, directors, officers, consultants/advisors who are natural persons; written compensatory plan | 17 CFR 230.701 via eCFR API (2026-12-01 version) | **Read** |
| Rule 701(d)(2): greatest of $1,000,000, 15% of total assets, 15% of outstanding class, in any consecutive 12 months; (d)(3): options counted at grant, valued at exercise price | Same | **Read** |
| Rule 701(e): above $10 million in 12 months: plan summary (or ERISA SPD), risk information, Reg A Part F/S financial statements no more than 180 days old; for options, a reasonable time before exercise | Same | **Read** |
| Rule 701(g): restricted securities; 90 days after becoming reporting, non-affiliates may resell under Rule 144 without (c) and (d) | Same | **Read** |
| Rule 144(d)(1): six months if reporting for at least 90 days; one year otherwise | 17 CFR 230.144 via eCFR API | **Read** |
| Form S-8 for reporting registrants current in filings for 12 months (not shell), for employee benefit plan securities | 17 CFR 239.16b via eCFR API | **Read** |
| 409A: option outside deferred comp only if exercise price can never be less than FMV on grant date; independent appraisal no more than 12 months before the transaction is presumed reasonable | 26 CFR 1.409A-1(b)(5)(i)(A) and (b)(5)(iv)(B)(2)(i) via eCFR API | **Read** |
| ISO: non-transferable except by will/descent (422(b)(5)), ≤10-year term (b)(3), price ≥ FMV (b)(4), $100,000 first-exercisable per calendar year, FMV at grant, in grant order (422(d)); employment until 3 months before exercise (422(a)(2)) | https://www.law.cornell.edu/uscode/text/26/422 | **Read** |
| 83(b): election within 30 days of transfer | https://www.law.cornell.edu/uscode/text/26/83 | **Read** |
| "Property" excludes an unfunded and unsecured promise to pay in the future; includes interests set aside in trust or escrow | 26 CFR 1.83-3(e) via eCFR API | **Read**; used only to say the vesting-contract question is for a tax adviser |
| Form 15620 (Section 83(b) Election, rev. April 2025) is a mobile-friendly form requiring an IRS Online Account; "you will have the option to submit it online or download a copy for mailing" | https://www.irs.gov/forms-pubs/mobile-friendly-forms?find=15620 | **Read** (posted 29 June 2025) |
| IRS accepts any type of electronic signature on "Form 15620, or elections made pursuant to Internal Revenue Code Section 83(b)" | IRM 10.10.1, Exhibit 10.10.1-1, https://www.irs.gov/irm/part10/irm_10-010-001 (effective 23 Nov 2026) | **Read** |
| Digital assets are property; received for services = income at FMV in USD when received; employee wages subject to withholding and W-2 | IRS virtual currency FAQs Q9–Q12 (updated 30 June 2026); https://www.irs.gov/filing/digital-assets (updated 2 Sept 2026) | **Read**. Note: FAQ page says it "generally applies to transactions … before Jan. 1, 2025"; the digital assets page (2026) confirms property treatment and ordinary income. Page says "generally" and defers to tax advisers |
| Tokens that vest are "generally taxed as they vest" | Inference from §83(a) (property subject to substantial risk of forfeiture taxed when it lapses) plus IRS property treatment | Stated as general; tax adviser caveat on the page |
| Transfer agents for securities registered under Exchange Act §12 must register (§17A(c)); Rules 17Ad | https://www.sec.gov/about/divisions-offices/division-trading-markets/transfer-agents | **Read** |
| ERISA ESOP = defined contribution plan, qualified stock bonus plan designed to invest primarily in qualifying employer securities | 26 U.S.C. 4975(e)(7), https://www.law.cornell.edu/uscode/text/26/4975 | **Read** |
| Rule 701 does not cover state law | Rule 701 Preliminary Note 2 | **Read** |
| TokenGrantVesting sketch | solc 0.8.28 + @openzeppelin/contracts 5.4.0 (scratch folder outside repo) | **Compiled**: 0 errors, 0 warnings. Labelled illustrative, not tested or audited |
| Legacy contract does not compile | Same toolchain | **Compiled**: DeclarationError on `IERC20`; after adding the import, DeclarationError on `onlyHRAdmin` |
| Cost starting points | `data/costs.ts` `/cost/asset-tokenization-cost`: single-asset token (no platform) dev $18,000–$40,000, audit $10,000–$20,000; single-asset platform dev $60,000–$110,000, audit $20,000–$40,000 | Copied; labelled starting points |

## Not used (could not verify or not needed)

- Vendor claims (Tokenize.it, InvestaX, LiquiFi, Vertalo) about adoption or legal effect: marketing, not primary. No vendor named on the page.
- A "four years with a one-year cliff" schedule is described only as "common", with the plan deciding; no statistic.
- No named company examples of tokenized employee equity: none found in primary sources that could be dated and verified; the page uses regulatory dates instead.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "Startup employee stock options are notoriously opaque and difficult to value" | Unsourced generalisation |
| "secondary liquidity" for tokenized equity | Misleading: Rule 701(g), Rule 144, ISO non-transferability |
| Rule 701 applies "provided the company meets size thresholds" | Wrong: limits are on sales in 12 months |
| `TokenizedESOPGrant` contract | Does not compile; 30-day months; public strike prices; no cancellation |
| Dead link `/token-vesting-lockup-contracts/` | No such page |
