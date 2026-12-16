# 07 Content Strategy

## Angle

Engineering, not tax advice: how to link two legs of a cross-chain movement with evidence, keep cost basis intact, and prove the system works. Every tax treatment is left to the customer's advisers and applied by configuration.

## Structure

1. Intro (problem, audience, not tax advice)
2. Why Cross-Chain Transfer Reconciliation Matters
3. Not Every Cross-Chain Movement Is the Same Event (table)
4. Why Bridge Transactions Are Difficult to Match (H3s: hashes; token address and symbol; fees; delayed or failed destination)
5. How Cross-Chain Crypto Transfer Matching Works (H3s: data collection table; protocol identifiers table; assets and amounts; status and finality) + matching-flow diagram
5b. Matching Decisions and Confidence Levels (decision table and illustrative code; split out so the section stays under the mobile reveal limit)
6. Fees, Amount Differences and Token Precision (integer worked example)
7. How to Handle Wrapped Tokens and Token Migrations
8. Failed, Delayed and Partial Bridge Transactions
9. Preserving Cost Basis Across Cross-Chain Transfers (provenance table, damage from wrong matches)
10. Common Cross-Chain Reconciliation Errors
11. Test Matrix: Matching and Identity (cases 1–10)
12. Test Matrix: Ordering, Failures and Provenance (cases 11–20)
13. Audit Trails and Monitoring
14. Pre-Production Checklist (numbered; the renderer has no checkboxes)
15. Where ClickMasters Fits
16. FAQ (8)
17. CTA
18. Sources

## Format notes

- The test matrix has the seven fields the brief asks for, merged into four columns (case and setup | simulated condition | expected decision, ledger and basis provenance | validation and failure condition) so tables stay readable.
- The matrix is split across two H2s, and the long matching section is kept under the mobile ScrollReveal limit (see 10-quality-review.md for measured heights).
