# 02 — Competitor Research

**Researched:** 8 December 2026 with a web search tool (US results). No keyword or rank-tracking tool was available (the Ubersuggest connector needs authorization in claude.ai connector settings), so SERP make-up is from search results, not verified Google positions.

## Queries checked

| Query | What ranks | Intent |
|---|---|---|
| pharmaceutical blockchain development DSCSA | PMC papers on the UCLA/LedgerDomain pilot, FDA pilot slide decks and reports (fda.gov/media), IBM pilot PDF and blog, Pharmaceutical Commerce (2017–2019), National Law Review, Citeline | Informational; pilot-era material; no current development-service page in the top results |
| blockchain for pharmaceutical companies | PMC systematic review (2022), TUM Blockchain research page, arXiv surveys, IBM PDFs, California GovOps report (2020), Fortune (2017) | Informational/academic; dated |
| DSCSA blockchain saleable returns verification ledger EPCIS | PMC (XATP on Hyperledger Fabric), FDA pilot reports, casrai.org guide, a USPTO patent, IBM PDF | Investigational/academic; no vendor page |

Serialization and VRS vendors (for example TraceLink, whose VRS and saleable-returns material appeared in the VRS search for file 06) rank for operational DSCSA queries; they sell EPCIS exchange and verification routing, not ledgers.

## Pages scored (editorial rubric, file 10 §3)

| Page type | Typical strengths | Typical gaps | Score |
|---|---|---|---|
| FDA pilot reports and slide decks | Primary source; honest findings | 2019–2020; not a service; no post-2023 dates | 40–50 |
| Academic papers (PMC, arXiv) | Depth on architectures (Fabric, verification certificates) | No buyer guidance, no cost, no current exemption dates | 35–45 |
| IBM / consultancy pilot PDFs | Named partners, measurable pilot claims ("16 weeks to two seconds") | Marketing framing; pilot-era; no exemption timeline | 30–38 |
| Serialization / VRS vendor pages | Current DSCSA operations, EPCIS and VRS detail | Not about ledgers; single-vendor answer | 38–45 |
| Dev-shop "blockchain in pharma" pages | Use-case lists (counterfeits, cold chain, trials) | "Immutable = compliant", unsourced savings, no EPCIS, no 2024–2026 dates | 20–30 |

**Typical competitor ≈ 36/100. Best competitor ≈ 50** (FDA's own pilot report, carried by publisher trust).

## Gaps no competitor covers on one page

1. The full DSCSA timeline through FDA's 6 August 2026 small-dispenser extension to 27 November 2027 (most pages still show 2023 or 2024 dates).
2. FDA's September 2023 final guidance recommending EPCIS, and an honest "EPCIS first, ledger only if…" test.
3. Section 582(g)(1)(A)–(F) restated as design requirements, including saleable returns linking and the 1-business-day / 48-hour response.
4. 3PLs are trading partners but outside section 582 product tracing (FDA, Aug 2026).
5. ALCOA attribute-by-attribute: what a ledger does and does not contribute (correcting the "immutable = data integrity" claim common to dev-shop pages, including the legacy version of this page).
6. Clinical trial supply records (21 CFR 312.57, 312.62) separated from trial data integrity.
7. Platform note: Amazon Managed Blockchain closed to new customers on 29 October 2026.

## Price quotes seen

No competitor ledger page publishes development prices. This page uses only rows from the site's enterprise cost guide, labelled as starting points.
