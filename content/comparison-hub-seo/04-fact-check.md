# Fact-Check: /comparison

All platform facts were checked against official documentation or official repositories on 11 December 2026. Every source link below returned 200 from the local build check.

| Claim on the page | Source |
|---|---|
| Ethereum finality: validators holding two-thirds of staked ETH finalize a checkpoint; 32 slots of 12 s per epoch | https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/ |
| Arbitrum withdrawals take about 6.4 days, a per-chain setting | https://docs.arbitrum.io/arbitrum-essentials/bridging/withdraw/tokens |
| Stylus supports Rust, C and C++; new activations paused on Arbitrum One | https://docs.arbitrum.io/stylus/gentle-introduction |
| OP Stack: ~2 s sequencer confirmation; finalized after the Ethereum block is finalized; 7-day Standard Bridge withdrawals | https://docs.optimism.io/op-stack/transactions/transaction-finality |
| Polygon PoS is checkpoint-anchored, not a rollup; Heimdall/Bor; milestone finality 2–5 s | https://docs.polygon.technology/pos/overview/ |
| Solana: votes aggregated into certificates; final at 80% of stake in one round or 60% in each of two | https://github.com/solana-foundation/solana-com/blob/main/apps/docs/content/docs/en/references/terminology.mdx (solana.com returned 429 to automated fetches) |
| Avalanche Snowman; finality described as sub-second and irreversible | https://build.avax.network/docs/primary-network |
| Fabric ordering: Raft, or BFT since v3.0; no forks | https://hyperledger-fabric.readthedocs.io/en/latest/orderer/ordering_service.html |
| Corda notaries check uniqueness and ordering; transactions only go to involved parties | https://github.com/corda/corda (docs.r3.com returned 403) |
| Besu: QBFT recommended, IBFT 2.0 for existing networks; two-thirds of validators sign | https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft |
| Optimistic rollup withdrawals "about a week on Arbitrum One and OP Mainnet; set per chain" (Quick Answer) | Arbitrum and OP Stack sources above |

## Removed or revised

- "US compliance fit" criterion became "Regulatory questions to raise", with a jurisdiction caveat and "no platform is compliant or non-compliant by itself".
- Proof of History is no longer described as Solana's consensus.
- The custodial wallet decider now says custody "can bring custody, security and licensing obligations, depending on the jurisdiction", not a blanket legal statement.
- Read-time estimates were removed from the cards.
- "Client" wording was removed from the FAQs.
- No throughput, TPS, fee, TVL, market-share or adoption figures appear on the hub.

## Company claims

Only "1,000+ projects since 2014" is used. It is an approved claim on record with the owner. No awards, client names, certifications, guarantees or past-client implications.
