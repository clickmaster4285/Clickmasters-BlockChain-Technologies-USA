---
path: /services/defi-liquidation-bot-architecture
keywords: best infrastructure for defi liquidation bots
title: Best Infrastructure for DeFi Liquidation Bots
description: The best infrastructure for DeFi liquidation bots: dedicated nodes vs RPC, private bundles, flash loans, simulation, latency, monitoring and keys.
label: Liquidation bot infrastructure in depth
---

## Best infrastructure for DeFi liquidation bots

The best infrastructure for DeFi liquidation bots is a dedicated node you control, a private path to block builders or sequencers, an in-process simulator, and a flash-loan-funded executor contract, all monitored like a trading system. Liquidations are a competitive race: when a position becomes liquidatable, several keepers see it at once, and the one that lands first takes the bonus. Every layer below exists to win that race safely, or to lose it cheaply.

| Layer | Minimum viable setup | Competitive setup |
|---|---|---|
| Chain data | Two managed RPC providers with failover | Own node (Reth or Geth plus a consensus client) in the same region as builders or the sequencer, with RPC providers as fallback |
| Position tracking | Periodic polling of borrower health factors | Event-driven index of all borrowers, recomputed on every oracle update |
| Price signals | Read on-chain oracle prices | Watch pending oracle update transactions and pull-oracle feeds directly |
| Simulation | `eth_call` against latest block | Local EVM (revm or a forked Anvil) in the same process, simulating the full bundle |
| Submission | Private RPC such as Flashbots Protect | Bundles sent directly to several builders on mainnet; low-latency sequencer path on L2s |
| Capital | Inventory of the debt asset | Flash loans inside an executor contract |
| Operations | Logs and manual checks | Metrics, alerting, automatic failover and kill switch |

## Dedicated nodes vs RPC providers

Managed RPC providers are fine for building and testing a keeper. In production, they have three problems: rate limits (indexing every borrower generates a lot of calls), shared latency, and no control over which mempool data you see.

A dedicated node solves all three. On Ethereum mainnet, a well-provisioned Reth or Geth node with a consensus client needs a fast multi-terabyte NVMe drive, 32 GB or more of RAM and a stable, low-latency connection. Run it in a data center close to major builders and relays, not on a home connection. Keep at least one managed provider as a fallback, and route reads through a small proxy that drops whichever source is behind.

On Layer 2s, the sequencer is the only block producer, so node placement matters even more. Run your node or use a provider endpoint in the same cloud region as the sequencer, and measure round-trip time to the sequencer endpoint directly; a few milliseconds can decide who lands first.

## Mempool access and private orderflow

On Ethereum mainnet, most liquidation competition happens through MEV-Boost bundles, not the public mempool:

- **Backrun the trigger.** A position usually becomes liquidatable when an oracle update lands. The winning pattern is a bundle with the oracle update first and your liquidation immediately after, so you must see pending oracle transactions early. That is why mempool visibility from your own well-peered node matters.
- **Send bundles to several builders.** Submitting via `eth_sendBundle` to multiple builders raises inclusion odds. Pay the builder with a share of profit (a coinbase transfer or priority fee); the bid is how you compete.
- **Never use the public mempool for the liquidation itself.** A public liquidation transaction can be copied or front-run by other searchers. Private submission keeps it hidden until it lands.

Two newer developments change the economics. Some lending markets now use oracle extractable value (OEV) programs, such as Chainlink SVR on some Aave markets, which auction the right to backrun oracle updates and return part of the value to the protocol. Check whether the market you target uses one, because it changes how you bid. On Arbitrum One, Timeboost sells a short ordering advantage through an auction, so serious keepers there either bid for the express lane or accept that latency alone will not always win. On OP Stack chains, the sequencer orders largely by priority fee, so fee bidding replaces bundle bidding.

On Solana, the equivalent tools are Jito bundles with tips, and pull oracles such as Pyth, where your transaction can post the fresh price and liquidate in one step.

## Flash-loan-funded liquidations

Holding inventory of every debt asset ties up capital and adds price risk. Most production keepers instead use an executor contract that, in one transaction:

1. Borrows the debt asset in a flash loan.
2. Repays the borrower's debt through the protocol's liquidation function and receives discounted collateral.
3. Swaps enough collateral back to the debt asset through a DEX aggregator or direct pool route.
4. Repays the flash loan plus fee, and keeps the remainder.
5. Reverts the whole transaction if profit after gas and fees is below a set minimum.

Choose the flash-loan source per route. Aave charges a small premium on flash loans; Balancer and Morpho have offered fee-free flash loans; Uniswap flash swaps let you borrow from the pool you will repay into. Some protocols, such as Morpho, also offer liquidation callbacks that let you receive collateral before paying, which removes the need for a separate flash loan. The contract should only accept calls from your executor address and should never hold funds between transactions.

## Simulation before submission

Every liquidation should be simulated against the exact state it will execute in, including the oracle update you are backrunning. A competitive keeper runs this simulation in-process, using revm or a local fork, rather than through a remote `eth_call`, because each network round trip costs milliseconds.

A good simulation step checks:

- Health factor is below 1 after the oracle update, and the close factor limits how much debt you can repay
- Swap output with real pool state and slippage, not a quoted price
- Net profit after flash-loan fee, swap fees, gas and builder payment
- That the transaction does not revert on edge cases such as frozen reserves, paused markets or isolated-mode assets

Only bundles that pass simulation with a margin above your minimum should be sent.

## Latency budget

Measure end-to-end latency from "oracle update seen" to "bundle submitted". A competitive mainnet keeper usually aims for tens of milliseconds, not seconds. The main costs are:

| Step | Where time goes | How to cut it |
|---|---|---|
| Detect trigger | Mempool propagation to your node | Well-peered own node, colocated |
| Find affected positions | Scanning borrowers | Pre-sorted index of positions by liquidation price per asset |
| Simulate | EVM execution and state reads | In-process EVM with hot state cache |
| Sign and send | Key access and network | In-memory signer on a hardened host, persistent connections to builders |

Rust and Go are common for the hot path because of predictable latency; TypeScript works for monitoring and lower-competition markets.

## Multi-chain monitoring and alerting

Most profitable keepers run on several chains and several protocols. Run one worker per chain and protocol, sharing a common library for pricing, simulation and submission, so a failure on one chain does not stop the others. Track and alert on:

- Node lag versus the chain head, per chain
- Liquidations seen vs attempted vs won, per market
- Simulation failures and reverted transactions
- Executor gas balance and flash-loan availability
- Profit per liquidation after all costs

A sudden drop in win rate usually means a competitor improved, a protocol changed parameters, or your node fell behind. Alerts should reach a person within minutes.

## Key management

The executor key signs many transactions per day, so it must be online. Limit what it can lose:

- Keep only gas money on the executor address; sweep profits automatically to a multisig or cold wallet.
- Restrict the executor contract so only your executor address can call it, and only the owner multisig can withdraw.
- Run signing on a hardened host with no other services, or use a cloud KMS if you can accept its added latency.
- Use separate keys per chain, and keep a kill switch that pauses submissions without a deploy.

## How we build liquidation infrastructure

We design keepers in stages: start on managed RPC with private submission, prove profitability on one market, then add a dedicated node, in-process simulation and more chains as volume justifies it. That path keeps early infrastructure costs low while building toward the best infrastructure for DeFi liquidation bots for your target markets. Our [MEV protection architecture](/services/defi-mev-protection) and [flash loan attack simulation](/services/flash-loan-attack-simulation) work use the same simulation stack, and our [DeFi development](/services/defi-development-company) team builds the protocol side. To scope a keeper, [contact us](/contact).

## FAQ

### Do I need my own node to run a liquidation bot?

Not to start. Managed RPC providers work for testing and low-competition markets. On busy markets such as Aave on Ethereum mainnet, a dedicated node becomes necessary for mempool visibility, rate limits and latency.

### Is it better to run a liquidation bot on mainnet or a Layer 2?

Mainnet has larger positions and larger bonuses but intense competition and higher gas. Layer 2s have smaller positions, lower costs and different ordering rules. Many keepers start on a Layer 2 or a smaller protocol, then expand.

### Can a liquidation bot lose money?

Yes. Reverted transactions on L2s still pay gas, swaps can slip, and builder payments can exceed profit if simulation is wrong. Strict simulation and a minimum-profit check inside the executor contract limit those losses.
