# 06 — Fact-Check and Evidence

All sources were checked on 16 December 2026. Command syntax was taken from the USAGE blocks in the Hermes documentation pages, which were fetched and parsed. Commands were **not executed** against a live chain: no test environment with two IBC-connected chains was available, so no command output is shown or claimed in the article.

## Versions
| Item | Value | Source |
|---|---|---|
| Hermes | v1.13.x (latest release v1.13.3) | github.com/informalsystems/hermes/releases. The documentation site labels itself with older versions (v1.10.3 / v1.12.0 in page titles), so the article tells readers to confirm flags with `hermes help <COMMAND>` |
| ibc-go | v11.3.0 latest (December 2026); repo moved to lfdt-ibc/ibc-go | github.com/lfdt-ibc/ibc-go/releases |
| Channel orderings | ibc-go supports ORDERED and UNORDERED only | ibc-go docs; `content/cosmos-sdk-appchain-seo/03-technical-research.md` |

## Hermes commands (verified syntax)
| Command | Doc page | Note in article |
|---|---|---|
| `hermes config validate`, `hermes --config <PATH> config validate` | configuration | — |
| `hermes logs set-log-level --log-filter ibc --log-level debug` | advanced/troubleshooting/log-level | Needs `[tracing_server]` enabled |
| `hermes query clients --host-chain` | queries/client | — |
| `hermes query client status --chain --client` | queries/client | Doc: "whether it is active, frozen or expired" |
| `hermes query client state --chain --client` | queries/client | — |
| `hermes query connection end --chain --connection` | queries/connection | — |
| `hermes query channel end / ends --chain --port --channel` | queries/channel | — |
| `hermes query packet pending / pending-sends / pending-acks --chain --port --channel` | queries/packet | Descriptions paraphrased from the doc |
| `hermes query packet commitment / ack ... --sequence` | queries/packet | — |
| `hermes clear packets --chain --port --channel [--packet-sequences] [--key-name] [--counterparty-key-name]` | commands/relaying/clear | Doc: "clears outstanding packets on a given channel in both directions, by issuing the appropriate packet-recvs and packet-acks". The article does **not** claim that `clear packets` submits timeouts |
| `hermes health-check` | — | **Omitted**: the doc page could not be extracted, so its syntax is unverified |
| `hermes update client` | — | Omitted (seen only in an unrelated example) |

## Hermes configuration and telemetry
- `[mode.clients] refresh` defaults to true; `[mode.packets] clear_on_start` defaults to true, `clear_interval` defaults to 100 blocks (configuration description page; packet clearing page).
- Gas price ≥ chain minimum-gas-prices; out of gas; `max_tx_size`; `historical_entries` > 0; clock drift; pruned nodes cause uncleared pending packets (archive node or larger pruning window); insufficient funds. Source: cross-component troubleshooting page.
- Telemetry: off by default; metrics reset on restart; zero packet workers means no relaying; metric names `backlog_size`, `backlog_oldest_sequence`, `wallet_balance`, `broadcast_errors_total`, `simulate_errors_total`, `client_updates_submitted_total`, `ws_reconnect_total`, `client_misbehaviours_submitted_total` (telemetry operators page).

## Protocol claims
| Claim | Source |
|---|---|
| Commitment on send; receipt (unordered) or next-receive sequence (ordered) on receive; ack written on destination; ack or timeout deletes commitment | ICS-04 spec; IBC lifecycle docs |
| Timeout is a proof of absence of the receipt after the deadline, measured on the destination; ack and timeout mutually exclusive; packet settles at most once | IBC lifecycle docs ("A timeout is a proof of absence"; "Acknowledgement and timeout are mutually exclusive") |
| A timeout on an ORDERED channel closes the channel | ICS-04 spec |
| If the sending application's ack or timeout callback always reverts, the commitment is never deleted | IBC lifecycle docs ("A packet can also settle never") |
| ICS-20 refunds on timeout and on error ack | ICS-20 spec |
| The source verifies the timeout proof with its light client of the destination, so that client must be updated past the deadline | ICS-04 timeout verification (proof checked against the counterparty consensus state); an inference stated as protocol behaviour, consistent with the lifecycle docs ("the client proves non-membership of the receipt path on the destination chain, and returns the counterparty's timestamp at that height") |
| Expired: trusting period passed since last update; causes include relayers stopping and unplanned counterparty upgrades | ibc-go governance proposals page |
| Frozen: misbehaviour (two valid conflicting headers); "cannot be updated under any circumstance except via a governance proposal" | ibc-go governance proposals page |
| `MsgRecoverClient` from ibc-go v8 replaced `ClientUpdateProposal`; subject and substitute; keep the substitute active during voting; create the substitute after the subject is stuck; one client per recovery | ibc-go governance proposals page; ADR-026 |
| Trusting period recommended at 2/3 of the unbonding period; must be less than the unbonding period | ADR-026; ICS-07 spec |
| A relayer cannot forge proofs; it can delay or withhold | ICS-02/ICS-04 (proofs verified by the light client); service page line 210 |
| IBC v2: no connection or channel handshake; packets addressed between light clients; different relayer | IBC lifecycle docs (source/destination client model); service page |
| ICS-20 tokens over a different channel have a different denomination trace | ICS-20 spec (denomination prefixed with port/channel) |

## Statements deliberately avoided
- No claim that restarting fixes clients or channels.
- No claim that IBC removes all cross-chain risk.
- No error messages, log lines, chain IDs, benchmarks or performance figures.
- No recommendation to change trusting periods or bypass verification.
- No claim that Hermes supports IBC v2.
