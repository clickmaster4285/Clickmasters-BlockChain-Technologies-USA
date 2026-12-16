# 06 — Fact check and evidence

Checked 16 December 2026.

| Claim in article | Source | How verified |
|---|---|---|
| ECB AQR Phase 2 Manual (March 2014) sets out data integrity validation in five categories: reconciliation, field-specific, cross-field, sense check of distributions, cross-time | ECB AQR Phase 2 Manual §2.1, §2.6 | PDF downloaded and read (pdftotext) |
| DIV checks run on raw data before manipulation | §2.6 introduction | Same |
| Reconciliation minimum totals include line count, performing/non-performing exposure and forborne exposure; reconcile to the source system of the tape, not the accounting system; manual check of 10 random records | §2.6.1.1 | Same |
| Field checks: presence, duplicates of unique IDs, missing values, incorrect formats, valid ranges, no negatives, no dummy values like 999999999, dates not in the future | §2.6.2.1 | Same |
| RAG grading: red above 1% erroneous, amber 0.1–1% (field-specific) | Table 17 | Same |
| Cross-field example: >90 days past due but no non-performing flag; allocated collateral ≤ collateral value | §2.1, Table 18 | Same |
| Sense checks: distributions, excess "other", skews in dates | §2.6.5.1 | Same |
| Cross-time example: >90 DPD one year-end should not show "never NPE" the next | §2.1, §2.6.4.1 | Same |
| Reg AB asset-level data required for residential and commercial mortgages, auto loans and leases, debt securities and resecuritizations | 17 CFR 229.1111(h)(1) | govinfo XML; eCFR link returns 200 |
| Asset number must reference a single asset and stay the same across reports | 17 CFR 229.1125(a)(2) instruction | govinfo XML |
| Servicing criteria: monthly bank reconciliations reviewed by someone other than the preparer, with reconciling items explained; investor reports agree with investors' or trustee's records on total UPB and number of assets; changes to terms or status approved by authorized personnel | 17 CFR 229.1122(d)(2)(vii), (d)(3)(i)(D), (d)(4)(vi) | govinfo XML |
| Due diligence services include review of "the accuracy of the information or data about the assets" | 17 CFR 240.17g-10(d)(1)(i) | govinfo XML, quoted |
| Findings furnished on Form ABS-15G for NRSRO-rated ABS | 17 CFR 240.15Ga-2(a) | govinfo XML |
| EDGAR filings include "data compare" schedules | SEC EDGAR exhibits seen in search results (e.g. ex99-2 "Schedule 3 – Data Compare Report") | Search results |
| Reconcile calculations, not only balances; agreement interpretation causes accrual differences | Broadridge page | Read by fetch agent; paraphrased |

## Not claimed

- Any statistic on error rates, losses or market size.
- Any client example. All tables use fictional IDs (FAC-000417, FAC-000233) and are labelled illustrative or fictional.
- That the AQR, Reg AB or S&P criteria apply to private credit or tokenized deals. The article states that they are benchmarks, and that deal documents set the actual requirements.
- That a hash proves accuracy or has legal or accounting significance. The article states the opposite.
- S&P criteria details: read only through search results (some archived), so not cited.

## Technical statements

- SHA-256 is offered as an example hash function; this is general knowledge.
- The statement that personal data on a public chain cannot be erased, and may conflict with data protection law, is general and hedged ("can").
- The two-key propose/approve pattern is described as on the target service page; it is not new.
