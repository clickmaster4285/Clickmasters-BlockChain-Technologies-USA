# 01 — Page Audit: /case-studies/case-study-manufacturing-supply-chain-blockchain

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "Auto Parts Supply Chain Case Study \| Clickmasters" (override); data title says "90% Audit Cost Reduction" |
| Meta description | Excerpt: "A US automotive parts manufacturer deployed Hyperledger Fabric with 22 suppliers. Traceability: 3-5 days → 5 seconds. Audit cost: $84,000 → $12,000." |
| Length | About 330 words: problem, architecture, data list, 5-row results table, one savings line |
| Structure | 3 H2s; no explanation of why automakers have nodes, privacy between suppliers, onboarding or lessons |
| Math | "90% audit cost reduction" in the title; the table gives $84,000 → $12,000 = 85.7% |
| Schema | No FAQPage (no FAQs) |
| Notice | "Illustrative case study … not verified client results" (company says the studies are real; kept pending written confirmation) |
| Internal links | None in the body |

## 2. Problems

1. Thin; no FAQs; no internal links; no diagrams.
2. Title percentage does not match the table.
3. $252,000 annual saving given without a breakdown (audit saving is $72,000).
4. "No sensitive price/volume data" conflicts with lot quantities recorded on-chain.

## 3. Decision

Rebuild as a content page in the case-file layout: problem (2022 recall and SLA penalty), architecture with H3s (data, automaker nodes, privacy, onboarding), 12-month results with cost and payback, lessons, 6 FAQs, 2 diagrams. Use 86%.
