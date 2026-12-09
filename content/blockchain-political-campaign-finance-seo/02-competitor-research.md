# 02 — Competitor Research

**Queries checked (9 December 2026):** "blockchain political campaign finance", "accept crypto donations political campaign PAC compliance platform FEC", "campaign finance compliance software contribution limits aggregation crypto contributions". No rank-tracking or volume tool was connected; results come from web search result sets.

## Who ranks

| Result type | Examples | Typical quality (rubric in file 10) |
|---|---|---|
| Regulators | FEC AO 2014-02 page and PDF, FEC "Bitcoin contributions" and "Liquidating bitcoins" guidance, FEC AO 2014-02 news update; California FPPC cryptocurrency fact sheet and 2022 staff memo | ~55. Authoritative and dated, but rules only: no system design, no aggregation or screening guidance |
| Law-firm alerts | Akin Gump "Developments in Cryptocurrency Contributions in Federal and State Elections", Holtzman Vogel / JD Supra "Cryptocurrency Contributions to Political Committees: An Analysis of State Regulatory Approaches", Wiley newsletter | ~50. Accurate summaries at their date; several are years old; no engineering angle |
| News and policy | PBS NewsHour ("digital currencies flow into political campaigns but state regulations vary widely"), International IDEA "Cryptocurrencies and Political Finance", MultiState state survey | ~40. Context, state counts that vary by source and date; partisan examples in news coverage |
| Blockchain analytics vendors | TRM Labs "Crypto and Campaign Finance Rules"; Elliptic auto-generated "corpus" pages per election | ~35. Screening-focused, marketing-led; the Elliptic pages are template content |
| Political tech blogs | Higher Ground Labs "Campaign cryptocurrency donations: FAQs, flags & the FEC" | ~40. Practical but undated in places and tied to one side of politics |
| Low-quality AI content | e.g. sparkco.ai "campaign finance loophole exploitation" | ~15. Contains a false claim that the FEC "prohibited crypto donations during the 2018 election cycle" |
| Academic | arXiv "Reconnecting Citizens to Politics via Blockchain" (proposal for a separate campaign currency) | ~30. Proposal, not practice |

## Gaps no competitor covers

1. **The federal rules as system requirements**, each with what the software must do (identification before address, value at receipt, aggregation, review deadlines of 10/30/60 days, 48-hour notices, retention).
2. **The $100 misreading of AO 2014-02:** the cap was the requester's proposal, not an FEC limit.
3. **Liquidation detail:** a known buyer of the committee's bitcoin becomes a contributor; an exchange sale to an unknown buyer does not (FEC liquidation guidance).
4. **Aggregation across channels** (card, check, processor, several wallets) as a data problem: one contributor, wallets as evidence, thresholds that act.
5. **Payment processor route under 11 CFR 102.8(d)** and California's stricter processor model, side by side.
6. **What not to put on-chain** and why a public ledger of contributions over-discloses.
7. **Strictly nonpartisan** treatment: most news examples name candidates or parties; this page names none.

## Positioning that follows

A nonpartisan engineering page for the people who run contribution intake: treasurers, compliance leads and the vendors that serve committees. Rules are dated inputs owned by the treasurer and counsel; the page spends its depth on the six-step crypto flow, aggregation, source checks and reporting, and says plainly that most committees need a processor and good compliance software, not a blockchain.

## Sources

- https://www.fec.gov/data/legal/advisory-opinions/2014-02/
- https://www.fec.gov/help-candidates-and-committees/filing-reports/bitcoin-contributions/
- https://www.fec.gov/help-candidates-and-committees/filing-reports/liquidating-bitcoins/
- https://www.fppc.ca.gov/siteassets/documents/tad/fact_sheets/campaigns_committees/cryptocurrency_fact_sheet_final.pdf
- https://www.akingump.com/en/insights/alerts/developments-in-cryptocurrency-contributions-in-federal-and-state-elections
- https://www.holtzmanvogel.com/news-insights/cryptocurrency-contributions-to-political-committees-an-analysis-of-state-regulatory-approaches
- https://www.pbs.org/newshour/politics/digital-currencies-flow-into-political-campaigns-but-state-regulations-vary-widely
- https://www.idea.int/publications/catalogue/cryptocurrencies-and-political-finance
- https://www.multistate.us/insider/2026/10/5/how-states-regulate-cryptocurrency-campaign-donations
- https://www.trmlabs.com/resources/blog/crypto-and-campaign-finance
- https://highergroundlabs.com/campaign-cryptocurrency-donations-faqs-flags-the-fec/
- https://arxiv.org/pdf/2509.16274
- https://sparkco.ai/blog/campaign-finance-loophole-exploitation-cryptocurrency-donations (cited as an example of an error only)
