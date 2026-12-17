# 01 — Page Audit (legacy state)

**URL:** https://clickmastersblockchaintechnologies.com/services/crypto-wallet-push-notifications
**Audited:** 10 December 2026, from `data/services.ts` and the legacy markdown sources, before registration.

## Where the legacy page came from

| Source | What it holds |
|---|---|
| `data/services.ts` (one entry, `slug: "crypto-wallet-push-notifications"`, ~line 3797) | Title, four sections (one text, three code blocks), one FAQ, three `internalLinks` |
| `md/services/06_to_08_wallet_advanced.md` (~line 349 onward) | Markdown source of the same page ("Crypto Wallet Push Notifications and Alerts \| Clickmasters") |
| `data/md-services.js` (~10974–10991) | Mirror of the same text and code (not routed at this URL) |
| `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json` | No entry before this change |

**Duplicates:** none. `slug: "crypto-wallet-push-notifications"` appears once in `data/services.ts`.

## Legacy page (before)

| Element | Value |
|---|---|
| Title (source) | "Crypto Wallet Push Notifications — Real-Time Blockchain Transaction Alerts" (71 characters; over 60 with suffix) |
| Meta description | None of its own (template fallback) |
| H2s | "Notification Architecture", "Blockchain Event Monitoring", "Push Notification Delivery", "User Notification Preferences", then template blocks |
| Body | ~150 words of prose, ~170 lines of JavaScript/TypeScript, one FAQ |
| Images | None |

## Errors found

| # | Legacy content | Problem | Severity |
|---|---|---|---|
| 1 | `BlockchainEventMonitor` calls `this.verifySignature`, `this.db.wallets`, `this.notificationService` | None is defined on the class; the code cannot run as written. Signature verification is never shown (no HMAC, no constant-time compare) | High |
| 2 | `sendFcm` passes `data: notification.data`, which contains `amount: value` (a number) | Firebase Admin SDK rejects non-string data values ("data must only contain string values", verified in firebase-admin 14.6.0 `messaging-internal.js`); every FCM send would fail | High |
| 3 | `isInvalidToken` matches `'InvalidRegistration'`, `'Unregistered'`, `'BadDeviceToken'` in `error.message` | `InvalidRegistration` is a legacy FCM API error; the Admin SDK reports `messaging/registration-token-not-registered` (and `messaging/installation-id-not-registered` for FIDs), so dead FCM registrations are never pruned | High |
| 4 | `sendApns` throws `new Error(result.failed[0].error)` | In the `apn` library, rejected notifications carry `status` and `response.reason`; `error` is set only for connection errors (node-apn `doc/provider.markdown`). `Unregistered`/`BadDeviceToken` become `Error(undefined)`, so dead APNs tokens are never pruned | High |
| 5 | `apn.Provider(...)` from the `apn` npm package | Last released 20 Dec 2017 (2.2.0, npm registry); the maintained fork is `@parse/node-apn` (8.2.0, Nov 2026) | Medium |
| 6 | Notification title/body "Received {value} {asset}" | Puts amounts and assets in the push text, which passes through Apple/Google and shows on the lock screen; Apple's payload guidance and App Store guideline 4.5.4 advise against sensitive data in pushes | High |
| 7 | No handling of `removed` (reorg), duplicates or zero-value transfers | Alchemy marks reorged logs `removed`; Alchemy retries failed webhooks; zero-value transfers are the main address-poisoning lure (USENIX Security 2025) | High |
| 8 | "Real-time events via Alchemy Webhooks or The Graph subscriptions" | The Graph subscription claim not verified; removed | Low |
| 9 | "routing them to millions of user devices" | Unsourced scale claim | Medium |
| 10 | Preferences: "$10 default", "health factor drops below 1.2", "HF < 1.05", quiet hours 22–8 | Unsourced defaults presented as standard | Low |
| 11 | `explorerUrl: https://etherscan.io/tx/...`, `network: 'ETH_MAINNET'` while the architecture names Polygon | Mainnet-only links and webhook for a multi-chain design | Low |
| 12 | `note.badge = 1`, `note.sound = 'ping.aiff'` | Badge always 1; custom sound requires a bundled file | Low |
| 13 | FAQ: "FCM and APNs each handle delivery to multiple tokens per user gracefully" | Vague; APNs takes one request per device token; read-state sync is your backend's job | Low |
| 14 | Webhook host `dashboard.alchemyapi.io/api/create-webhook` | Current Alchemy docs use `dashboard.alchemy.com`; both hosts still answer (401 unauthenticated), so not stated as broken | Low |
| 15 | No mention of FCM legacy API shutdown (2024), FIDs, Android 13 permission, APNs token rules, Web Push on iOS, or notification protocols' status | Outdated | Medium |
| 16 | `internalLinks`: `/crypto-wallet-development/`, `/crypto-wallet-app-development/`, `/how-to-build-crypto-wallet/` | Legacy root-relative format; `/crypto-wallet-app-development/` matches no page in the repo | Medium |
| 17 | Title > 60 characters with suffix; no meta description | On-page basics | Medium |
| 18 | No privacy, cost, process, ownership or CTA content beyond the template | Gaps | Medium |

## What is worth keeping

The basic architecture (server-side watcher → processor → APNs/FCM → device), per-user preferences, multiple devices per user, and security alerts for recovery attempts. All are kept, corrected and sourced.
