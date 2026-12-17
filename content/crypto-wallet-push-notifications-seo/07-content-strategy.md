# 07 — Content Strategy

## Positioning

The notification satellite of the wallet cluster. Where competitors list "what to send" and stop, this page answers what a wallet team has to settle before building alerts: when a transaction is real enough to alert on, what Apple, Google, providers and their own server learn, which platform rules changed (and are changing), and whether web3 notification protocols are still a safe base. It hands the full wallet build to `/services/crypto-wallet-development`, the app to `/services/web3-mobile-app-development`, and operator monitoring to the how-to and the support page.

## Split from related pages

| Topic | Here | Elsewhere |
|---|---|---|
| User-facing wallet alerts (transfers, approvals, security) | Full | Wallet hub: one bullet; mobile page: one bullet |
| Confirmation rules, reorgs, poisoning | Full | — |
| Push privacy | Full | — |
| APNs/FCM/Web Push rules | Full (dated) | Mobile page: stack row |
| Operator monitoring (Tenderly, Forta, circuit breakers) | Not covered; linked | `/howto/how-to-set-up-blockchain-monitoring`, `/services/blockchain-post-launch-support` |
| Recovery delays | One sentence + link | `/services/social-recovery-wallet` |
| Cost | One quoted row | Cost guide |

## Outline (as built)

1. H1 + answer paragraph + CTA (anchor to the privacy H2) + 3 proof bullets + key-points blockquote
2. How Crypto Wallet Push Notifications Work (diagram)
3. Which Alerts a Wallet Should Send + H3 Spam and address poisoning
4. When to Alert: Pending, Confirmed and Final (diagram)
5. Privacy: What Apple, Google and Your Server Learn (diagram)
6. Delivery Rules for APNs, FCM and Web Push
7. Web3 Notification Protocols: Push Protocol, WalletConnect Notify and XMTP
8. A Webhook-to-Push Handler in TypeScript (type-checked sketch)
9. Mistakes We Correct
10. Who Does What
11. How We Build It (four ways + six steps)
12. Cost
13. Related
14. FAQ (10)
15. Plan Your Wallet Alerts (closing CTA)

## Tone and claims

Plain, dated, sourced. No client work implied; vendors and protocols named as examples with "no relationship". Not legal advice (privacy notice, consent and marketing rules go to counsel).
