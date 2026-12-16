# How to Test WalletConnect Deep Links in Web3 Mobile Apps: iOS and Android Failure Scenarios

A user taps "Swap" in your app. The wallet opens, they approve, and they land back on your screen. The spinner keeps spinning. Or the screen says "Success" while the transaction is still waiting for a signature. Or the user taps the wallet's "Return to app" button twice and two approval screens appear. None of these is a WalletConnect bug in the usual sense. They come from the handoff between two apps, two operating-system lifecycles and a relay network, and most of them only appear on real devices.

This guide shows how to test that handoff end to end. It covers how WalletConnect deep linking actually works on mobile, iOS Universal Links and scene lifecycles, Android App Links and intents, React Native's cold-start and warm-start handling, and how to keep transaction state correct after the user comes back. It includes a 17-case failure matrix, a QA test plan and a troubleshooting checklist.

It is written for mobile engineers, Web3 developers, QA teams and technical product owners. Platform behaviour is taken from the official WalletConnect and Reown, React Native, Apple, Android and OWASP documentation, checked on 16 December 2026. On that date the latest published packages were `@reown/appkit-react-native` 2.0.6, `@walletconnect/sign-client` 2.26.2, `@reown/walletkit` 1.7.0 and React Native 0.89.1. SDK behaviour changes between releases, so check the documentation for the versions you ship. The broader architecture of iOS and Android Web3 apps (wallet models, signing screens, frameworks and store review) is covered on our [Web3 mobile app development](/service/web3-mobile-app-development) page. This article goes deeper into one part of it: making the wallet round trip reliable and testing it properly.

## How the Mobile Wallet Handoff Works

On desktop, a dApp shows a QR code and the user scans it with a phone wallet. The two sides never share a screen, and neither app is suspended. On mobile, both apps live on the same device, and only one is in the foreground at a time. The operating system decides which app opens, whether the other is kept alive, and what happens to it while it waits.

WalletConnect's documentation describes the flow in the same steps on every platform:

1. **The user starts an action** in the dApp: connect, sign a message or send a transaction.
2. **The dApp creates the request.** For a new connection, the SDK creates a pairing URI (the `wc:` string a QR code would contain). For a signing request, it sends the request to the wallet over the WalletConnect relay.
3. **The operating system opens the wallet** through a link the wallet has registered, such as `examplewallet://wc?uri=…` or `https://example.wallet/wc?uri=…`.
4. **The user approves, rejects or abandons** the request in the wallet.
5. **The user returns to the dApp,** either because the wallet opens the dApp's redirect link or because the user switches back by hand. WalletConnect's docs list both "manual return" and "automatic return" as normal.
6. **The dApp receives the response** and matches it to the request it sent.
7. **The interface shows the real outcome:** connected, signed, rejected, expired or still pending.

The most important fact for testing is in step 5. In WalletConnect's documented integration, the wallet returns the user by opening the dApp's `redirect.native` scheme from its metadata. That link carries no approval, no signature and no session. The result travels separately, over the relay, encrypted between the two apps. Your app can come back to the foreground before the response arrives, after it arrives, or without any response at all. Returning to the app is a navigation event, not a result.

The exception is **Link Mode**. Reown's documentation describes it as a mechanism for transporting One-Click Auth requests and session requests over universal links, which reduces reliance on the relay's WebSocket connection. In Link Mode, the incoming link does carry protocol messages, so it must reach the SDK intact. Link Mode needs a valid universal link in your metadata, `linkMode: true`, One-Click Auth (Sign-In with Ethereum) enabled, and a wallet that supports it. Reown notes that it works only with EVM chains: if your app includes non-EVM networks, AppKit disables it internally. Test both paths if you enable it, because many users' wallets will still use the relay.

## Deep Links, Universal Links and App Links

| Link type | Example | Who can claim it | Behaviour when the app is not installed |
|---|---|---|---|
| Custom URL scheme | `yourapp://` | Any app can register the same scheme | The link fails; nothing opens |
| iOS Universal Link | `https://app.example.com/wc` | Only an app listed in the domain's `apple-app-site-association` file | Opens in the browser |
| Android App Link | `https://app.example.com/wc` | Only an app listed in the domain's `assetlinks.json`, after verification | Opens in the browser |

Apple's documentation is direct about the weakness of custom schemes: "If multiple apps register the same scheme, the app the system targets is undefined." Android behaves differently but has the same root problem: a custom scheme claimed by two apps can show a chooser, and the user can pick the wrong app. Universal Links and App Links are tied to a domain you prove you own, so another app cannot claim them.

WalletConnect's wallet documentation still tells developers to "prefer Deep Linking over Universal Linking", because a universal link "may redirect the user to a browser" when the association is not working. That advice is about reliability of the jump into the wallet. It is not a reason to trust what arrives through either kind of link.

### What the SDK handles, and what your app still owns

Reown AppKit (formerly Web3Modal, the WalletConnect SDK family) builds the wallet list, creates pairing URIs, opens the chosen wallet and manages sessions over the relay. On iOS, AppKit's installation guide documents how to declare wallet schemes in `LSApplicationQueriesSchemes` so it can detect installed wallets, and notes that from iOS 27 only 25 entries are honoured. Your app still owns:

- Declaring and forwarding its own return links on each platform.
- Initializing the SDK and restoring its storage before handling links.
- Remembering which request is pending, across app restarts.
- Deciding what the UI shows when the user returns without a response.
- Reconciling transactions with the chain, not with the wallet's say-so.

## iOS: Universal Links, Scenes and the Return Trip

### Associated domains and the AASA file

Universal Links need two halves. The app declares `applinks:your.domain` in its Associated Domains entitlement, and the domain serves an `apple-app-site-association` (AASA) file that names the app and the paths it handles. Apple's documentation adds several conditions that cause most "it works on my phone" bugs:

- The AASA file must be served over HTTPS with a valid certificate and **no redirects**.
- Since iOS 14, devices fetch the AASA through an Apple-managed content delivery network, not from your server. Apple's CDN requests the file "within 24 hours", and devices check for updates "approximately once per week" after installation. A fix to your AASA file can take time to reach testers.
- For development servers that are not reachable from the public internet, Apple supports an alternate mode on the entitlement, written as `applinks:your.domain?mode=developer`, to bypass the CDN.
- Domains in `applinks` cannot contain a port number.
- A link to the same domain the user is already browsing in Safari continues in the browser instead of opening the app. Apple recommends a different subdomain for links that should open the app from your own website.

Apple's technote [TN3155: Debugging universal links](https://developer.apple.com/documentation/technotes/tn3155-debugging-universal-links) describes two tools. On a device with Developer Mode on, **Settings > Developer > Universal Links > Diagnostics** checks a full URL against the installed app. On a Mac, `sudo swcutil dl -d <domain>` downloads the AASA and `sudo swcutil verify` checks a URL against it.

### Launch, resume and scene callbacks

How a link reaches your code depends on the app's state and on whether it uses the scene lifecycle:

| App state when the link arrives | Where iOS delivers it (scene-based app) |
|---|---|
| Not running (cold start) | `scene(_:willConnectTo:options:)`, in `connectionOptions.urlContexts` (custom scheme) or `connectionOptions.userActivities` (Universal Link) |
| Running or suspended in the background | `scene(_:openURLContexts:)` (custom scheme) or `scene(_:continue:)` (Universal Link) |

Apps without scenes receive the same links through `AppDelegate` methods instead. The React Native documentation warns about mixing the two: if `Info.plist` declares `UIApplicationSceneManifest`, React Native's `RCTLinkingManager` "ignores the `AppDelegate` linking methods", and links must be forwarded from `SceneDelegate`. It also says the scene callbacks "only cover links that arrive while the scene is connected". For a cold start, the scene's connection options must be handed to React Native when it starts, "otherwise `getInitialURL()` resolves to `null`". This is the single most common cause of a response that is lost only when iOS has terminated the app.

### Returning from the wallet on iOS

The return trip is the wallet's job, and wallets differ. WalletConnect's iOS wallet documentation says the redirect field in app metadata has been mandatory since WalletConnect SDK 1.9.5, and that wallets should use it only when the session started from a deep link, not from a QR scan. It also states that automatic redirection to *browser-based* dApps after a wallet interaction "is not possible from iOS 17 onwards". Native apps can still be reopened by their scheme or Universal Link, but your UI must handle the user who returns by hand, through the app switcher, with no link at all.

### Validating incoming URLs on iOS

Apple's guidance for both custom schemes and Universal Links is the same: "validate all URL parameters and discard any malformed URLs", limit the actions a link can trigger to ones that "don't risk the user's data", and include improperly formatted URLs in your tests. For a wallet return, that means the link can at most bring a screen forward and trigger a status check. It must never approve, submit or sign anything.

## Android: App Links, Intent Filters and Activity Lifecycle

### Verified App Links

An Android App Link is an `https` intent filter with `android:autoVerify="true"`, the `VIEW` action and the `DEFAULT` and `BROWSABLE` categories, plus a Digital Asset Links file at `https://your.domain/.well-known/assetlinks.json` that names your package and its signing certificate fingerprint. When the app is installed, the system fetches that file for each host in the filter and verifies the association.

Android's documentation describes behaviour that matters for testing:

- **Android 12 changed routing.** Since Android 12 (API level 31), a generic web intent opens your app only if your app is verified for that domain; otherwise it goes to the default browser. Unverified `https` links that used to show a chooser now open in the browser.
- **Android 11 and lower are stricter about hosts.** On those versions, the app becomes the default handler only if verification succeeds for every host in the manifest.
- **Custom schemes can still show a chooser** if another app registers the same scheme. Android's disambiguation dialog lets the user pick, and OWASP's MASTG notes that a user "could make the mistake of choosing a malicious application".
- **Caches delay fixes.** After updating `assetlinks.json`, server-side caching can delay the new file for a few hours, even after reinstalling the app.

On Android 12 and higher you can reset and re-run verification on a test device with the commands in Android's [verify App Links guide](https://developer.android.com/training/app-links/verify-applinks):

```bash
# Android 12+ (documented in Android's "Verify App Links" guide)
adb shell pm set-app-links --package PACKAGE_NAME 0 all
adb shell pm verify-app-links --re-verify PACKAGE_NAME
adb shell pm get-app-links PACKAGE_NAME
```

The last command lists each domain with a state such as `verified` or `legacy_failure`. Wait a few minutes after re-verifying before reading it.

### Launch versus delivery to a running activity

On a cold start, the link arrives in the intent that starts the activity, read in `onCreate` through `getIntent()`. If the activity already exists, delivery depends on its launch mode. React Native's documentation recommends `android:launchMode="singleTask"` on `MainActivity` so the intent reaches the existing instance instead of creating a second one. A second instance would start a second JavaScript runtime with its own copy of your in-memory state, which is one way pending requests get lost.

Android can also destroy and recreate an activity while the user is in the wallet, for example under memory pressure or after a configuration change. The system restores the activity, but nothing restores your in-memory JavaScript state unless you saved it. Persist the pending request before you open the wallet.

### Redirect and fallback behaviour

If a wallet's App Link is not verified on the device, the link opens in the browser instead of the wallet. If your own return App Link fails verification, the wallet's redirect sends the user to a web page instead of your app. Both look like "the wallet doesn't return" in bug reports. Check `pm get-app-links` for both packages before blaming the SDK.

## React Native: Cold Starts, Warm Starts and Lost Responses

React Native exposes two entry points, and the [Linking documentation](https://reactnative.dev/docs/linking) is explicit about which is which:

- **The app is already open:** it is foregrounded and a `url` event fires. Handle it with `Linking.addEventListener('url', callback)`.
- **The app is not open:** it is launched, and the URL is available from `Linking.getInitialURL()`, which returns a promise that resolves to the URL or `null`.

The documentation also notes that `getInitialURL()` "may return `null` when Remote JS Debugging is active". A cold-start test run with the debugger attached can pass or fail for the wrong reason.

### Initialization order

A response can be lost even when every link is delivered, if the app handles the link before it is ready. A safe order on every launch:

1. Restore persisted state: the SDK's storage (AppKit's `createAppKit` accepts a `storage` option for persistence across sessions) and your own pending-request record.
2. Initialize the WalletConnect or AppKit client so it can reconnect to the relay and receive responses that arrived while the app was away.
3. Register the `url` listener.
4. Read `getInitialURL()` once and process it through the same path as runtime events.
5. Only then decide what the screen shows, based on the pending request's real status.

### Handling duplicates and unexpected links

The same return can be delivered twice: the user taps the wallet's return button twice, a cold-start URL is processed again after a JavaScript reload, or the URL listener is registered twice by a component that mounts twice. The handler below follows React Native's documented `Linking` API. It treats the incoming link only as a signal to re-check state, and it ignores repeats. It is a pattern, not WalletConnect code: SDK responses, and Link Mode payloads, are consumed by the SDK, not by this handler.

```ts
// React Native (Linking API as documented for RN 0.89). Illustrative pattern.
import { Linking } from "react-native";

const ALLOWED_PREFIXES = ["yourapp://", "https://app.example.com/wc"];
const seen = new Set<string>();

function onIncomingLink(url: string | null) {
  if (!url || !ALLOWED_PREFIXES.some((p) => url.startsWith(p))) return; // unknown: ignore
  if (seen.has(url)) return; // duplicate delivery: ignore
  seen.add(url);
  // A return link proves nothing. Re-check the persisted pending request
  // against the SDK and the chain; never sign or submit from here.
  void refreshPendingRequestStatus();
}

export async function startLinkHandling() {
  const sub = Linking.addEventListener("url", ({ url }) => onIncomingLink(url));
  onIncomingLink(await Linking.getInitialURL());
  return () => sub.remove();
}

declare function refreshPendingRequestStatus(): Promise<void>;
```

### AppKit configuration that affects the return trip

AppKit's React Native installation guide puts the return links in the app metadata as `redirect.native` (your custom scheme) and `redirect.universal` (your Universal Link or App Link). The Link Mode guide adds `linkMode: true`. On iOS it shows forwarding Universal Links to `RCTLinkingManager` and adding the domain under Associated Domains. On Android it shows an `autoVerify` intent filter and an `assetlinks.json` file. Check your configuration against the guide for the exact AppKit version you use. WalletConnect's documentation also asks cross-platform dApps to use distinct redirect URIs for their mobile and desktop versions, so a wallet does not return the user to the wrong app.

## Transaction Safety After Returning to the DApp

Five different events are often collapsed into one "success" state. Keep them apart:

| Event | What it proves | What it does not prove |
|---|---|---|
| The user returned to the dApp | The dApp is in the foreground | That the wallet did anything |
| The dApp received a valid wallet response | The wallet answered *this* request in *this* session | That the user approved |
| The response contains a signature or transaction hash | The user approved and the wallet signed or submitted | That the transaction is on chain |
| The transaction was broadcast | A node accepted it into its pool | That it will be included; it can be dropped or replaced |
| The transaction is confirmed | It is in a block, at the depth your app requires | Nothing further, unless the chain reorganizes |

Your app should never show success on the first or second event. Several controls follow from this:

- **Request correlation.** Every request has an identifier and belongs to a session topic. Accept a response only if it matches a request your app sent and still considers pending, in the session it was sent on.
- **Session validation.** Before showing a result, confirm the session is still active. A session deleted by the wallet, or expired, cannot complete a request.
- **Duplicate protection and idempotency.** Processing the same response twice must not change state twice. Key pending work by request identifier, and make "mark as signed" or "record transaction hash" safe to repeat.
- **Pending request restoration.** Persist the pending request (method, chain, parameters, request identifier, session topic, created and expiry times) before opening the wallet. After a restart, restore it and check its status, rather than starting over.
- **Rejection and expiry.** A rejection is a final result. Expiry is defined by the dApp: WalletConnect's wallet best-practices page says a session request's expiry must be between five minutes and seven days from now, and wallets remove expired requests. Session proposals expire after five minutes. Show these as distinct, recoverable states.
- **Never resubmit automatically.** If the app cannot tell whether the user signed, it must not send the request again by itself. A second request can mean a second transaction.
- **Reconcile with the chain.** Once the app has a transaction hash, track it on chain. On EVM chains, a transaction can be dropped from the mempool or replaced by another with the same sender and nonce, for example by a "speed up" or "cancel" in the wallet. Watch the account's nonce, not only the original hash, so a replacement is reported as what it is.

## Wallet Handoff Failure Matrix: Opening the Wallet

Each case lists the expected behaviour, what can go wrong, what to log, how to reproduce it, what the test should verify, and the recovery the app should offer. These are test designs. Run them on your own devices and wallets.

### 1. Wallet application is not installed

- **Expected:** the wallet list marks it as unavailable, or the link fails and the app offers another wallet or a QR code for a wallet on another device.
- **Goes wrong:** a custom-scheme link fails silently, or a universal link opens a browser page and the user is stranded.
- **Log:** wallet chosen, link type used, whether the open call succeeded.
- **Reproduce:** uninstall the wallet and select it.
- **Verify:** no pending request is left in a "waiting for wallet" state.
- **Recovery:** clear the attempt and offer another wallet.

### 2. Multiple compatible wallets are installed

- **Expected:** the user's chosen wallet opens, every time.
- **Goes wrong:** a shared custom scheme opens a different wallet (undefined on iOS, a chooser on Android); detection lists a wallet that is not installed, or misses one.
- **Log:** chosen wallet identifier and the link opened.
- **Reproduce:** install several wallets that register the same scheme; on iOS, test with more than 25 entries in `LSApplicationQueriesSchemes`.
- **Verify:** the request is visible in the wallet the user chose.
- **Recovery:** let the user choose again; prefer wallet-specific Universal Links where the wallet publishes them.

### 3. The user cancels the wallet-opening prompt

- **Expected:** the app notices the user never left, and returns to the start state.
- **Goes wrong:** the app waits for a response that will never come.
- **Log:** the open attempt and the time the app regained focus without a response.
- **Reproduce:** where the OS asks for confirmation before opening another app, tap Cancel.
- **Verify:** the action can be started again.
- **Recovery:** a visible "try again" or "choose another wallet".

### 4. The user rejects the connection

- **Expected:** the dApp receives a rejection and shows "connection declined".
- **Goes wrong:** the app treats the return as a connection, or shows a generic error.
- **Log:** proposal identifier and rejection received.
- **Reproduce:** reject in the wallet.
- **Verify:** no session is stored; no account is shown as connected.
- **Recovery:** offer to connect again.

### 5. The user rejects a signing request

- **Expected:** the pending request moves to "rejected" and nothing is broadcast.
- **Goes wrong:** the UI shows success because the user came back, or retries automatically.
- **Log:** request identifier, session topic, rejection.
- **Reproduce:** reject a transaction and a message signature.
- **Verify:** the request is final; no second wallet prompt appears.
- **Recovery:** let the user start a new request deliberately.

### 6. The connection request expires

- **Expected:** after the proposal or pairing expiry, the app stops waiting and explains.
- **Goes wrong:** a user approves an expired proposal in the wallet and the dApp hangs.
- **Log:** creation time, expiry, expiry event.
- **Reproduce:** start a connection and wait more than five minutes before approving.
- **Verify:** the dApp shows "expired" and can start fresh.
- **Recovery:** a new connection attempt with a new pairing.

## Wallet Handoff Failure Matrix: Returning and Resuming

### 7. The wallet opens but the dApp receives no response

- **Expected:** after the user returns, the app checks the pending request and shows "waiting for wallet" with a way to reopen the wallet or cancel.
- **Goes wrong:** an infinite spinner; or the response arrived over the relay while the app was suspended and was never processed.
- **Log:** foreground time, relay connection state, pending request status.
- **Reproduce:** approve in the wallet with the dApp's network blocked; return by hand.
- **Verify:** once the network returns, the response is applied to the right request.
- **Recovery:** reconnect, re-check, and offer to reopen the wallet.

### 8. The user switches to another app during signing

- **Expected:** the request stays pending in both apps until approved, rejected or expired.
- **Goes wrong:** the dApp treats losing focus as cancellation, or the wallet drops the request.
- **Log:** lifecycle transitions and request status.
- **Reproduce:** open the wallet, switch to a third app, then return to the wallet and approve.
- **Verify:** the dApp shows the signature when the user returns.
- **Recovery:** resume from persisted state.

### 9. The operating system terminates the dApp

- **Expected:** on relaunch, the pending request is restored and its status checked.
- **Goes wrong:** state was only in memory, so the app starts at its home screen with no record of the request.
- **Log:** restored requests at launch, their status, SDK session restore.
- **Reproduce:** open the wallet, force the dApp to be terminated (stop it from the debugger, or use a memory-pressure tool), then approve.
- **Verify:** the result appears after relaunch, exactly once.
- **Recovery:** a "we're checking your request" state, then the real result.

### 10. The dApp is relaunched through a cold-start deep link

- **Expected:** the wallet's return link starts the app and is delivered through `getInitialURL()` (React Native) or the scene's connection options (iOS) or the launch intent (Android).
- **Goes wrong:** the link is `null` on iOS because connection options were not passed to React Native; on Android, a second activity instance is created.
- **Log:** initial URL, launch source, activity instance.
- **Reproduce:** terminate the dApp, approve in the wallet, use the wallet's return.
- **Verify:** the link is processed once, after the SDK and storage are ready.
- **Recovery:** as case 9.

### 11. A user taps the same callback more than once

- **Expected:** the second tap is ignored.
- **Goes wrong:** two state updates, two navigations, or a resubmitted request.
- **Log:** each delivery and whether it was deduplicated.
- **Reproduce:** tap the wallet's return button repeatedly; on Android, deliver the same intent twice with `adb`.
- **Verify:** state changes once.
- **Recovery:** idempotent handling by request identifier.

### 12. The app receives duplicate link events

- **Expected:** one logical event per return.
- **Goes wrong:** a listener registered twice, or a cold-start URL reprocessed after a JavaScript reload.
- **Log:** listener registrations and processed URLs.
- **Reproduce:** remount the screen that registers the listener; reload JavaScript after a cold start.
- **Verify:** handlers run once.
- **Recovery:** register once at app level; remove subscriptions on unmount.

## Wallet Handoff Failure Matrix: Links, Sessions and Updates

### 13. The wallet returns an outdated or unexpected URL

- **Expected:** the app validates the link and ignores it if it does not match an allowed prefix and a known pending request.
- **Goes wrong:** an old return link opens a screen for a request that has finished.
- **Log:** rejected links and the reason.
- **Reproduce:** replay an earlier return URL; send a link with extra or missing parameters.
- **Verify:** nothing changes; the user sees the current state.
- **Recovery:** ignore, and refresh status.

### 14. The session is disconnected or invalidated

- **Expected:** a pending request on a deleted or expired session is marked failed, and the user is asked to reconnect.
- **Goes wrong:** the app keeps showing the account as connected and requests go nowhere.
- **Log:** session delete and expire events, active session list at launch.
- **Reproduce:** disconnect from the wallet's side while a request is pending; let a session expire.
- **Verify:** UI and storage both show disconnected.
- **Recovery:** a clear reconnect flow; never reuse a dead session.

### 15. The network changes during the handoff

- **Expected:** the relay connection recovers and pending responses arrive.
- **Goes wrong:** the response is lost, or the app gives up too early. WalletConnect's best-practices page sets latency targets under 15 seconds for connection and under 10 seconds for signing on poor (3G) networks, which is a useful yardstick for test timeouts.
- **Log:** connectivity changes, relay reconnects, response timing.
- **Reproduce:** switch from Wi-Fi to cellular, or enable airplane mode briefly, during approval.
- **Verify:** the response is applied once connectivity returns, within the request's expiry.
- **Recovery:** automatic re-check with a visible "reconnecting" state.

### 16. The wallet SDK or operating system is updated

- **Expected:** the full matrix still passes.
- **Goes wrong:** a changed callback, a new lifecycle default, a moved Link Mode requirement, or a wallet that changes its scheme or Universal Link.
- **Log:** SDK versions, OS version and wallet versions in every test report.
- **Reproduce:** run the regression suite on the new versions before release.
- **Verify:** the same pass criteria as before.
- **Recovery:** pin versions until the suite passes.

### 17. A malicious or malformed URL tries to open an unintended screen

- **Expected:** the link is rejected or lands on a safe screen; no sensitive action runs.
- **Goes wrong:** a link deep-links into a transfer screen with parameters pre-filled, or triggers a request.
- **Log:** rejected links (without logging secrets).
- **Reproduce:** craft links with unexpected paths, oversized or encoded parameters, and another app's scheme claims.
- **Verify:** no signing request, no transaction, no data exposure.
- **Recovery:** route to a neutral screen.

## Security Testing for Wallet Deep Links

OWASP's [MASVS](https://mas.owasp.org/MASVS/09-MASVS-PLATFORM/) puts deep links under MASVS-PLATFORM-1: "The app uses IPC mechanisms securely." For a Web3 app, the tests that matter most are:

- **Parameter validation.** Parse links with platform URL APIs, check the scheme, host and path against an allow-list, and reject unknown or malformed parameters, as Apple's and Android's documentation both advise.
- **No sensitive action from a link.** A link may navigate and trigger a status check. It must never sign, approve, submit a transaction or change a spending limit, even if its parameters look valid. Every signing action starts from a deliberate user action inside your app and is approved in the wallet. Our [crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist) includes the same rule for wallet apps.
- **Untrusted redirects.** Never follow a redirect target supplied in a link parameter. Open only wallets and pages your app chose.
- **Replay and correlation.** A replayed or forged return link must not complete a request. Results come from the SDK's authenticated channel and must match a pending request and session.
- **No secrets in links.** Links can be logged by the OS, other apps or analytics. Never put private keys, seed phrases, session keys, API tokens or personal data in a URL, and do not log full WalletConnect URIs in production.
- **Authentication and authorization.** If your app has accounts, a link must not bypass sign-in or open another user's data.
- **Safe fallbacks.** A broken association should fall back to a page that explains how to open the app, not to a page that asks for credentials.

Universal Links and App Links reduce one risk: another app cannot claim your verified domain. They do nothing about the content of the link, about replayed links, or about a user who reaches your app by hand. Application-level validation is still required.

## QA Test Plan for WalletConnect on iOS and Android

| Test | Setup | Pass criteria |
|---|---|---|
| iOS cold start | dApp terminated; wallet approves; user taps return | Return link processed once after init; correct result shown |
| iOS warm start | dApp in background | `url` event handled; result shown once |
| Android cold start | dApp process killed | Launch intent processed once; no duplicate activity |
| Android warm start | dApp in background, `singleTask` | Intent reaches existing activity; result shown once |
| App suspended in background | Long approval in wallet | Relay reconnects; response applied |
| App terminated during wallet interaction | Kill dApp mid-approval | Pending request restored; outcome shown after relaunch |
| Wallet cancellation | Cancel the open prompt or back out of the wallet | Request can be restarted; no spinner left |
| Wallet rejection | Reject connection and signing | Distinct "declined" states; nothing broadcast |
| Successful connection | Approve | Session stored; correct account and chain |
| Successful signing | Approve a message and a transaction | Signature or hash recorded; transaction tracked to confirmation |
| Expired request | Wait past expiry before approving | "Expired" shown; fresh request possible |
| Duplicate callback | Deliver the same return twice | State changes once |
| Invalid callback | Malformed or foreign link | Ignored; safe screen |
| Network interruption | Toggle connectivity during approval | Recovers within expiry; no duplicate request |
| Wallet unavailable | Uninstall the chosen wallet | Alternative offered |
| Multiple installed wallets | Several wallets with overlapping schemes | Chosen wallet opens every time |
| SDK update regression | Upgrade SDK, OS or wallet | Whole plan passes before release |

### Devices, simulators, test wallets and testnets

- **Real devices first.** Lifecycle behaviour, memory pressure, the iOS app switcher and wallet apps from the stores are only realistic on hardware. Cover at least one older device on each platform and recent OS versions.
- **Simulators and emulators** are useful for link routing and repeatable cases. On Android, the documented `adb shell am start -W -a android.intent.action.VIEW -d <URI> <PACKAGE>` command delivers a link to an app for testing. On iOS, use the Universal Links diagnostics in Developer settings and the `swcutil` checks from TN3155.
- **Test wallets and testnets.** Use test accounts on public testnets so approvals and rejections cost nothing and expose no real funds. Use the same wallet apps your users use, plus any test wallet your SDK provider publishes.
- **Record versions.** Every run should record OS, device, dApp build, SDK and wallet versions, so a regression can be traced.

Our [blockchain QA and testing](/service/blockchain-qa-testing-strategy) work builds this kind of matrix into release pipelines, alongside on-chain and contract testing.

## Troubleshooting Checklist: The Wallet Opens but the DApp Doesn't Resume

1. **Is the return link declared?** The custom scheme is in `CFBundleURLTypes` (iOS) and an intent filter (Android), and matches `redirect.native` exactly.
2. **Is the Universal Link or App Link verified?** Run TN3155's diagnostics on iOS and `adb shell pm get-app-links` on Android. Check that the AASA and `assetlinks.json` files are served over HTTPS without redirects.
3. **Are links forwarded on iOS?** If the app uses scenes, links are forwarded from `SceneDelegate`, and connection options are passed to React Native at startup.
4. **Is Android reusing the activity?** `MainActivity` uses `singleTask`, and only one activity instance exists after a return.
5. **Does the wallet return at all?** Some wallets ask the user to switch back by hand, and browser dApps cannot be reopened automatically from iOS 17 onwards.
6. **Was the session started from a QR code?** Wallets should not use redirect metadata for QR-initiated sessions.
7. **Do mobile and desktop builds share a redirect URI?** Give them distinct ones.
8. **Is the SDK initialized before the link is handled?** Storage restored, client initialized, then listener registered and initial URL read.
9. **Did the response arrive while the app was suspended?** Check the relay reconnection and the pending request's status, not just the link.
10. **Is the request still valid?** Check its expiry and the session's state.
11. **Is the debugger interfering?** `getInitialURL()` can return `null` with remote JS debugging active.
12. **Did something change?** Compare SDK, OS and wallet versions with the last passing run.

## Frequently Asked Questions

### Why does WalletConnect open a wallet but fail to return to my dApp?

Usually because the return link is not declared or not verified, the wallet does not support automatic return, or the session was started from a QR code. Check the redirect metadata, the platform link configuration and the wallet's behaviour. Even when the return works, the result arrives over the relay, so the app must also reconnect and check the pending request.

### What is the difference between Universal Links and custom URL schemes?

A custom scheme such as `yourapp://` can be registered by any app, and the system's choice between apps sharing one is undefined on iOS. A Universal Link or Android App Link is an `https` URL tied to a domain you prove you own through a file on that domain, so no other app can claim it. If the association fails, the link opens in a browser.

### How do I handle a WalletConnect deep link when a React Native app is terminated?

The link arrives through `Linking.getInitialURL()` when the app launches. On iOS with a scene-based app, the scene's connection options must be passed to React Native at startup, or the initial URL is `null`. Restore storage and initialize the SDK before handling the link, then re-check the persisted pending request.

### How do I test wallet redirects on iOS and Android?

Use real devices with the wallet apps your users have, on a testnet. Run each case cold, warm and after termination. Verify associations with iOS Developer settings diagnostics and `swcutil`, and with `adb shell pm get-app-links` on Android. Deliver test links on Android with `adb shell am start`.

### Why can a mobile wallet callback arrive more than once?

Users tap return buttons twice, the app can reprocess its initial URL after a reload, and listeners can be registered more than once. Deduplicate by URL and by request identifier, and make state updates idempotent.

### How should a dApp restore a pending signing request?

Persist the request before opening the wallet: identifier, session topic, method, chain, parameters and expiry. On launch or return, restore it, check the session and the SDK for a response, check the chain if a transaction hash exists, and show the real state. Never resubmit automatically.

### Does returning to the dApp mean a transaction succeeded?

No. Returning only means the app is in the foreground. Success needs a valid response for the right request, a transaction hash, and on-chain confirmation at the depth your app requires.

## Where ClickMasters Fits

Our [iOS and Android Web3 app development](/service/web3-mobile-app-development) team builds the wallet layer as part of the whole app. External wallet connection with Reown AppKit and Link Mode where supported, embedded wallets, signing screens users can read, and transaction status that only says "confirmed" when it is. Wallet flows are exercised on real devices with real wallet apps, and testing includes the operating system terminating the app mid-signature, dropped and replaced transactions, network switches and wallet app updates, alongside mobile security testing against OWASP MASVS.

## Plan Your Wallet Integration with Engineers Who Test the Return Trip

Bring an existing app with an unreliable wallet flow, or a new product that needs one. In a free 30-minute strategy call we'll look at your wallet model, platforms and failure cases, and you'll get a clear recommendation and, after discovery, a written scope and estimate. **[Talk to our Web3 mobile app development team](/service/web3-mobile-app-development)**

## Sources

- WalletConnect: [Mobile linking for React Native wallets](https://docs.walletconnect.com/wallets/react-native/mobile-linking), [iOS](https://docs.walletconnect.com/wallets/ios/mobile-linking), [Android](https://docs.walletconnect.com/wallets/android/mobile-linking) and [wallet best practices](https://docs.walletconnect.com/wallets/more/best-practices).
- Reown AppKit for React Native: [Installation](https://docs.reown.com/appkit/react-native/core/installation), [Link Mode](https://docs.reown.com/appkit/react-native/core/link-mode) and [Troubleshooting](https://docs.reown.com/appkit/recipes/troubleshooting).
- React Native: [Linking](https://reactnative.dev/docs/linking).
- Apple: [Supporting universal links in your app](https://developer.apple.com/documentation/xcode/supporting-universal-links-in-your-app), [Supporting associated domains](https://developer.apple.com/documentation/xcode/supporting-associated-domains), [Defining a custom URL scheme for your app](https://developer.apple.com/documentation/xcode/defining-a-custom-url-scheme-for-your-app) and [TN3155: Debugging universal links](https://developer.apple.com/documentation/technotes/tn3155-debugging-universal-links).
- Android: [Create deep links](https://developer.android.com/training/app-links/create-deeplinks), [Verify App Links](https://developer.android.com/training/app-links/verify-applinks) and [Troubleshoot App Links](https://developer.android.com/training/app-links/troubleshoot).
- OWASP: [MASVS-PLATFORM](https://mas.owasp.org/MASVS/09-MASVS-PLATFORM/) and [MASTG-KNOW-0019: Deep Links](https://mas.owasp.org/MASTG/knowledge/android/MASVS-PLATFORM/MASTG-KNOW-0019/).
