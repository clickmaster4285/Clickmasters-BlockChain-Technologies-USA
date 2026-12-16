# 03 Keyword Research

No keyword tool was available (the Ubersuggest connector needs authorization in claude.ai connector settings), so no search volumes or difficulty scores are given. Keywords were chosen from SERP review, the terms competitor docs use, and the service page's vocabulary.

## Primary

- **blockchain indexer testing**

## Secondary

- blockchain reorg handling / chain reorganization indexer
- blockchain event replay
- idempotent event processing
- blockchain data consistency / on-chain data consistency
- blockchain event indexing
- removed logs (eth_subscribe logs removed)
- indexer backfill / checkpoint recovery

## Long tail (FAQ and H3 coverage)

- what is blockchain indexer testing
- how to test reorg handling in an indexer
- why block number is not enough to identify indexed data
- are websocket subscriptions reliable for indexing
- how to check indexed data against the blockchain
- do cosmos sdk chains need reorg testing
- anvil_reorg test

## Placement

| Keyword | Placement |
|---|---|
| blockchain indexer testing | Title, H1 (as "Test Blockchain Indexers"), intro, H2 "Why Blockchain Indexer Testing Matters", FAQ, meta |
| reorgs / reorg handling | Title, H1, H3, matrix group, FAQ |
| event replay | H1, testing H3, matrix |
| data consistency | H1, hero, reconciliation H3 |
| idempotent event processing | H3, FAQ |

The service page's own keyword ("blockchain testing services") is not targeted here, to avoid competing with it.
