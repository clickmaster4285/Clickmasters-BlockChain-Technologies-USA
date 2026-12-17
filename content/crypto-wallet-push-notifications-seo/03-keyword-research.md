# 03 — Keyword Research

**No volumes or difficulty:** no keyword volume tool is connected (Ubersuggest needs authorization in claude.ai connector settings). Priorities are editorial estimates from the SERP make-up (file 02), the slug, the legacy title and the site's existing ownership maps:

- Wallet hub linking plan (`crypto-wallet-development-seo/08` ~23, ~58): this URL is the "Satellite feature page"; anchors "push notifications via APNs and FCM", "push notifications" (hub → here) and "crypto wallet development" (here → hub).
- Mobile package (`web3-mobile-app-seo/02` ~166): "crypto wallet push notifications (deep)" → this URL.
- Biometric package (`biometric-wallet-authentication-seo/03` ~39, `05` §4) and social recovery package (`social-recovery-wallet-seo/03`, `05` §4): "crypto wallet push notifications" → this URL.

No GSC keyword file exists for this URL in `content/gsc-keywords/`.

## Primary keyword

**crypto wallet push notifications** — matches the slug and legacy title; used in title, H1, meta description, first sentence, first H2 and FAQ 1.

## Secondary keywords

| Keyword | Intent | Placement |
|---|---|---|
| crypto wallet notifications / wallet transaction alerts | Commercial-informational | Intro, H2 "Which Alerts a Wallet Should Send" |
| blockchain push notifications / can a blockchain send push notifications | Informational | H2 1, FAQ 2 |
| wallet security alerts (recovery, approvals, new device) | Commercial | Alerts table, Who Does What |
| crypto transaction confirmation alerts / reorg | Technical | H2 "When to Alert…", FAQ 4 |
| push notification privacy (wallet address, balance) | Informational | H2 "Privacy…", FAQ 3 |
| APNs / FCM for crypto wallets; FCM HTTP v1 migration; FCM installation ID | Technical | H2 "Delivery Rules…", FAQ 6 |
| Android 13 notification permission wallet; iOS web push wallet | Technical | Delivery rules, FAQ 7–8 |
| web3 push notifications; Push Protocol; WalletConnect Notify; XMTP push | Comparison | H2 "Web3 Notification Protocols…", FAQ 9 |
| address activity webhook | Technical | Pipeline table, code H2 |
| address poisoning alerts | Informational | H3 "Spam and address poisoning", FAQ 5 |
| crypto wallet push notification cost (supporting) | Commercial | Cost H2, FAQ 10 (owner page: cost guide) |

## Must not target (owned elsewhere)

| Keyword | Owner |
|---|---|
| crypto wallet development; MPC / smart account wallet development | `/services/crypto-wallet-development` (linked 2×, anchors only) |
| Web3 mobile app development | `/services/web3-mobile-app-development` |
| social recovery wallet | `/services/social-recovery-wallet` |
| biometric wallet authentication; passkey wallet | `/services/biometric-wallet-authentication` |
| hardware wallet integration | `/services/hardware-wallet-integration` (not linked; low relevance) |
| blockchain monitoring and alerting (operator side: Tenderly, Forta, circuit breakers) | `/howto/how-to-set-up-blockchain-monitoring` |
| blockchain maintenance and support; smart contract monitoring | `/services/blockchain-post-launch-support` |
| crypto wallet key management | `/process/crypto-wallet-key-management` |
| custodial vs non-custodial wallet | `/comparison/custodial-vs-non-custodial-wallet` |
| crypto wallet development cost | `/cost/crypto-wallet-development-cost` |

## Question set (PAA-style, inferred)

How do crypto wallet push notifications work? Can a blockchain push to a phone? Do push notifications reveal my address or balance? How fast should alerts be? Should a wallet notify on every token? What changed in FCM? Do Android users have to allow notifications? Can a web wallet push on iPhone? Push Protocol or WalletConnect Notify? How much does it cost?


## Terms added after the 11 December competitor read

| Wording seen in ranking pages | Where answered |
|---|---|
| wallet notification settings; manage wallet notifications | New H3 "Notification settings users expect", new FAQ |
| wallet activity notifications; swap / bridge / staking notifications | Alert table row |
| NFT received notification | Alert table (incoming transfers) |
| crypto price alerts app; liquidation alerts | Existing table rows (opt-in) |
| blockchain webhook push notifications; transaction tracking webhooks | Handler H2, delivery H2 |
| in-app notification inbox wallet | Settings H3 |
