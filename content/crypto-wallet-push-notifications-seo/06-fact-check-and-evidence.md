# 06 — Fact-Check and Evidence

All checked **10 December 2026**. Status: **VP** verified against the primary source; **VS** verified through a reputable secondary report of the primary source; **AN** analysis that follows directly from cited sources; **SITE** copied from this site; **CO** approved company claim.

## Claims on the page

| # | Claim | Source | Source date | Status |
|---|---|---|---|---|
| 1 | Background notifications are low priority; "the system doesn't guarantee their delivery"; "don't try to send more than two or three per hour" | https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app (read via Apple's documentation JSON) | current | VP |
| 2 | Alchemy Address Activity webhook: max 100,000 addresses per webhook; tracks ETH, ERC-20, ERC-721, ERC-1155 transfers on 30+ EVM chains; `removed` = "Transaction is in a chain re-org & no longer in the canonical chain" | https://www.alchemy.com/docs/reference/address-activity-webhook | current | VP |
| 3 | Alchemy signature: HMAC SHA-256 over the raw body with the webhook signing key, header `X-Alchemy-Signature`; retries with exponential backoff on non-200 (up to 10 min Free/PAYG, 1 h Enterprise) | https://www.alchemy.com/docs/reference/notify-api-quickstart | current | VP (retry detail used as "Alchemy retries failed webhooks") |
| 4 | App Store Review Guideline 4.5.4: pushes not required for function; "should not be used to send sensitive personal or confidential information"; promotions only with explicit opt-in and an opt-out | https://developer.apple.com/app-store/review/guidelines/ | last updated 16 Oct 2026 | VP |
| 5 | USENIX Security 2025 "Blockchain Address Poisoning": two years, Ethereum and BSC, 270M attack attempts, 17M victims, 6,633 incidents, at least $83.8M losses; attacker addresses match first/last characters | https://www.usenix.org/conference/usenixsecurity25/presentation/tsuchiya; arXiv 2501.16681 | 2025 | VP (abstract) / VS (mechanics via arXiv summary) |
| 6 | Ethereum PoS: slots 12 s, epochs 32 slots; finality via justified/finalized checkpoints (Casper-FFG) | https://ethereum.org/developers/docs/consensus-mechanisms/pos/ | updated 8 Dec 2026 | VP |
| 7 | Geth `newHeads` fires on reorgs and "can emit multiple headers on the same height" | https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub | current | VP |
| 8 | Wyden letter (Dec 2023): governments demanded push records from Apple and Google; records can show app, time, phone and account, and "in some cases, the unencrypted text" | CNBC, 6 Dec 2023 (https://www.cnbc.com/2023/12/06/apple-and-google-phone-users-spied-on-through-phone-push-notifications.html). Primary (wyden.senate.gov press release and PDF) returned 403 to both fetchers | 6 Dec 2023 | VS |
| 9 | Apple: "Don't include customer information or any sensitive data… in a notification's payload. If you must… encrypt it"; decrypt with a notification service app extension; `mutable-content` = 1 | https://developer.apple.com/documentation/usernotifications/generating-a-remote-notification; …/modifying-content-in-newly-delivered-notifications | current | VP |
| 10 | Firebase: E2EE "works with FCM data messages, as standard notification payloads are handled by the operating system and cannot be decrypted by your app"; FCM "doesn't provide a built-in solution" | https://firebase.google.com/docs/cloud-messaging/encryption | current | VP |
| 11 | XMTP: backend pushes via APNs, FCM or HTTPS webhook; "Every push identifies an envelope. It contains no encrypted message, message content, inbox ID, or recipient secret" | https://xmtp.org/sdk/push-notifications/ (docs.xmtp.org redirects) | updated 22 Oct 2026 | VP |
| 12 | Push timing can be matched to a public transaction | Follows from #8 (push metadata includes time) and public chains | — | AN |
| 13 | FCM legacy HTTP/XMPP send APIs deprecated 20 June 2023; "shutdown begins on July 22, 2024"; HTTP v1 uses a short-lived OAuth 2.0 access token | https://firebase.google.com/docs/cloud-messaging/migrate-v1.md.txt (the HTML URL `/migrate-v1` now returns 404; the Markdown copy on firebase.google.com is linked) | current | VP |
| 14 | HTTP v1 "does not support nested JSON values in the `data` field"; string conversion required | Same as #13 | current | VP |
| 15 | FCM moving from registration tokens to Firebase Installation IDs; both co-supported; Admin SDK docs mark `token` deprecated, recommend `fid` | https://firebase.google.com/docs/cloud-messaging/send/admin-sdk; https://firebase.google.com/docs/cloud-messaging/manage-tokens; firebase-admin 14.6.0 typings (`TokenMessage` @deprecated) | current | VP |
| 16 | Device groups deprecated, "will stop working after September 29, 2027" | https://firebase.google.com/docs/cloud-messaging/migrate-off-device-groups | current | VP |
| 17 | September 2026: InstanceId server APIs and device groups deprecated, decommissioned 29 Sept 2027; no new users after 1 Jan 2027; Node.js Admin SDK ≤14.4.0 → ≥14.5.0 for topic subscriptions | https://firebase.google.com/docs/cloud-messaging/troubleshooting ("FCM legacy API deprecations") | Sept 2026 | VP |
| 18 | Max payload 4,096 bytes for notification and data messages | https://firebase.google.com/docs/cloud-messaging/customize-messages/set-message-type | current | VP |
| 19 | Android registration inactive 270 days → expired; refresh about monthly; delete on `UNREGISTERED` (404) or `INVALID_ARGUMENT` (400) when payload valid | https://firebase.google.com/docs/cloud-messaging/manage-tokens | current | VP |
| 20 | High-priority Android messages "should result in user-facing notifications"; otherwise may be deprioritized | https://firebase.google.com/docs/cloud-messaging/android-message-priority | current | VP |
| 21 | `AndroidConfigV2` preview: `remote_notification` (urgent) vs `background_sync` (batched/delayed) | https://firebase.google.com/docs/cloud-messaging/send/v2-api | current (Pre-GA) | VP |
| 22 | APNs JWT: refresh "no more than once every 20 minutes and no less than once every 60 minutes" | https://developer.apple.com/documentation/usernotifications/establishing-a-token-based-connection-to-apns | current | VP |
| 23 | APNs payload 4 KB (4,096 bytes), VoIP 5 KB; `apns-push-type` should be sent; mismatch/missing may cause error, delay or drop | https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns | current | VP |
| 24 | Don't retry `BadDeviceToken`, `Unregistered` etc.; `410` = token no longer valid for the topic | https://developer.apple.com/documentation/usernotifications/handling-notification-responses-from-apns | current | VP |
| 25 | Provisional authorization delivers quietly to notification centre history | https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications | current | VP |
| 26 | Android 13 (API 33) `POST_NOTIFICATIONS`; new installs: "notifications are off by default"; request in context (e.g. alert bell) | https://developer.android.com/develop/ui/views/notifications/notification-permission | current | VP |
| 27 | Web Push in Home Screen web apps on iOS 16.4+, Safari 16 on macOS 13+; permission from a user gesture, subscribe "immediately from the gesture's event handler" | https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers | current | VP |
| 28 | Push Protocol "previously known as EPNS"; docs site (push.org/docs) now covers Push Chain only; `push.org/docs/notifications/` returns 404; `pushchain/push-notifications-sdk` last pushed 4 June 2025 (not archived) | GitHub API and README; push.org/docs fetch; curl | 10 Dec 2026 | VP |
| 29 | WalletConnect is now Reown; `reown-com/notify-server` archived (last push 8 Apr 2025); `WalletConnect/web3inbox` archived; `notify-client-js` archived; Notify doc pages on docs.walletconnect.com and docs.reown.com return 404 | GitHub API (`archived: true`); https://docs.reown.com/llms.txt ("Reown (formerly WalletConnect)"); curl | 10 Dec 2026 | VP (status as observed; no shutdown announcement found, so the page says "do not start a new integration" rather than "shut down") |
| 30 | Reown's push server for WalletKit remains active (`reown-com/push-server`, pushed Oct 2026) | GitHub API | Oct 2026 | VP (file 06 only; not on page) |
| 31 | Legacy code: firebase-admin rejects non-string `data` values ("must only contain string values") | firebase-admin 14.6.0 `lib/messaging/messaging-internal.js` line 78 | 10 Dec 2026 | VP |
| 32 | Legacy code: Admin SDK error codes `messaging/registration-token-not-registered`, `messaging/installation-id-not-registered`; `InvalidRegistration` is a legacy-API name mapped internally | firebase-admin 14.6.0 `lib/messaging/error.js` | 10 Dec 2026 | VP |
| 33 | Legacy code: node-apn rejected results carry `status` + `response.reason`; `error` only for connection errors | https://github.com/node-apn/node-apn `doc/provider.markdown` | current | VP |
| 34 | `apn` npm package last release 2.2.0 on 20 Dec 2017 | `npm view apn time` | 10 Dec 2026 | VP |
| 35 | Sketch type-checks: TypeScript 7.0.2 `--strict`, firebase-admin 14.6.0, @types/node; local run: signature valid/tampered/short = true/false/false; duplicate, zero-value and removed events filtered | Scratch folder `C:\Users\pc\AppData\Local\Temp\claude\s\121019911556\scratchpad\pushts` (`alerts.ts`, `test.mjs`) | 10 Dec 2026 | VP |
| 36 | Single-chain non-custodial mobile wallet $47,000–$92,000 (incl. audit), 10–16 weeks | `data/costs.ts` `crypto-wallet-development-cost` table | 10 Dec 2026 | SITE |
| 37 | No published cost figure for a notification service alone | `data/costs.ts` grep for "notification": none | 10 Dec 2026 | SITE |
| 38 | Since 2014; 1,000+ projects; one project lead; client owns code/keys/data; independent audit of a frozen commit (contract code only); four ways; written scope and estimate | Approved claims list | — | CO |

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "routing them to millions of user devices" | Unsourced scale |
| "Alchemy Webhooks or The Graph subscriptions" | The Graph subscription route not verified |
| Notification text "Received {value} {asset}" | Contradicts Apple guidance and 4.5.4; replaced by content-free or encrypted design (#4, #9, #10) |
| Default thresholds ($10, HF 1.2 / 1.05, quiet hours 22–8) | Unsourced; preferences described without numbers |
| `isInvalidToken` list incl. `InvalidRegistration` | Legacy API error name; replaced with Admin SDK codes (#32) |
| "FCM and APNs each handle delivery to multiple tokens per user gracefully" | Vague; replaced by "one alert per event even with several devices, read state synced by your backend" |
| Non-running monitor and delivery classes | Replaced by the type-checked sketch (#35) |

## Facts researched but not used

- Firebase FAQ link `support/faq#deprecated-api-shutdown` (FAQ text no longer contains the section).
- Apple's Legal Process Guidelines change to require a judge's order for push data (only secondary reports found). Not stated.
- Push Chain mainnet/TGE timing (secondary sources only). Not stated.
- Tatum's confirmation defaults (vendor blog). Not stated.
- Time Sensitive interruption level entitlement details (entitlement page not machine-readable). Not stated.
