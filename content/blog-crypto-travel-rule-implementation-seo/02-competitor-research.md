# 02 — SERP and competitor research

Searches run 16 December 2026 with a US web search tool. No keyword volume tool was available (the Ubersuggest connector is not authorised in this session), so no volumes, difficulty, CPC or rankings are given.

Queries:

1. crypto travel rule implementation guide exchanges
2. crypto travel rule compliance VASP originator beneficiary information
3. travel rule messaging protocols TRISA TRP IVMS101 interoperability
4. unhosted wallet travel rule requirements self-hosted wallet EU TFR verification
5. FinCEN withdraws proposed rule threshold funds transfers travel rule $250 November 2026

## SERP observations

- Queries 1–2 are dominated by vendor guides (Elliptic, Sumsub, Notabene, TRM Labs, Liminal, Trulioo, Scorechain), exchange learning pages (Binance Academy) and regulator guidance notes (Jersey FSC, Isle of Man FSA, Cayman CIMA, Malta FIAU, EBA).
- Query 3 is vendor protocol explainers (Notabene, Sumsub, Shufti Pro, Elliptic, Spark glossary).
- Query 4 is vendor and law-firm EU explainers plus the EBA guidelines.
- Query 5 is news coverage (Bitcoin Magazine, Unchained, crypto.news, others) of the 9 November 2026 withdrawal.

## Pages read in full (6 attempted, 4 read)

| Page | Audience | Covers | Main gap |
|---|---|---|---|
| TRM Labs, "What you need to know about implementing the Travel Rule" (2022, modified Nov 2026, ~2,000 words) | Compliance, general | Timeline, sunrise issue, originator/beneficiary fields, regulator views | Regulatory primer; no operational flow, no architecture, no testing; timeline stops in 2022 |
| Liminal, "How Crypto Exchanges Implement Travel Rule Compliance at Scale" (Sep 2026, ~1,900 words) | Compliance, infrastructure | Counterparty ID, sunrise, unhosted wallets, protocol fragmentation, audit trail, jurisdiction thresholds | Vendor framing; no API-level detail (retries, idempotency, timeouts); no tests |
| Sumsub, "Crypto Travel Rule Explained" (Jul 2026, updated Nov 2026) | Compliance | Per-role duties, thresholds, fields, regional table, June 2025 R.16 changes | Regulatory overview, no system design |
| Notabene, "10 Interoperability Tips for VASPs" (Dec 2021) | Compliance buying software | Protocols, IVMS101, "messaging is not full compliance" | Dated; protocol survey only |
| Elliptic travel-rule-compliance page | — | — | 404 |
| Cointelegraph learn page | — | — | 404 |

## Gap

No result reviewed treats the Travel Rule as a software problem: transfer state machine, policy engine separated from messaging adapters, idempotency and retries, failure routing, record-to-transaction reconciliation, and a test plan. Most pages are written for compliance officers comparing vendors. Several still describe the US $250 proposal as pending or describe outdated timelines.

## Primary sources used

FATF (topic page, 2021 updated guidance, June 2025 best practices and R.16 update, July 2026 seventh targeted update), 31 CFR 1010.410 and 1010.430 (govinfo XML), FinCEN FIN-2019-G001 (PDF), Federal Register notices 2026-22809 and 2026-20430 (Federal Register API), Regulation (EU) 2023/1113 (EUR-Lex), EBA/GL/2024/11 (PDF), interVASP, trisa.dev, OpenVASP GitLab.

No wording was copied from competitors.
