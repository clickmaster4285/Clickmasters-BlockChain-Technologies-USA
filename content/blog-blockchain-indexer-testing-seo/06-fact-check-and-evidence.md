# 06 Fact Check and Evidence

All sources were fetched and read on 16 December 2026. Quotes are verbatim from the fetched pages.

| Claim in article | Source | Verified text |
|---|---|---|
| Log objects have a `removed` flag set on reorg | ethereum.org JSON-RPC API | "removed: TAG - true when the log was removed, due to a chain reorganization. false if its a valid log." |
| `logIndex` is a position in the block | ethereum.org JSON-RPC API | "logIndex: QUANTITY - integer of the log index position in the block" |
| Block parameter supports "safe" and "finalized" | ethereum.org JSON-RPC API | "String "safe" - for the latest safe head block String "finalized" - for the latest finalized block" |
| Finalized blocks cannot be reverted without mass slashing | ethereum.org Proof-of-stake | "Once a block is finalized, it cannot be reverted or changed without a majority slashing of stakers" |
| Subscriptions resend logs with removed: true; can emit same tx multiple times | Geth pub/sub docs | "previous sent logs that are on the old chain will be resent with the removed property set to true… a subscription can emit logs for the same transaction multiple times" |
| newHeads can emit multiple headers at one height; only last block when catching up | Geth pub/sub docs | "can emit multiple headers on the same height"; catching-up behaviour described on the same page |
| Subscriptions: current events only; removed on disconnect; not for no-miss use cases; 10k buffer | Geth pub/sub docs | "Notifications are sent for current events and not for past events. For use cases that cannot afford to miss any notifications, subscriptions are probably not the best option." Connection-coupled; 10,000-notification buffer |
| Graph Node stores entity versions to handle reorgs; Matchstick and linter in checklist; grafting republish; subgraph forking | The Graph best practices | "so that it can handle reorgs and serve Time Travel Queries"; checklist "Subgraph Linter and Matchstick unit tests pass" |
| POI is a digest of entity store transactions up to a block | The Graph indexing overview | "a cryptographic proof that an Indexer has correctly indexed a subgraph deployment up to a given block… digest of all entity store transactions" |
| Envio rolls back by default; depth 200 most chains, 0 on Arbitrum and OP Mainnet; side effects not rolled back | Envio reorgs support | "It's on by default ( rollback_on_reorg: true )… That's 200 on most chains and 0 on Arbitrum and OP Mainnet… Side effects outside the database, such as calls to external APIs, are not rolled back" |
| Envio test indexer has rollback off | Envio testing docs | "Reorg rollbacks are off in the test indexer." |
| JSON-RPC responses do not prove completeness; filtered eth_getLogs cannot be checked against receipts root | Envio, Nodes Silently Miss Events (7 Sep 2026) | "A JSON-RPC response does not carry proof of its own completeness… A filtered eth_getLogs response cannot be checked this way" |
| Block number is not unique across branches; idempotent writes; recompute derived state | Allium reorgs guide | "A block number is not a unique identifier across branches. A block hash is." "A balance derived by summing transfers self-corrects…" |
| Empty list for missing block near head; logsBloom check | MetaMask Help Center, fetching block ranges | "return an empty list when the block is missing… checking the returned logsBloom value. If it is 0x000… then that block does not have any logs" |
| anvil_reorg(depth, tx_block_pairs); rolls back to height − depth, mines replacement blocks with different hashes; anvil_rollback exists; tx offset must be < depth | Foundry source: crates/anvil/core/src/eth/mod.rs, core/src/types.rs, anvil/src/eth/api.rs | `#[serde(rename = "anvil_reorg")] Reorg(ReorgOptions)`; `depth`, `tx_block_pairs`; "Block number … must not exceed (depth-1)"; `anvil_rollback` |
| `cast rpc` parses each param as JSON (no --raw needed for the example) | Foundry source: crates/cast/src/cmd/rpc.rs | "Arguments that are not valid JSON … are passed as strings" |
| CometBFT finality deterministic once committed | Site's own Cosmos SDK page | "Deterministic, as soon as a block is committed" |

## Not claimed

- No search volumes, rankings, traffic or client results.
- No reorg frequencies or depths on mainnet.
- Matrix scenarios are test designs, not results; the article says examples are hypothetical.
- Code is illustrative and labelled with its chain or tool; it was not executed in this task.
