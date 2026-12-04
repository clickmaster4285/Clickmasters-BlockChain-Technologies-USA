# 01 — Page Audit: /case-studies/case-study-token-launch-dao-governance

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "Protocol Token Launch: $12M Raised, 3,400 Holders, Governance Live in 6 Months" (no title override; ~95 chars with suffix) |
| Meta description | Built from the excerpt, which states "18-month team vesting, 4-year emission schedule" — both contradict the body (see 06) |
| Length | About 315 words: summary, tokenomics paragraph, governance line, stress-test paragraph, 6-row results table, cost line |
| Structure | Allocation and community split given as run-on text; no tables for allocation; "Governance:" and "Stress Test Finding:" rendered as fragment headings |
| Image | Generated 4K cover and OG image exist; no diagrams |
| Schema | No FAQPage (no FAQs in data) |
| Accuracy | Title says "Governance Live in 6 Months"; body says governance live 90 days post-launch. "$12M raised" leads the title but is the client's own pre-token private round, not a launch result |

## 2. Problems

1. Internal contradictions (vesting, emission, governance timing, see 06).
2. Leads with a figure ($12M) that is not an outcome of the work.
3. No public context (airdrop sell-off research, governance standards), no internal links, no FAQs.

## 3. Decision

Rebuild as a content page in the case-file layout: client and goal, tokenomics (allocation and community tables), sell-pressure stress test (mitigation table), governance contracts (table, H3 airdrop/DAO interface, audit), results, lessons, 6 FAQs, 3 diagrams. Conflicting figures dropped in favor of the body values and flagged.
