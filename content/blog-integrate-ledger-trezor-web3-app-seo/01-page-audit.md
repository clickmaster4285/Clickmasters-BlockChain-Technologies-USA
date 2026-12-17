# 01 — Page audit

- `/services/hardware-wallet-integration`: 200, self-canonical, in sitemap, ~3,900 words, 10 FAQs. Owns "hardware wallet integration" (commercial). It has no code.
- Legacy "Hardware Wallet Integration for dApps — Ledger and Trezor Connect" exists only in `md/services/06_to_08_wallet_advanced.md`; its URL `/services/hardware-wallet-dapp-integration` 301-redirects to the service page (checked on the local build). It recommended the compromised Ledger Connect Kit. Not revived.
- No page on the site has developer code for Ledger or Trezor. `/services/dapp-development` lists hardware wallets in its wallet stack; `/howto/how-to-build-crypto-wallet` covers the wallet build sequence.
- Service page fixes made 11 Dec: Trezor Suite minimum version updated from 26.3.1 to 26.7.2 (per Trezor's current migration guide), in the change log and FAQ; one sentence linking to this guide in "Vendor SDKs".
- Not changed (noted): the service page does not yet mention Ledger Wallet Provider.
