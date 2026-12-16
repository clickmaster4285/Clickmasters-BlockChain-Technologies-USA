# 06 · Fact check and evidence (sources read 16 Dec 2026)

Versions (npm `latest` / GitHub): @reown/appkit-react-native 2.0.6, @walletconnect/sign-client 2.26.2, @reown/walletkit 1.7.0, React Native v0.89.1 (2026-12-15).

| Claim | Source |
|---|---|
| 7-step connection and sign flows; manual or automatic return; prefer deep links over universal links; redirect metadata only for deep-link sessions, not QR; return by `Linking.openURL(session.peer.metadata.redirect?.native)` | WalletConnect Mobile Linking (React Native, iOS) |
| `examplewallet://wc?uri=…` and `https://example.wallet/wc?uri=…`; incomplete URI on sign requests; redirect mandatory from SDK 1.9.5; no automatic return to browser dApps from iOS 17; distinct redirect URIs for mobile/desktop | WalletConnect Mobile Linking (iOS) |
| Link Mode: requests over universal links, less WebSocket reliance; needs valid universal link, `linkMode: true`, One-Click Auth; EVM-only (disabled with non-EVM); Link-Mode-supporting wallet; iOS AppDelegate/Associated Domains, Android autoVerify + assetlinks | Reown AppKit RN Link Mode |
| `redirect.native` / `redirect.universal` metadata; `storage` option; LSApplicationQueriesSchemes, 25 entries from iOS 27 | Reown AppKit RN Installation (+ docs search result for "Enable Wallet Detection") |
| In-app browsers must intercept wallet links | Reown troubleshooting |
| Pairing expiry 5 min inactive / 30 days active; proposal expiry 5 min; session request expiry between now+5 min and now+7 days; latency targets (connect <15 s, sign <10 s on 3G) | WalletConnect wallet best practices |
| `url` event vs `getInitialURL()`; SceneDelegate forwarding; AppDelegate methods ignored with UIApplicationSceneManifest; pass connectionOptions or initial URL is null; `singleTask`; null with remote JS debugging | reactnative.dev/docs/linking (GitHub source) |
| Validate URL parameters, limit actions, test malformed URLs; scene cold-start via connectionOptions | Apple: Supporting universal links; Defining a custom URL scheme |
| Multiple apps with same scheme → target undefined | Apple: Defining a custom URL scheme |
| HTTPS, valid cert, no redirects; CDN since iOS 14; CDN within 24 h; devices weekly; alternate mode | Apple: Supporting associated domains |
| No ports in applinks; same-domain navigation stays in browser; Developer settings diagnostics; `swcutil dl` / `verify`; developer mode | Apple TN3155 |
| autoVerify filter elements; assetlinks location; Android 11 all-hosts rule; Android 12 manual verification commands; caching delay | Android: Verify App Links (updated 2026-12-04) |
| Android 12 generic web intents → browser unless approved; disambiguation dialog; `adb shell am start -W -a android.intent.action.VIEW -d <URI> <PACKAGE>` | Android: Create deep links |
| MASVS-PLATFORM-1 "The app uses IPC mechanisms securely"; user may choose a malicious app in the chooser | OWASP MASVS; MASTG-KNOW-0019 |

Not claimed: any statistic, incident, customer project, or that any test was executed. The code sample uses only documented RN Linking APIs and is labelled illustrative; no WalletConnect-specific redirect API is invented. `xcrun simctl` is not mentioned (not verified from fetched docs).
