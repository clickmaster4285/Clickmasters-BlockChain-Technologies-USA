# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. Status codes: **VP** verified on the primary or official source (fetched); **VS** verified on a reputable secondary copy or by search summary of the primary page; **SITE** from the site's own published pages; **CO** company claim; **AN** analysis.

External URLs on the page: 23 unique. 20 returned 200 to curl on 8 Dec 2026. fidoalliance.org returned 403 to curl (read with the fetch tool). The Illinois General Assembly (ilga.gov, connection refused) and Washington legislature (app.leg.wa.gov, timeout) did not answer curl; their text was read through search results.

## 1. Facts on the new page

| # | Claim | Source | Date | Status |
|---|---|---|---|---|
| 1 | Biometric information "continues to stay on the device and is never sent to any remote server" | https://fidoalliance.org/passkeys/ | current | VP |
| 2 | Passkeys "can be securely synced across a user's devices, or bound to a particular device"; "always strong and phishing-resistant" | Same | current | VP |
| 3 | Touch ID fingerprint data "never leaves the device. It's not sent to Apple, nor is it included in device backups" | https://support.apple.com/guide/security/face-id-and-touch-id-security-sec067eb0c9e/web | current | VP (the page makes this statement for Touch ID; for Face ID it describes Secure Enclave matching without the same sentence. The page text says "The FIDO Alliance puts it plainly" for the general claim and quotes Apple only for Touch ID) |
| 4 | Secure Enclave supports only 256-bit elliptic curve keys (P-256); keys must be created inside it | https://developer.apple.com/documentation/security/protecting-keys-with-the-secure-enclave (JS-rendered; read via search summary of the same article and CryptoKit `SecureEnclave.P256` docs) | current | VS |
| 5 | Android Keystore key material "never enters the application process"; StrongBox supports "ECDSA, ECDH P-256" among a short list; user-auth-bound keys via `BiometricPrompt`; biometric-only keys invalidated on new enrollment by default (`setInvalidatedByBiometricEnrollment`) | https://developer.android.com/privacy-and-security/keystore | current | VP |
| 6 | Bitcoin and Ethereum accounts use secp256k1; Solana uses Ed25519 | Protocol fact; consistent with the wallet hub's research (crypto-wallet-development-seo/03 ~183) | — | AN (well established; no link needed) |
| 7 | WebAuthn Level 3 is a W3C Recommendation dated 25 August 2026 | https://www.w3.org/TR/webauthn-3/ (status section) | 25 Aug 2026 | VP |
| 8 | WebAuthn backup eligibility (BE) and backup state (BS) flags in authenticator data | Same | — | VP |
| 9 | An authenticator signs its authenticator data together with a hash of the client data (which contains the challenge), not the relying party's message directly | WebAuthn §6.3.3 / §7.2 (the fetch did not reach those sections) | — | VS (standard WebAuthn behaviour; **re-verify wording against §6.3.3** before quoting) |
| 10 | ERC-4337 is Final; "the `signature` field usage is not defined by the protocol, but by the Smart Contract Account implementation" | https://eips.ethereum.org/EIPS/eip-4337 | — | VP |
| 11 | OpenZeppelin Contracts 5.5+ include `P256`, `WebAuthn`, `SignerWebAuthn` (migrated from community contracts) | https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography; community-contracts commit noting migration to `>=5.5.0` | — | VS |
| 12 | Safe supports passkeys through a dedicated module and with ERC-4337 | https://docs.safe.global/advanced/passkeys/overview | current | VP |
| 13 | EIP-7951: Final; `P256VERIFY` at `0x100`; 6,900 gas; adds point-at-infinity check and modular comparison; "supersedes RIP-7212 by implementing the same functionality with the same interface, but without the vulnerability"; returns empty output on failure | https://eips.ethereum.org/EIPS/eip-7951 | — | VP |
| 14 | Fusaka mainnet activation 3 December 2025 (slot 13,164,544, 21:49:11 UTC), includes EIP-7951 | https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement | 6 Nov 2025 | VS (announcement read via search summary; activation consistent with the mobile package) |
| 15 | RIP-7212: Final; `0x100`; 3,450 gas | https://github.com/ethereum/RIPs/blob/master/RIPS/rip-7212.md (not linked on page; cited through EIP-7951 and chain docs) | — | VP |
| 16 | OP Stack Fjord added the RIP-7212 precompile; OP Mainnet activation 10 July 2024 16:00:01 UTC | https://docs.optimism.io/op-stack/protocol/hardforks/fjord; network upgrades registry | 2024 | VS |
| 17 | Base: precompile added in Fjord via RIP-7212, 3,450 gas | https://docs.base.org/base-chain/specs/upgrades/fjord/overview | — | VS |
| 18 | Arbitrum: ArbOS 32 "Bianca" adds RIP-7212 support | https://docs.arbitrum.io/run-arbitrum-node/arbos-releases/arbos30 (page is titled ArbOS 32 Bianca) | — | VP (no Arbitrum One activation date given; none stated on the page) |
| 19 | Polygon PoS Napoli hard fork activated RIP-7212 (PIP-27), March 2024 | https://forum.polygon.technology/t/pip-33-napoli-upgrade/13405; press coverage dated 20 Mar 2024 | Mar 2024 | VS |
| 20 | zkSync Era, Scroll, Linea and other EVM chains | Not verified | — | **Not stated per chain**: page says "Varies; check the chain's own docs" |
| 21 | Solana secp256r1 program (SIMD-0075) requires low-`s` signatures | https://docs.rs/crate/solana-secp256r1-program/3.0.0; SIMD-0075 | — | VS. **Mainnet activation not confirmed** → page says "Check activation on the target cluster" |
| 22 | EIP-7702 Final; lets an EOA set code via a delegation indicator; "Changing an account's delegation is a security-critical operation that should not be done lightly" | https://eips.ethereum.org/EIPS/eip-7702 | — | VP |
| 23 | Pectra activated on mainnet 7 May 2025 (epoch 364032) | https://ethereum.org/roadmap/pectra/ | — | VS |
| 24 | The original secp256k1 key still controls a 7702-delegated address (can sign and re-delegate) | EIP-7702 mechanics (authorizations signed by the EOA key; nonce invalidation) | — | AN (follows directly from the spec) |
| 25 | iCloud Keychain passkeys end-to-end encrypted with keys not known to Apple | https://support.apple.com/en-us/102195 | current | VS |
| 26 | Google Password Manager passkeys end-to-end encrypted | https://security.googleblog.com/2022/10/SecurityofPasskeysintheGooglePasswordManager.html | Oct 2022 | VS |
| 27 | Synced passkeys often provide no attestation | WebAuthn "None" attestation type; common platform behaviour | — | AN (worded "often none; do not rely on it") |
| 28 | Passkeys are bound to a relying party ID (domain); related origins in WebAuthn L3 | W3C WebAuthn L3 (rpId; §5.11 related origins); Coinbase CDP docs note host binding | — | VP (W3C mentions related origins) |
| 29 | Privy supports passkey login and passkeys as MFA | https://docs.privy.io/authentication/user-authentication/privy-auth | current | VS |
| 30 | Magic offers passkey login via `@magic-ext/passkey` | https://docs.magic.link/embedded-wallets/authentication/login/passkey | current | VS |
| 31 | Magic and Privy are ClickMasters partners | `/partners/blockchain-partner-magic-privy`; partnerships confirmed by the user 8 Dec 2026 | — | CO |
| 32 | BIPA (740 ILCS 14) "biometric identifier" = retina or iris scan, fingerprint, voiceprint, or scan of hand or face geometry; private right of action | ILGA statute page (not reachable); definition via Baker Donelson Global Biometrics Laws Chart | — | VS |
| 33 | Washington RCW 19.375.010 defines biometric identifiers; Texas Bus. & Com. Code § 503.001 (CUBI) | RCW page via search; Texas statute not fetched | — | VS (WA) / **named only** (TX; no detail stated) |
| 34 | Cost rows: Web3 wallet integration $17,000–$40,000 (4–8 weeks); non-custodial mobile wallet single chain $47,000–$92,000 (10–16 weeks); account abstraction $15,000–$40,000 | `data/costs.ts` (`crypto-wallet-development-cost` table; `web3-development-cost` FAQ "What is account abstraction…") | 8 Dec 2026 | SITE |
| 35 | Since 2014; 1,000+ projects; one project lead; client owns code, keys, accounts; independent audit of a frozen commit; four ways to work; Trail of Bits and Certora partners | Approved claims list; `data/partners.js` | — | CO |

## 2. Claims not used (and why)

| Claim | Why not used |
|---|---|
| Legacy "single biggest UX barrier to crypto adoption" | Unsourced superlative |
| Legacy "EIP-7212 … available on most L2s" | Unsourced; replaced by a dated per-chain table |
| zkSync Era / Scroll / Linea P-256 support | Not verified on chain docs in this session |
| Solana SIMD-0075 activation epoch | Not confirmed |
| Arbitrum One activation date for ArbOS 32 | Not on the fetched page |
| Coinbase Smart Wallet, Infinex, MetaMask passkey features as examples | Product claims that change often; not needed |
| Any "X% of users abandon at seed phrase" figure | No primary source |
| WebAuthn PRF extension as a seed-encryption method | Real but provider support varies; left for the design phase |
| FIDO Credential Exchange (passkey export between providers) | Not verified in this session |

## 3. Wording rules applied

"Designed to support" not needed (no regulatory claim); "compliant" not used. Biometric law section ends "This is not legal advice." No client names; no vendor named as a past ClickMasters integration (Magic and Privy named as partners only).
