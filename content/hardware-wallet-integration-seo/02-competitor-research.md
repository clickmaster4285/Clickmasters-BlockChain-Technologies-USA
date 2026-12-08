# 02 — Competitor Research

**Reviewed:** 8 December 2026. Queries: "hardware wallet integration", "hardware wallet integration services", "hardware wallet integration guide dApp Ledger Trezor 2026", "Ledger integration dApp", "Trezor Connect integration", "clear signing ERC-7730". No keyword tool was connected (Ubersuggest needs re-authorization); ranking observations come from search results.

## Who ranks

| Query cluster | What ranks |
|---|---|
| Head term / guide intent | Vendor developer docs (developers.ledger.com, Trezor Connect on GitHub/connect.trezor.io), chain docs (Avalanche, Ergo), MetaMask support hub |
| "services" intent | Agency service pages (Chainscore Labs, Cleveroad, Velvetech, Scand, AppStudio, Suffescom, Hyscaler), agency blogs (Nadcab) |
| Clear signing / ERC-7730 | Ledger developer docs and blog, eips.ethereum.org, the ethereum registry on GitHub |

No agency page covers the 2026 SDK changes. Vendor docs are accurate but single-vendor and not written for a buyer.

## Pages assessed

| Page | Type | Strength | Weakness | Score /100 |
|---|---|---|---|---|
| [Ledger developer docs](https://developers.ledger.com/docs/clear-signing/for-wallets) | Vendor | Current (DMK, originToken, ERC-7730) | Ledger only; no buyer framing | 70 |
| [Trezor Connect README](https://github.com/trezor/trezor-suite/tree/develop/packages/connect) | Vendor | Current (v10) | Trezor only; reference, not guidance | 60 |
| [MetaMask hardware wallet hub](https://support.metamask.com/more-web3/wallets/hardware-wallet-hub/) | Wallet support | Device list, mobile and Firefox caveats | End-user focus | 55 |
| [Avalanche Ledger docs](https://docs.avax.network/integrations/ledger) | Chain docs | Practical SDK pointers | Single chain | 50 |
| [DEV: Ledger and Trezor for TON, 2026](https://dev.to/ton-adoption/ledger-and-trezor-for-ton-2026-reality-check-4jpn) | Blog | Dated (May 2026), honest limits | Single chain | 45 |
| [Chainscore Labs hardware wallet integration (WaaS)](https://www.chainscorelabs.com/services/wallet-infrastructure/wallet-as-a-service-waas-platforms/hardware-wallet-integration-waas) | Agency (closest competitor) | Service framing, scope list | Undated; lists Nano S and "Model T"; no DMK, Trezor Connect version, EIP-712 or ERC-7730; unsourced metrics; one external link | 35 |
| [Nadcab: hardware wallet integration](https://www.nadcab.com/blog/hardware-wallet-integration-crypto-security) | Agency blog | Published 17 Mar 2026; covers failure handling | Recommends Ledger Connect Kit; no primary sources; no clear signing | 30 |
| [Cleveroad wallet development](https://www.cleveroad.com/industries/fintech/cryptocurrency-wallet-development-services/) | Agency | Mentions Ledger/Trezor | One line; no technical depth | 25 |
| [Scand DeFi wallet development](https://scand.com/industries/blockchain/defi-wallet-development/) | Agency | Mentions integration | One line | 25 |
| [AppStudio wallet development](https://www.appstudio.ca/cryptocurrency-wallet-development-company.html) | Agency | Mentions WebHID/WebUSB | No browser limits or SDK versions | 28 |

**Typical competitor page (median of the 10): ~45/100.** Agency service pages score 25–35.

## Gaps this page fills

1. A dated 2025–2026 change log (Bybit, DMK 1.0, LedgerJS deprecation, Trezor Connect 10, ERC-7730 to the Ethereum Foundation, Safe 7, Nano Gen5).
2. Four connection paths compared, including when a dApp should not integrate devices directly.
3. Clear signing as engineering work on both sides (descriptors, EIP-712, originToken), with the Bybit lesson.
4. Platform matrix (WebHID/WebUSB support, iOS, Trezor Suite requirement).
5. Exchange/custody fit vs HSM/MPC, linked to the site's custody pages.
6. Every external fact linked to a vendor, standard or government source.
