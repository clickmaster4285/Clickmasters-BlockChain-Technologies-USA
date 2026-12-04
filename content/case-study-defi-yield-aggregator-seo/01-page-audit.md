# 01 — Page Audit: /case-studies/case-study-defi-yield-aggregator

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "DeFi Yield Aggregator: $28M TVL in 6 Months, Zero Security Incidents" (no title override; ~70 chars with suffix) |
| Meta description | Built from the excerpt (no override) |
| Length | About 340 words: summary, "Technical Challenge", "Critical Audit Finding", a 5-row results table, cost line |
| Structure | 3 H2s; the finding explained in one paragraph; no client context, testing, lessons or FAQs |
| Image | Generated 4K cover and OG image exist; no diagrams |
| Schema | No FAQPage (no FAQs in data) |
| Sidebar fields | "Project cost: $148,000. Timeline: 18 weeks." matches the regex loosely but not the bolded template phrases |
| Accuracy | Describes the exploit as repeated calls "in the same block" before a state update, which in the EVM needs re-entry or a deferred update to be possible (see 06); strategy names include "Curve 3pool" on Arbitrum (see 06) |

## 2. Problems

1. Thin; the most interesting part (the finding) gets one paragraph and no diagram.
2. No public context on aggregator attacks; no internal links; no FAQs.
3. Title over 60 characters with suffix.

## 3. Decision

Rebuild as a content page in the case-file layout: client and goal, how the aggregator works (table, sourced attack context), the critical finding (steps), the fix (table), technical implementation, results, lessons, 6 FAQs, 3 diagrams.
