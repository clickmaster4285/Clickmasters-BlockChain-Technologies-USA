# 01 — Competitor Research: Crypto Wallet Development

**Research date:** 30 November 2026
**Method:**
1. US web searches for the brief's commercial queries: crypto wallet development company; cryptocurrency wallet development services; MPC wallet development company; white-label crypto wallet development; non-custodial multi-chain wallet development.
2. Brand-specific searches for each company named in the brief.
3. Direct fetches of each service page.

All analysis is paraphrased. Only titles and headings are quoted.

> **Ranking caveat.** No rank-tracking or keyword tool was available: the Ubersuggest connector needs re-authorization. "Seen for" records which target queries returned a page in the results observed on 30 Nov 2026. **These are not verified positions.** Results are US-only and personalized.

---

## 1. SERP observations

| Query | Results observed | Intent |
|---|---|---|
| crypto wallet development company | PixelPlex (several pages), ScienceSoft, Innowise, DashDevs, Appinventiv, Nadcab, Suffescom, BR Softech, Velvetech; listicles (Software Testing Help, a GitBook "top 10"); Fiverr; Product Hunt | Commercial / vendor selection |
| cryptocurrency wallet development services | PixelPlex, ScienceSoft, Webkul, Innowise, Velvetech, SCAND, Cleveroad, DashDevs, Cubix, Appinventiv, Codewave | Commercial |
| MPC wallet development company | PixelPlex MPC, SoluLab MPC, SCAND blog, PixelPlex cost blog, Evacodes, Dappfort, Antier blogs | Commercial, plus cost research |
| white label crypto wallet development | PixelPlex, Purrweb, SCAND, SDK.finance, SourceForge product listings, Privy explainer | Commercial (buy vs build) |
| non-custodial multi-chain wallet development | PixelPlex (DeFi, MPC, multi-currency, Web3 pages), Innowise DeFi wallet, Purrweb, Dappfort, Fireblocks, DashDevs, Velvetech, OmiSoft, Chudovo | Commercial |

**Takeaways**
- Head commercial terms return agency service pages. Google treats "crypto wallet development", "…company" and "…services" as one intent cluster.
- PixelPlex runs a **page-per-wallet-type** strategy (MPC, white-label, Web3, DeFi, multi-currency, NFT wallets) and appears for almost every variant. ClickMasters has one wallet page plus satellite pages (hardware, biometric, social recovery, push notifications). The main page must therefore cover the architecture breadth itself and link to those satellites.
- "MPC" and "white-label" have their own SERPs with specialist pages, so they are viable as secondary clusters.

---

## 2. Competitors analyzed

| # | Company | URL | Seen for | Status |
|---|---|---|---|---|
| 1 | PixelPlex | pixelplex.io/services/crypto-wallet-development-company/ | company, services, MPC, white-label, non-custodial | Read in full |
| 2 | PixelPlex (MPC) | pixelplex.io/services/mpc-wallet-development-company/ | MPC | Read (tail summarized) |
| 3 | Innowise | innowise.com/services/blockchain/cryptocurrency-wallet-development/ | company, services | Read (tail summarized) |
| 4 | Velvetech | velvetech.com/cryptocurrency-wallet-development-services/ | company, services, non-custodial | Read in full |
| 5 | SCAND | scand.com/industries/blockchain/cryptocurrency-wallet-development/ | services | Read (tail summarized) |
| 6 | DashDevs | dashdevs.com/crypto-wallet-development/ | company, services, non-custodial | Read in full |
| 7 | Protofire | protofire.io/services/wallet-development/ | (named in brief; found by brand search) | Read in full |
| 8 | Appinventiv | appinventiv.com/cryptocurrency-wallet-development | company, services | Read (tail summarized) |
| 9 | SoluLab | solulab.com/mpc-crypto-wallet-development/ | MPC | Read (tail summarized) |
| 10 | Peiko | peiko.space/service/crypto-wallet-development-services | (named in brief) | Read (tail summarized) |
| 11 | RedDuck | redduck.io/services/wallet-development | (named in brief) | Read in full |
| 12 | Purrweb | purrweb.com/services/crypto-wallet-development/ | white-label, non-custodial | Read in full |
| 13 | 10Clouds | 10clouds.com/services/blockchain/ | (named in brief) | Read. **No dedicated wallet page**; wallets sit inside custody and mobile items |
| 14 | Cheesecake Labs | cheesecakelabs.com/blog/cryptocurrency-wallet-development/ | (named in brief) | Read. A blog explainer, not a service page. Portfolio shows Stellar wallet work |

**Not analyzable:**
- ScienceSoft: DNS failure from the research environment. It ranks for the head terms, so check it manually.
- Devico: HTTP 403. Search shows multichain-wallet and DeFi-wallet case studies only.
- Antier: fetch error.
- LeewayHertz: both candidate URLs returned 404.
- Idealogic: no wallet page on its homepage.
- Rumble Fish: brand search returned only the unrelated "Rumble Wallet".

**Coverage:** 12 service-level wallet pages analyzed, which meets the 10-competitor minimum.

---

## 3. Page-by-page findings

### 3.1 PixelPlex — main wallet page
- **Headings:** H1 "Crypto Wallet Development Services". H3s: white label, MPC, Canton, multi-currency, NFT wallet, MVP. Six-step process.
- **Types:** white-label, MPC (one line), mobile, desktop, browser extension, NFT. No custodial vs non-custodial framing, multisig or smart accounts.
- **Architecture depth:** shallow (deliverable names only).
- **Security:** absolute claims ("zero critical exploits") and loose MPC wording ("splitting private keys").
- **Trust:** strongest in the set (Clutch rating, client counts, testimonials).
- **FAQ:** none. **Pricing:** none.
- **Takeaway:** wins on trust and page-network breadth, not on depth.

### 3.2 PixelPlex — MPC page
- **Depth:** the deepest MPC page found. Names ECDSA/EdDSA TSS, recovery protocol design, enclave integration, policy engine, signer rotation and address screening.
- **MPC vs multisig:** the FAQ distinguishes them correctly (off-chain shares vs on-chain multisig).
- **Pricing:** "Starting at $40,000".
- **Weaknesses:**
  - "0 exploits" claims
  - proof numbers that conflict with its main page
  - copy-pasted process step text

### 3.3 Innowise
- **Types:** hot/cold, custodial ("centralized"), non-custodial ("DeFi"), multi-currency, coin-specific, hardware, white-label.
- **Errors:**
  - Conflates DeFi with self-custody.
  - "Lithium wallets" typo for Litecoin.
  - Lists FINRA and ISO 13485 (a medical-device standard) under compliance.
- **Content:** very little unique copy; repeated award blocks.
- **FAQ:** security, types, how to build, confidentiality, hot vs cold.

### 3.4 Velvetech
- **Types:** the broadest list (14 types, including smart contract wallets via account abstraction, single-sig vs multi-sig, and browser extensions).
- **Networks:** BTC, ETH, BSC, Solana. **Stack:** React Native, Node.js, Solidity, Rust.
- **Pricing:** $50k–100k basic; $200k+ full multi-chain.
- **Errors:**
  - Treats HSM as a "protocol".
  - Lists MPC, HSM and multisig as interchangeable protections.
  - "Extremely secure" absolutes.
  - A case-study claim of alignment with SEC and MiCA rules.

### 3.5 SCAND
- **Types:** web, mobile, desktop, custodial/non-custodial, in-game, browser extension, MPC (brief), Tron, BTC/ETH-specific pages.
- **Off-topic:** "Crypto Coin Creation".
- **FAQ:** what, why, cost, time, features, multicurrency.
- **Architecture:** none (no seed, HD or RPC content).

### 3.6 DashDevs
- **Types:** custodial and non-custodial, cold-storage integration, multisig approvals, white-label vs custom comparison.
- **Best idea:** a section mapping buyer risks (key security, compliance, chain support, cold storage, security vs ease of use, scale, maintenance) to responses.
- **Gaps:** no MPC, ERC-4337 or chain detail.
- **FAQ:** includes help choosing a custody model.

### 3.7 Protofire (technically strongest integrator)
- **Headings:** H1 "Crypto Wallet Development on the Key Model You Choose".
- **Approach:**
  - Frames the page around **key models**: seed phrase, embedded providers, smart account, custody platforms such as Fireblocks or Dfns.
  - Explicitly states it does not hold keys.
  - Strong standards coverage: EIP-1193/6963, WalletConnect, EIP-712, EIP-5792, EIP-7702 authorization handling, P-256 passkeys (EIP-7951).
  - Includes a regulatory and app-store-rules section and a "not the right fit" section.
- **Gaps:** no pricing, timeline, HD derivation detail or onboarding UX detail.
- **Signal:** the "Last reviewed" date adds freshness.

### 3.8 Appinventiv
- **Types:** custodial, non-custodial, hot, cold, hybrid, white-label; "MPC flows" and HSMs as custody options.
- **Pricing:** $40k–$400k; 3–6+ months.
- **Risks:**
  - The compliance list (SOC 2, ISO 27001, PCI DSS, MiCA, Travel Rule) reads as certification claims.
  - Unexplained "99.90%" security metric.
  - The FAQ contradicts its own price range.
- **FAQ:** how to build, timeline, features, cost, whether KYC is mandatory, custom vs white-label cost.

### 3.9 SoluLab (MPC)
- **Types:** many MPC variants (white-label, DeFi, multi-chain, custodial and non-custodial, wallet-as-a-service).
- **Errors:**
  - Describes signing as needing "all parties" (that is n-of-n, contradicting "threshold").
  - Claims multisig is single-chain.
  - "Nearly impossible" absolutes.
  - The "projects" section shows non-MPC apps.

### 3.10 Peiko
- **Types:** custodial and non-custodial, multi-currency.
- **Pricing:** from $15k; 2.5–8 months.
- **Error:** an FAQ says a private key must "match" the receiver's address.
- **Strength:** good review-platform trust (Clutch, Upwork).

### 3.11 RedDuck (strongest on key engineering)
- **Headings:** H3s cover non-custodial HD, ERC-4337, mobile, dApp integration, on/off-ramp, multisig and threshold signatures, hardware and secure enclave.
- **Depth:**
  - Names BIP-32/39/44, Keystore and Secure Enclave, WalletConnect v2, SIWE, EIP-712, simulation.
  - Covers native Bitcoin multisig (P2SH, P2WSH, PSBT, Taproot).
  - Distinguishes multisig from MPC correctly.
- **UX:** covers on-ramp failure states.
- **Timelines:** MVP 6–10 weeks; full build 12–20 weeks.
- **Weaknesses:** unsourced "$1.7B secured" and audit-score claims; typos; an Upwork earnings figure that differs between its pages.

### 3.12 Purrweb (white-label)
- **Strengths:**
  - Custodial vs non-custodial decision framework.
  - Build / buy / white-label-then-extend comparison.
  - A unique **"what happens when you outgrow your white-label vendor"** section (key re-keying, data portability).
  - Honestly discloses that its role is design-side.
- **Pricing:** estimator at $45k–80k.
- **Weaknesses:** the hero conflates MPC and multisig; unlocalized form values.

### 3.13 10Clouds and Cheesecake Labs
- **10Clouds:** lists "MPC wallets, multisig operations, self-custody flows" separately, which is correct, but has no wallet page.
- **Cheesecake Labs:** a 2021 explainer (updated 2026) with dated framing. Its real wallet proof is Stellar portfolio work.

---

## 4. Cross-competitor matrix

| Dimension | Best in set | Typical | ClickMasters opportunity |
|---|---|---|---|
| Custody-model framing | Protofire (key models), Purrweb, DashDevs | List of wallet "types" | Lead with a decision table: custodial / self-custody / MPC / multisig / smart account |
| MPC vs multisig accuracy | RedDuck, Protofire, PixelPlex MPC FAQ | Conflated (Velvetech, SoluLab, Purrweb hero) | A clear comparison table with trade-offs and failure modes |
| ERC-4337 scope accuracy | Protofire, RedDuck | Absent, or "smart contract wallet" as one line | Explain that it applies to EVM only, and what non-EVM chains do instead |
| Chain-specific engineering (derivation paths, signature schemes, UTXO vs account) | RedDuck (Bitcoin) | Absent | A chain-by-chain table (ETH/EVM, Bitcoin, Solana) |
| Mobile key storage reality (Secure Enclave and StrongBox are P-256 only) | RedDuck (mentions enclaves) | Absent | Explain how secp256k1 and Ed25519 keys are protected on phones, and where passkeys fit |
| Transaction infrastructure (nonces, replacement, expiry, failover) | Protofire (partial) | Absent | A dedicated subsection |
| Wallet UX (creation, backup, previews, recovery) | RedDuck, PixelPlex MPC | Feature lists | A full UX section |
| Security language | Protofire ("an audit does not guarantee…") | Absolutes ("zero exploits", "extremely secure") | Layered controls, plainly stated limits |
| Compliance | Protofire (specific regs) | Badge lists that imply certification | Explain that obligations depend on model and jurisdiction; no claims |
| Vendor independence / key portability | Purrweb | Absent | Explain key ownership and exit planning (original framing) |
| Pricing | Velvetech, Appinventiv, Peiko, Purrweb, PixelPlex MPC | None | Cost drivers by custody model; link to ClickMasters' cost guide |
| FAQ | DashDevs, Appinventiv, SCAND, Protofire (5–7 each) | 0–7 | 21 precise answers |
| Trust | PixelPlex, Appinventiv, Peiko (reviews, logos) | Counts and awards | **ClickMasters is weakest here.** No verifiable proof yet (see file 10) |

---

## 5. FAQ inventory across competitors

- What is crypto wallet development? Why build one?
- Types of wallets; hot vs cold
- Are wallets secure? How do you ensure security?
- How to build a wallet; features
- Cost; custom vs white-label cost; timeline
- Is KYC mandatory?
- Custodial vs self-custody; choosing a model
- What is a multicurrency wallet?
- What is MPC, how does it work, and is it secure?
- Recovery after phone loss; do passkeys need smart accounts?
- Does the vendor hold keys? Can we hire a single developer?

**Not answered by anyone:**
- What is the difference between MPC and multisig *and* smart accounts?
- Can one wallet support BTC, ETH and SOL, and what changes per chain?
- What is WalletConnect, from the wallet side?
- How do embedded wallets work?
- Are MPC wallets completely secure?
- Can wallets integrate with business systems?
- Do wallets need maintenance?

---

## 6. Gaps and opportunities

1. **One page that explains the whole decision.** No competitor puts custody model, key technology and chain requirements in one coherent framework.
2. **Correct cryptography and standards.** Several high-visibility competitors make factual errors: MPC "needs all parties", multisig "is single-chain", HSM "is a protocol", "DeFi = non-custodial". Accuracy is a differentiator in itself.
3. **Chain-specific engineering.** Derivation paths (BIP-44/84/86, Solana's hardened-only SLIP-0010 paths and wallet variations), signature schemes (secp256k1 ECDSA, Schnorr/Taproot, Ed25519), UTXO vs account models, and Solana blockhash expiry. Only RedDuck covers part of this.
4. **Transaction infrastructure.** Nonce management, replacement and fee bumping, expiry, RPC failover, reconciliation.
5. **Honest security and compliance language,** where competitors overclaim.
6. **Key ownership and exit planning** (Purrweb touches on this; rewrite from first principles).
7. **Full FAQ** covering the 21 questions in the brief.

### Patterns ClickMasters must avoid
- "Zero exploits" or "extremely secure" claims
- compliance badge lists that imply certification
- unsourced AUM or transaction figures
- inconsistent numbers across pages

**Note:** ClickMasters' own pages currently have such inconsistencies (see `03` §10).

### Where competitors are stronger
- review-platform ratings
- named or anonymized case studies
- dedicated pages per wallet type

ClickMasters needs verifiable proof to close the first two gaps. File 10 lists what to confirm.
