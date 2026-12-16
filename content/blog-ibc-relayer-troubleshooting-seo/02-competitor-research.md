# 02 — Competitor and SERP Research

Searches run 16 December 2026 (web search, US results): "IBC relayer troubleshooting stuck packets hermes", "IBC client expired how to fix MsgRecoverClient stuck channel", "IBC transfer stuck pending tokens not arrived timeout refund cosmos", "hermes clear packets guide relayer operators cosmos". No rank-tracking or volume tool was available, so positions are not reported.

## What ranks
| Result type | Examples | What it does well | Gap |
|---|---|---|---|
| Official relayer docs | hermes.informal.systems (commands, packet clearing, cross-component troubleshooting, telemetry) | Authoritative syntax and config | Reference, not a diagnostic order; pages scattered; docs header versions lag releases (v1.10.3 / v1.12.0 labels vs v1.13.x releases) |
| Official IBC docs | docs.cosmos.network/ibc (governance proposals for client recovery, ADR-026, IBC lifecycle) | Precise protocol semantics | No link to relayer operations |
| Release notes / changelogs | github.com/informalsystems/hermes releases, ibc-rs changelog | Bug fixes for clearing | Not a guide |
| Chain operator guides | Evmos, Celestia, Sei, Haqq relayer pages | Setup steps, example commands with real chain IDs | Setup-focused; little on clients or timeouts; Evmos page describes `tx raw packet-recv` as experimental |
| Wallet / routing docs | Skip Go transaction support and failure cases | User-side explanation of pending and timeouts | Not operator-focused |
| Incident write-ups | Sifchain–Terra IBC connection history (Medium) | Real example of relaying stuck packets and a stalled client | Single incident, dated |
| Governance proposals | Polkachu proposal pages (MsgRecoverClient examples) | Shows recovery is a governance action | No explanation |
| Forums | Cosmos forum "Problems with go relayer" | Real operator questions | Unresolved, mixed versions |

## Gaps this article fills
1. One diagnostic order (relayer → client → channel → packets → timeouts) instead of scattered reference pages.
2. A clear expired-vs-frozen comparison with the recovery path for each.
3. An accurate answer to "will funds be lost?", separating ICS-20 refund behaviour from cases that block a timeout.
4. Explicit IBC classic vs IBC v2 scope and Hermes version scope.
5. Warnings against unsafe fixes (trusting-period changes, new channels without migration, repeated restarts).

## Not copied
No competitor text, chain IDs or command output reused. Example chain IDs in operator guides (for example haqq_11235-1) are not used; placeholders only.
