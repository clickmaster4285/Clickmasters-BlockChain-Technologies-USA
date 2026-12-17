# How to Test Blockchain Indexers: Reorgs, Event Replay and On-Chain Data Consistency

A wallet shows a deposit that never happened. A marketplace lists an NFT under an owner who sold it an hour ago. A rewards dashboard pays out twice for one stake. In each case the smart contract did exactly what it was written to do. The fault sits in the off-chain indexer that turns blockchain events into the rows an application actually reads.

Indexers are easy to build and hard to make correct. The happy path, where events arrive once, in order, on a chain that never changes its mind, passes every demo. Production brings chain reorganisations, dropped WebSocket connections, RPC providers that return incomplete results, crashes halfway through a batch and replays that write the same event twice. This guide covers how to test for those conditions before users find them.

It is written for backend engineers, Web3 developers, QA engineers and technical founders who run an indexer, whether custom code, a subgraph or a hosted indexing framework. Examples use EVM chains (Ethereum JSON-RPC, Foundry's Anvil, PostgreSQL) unless stated otherwise, and the scenarios are hypothetical. Other chains handle finality differently, and that is called out where it matters.

## Why Blockchain Indexer Testing Matters

Smart contracts are tested heavily because bugs in them are expensive and permanent. The indexer gets less attention because it feels like plumbing: read logs, decode them, write rows. Yet for most users the indexer *is* the application. Balances, order books, NFT ownership, transaction history, leaderboards and many alerts are served from the indexer's database, not read from the chain on every request.

When the indexer is wrong, the chain is still right, and that makes indexer bugs unusually hard to notice:

- **No transaction fails.** A missed event produces no error on-chain. The database is simply missing a row.
- **The data looks plausible.** A duplicated transfer produces a balance that is a believable number, just the wrong one.
- **Errors compound.** A running total built on one bad row stays wrong until someone rebuilds it.
- **The bug may only appear under conditions that are rare in development**: a reorg, a provider outage, a restart at the wrong moment.

Our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) work treats the indexer as part of the system under test, alongside contracts and the front end. This article explains what that testing looks like for the indexing layer specifically.

## How a Blockchain Indexing Pipeline Works

It helps to separate the indexer from the pieces around it, because each fails differently:

| Component | What it does | What it is not |
|---|---|---|
| **Node** | Runs the chain's client software, follows consensus and stores blocks, state and receipts | Not a query database for your application's domain objects |
| **RPC endpoint** | Exposes the node over JSON-RPC or WebSocket, often behind a provider's load balancer | Not a guarantee of complete or consistent answers across calls |
| **Smart contract** | Executes logic and emits events (logs) recorded in transaction receipts | Not queryable by "all transfers for this user" without scanning history |
| **Indexer** | Reads blocks and logs, decodes them, applies business rules and writes structured data | Not the source of truth; it is a derived copy of chain data |
| **Database and API** | Stores the indexer's output and serves it to apps and dashboards | Not self-correcting; it holds whatever the indexer wrote |
| **Dashboard or app** | Presents the data to users | Not able to tell good data from bad |

A typical EVM indexing pipeline runs in these stages:

1. **Head tracking.** Learn the latest block, from a `newHeads` subscription, polling `eth_blockNumber`, or a provider stream.
2. **Fetching.** Request logs for a block range with `eth_getLogs`, receive them from a `logs` subscription, or read whole blocks and receipts.
3. **Decoding.** Match each log's topics to an ABI event and decode its fields.
4. **Transformation.** Apply domain rules: a `Transfer` changes two balances, an `OrderFilled` closes an order.
5. **Persistence.** Write entities and update a checkpoint that records how far the indexer has processed.
6. **Serving.** Expose the data through an API, GraphQL endpoint or direct queries.

Frameworks hide some of this. The Graph's Graph Node runs your subgraph's mappings over event sources and, according to [The Graph's best-practices guide](https://thegraph.com/docs/en/subgraphs/best-practices/overview/), stores entity versions in PostgreSQL so that it can handle reorgs. Envio's HyperIndex [rolls back indexed data on reorgs](https://docs.envio.dev/docs/HyperIndex/reorgs-support) by default. Using a framework moves some failure modes from your code into the framework's configuration, but it does not remove the need to test them. You still own the handlers, the schema, the configuration and anything that happens outside the framework's database.

We cover where indexers sit in the wider architecture in our [NFT marketplace architecture](/blogs/nft-marketplace-architecture) guide, including indexer design principles. This article is about verifying that a design actually behaves as intended.

## What Can Go Wrong in a Blockchain Indexer

### Chain reorganisations and removed logs

A chain reorganisation (reorg) happens when the network's view of recent blocks changes: blocks the indexer already processed are replaced by different blocks at the same heights. Events in the replaced blocks may disappear, move to a different block, or appear in a different order.

On Ethereum JSON-RPC, a log object includes a `removed` flag that the [JSON-RPC specification on ethereum.org](https://ethereum.org/en/developers/docs/apis/json-rpc/) describes as "true when the log was removed, due to a chain reorganization". The [Geth pub/sub documentation](https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub) states that on a reorg, logs on the old chain are resent with `removed: true`, logs from the new chain are emitted, and "a subscription can emit logs for the same transaction multiple times". For `newHeads`, the same page notes that during a reorg the subscription "can emit multiple headers on the same height".

The key consequence for testing: **a block number is not a unique identifier for a block.** Two different blocks can share a number on two branches. As [Allium's reorg guide](https://docs.allium.so/guides/reorgs) puts it, a block number "is not a unique identifier across branches. A block hash is." An indexer that keys data by block number alone cannot tell which branch a row came from.

How deep a reorg can be depends on the chain:

- **Ethereum (proof of stake)** has a "finalized" checkpoint. [ethereum.org's proof-of-stake page](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) explains that a finalized block "cannot be reverted or changed without a majority slashing of stakers". The JSON-RPC block parameter accepts `"safe"` and `"finalized"` tags alongside `"latest"`, so an indexer can choose which head it trusts.
- **CometBFT-based chains (Cosmos SDK)** have deterministic finality once a block is committed, which is one reason indexers on a [Cosmos SDK appchain](/services/cosmos-sdk-appchain-development) usually do not need reorg rollback in the Ethereum sense. They still need replay, gap and idempotency tests.
- **Layer-2 networks and other chains** each have their own rules. Envio's defaults, for example, set a reorg-handling depth of 200 blocks on most chains and 0 on Arbitrum and OP Mainnet. Treat any depth as a per-chain configuration to verify, not a universal number.

### Duplicate events

Duplicates come from many directions: a subscription resending logs during a reorg, a client that reconnects and re-requests the last range, a backfill that overlaps the live stream, a retry after a timeout where the first request actually succeeded, or a process restarted before its checkpoint was saved. If the write path is not idempotent, every one of these becomes a double-counted transfer.

### Missing events and block gaps

An indexer can silently skip data:

- **WebSocket subscriptions are not a complete delivery mechanism.** The Geth documentation says notifications "are sent for current events and not for past events", that subscriptions are removed when the connection closes, and that "for use cases that cannot afford to miss any notifications, subscriptions are probably not the best option". It also notes that a slow client's buffer is capped (10,000 notifications in Geth's implementation), after which the connection is closed.
- **`newHeads` can skip blocks.** Geth notes that when a node is catching up, only the last block of a batch may be emitted, so the indexer must not assume every height arrives as a notification.
- **Responses near the chain head can be incomplete.** The [MetaMask and Infura guide to fetching block ranges](https://support.metamask.io/develop/building-with-infura/general-knowledge/fetching-block-ranges/) explains that clients commonly return an empty list for a block they do not have yet, which is indistinguishable from "no logs", and suggests checking the block's `logsBloom` to see whether it can contain logs at all.
- **Nodes can return well-formed but incomplete results.** Envio's write-up [Nodes Silently Miss Events](https://docs.envio.dev/blog/nodes-silently-miss-events) points out that a JSON-RPC response "does not carry proof of its own completeness" and that a filtered `eth_getLogs` response cannot be verified against the block's receipts root. Verifying completeness requires the full block's receipts.
- **Provider limits.** Many providers cap the block range or result size of `eth_getLogs`. An indexer that ignores the error, or truncates silently, loses data.

## Ordering, Drift and Side-Effect Failures

Reorgs, duplicates and gaps are about which events reach the indexer. The next group of failures happens after the events arrive: in the order they are applied, in the state derived from them, and in what the indexer does with them.

### Out-of-order and partial processing

Events that depend on each other must be applied in chain order: block number, then transaction index, then log index. Parallel fetching, multiple workers or a message queue between fetcher and writer can reorder them. Separately, a crash after writing half of a block's events but before saving the checkpoint leaves the database in a state that never existed on-chain.

### Derived state drift

Balances, totals and counters derived from events are the most fragile data in an indexer. Allium's guide recommends recomputing derived state rather than incrementing it: "A balance derived by summing transfers self-corrects when a transfer is removed. A balance stored as a running counter does not." If your schema keeps running counters for performance, testing has to prove that rollback and replay keep them right.

### Schema, ABI and handler changes

Contracts get upgraded, new events are added and handlers are fixed. A changed handler applied only to new blocks leaves old rows computed by the old logic. A proxy upgrade that changes an event signature can make the decoder skip events without an error. These are re-index and migration problems, and they are testable.

### Side effects outside the database

A rollback can delete rows, but it cannot unsend a webhook, an email or a push notification. Envio's documentation says plainly that "side effects outside the database, such as calls to external APIs, are not rolled back". Anything the indexer triggers in the outside world needs its own rule for unconfirmed data.

## A Testing Strategy for Blockchain Indexers

No single technique covers an indexer. The layers below build on each other, from fast and isolated to slow and realistic.

### Unit-test event handlers with fixed inputs

Feed each handler hand-built or recorded log objects and assert the entities it writes. This is where you cover decoding, edge-case values (zero amounts, maximum `uint256`, self-transfers, mint and burn addresses) and business rules. For subgraphs, The Graph's best-practices checklist includes passing the Subgraph Linter and Matchstick unit tests before deployment. Unit tests are fast, but they cannot show reorg, delivery or concurrency behaviour.

### Test idempotency by delivering everything twice

The simplest high-value test: process a block range, record a snapshot of the database, process the same range again, and assert the snapshot is unchanged. Then interleave: deliver a log, deliver unrelated logs, deliver the first log again. Idempotency should be enforced by the database, not by hoping the code path is never repeated.

The example below uses PostgreSQL. Each raw log is keyed by the block it was observed in, so a re-delivered log is a no-op while the same transaction on a different branch is a different row that rollback must remove:

```sql
-- PostgreSQL: raw event table for an EVM indexer
CREATE TABLE raw_logs (
  chain_id      BIGINT  NOT NULL,
  block_number  BIGINT  NOT NULL,
  block_hash    BYTEA   NOT NULL,
  tx_hash       BYTEA   NOT NULL,
  log_index     INTEGER NOT NULL,   -- position of the log in the block
  address       BYTEA   NOT NULL,
  topics        BYTEA[] NOT NULL,
  data          BYTEA   NOT NULL,
  PRIMARY KEY (chain_id, block_hash, log_index)
);

-- Re-delivery of the same log on the same block is ignored
INSERT INTO raw_logs (chain_id, block_number, block_hash, tx_hash, log_index, address, topics, data)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
ON CONFLICT (chain_id, block_hash, log_index) DO NOTHING;
```

Key choice matters and is worth testing explicitly. `log_index` is a position within the block, so if a reorg moves a transaction into a different block or position, its logs get a new key. A key of `(tx_hash, log_index)` alone can collide or mislead across branches. Whatever key you choose, write a test that reorgs a transaction into a different block and asserts exactly one row survives for it.

### Simulate reorgs on a local chain

Reorg handling cannot be trusted until a reorg has actually been triggered against it. Foundry's Anvil local node implements an `anvil_reorg` method that takes a depth and a list of transactions to mine into the replacement blocks. In Anvil's source, it rolls the chain back to `current height − depth` and mines new blocks with different hashes from the ones they replace. A related `anvil_rollback` method removes blocks without a replacement branch.

```bash
# Foundry Anvil (local EVM node). Illustrative test sequence.
anvil --port 8545 &

# 1. Deploy the contract and send transactions that emit events (blocks 1..10)
# 2. Run the indexer until it reports block 10 processed

# 3. Replace the last 3 blocks. The new branch contains one transfer,
#    placed in the first replacement block (offset 0). Other events from
#    the replaced blocks are not included unless you add them here.
cast rpc anvil_reorg 3 '[[{"from":"0x...","to":"0x...","value":"0x64"},0]]'

# 4. Mine a few more blocks and let the indexer catch up
cast rpc anvil_mine 3

# 5. Assert: no rows reference the replaced block hashes, the replacement
#    transfer is present exactly once, and derived balances match a
#    fresh rebuild of the same range
```

Rules for a useful reorg test:

- Assert on **block hashes**, not just counts. Record the hashes of the blocks before the reorg and check none remain in the database afterwards.
- Cover **depth 1, a deeper reorg, and a reorg deeper than your configured handling depth.** The last case should fail loudly, not silently corrupt data.
- Include events that **disappear**, events that **move** to another block, and events that **only exist** on the new branch.
- Repeat with the indexer **stopped during the reorg** and restarted afterwards. A reorg that happens while the indexer is offline is detected differently from one observed live.

Hosted frameworks may disable rollback in their test harness. Envio's documentation notes that its test indexer runs with reorg rollback off, so reorg behaviour still needs a run against a real or simulated chain.

## Proving Indexer Correctness: Parent Hashes and Clean Rebuilds

Unit, idempotency and reorg tests each target one failure. The two techniques below check the result as a whole: whether the stored chain links together, and whether the database is what it should be.

### Verify parent-hash continuity

Whatever the delivery mechanism, the core invariant is that the indexer's stored chain of blocks links together. Each block's `parentHash` must equal the stored hash of the block below it. A check like this belongs in the code and in the tests:

```ts
// TypeScript, EVM JSON-RPC. Library-agnostic sketch of reorg detection.
async function onNewBlock(block: { number: bigint; hash: string; parentHash: string }) {
  const stored = await db.getBlockHash(block.number - 1n);
  if (stored && stored !== block.parentHash) {
    // Walk back until the stored hash matches the canonical chain
    let n = block.number - 1n;
    while ((await db.getBlockHash(n)) !== (await rpc.getBlockByNumber(n)).hash) n--;
    await db.transaction(async (tx) => {
      await tx.deleteFromBlock(n + 1n);      // raw logs, entities, checkpoints above the ancestor
      await tx.setCheckpoint(n);
    });
    return reindexFrom(n + 1n);              // replay the canonical branch
  }
  await indexBlock(block);
}
```

The test is not "does this function exist" but "does the database end up identical to a clean index of the canonical chain". That leads to the most useful technique in this article.

### Compare against a clean rebuild

An indexer's output should be a deterministic function of the canonical chain up to a block. That gives a strong oracle: after any sequence of reorgs, restarts, retries and replays, the database should match a fresh index of the same block range built from scratch.

1. Run the indexer through a failure scenario to block N.
2. Start a second, clean instance and index the same chain to block N with no faults.
3. Compare the two databases table by table, ignoring only fields that are legitimately non-deterministic (ingestion timestamps, surrogate IDs).

Any difference is a defect. The Graph uses a related idea at network scale: its [indexing overview](https://thegraph.com/docs/en/indexing/overview/) describes a proof of indexing (POI) as a digest of entity store transactions up to a given block, so independent indexers can be checked for agreement. You can apply the same principle in a test suite with an ordered hash of each table.

## Testing Replay, Fault Injection and Live Reconciliation

With a clean-rebuild oracle in place, the remaining tests are about the paths an indexer takes when things go wrong in operation: recovering, coping with a bad data source, and staying consistent with the chain over time.

### Test replay, backfill and checkpoint recovery

Replay is how an indexer recovers from bugs, outages and handler changes, so it needs the same scrutiny as live indexing:

- **Crash mid-batch.** Kill the process after some writes but before the checkpoint update. On restart the database must equal a clean run. Simplest path: write entities and the checkpoint in one database transaction.
- **Backfill overlapping live data.** Run a historical backfill for a range that the live stream has already covered. Nothing should double.
- **Replay from an earlier checkpoint.** Reset the checkpoint to an older block and re-run. Derived state must not be re-applied on top of itself.
- **Full re-index.** Drop the database and rebuild from the start block. Measure how long it takes: that number belongs in your recovery plan.
- **Handler change.** Deploy a fixed handler and re-index affected ranges. Confirm old rows computed by the old logic are replaced, not left alongside new ones.

For subgraphs, The Graph recommends republishing a grafted subgraph as a non-grafted version once a fix is confirmed. A test plan should include that republish.

### Inject RPC and delivery faults

Put a fault-injecting proxy between the indexer and the RPC endpoint, or mock the provider client, and script the failures:

- Close the WebSocket mid-stream and reopen it after 30 seconds.
- Return an empty `eth_getLogs` result for a block that has logs.
- Return a range-limit error for large requests.
- Delay or reorder responses from parallel requests.
- Serve one request from a node a few blocks behind the others.
- Return 429 rate-limit responses and timeouts.

The indexer passes when every scenario ends with a database matching the clean rebuild, and when failures it cannot resolve stop it loudly instead of skipping ahead.

### Reconcile against the chain in staging and production

Tests prove behaviour against scenarios someone imagined. Reconciliation checks the real system against the chain itself, continuously or on a schedule:

- **Sampled log re-fetch.** Re-query random finalized block ranges and compare the logs to stored raw logs.
- **State spot-checks.** Read on-chain state directly (a token's `balanceOf`, an NFT's `ownerOf`, a vault's total assets) at a finalized block and compare with the indexed value at the same block.
- **Count checks.** Compare event counts per block range against a second provider or a full-block source.
- **Gap scans.** Query for missing block numbers in the stored block table.

Reconciliation is the safety net for faults no one tested, including provider-side data loss.

### Test on forks and real history

Synthetic tests miss the shape of real data. Index a slice of real chain history (a busy contract, a block range with known reorgs, a period with contract upgrades) on a staging environment and compare against a trusted reference. The Graph's documentation describes subgraph forking for debugging against real chain data. Fork testing, testnet rehearsal and release gates are covered in our [structured blockchain testing services](/services/blockchain-qa-testing-strategy).

## Blockchain Indexer Test Case Matrix

The matrix below is a starting set. Each scenario lists the starting state, the failure to inject, what correct behaviour looks like, what the database should contain afterwards, how to verify it, and what signals a defect. Adapt depths, ranges and entity names to your chain and schema.

### Reorgs and finality

| # | Scenario and initial state | Failure injected | Expected behaviour and database state | How to verify, and what signals a defect |
|---|---|---|---|---|
| 1 | **Single-block reorg.** Indexer synced to block 100 on a local chain | Replace block 100 with a different block (depth 1) | Rows from old block 100 deleted; new block 100 indexed; checkpoint on new hash | Query by old hash: zero rows. **Defect:** any row with the orphaned hash, or both versions present |
| 2 | **Multi-block reorg within handling depth.** Synced to 100 | Reorg depth 5 with a different set of transactions | Blocks 96–100 rolled back and replayed from the new branch | Compare with clean rebuild to 100. **Defect:** any table diff |
| 3 | **Event moves to another block.** Transfer T in block 99 | Reorg places T in new block 100 instead | T exists once, attributed to new block 100 | Count rows for T's tx hash. **Defect:** 0 or 2 rows, or wrong block hash |
| 4 | **Event disappears.** Transfer T in block 100 | Reorg branch omits T | T removed; derived balances revert | Check sender and receiver balances against on-chain `balanceOf` at new head. **Defect:** balance still includes T |
| 5 | **Reorg while indexer offline.** Indexer stopped at 100 | Reorg depth 3, then restart | On restart, parent-hash mismatch detected; rollback to 97, replay | Compare with clean rebuild. **Defect:** indexer continues from 101 on a stale branch |
| 6 | **Reorg deeper than handling depth.** Max depth configured as N | Reorg depth N+1 | Indexer halts or alerts with a clear error; no silent partial rollback | Check logs and alerts. **Defect:** indexer continues normally with mixed-branch data |
| 7 | **Removed log via subscription.** Live `logs` subscription | Reorg causes logs resent with `removed: true` | Removed logs deleted; replacement logs inserted once | Inspect raw log table. **Defect:** `removed: true` logs inserted as new events |

### Duplicates and ordering

| # | Scenario and initial state | Failure injected | Expected behaviour and database state | How to verify, and what signals a defect |
|---|---|---|---|---|
| 8 | **Same range processed twice.** Synced to 200 | Reset checkpoint to 150, re-run | Database unchanged from before the replay | Snapshot hash before and after. **Defect:** any changed count, balance or total |
| 9 | **Duplicate delivery.** Live stream | Deliver the same log twice, interleaved with others | One row; derived state applied once | Unique-key check plus balance check. **Defect:** duplicate row or doubled balance |
| 10 | **Backfill overlaps live stream.** Live indexing from 500; backfill 400–550 | Both write concurrently | Exactly one copy of 500–550 | Count per block versus clean rebuild. **Defect:** doubled counts, or deadlocks that stop indexing |
| 11 | **Out-of-order arrival.** Parallel fetch workers | Block 301 results arrive before 300 | Events applied in chain order, or state identical to in-order application | Clean-rebuild comparison. **Defect:** state that depends on arrival order (for example, wrong final owner) |
| 12 | **Same-block dependent events.** Mint then transfer of the same token in one block | None; tests ordering by transaction and log index | Final owner is the transfer recipient | Compare indexed owner with on-chain `ownerOf`. **Defect:** owner is the mint recipient |

### Gaps and delivery

| # | Scenario and initial state | Failure injected | Expected behaviour and database state | How to verify, and what signals a defect |
|---|---|---|---|---|
| 13 | **WebSocket drop.** Live subscription at 600 | Close the connection for 60 seconds while blocks continue | On reconnect, missed range backfilled via `eth_getLogs` before resuming live | Gap scan over stored block numbers. **Defect:** missing blocks or events from the outage window |
| 14 | **Skipped head notifications.** Live `newHeads` | Node catches up and emits only the latest header | Indexer fetches every intermediate block | Gap scan. **Defect:** heights with no stored block |
| 15 | **Empty response near head.** Requesting the latest block | Provider returns `[]` for a block that has logs | Indexer detects mismatch (for example, non-zero `logsBloom`) and retries | Compare stored logs with a second source after the fact. **Defect:** block marked complete with no logs |
| 16 | **Range limit error.** Backfill of a large range | Provider rejects request as too large | Range split and retried; no gap | Gap scan and count check. **Defect:** range skipped or checkpoint advanced past it |
| 17 | **Lagging node behind load balancer.** Two backends | One request served by a node several blocks behind | Indexer does not advance checkpoint past data it has not seen | Count check versus clean rebuild. **Defect:** missing events with no error logged |

### Recovery and consistency

| # | Scenario and initial state | Failure injected | Expected behaviour and database state | How to verify, and what signals a defect |
|---|---|---|---|---|
| 18 | **Crash mid-batch.** Processing block 700 | Kill process after half the block's writes | On restart, block 700 processed fully once | Clean-rebuild comparison. **Defect:** half-applied block, or block applied twice |
| 19 | **Database write failure.** Normal indexing | Database rejects a write (constraint, disk, connection) | Batch rolled back; checkpoint not advanced; retry or halt | Checkpoint value versus last fully written block. **Defect:** checkpoint ahead of data |
| 20 | **Handler fix and re-index.** Bug in handler for blocks 0–800 | Deploy fix, re-index 0–800 | All affected rows recomputed with new logic | Compare with clean rebuild using fixed handler. **Defect:** old-logic rows remain |
| 21 | **Full rebuild.** Production-sized history | Drop database, re-index from start block | Rebuild completes; output equals live database at the same block | Table hashes compared; time recorded. **Defect:** any diff, or rebuild time beyond recovery target |
| 22 | **Side effect on unconfirmed data.** Webhook on deposit | Deposit event, then reorg removes it | Notification held until confirmation threshold, or a correction is sent | Inspect outbound message log. **Defect:** irreversible action taken on data later removed |

What this matrix does not include: performance and load testing, smart contract correctness, and node operations. Those need their own plans.

## Monitoring Indexer Health

Testing finds defects before release. Monitoring finds the ones that got through, or that come from the environment. Neither replaces the other: a perfectly monitored indexer with no reorg tests will alert you to corruption after users have seen it.

Useful indexer metrics:

- **Head lag:** chain head minus the last indexed block, per chain. Alert on sustained growth.
- **Finalized lag:** last finalized block minus the last fully reconciled block.
- **Reorgs detected:** count and depth over time. A spike, or a depth near your limit, needs attention.
- **Rollbacks and replays:** count, duration and blocks affected.
- **Gap count:** missing block numbers in the stored range. Should be zero.
- **Reconciliation mismatches:** results of the sampled re-fetch and state spot-checks. Should be zero on finalized data.
- **RPC errors and retries:** by method and provider, including range-limit and rate-limit errors.
- **Duplicate-key rejections:** a rising count shows re-delivery is happening, which is fine if it is absorbed, and worth knowing about.
- **Handler errors:** decode failures and unknown event signatures, which often follow a contract upgrade.

Our [monitoring setup guide](/howto/how-to-set-up-blockchain-monitoring) covers alerting and on-call practices for blockchain systems after launch.

## Common Indexer Testing Mistakes

- **Testing only the happy path.** Events in order, once, on a chain that never reorgs. Most production indexer bugs are outside this path.
- **Keying data by block number.** Two branches share block numbers. Store and compare block hashes.
- **Treating WebSockets as complete delivery.** Subscriptions miss events on disconnects and do not replay history. Pair them with range backfill and gap detection.
- **Trusting an empty response.** An empty `eth_getLogs` near the head may mean "not yet", not "nothing".
- **Advancing the checkpoint separately from the data.** A crash between the two creates gaps or duplicates.
- **Incrementing counters without a rebuild check.** Running totals drift silently after a bad rollback.
- **Firing side effects on unconfirmed blocks.** Emails, webhooks and payouts cannot be rolled back.
- **Assuming the framework handles everything.** Frameworks handle their own database. Your handlers, configuration, external calls and reorg depth settings are still yours to test.
- **Copying one chain's finality assumptions to another.** Ethereum, CometBFT chains and rollups each behave differently.
- **Never timing a full re-index.** If a rebuild takes three days, that is a recovery-time problem you want to know about before an incident.

## Pre-Production Indexer Checklist

Before an indexer serves production traffic, confirm each item with evidence, not assumption:

1. **Block hashes stored** for every indexed block and on every row derived from a log.
2. **Database-level idempotency**: unique constraints on raw events, with re-delivery tests passing.
3. **Reorg tests passing** for depth 1, a multi-block reorg, a reorg while offline, and a reorg beyond the configured depth.
4. **Finality policy documented per chain**: which head the indexer follows, the reorg handling depth, and what is shown to users as confirmed.
5. **Atomic checkpointing**: data and checkpoint written in the same transaction, with crash-mid-batch tests passing.
6. **Gap detection and backfill** on reconnect and on a schedule.
7. **Fault-injection suite** for disconnects, empty responses, range limits, rate limits and lagging nodes.
8. **Clean-rebuild comparison** automated in CI or staging for a representative block range.
9. **Full re-index timed** against production-sized history and recorded in the recovery plan.
10. **Reconciliation jobs** comparing indexed data with on-chain state on finalized blocks.
11. **Side effects gated** on confirmation, or designed with corrections.
12. **Monitoring and alerts** for head lag, reorgs, gaps, reconciliation mismatches and handler errors.

A complete indexer outage is a disaster recovery question as well as a testing one. Restoring from backup, re-indexing and reconciling are covered under our [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning) work. The tests above are what make that recovery path trustworthy.

## When to Bring in a Blockchain QA Team

Many teams can implement the tests in this guide themselves. Outside help tends to pay off when:

- The indexer feeds **money movement**: balances, withdrawals, payouts, liquidations or accounting.
- You are about to **launch on a new chain** whose finality and RPC behaviour you have not tested.
- The indexer has **grown without tests** and nobody is sure what a reorg would do to it.
- You are **migrating** between a custom indexer, a subgraph and a hosted framework, and need proof the outputs match.
- A **production incident** has already shown missing or duplicated data.

Our [blockchain testing team](/services/blockchain-qa-testing-strategy) builds reorg and replay harnesses, fault-injection suites and clean-rebuild comparisons into CI, sets release gates, and delivers an evidence pack with the results. If you are still designing the backend and indexing layer, our [dApp development](/services/dapp-development) team builds subgraphs and custom indexers with these tests from the start.

## FAQ

### What is blockchain indexer testing?

Blockchain indexer testing verifies that the off-chain service turning blockchain events into database records produces correct data under real conditions: chain reorganisations, duplicate and missing events, crashes, replays and RPC faults. The core check is whether the indexer's database matches what a clean index of the canonical chain would contain.

### How do you test reorg handling in an indexer?

Run the indexer against a local chain that can be reorganised on demand, such as Foundry's Anvil with its `anvil_reorg` method. Index a few blocks, replace the most recent ones with a different branch, and assert that no rows reference the replaced block hashes, that moved or new events appear exactly once, and that the database equals a fresh index of the new chain.

### Why is a block number not enough to identify indexed data?

During a reorg, two different blocks can exist at the same height on competing branches. Only the block hash identifies a specific block. An indexer that stores only block numbers cannot tell which branch a row came from, so it cannot reliably roll back orphaned data.

### Are WebSocket subscriptions reliable enough for indexing?

Not on their own. Geth's documentation states that subscriptions only deliver current events, are removed when the connection closes, and are probably not the best option for use cases that cannot afford to miss notifications. Use subscriptions for low latency, and back them with range queries, gap detection and backfill.

### What does idempotent event processing mean?

It means processing the same event more than once leaves the database in the same state as processing it once. In practice that usually requires a unique constraint on a natural event key and writes that insert or update rather than append, so retries, replays and re-deliveries cannot double-count.

### How do you check indexed data against the blockchain?

Re-fetch logs for sampled finalized block ranges and compare them with stored events, read on-chain state such as token balances at a specific finalized block and compare it with indexed values at the same block, and scan for gaps in stored block numbers. Any mismatch on finalized data is a defect.

### Do Cosmos SDK chains need reorg testing?

Chains using CometBFT consensus have deterministic finality once a block is committed, so indexers usually do not need Ethereum-style reorg rollback. They still need tests for duplicate delivery, missed blocks, crashes mid-batch, replay and reconciliation, because those failures come from the indexer and its data sources, not from consensus.

### Is monitoring a substitute for indexer testing?

No. Monitoring tells you that something has gone wrong in production, often after users have seen bad data. Testing shows that the indexer handles reorgs, duplicates, gaps and crashes correctly before release. A production indexer needs both.

## Get Your Indexer Tested Before Users Find the Gaps

Indexer bugs rarely announce themselves. They show up as a balance that is slightly off, an owner who is out of date, or a payout that ran twice. The fix is a test suite that deliberately reorganises the chain, drops connections, crashes mid-batch and replays history, then proves the database still matches the chain.

We build that suite as part of our blockchain QA and testing work: reorg and replay harnesses, fault injection, clean-rebuild comparison and reconciliation, wired into CI and release gates, with an evidence pack for your team. [Discuss your testing strategy](/services/blockchain-qa-testing-strategy) with us.

## Sources

- ethereum.org, [JSON-RPC API](https://ethereum.org/en/developers/docs/apis/json-rpc/)
- ethereum.org, [Proof-of-stake (PoS)](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/)
- Geth documentation, [Real-time Events (pub/sub)](https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub)
- The Graph, [Subgraph Best Practices](https://thegraph.com/docs/en/subgraphs/best-practices/overview/)
- The Graph, [Indexing Overview](https://thegraph.com/docs/en/indexing/overview/)
- Envio, [Understanding and Handling Chain Reorganizations](https://docs.envio.dev/docs/HyperIndex/reorgs-support)
- Envio, [Nodes Silently Miss Events](https://docs.envio.dev/blog/nodes-silently-miss-events) (7 September 2026)
- Allium, [Reorgs](https://docs.allium.so/guides/reorgs)
- MetaMask Help Center, [Fetching for block ranges events with eth_getLogs](https://support.metamask.io/develop/building-with-infura/general-knowledge/fetching-block-ranges/)
- Foundry, [Anvil source: `anvil_reorg` and `anvil_rollback`](https://github.com/foundry-rs/foundry/blob/master/crates/anvil/core/src/eth/mod.rs)
