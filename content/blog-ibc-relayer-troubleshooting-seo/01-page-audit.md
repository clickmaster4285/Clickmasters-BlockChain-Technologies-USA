# 01 — Page Audit

**Supported service page:** /services/cosmos-sdk-appchain-development (source `content/cosmos-sdk-appchain-seo/05-new-cosmos-appchain-content.md`, pages.mjs key `cosmos-sdk-appchain-development`). Not modified (per brief).

## What the service page already covers
- H2 "IBC Integration Services: Connecting Your Appchain" with H3s on how IBC works, ICA, ICQ, middleware, IBC v2, relayer operations, IBC vs traditional bridges.
- Relayer operations: Hermes for classic IBC; Cosmos Labs relayer for IBC v2; "alerts on packet backlogs"; "a relayer can delay a packet but cannot forge one".
- "After Mainnet" section: relayer backlogs, light-client expiry, runbooks for stuck packets.
- 17 FAQs; none is a troubleshooting procedure.

## Gap the blog fills
The service page states that relayer operations and stuck-packet runbooks are part of the service, but it does not explain how to diagnose a stuck packet, an expired or frozen client, or a timeout. That is informational, procedural intent that a commercial page should not carry. A supporting troubleshooting guide answers it and links back to the service page.

## Owner note (not changed)
Service page line ~241: "an expired client freezes the connection until governance intervenes" conflates **expired** and **frozen**. Under ibc-go, an expired client is not frozen; both block the connection and both need governance (`MsgRecoverClient`) to recover. Suggested wording: "an expired client blocks the connection until governance recovers it." Left for the owner because the brief forbids changes to the service page.

## Site audit (existing related content)
| URL | Focus | Overlap |
|---|---|---|
| /technologies/cosmos-blockchain-development | Legacy Cosmos tech overview | Low (no troubleshooting) |
| /process/cross-chain-bridge-architecture | Bridge designs | Low (architecture, not operations) |
| /howto/how-to-set-up-blockchain-monitoring | EVM / Tenderly monitoring | Low (no IBC) |
| /howto/how-to-implement-cross-chain-bridge | LayerZero, lock-and-mint | None |
| /services/blockchain-qa-testing-strategy | QA service | Linked for testing |
| /services/blockchain-disaster-recovery-planning | DR service | Linked for runbooks |
| /services/defi-bridge-security-advanced | Bridge security | Not linked (EVM focus) |

No page on the site covers IBC troubleshooting, Hermes commands, packet timeouts or client recovery.

## URL decision
The brief suggests `/howto/ibc-relayer-troubleshooting` "subject to existing URL conventions". Every supporting article for a service page in this project lives at `/blogs/<slug>` (content-page system, `data/blogs.ts` listing, `/sitemap-blogs.xml`, blog breadcrumb and BlogPosting schema). /howto pages are a separate legacy section with only one content-page entry. **Chosen URL: `/blogs/ibc-relayer-troubleshooting`**, with the brief's slug kept.
