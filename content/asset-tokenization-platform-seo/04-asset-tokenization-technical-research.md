# 04 — Asset Tokenization Technical Research

**Research date:** 1 December 2026
**Purpose:** establish how a real asset tokenization platform is designed, so the service page explains real architecture rather than terminology. Every section below feeds a specific section of the new page (see §13).

**Source status:** the research environment could not reach eips.ethereum.org, docs.erc3643.org, docs.openzeppelin.com, raw GitHub or developers.stellar.org directly. Two substitutes were used:
- EIP front-matter was read from the eips.exposed mirror of the ethereum/ERCs repository.
- Other official documentation was checked through search-engine snippets of the official URLs.

**Before publishing, re-check the status lines of ERC-3643, ERC-7540, ERC-7943 and ERC-7518 on eips.ethereum.org.**

## 0. Reference architecture (synthesis used for the page)

A complete platform has seven layers. The token contract is only one of them.

| Layer | Components | On-chain / off-chain |
|---|---|---|
| 1. Asset and legal layer | SPV / fund / note issuer, constitutional documents, offering documents, valuations, title, custody agreements | Off-chain. Document **hashes** on-chain |
| 2. Identity and eligibility | KYC/KYB, AML screening, accreditation or qualified-investor checks, tax forms; claim issuance | PII off-chain. **Claims or allow-list status** on-chain |
| 3. Token and compliance contracts | Permissioned token (e.g. ERC-3643), identity registry, compliance modules, agent roles, factory or proxy | On-chain |
| 4. Register and records | Cap table / securityholder file, transfer-agent record, reconciliation engine, event indexer | Hybrid. Which side is authoritative is a legal decision |
| 5. Servicing engine | Distributions, NAV, corporate actions, subscriptions and redemptions, reporting | Hybrid (calculation off-chain, settlement on-chain) |
| 6. Custody and wallets | Issuer treasury and agent keys (MPC/HSM/multisig), investor wallets (custodial, MPC or smart accounts) | Keys off-chain, accounts on-chain |
| 7. Channels and integrations | Issuer, investor and admin portals; REST/GraphQL APIs and webhooks; payment rails; venue, custodian, transfer-agent and fund-admin connectors | Off-chain applications |

Sections 1–12 below are the detailed findings, tagged by confidence:
- **[V]** verified against an official or primary source;
- **[S]** secondary source;
- **[E]** engineering practice;
- **[?]** uncertain.

---

---

## 1. ERC-20 and why plain ERC-20 is not enough for securities

- **[E]** ERC-20 defines `transfer`, `transferFrom`, `approve`, `allowance`, `balanceOf` and `totalSupply`. Any holder can send to any address. There is no built-in concept of:
  - an eligible investor or identity;
  - transfer-rule validation such as jurisdiction, accreditation, lock-ups, holder caps or max balance;
  - an issuer or agent power to freeze, force-transfer (court order, estate, error correction) or recover lost wallets;
  - pre-transfer checks (callers cannot ask "would this transfer succeed, and why not?");
  - attaching legal documents or partitioning a holding into classes or tranches.
- **[V]** ERC-3643 states the premise directly. Security tokens "cannot be permissionless like utility tokens". They must be permissioned to track ownership and ensure only eligible investors hold them. The standard stays ERC-20 compatible: all ERC-20 functions remain callable, but with permissioned behaviour. Sources: https://eips.ethereum.org/EIPS/eip-3643 (via search snippet), https://eips.exposed/ercs/erc-3643.html
- **[E]** Practical consequence: almost all production RWA tokens are ERC-20 *compatible*, so wallets, explorers and custodians can read them. They then add a permission layer: whitelists, identity registries or compliance hooks. Examples are ERC-3643, Securitize DS Protocol, CMTAT and ERC-7943-style interfaces.

## 2. The ERC-1400 family (ERC-1594 / 1410 / 1643 / 1644)

- **[V] Status correction.** ERC-1400 was **never finalized**. It exists as GitHub issue **ethereum/EIPs #1411**, "ERC 1400: Security Token Standard". Details:
  - Opened by Adam Dossa (Polymath) on 2018-09-13. The header gives a created date of 2018-09-09.
  - Header status: **Draft**.
  - The issue was **closed as stale on 2022-06-11** during housekeeping, without finalization.
  - Its building blocks are ERC-1594, ERC-1410, ERC-1643 and ERC-1644. It also references ERC-20 and ERC-1066.
  - Source: https://github.com/ethereum/EIPs/issues/1411
- **[S]** The component specs live in the SecurityTokenStandard/EIP-Spec GitHub repo (e.g. https://github.com/SecurityTokenStandard/EIP-Spec/blob/master/eip/eip-1410.md), not on eips.ethereum.org as final EIPs.
- The components:
  - **ERC-1594 (core security token).** Issuance and redemption (`issue`, `redeem`, `redeemFrom`), `isIssuable`, and `canTransfer` / `canTransferFrom` returning an ERC-1066 status byte plus an application reason code. [S/E]
  - **ERC-1410 (partially fungible token).** Balances are split into **partitions** (`bytes32`), e.g. "locked", "Series A" or "Reg S". It provides `balanceOfByPartition`, `transferByPartition`, `operatorTransferByPartition` and `partitionsOf`. Partitions model tranches, lock-ups and share classes inside one token contract. [S]
  - **ERC-1643 (document management).** `setDocument(name, uri, documentHash)`, `getDocument(name)`, `removeDocument` and `getAllDocuments`. The legal documents stay off-chain, and the URI plus hash go on-chain. [S] Source: Polymath SecurityToken API, https://developers.polymath.network/polymath/api/securitytoken
  - **ERC-1644 (controller operations).** `isControllable()`, `controllerTransfer` and `controllerRedeem`. These are forced transfer or redemption by a controller, such as a regulator-ordered action or lost keys. [S]
- **[S] canTransfer and status codes.** Transfers are expected to return ERC-1066 codes, with **0x51** treated as success in the common 1400 convention (0x50 = transfer failure, 0x51 = transfer success, 0x52 = insufficient balance, and so on).
  - **[?]** Sources disagree on the exact code mapping and the argument order of `canTransferByPartition` across implementations (Polymath, ConsenSys UniversalToken). A ConsenSys Diligence audit flagged inconsistent error handling. Sources: https://consensys.net/diligence/audits/2020/06/codefi-erc1400-assessment, https://github.com/ConsenSys/UniversalToken/blob/master/contracts/IERC1400.sol
  - Treat 1400 as a **de facto industry pattern**, not a ratified standard.
- **[E] Positioning.** ERC-1400 introduced partitions, documents and controller ops. ERC-3643 (Final), ERC-7518 (partitions via ERC-1155 token IDs) and ERC-7943 (minimal enforcement interface) cover most of the same ground in standardized form. Some platforms still support ERC-1400, e.g. Taurus-CAPITAL lists it among its supported standards [S].

## 3. ERC-3643 (T-REX)

- **[V] Status: Final.** Front-matter, read via the eips.exposed mirror:
  - Created **2021-07-09**.
  - Requires **EIP-20 and EIP-173**.
  - Authors: Kevin Thizy, Adam Boudjemaa, Joachim Lebrun, Luc Falempin, Tony Malghem.
  - Source: https://eips.exposed/ercs/erc-3643.html
- **[S]** Final status was announced in **December 2023**. Path: Draft → Stagnant → Review → Final. Sources: https://www.crowdfundinsider.com/2023/12/218232-digital-securities-erc3643-standard-achieves-final-status-in-ethereum-improvement-proposal/, https://www.erc3643.org/news/ethereum-community-approves-erc3643-as-the-first-tokenization-standard
- **[V]** Originated by Tokeny as T-REX ("Token for Regulated EXchanges"). Governed and promoted by the **ERC3643 Association**, a non-profit. Source: https://www.erc3643.org/

### Components

| Component | Role |
|---|---|
| **Token** (ERC-20 compatible) | Calls the Identity Registry (`isVerified`) and the Compliance contract (`canTransfer`) on every transfer. Notifies compliance after state changes (`transferred`, `created`, `destroyed`). |
| **Identity Registry** | Maps wallet → ONCHAINID. `isVerified(wallet)` checks that the investor's ONCHAINID holds valid claims for every required topic, signed by trusted issuers. `registerIdentity` adds investors. |
| **Identity Registry Storage** | Separated storage of wallet→identity→country, so several tokens can share one investor registry. |
| **Trusted Issuers Registry** | Claim issuers (KYC providers, transfer agents) that are trusted, and the claim topics each may sign. |
| **Claim Topics Registry** | Claim topics a holder must have (e.g. KYC, accreditation, jurisdiction). Consulted by `isVerified`. |
| **Modular Compliance** | Offering-level rules, implemented as pluggable **modules** (`addModule` / `removeModule`). Exposes `canTransfer`, `transferred`, `created`, `destroyed` and `bindToken`. |
| **ONCHAINID** | Per-investor identity contract based on ERC-734 (keys) and ERC-735 (claims). |

Sources: https://eips.exposed/ercs/erc-3643.html; https://docs.erc3643.org/erc-3643/smart-contracts-library/onchain-identities/identity-registry; https://docs.erc3643.org/erc-3643/smart-contracts-library/onchain-identities/trusted-issuers-registry; https://docs.erc3643.org/erc-3643/smart-contracts-library/onchain-identities/claim-topics-registry (doc URLs via search snippets).

### Compliance modules

- **[V]** Examples include CountryAllowModule, CountryRestrictModule and MaxBalanceModule, plus monthly or time-based exchange limits such as ExchangeMonthlyLimitsModule [S]. Source: https://docs.erc3643.org/erc-3643/overview-of-the-protocol/built-in-compliance-framework/modular-compliance-add-ons
- **Important pitfall [V]:** time- and balance-based modules only track transfers made *after* they are bound. Bind modules **before minting**. (Same source.)

### Token functions

All of the following are listed in the spec [V] (https://eips.exposed/ercs/erc-3643.html):

- **Freeze:** `setAddressFrozen` (full wallet freeze), `freezePartialTokens` / `unfreezePartialTokens` (partial freeze of an amount).
- **Forced transfer:** `forcedTransfer`, used by agents for legal or corrective actions.
- **Recovery:** `recoveryAddress`, which moves the balance from a lost wallet to a new wallet tied to the same ONCHAINID.
- **Pause:** `pause` / `unpause`.
- **Supply:** `mint` / `burn`.
- **Batch:** `batchTransfer`, `batchForcedTransfer`, `batchMint`, `batchBurn`, `batchSetAddressFrozen`, `batchFreezePartialTokens`, `batchUnfreezePartialTokens`.
- **Roles:** an **Agent role** (`addAgent` / `removeAgent` / `isAgent`) for operational actions, plus an **Owner** (EIP-173) for configuration.

### ONCHAINID

- **[S]** ONCHAINID implements the ERC-734 (key holder) and ERC-735 (claim holder) proposals.
- **[?]** ERC-734 and ERC-735 themselves are old **proposals that never reached Final**. Their current status was not verified; they are believed Stagnant or Withdrawn.
- **[S]** The ERC-3643 docs say an ONCHAINID can act as a wallet via ERC-734 `execute`/`approve`.

Sources: https://docs.erc3643.org/erc-3643/smart-contracts-library/onchain-identities, https://www.github.com/onchain-id/solidity

### Adoption (verifiable items only)

- **[V/S]** **DTCC joined the ERC3643 Association on 2025-03-20**. DTCC said it would add ERC-3643 support to **DTCC ComposerX** (including ComposerX Factory) and support issuance of ERC-3643 tokens. Ledger Insights put the association at roughly 20+ members at the time, including Apex and Invesco. Sources: https://www.ledgerinsights.com/dtcc-joins-rwa-tokenization-body-erc3643/, https://cointelegraph.com/news/dtcc-vows-to-promote-erc3643-token-standard. One outlet noted that membership does not exclude DTCC from using other standards.
- **[V]** The Stellar Development Foundation joined the ERC3643 Association. Source: https://stellar.org/press/stellar-development-foundation-joins-erc3643-association
- **[S]** Fireblocks lists ERC-3643 deployment from its tokenization engine and is an Association member: https://www.fireblocks.com/blog/enhancing-fund-tokenization-operations-and-management-with-fireblocks-x-tokeny
- **[V]** **Chainlink ACE** launched 2025-06-30 with Apex Group, GLEIF and the ERC-3643 Association. Its docs include an ERC-3643 reference implementation. Sources: https://www.apexgroup.com/insights/chainlink-launches-automated-compliance-engine-in-collaboration-with-apex-group-gleif-and-erc-3643-association/, https://docs.chain.link/ace

## 4. Other relevant standards and chain-native features

### ERC-4626 (tokenized vaults)

- **[E]** ERC-4626 is a synchronous deposit/withdraw vault with share accounting (`convertToShares`, `previewRedeem`, etc.). It fits on-chain-liquid strategies.
- **[S]** It has a known **inflation / first-depositor attack**. OpenZeppelin's mitigation uses virtual shares and assets plus `_decimalsOffset()`. Source: https://www.openzeppelin.com/news/a-novel-defense-against-erc4626-inflation-attacks
- **[?]** Whether OZ's default offset of 0 is "enough" is disputed: OZ says it is unprofitable, while some auditors recommend a non-zero offset.

### ERC-7540 (asynchronous vaults)

- **[V] Status: Final.** Created 2023-10-18. Requires EIP-20, 165, 4626 and **7575**. Implementations must support ERC-7575 `share()` and return true for its interface ID `0x2f0a18c5`. Source: https://eips.exposed/ercs/erc-7540.html
- **Lifecycle [S, from EIP text snippets]:**
  - `requestDeposit` / `requestRedeem` moves the request to **Pending**.
  - The vault (off-chain NAV strike / fund admin) moves it to **Claimable**. This transition is *implementation-defined*.
  - The controller claims via the standard 4626 `deposit/mint/withdraw/redeem`.
  - Views: `pendingRedeemRequest` and `claimableRedeemRequest`. Operators can act for controllers.
  - Price is set at fulfillment, not request.
  - Source: https://eips.ethereum.org/EIPS/eip-7540
- **Why it matters [E]:** it maps directly to fund dealing cycles: subscription and redemption windows, NAV strike, gates and T+n settlement.
- **[S]** Production adoption includes Centrifuge. OpenZeppelin and the Tokenized Vault Foundation announced a standardized implementation in July 2026 (built with Centrifuge and Superform). OZ Community Contracts include `ERC7540`. Sources: https://www.openzeppelin.com/news/tokenized-vault-foundation-and-openzeppelin-bring-erc-7540-asynchronous-vaults-to-onchain-funds, https://docs.openzeppelin.com/community-contracts/erc7540

### ERC-7943 (uRWA, Universal RWA Interface)

- **[V] Status: Final.** Created 2025-06-10. Requires EIP-165. Source: https://eips.exposed/ercs/erc-7943.html
- **[S]** Final status was announced in late May 2026: https://www.globenewswire.com/news-release/2026/05/27/3301737/0/en/erc-7943-achieves-final-status-as-ethereum-s-standard-for-real-world-asset-tokenization.html. Author associated with Brickken (Dario Lo Buglio).
- **Design:** a *minimal* interface. It does not define a compliance model or identity provider. There are three variants:
  - `IERC7943Fungible` (ERC-20)
  - `IERC7943NonFungible` (ERC-721)
  - `IERC7943MultiToken` (ERC-1155 / ERC-6909)
- **Functions:** `canSend`, `canReceive`, `canTransfer`, `getFrozenTokens`, `setFrozenTokens` and `forcedTransfer`. Events: `ForcedTransfer` and `Frozen`. Typed errors include `ERC7943CannotTransfer` and `InsufficientUnfrozenBalance`.
- **forcedTransfer rules:** it MAY bypass `canTransfer` in single-party permissioned contexts, but SHOULD at least check `canReceive`. If it touches frozen tokens it MUST unfreeze first and emit `Frozen`.
- **[S]** Chainlink showed ACE compatibility via a public PR.
- **[E] Positioning:** ERC-3643 is a full stack (identity, registries, compliance). ERC-7943 is the thin common interface that DeFi protocols can query. They are complementary.

### ERC-7518 (DyCIST, Zoniqx)

- **[V] Status: Review, not Final.** Created 2023-09-14. Requires EIP-165, 712, 1155, 1271 and 5267. Source: https://eips.exposed/ercs/erc-7518.html
- **Model:** ERC-1155 based. Each `tokenId` is a **partition** (fungible within a partition, not across partitions). It provides:
  - `canTransfer`
  - `forceTransfer`, which requires the source to be frozen and the destination not frozen
  - `freezeAddress` and `lockTokens` (time locks)
  - `payout` / `batchPayout`
  - wrapping of ERC-20/721/1155
  - EIP-712 compliance vouchers
- Promoted by Zoniqx [S]: https://ethereum-magicians.org/t/erc-7518-dynamic-compliant-interop-security-token-dycist/15822

### ERC-721 and ERC-1155 for unique assets

- **[E]** ERC-721 suits indivisible title-like assets: a single property deed, artwork, a specific bar or warehouse receipt, or a loan NFT.
- **[E]** ERC-1155 suits multiple classes or series in one contract (e.g. per-property series), and is the basis for ERC-7518.
- **[E]** Neither standard has compliance built in. Pair them with ERC-7943's NonFungible or MultiToken interface, or a custom whitelist.

### Solana Token-2022 (Token Extensions)

- **[S]** Extensions are chosen at mint creation. The ones relevant to permissioned RWAs:
  - **Transfer Hook:** a CPI into an issuer program on every transfer, for allowlists and rules.
  - **Permanent Delegate:** a mint-level authority with unrestricted transfer and burn over all accounts. Effectively forced transfer or clawback.
  - **Default Account State = Frozen:** new accounts start frozen until the issuer thaws them after KYC. Requires a freeze authority.
  - **Confidential Transfers:** ZK-encrypted balances and amounts, with auditor keys.
  - **Pausable** and **Scaled UI Amount** (useful for yield or rebasing display).
  - **Metadata.**
- **[?]** Some combinations are incompatible. Sources cite Confidential Transfer + Transfer Hook, and Confidential Transfer + Permanent Delegate. Verify against current official docs.
- Sources: https://solana.com/solutions/token-extensions, https://solana.com/news/token-extensions-on-solana, https://neodyme.io/en/blog/token-2022/

### Stellar (classic assets and Soroban)

- **[V/S]** Issuer account flags:
  - **AUTH_REQUIRED (0x1):** the issuer must approve each trustline before it can hold the asset.
  - **AUTH_REVOCABLE (0x2):** the issuer can revoke authorization, which freezes holdings. There is also an "authorized to maintain liabilities" state.
  - **AUTH_IMMUTABLE (0x4):** flags can no longer change.
  - **AUTH_CLAWBACK_ENABLED (0x8):** requires AUTH_REVOCABLE. Trustlines created afterwards are clawback-enabled.
  - Sources: https://developers.stellar.org/docs/tokens/control-asset-access, https://developers.stellar.org/docs/build/guides/transactions/clawbacks
- **[S]** **SEP-0008 (Regulated Assets):** an approval server co-signs each transaction. Listed Final.
- **[?]** **SEP-0057:** a T-REX / ERC-3643-style Soroban token interface, believed Draft. Source: https://github.com/stellar/stellar-protocol (via mirror).

### Hedera Token Service (HTS)

- **[V]** Native token keys:
  - **KYC key:** grant or revoke KYC per account. A token with a KYC key requires KYC before transfer.
  - **Freeze key:** per-account freeze.
  - **Wipe key:** remove balance from an account.
  - **Pause key:** pause the token globally.
  - **Supply key:** mint and burn.
  - **Admin key:** can rotate the other keys.
  - Also custom fee schedules.
- Sources: https://docs.hedera.com/hedera/core-concepts/tokens/hedera-token-service-hts-native-tokenization/token-creation, https://docs.hedera.com/learn/core-concepts/tokens/hts-overview

### Canton Network / Daml

- **[S]** Daml contracts name **signatories and observers**. Canton provides **sub-transaction privacy**: each party sees only its own legs. Global Synchronizer operators (Super Validators) order and confirm transactions without re-executing app logic or seeing contents. Sources: https://decrypt.co/383183/what-is-canton-network-the-privacy-blockchain-built-for-wall-street, https://collective.flashbots.net/t/deep-dive-on-permissioned-blockchains-the-canton-network/5517
- **[V/S]** Token standard **CIP-0056** is Final (approved March 2025). It is implemented in Splice, e.g. Canton Coin / Amulet.
- **[S/?]** **CIP-0112** (Token Standard V2) was reportedly approved in June 2026.
- Sources: https://docs.canton.network/overview/reference/cip-0056, https://docs.canton.network/appdev/deep-dives/token-standard

### Polymesh

- **[V]** A purpose-built chain with **native compliance**:
  - Per-asset compliance rules are based on identity claims, claim issuers and scopes.
  - Rules are combined with OR logic.
  - Rules are enforced at settlement, per instruction leg.
  - CDD claims are issued by permissioned CDD providers.
  - Source: https://developers.polymesh.network/compliance/
- **[?]** A secondary source says a v8 upgrade (July 2026) introduced self-registered DIDs and DID Registrars replacing CDD Providers. Unverified.

### XRPL Multi-Purpose Tokens (MPTs)

- **[V]** The **MPTokensV1** amendment was enabled **2025-10-01**.
- **[V]** Issuance flags include Require Auth (holders must be authorized), Can Lock (lock or freeze balances), Can Clawback, and transferability and escrow flags.
- **[S]** The DynamicMPT amendment (XLS-94) makes some flags mutable. Mainnet status unverified.
- Sources: https://xrpl.org/docs/concepts/tokens/fungible-tokens/multi-purpose-tokens, https://xls.xrpl.org/xls/XLS-0033-multi-purpose-tokens.html

## 5. Off-chain vs on-chain, and the "golden record"

### What stays off-chain [E]

- PII and KYC/KYB files (passport scans, proof of address, accreditation evidence, tax forms).
- Subscription agreements, PPM/prospectus, SPV constitutional documents, appraisal reports, loan files, insurance.

### What goes on-chain [E]

- Hashes or URIs of documents (the ERC-1643 pattern).
- Pseudonymous identity claims, e.g. ONCHAINID claims that only attest "KYC passed by issuer X, topic Y, valid until Z".
- Balances, transfer events, and compliance state (frozen, locked).

### Why [E]

- GDPR erasure conflicts with immutable ledgers.
- Confidentiality of positions.
- Gas costs.

### Legal wrapper [E]

- The token usually represents a claim on, or shares or units in, an **SPV / fund / trust / note issuer** that owns the asset. Real estate, for example, typically uses one SPV per property.
- The legal effect comes from the constitutional documents and the securities law of the jurisdiction, not from code. Smart-contract powers (forced transfer, freeze, recovery) exist so that the on-chain register can be **kept consistent with legal reality**: court orders, inheritance, lost keys.

### Golden record

- **[V/S]** In US practice the **transfer agent's record is typically the official record**, and the chain is integrated with it.
  - **Franklin OnChain U.S. Government Money Fund (FOBXX/BENJI):** the prospectus says the fund's transfer agent "maintains the official record of share ownership via a proprietary blockchain-integrated system". Later filings describe it as using features of traditional book-entry form plus one or more public blockchains. Source: SEC filings, e.g. https://www.sec.gov/Archives/edgar/data/1786958/000174177325000032/c497k.htm
  - **BlackRock BUIDL:** Securitize acts as the (SEC-registered) transfer agent [S].
- **[V]** **DTC Tokenization Service:**
  - SEC staff **no-action letter dated 2025-12-11**: three-year relief, covering Russell 1000 equities, major-index ETFs and US Treasuries. Source: https://www.sec.gov/files/tm/no-action/dtc-nal-121125.pdf
  - **[S]** The service **went live on 2026-10-28** on **Canton and DTCC's private Besu network**, with more chains planned for 2027. Reported eligible instruments at launch were 25–34 **[?]**. Sources: https://www.dtcc.com/press-releases/2026/dtcc-turns-tokenization-into-reality, https://cryptobriefing.com/dtcc-launches-tokenization-service-150-firms/
  - Tokens represent DTC-custodied entitlements, so the DTC books remain the legal anchor [E/?].
- **[E] Design rule for platforms:** decide explicitly which system is authoritative.
  - Option (a): the off-chain register is authoritative and the chain mirrors it, with reconciliation.
  - Option (b): the chain is the register, which is legally recognised in some jurisdictions (e.g. Germany eWpG crypto-securities registers, Luxembourg, Switzerland DLT rights) — **[?] not verified in this pass**.
  - Build reconciliation jobs and break handling either way.
- **[S]** Chainlink's blog discusses on-chain "golden records": https://blog.chain.link/onchain-golden-record/

### Oracles

- **[V]** **Chainlink SmartData** offers **Proof of Reserve** (reports in units such as oz or token count, for off-chain or cross-chain reserves) and **NAV feeds** (NAVLink / SmartNAV). Contracts read them via `AggregatorV3Interface`. Sources: https://docs.chain.link/data-feeds/smartdata, https://docs.chain.link/data-feeds/proof-of-reserve
- **[S]** Examples: Superstate USTB NAV, and the WisdomTree CRDT NAV collaboration (January 2026).
- **[V]** **Chainlink ACE** is a policy engine for EVM contracts. It has Policy Manager, Identity Manager and Reporting Manager components. Limitation: only ERC-20 and ERC-3643 function signatures are supported (no custom extractors). Source: https://docs.chain.link/ace
- **[V]** **CCIP** cross-chain tokens are covered in section 8.
- **[E]** PoR can gate minting: minting reverts if supply would exceed attested reserves.

## 6. Distributions, corporate actions, redemptions and NAV

### Push vs pull [E]

- **Push:** the issuer loops over holders and transfers stablecoin. Simple for small holder counts. Gas grows linearly with holders, and one reverting recipient (e.g. a frozen or blacklisted address) can break a batch. Batch functions such as ERC-7518 `batchPayout` exist.
- **Pull (claim):** compute entitlements at a record date and let holders claim. Gas is paid by claimants. It scales and is robust.

### Record-date snapshots

- **[V]** `ERC20Snapshot` was **removed in OpenZeppelin Contracts 5.0** (October 2023). OZ points to `ERC20Votes` checkpoints (`getPastVotes` / `getPastTotalSupply`, timepoint-based via EIP-6372) or a custom `Checkpoints`-based module. Sources: https://www.openzeppelin.com/news/introducing-openzeppelin-contracts-5.0, https://forum.openzeppelin.com/t/erc20snapshot-alternative-in-new-oz-library/38137
- **[E]** ERC20Votes checkpoints only track **delegated** voting power. For dividend snapshots, either auto-self-delegate or write a dedicated balance checkpoint.
- **[E]** **Merkle distributor:** compute entitlements off-chain from a record-date snapshot (indexer or transfer agent), publish the Merkle root, and holders claim with proofs. Uniswap's MerkleDistributor is the canonical pattern. Re-check compliance (KYC still valid, not frozen) at claim time.
- **[E]** "Accumulated dividend per share" (magnified-dividend) accounting works for continuous accrual.

### Real example

- **[S]** BUIDL accrues yield daily and distributes it **as newly minted BUIDL tokens** (monthly historically). **[?]** A later Securitize feature reportedly added daily payouts. Sources: https://www.theblock.co/news/business/2025-04-04-blackrocks-securitize-issued-buidl-paid-a-record-4-17-million-in-march-dividends-349610, https://www.marketsmedia.com/securitize-adds-features-for-blackrock-tokenized-treasury-fund/
- **[E]** BENJI-style money-market funds keep NAV at $1 and pay dividends as additional shares.

### Settlement currency [E]

- Stablecoins (USDC, etc.) give on-chain settlement. Payout contracts must handle the stablecoin issuer's own blacklist.
- Fiat rails (wire/ACH/SEPA) go through the paying agent with off-chain reconciliation.
- Tokenized deposits are an option for banks.
- Not verified in this pass: specific USDC/CCTP details.

### Corporate actions [E]

- Splits, consolidations, share-class conversions, tender offers, votes and notices.
- Implement via mint/burn by agent, partition moves (ERC-1400/7518 "action records"), or migration to a new contract. ERC-7518 includes an optional action-records extension [V, eips.exposed].

### Redemption [E]

- Request (ERC-7540 `requestRedeem`, or a burn request), then off-chain NAV strike and cash raise, then claimable, then burn and pay.
- Gates, notice periods and lock-ups are enforced in contract or compliance modules.

### NAV [E]

- Computed off-chain by the fund administrator.
- Published on-chain by an oracle (Chainlink NAV feeds) or a signed admin update with sanity bounds.
- The fulfilment price for async vaults comes from that NAV.

## 7. Custody and key management

### Models [E]

- **MPC/TSS:** the key is never assembled; signing is threshold-based, with policy engines. Fireblocks uses this.
- **HSM:** keys live in certified hardware (FIPS 140-2/3 L3). Preferred by many banks for key sovereignty.
- **On-chain multisig:** e.g. **Safe** smart accounts, an M-of-N on-chain, visible and auditable. Common for admin and owner roles.
- Hybrids exist.

### Vendors

- **[S]** **Fireblocks Tokenization Engine:**
  - Deploy, mint, burn and manage tokens via API and console.
  - All operations are subject to the **Policy Engine (TAP)** rules.
  - MPC-CMP with key shares in TEEs.
  - Deploys ERC-3643 directly from the workspace.
  - Sources: https://developers.fireblocks.com/docs/tokenization, https://aws.amazon.com/blogs/web3/build-a-real-world-asset-tokenization-solution-on-aws-with-fireblocks
- **[S]** **Taurus:**
  - **Taurus-PROTECT** is custody (hot/warm/cold). It combines HSM and MPC, and most bank clients use HSM.
  - **Taurus-CAPITAL** is tokenization. Listed standards include CMTAT, ERC-3643, ERC-1400, Canton CIP-56/112, SPL, Stellar SAC/SEP-41/SEP-57 and ERC-721/1155.
  - Deployment as SaaS, hybrid or on-prem.
  - **[?]** FIPS level stated inconsistently (140-2 vs 140-3 L3).
  - Sources: https://taurushq.com/capital, https://docs.taurushq.com/protect-capital/docs/taurus-platform-capabilities

### Qualified custodians [E]

- For regulated funds and advisers (US Advisers Act custody rule, EU MiCA/CASPs), custody of client assets may need to sit with a qualified custodian or a licensed CASP. **Legal review required.**
- BUIDL's underlying assets are custodied at BNY [S].

### Investor key recovery

- At the token level: ERC-3643 `recoveryAddress` [V] and Permanent Delegate on Solana [S].
- At the wallet level:
  - custodial or omnibus wallets;
  - MPC wallets with recovery;
  - smart accounts with social or guardian recovery.

### Account abstraction

- **[V]** **ERC-4337** smart accounts (bundlers, paymasters for gas sponsorship, custom validation such as passkeys).
- **[V]** **EIP-7702** went live with **Pectra on 2025-05-07**. It lets EOAs delegate to smart-account code.
- **[S]** EntryPoint v0.8 adds native 7702 support.
- Sources: https://blog.ethereum.org/2025/04/23/pectra-mainnet, https://docs.pimlico.io/guides/eip7702
- **[E]** Gas sponsorship removes the need for investors to hold ETH. Note that the identity registry must register each smart-account address.

## 8. Secondary markets and interoperability

### Venue models [E]

- **Issuer bulletin board / matching:** no exchange licence in some regimes, but legal review is needed.
- **Licensed ATS (US) / MTF or DLT MTF / DLT TSS (EU DLT Pilot)** with an order book.
- **OTC / RFQ.**
- **Permissioned AMM pools:** whitelisted LPs and traders, or a hook-based allowlist (e.g. Uniswap v4 hooks).
- **Collateral use:** e.g. **[V/S]** BUIDL accepted as off-exchange collateral on Binance and launched on BNB Chain on **2025-11-14** with a new share class, with interoperability via **Wormhole**. Sources: https://www.bnbchain.org/en/blog/blackrocks-buidl-fund-launches-bnb-chain-tokenized-by-securitize-and-accepted-as-collateral-on-binance, https://wormhole.com/blog/blackrock-and-securitize-expand-buidl-to-bnb-chain-with-interoperability

### Enforcement layers [E]

- **Token-level** rules (ERC-3643 compliance, Token-2022 hooks) enforce on *every* transfer, wherever it happens.
- **Venue-level** rules (venue KYC, trading hours, investor caps) add market-conduct controls.
- **Defense-in-depth:** never rely on the venue alone. A venue pool contract itself must be a verified or allowed holder.

### Atomic DvP [E]

- Swap security token vs stablecoin or tokenized cash in one transaction (escrow contract or hashed-timelock patterns). Both legs must pass compliance.
- Polymesh's settlement engine and Canton's multi-leg Daml workflows provide native DvP [V/S, see section 4].

### Cross-chain [V]

- **Chainlink CCIP Cross-Chain Token (CCT):**
  - Token pools use burn/mint or lock/release.
  - Per-pool, per-remote-chain inbound and outbound **rate limits**, using a token bucket.
  - Source: https://docs.chain.link/ccip/concepts/cross-chain-tokens
- **Wormhole Native Token Transfers (NTT):**
  - Burn/mint or hub-and-spoke.
  - Protocol-owned native contracts on each chain (not wrapped).
  - Rate limiting, pausing and threshold attestations.
  - Source: https://wormhole.com/docs/products/native-token-transfers/overview

### Compliance risk of bridging [E]

- Every destination chain needs equivalent identity and compliance state (a replicated identity registry, or cross-chain claims).
- Burn/mint must not let a non-eligible address receive tokens.
- Freeze and forced-transfer powers must exist on every chain.
- Total-supply and holder-count limits must be global, not per chain.
- Bridge compromise is a supply-integrity risk, so use rate limits and PoR-style cross-chain reserve checks.

## 9. Blockchain selection for RWAs

### Criteria [E]

- Regulator and custodian comfort; custody provider and fund-admin support.
- Finality and settlement guarantees.
- Fees.
- Privacy needs: public vs permissioned vs privacy-preserving (Canton).
- Native compliance primitives (Stellar flags, HTS keys, Token-2022, Polymesh).
- EVM tooling and audit-firm depth.
- DeFi / collateral composability.
- Interoperability.
- Validator / operator control (permissioned L1s).
- Long-term chain viability.

### Chain notes

- **Ethereum mainnet:** the deepest institutional and custody support. BUIDL launched there in March 2024 [V]: https://www.nasdaq.com/press-release/blackrock-launches-its-first-tokenized-fund-buidl-on-the-ethereum-network-2024-03-20
- **L2s (Arbitrum, Optimism, Base, Polygon PoS):** lower fees with EVM tooling. BUIDL expanded to Aptos, Arbitrum, Avalanche, Optimism and Polygon in November 2024 [S]: https://www.theblock.co/amp/post/326288/blackrock-buidl-aptos-arbitrum-avalanche-optimism-polygon. Then Solana (March 2025) and BNB Chain (November 2025) [S].
- **Correction: Polygon zkEVM.** Polygon zkEVM Mainnet Beta was **sunset in 2026**. The sequencer stopped around 2026-07-01/03. **Do not recommend it.** Polygon PoS is unaffected. Sources: https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020, https://www.alchemy.com/docs/reference/polygon-zkevm-deprecation-notice
- **Avalanche:**
  - C-Chain hosts BUIDL and BENJI [S].
  - **Evergreen** is Ava Labs' productized institutional L1s (formerly "subnets"). Features: validator and user permissioning, geofencing, custom gas token. Example: **Spruce** testnet with T. Rowe Price, WisdomTree, Wellington and Cumberland (2023).
  - **[?]** Current Spruce status unknown.
  - Sources: https://www.avax.network/about/blog/avalanche-launches-evergreen-for-institutional-blockchain-deployments, https://avax.network/blog/financial-institutions-join-avalanche-evergreen-subnet-spruce-to-drive-on-chain-finance-innovation
- **Stellar:** native authorization and clawback flags, low fees. The original **BENJI** chain (2021) [S]. BENJI is now on Stellar, Ethereum, Arbitrum, Base, Avalanche, Polygon, Aptos, Solana and BNB Chain. Most of its value is concentrated on Stellar, with retail access on Stellar [S]. Source: https://digitalassets.franklintempleton.com/benji/
- **Solana:** Token-2022 compliance extensions, high throughput. BUIDL (March 2025) and BENJI (2025) [S].
- **Hedera:** HTS native KYC, freeze, wipe and pause keys. Governing-council model.
- **Canton:** privacy-first institutional network (Daml). Used by DTCC's tokenization service [S].
- **Private / permissioned EVM:**
  - **Hyperledger Besu** (DTCC runs a private Besu network [S]).
  - **Quorum:** **[?]** ConsenSys GoQuorum was deprecated in favour of Besu. Not verified in this pass.
  - **Hyperledger Fabric:** non-EVM, channel-based privacy.
  - Trade-off: control and privacy vs liquidity and composability.
- **XRPL:** MPTs with Require Auth, Lock and Clawback (2025).
- **Polymesh:** securities-specific chain with native identity and compliance.

## 10. Security

### Audit practice [E]

- Threat model and specification first.
- Use well-reviewed bases (OpenZeppelin, the T-REX reference implementation).
- At least one independent audit, plus re-audit after changes.
- Invariant and fuzz testing (Foundry / Echidna).
- Formal verification for core accounting.
- Upgrade and role review.
- Monitoring and alerting (e.g. on role changes, mints, forced transfers).
- Incident runbooks (pause, freeze, key rotation).
- Bug bounty.

### Common vulnerabilities in permissioned tokens [E]

- **Admin or agent key compromise.** Agents can mint, force-transfer and freeze, so a compromised agent equals a total loss of integrity. Mitigate with MPC/HSM, multisig, per-action limits and timelocks on configuration.
- **Role misconfiguration:** e.g. a deployer EOA left as owner or agent; `DEFAULT_ADMIN_ROLE` granted widely; an agent able to modify compliance.
- **Compliance bypass paths:** mint/burn or forced-transfer functions not calling compliance hooks; batch functions skipping checks; `transferFrom` and allowance paths; cross-chain mint paths; a recovery function that does not verify identity; the identity registry trusting stale or revoked claims; claim-issuer key compromise.
- **Compliance state desync:** modules bound after minting [V, see section 3]; holder counts drifting after a forced transfer.
- **Upgradeable proxy risks:** storage-layout collisions; uninitialized implementations; an unprotected `upgradeTo`; malicious upgrades. Mitigate with a timelocked, multisig-controlled upgrade process.
- **Vault risks:** ERC-4626 inflation attack [S]; NAV oracle manipulation or staleness; rounding.
- **Distribution contract bugs:** double-claim; Merkle root mistakes; payment-token blacklists.
- **Pause and freeze denial-of-service:** use precise freeze rather than global pause where possible.

### OpenZeppelin access tooling [V]

- **AccessManager (OZ 5.x)** is a central permission hub:
  - Roles with **grant delays**.
  - Per-member **execution delays**: operations must be scheduled, giving a timelock per role.
  - **Guardians** that can cancel scheduled operations.
  - `setTargetClosed` to shut a target contract.
  - Targets inherit `AccessManaged` and use the `restricted` modifier.
  - Source: https://docs.openzeppelin.com/contracts/5.x/access-control
- **AccessControl** gives per-contract roles. **AccessControlDefaultAdminRules** adds a delayed two-step admin transfer.
- **TimelockController** uses PROPOSER and EXECUTOR roles with a min delay.
- **[E] Recommended pattern:**
  - Owner/admin = Safe multisig (or MPC policy quorum) behind a timelock for upgrades and compliance configuration.
  - Separate operational agents (mint, freeze) with limits.
  - An emergency pauser with no other powers.

## 11. Asset-class-specific technical differences [E unless marked]

### Real estate

- One SPV/LLC per property (or a series LLC). Token = SPV equity or debt.
- Property-level document set: title, appraisal, leases, insurance (hash on-chain).
- Rental income goes to periodic distributions net of expenses, with reserves for capex.
- Valuation is periodic appraisal, not a live price.
- Often lock-ups and jurisdiction rules (e.g. Reg D 12-month resale restrictions in the US).
- ERC-3643 or ERC-20 + whitelist per SPV. ERC-1155/7518 for multi-property platforms.

### Private equity / funds

- Subscription and redemption windows; NAV strike by the fund admin; ERC-7540 async flows [V].
- **Capital calls:** commitment vs paid-in. Tokens may represent commitments with uncalled amounts tracked off-chain or in a commitment ledger. Default handling.
- **LP transfers require GP consent:** model as a two-step transfer (request → agent approval / forced transfer), or a compliance module requiring a pre-approval.
- Waterfalls are calculated off-chain. Investor caps apply, e.g. US 3(c)(1) 100-holder limits **[?]** (legal check).

### Private credit / debt

- Coupon schedules, amortization, accrual conventions, maturity and redemption (burn on repayment).
- Call and put features; default and acceleration.
- **Tranches / waterfalls:** senior/junior partitions (ERC-1410 partitions, ERC-1155 token IDs) or separate tokens per tranche. Waterfall payments are computed off-chain or in a payment contract.
- Loan-level data is often provided via oracle or data room.

### Commodities

- Vault or warehouse receipt model: the custodian holds serialized bars.
- Token supply must equal reserves: **Proof of Reserve** gating mint [V, Chainlink PoR docs].
- Physical redemption flow: KYC, minimum bar size, burn, then delivery.
- Bar lists and audits published; storage fees (e.g. demurrage) as on-chain fees or periodic burns.

### Infrastructure / renewables

- Project-finance SPVs; revenue-based distributions tied to PPA revenue.
- Production data from meters, SCADA or IoT via oracles.
- **Distinguish** revenue-share or security tokens (financial claims on the project) from **environmental attributes**: RECs/GOs and carbon credits are separate registry instruments (e.g. Verra, Gold Standard, I-RECs) with their own tokenization rules and double-counting risks.

## 12. End-to-end lifecycle: who owns each step [E]

| Step | Primary system / owner | On-chain artefact |
|---|---|---|
| Asset onboarding and due diligence | Issuer, originator, valuers (off-chain) | Document hashes |
| Legal structuring (SPV, fund, notes; prospectus or exemption) | Lawyers, corporate services | Document hash / URI (ERC-1643-style) |
| Token design and deployment (standard, chain, roles, compliance rules) | Tokenization platform / developer | Token, registries, compliance modules |
| Investor onboarding (KYC/KYB, accreditation, tax forms) | KYC provider, transfer agent / platform (off-chain PII) | Identity claim (ONCHAINID / HTS KYC / Stellar auth) |
| Subscription and allocation | Platform, fund admin, placement agent; cash via bank or stablecoin | `mint` / ERC-7540 request → claim |
| Ownership records | Transfer agent or registrar (golden record) ↔ chain | Balances, events; reconciliation |
| Servicing (NAV, reporting, corporate actions) | Fund admin, servicer, oracles | NAV feed, PoR, action records |
| Distributions | Paying agent / platform | Payout or claim contracts, Merkle roots |
| Transfers and secondary trading | Investors, ATS/MTF, venues | Compliance-checked transfers, DvP |
| Enforcement (freeze, forced transfer, recovery) | Agent, under legal instruction | Agent functions with audit trail |
| Redemption / maturity / wind-down | Issuer, fund admin, custodian | Burn, final payout, contract pause or retire |

---

## Corrections to common misconceptions

1. **"ERC-1400 is an Ethereum standard."** False. It is a 2018 GitHub issue proposal (#1411) with Draft status, closed as stale in 2022.
2. **"ERC-3643 is just a draft."** False. It is **Final** (December 2023) and requires EIP-20 and EIP-173.
3. **"ERC-7518 is final."** False. It was in **Review** at the time checked.
4. **"ERC-7540 is experimental."** It is **Final**, and it requires ERC-7575.
5. **ERC-7943 (uRWA)** is **Final** (May 2026). It is a minimal interface, not a full compliance stack.
6. **"Use ERC20Snapshot for dividends."** It was removed in OZ 5.0. Use checkpoints or Merkle claims.
7. **"Polygon zkEVM is a good RWA L2."** It was sunset in 2026.
8. **"The blockchain is the legal record."** In US registered funds (FOBXX), the transfer agent's blockchain-integrated system is the official record. Do not assume the chain alone is the register.
9. **ONCHAINID** builds on ERC-734/735. Those were never finalized as EIPs **[?]**.

---

## 13. How this research shapes the page (traceability)

| Research finding | Page section where it is used |
|---|---|
| ERC-20 lacks identity, restrictions and agent controls (§1) | "Token standards" table: ERC-20 is reserved for settlement or non-security tokens |
| ERC-1400 never finalized; partitions and documents pattern (§2) | Standards table: described as an "industry pattern", not a ratified standard; used for tranches and share classes |
| ERC-3643 is Final; registries, modules, agent functions (§3) | Standards H3 and Permissioned transfers H2; explanation of `isVerified` + `canTransfer` |
| Bind compliance modules before minting (§3 pitfall) | Security H2: "configuration-order errors" |
| ERC-7540 async vault lifecycle (§4) | Private equity / funds H3; Distributions & redemption H2 |
| ERC-7943 Final; minimal interface (§4) | Standards table: interoperability layer for DeFi-facing assets |
| ERC-7518 still in Review (§4) | Not recommended as a default; mentioned only as a partition-based option |
| Chain-native controls (Stellar flags, HTS keys, Token-2022, XRPL MPT, Canton, Polymesh) (§4) | Blockchain selection H2 table |
| Off-chain PII, on-chain hashes and claims; the golden-record decision (§5) | "What lives on-chain vs off-chain" table; Ownership registry H2 |
| FOBXX: the transfer agent keeps the official record through a blockchain-integrated system (§5) | Ownership registry H2: "decide which record is authoritative" |
| PoR and NAV feeds; Chainlink ACE (§5) | Commodity H3; Integrations H2 |
| Push vs pull distributions; ERC20Snapshot removed in OZ 5 (§6) | Distributions H2 |
| MPC vs HSM vs multisig; Fireblocks / Taurus tokenization engines; ERC-4337 / EIP-7702 (§7) | Wallet and custody H2 |
| Venue models; token-level vs venue-level enforcement; DvP; bridging risks (§8) | Secondary market H2; Blockchain selection (cross-chain) |
| Polygon zkEVM sunset 2026 (§9) | Excluded from the chain list |
| Permissioned-token vulnerability classes; AccessManager (§10) | Security H2 |
| Asset-class differences (§11) | Asset class H3s |
| Lifecycle ownership table (§12) | Lifecycle H2 (adapted, not copied) |
