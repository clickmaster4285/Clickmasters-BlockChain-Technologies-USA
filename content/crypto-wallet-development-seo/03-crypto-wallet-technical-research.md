# 03 — Crypto Wallet Technical and Security Research

**Research date:** 30 November 2026

**Verification labels:**
- **[F]** fetched from the official source
- **[S]** confirmed via search results quoting the official source (page blocked by the research proxy)
- **[K]** established background knowledge that was not re-fetched in this session. It is used only for widely documented facts. Flagged where it matters.

The source log is in §18.

---

## 1. Wallet fundamentals

- **What a wallet actually holds.** A wallet does not store coins. Assets live on the blockchain's ledger as UTXOs (Bitcoin) or account balances and contract state (Ethereum, Solana). A wallet manages the **keys** that authorize spending, and the software that builds, signs and broadcasts transactions.
- **Three separable layers:**
  1. The **wallet interface**: the app UI.
  2. **Key management**: where the keys live and who can use them.
  3. **On-chain ownership**: whichever address or account the chain recognizes.

  The same on-chain account can be reached through different interfaces, so whoever controls the key controls the asset.
- **Keys and addresses:**
  - **Ethereum:** externally owned accounts (EOAs) are key-controlled. Contract accounts are code-controlled and have no private key. An address is the last 20 bytes of the Keccak-256 hash of the public key. Accounts carry a nonce that orders transactions and prevents replay. [F ethereum.org/accounts]
  - **Bitcoin:** a UTXO model. A balance is the sum of unspent outputs the wallet can spend. [F developer.bitcoin.org transactions]
- **Signatures:**
  - Ethereum EOAs sign with ECDSA over secp256k1 [F/K].
  - Bitcoin uses ECDSA (legacy and SegWit v0) or Schnorr signatures under BIP-340 (Taproot). Schnorr uses 32-byte x-only public keys and 64-byte signatures. [F BIP-340]
  - Solana signs with Ed25519 and uses 64-byte signatures. [S solana.com/docs/core/transactions]
  - Ed25519 signing is deterministic: 32-byte keys, 64-byte signatures. [F RFC 8032]
- **Replay protection:** EIP-155 binds Ethereum signatures to a chain ID, so a transaction signed for one EVM chain cannot be replayed on another. [F EIP-155]
- **Wallet program structure** (Bitcoin developer guide) [F]:
  - Wallets divide into key distribution, signing and networking functions.
  - *Full-service* wallets do all three. *Signing-only* wallets (offline or hardware) receive unsigned transactions and return signatures, while a networked component handles broadcasting.
  - This split is the conceptual basis for hardware wallets, air-gapped signing and custodial cold storage.
- **Confirmations and finality** differ by chain:
  - Ethereum moves from inclusion to justified to finalized.
  - Bitcoin counts confirmations (blocks built on top of the transaction).
  - Solana distinguishes processed, confirmed and finalized commitment levels [K].

## 2. Seed phrases and HD wallets

- **BIP-39** [F]:
  - Entropy of 128–256 bits produces 12, 15, 18, 21 or 24 words, with a checksum.
  - The seed is PBKDF2-HMAC-SHA512 (2,048 iterations) of the mnemonic, salted with "mnemonic" plus an optional passphrase.
  - **Any passphrase produces a valid but different wallet**, so typos are undetectable. This is a UX and recovery risk to design for.
- **BIP-32** [F]:
  - The master key is derived from the seed. Children are normal (index below 2³¹) or hardened.
  - Hardened derivation needs the parent private key.
  - **An xpub plus any non-hardened child private key exposes the parent private key.** This is why account levels are hardened, and why xpubs must be treated as sensitive.
- **BIP-44** [F]:
  - Path: `m / purpose' / coin_type' / account' / change / address_index`.
  - Address gap limit of 20 for discovery.
  - Coin types are registered in SLIP-44: BTC = 0, ETH = 60, SOL = 501. [F SLIP-44]
- **Bitcoin address types** [F BIP-84, BIP-86]:
  - Native SegWit P2WPKH: `m/84'/0'/0'/0/0`, "bc1q…" addresses.
  - Taproot P2TR: `m/86'/0'/0'/0/0`, "bc1p…" addresses.
- **Solana** [S]:
  - Uses Ed25519 with SLIP-0010 derivation, which allows **hardened derivation only**.
  - The common path is `m/44'/501'/0'/0'`, but **wallets differ**: Phantom and Backpack use `m/44'/501'/i'/0'`, Trust uses `m/44'/501'/i'`, Ledger Live uses `m/44'/501'/i'/0'/0'`.
  - Import flows must try several paths. This was found through secondary library documentation, so verify against each target wallet.

## 3. Custodial wallet architecture

**Components** [K, cross-checked against ClickMasters cold storage, KYC/AML and Fireblocks pages]:
- user accounts and authentication
- **deposit address generation.** Often derived from an xpub on a watch-only server, so no private key sits on the deposit server.
- an **internal ledger** (customer balances are database entries over an omnibus or segregated on-chain wallet)
- hot, warm and cold wallet tiers
- withdrawal pipeline: limits, velocity checks, sanctions screening, multi-person approval
- transaction monitoring
- **reconciliation** between ledger and chain
- backup and disaster recovery
- audit logs

**ClickMasters' cold storage page describes:**
- air-gapped key ceremonies
- HSMs
- a minimum 3-of-5 multisig for cold withdrawals
- hot-wallet replenishment thresholds
- regular reconciliation and proof-of-reserves cadence

**Responsibility.** Holding customer keys makes the operator responsible for:
- loss
- theft
- insider risk
- operational continuity

It usually brings regulatory obligations as well (see §16). Custody is an operating model, not a UI feature.

## 4. Non-custodial wallet architecture

- **Key generation:** on-device, with a cryptographically secure random number generator.
- **Encrypted storage:**
  - On mobile, Apple's **Secure Enclave supports only NIST P-256 keys** for signing and key agreement. Keys cannot be imported or exported in plain text. [S Apple docs]
  - **Android StrongBox** supports a subset (RSA-2048, AES, ECDSA/ECDH with P-256, HMAC, 3DES). Keystore keys are non-exportable and can be bound to the TEE or StrongBox. [F Android docs] secp256k1 is not listed.
- **Consequence:**
  - secp256k1 (Ethereum, Bitcoin) and Ed25519 (Solana) signing keys **cannot be generated or used inside these hardware modules directly**.
  - Mobile wallets therefore generate the seed in app memory and encrypt it with a hardware-backed key (Secure Enclave or Keystore AES/EC key) gated by biometrics or passcode.
  - They decrypt only for the moment of signing, then wipe memory.
  - This is a key architectural fact absent from all competitor pages.
- **Other components:**
  - **Import and export:** BIP-39 mnemonic import with derivation-path discovery; private key import; watch-only import (xpub or address).
  - **Backup:** a user-written mnemonic, an encrypted cloud backup (key encrypted with a user secret or passkey), or a smart-account guardian scheme.
- **Trade-off:** the user has full control and full responsibility. Lost backups mean lost funds; there is no support desk recovery.

## 5. MPC (threshold signature) wallets

- **What it is:** distributed key generation (DKG) gives each party a key share. A threshold *t* of *n* parties jointly produce a standard signature. **The full private key is never assembled in one place.**
- **Protocols:**
  - **Threshold ECDSA** (secp256k1, for Bitcoin and EVM): e.g., Canetti–Gennaro–Goldfeder–Makriyannis–Peled, "UC Non-Interactive, Proactive, Threshold ECDSA with Identifiable Aborts" (CCS 2020; revised 2024). It supports presigning, adaptive security, periodic share refresh (proactive security) and identifiable abort. [F eprint 2021/060] (The informal name "CGGMP" is common in industry but was not on the fetched page.)
  - **Threshold Schnorr / EdDSA:** FROST, RFC 9591 (June 2024, IRTF CFRG, Informational). Two-round t-of-n signing with ciphersuites for Ed25519, Ed448, ristretto255, P-256 and secp256k1. Key generation is out of scope: a trusted-dealer appendix is included, and DKG is mentioned but not specified. Robustness is not guaranteed, though misbehaving signers can be identified. It is not post-quantum. [F RFC 9591]
  - **Contrast:** **MuSig2 (BIP-327) is n-of-n, not t-of-n.** It aggregates keys into one BIP-340 key. Nonce reuse leaks keys. [F BIP-327]
- **Properties:**
  - On-chain, an MPC signature looks like an ordinary single-key signature. That gives lower fees and privacy, but **the authorization policy is not visible or enforced on-chain**. It lives in the MPC platform's policy engine.
  - Shares can be refreshed without changing the address.
  - **If shares are lost** and fewer than *t* remain, the key is unrecoverable unless share backups exist. Backup and recovery of shares is a core design task.
  - Signing needs online parties, which adds latency and availability dependencies.
- **ClickMasters evidence:**
  - The Fireblocks partner page describes MPC-CMP with shares split across customer infrastructure, Fireblocks and a mobile co-signer (2-of-3), plus policy-engine approvals.
  - The cost guide has an MPC tier.
  - **No evidence of in-house protocol implementation.** **[CONFIRM]**
- **Do not claim** MPC "eliminates" risk. Implementation bugs, compromised share hosts, policy misconfiguration and social engineering remain risks.

## 6. Multi-signature wallets

- **Bitcoin:**
  - Script-based M-of-N: P2SH or P2WSH redeem scripts with OP_CHECKMULTISIG. The developer guide shows a 2-of-3 P2SH example. [F]
  - Taproot enables script-path multisig and MuSig2 key-path aggregation.
  - Partially signed transactions move between signers and hardware devices as **PSBTs (BIP-174)**, with roles Creator, Updater, Signer, Combiner, Finalizer and Extractor. [F]
- **EVM:**
  - Multisig is a **smart contract**. Safe: owners plus a threshold, with confirmations collected off-chain via the Transaction Service API and executed on-chain.
  - Owners can be EOAs, other smart accounts or passkeys.
  - **Modules** (recovery, allowances, 4337, passkeys) and **guards** (pre-/post-checks) extend behaviour, but are security-critical: a malicious guard can lock funds. [F docs.safe.global]
  - Safe contracts are deployed per chain, with a singleton factory for the same address across chains. [F]
- **Properties:**
  - The policy is enforced and auditable on-chain.
  - The signer set is visible.
  - Changing signers is an on-chain transaction.
  - On EVM, execution costs more gas than a single signature.
  - Works only on chains with script or contract support.
- **MPC vs multisig vs smart account:** see the comparison table in file 06. Each is a distinct technology with different trust, cost and recovery properties.

## 7. Smart contract wallets and ERC-4337

**ERC-4337** (Final; requires EIP-712 and EIP-7702) [F]:
- **UserOperation:** a pseudo-transaction sent to an alternative mempool. The account defines the signature format.
- **Bundlers** package operations into `handleOps` on the singleton **EntryPoint** contract. They must simulate operations and reject invalid ones.
- **Account and factory:** the account implements `validateUserOp`. Factories deploy accounts on first use (factory plus factoryData).
- **Paymasters** sponsor gas, with optional postOp logic. **Aggregators** batch signature validation.
- Paymasters and factories stake for reputation.
- Security notes: the EntryPoint is a single point of trust; storage collisions are a risk for upgradeable accounts.

**Related standards:**
- **ERC-7579** (Draft) standardizes modular smart accounts: validator, executor, fallback and hook modules. Its security section is still marked as needing discussion. [F]
- **ERC-1271** (Final) lets contracts validate signatures (`isValidSignature`, magic value `0x1626ba7e`), which smart wallets need to sign in to dApps. [F]
- **EIP-7702** lets an EOA delegate to contract code (Pectra), bringing batching and sponsorship to existing addresses. [F, from the DApp research]
- **Passkeys as signers:** passkeys are FIDO public-key credentials, synced or device-bound [F fidoalliance.org]. They commonly use P-256 [K]. **EIP-7951** (Final) defines a P-256 verification precompile at 0x100, superseding RIP-7212, which several L2s implemented. That makes on-chain passkey verification affordable. [F]

**Features:**
- **Session keys:** scoped and time-limited keys whose limits are enforced by the account's validation logic or modules.
- **Social recovery:** guardians (for example 2-of-3) can rotate the owner key after a delay, but cannot move funds. This matches ClickMasters' social-recovery page.
- **Spending policies:** limits and allowlists enforced by modules.

**Scope:**
- **EVM only.** Bitcoin has no account abstraction. Solana has a different model: transactions name a fee payer that can differ from the signer, so sponsorship is native, and programs can implement multisig-style accounts [K]. **Never describe ERC-4337 as cross-chain.**
- **Limitations:**
  - higher deployment and execution gas than EOAs
  - dependence on bundler and paymaster infrastructure
  - counterfactual addresses that differ per chain unless the deployment is carefully replicated
  - dApps must support ERC-1271
  - module risk

## 8. Private key security

| Control | What it protects | What it does not do |
|---|---|---|
| CSPRNG key generation | Prevents guessable keys (weak-randomness attacks) | Protect keys after creation |
| HSM (hardware security module) | Keys generated and used inside tamper-resistant hardware; never exported. Used in custodial systems. FIPS-validated modules are a common requirement [K; NIST CMVP page unreachable] | Stop an authorized but malicious signing request; needs policy controls on top |
| MPC / TSS | Removes the single location of a whole key; distributes trust across parties and devices | Remove the need for policy, share protection, or protection against a compromised quorum |
| Multisig | On-chain enforced M-of-N approvals | Hide policy; it raises cost and is chain-specific |
| Hardware wallets | Keys isolated on a dedicated device; the user verifies on the device screen | Help if the user approves a malicious transaction they can't read (blind signing) |
| Secure Enclave / StrongBox / TEE | Hardware-backed wrapping keys and biometric gating on phones | Hold secp256k1 or Ed25519 signing keys natively (P-256 only for Secure Enclave and StrongBox) |
| Encryption at rest and in transit | Database, backup and network exposure | Protect keys in use in memory |
| Access control, key rotation, audit logs | Insider and operational risk | Replace technical isolation |

**Threats:**
- device malware and clipboard hijacking
- phishing and malicious dApp signature requests
- social engineering of support staff (custodial)
- supply-chain compromise of dependencies or SDKs. For example, Ledger Connect Kit was compromised in December 2023 [K]; Ledger now documents the DMK and marks LedgerJS deprecated [F].
- insecure seed storage (screenshots, cloud notes)
- weak randomness
- replay without chain-ID or nonce binding
- signature malleability
- nonce mismanagement
- improper recovery flows

## 9. Hardware wallets

- **Ledger** [F developers.ledger.com]:
  - **Device Management Kit (DMK)** is the current SDK for device communication, still in early development with breaking changes possible.
  - Per-chain **Signer Kits** build on it.
  - **LedgerJS is deprecated.** "Ledger Wallet" is the new name for Ledger Live.
  - **Clear Signing** decodes transactions on the device.
  - Ledger Connect Kit was not mentioned. **Flag:** ClickMasters' hardware pages reference `@ledgerhq/connect-kit` and `hw-transport-webusb`; verify them against current Ledger guidance.
- **Trezor** [F connect.trezor.io]:
  - **Trezor Connect 10** is current; v9 is still supported. It is built around Trezor Suite.
  - Packages: Node.js, web (routes to Suite Desktop over WebSocket or a Suite Web popup), web extension, and mobile (deep links to Trezor Suite, no direct device API).
- **Transport and devices:** USB, and Bluetooth on some models [K]. Firmware versions and per-app support vary by chain.
- **When it's useful:** high-value consumer self-custody; institutional signers in multisig quorums; air-gapped flows with PSBT.

## 10. Multi-chain architecture

| Aspect | Ethereum / EVM | Bitcoin | Solana |
|---|---|---|---|
| Model | Account + nonce | UTXO | Accounts; programs; rent |
| Curve / signature | secp256k1 ECDSA | secp256k1 ECDSA; Schnorr (Taproot) | Ed25519 |
| Derivation | BIP-44 `m/44'/60'/0'/0/i` | BIP-44/84/86 by address type | SLIP-0010, hardened only; paths vary by wallet |
| Fees | EIP-1559 base + priority fee | sat/vB fee rate; RBF / CPFP for bumping [K] | Base fee per signature + optional priority fee (CU price × requested CU limit); charged even on failure [S, from the DApp research] |
| Tx validity window | Pending until mined or replaced (same nonce) | Until mined; can be replaced via RBF | Recent blockhash valid for ~150 slots (~60–90 s); durable nonces for offline signing [S] |
| Tokens | ERC-20 / 721 / 1155 | Native BTC (other token layers out of scope) | SPL tokens / Token-2022 [K] |
| Smart accounts | ERC-4337 / EIP-7702 | None (script multisig) | Program-based; native fee payer |

**One interface, chain-specific engines.**
- A unified UI can sit over per-chain modules: key derivation, address encoding, transaction builder, signer, fee estimator, broadcaster, confirmation tracker and indexer.
- EVM chains can share most code, using a per-chain chain ID, RPC, explorer, gas token and token lists.
- Non-EVM chains need separate implementations.

**ClickMasters chain evidence:**
- The wallet page names Ethereum, Polygon, Solana and Bitcoin.
- Other ClickMasters pages show EVM delivery on Arbitrum, Optimism, Base, BNB Chain and Avalanche C-Chain.
- "40+ chains" is **not substantiated**; the Fireblocks page attributes that number to Fireblocks.

## 11. Transaction infrastructure

**Pipeline:** construct → simulate (EVM `eth_call` or estimateGas; Solana simulateTransaction [K]) → estimate fees → assign nonce → sign → broadcast to multiple RPCs → track pending → confirm or finalize → index into history.

**Failure handling:**
- **EVM:** replace a stuck transaction with a same-nonce transaction at a higher fee (speed up / cancel). Handle "nonce too low" and gaps. Keep a server-side nonce manager for custodial hot wallets.
- **Bitcoin:** fee bumping by RBF or CPFP [K]; UTXO selection and change management.
- **Solana:** re-sign with a fresh blockhash after expiry; durable nonces for delayed signing.
- **All chains:** RPC failover, rate-limit handling, reorg awareness on confirmation, and reconciliation jobs.

## 12. Frontend and backend

- **Frontend:**
  - Mobile: React Native or Flutter (cross-platform); Swift or Kotlin (native).
  - Web: React or Next.js with TypeScript.
  - EVM libraries: viem, wagmi, ethers v6.
  - Wallet-side connection: Reown **WalletKit**, which handles pairing, session proposals and requests. **AppKit** is the dApp side. [S]
- **Backend** (only where needed):
  - indexer and balance service
  - price feeds
  - push notifications (APNs/FCM)
  - transaction relayers and paymasters
  - fiat ramp webhooks
  - KYC and screening
  - custodial ledger and approvals
- **Rule for non-custodial wallets:** the backend must never receive private keys or seeds. It serves public data and relays signed payloads.

## 13. Integrations

| Integration | Role | Status |
|---|---|---|
| WalletConnect (Reown WalletKit) | Lets your wallet connect to dApps | Verified via search; also referenced on ClickMasters' hardware page |
| MetaMask / Coinbase / external wallets | Relevant when building a dApp that *uses* existing wallets. That is **not** building a wallet | Distinguish clearly |
| Embedded wallet providers (Privy, Dynamic, Turnkey, MetaMask Embedded Wallets, Coinbase CDP) | Third-party key infrastructure embedded in your app | Named on ClickMasters' mobile page |
| Custody platforms (Fireblocks) | Institutional MPC custody and policy engine | ClickMasters partner page |
| Safe | EVM multisig smart accounts | Official docs verified; **no ClickMasters page names Safe** → [CONFIRM] |
| RPC (Alchemy, Infura, QuickNode); indexers (The Graph, Alchemy webhooks) | Connectivity, balances, events | Named on ClickMasters pages. Alchemy's current product names: Smart Wallets, Bundler API, Gas Manager [F] |
| KYC/AML (Persona, Jumio, Onfido; Chainalysis) | Compliance pipelines | ClickMasters KYC/AML and exchange pages |
| Fiat on/off-ramp | Buy and sell crypto in-app | **No ClickMasters wallet-specific evidence** → [CONFIRM] |
| Coinbase Developer Platform | Wallet infrastructure (EVM and Solana accounts, smart accounts, end-user accounts, policy engine per its docs index) | [F partial]. Product names are unconfirmed, so the page refers to "Coinbase Developer Platform" generically |

## 14. UX research

The full UX design is in files 04 and 06. Key evidence-based points:
- **Mnemonic UX:** BIP-39 passphrases fail silently, so warn users and verify the passphrase. Use gap-limit discovery and multi-path import for Solana.
- **Transaction previews:** use EIP-712 typed data. Clear signing on hardware.
- **Expiry and replacement states:** pending, replaced, dropped.
- **Recovery education** for each custody model.
- **Accessibility:** WCAG 2.2 AA (verified in the DApp research).

## 15. Testing and security validation

**Test types:**
- unit tests
- integration tests against local nodes and forks
- end-to-end tests on testnets per chain
- key derivation test vectors (BIP-32, BIP-39, BIP-84, BIP-86 and SLIP-0010 publish them)
- recovery drills
- authentication tests
- smart-account contract tests (fuzz and invariant)
- RPC-failure and network-interruption tests
- load tests on indexers
- static analysis and dependency scanning
- mobile security testing against OWASP MASVS (named on ClickMasters' pages)
- penetration testing
- independent audit of contracts and key-management code where risk warrants

**Vulnerabilities to test for:**
- key exposure in logs, crash reports or backups
- weak RNG
- signature malleability and replay
- transaction tampering between preview and signature
- access-control flaws in admin and approval APIs
- recovery-flow takeover
- nonce errors
- malicious dependencies

## 16. Scalability and maintenance

- **Application scaling, not chain scaling:**
  - indexer throughput
  - RPC redundancy
  - caching of balances and prices
  - queues for broadcasting and notifications
  - database tuning for history
  - horizontal scaling of APIs

  The chain's own throughput is separate and fixed by network choice.
- **Maintenance:**
  - network upgrades (hard forks, new transaction types)
  - SDK deprecations (for example LedgerJS → DMK; Trezor Connect 9 → 10)
  - mobile OS and app-store policy changes
  - token list updates
  - key ceremonies and share refresh
  - monitoring and alerting
  - incident runbooks

## 17. Compliance considerations (no legal advice)

- Obligations depend on **jurisdiction, custody model, activities and customer type**.
- Custodial and exchange-like services commonly trigger licensing or registration: for example US money-transmission and FinCEN MSB rules, or EU MiCA CASP authorization [K]. Also KYC/AML, sanctions screening and Travel Rule obligations (FATF Recommendation 16; FATF site unreachable, so unverified this session).
- Self-custody software providers generally face different treatment, but this is jurisdiction-specific.
- App-store rules also apply to wallet apps (noted by Protofire; not independently verified here).
- **ClickMasters is not verified as licensed or regulated.** The page must not imply otherwise. ClickMasters' KYC/AML page shows *integration* capability (Persona, Jumio, Onfido; OFAC/PEP screening).

## 18. Source log

| Source | Status | Supports |
|---|---|---|
| github.com/bitcoin/bips — BIP-32, 39, 44, 84, 86, 174, 340, 327 | [F] | HD derivation, mnemonics, paths, PSBT, Schnorr, MuSig2 n-of-n |
| github.com/satoshilabs/slips — SLIP-44 | [F] | Coin types 0/60/501 |
| SLIP-0010 (library docs) | [S] | Ed25519 hardened-only; Solana path variants |
| developer.bitcoin.org/devguide/wallets.html, /transactions.html | [F] (content dated 2009–2020) | Wallet program split; UTXO; P2SH multisig |
| ethereum.org/developers/docs/accounts, /transactions | [F] | EOA vs contract; address derivation; nonce; tx types |
| eips.ethereum.org — EIP-155, 1271, 4337, 7579, 7951 | [F] | Replay protection, contract signatures, AA, modular accounts, P-256 precompile |
| eips.ethereum.org — EIP-6900 | Failed | Not used |
| rfc-editor.org — RFC 9591 (FROST), RFC 8032 (EdDSA) | [F] | Threshold Schnorr; Ed25519 |
| eprint.iacr.org/2021/060 | [F] | Threshold ECDSA properties |
| solana.com/docs/core/transactions, /advanced/confirmation | [S] (direct fetch rate-limited, HTTP 429) | Ed25519 signatures; blockhash expiry; durable nonces |
| docs.safe.global | [F] | Safe owners, threshold, modules, guards, Transaction Service |
| developers.ledger.com | [F] | DMK, Signer Kits, LedgerJS deprecated, Clear Signing |
| connect.trezor.io/10/ | [F] | Trezor Connect 10 packages and transports |
| docs.cdp.coinbase.com | [F partial] | CDP wallet modules (product names unconfirmed) |
| developer.apple.com (Secure Enclave) | [S] | P-256 only; non-exportable |
| developer.android.com/privacy-and-security/keystore | [F] | Keystore, StrongBox algorithms |
| fidoalliance.org/passkeys | [F] | Passkeys: synced vs device-bound |
| docs.reown.com; npm @reown/walletkit | [F]/[S] | AppKit vs WalletKit |
| alchemy.com/docs | [F] | Smart Wallets, Bundler API, Gas Manager |
| docs.walletconnect.network, docs.metamask.io, docs.openzeppelin.com, w3.org WebAuthn, fatf-gafi.org, csrc.nist.gov | Blocked or failed | Not relied on for specific claims |
| doc.rust-lang.org | Not needed | Rust is named only as a language (Solana programs) |
| ClickMasters pages | [F] | Capability evidence; see the list below |

### ClickMasters capability evidence (fetched 30 Nov 2026)

| Page | Evidence |
|---|---|
| /services/crypto-wallet-development | Non-custodial; multi-chain (ETH, Polygon, Solana, Bitcoin, "40+ chains"); ERC-4337 with social recovery, gasless and session keys; MPC custody; hardware wallets. Pricing conflicts with the cost guide |
| /cost/crypto-wallet-development-cost | Tiers by custody model (software keys, HSM, MPC) and chain count. Names AWS CloudHSM, Fireblocks, Anchorage, Chainalysis, OWASP MASVS, BIP-44 |
| /services/web3-mobile-app-development (from DApp research) | React Native, Expo, Flutter, Swift, Kotlin; Reown AppKit, MetaMask Connect, Base Account, Solana Mobile Wallet Adapter; Privy, Dynamic, Turnkey, MetaMask Embedded Wallets, Coinbase CDP; ERC-4337 paymasters; SIWE; OWASP MASVS |
| /services/hardware-wallet-integration; /services/hardware-wallet-dapp-integration | Ledger, Trezor, Keystone, GridPlus; WalletConnect v2 |
| /services/biometric-wallet-authentication | Passkeys (WebAuthn) with ERC-4337; P-256 on-chain verification |
| /services/social-recovery-wallet | Guardian-based recovery with a delay window |
| /services/crypto-wallet-push-notifications | Alchemy webhooks / The Graph → Node.js → APNs/FCM |
| /services/crypto-exchange-cold-storage | Air-gapped ceremonies, HSMs, 3-of-5 multisig, reconciliation cadence |
| /services/crypto-exchange-kyc-aml | Tiered KYC (Persona, Jumio, Onfido), OFAC/PEP screening |
| /partners/blockchain-partner-fireblocks | Fireblocks MPC-CMP integration, policy engine |
| /services/crypto-payment-gateway-development | BTC, ETH, USDC, USDT payment acceptance |

**Excluded (no evidence):**
- browser extension wallets
- desktop wallets
- white-label wallet product
- in-house MPC protocol implementation
- fiat on-ramp integration for wallets
- licensing or regulatory status
- named wallet clients
