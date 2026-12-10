# 02 — Competitor Research

Searched 10 December 2026 (WebSearch, US results). Three queries:

1. "crypto wallet push notifications development"
2. "wallet transaction alerts APNs FCM blockchain webhook notification service"
3. "web3 notifications protocol 2026 Push Protocol WalletConnect Notify XMTP"

## What ranks

| Type | Examples (no relationship) | Strengths | Weaknesses |
|---|---|---|---|
| Push vendors' blogs | OneSignal "ways your crypto app can use push" | Use-case lists | Marketing-led (price alerts, promotions); no privacy, reorgs or poisoning |
| Wallet SDK docs | WalletConnect/Reown WalletKit push docs (several now 404), MetaMask support on wallet notifications | Product-accurate | Product-specific; several pages moved or removed |
| Chain data providers | Alchemy webhooks, QuickNode Notify, Tatum notifications, Avalanche webhook tutorial | Concrete webhook mechanics, confirmations | Vendor-centric; little on payload privacy or permission rules |
| Notification protocols | Push Protocol (EPNS), WalletConnect Notify, XMTP; aggregator comparisons (Chainstack, Chainscore) | Concept of wallet-addressed messages | Many comparisons are stale: Notify archived, Push docs now about Push Chain |
| Engineering blogs | Coinbase "Building a notification platform", a dev.to self-hosted wallet post on push metadata | Real architecture, privacy concern raised | Not buyer-oriented, not dated |
| Agency service pages | Few strong matches | Commercial intent | Usually a bullet in a wallet development page |

Typical competitor page, scored with the rubric in file 10: **≈ 38 / 100** (good on "what to send", weak on confirmation rules, privacy, platform deadlines and dates; several cite discontinued protocols).

## Gaps this page fills

1. **Privacy stated precisely:** what Apple/Google, webhook providers and the wallet's own server learn, with Apple's payload guidance, Firebase's E2EE note and the 2023 Wyden letter.
2. **Confirmation stages** (pending / included / final) tied to reorg evidence from Geth and Alchemy docs.
3. **Address poisoning** as a reason not to alert on every transfer (USENIX Security 2025 figures).
4. **Dated platform rules** (FCM legacy shutdown, FIDs, September 2026 deprecations, AndroidConfigV2 preview, APNs token rules, Android 13 permission, iOS 16.4 Web Push, App Store 4.5.4).
5. **Protocol status check** (Push Protocol, WalletConnect Notify, XMTP) as of 10 December 2026.
6. **A type-checked handler** that verifies the webhook, drops reorged/duplicate/zero-value events and sends a content-free push.
7. A buyer path: roles, process, cost starting point.
