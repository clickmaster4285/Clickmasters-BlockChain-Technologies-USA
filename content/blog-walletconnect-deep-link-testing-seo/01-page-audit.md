# 01 · Page audit: /services/web3-mobile-app-development

Source: `content/web3-mobile-app-seo/05-new-web3-mobile-app-content.md` (5,963 words). Title "Web3 Mobile App Development for iOS & Android"; H1 "Web3 Mobile App Development Services for iOS and Android".

## Relevant coverage on the service page
- "External Wallet Connection with WalletConnect, MetaMask, Coinbase and Phantom": a 3-step handoff, Reown AppKit, Link Mode, MetaMask Connect, Base Account, Solana MWA; one paragraph on the return trip (confirm session from the wallet's response; recover when the OS kills the app; several installed wallets; real devices).
- "Transaction Signing Users Can Understand": honest status (awaiting signature → submitted → confirmed / failed / dropped).
- Process step 5: MASVS testing; failure testing for dropped/replaced transactions, network switches, wallet app updates, OS terminating the app mid-signature.
- FAQ "How does a mobile app connect to a crypto wallet?".
- CTA: free 30-minute strategy call; written scope and estimate after discovery.

## Gap
No platform detail (AASA, assetlinks, scene/intent lifecycle, React Native getInitialURL), no failure matrix, no test plan, no troubleshooting. The article expands the return-trip paragraph and the process-step-5 list without repeating wallet-model or framework content.

## Related pages (live, 16 Dec 2026)
| URL | Status | Used |
|---|---|---|
| /services/dapp-development | 200 | Not linked (no natural context; avoids competing intent) |
| /services/biometric-wallet-authentication | 200 | Not linked (topic is key protection, not links) |
| /services/crypto-wallet-push-notifications | 200 | Not linked (unrelated) |
| /services/blockchain-qa-testing-strategy | 200 | Linked (QA plan) |
| /blogs/crypto-wallet-security-testing-checklist | 200 | Linked (security section) |
| /blogs/how-to-test-passkey-based-crypto-wallets | 404 live, exists locally | Not linked |

Repository search: WalletConnect appears only in passing (security checklist, Ledger/Trezor blog, hardware wallet and push notification pages). No page covers mobile deep-link handling or testing. Slug `walletconnect-deep-link-testing` unused.
