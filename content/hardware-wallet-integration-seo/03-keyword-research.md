# 03 — Keyword Research

No keyword-volume tool was connected (Ubersuggest needs re-authorization), so clusters come from SERP patterns, People Also Ask, existing inbound anchors and site ownership rules. Volumes are relative, not measured.

| Keyword | Intent | Role | Placement |
|---|---|---|---|
| hardware wallet integration | Commercial / informational | **Primary** | Title, H1, first sentence, FAQ 1, OG, hero alt, existing inbound anchors (crypto wallet hub ×3, solutions hub, comparison page) |
| Ledger integration / Ledger Device Management Kit / Ledger DMK | Informational | Secondary | Title ("Ledger"), meta, change log, SDK table, FAQ "hw-app-eth" |
| Trezor Connect integration / Trezor Connect 10 | Informational | Secondary | Title ("Trezor"), meta, SDK table, platform table, FAQ |
| clear signing / ERC-7730 / blind signing | Informational | Secondary | H1 ("With Clear Signing"), H2 "Clear Signing vs. Blind Signing", two FAQs, diagram |
| air-gapped QR signing / Keystone integration / ERC-4527 | Informational | Supporting | Connection paths table, SDK table |
| PSBT hardware wallet signing | Informational | Supporting | Clear signing table |
| WebHID / WebUSB hardware wallet | Informational | Supporting | Platform section, FAQ iPhone/Safari |
| hardware wallet derivation path / BIP-44 | Informational | Supporting | Derivation section |
| hardware wallet for exchange / treasury | Commercial | Supporting | Exchanges, custody and treasury section, FAQ hot wallet |

## People Also Ask targets

What is hardware wallet integration? · Which hardware wallets can be integrated? · Is hw-app-eth still supported? · What changed in Trezor Connect 10? · What is blind signing? · What is ERC-7730? · Do dApps need direct integration? · Do hardware wallets work on iPhone/Safari? · Should an exchange use hardware wallets for its hot wallet?

## Must NOT target (owned elsewhere)

| Keyword | Owner |
|---|---|
| crypto wallet development (company, services) | `/services/crypto-wallet-development` |
| multisig vs MPC vs hardware wallet; multisig hardware wallet; MPC vs multisig | `/comparison/multisig-vs-hardware-vs-mpc-wallet` |
| crypto wallet key management; HSM key ceremony | `/process/crypto-wallet-key-management` |
| crypto exchange cold storage | `/services/crypto-exchange-cold-storage` |
| custodial vs non-custodial wallet | `/comparison/custodial-vs-non-custodial-wallet` |
| crypto wallet development cost; hardware wallet integration cost figures | `/cost/crypto-wallet-development-cost` |
| how to build a crypto wallet | `/howto/how-to-build-crypto-wallet` |
| dApp development; wallet connection stack for dApps | `/services/dapp-development` |
| hardware wallet integration for dApps (legacy) | `/services/hardware-wallet-dapp-integration` (consolidation recommended, file 05) |
| Fireblocks / MPC custody for exchanges | `/partners/blockchain-partner-fireblocks` |
| best hardware wallet / hardware wallet reviews | Not served (consumer review intent) |
