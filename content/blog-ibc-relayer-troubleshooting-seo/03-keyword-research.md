# 03 — Keyword Research

**No measured volumes, difficulty or CPC.** No keyword tool was available (Ubersuggest needs authorization in claude.ai connector settings), and no GSC data exists for these terms. Priorities are qualitative, based on how the SERPs are made up (file 02) and the brief.

| Keyword | Intent | SERP observation | Decision |
|---|---|---|---|
| IBC relayer troubleshooting | Informational / procedural | Hermes troubleshooting docs, operator guides; no single guide | **Primary** (title, H1, slug, intro) |
| IBC stuck packets / stuck IBC packets | Problem-solving | Docs, incident posts, forums | Secondary (title, intro, FAQ 1) |
| hermes clear packets | Procedural, tool-specific | Hermes docs, operator guides | Secondary (Step 5) |
| IBC packet timeout | Informational | ibc-go docs, Skip Go docs | Secondary (Timeouts H2) |
| IBC client expired / expired IBC client | Problem-solving | ibc-go proposals page, governance proposals | Secondary (Step 2, recovery H2, FAQ 3) |
| frozen IBC client / IBC client misbehaviour | Informational | ibc-go docs | Secondary (Step 2 table, FAQ 3) |
| MsgRecoverClient | Technical | ibc-go docs, proposals | Secondary (recovery H2) |
| hermes pending packets / hermes query packet pending | Procedural | Hermes docs | Step 4 |
| relayer backlog | Monitoring | Hermes telemetry docs | Monitoring H2 |
| does restarting hermes fix stuck packets | Question | Forums | FAQ 2 |
| can a relayer forge IBC packets | Question | — | FAQ 5 (brief requirement) |
| can IBC relayer failure cause loss of funds | Question | Skip Go docs, incidents | FAQ 4 (brief requirement) |

## Semantic entities
Hermes, ibc-go, IBC classic / IBC v2, ICS-02, ICS-04, ICS-07, ICS-20, packet commitment, packet receipt, acknowledgement, timeout height / timestamp, MsgRecvPacket, MsgAcknowledgement, MsgTimeout, ORDERED / UNORDERED channels, light client, trusting period, unbonding period, misbehaviour, MsgRecoverClient, subject / substitute client, ADR-026, clear_interval, clear_on_start, telemetry, backlog metrics.

## Service page's separate commercial targets (not targeted here)
Cosmos SDK appchain development, Cosmos appchain development company, IBC integration services, Cosmos SDK developers. The blog links to the service page with partial-match anchors only.
