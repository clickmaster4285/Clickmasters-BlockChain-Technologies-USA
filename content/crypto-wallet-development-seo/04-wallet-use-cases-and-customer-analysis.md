# 04 — Wallet Use Cases and Customer Analysis

## 1. Target audience

| Segment | Typical goal | Typical custody model |
|---|---|---|
| Crypto startups | Launch a consumer wallet or wallet-first product | Non-custodial or embedded |
| Fintech companies | Add crypto holding, sending or payments to an existing app | Embedded, or custodial via a licensed partner |
| Crypto exchanges | Deposits, withdrawals, hot/cold wallet operations | Custodial (HSM / MPC / multisig) |
| DeFi platforms | Wallet tailored to their protocol; smart-account UX | Non-custodial / smart account |
| Web3 businesses and multi-chain apps | In-app wallets that remove onboarding friction | Embedded / smart account |
| Digital asset managers, institutional investors | Treasury and client asset control with approvals | MPC custody platform or multisig |
| Financial institutions | Custody and settlement infrastructure | Custodial with HSM/MPC; regulated partners |
| Payment companies | Accept, hold and settle crypto payments | Custodial or hybrid |
| Enterprises | Treasury, payouts, tokenized asset holdings | MPC or multisig with policy engines |

---

## 2. Customer concerns, and how the page answers them

| Concern | What buyers worry about | Page response |
|---|---|---|
| Custody model selection | Liability, regulation, UX trade-offs | Custody decision table; FAQ |
| Private key protection | Theft, insider risk, device compromise | Security & key management section; control-by-control table |
| Wallet recovery | Users losing phones or seeds | Recovery options per model; social recovery; MPC share backup |
| Multi-chain compatibility | "Will it support the chains we need?" | Chain-by-chain engineering table; no universal claims |
| Transaction security | Wrong address, malicious approvals | Previews, typed data, address checks, simulation |
| User onboarding | Drop-off at seed phrase backup | Embedded wallets, passkeys, progressive backup |
| Cost | Budget certainty | Cost drivers by custody model; fixed-price scope after discovery; cost-guide link |
| Infrastructure reliability | RPC outages, stuck transactions | Transaction infrastructure section |
| Institutional authorization | Approvals, segregation of duties | MPC policies, multisig, approval workflows |
| Regulatory considerations | Licensing, KYC, Travel Rule | Compliance section (factors, no legal claims) |
| Mobile compatibility | iOS/Android behaviour, app-store rules | Formats section |
| Scalability | Growth in users, chains and volume | Architecture: indexing, queues, redundancy |
| Maintenance | Network upgrades, SDK changes | Maintenance stage and FAQ |
| Integration | ERP, accounting, CRM, KYC | Integration FAQ; backend services |
| Vendor lock-in | Who controls keys if they switch provider? | Key ownership and portability section |

---

## 3. Use cases

Each entry lists the customer, the problem, the architecture, the key features, the security needs and the value. **Verified basis** shows whether ClickMasters pages support delivery.

### 3.1 Consumer cryptocurrency wallets
- **Customer:** crypto startups, communities, brands.
- **Problem:** users want self-custody without complexity.
- **Architecture:** non-custodial HD wallet (BIP-39/32/44); mobile-first; hardware-backed encryption of the seed.
- **Features:** create and import, multi-chain balances, send and receive, QR codes, WalletConnect (WalletKit), push notifications, biometrics.
- **Security:** on-device key handling, no seed on the backend, phishing warnings, readable signatures.
- **Value:** a branded, trusted entry point; retention through notifications and dApp connectivity.
- **Verified basis:** ✅ wallet page, mobile page, push notifications page.

### 3.2 Exchange wallets
- **Customer:** centralized exchanges and brokers.
- **Problem:** secure deposits and withdrawals at volume.
- **Architecture:** custodial. Per-user deposit addresses derived from xpubs on watch-only servers; hot/warm/cold tiers; withdrawal engine; internal ledger; reconciliation.
- **Features:** automated sweeps, limits, approval queues, chain monitoring.
- **Security:** HSM or MPC signing for hot wallets; multisig cold storage; air-gapped ceremonies; sanctions screening.
- **Value:** operational safety; auditability.
- **Verified basis:** ✅ exchange development, cold storage, KYC/AML pages.

### 3.3 Institutional custody wallets
- **Customer:** asset managers, funds, fintechs serving institutions.
- **Problem:** control client assets with segregation of duties.
- **Architecture:** MPC custody platform (e.g., Fireblocks) or multisig quorums with hardware signers; policy engine.
- **Features:** role-based approvals, whitelists, transaction limits, audit trails, reporting.
- **Security:** distributed signing, approval quorums, insider-risk controls.
- **Value:** institutional-grade controls without building cryptography from scratch.
- **Verified basis:** ✅ Fireblocks integration page; cost guide institutional MPC tier. **[CONFIRM]** scope beyond integration.

### 3.4 Enterprise treasury wallets
- **Customer:** companies holding stablecoins or crypto on their balance sheet.
- **Problem:** multiple approvers, accounting integration, payouts.
- **Architecture:** Safe-style multisig (on-chain policy) or MPC with policies; ERP/accounting integration via the backend.
- **Features:** proposal → approve → execute flows, spending limits, batch payouts, exports.
- **Security:** M-of-N, hardware signers, timelocks for policy changes.
- **Value:** controlled spending with a verifiable approval record.
- **Verified basis:** ✅ partial (multisig on the cold storage page; payment gateway accounting integration). Safe not named on ClickMasters pages → [CONFIRM].

### 3.5 DeFi wallets
- **Customer:** DeFi protocols and aggregators.
- **Problem:** complex transactions confuse users; approvals are risky.
- **Architecture:** non-custodial or smart account (ERC-4337 / EIP-7702) on EVM chains.
- **Features:** batched approve-and-swap, simulation, decoded previews, approval management, gas sponsorship.
- **Security:** typed-data signing, approval limits, blocklists for known malicious contracts.
- **Value:** safer, faster flows that keep users in the protocol.
- **Verified basis:** ✅ wallet page (ERC-4337), DeFi page.

### 3.6 Multi-chain Web3 wallets
- **Customer:** products spanning EVM chains, Bitcoin and Solana.
- **Problem:** fragmented balances and chain-specific complexity.
- **Architecture:** one UI over per-chain engines (derivation, signing, fees, indexing).
- **Features:** unified portfolio, per-chain send flows, network-aware address validation.
- **Security:** chain-ID binding, address-format checks, per-chain test vectors.
- **Value:** one product for users across ecosystems.
- **Verified basis:** ✅ wallet page networks.

### 3.7 Embedded wallets for applications
- **Customer:** apps, games, marketplaces, fintechs.
- **Problem:** requiring MetaMask or a seed phrase loses mainstream users.
- **Architecture:** embedded wallet provider (Privy, Dynamic, Turnkey, MetaMask Embedded Wallets, Coinbase CDP), optionally with smart accounts.
- **Features:** email, social or passkey login; export to self-custody; sponsored gas.
- **Security:** depends on the provider's key architecture. Review its custody model and export path.
- **Value:** web2-like onboarding.
- **Verified basis:** ✅ mobile page; homepage card.

### 3.8 Smart contract wallets
- **Customer:** consumer and DeFi apps on EVM chains.
- **Problem:** seed phrases and per-transaction gas are friction points.
- **Architecture:** ERC-4337 accounts; passkey signers; guardian recovery; session keys.
- **Features:** gasless transactions, batched calls, spending limits, recovery without a seed.
- **Security:** audited account contracts and modules; recovery delays; module governance.
- **Value:** better onboarding and recovery; programmable policy.
- **Verified basis:** ✅ wallet, biometric, social recovery pages.

### 3.9 Gaming wallets
- **Customer:** Web3 games.
- **Problem:** players won't manage seeds or pay gas for every action.
- **Architecture:** embedded wallet + session keys + paymaster on an EVM chain.
- **Features:** invisible signing for scoped in-game actions; asset inventory; export.
- **Security:** tight session-key scopes; spending caps.
- **Value:** gameplay without wallet pop-ups.
- **Verified basis:** ✅ GameFi page + wallet page (session keys).

### 3.10 Payment wallets
- **Customer:** merchants, payment providers.
- **Problem:** accept crypto and stablecoins reliably and reconcile them.
- **Architecture:** custodial or hybrid; per-order addresses; confirmation policies; settlement and conversion.
- **Features:** invoices, webhooks, accounting integration.
- **Security:** sweeps to cold storage; withdrawal approvals.
- **Value:** new payment rails with reconciled records.
- **Verified basis:** ✅ payment gateway page.

### 3.11 Hardware-integrated wallets
- **Customer:** high-value users; institutions.
- **Problem:** keep keys off internet-connected devices.
- **Architecture:** app as coordinator; Ledger (DMK) or Trezor (Connect) as signer; PSBT for Bitcoin.
- **Features:** device pairing, on-device verification, clear signing where supported.
- **Security:** never blind-sign; verify addresses on the device.
- **Value:** the strongest consumer key isolation.
- **Verified basis:** ✅ hardware wallet pages.

### 3.12 Business asset management wallets
- **Customer:** DAOs, funds, SMEs.
- **Problem:** shared control of assets across team members.
- **Architecture:** multisig or MPC with roles.
- **Features:** roles, approvals, reporting, address books.
- **Security:** quorum design; signer rotation procedures.
- **Value:** no single person can move funds.
- **Verified basis:** ✅ partial (see 3.3 and 3.4).

---

## 4. Implications for the page

- Lead with the **custody decision**, because it determines everything else.
- Show use cases as a table: problem → architecture.
- Be explicit about which models ClickMasters **builds** and which it **integrates** (custody platforms, embedded wallet providers).
- Answer recovery and multi-chain questions concretely. These are the most-asked buyer questions with the weakest competitor answers.
