# 02 — SERP and competitor research

Searches run 16 December 2026 (US web search). No keyword tool was available (the Ubersuggest connector is not authorized in this session), so no volumes, difficulty, CPC or rankings are given.

Queries:

1. loan tape data validation
2. private credit loan data reconciliation servicer administrator
3. loan tape data quality checks structured finance due diligence
4. loan servicing data validation checklist
5. Domain-restricted: S&P Global Ratings third-party due diligence data integrity; Arcesium private credit loan data reconciliation

## SERP observations

- **Query 1** is split between vendor help articles (dv01 Tape Cracker), a vendor explainer (Cascade), a staffing-firm article (KORE1), the Open Risk Manual wiki and many SEC EDGAR exhibits. The exhibits are Form ABS-15G due diligence reports with "data compare" and "tape compare" schedules.
- **Query 2** is vendor and administrator pages: Broadridge, S&P Global Market Intelligence (WSO), Alter Domus, FIS, BNY, plus KPMG and Arcesium.
- **Query 3** returns SEC exhibits, KPMG lender due diligence, the Bank of England data audit page, CBIZ, Cascade and KORE1.
- **Query 4** is mortgage-agency material: Fannie Mae, Freddie Mac, HUD and CSBS. That is a different, mortgage-servicing intent.
- **Domain-restricted results:** S&P's RMBS third-party review criteria (tape-to-file comparison of critical fields, sampling, tolerances; several pages archived). Arcesium blogs on private credit data quality and reconciliation.

Intent: educational and operational. Readers are diligence, operations and data teams. No result connects tape validation to tokenized structures or on-chain distribution.

## Pages read in full (5 attempted, 4 read)

| Page | Type | Audience | Covers | Missing |
|---|---|---|---|---|
| Broadridge, "How do private credit managers reconcile loan data across systems?" (no date; ~1,200 words) | Educational with commercial close | Private credit and CLO operations | What is reconciled against whom (administrator, agent bank, trustee); recalculating accruals, PIK and IRR; exception-based review; resolve breaks before NAV and investor reporting | Lineage, versioning, severity classes, tests, cross-period checks |
| Cascade, "Tape Cracking Explained" (16 Jan 2026; ~1,400 words) | Educational, vendor | ABL investors and diligence teams | Normalization, validation suite, Red/Orange/Yellow severity, health snapshots, collections vs amortization, vintage analysis | Example rules, lineage, approval workflow, cross-period method |
| KORE1, "Loan Tape Cleanup: What a Contract Data Team Ties Out" (17 Nov 2026; ~2,000 words; content read via summary only) | Educational, staffing | Private credit operations | Three-way tie-out (tape, servicing system, credit agreement as amended), field crosswalk, amendment index, break log, supersession | Tests, tolerances, versioning procedure |
| dv01 help, "Run data validation rules on your loan tape" (modified 12 Nov 2024; ~250 words) | Operational, product help | dv01 users | Formula rules, Pass/Fail, remove failing loans | Everything beyond the UI |
| Open Risk Manual, "Loan Tape" | — | — | HTTP 500; not read | — |

## Gap

None of the pages reviewed covers:

- data lineage as a list of things to keep;
- versioned, immutable validated packages;
- separating hard failures from warnings, with an approval workflow;
- a test matrix with expected results and evidence;
- how particular input errors reach particular waterfall outputs;
- the boundary between off-chain validation and on-chain distribution, including what a hash does and does not prove.

That combination is the article's angle.

## Primary sources used

- ECB AQR Phase 2 Manual (PDF read directly, chapter 2).
- 17 CFR 229.1111(h), 229.1122, 229.1125, 240.15Ga-2 and 240.17g-10 (govinfo XML read directly; eCFR links verified).
- Broadridge (read).
- S&P and Arcesium were reviewed through domain-restricted search results only, so neither is cited in the article.

No competitor wording was copied.
