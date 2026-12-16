# 07 Content Strategy

## Angle

Framework-neutral, QA-first: how to *prove* an indexer is correct under reorgs, duplicates, gaps, crashes and replays. Design is referenced (NFT architecture blog), recovery is referenced (DR page), monitoring is referenced (how-to). The article's core contribution is the test oracle (clean rebuild), the reproducible reorg test, and a 22-row matrix.

## Structure

1. Intro: symptoms users see; the indexer as the faulty layer; audience; EVM default and chain caveats
2. Why Blockchain Indexer Testing Matters
3. How a Blockchain Indexing Pipeline Works (component table; six stages; frameworks)
4. What Can Go Wrong (H3s: reorgs and removed logs; duplicates; missing events and gaps; out-of-order and partial processing; derived state drift; schema and ABI changes; side effects) + reorg diagram
5. A Testing Strategy (H3s: unit tests; idempotency with SQL; Anvil reorg simulation; parent-hash continuity; clean rebuild; replay and backfill; RPC fault injection; reconciliation; forks and real history) + harness diagram
6. Test Case Matrix (22 rows in four grouped tables)
7. Monitoring Indexer Health
8. Common Mistakes
9. Pre-Production Checklist (numbered, since the renderer does not support checkboxes)
10. When to Bring in a QA Team
11. FAQ (8)
12. CTA
13. Sources

## Matrix format

The brief asks for six fields per scenario. Seven-column tables are unreadable at the content width (tables have a 640px minimum and scroll on mobile), so each table has four columns with all six fields present: scenario + initial state | failure injected | expected behaviour and database state | how to verify, and the defect signal (bold "Defect:").
