<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: service depth page under /services/crypto-wallet-development (no nav item; not a pillar child). The wallet hub links here twice ("push notifications via APNs and FCM", "push notifications") and its linking plan (crypto-wallet-development-seo/08 ~23) names this URL the "Satellite feature page"; /services/web3-mobile-app-development links here from its backend section ("push notifications for crypto wallets"); /services/biometric-wallet-authentication and /services/social-recovery-wallet link here for alerts.
SEO title: Crypto Wallet Push Notifications | ClickMasters
Meta description: Crypto wallet push notifications: on-chain event monitoring, APNs and FCM delivery, reorg-safe transaction alerts, security alerts and private payloads.
URL: /services/crypto-wallet-push-notifications
Breadcrumb: Home › Services › Crypto Wallet Push Notifications
Primary keyword: crypto wallet push notifications (secondary: crypto wallet notifications, wallet transaction alerts, blockchain push notifications, web3 push notifications, crypto transaction notifications, wallet security alerts, APNs and FCM for crypto wallets, address activity webhook, push notification privacy for wallets, Push Protocol / WalletConnect Notify alternatives)
Not targeted (owned elsewhere): "crypto wallet development" (/services/crypto-wallet-development), "Web3 mobile app development" (/services/web3-mobile-app-development), "social recovery wallet" (/services/social-recovery-wallet), "biometric wallet authentication" / "passkey wallet" (/services/biometric-wallet-authentication), "hardware wallet integration" (/services/hardware-wallet-integration), "blockchain monitoring and alerting" for protocol operators (/howto/how-to-set-up-blockchain-monitoring), "blockchain maintenance and support" / "smart contract monitoring" (/services/blockchain-post-launch-support), "crypto wallet key management" (/process/crypto-wallet-key-management), "crypto wallet development cost" (/cost/crypto-wallet-development-cost).
Company claims: approved "since 2022", "1,000+ projects", US focus, one project lead, client owns code/keys/accounts, independent audit of a frozen commit before launch (smart contract code only), four ways to work, written scope and estimate after a first call. No wallet clients or past projects claimed; every named vendor, protocol and wallet is a public example with no relationship. Price: one labelled starting point copied from /cost/crypto-wallet-development-cost; no published figure exists for a notification service alone, so none is given. Not used: client names, NDA, fixed price, 24/7, uptime, SLA, awards, "compliant". Not legal advice; ClickMasters is an engineering firm. External facts are dated and sourced (file 06).
-->

# Crypto Wallet Push Notifications: Transaction and Security Alerts

**Crypto wallet push notifications tell a user, on their phone or browser, that something happened to their wallet: funds arrived, a transaction confirmed or failed, a token approval was granted, a new device signed in or a recovery started. A blockchain cannot push to a phone, so a server watches the chain and sends alerts through Apple Push Notification service (APNs), Firebase Cloud Messaging (FCM) or Web Push. We design and build that pipeline for US wallet teams, fintech and consumer apps, with confirmation rules that survive reorgs and payloads that do not hand balances to third parties.**

**[Book a Free Strategy Call](/contact)** · [See what Apple, Google and your server learn from each alert](#privacy-what-apple-google-and-your-server-learn)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You own the notification service, the push credentials and the data

> - **Who this is for:** product and engineering leads at self-custody wallets, fintech and consumer apps with a wallet inside, and teams whose current alerts are late, duplicated or missing.
> - **The short version:** watch the chain on a server, decide per alert type when a transaction counts as real, send a short alert that names no amounts or addresses, and fill in the details on the device. Keep the address-to-device table as private as the keys.
> - **What this page is not:** a guide to building the whole wallet (see our [crypto wallet development services](/services/crypto-wallet-development)) or to monitoring a protocol's own contracts (see [how to set up blockchain monitoring](/howto/how-to-set-up-blockchain-monitoring)). Nothing here is legal advice.

---

## How Crypto Wallet Push Notifications Work

Phones do not keep a wallet app running to watch the chain. Apple's documentation says background notifications are low priority, that "the system doesn't guarantee their delivery," and advises not to "send more than two or three per hour" ([Apple Developer](https://developer.apple.com/documentation/usernotifications/pushing-background-updates-to-your-app), checked 10 December 2026). So every reliable wallet alert starts on a server. The pipeline we build has five parts:

| Part | What it does | Typical choices (examples, no relationship) |
|---|---|---|
| Chain watcher | Sees new blocks, transfers and contract events for the addresses and contracts you care about | Your own node with WebSocket subscriptions, or a provider webhook such as Alchemy's Address Activity webhook (up to 100,000 addresses per webhook, per Alchemy's docs) |
| Event processor | Checks the webhook signature, drops duplicates, spam and reorged events, and decides which users care | A small service and a queue |
| Rules and preferences | Applies each user's choices: which alerts, which addresses, minimum amounts, quiet hours | Your database |
| Push sender | Sends to each registered device and removes dead registrations | APNs, FCM, Web Push |
| App on the device | Shows the alert, fetches details over your API and opens the right screen | iOS notification service extension, Android messaging service, service worker |

A transfer alert then runs in four steps:

1. A transaction touching a watched address is included in a block.
2. The watcher sees it and the processor matches the address to the users who watch it.
3. The push sender sends each of their devices a short alert.
4. The app fetches the transaction details from your API and shows them once the user opens it.

The same pipeline carries security alerts from your own contracts, for example a recovery started on a [social recovery wallet](/services/social-recovery-wallet), where a delay protects the owner only if the alert reaches them.

## Which Alerts a Wallet Should Send

Not every on-chain event deserves a buzz. We sort alerts by what the user would lose by missing them:

| Alert | Trigger | When to send | Default |
|---|---|---|---|
| Recovery started or guardians changed | Your account contract's events | At once, on inclusion | On, cannot be turned off without a warning |
| New device or session signed in | Your backend | At once | On |
| Token approval or permit to a new spender | `Approval` events and signed permits your app sees | At once | On |
| Outgoing transaction confirmed or failed | The user's own transaction | On inclusion; failures and replacements at once | On |
| Incoming transfer (tokens and NFTs) | Transfers to the address | On inclusion, or at finality for large amounts | On, above a minimum the user sets; unknown tokens and NFTs from strangers stay silent |
| Swap, bridge or staking action completed | The user's own swap, bridge transfer, stake or unstake reaching its final step | When the last leg lands; bridges and unstaking can take minutes to days | On |
| Lending position near liquidation | Health factor read from the protocol | When it crosses the user's threshold | Opt-in |
| Price alerts | Price feed | When the user's target is hit | Opt-in |
| Product news and offers | Marketing | Only with explicit consent | Off |

Two rules shape this table. Security alerts come first, because a delay, a limit or a recovery is only useful if the owner hears about it in time. And promotional pushes need consent: Apple's App Store Review Guidelines (section 4.5.4) say push notifications "should not be used for promotions or direct marketing purposes unless customers have explicitly opted in," with a way to opt out ([App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), last updated 16 October 2026).

### Notification settings users expect

Users switch off a wallet's alerts the first time they feel noisy, and they usually never switch them back on. The settings screen is where you prevent that. MetaMask's help centre is a useful reference for what a large wallet offers: activity notifications for sends, receipts, staking, bridging, swaps and purchases, kept separate from product notifications, with push and per-account switches ([MetaMask Help Center](https://support.metamask.io/configure/wallet/notifications/), checked 11 December 2026; no relationship). The screen we design usually has:

- **Categories, not one master switch.** Security, activity, DeFi positions, price alerts and product news each get their own switch. Security alerts warn before they can be turned off.
- **Per-account and per-chain choices.** A user with a trading account and a savings account rarely wants the same alerts for both.
- **Thresholds.** A minimum amount for incoming transfers, and the user's own liquidation and price levels.
- **Quiet hours and grouping.** Non-urgent activity is grouped into one alert; security alerts are never held back.
- **An in-app inbox.** Every alert is also stored in the app, so a push that the operating system dropped, or that arrived while notifications were off, can still be read.

### Spam and address poisoning

Many incoming transfers are bait. In address poisoning, an attacker sends a zero-value or tiny transfer, or a fake token, from an address whose first and last characters match one the victim uses, hoping the victim copies it from their history. A USENIX Security 2025 study measured two years of Ethereum and BNB Smart Chain activity and found 270 million attack attempts against 17 million victims, with at least $83.8 million lost in 6,633 incidents ([Tsuchiya et al., USENIX Security 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/tsuchiya), checked 10 December 2026). A wallet that alerts on every incoming transfer helps the attacker. We suppress zero-value transfers and unknown tokens by default, never show shortened addresses such as "0x12…ab" in a notification, and flag look-alike senders in the app.

## When to Alert: Pending, Confirmed and Final

A transaction can be seen and then disappear. On Ethereum, a block becomes final only when checkpoints are justified and finalized across epochs of 32 slots of 12 seconds each ([ethereum.org](https://ethereum.org/developers/docs/consensus-mechanisms/pos/), updated 8 December 2026). Before that, a reorganization can replace recent blocks. Geth's documentation notes that its `newHeads` subscription "can emit multiple headers on the same height" when that happens ([Geth docs](https://geth.ethereum.org/docs/interacting-with-geth/rpc/pubsub)), and Alchemy's webhook payload marks a log `removed` when its transaction "is in a chain re-org & no longer in the canonical chain" ([Alchemy docs](https://www.alchemy.com/docs/reference/address-activity-webhook)). Both checked 10 December 2026.

We set a confirmation rule per alert type and per chain:

| Stage | Meaning | Use it for |
|---|---|---|
| Pending | Your app submitted the transaction; it is not in a block yet | In-app status only; a push only if it is dropped or replaced |
| Included | In a block, which could still be reorganized | Security alerts, outgoing confirmations, small incoming transfers |
| Final | In a finalized block on chains that have finality, or past a depth you choose on chains that do not | Large incoming transfers, anything your business credits or acts on |

If an alert was sent and the event is later removed, the app shows the correction and your backend never credits or acts on it. Layer 2 networks and other chains each have their own rules for what "final" means, so we document the rule per chain rather than using one number of confirmations everywhere.

## Privacy: What Apple, Google and Your Server Learn

A wallet address is public and pseudonymous. A notification service ties it to a person's phone. That link is the most sensitive data the service holds, and it is easy to leak in three places:

| Who | What they can learn | How we limit it |
|---|---|---|
| Your server | Which addresses belong to which device, account and IP address | Store only what alerts need, encrypt the mapping, delete it when the user removes the address or the app, and keep it away from analytics |
| A webhook provider | Every address you ask it to watch, in one list: in effect, a list of your users' addresses | Choose the provider with this in mind, split or run your own watcher where the list itself is sensitive, and cover it in your privacy notice |
| Apple and Google | Which app received a notification, when, on which device and account, and the notification text unless you encrypt it | Send alerts that name no amounts or addresses, or encrypt the details and decrypt them on the device |

The last row is not hypothetical. In December 2023 Senator Ron Wyden wrote to the US Justice Department that governments had demanded push notification records from Apple and Google, records that can show which app received a notification, when, the phone and account it went to, and "in some cases, the unencrypted text displayed in the notification" (as reported by [CNBC](https://www.cnbc.com/2023/12/06/apple-and-google-phone-users-spied-on-through-phone-push-notifications.html), 6 December 2023; checked 10 December 2026).

Apple's own guidance is direct: "Don't include customer information or any sensitive data… in a notification's payload. If you must include customer information or sensitive data, encrypt it before adding it to the payload," and use a notification service app extension to decrypt it on the device ([Apple Developer](https://developer.apple.com/documentation/usernotifications/generating-a-remote-notification)). App Store guideline 4.5.4 adds that push notifications "should not be used to send sensitive personal or confidential information." On Android, Firebase's documentation says end-to-end encryption "works with FCM data messages, as standard notification payloads are handled by the operating system and cannot be decrypted by your app before being displayed," and that FCM "doesn't provide a built-in solution" for it ([Firebase docs](https://firebase.google.com/docs/cloud-messaging/encryption)).

We use one of two designs:

- **Wake and fetch.** The push says only "Wallet activity" and an opaque reference; the app fetches the details from your API over its own connection. XMTP's messaging network works the same way: "Every push identifies an envelope. It contains no encrypted message, message content, inbox ID, or recipient secret" ([XMTP docs](https://xmtp.org/sdk/push-notifications/), updated 22 October 2026).
- **Encrypted details.** The server encrypts the amount and asset with a key held by the app; an iOS notification service extension or an Android data-message handler decrypts and shows them.

Neither hides everything. The timing of a push can still be matched to a public transaction by anyone who sees push metadata, which is one more reason to let users choose which addresses and which alerts they receive.

## Delivery Rules for APNs, FCM and Web Push

The platform rules changed several times in the last few years, and code written before them breaks quietly. As of 10 December 2026:

**Firebase Cloud Messaging (Android, and iOS through APNs)**

- The legacy HTTP and XMPP APIs were deprecated on 20 June 2023 and their "shutdown begins on July 22, 2024"; the HTTP v1 API replaces the server key with a short-lived OAuth 2.0 access token ([Firebase migration guide](https://firebase.google.com/docs/cloud-messaging/migrate-v1.md.txt)).
- Firebase is moving per-device sends from registration tokens to Firebase Installation IDs (FIDs). Both work during the transition; the Admin SDK documentation marks the `token` field deprecated and recommends `fid` ([Firebase Admin SDK](https://firebase.google.com/docs/cloud-messaging/send/admin-sdk)).
- In September 2026 Firebase deprecated the InstanceId server APIs and device groups, to be decommissioned on 29 September 2027; new users cannot adopt them after 1 January 2027, and Node.js Admin SDK 14.4.0 or earlier must be upgraded to 14.5.0 or later for topic subscriptions ([Firebase FAQ](https://firebase.google.com/docs/cloud-messaging/troubleshooting)).
- Payloads are limited to 4,096 bytes, and the HTTP v1 API "does not support nested JSON values in the `data` field"; data values are strings.
- On Android, a registration "inactive for 270 days" is expired; Firebase suggests refreshing registrations about monthly and deleting one that returns `UNREGISTERED` (HTTP 404) or, when the payload is valid, `INVALID_ARGUMENT` (HTTP 400) ([Firebase](https://firebase.google.com/docs/cloud-messaging/manage-tokens)).
- High-priority Android messages "should result in user-facing notifications." If they do not, FCM may deprioritize them ([Firebase](https://firebase.google.com/docs/cloud-messaging/android-message-priority)). Firebase is also previewing `AndroidConfigV2`, which separates urgent `remote_notification` messages from batched `background_sync` ones.

**Apple Push Notification service (iOS, iPadOS, macOS)**

- Token-based authentication uses a signed JWT that you "refresh… no more than once every 20 minutes and no less than once every 60 minutes" ([Apple](https://developer.apple.com/documentation/usernotifications/establishing-a-token-based-connection-to-apns)).
- Payloads are limited to 4 KB (4,096 bytes). Send the `apns-push-type` header with every push; Apple says APNs "may return an error, delay the delivery of the notification, or drop it" if it is missing where required or does not match the payload ([Apple](https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns)).
- Do not retry `BadDeviceToken` or `Unregistered`; a `410` status means the token is no longer valid for your app ([Apple](https://developer.apple.com/documentation/usernotifications/handling-notification-responses-from-apns)).
- Provisional authorization lets an app deliver quiet notifications to the notification centre before the user decides whether to keep them ([Apple](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications)).

**Permission and web wallets**

- Android 13 (API level 33) added the `POST_NOTIFICATIONS` runtime permission. On a new install, an app's "notifications are off by default" until the user grants it, and Google recommends asking in context, for example when the user taps an alert bell ([Android Developers](https://developer.android.com/develop/ui/views/notifications/notification-permission)).
- Web Push works in Home Screen web apps on iOS 16.4 or later and in Safari 16 on macOS 13 or later; the page must ask for permission from a user gesture such as a tap, and subscribe "immediately from the gesture's event handler" ([Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)).

We ask for notification permission at the moment it is obviously useful, such as after the first deposit address is shown or when the user turns on recovery, not on first launch.

## Web3 Notification Protocols: Push Protocol, WalletConnect Notify and XMTP

Several projects set out to let dapps notify a wallet address directly, without each app collecting device tokens. Their status has changed, and several older guides still recommend them. As checked on 10 December 2026 (no relationship with any of them):

| Protocol | What it offered | Status we found | What it means for a new build |
|---|---|---|---|
| Push Protocol (formerly EPNS) | Opt-in notifications from dapps and contracts to wallet addresses | Its documentation site now covers Push Chain, a separate blockchain; the former notifications docs address returns 404; the [notifications SDK repository](https://github.com/pushchain/push-notifications-sdk) was last updated in June 2025 | Confirm support with the project before depending on it |
| WalletConnect Notify API and Web3Inbox (WalletConnect is now Reown) | Dapp-to-wallet notifications over WalletConnect | The Notify server and [Web3Inbox](https://github.com/WalletConnect/web3inbox) repositories are archived on GitHub, and the Notify pages in Reown's documentation return 404 | Do not start a new integration on it |
| XMTP | End-to-end encrypted messaging between wallets and apps | Active; its backend sends push notifications through APNs, FCM or an HTTPS webhook with no message content in the push | A messaging layer, not a transaction-alert service; a good model for content-free pushes |

For transaction and security alerts, we build on APNs, FCM and Web Push directly, which you control, and add a protocol only where users or partner dapps already rely on it.

## A Webhook-to-Push Handler in TypeScript

Notification code we review often would not run. Monitor classes call helpers such as `this.verifySignature`, `this.db` and `this.notificationService` that they never define. FCM calls pass a number (such as `amount`) in the `data` field, which the Firebase Admin SDK rejects because "data must only contain string values." Dead-token checks look for `InvalidRegistration`, an error name from the retired legacy API, so dead FCM registrations are never removed; and APNs checks read an `error` field that the `apn` library sets only for connection errors, not for rejections such as `Unregistered`. Many also put amounts in the notification text, alert on reorged and zero-value transfers, and use the `apn` npm package, last released in December 2017.

This sketch uses Firebase Admin SDK 14.6.0, which reaches iOS devices through APNs as well. It verifies the webhook, drops reorged, duplicate and zero-value events, and sends an alert that names no amounts or addresses:

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";
import { getMessaging, type Message } from "firebase-admin/messaging";

// Illustrative sketch, not tested or audited. Receives an Alchemy
// Address Activity webhook, drops what should not alert, and sends a
// content-free "wake" push; the app fetches the details over its own API.

type Activity = {
  hash: string;
  fromAddress: string;
  toAddress: string;
  value: number | null;
  category: string;
  log?: { logIndex: string; removed: boolean };
};

interface Store {
  firstTimeSeen(eventId: string): Promise<boolean>; // idempotency: webhooks retry
  devicesWatching(address: string): Promise<{ userId: string; fid: string }[]>;
  recordPending(userId: string, eventId: string): Promise<void>; // shown once confirmed
  removeDevice(fid: string): Promise<void>;
}

export function isFromAlchemy(rawBody: string, signature: string, signingKey: string): boolean {
  const expected = createHmac("sha256", signingKey).update(rawBody, "utf8").digest();
  const received = Buffer.from(signature, "hex");
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function handleActivity(activities: Activity[], store: Store): Promise<void> {
  for (const a of activities) {
    if (a.log?.removed) continue; // dropped by a reorg
    if (!a.value) continue; // zero-value transfers: a common address-poisoning lure
    const eventId = `${a.hash}:${a.log?.logIndex ?? a.category}`;
    if (!(await store.firstTimeSeen(eventId))) continue;

    for (const address of [a.fromAddress, a.toAddress]) {
      for (const { userId, fid } of await store.devicesWatching(address.toLowerCase())) {
        await store.recordPending(userId, eventId);
        await wake(fid, store);
      }
    }
  }
}

async function wake(fid: string, store: Store): Promise<void> {
  const message: Message = {
    fid,
    data: { kind: "activity" }, // FCM data values must be strings; no amounts or addresses
    notification: { title: "Wallet activity", body: "Open the app to see details." },
    android: { priority: "high" },
    apns: {
      headers: { "apns-push-type": "alert", "apns-priority": "10" },
      payload: { aps: { mutableContent: true } }, // lets a service extension fill in details on device
    },
  };
  try {
    await getMessaging().send(message);
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "messaging/installation-id-not-registered" || code === "messaging/registration-token-not-registered") {
      await store.removeDevice(fid);
    } else {
      throw err;
    }
  }
}
```

The sketch type-checks under TypeScript strict mode with firebase-admin 14.6.0 and Node.js types, and its signature check and filters behave as described in a small local run; it is illustrative, not tested in production or audited. The signature check follows Alchemy's documented HMAC-SHA256 scheme over the raw request body, with a constant-time comparison. Before production, four things change. Sends go through a queue with retries and per-user rate limits, because Alchemy retries failed webhooks and a busy block can touch thousands of users. Each user gets one alert per event even with several devices, with read state synced by your backend. Confirmation stages follow the table above instead of alerting on inclusion only. And the app's notification service extension or data-message handler fetches or decrypts the details.

## Mistakes We Correct

These come up when we review wallet notification systems:

- **Amounts and addresses in the notification text.** They pass through Apple or Google and appear on a locked screen. Send a short alert and fill in details on the device.
- **Alerting on every incoming transfer.** Zero-value and fake-token transfers are how address poisoning works; alerts make them look legitimate.
- **No reorg handling.** An alert for a transfer that was later removed, and a backend that already credited it.
- **Duplicates.** Webhooks retry; without an event ID check, users get the same alert twice.
- **Dead registrations never removed.** Error checks written for the legacy FCM API or for the wrong field of an APNs response never match, so sends to uninstalled apps continue.
- **Code on retired APIs.** Legacy FCM server keys, device groups and unmaintained libraries.
- **Asking for permission on first launch.** On Android 13 and later notifications start off; a prompt with no context is easy to refuse.
- **Relying on a notification protocol that is no longer maintained.** Check before you build on it.
- **Unsourced claims.** Notification guides often quote scale figures and default alert thresholds with no basis. We do not use figures we cannot trace.

## Who Does What

| Task | Us | You and your partners |
|---|---|---|
| Chain watcher, event processor, rules and push sender | We build them | You approve the design and own the infrastructure accounts |
| APNs keys, Firebase project, Web Push keys | We set up and rotate them in your accounts | You hold the accounts and keys |
| Alerts in the iOS and Android apps, service extension, permission flow | We build or integrate with your app team | Your product team owns the app |
| Contract events for security alerts (recovery, guardians, limits) | We add or map them | Your contract owners approve changes |
| Webhook or node provider | We integrate and can switch providers | Your contract with the provider |
| Privacy notice, consent wording and marketing rules | We build to what counsel decides | Your counsel |

## How We Build It

You talk to one project lead from discovery to launch and after. We work in four ways:

- **Full build:** the watcher, processor, push sender, user preferences and the alerts in your apps.
- **Team extension:** our engineers join your team to build or harden the notification service.
- **Architecture only:** a written design your team builds: alert catalogue, confirmation rules per chain, privacy design, provider choice and failure handling.
- **Takeover or rescue:** we review a notification system that sends late, duplicate or wrong alerts, or still runs on retired APIs, and fix or migrate it. Inherited code starts with a [blockchain technical due diligence](/tools/blockchain-technical-due-diligence) review.

How an engagement runs:

1. **Discovery:** your chains, wallet type, user numbers, current alerts, providers and what counsel has decided about data and consent.
2. **Specification:** alert catalogue, confirmation rule per alert and chain, payload privacy design, preferences, rate limits and retention.
3. **Build and integration:** watcher or webhook integration, processor, queue, push sender, app handlers and permission flow.
4. **Testing:** reorgs on a test network, duplicate and out-of-order webhooks, dead registrations, permission refusals, poisoning transfers, and users with many devices and addresses.
5. **Launch:** gradual rollout with delivery and error dashboards. If the work adds or changes smart contract events, that contract code is independently audited on a frozen commit before launch; see our [smart contract audit process](/process/smart-contract-audit-process).
6. **After launch:** platform changes such as the FCM move to installation IDs, provider changes and new chains go through the same review; see [blockchain maintenance and support](/services/blockchain-post-launch-support).

You own the code, the push credentials and the notification data throughout.

## Cost

There is no published starting point for a notification service on its own; it depends on chains, alert types, user numbers and whether you run your own nodes. For a new wallet, our published cost guide gives this starting point, not a quote:

| Scope | Published starting point | Typical timeline | Source |
|---|---|---|---|
| Non-custodial mobile wallet, single chain (development and audit) | From $47,000 ($47,000–$92,000) | 10–16 weeks | [Crypto wallet development cost](/cost/crypto-wallet-development-cost) |

Notifications are one part of such a build. Adding or fixing them in an existing wallet is scoped separately. What moves the figure most: the number of chains, running your own nodes instead of a webhook provider, encrypted payloads with on-device decryption, and security alerts that need new contract events. These figures exclude legal review. You get a written scope and estimate after a first call.

## Related

- [Crypto wallet development](/services/crypto-wallet-development) for the full wallet build.
- [Web3 mobile app development](/services/web3-mobile-app-development) for the iOS and Android app around the wallet.
- [Transaction lifecycle in mobile dApps](/blogs/blockchain-transaction-lifecycle-mobile-dapps) for tracking the status behind each alert, including replaced and reorged transactions.
- [Social recovery wallet](/services/social-recovery-wallet) for guardian recovery, whose delay depends on alerts.
- [Biometric wallet authentication](/services/biometric-wallet-authentication) for passkey signers and new-device sign-in.
- [How to set up blockchain monitoring](/howto/how-to-set-up-blockchain-monitoring) for monitoring your own contracts as an operator.
- [Blockchain maintenance and support](/services/blockchain-post-launch-support) for running the system after launch.
- [Custodial vs non-custodial wallet](/comparison/custodial-vs-non-custodial-wallet) for the custody choice behind the wallet.

## FAQ

### How do crypto wallet push notifications work?

A server watches the blockchain for transactions and events that involve your users' addresses, either through its own node or a provider webhook. When one appears, it sends a push through APNs, FCM or Web Push to each device that watches that address, and the app shows the details.

### Can a blockchain send push notifications directly to a phone?

No. Blockchains have no way to reach a phone, and phones do not keep a wallet app running in the background. A server, run by the wallet or a service, has to watch the chain and send the push.

### Do push notifications reveal my wallet address or balance?

They can. Apple and Google can see which app got a notification, when and on which device, and the notification text unless it is encrypted. The wallet's own server links addresses to devices. Well-built wallets send alerts without amounts or addresses, or encrypt the details, and keep that link private.

### How fast should a wallet alert arrive?

Security alerts should go as soon as the transaction is in a block. Incoming transfers can go on inclusion for small amounts, but anything the business credits or acts on should wait for finality, because a reorganization can remove a recent transaction.

### Should a wallet notify users about every incoming token?

No. Zero-value transfers and fake tokens are used for address poisoning, which a USENIX Security 2025 study measured at 270 million attempts over two years on Ethereum and BNB Smart Chain. Suppress them by default and flag look-alike senders in the app.

### What changed in FCM for wallet apps?

The legacy FCM APIs were deprecated in June 2023 and their shutdown began in July 2024; the HTTP v1 API uses short-lived OAuth 2.0 tokens. Firebase is now moving per-device sends to installation IDs, and has deprecated device groups and the InstanceId server APIs, which stop working after 29 September 2027.

### Do Android users have to allow notifications?

Yes, on Android 13 and later. New installs start with notifications off until the user grants the `POST_NOTIFICATIONS` permission, so ask at a moment when the alert is clearly useful.

### Can a web or browser wallet send push notifications on iPhone?

Yes, if the wallet is a web app added to the Home Screen on iOS 16.4 or later. The user must grant permission from a tap or similar gesture. Browser extension wallets follow their browser's notification rules.

### Can users choose which notifications they get?

They should be able to. We give each category (security, activity, DeFi positions, price alerts, product news) its own switch, with per-account choices, amount thresholds and quiet hours. Security alerts warn before they can be turned off, and an in-app inbox keeps a copy of every alert in case a push is missed.

### Should we use Push Protocol or WalletConnect Notify?

Check their status first. When we checked on 10 December 2026, Push Protocol's documentation had moved to its Push Chain blockchain, and WalletConnect's Notify server and Web3Inbox repositories were archived. For transaction and security alerts, APNs, FCM and Web Push are the dependable base.

### How much do crypto wallet push notifications cost?

There is no published starting point for a notification service alone. Our cost guide lists a single-chain non-custodial mobile wallet, including audit, from $47,000 ($47,000–$92,000); notifications are one part of that. You get a written scope and estimate after a first call.

## Plan Your Wallet Alerts

Tell us which chains you support, how many users and addresses you watch, what alerts you send today and what goes wrong with them. A solution architect will show you which alerts to send at which stage, how to keep balances out of third-party hands, and what to change before the next platform deadline.

**[Book a Free Strategy Call](/contact)**
