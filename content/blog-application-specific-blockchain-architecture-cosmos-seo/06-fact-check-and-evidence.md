# 06 — Fact Check and Evidence

All checks were done on 22 December 2026. Documentation claims were checked by a subagent against official docs, and all 15 were confirmed. Exceptions are noted below.

## Documentation claims

| Article claim | Source | Verified wording or note |
|---|---|---|
| Two layers: CometBFT plus the SDK application, linked by ABCI | https://docs.cosmos.network/sdk/latest/learn/intro/sdk-app-architecture | Read in full by the competitor agent |
| Object-capability model | https://docs.cosmos.network/sdk/latest/guides/module-design/ocap.md | "An object can send a message to another object only if it holds a reference to it." |
| ABCI 2.0 arrived in CometBFT 0.38 | https://docs.cosmos.network/sdk/latest/guides/abci/abci.md | "CometBFT version 0.38 included a new version of ABCI (called ABCI 2.0)". The article does not tie it to a specific SDK version. |
| FinalizeBlock replaces BeginBlock, DeliverTx and EndBlock; CheckTx gates the mempool | https://docs.cosmos.network/cometbft/latest/spec/abci/Methods.md | "equivalent to the call sequence BeginBlock, [DeliverTx], and EndBlock in ABCI 1.0" |
| Multistore with a single root; IAVL; InitChain calls InitGenesis | https://docs.cosmos.network/sdk/latest/learn/concepts/store.md | "the Cosmos SDK uses IAVL, a versioned AVL Merkle tree"; "During InitChain, BaseApp calls each module's InitGenesis" |
| gentx and collect-gentxs | https://docs.cosmos.network/sdk/latest/guides/upgrades/cosmovisor.md | Shows the example commands `simd genesis gentx` and `simd genesis collect-gentxs` |
| More than 2/3 to commit; 1/3+ can halt | https://docs.cosmos.network/cometbft/latest/spec/consensus/Byzantine-Consensus-Algorithm.md | "any 1/3+ coalition of validators can halt the blockchain by not broadcasting their votes" |
| max_gas −1 means unlimited; x/consensus changes params without an upgrade | https://docs.cosmos.network/sdk/latest/modules/consensus/README.md | "Maximum gas per block (-1 for unlimited)"; "without a software upgrade" |
| Vote extensions are enabled by a consensus parameter | Same | "Block height at which vote extensions are enabled (0 to disable)" |
| Sentry nodes | https://docs.cosmos.network/hub/latest/validators/security.md | "A validator that peers directly with the internet can be found and flooded." |
| Tombstoning on double-sign; liveness failures only jail | https://docs.cosmos.network/sdk/latest/modules/slashing/README.md | "they can not rejoin the validator set"; "Liveness slashes do NOT lead to a tombstoning." |
| x/upgrade halts at height; plans typically come from governance | https://docs.cosmos.network/sdk/latest/modules/upgrade/README.md | Quoted in the article |
| Cosmovisor does not auto-download by default | Cosmovisor guide | "By default, cosmovisor will not auto-download new binaries." |
| Relayers cannot forge packets | https://ibcprotocol.dev/docs/ibc/02-how-ibc-works/01-overview.md | Quoted in the article |
| Relayers are permissionless | Not claimed | The agent did not confirm it, and Hub docs mention permissioned relaying for IBC v2. The article only says relayers are trusted for liveness, not correctness. |
| trustingPeriod < unbondingPeriod | https://ibcprotocol.dev/docs/ibc/spec/client/ics-007-tendermint-client/README.md | `assert(clientState.trustingPeriod < clientState.unbondingPeriod)` |
| Hermes default is 2/3 of unbonding | https://hermes.informal.systems/documentation/configuration/description.html | "Default: 2/3 of the unbonding period for Cosmos SDK chains"; "It should be significantly less than the unbonding period." |
| IBC v2 removes handshakes; RegisterCounterparty | https://ibcprotocol.dev/docs/ibc/spec/IBC_V2/README.md | Quoted in the article. The "Eureka" name is not used, because it was not found in the docs. |
| ibc-go v10 adds a v2 transfer stack | https://ibcprotocol.dev/docs/ibc-go/latest/migrations/v8_1-to-v10.md | "To add IBC v2 support, wire up a new transfer stack." |
| Partial Set Security | https://cosmos.github.io/interchain-security/features/partial-set-security | Quoted in the article |

## Live-chain figures

The source is data/snapshot-2026-12-22.json.txt. Every table value in the article was taken from that file.

| Article figure | Snapshot value |
|---|---|
| Modules per chain | 33 (Hub), 44 (Osmosis), 41 (dYdX), 34 (Celestia), 42 (Injective), 39 (Akash) |
| Validators | Hub 180/180, Osmosis 30/30, dYdX 21/21, Celestia 95/100, Injective 43/43, Akash 69/100 |
| Average block time over 1,000 blocks | 5.62, 0.93, 0.92, 2.83, 0.61, 5.81 s |
| max_gas | Hub 75M, Osmosis 300M, Injective 150M; dYdX, Celestia and Akash −1 |
| max_bytes | Hub 2,000,000; Celestia 33,554,432. The article's "2 MB to 32 MB" range is based on these. |
| Double-sign slash 0% | dYdX and Injective |
| Unbonding | 14 to 21 days. Osmosis 1,209,600 s; Celestia 1,213,200 s (14.04 days); the others 1,814,400 s. |
| Governance values | Taken from the /cosmos/gov/v1/params/tallying responses |
| dYdX vote extensions | enable height 17,560,004. Akash returned `abci: null`; the other four returned 0. |
| Versions | Hub v0.53.9-rc1 (written as "v0.53 release candidate"); Osmosis v0.50.14-v30-osmo; dYdX v0.50.6-…; Celestia v0.52.12; Injective v0.50.15-inj.4; Akash v0.53.9-akash.0 |
| CometBFT versions | 0.38.26, 0.38.26, 0.38.5, 0.38.17, 1.0.1, 0.38.26 |
| ibc-go versions | v10.7.0 (Hub, Akash); v8.x on the others |
| Light clients | 653 total. 457 at the 2/3 ratio (0.66–0.6675); 74 below 0.5, of which 17 have under a day; 12 at 0.95 or above. "Other 50% to 95%" = 110 (image only). |
| Optional module counts | feegrant 5/6; packet-forward middleware 4/6; wasm 4/6; tokenfactory 3/6; IBC rate limit 3/6 (Hub and dYdX `ratelimit`, Osmosis `rate-limited-ibc`); ibchooks 2/6; circuit 1/6 |
| ICS provider | ICS provider = Cosmos Hub only. Akash's `provider` module is its own compute-provider marketplace, as stated in the article. |
| Validator arithmetic | Required online = floor(2N/3) + 1 with equal power: N=4 → 3; 7 → 5; 9 → 7; 10 → 7; 13 → 9; 21 → 15 |

## Claims deliberately not made

- No TPS, throughput or performance promises. Block times are measured observations, labelled as not transferable.
- No search volumes, CPC or difficulty.
- No client names, results or testimonials. The commodity settlement architecture is labelled hypothetical in the text and in its image.
- No claim that relayers are permissionless, and no use of the "IBC Eureka" name.
