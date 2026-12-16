# 02 Competitor and SERP Research

SERP review for "blockchain indexer testing", "blockchain reorg handling indexer", "idempotent event processing blockchain" and related queries (web search, December 2026). No rank-tracking or keyword tool was available, so this is qualitative.

## What ranks

| Source | Type | What it covers | Gap we can fill |
|---|---|---|---|
| Envio docs: Reorgs support; Testing; blog "Nodes Silently Miss Events" | Framework docs, vendor blog | Automatic rollback, max_reorg_depth defaults per chain, test indexer has rollbacks off, incomplete eth_getLogs | Framework-specific; no cross-framework test plan |
| Allium: Reorgs guide | Data vendor docs | Store block hash, idempotent writes, recompute derived state, confirmation threshold by exposure | Design rules, no test cases |
| Moralis Streams: Re-org handling; Ordering and idempotency | Vendor docs | confirmed true/false webhooks, invalidated events | Product-specific |
| rindexer (DeepWiki pages) | Open-source indexer internals | Reorg safety, e2e tests using Anvil reorgs | Internal to one tool |
| The Graph docs | Framework docs | Entity versions for reorgs, Matchstick, grafting, POI | Subgraph-only |
| Geth pub/sub docs, ethereum.org WebSockets tutorial | Protocol docs | removed logs, multiple headers per height, subscriptions not for no-miss use cases | Not about testing |
| MetaMask/Infura: fetching block ranges | Provider help | Empty vs missing block near head, logsBloom check | Narrow |
| StreamingFast reorg explainer | Vendor blog | What a reorg is | Conceptual |

## Observations

- Results are documentation and vendor pages. None gives a framework-neutral **test matrix** with expected database state and defect signals.
- Competitors describe what their product does on a reorg. Few explain how to *prove* an indexer handles one.
- Opportunity: a QA-focused, framework-neutral guide with a reproducible reorg test (Anvil), a clean-rebuild oracle, fault injection and a 20+ row matrix.
