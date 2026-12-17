<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 02-competitor-research.md and 03-keyword-research.md; fact-check in 06-fact-check-and-evidence.md
Page type: blog post (technical troubleshooting guide for Cosmos chain engineers, relayer operators and protocol teams), category Guides
SEO title: IBC Relayer Troubleshooting: Stuck Packets & Clients | Clickmasters
Meta description: Learn how to diagnose stuck IBC packets, relayer backlogs, timeouts, and expired clients on Cosmos chains with practical Hermes troubleshooting steps.
URL: /blogs/ibc-relayer-troubleshooting
Breadcrumb: Home › Blog › IBC Relayer Troubleshooting
Primary keyword: IBC relayer troubleshooting; secondary: IBC stuck packets, Hermes clear packets, IBC packet timeout, IBC client expired, frozen IBC client, MsgRecoverClient, Hermes relayer pending packets
Supports: /services/cosmos-sdk-appchain-development (keeps "Cosmos SDK appchain development", "IBC integration", "Cosmos appchain"). Not targeted: Cosmos SDK tutorial, IBC explainer, cross-chain bridge architecture (/process/cross-chain-bridge-architecture), EVM monitoring (/howto/how-to-set-up-blockchain-monitoring)
Versions: Hermes v1.13.x (commands verified against hermes.informal.systems), ibc-go v10–v11 (IBC classic). IBC v2 differences flagged, not mixed.
Placeholders only: <CHAIN_ID>, <PORT_ID>, <CHANNEL_ID>, <CLIENT_ID>, <CONNECTION_ID>. No real chain IDs, no invented output.
Author: Clickmasters Blockchain Team · Published 16 December 2026
-->

# IBC Relayer Troubleshooting: How to Diagnose Stuck Packets, Timeouts, and Client Errors on Cosmos Chains

**When IBC packets stop moving between two Cosmos chains, the cause is usually one of four things: the relayer is not running or cannot submit transactions, a light client has expired or been frozen, the channel or connection is no longer open, or the packets have run past their timeout. Each needs a different fix. Checking them in that order, with read-only queries first, tells you which one you have before you change anything.**

This guide is for engineers and operators responsible for an appchain's IBC connections. Commands are for [Hermes](https://github.com/informalsystems/hermes/releases) v1.13.x, a widely used relayer for IBC classic (IBC v1), checked against the [Hermes documentation](https://hermes.informal.systems/documentation/commands/index.html). Other relayers use different commands, and flags can change between Hermes releases, so confirm them for your installed version with `hermes help <COMMAND>`. Identifiers are placeholders such as `<CHAIN_ID>`.

> - **Query before you act.** Client status, channel state and pending packets tell you which problem you have.
> - **Expired is not frozen.** An expired client missed updates; a frozen client received misbehaviour evidence. Both need governance to recover, for different reasons.
> - **Restarting is not a fix.** It can trigger a clearing pass, but it cannot repair a client, a closed channel or an underfunded wallet.
> - **Relayers carry proofs; they do not create them.** A relayer can delay a packet but cannot forge one the destination chain will accept.

## How an IBC Packet Moves, and Where It Can Stall

In IBC classic, as defined in [ICS-04](https://github.com/cosmos/ibc/tree/main/spec/core/ics-004-channel-and-packet-semantics), an application on the source chain sends a packet over a channel. The source chain stores a **packet commitment**, a hash of the packet, under its sequence number. A relayer then:

1. Reads the send event, and submits the packet with a proof of that commitment to the destination chain (`MsgRecvPacket`).
2. The destination chain verifies the proof with its light client of the source chain, writes a **packet receipt** (for unordered channels) or advances the next-receive sequence (for ordered channels), runs the application, and writes an **acknowledgement**.
3. The relayer carries the acknowledgement and its proof back to the source chain (`MsgAcknowledgement`), which deletes the commitment.

If the packet is not received before its timeout height or timestamp, both measured on the destination chain, the packet can instead be timed out. A timeout is a proof of absence: the relayer submits `MsgTimeout` to the source chain with a proof that the destination never received the packet, and the source chain deletes the commitment and tells the application. The [IBC packet lifecycle documentation](https://docs.cosmos.network/ibc/next/learn/ibc-lifecycle) states the rule plainly: acknowledgement and timeout are mutually exclusive, and a packet settles at most once.

| Record | Stored on | Written when | Removed when |
|---|---|---|---|
| Packet commitment | Source chain | Packet is sent | Acknowledgement or timeout is processed |
| Packet receipt | Destination chain | Packet is received (unordered channels) | Not removed in normal operation |
| Acknowledgement | Destination chain | The receiving application returns a result | Not removed in normal operation |
| Timeout proof | Nowhere; built on demand | A relayer proves a receipt is absent after the deadline | — |

A "stuck packet" is therefore either a commitment with no receipt on the destination (not received), or an acknowledgement on the destination while the commitment remains on the source (acknowledgement not relayed back).

## Check Which IBC Version You Are Running

IBC v2 is a different packet model, not a newer release of the same steps. It does not use the connection and channel handshakes described here; packets are addressed between pairs of light clients. The [IBC documentation](https://docs.cosmos.network/ibc/next/learn/ibc-lifecycle) describes the v2 lifecycle in terms of source and destination clients. Relaying for IBC v2 uses different software and configuration from Hermes. The channel and connection checks in this guide apply to IBC classic. The client checks apply to both, because both depend on light clients staying up to date.

A classic route has a connection and a channel on each side; a v2 route is identified by client IDs.

## A Triage Order for IBC Relayer Problems

Work from the bottom of the stack up. The queries in steps 1 to 4 do not change chain state, so they are safe to run on production.

1. **Relayer health.** Is Hermes running, configured correctly, connected to healthy RPC endpoints and able to pay fees?
2. **Client status.** Are the clients on both chains active, or is one expired or frozen?
3. **Connection and channel state.** Are both ends open?
4. **Pending packets and acknowledgements.** Which sequences are outstanding, in which direction?
5. **Timeouts.** Have any outstanding packets passed their deadline?

Only after those checks should you clear packets, change configuration or start a recovery process.

## Step 1: Confirm the Relayer Is Running and Can Submit Transactions

Start by validating the configuration file Hermes is actually using:

```
hermes config validate
hermes --config <PATH_TO_CONFIG> config validate
```

Then check the logs. Hermes can raise its log level at runtime when the tracing server is enabled in `[tracing_server]` (see the [log level documentation](https://hermes.informal.systems/advanced/troubleshooting/log-level.html)):

```
hermes logs set-log-level --log-filter ibc --log-level debug
```

The most common operational causes, all covered in the Hermes [cross-component troubleshooting page](https://hermes.informal.systems/advanced/troubleshooting/cross-comp-config.html), are:

- **Fees and gas.** `gas_price` in Hermes must be at least the chain's `minimum-gas-prices`, and transactions can run out of gas if the gas settings are too tight.
- **Relayer wallet balance.** If the relayer account runs out of funds, it cannot submit any transactions.
- **Transaction size.** Batches larger than the chain's limit are rejected; Hermes's `max_tx_size` must fit within the node's settings.
- **Node history.** Hermes needs `historical_entries` greater than zero and the blocks containing old send events. If the node has pruned them, use an archive node or a larger pruning window.
- **Clock drift.** Proofs can be rejected if node clocks or the `clock_drift` and `max_block_time` settings do not match reality.
- **Event source.** If the WebSocket event connection keeps dropping, Hermes misses events and relies on periodic clearing.

If you run [Hermes telemetry](https://hermes.informal.systems/documentation/telemetry/operators.html), check that packet workers exist (zero workers means no packets are being relayed) and look at `wallet_balance`, `broadcast_errors_total` and `simulate_errors_total`. Telemetry is off by default and metrics reset when Hermes restarts.

## Step 2: Check Client Status Before Anything Else

Every IBC proof is verified by a light client. If a client cannot be updated, nothing can be relayed through it. Query both sides:

```
hermes query clients --host-chain <CHAIN_ID>
hermes query client status --chain <CHAIN_ID> --client <CLIENT_ID>
hermes query client state --chain <CHAIN_ID> --client <CLIENT_ID>
```

[`query client status`](https://hermes.informal.systems/documentation/commands/queries/client.html) reports whether the client is active, frozen or expired. The difference matters:

| | Expired client | Frozen client |
|---|---|---|
| **What happened** | No update was submitted within the trusting period | Evidence of misbehaviour, such as two conflicting valid headers at the same height, was submitted |
| **Typical cause** | Relayers stopped updating it, or the counterparty chain upgraded in a way the client could not follow | Validators on the counterparty chain signing conflicting headers |
| **What it signals** | An operational failure | A possible security event on the counterparty chain |
| **Can relayers update it?** | No | No |
| **Recovery** | Governance proposal on the host chain | Governance proposal, after the misbehaviour is investigated |

Both states block every channel that uses the client. The ibc-go [governance proposal documentation](https://docs.cosmos.network/ibc/next/light-clients/proposals) says frozen clients "cannot be updated under any circumstance except via a governance proposal", and it describes the same route for expired clients.

Hermes refreshes clients automatically when `[mode.clients]` has `refresh = true` (the default). A client expiring while Hermes runs usually means it was not refreshing that client or its updates were failing; the logs and `client_updates_submitted_total` show which.

## Step 3: Check Connection and Channel State

For IBC classic, confirm that both ends of the connection and channel are open:

```
hermes query connection end --chain <CHAIN_ID> --connection <CONNECTION_ID>
hermes query channel end --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
hermes query channel ends --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
```

`query channel ends` shows the channel, connection and client on both chains in one view, which is often the fastest way to find a mismatch (see the [channel query documentation](https://hermes.informal.systems/documentation/commands/queries/channel.html)). Note the channel ordering. On an ORDERED channel, a timeout closes the channel under ICS-04, and later packets cannot be relayed over it. On an UNORDERED channel, one packet timing out does not affect the others. ibc-go supports these two orderings.

## Step 4: Find Pending Packets and Acknowledgements

Next, find what is outstanding. The [packet query commands](https://hermes.informal.systems/documentation/commands/queries/packet.html) show both directions:

```
hermes query packet pending --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
hermes query packet pending-sends --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
hermes query packet pending-acks --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
```

`pending` gives a summary of pending packets in both directions. `pending-sends` lists sequences sent on the source but not yet received on the destination. `pending-acks` lists sequences received but not yet acknowledged on the source. To inspect one packet, query its commitment or acknowledgement by sequence:

```
hermes query packet commitment --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID> --sequence <SEQUENCE>
hermes query packet ack --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID> --sequence <SEQUENCE>
```

Run these on both ends. Sequences that stay pending while Hermes runs and clients are active mean submissions are failing; the logs usually say why.

## Step 5: Clear Stuck Packets Safely

Once clients are active and the channel is open, outstanding packets can be relayed with [`clear packets`](https://hermes.informal.systems/documentation/commands/relaying/clear.html):

```
hermes clear packets --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID>
hermes clear packets --chain <CHAIN_ID> --port <PORT_ID> --channel <CHANNEL_ID> --packet-sequences <SEQUENCES>
```

It clears outstanding packets and acknowledgements in both directions. `--packet-sequences` accepts sequences and ranges (for example `1,10..20`), which keeps large backlogs in manageable batches.

Hermes also clears on its own: in `[mode.packets]`, `clear_on_start` (default true) runs a pass at startup and `clear_interval` (default 100 blocks) repeats it ([configuration reference](https://hermes.informal.systems/documentation/configuration/description.html)). That is why a restart sometimes appears to help. It does nothing for an expired client, a closed channel or an empty wallet.

## Timeouts: What They Mean and What Happens to Funds

A timed-out packet is a final outcome, not a relay to retry. Once the destination has passed the timeout height or timestamp without receiving the packet, it will reject it, and the only valid ending is a timeout on the source.

For token transfers, [ICS-20](https://github.com/cosmos/ibc/blob/main/spec/app/ics-020-fungible-token-transfer/README.md) refunds the sender when a timeout is processed, and also when the destination returns an error acknowledgement. Until one of those is relayed, the tokens stay escrowed or burned on the source chain, and the transfer looks stuck to the user. After the deadline, a running relayer submits the timeout; re-run the pending queries to confirm the commitment is gone.

Two conditions block a timeout. First, the source chain verifies the proof of absence with its light client of the destination chain, so that client must be active and updated past the deadline. If it has expired, the timeout cannot be proved until the client is recovered. Second, the [lifecycle documentation](https://docs.cosmos.network/ibc/next/learn/ibc-lifecycle) notes that if the sending application's acknowledgement or timeout callback always fails, the commitment is never deleted and neither ending can complete. That is an application bug, and no relayer setting fixes it.

## Expired and Frozen Clients: Recovery Is a Governance Process

From ibc-go v8 onwards, a stuck client is recovered with a governance proposal containing `MsgRecoverClient`, which replaced the earlier `ClientUpdateProposal`. The proposal names the **subject client** (the expired or frozen one) and a **substitute client** (a new, active client for the same counterparty chain). If it passes, the subject is updated from the substitute's state, and the channels built on it work again. The ibc-go [recovery documentation](https://docs.cosmos.network/ibc/next/light-clients/proposals) and [ADR-026](https://docs.cosmos.network/ibc/next/architecture/adr-026-ibc-client-recovery-mechanisms) set out the procedure. In practice:

- Confirm the subject client tracks the expected counterparty chain.
- Create the substitute client after the subject has become stuck, and keep the substitute updated throughout the voting period so it does not expire too.
- Recovery updates one client. If the client on the other chain has also expired, that chain needs its own proposal.
- For a frozen client, investigate the misbehaviour first. Recovering a client that tracks a misbehaving chain restores trust in that chain.

**Do not shorten or extend the trusting period as a routine fix.** The trusting period is part of the client's security model: ADR-026 recommends two-thirds of the unbonding period, and the Tendermint client specification requires it to be shorter than the unbonding period. A longer trusting period weakens the client's ability to detect misbehaviour, and changing Hermes's `trusting_period` setting does not alter a client that already exists. Proof verification cannot be bypassed either: a relayer can only submit proofs the chain's light client accepts.

## Monitoring That Catches Problems Early

Most stuck-packet incidents can be seen coming. With Hermes telemetry enabled, alert on:

- `backlog_size` that keeps rising, and `backlog_oldest_sequence` that stops moving
- `wallet_balance` below a threshold that covers several days of fees
- Increases in `broadcast_errors_total` and `simulate_errors_total`
- `client_updates_submitted_total` flat for a client that should be refreshing
- `ws_reconnect_total` climbing, which indicates an unstable event source
- Any increase in `client_misbehaviours_submitted_total`

Add a scheduled `hermes query client status` check for every client that carries traffic, and run at least two independent relayers on important routes. For general on-chain alerting patterns, see our guide to [setting up blockchain monitoring](/howto/how-to-set-up-blockchain-monitoring).

## What Not to Do

- **Do not open a new channel** to get around a stuck one without a migration plan. Tokens sent over a different channel have a different denomination trace, so they are not interchangeable with the old ones.
- **Do not treat a frozen client as an outage.** Treat it as a possible security incident until proven otherwise.
- **Do not change trusting periods, gas limits and clearing settings all at once.** Change one thing, then measure.

## When to Bring in an Engineering Review

Relayer configuration fixes most incidents. Clients that keep expiring, ordered channels closed by timeouts, failing acknowledgement callbacks or upgrades that break counterparties' clients are design problems, and belong in an architecture review rather than an on-call runbook.

If your team is planning IBC routes for a new chain or keeps losing time to the same incidents, our [Cosmos IBC integration services](/services/cosmos-sdk-appchain-development) cover channel design, relayer operations, monitoring and upgrade planning, with multi-chain tests before changes reach mainnet. The [blockchain QA and testing](/services/blockchain-qa-testing-strategy) and [disaster recovery planning](/services/blockchain-disaster-recovery-planning) services cover the test suites and runbooks around them.

## Frequently Asked Questions

### Why are my IBC packets stuck?

Usually the relayer cannot submit transactions (funds, fees, gas, unreachable or pruned nodes), a light client is expired or frozen, the channel is not open, or the packet has timed out and its timeout has not been relayed.

### Does restarting Hermes fix stuck packets?

Sometimes, because Hermes runs a clearing pass on start by default. It does not fix an expired or frozen client, a closed channel, an empty wallet or a fee misconfiguration. If packets get stuck again, the cause is still there.

### What is the difference between an expired and a frozen IBC client?

An expired client was not updated within its trusting period, an operational failure. A frozen client received evidence of misbehaviour, a security signal. Neither can be updated by a relayer; both are recovered by governance on the chain that hosts the client.

### Can a relayer failure cause permanent asset loss?

A relayer failure alone does not give anyone the ability to take funds, because a relayer cannot forge proofs. For ICS-20 transfers, a packet that times out or returns an error acknowledgement is refunded to the sender once relayed. Funds can stay locked for a long time, however, if a client expires and governance recovery is slow, and they can stay locked indefinitely if an application's callback always fails. Applications other than ICS-20 define their own timeout handling, so check the application.

### Can a relayer forge or alter IBC packets?

No. The receiving chain checks every packet, acknowledgement and timeout against a proof verified by its light client. A relayer can delay or withhold messages, but it cannot make a chain accept a packet that was never committed.

### Do all IBC relayers use the same commands?

No. This guide uses Hermes v1.13.x commands for IBC classic. Other relayers, including those for IBC v2, have their own commands and defaults.

## Conclusion

IBC troubleshooting is easiest when you work methodically: confirm the relayer can submit transactions, check clients, check channel state, list what is pending, and only then clear or recover. Most incidents turn out to be fees, funds, node history or a missed client refresh. The serious ones, expired or frozen clients and closed ordered channels, need governance or design changes, not a restart. If you are building a chain that will depend on IBC, plan relayer redundancy, client monitoring and upgrade coordination from the start; that is the part of [Cosmos SDK appchain development](/services/cosmos-sdk-appchain-development) that keeps a chain connected after launch.

## Sources

- Hermes documentation: [packet queries](https://hermes.informal.systems/documentation/commands/queries/packet.html), [client queries](https://hermes.informal.systems/documentation/commands/queries/client.html), [channel queries](https://hermes.informal.systems/documentation/commands/queries/channel.html), [connection queries](https://hermes.informal.systems/documentation/commands/queries/connection.html), [clearing packets](https://hermes.informal.systems/documentation/commands/relaying/clear.html), [configuration reference](https://hermes.informal.systems/documentation/configuration/description.html), [telemetry for operators](https://hermes.informal.systems/documentation/telemetry/operators.html), [Hermes versus app/SDK/CometBFT configuration](https://hermes.informal.systems/advanced/troubleshooting/cross-comp-config.html), [log levels](https://hermes.informal.systems/advanced/troubleshooting/log-level.html); [Hermes releases](https://github.com/informalsystems/hermes/releases).
- IBC specifications: [ICS-02 client semantics](https://github.com/cosmos/ibc/tree/main/spec/core/ics-002-client-semantics), [ICS-04 channel and packet semantics](https://github.com/cosmos/ibc/tree/main/spec/core/ics-004-channel-and-packet-semantics), [ICS-07 Tendermint client](https://github.com/cosmos/ibc/tree/main/spec/client/ics-007-tendermint-client), [ICS-20 fungible token transfer](https://github.com/cosmos/ibc/blob/main/spec/app/ics-020-fungible-token-transfer/README.md).
- ibc-go documentation: [governance proposals for client recovery](https://docs.cosmos.network/ibc/next/light-clients/proposals), [ADR-026 client recovery mechanisms](https://docs.cosmos.network/ibc/next/architecture/adr-026-ibc-client-recovery-mechanisms), [IBC packet lifecycle](https://docs.cosmos.network/ibc/next/learn/ibc-lifecycle); [ibc-go releases](https://github.com/lfdt-ibc/ibc-go/releases).

## Related Guides and Services

- [Cosmos blockchain development](/technologies/cosmos-blockchain-development): an overview of the Cosmos SDK, CometBFT and IBC stack
- [Cross-chain bridge architecture](/process/cross-chain-bridge-architecture): how light-client verification compares with other bridge designs
- [Blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy): test plans for protocol and integration changes

## Need Help with an IBC Route?

If stuck packets, expiring clients or relayer gaps keep coming back, we can review your relayer setup, client configuration and upgrade process and build the monitoring and runbooks to match. Tell us which chains and channels are involved.

**[Discuss Your Project](/contact)**
