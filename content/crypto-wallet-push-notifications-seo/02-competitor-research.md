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


---

## 11 December 2026: ranking pages read in full

Searched "crypto wallet push notifications" and "web3 wallet transaction notifications API" (US results). Results: MetaMask's help centre in about ten locales, OneSignal, WalletConnect/Reown docs, Zerion, the Push (EPNS) app, and data-provider docs (Avalanche, Tatum, Blocknative, Privy, Moralis, Helius, OKX). We read five pages in full; the dev.to self-hosted wallet post and Blocknative's Notify API post now return 404.

| Page | Type, date | Covers | FAQ | Weaknesses |
|---|---|---|---|---|
| OneSignal, "5 Ways Your Crypto Wallet Can Use Push Notifications" | Push vendor, 2022 | Price alerts, transaction status, 2FA messages, education, geo-targeting | None | 2022; no APNs/FCM detail, confirmations, privacy or security alerts beyond 2FA |
| MetaMask Help Center, "How to manage wallet notifications" | Wallet help, current | Activity alerts (send, receive, staking, bridging, swaps, buys, NFTs), default on, per-account and product settings, Extension/Mobile/Portfolio | None | User help, not design guidance |
| Zerion, "Push-notifications for DeFi" | Wallet vendor, 2019 (updated Sep 2026) | Transaction types, CDP liquidation risk, Compound rates, browser and Android push | None | Content still describes 2019-era MakerDAO CDP and Compound alerts |
| Tatum, "How Blockchain Notifications Power Wallet & Transaction Tracking" | Data vendor, Dec 2025 | Webhooks vs polling, event types, confirmation counts, Tron reorgs, payload templates | None | Product claims (e.g. "12× faster") without method; nothing on the user-facing side |
| Avalanche docs, "Send Push Notifications" tutorial | Chain docs, undated | OneSignal web push from a webhook, hashed address as external ID | None | Web push only; fires on first event with no confirmation wait, no dedup, no retries |

### Coverage compared

Every competitor covers transaction alerts and four cover opt-in. Only MetaMask shows the **user-side settings** (activity vs product, per account, per surface), and only MetaMask and Zerion list swap, bridge, staking or NFT events. Our page led on security alerts, confirmations, reorgs, privacy, address poisoning, platform rules and code, but it had no settings section, no in-app inbox, and no swap, bridge or staking row.

### Added on 11 December

1. Alert-table rows: incoming transfers now name NFTs and silence unknown tokens; new row for swap, bridge and staking completion.
2. H3 "Notification settings users expect": categories, per-account and per-chain choices, thresholds, quiet hours and grouping, an in-app inbox. MetaMask's help page cited as the reference.
3. FAQ "Can users choose which notifications they get?"

### Where our page leads

No competitor covers confirmation stages, privacy toward Apple, Google and webhook providers, address poisoning, FCM and APNs rule changes, protocol status (Notify archived, Push Protocol's pivot), or gives working handler code. None of the five has an FAQ.
