# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `content/`, `data/content-pages/*.json`, `components/landing/nav-config.ts` and the local render of each page below (all HTTP 200).

## 1. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/services/hardware-wallet-dapp-integration` (legacy `data/services.ts` entry, url field `/hardware-wallet-dapp-integration/`) | Hardware Wallet Integration for dApps | **High.** Same head term; recommends Ledger Connect Kit (abandoned after the 14 Dec 2023 supply-chain attack) and has unsourced claims ("Average holdings: $50,000+") | This page owns "hardware wallet integration", including the dApp path. **Recommend** 301-redirecting the dApp page here (or rewriting it as a narrow "connect hardware wallets in a dApp front end" tutorial with a canonical-safe title). Not actioned: `data/services.ts` is out of scope. This page does not link to it |
| `/services/crypto-wallet-development` (content page) | Secure Multi-Chain Crypto Wallet Development | Medium: "Hardware Wallet Integration" H3 and several mentions | Parent hub. Already links here ×3–4 with "hardware wallet integration" anchors. This page links up in the Related list |
| `/comparison/multisig-vs-hardware-vs-mpc-wallet` | Multisig vs MPC vs Hardware Wallet | Medium: hardware wallets as multisig signers | Keeps the model comparison and "multisig hardware wallet". This page links there from the custody table and Related; it already links here |
| `/process/crypto-wallet-key-management` | Crypto Wallet Key Management | Medium: "hardware wallet vs HSM" FAQ | Keeps HSMs, ceremonies, recovery. Linked from the custody table |
| `/services/crypto-exchange-cold-storage` | Crypto Exchange Cold Storage Operations | Low–medium: "Ledger Enterprise or Trezor hardware wallets for smaller exchanges" | Keeps cold storage operations. Linked |
| `/comparison/custodial-vs-non-custodial-wallet` | Custodial vs Non-Custodial Wallet Guide | Low | Linked once |
| `/partners/blockchain-partner-fireblocks` | Fireblocks Partnership | Low: FAQ on withdrawals to hardware wallets | Linked as the MPC example in the treasury row |
| `/cost/crypto-wallet-development-cost` | Crypto Wallet Development Cost | Low: "Hardware wallet integration (Ledger/Trezor)" add-on line | No figures repeated; linked for budgets |
| `/services/dapp-development` | DApp Development Services | Low: wallet connectivity incl. hardware wallets | Linked from "When a dApp should not integrate devices directly" |
| `/howto/how-to-build-crypto-wallet` | Crypto Wallet Tutorial | Low | Linked in Related |

## 2. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| hardware wallet integration; Ledger / Trezor integration; clear signing for hardware wallets; air-gapped QR signing integration | **This page** | Own |
| hardware wallet integration for dApps | Legacy dApp page today; should consolidate here | Not used in title/H1/headings |
| crypto wallet development | `/services/crypto-wallet-development` | Link only |
| multisig vs MPC vs hardware wallet; multisig hardware wallet | comparison page | Link only |
| crypto wallet key management; HSM | process page | Link only |
| crypto exchange cold storage | cold storage page | Link only |

## 3. Nav and pillar

- No nav item should point here. "Crypto Wallet Development" (What We Do) is the parent; a device-integration depth page would crowd that group. No change to `nav-config.ts`.
- No pillar lists this page, so PillarLinks renders nothing. The up-link is in the body and the Related list; the hub already links down.

## 4. Issues found on other pages (not actioned)

1. **`/services/hardware-wallet-dapp-integration`:** duplicate head term, Ledger Connect Kit code, unsourced user-holdings statistics. Consolidate (see §1). `/services/dapp-development` links to it with "hardware wallet integration for dApps"; repoint that link here if consolidated.
2. **`/services/crypto-exchange-cold-storage`:** "FIPS 140-2 Level 3 certified" HSMs. FIPS 140-2 validations moved to the historical list in September 2026; new validations are FIPS 140-3. Update wording when that page gets its package.
3. **`/services/crypto-wallet-development` and `/cost/crypto-wallet-development-cost`:** "We provide a fixed-price scope after discovery" conflicts with the no-fixed-price rule. Owner decision.
4. **`/process/crypto-wallet-key-management`** related card still uses the legacy title "Hardware Wallet Integration — Ledger, Trezor, and Custom Device Support" (pulled from `data/services.ts`); cards on `/howto/how-to-build-crypto-wallet` and `/services/biometric-wallet-authentication` likewise. They link correctly; the label will update only if the card source reads content-page titles.
