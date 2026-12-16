# 07 Content Strategy

## Angle

Framework-neutral, QA-first: how to *prove* an indexer is correct under reorgs, duplicates, gaps, crashes and replays. Design is referenced (NFT architecture blog), recovery is referenced (DR page), monitoring is referenced (how-to). The article's core contribution is the test oracle (clean rebuild), the reproducible reorg test, and a 22-row matrix.

## Structure

1. Intro: symptoms users see; the indexer as the faulty layer; audience; EVM default and chain caveats
2. Why Blockchain Indexer Testing Matters
3. How a Blockchain Indexing Pipeline Works (component table; six stages; frameworks)
4. What Can Go Wrong (H3s: reorgs and removed logs; duplicates; missing events and gaps) + reorg diagram
5. Ordering, Drift and Side-Effect Failures (H3s: out-of-order and partial processing; derived state drift; schema and ABI changes; side effects)
6. A Testing Strategy (H3s: unit tests; idempotency with SQL; Anvil reorg simulation) + harness diagram
7. Proving Indexer Correctness (H3s: parent-hash continuity; clean rebuild)
8. Testing Replay, Fault Injection and Live Reconciliation (H3s: replay and backfill; RPC fault injection; reconciliation; forks and real history)
9. Test Case Matrix (22 rows in four grouped tables)
10. Monitoring Indexer Health
11. Common Mistakes
12. Pre-Production Checklist (numbered, since the renderer does not support checkboxes)
13. When to Bring in a QA Team
14. FAQ (8)
15. CTA
16. Sources

## Matrix format

The brief asks for six fields per scenario. Seven-column tables are unreadable at the content width (tables have a 640px minimum and scroll on mobile), so each table has four columns with all six fields present: scenario + initial state | failure injected | expected behaviour and database state | how to verify, and the defect signal (bold "Defect:").

## Why the failure and strategy sections are split

The site's ScrollReveal wrapper (components/content-page/ScrollReveal.tsx) reveals a section only when 12% of its height is in view. On a 390×844 phone, a section taller than about 7,000px can never reach that, so it stays invisible. The first draft had a 10,247px "Testing Strategy" section and a 6,259px failures section (measured in the browser at 390px). Both were split into shorter H2 sections so every section can reveal, including on smaller phones (667px tall, about a 5,500px limit).
