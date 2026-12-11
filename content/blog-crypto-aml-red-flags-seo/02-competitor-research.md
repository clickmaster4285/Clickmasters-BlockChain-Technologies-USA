# 02 — Competitor research

Collected 11 December 2026. Full tables in `docs/aml-blog-keyword-research-2026-12-11.md` §9–10.

## SERP make-up (15 searches)

"crypto AML red flags" and close variants return regulator documents (FATF red flag handout PDF, FinCEN 2019 advisory PDF, AUSTRAC indicator list), Elliptic's October 2020 blog plus machine-generated Elliptic "corpus" pages, law and advisory firms, and vendor glossaries (SEON, TRM, Sumsub, Scorechain). Monitoring-rule queries are led by Sumsub, SEON, TRM and Chainlink.

## Pages read in full

| Page | Date | Words | Strength | Gap |
|---|---|---|---|---|
| TRM Labs — build a crypto transaction monitoring program | Jul 2026, mod. Nov 2026 | ~3,000 | Investigation workflow, tuning, typologies (peel chains, bridges, direct vs indirect exposure) | No numeric or structural rule design, no FATF/FinCEN mapping, no MSB SAR rule |
| Sumsub — AML transaction monitoring rules | Oct 2026, mod. Nov 2026 | ~3,000–3,500 | Rule calibration, back-testing, segmentation | Fiat-centric: no mixer, hop, bridge or unhosted-wallet rules; bank SAR rule only |
| SEON — crypto transaction monitoring | Apr 2026 | ~2,000 | Names crypto typologies and data inputs | No rule logic; marketing-heavy |
| Chainlink — crypto transaction monitoring | Feb 2026 | ~1,000 | Hop-count example | No AML review or SAR content |
| Elliptic — FATF crypto red flags report | Oct 2020 | ~1,700 | Explains FATF lessons | Six years old; product-led; no detection logic |

## Gaps this article fills

1. Each FATF/FinCEN red flag mapped to data, detection logic and first review question (six category tables).
2. Rule anatomy with a worked, testable example and no invented thresholds.
3. The data sources each flag needs and where gaps occur.
4. The US MSB SAR rule (31 CFR 1022.320: $2,000, 30 days, no extension, five years, confidentiality), which none of the five covers.
5. Post-2020 changes (pig butchering alert, Tornado Cash delisting, R.16 revision, GENIUS Act, FinCEN withdrawals, MEXC order).
6. The victim side of red flags (scams), which competitors treat only as laundering.

## Phrases taken into headings and FAQs

"red flags of money laundering in cryptocurrency", "how do crypto exchanges detect money laundering", "transaction monitoring rules", "wallet screening vs transaction monitoring", "chain-hopping", "peel chain", "reduce false positives", "OFAC crypto address".
