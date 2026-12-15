# Partner fact-check, set 2: AWS, Alchemy, Magic/Privy, Fireblocks

Source file: `d:/blockchain tech/data/partners.js` (entries id 4-7). Checked 2026-12-15. Official sources are used first. Third-party sources are marked (3P).

Status key: VERIFIED / OUTDATED / UNSUPPORTED / FALSE / PARTNERSHIP-RISK (wording that implies a formal programme, endorsement or joint work, which is not documented).

---

## 1. partners-aws-blockchain

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| AMB stopped accepting new customers on 29 Oct 2026 | VERIFIED | none | https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html |
| Existing customers lose access after 29 Sep 2027 | VERIFIED (docs) | The AWS docs say 29 Sep 2027. The marketing page (aws.amazon.com/managed-blockchain) says existing customers can use it "until September 30, 2027". Keep the docs date and cite the docs page. Optional wording: "until 29 September 2027 (per the AWS end-of-support documentation)". | same docs URL; https://aws.amazon.com/managed-blockchain/ |
| Notice covers AMB Access (Fabric, Ethereum, Bitcoin, Polygon) and AMB Query | VERIFIED | none | docs URL above |
| Three Fabric migration paths: another managed Fabric network, self-managed Fabric on EC2/EKS, or an AWS database | VERIFIED | none. Note: for AMB Access Ethereum/Bitcoin/Polygon, AWS lists self-managed nodes (Node Runners) or a third-party provider "from an AWS Partner, such as Alchemy, QuickNode, or Kaleido". For AMB Query it lists QuickNode or Allium. | docs URL above |
| Fabric migrations rebuild identities and replay ledger state; all member orgs plan the cutover together | VERIFIED | none (AWS: "network state and identities are still rebuilt rather than copied"; "require coordination across all participating organizations") | docs URL above |
| Self-managed Fabric = you run CAs/MSPs, peers, ordering service (Raft), channels, chaincode lifecycle | VERIFIED, slightly incomplete | Fabric v3.0+ also offers a BFT ordering service (SmartBFT); Raft is still the CFT option. Suggested wording: "ordering service (Raft, or SmartBFT on Fabric v3)". | https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html |
| Public-chain nodes can use AWS Blockchain Node Runners templates or a third-party RPC provider | VERIFIED | Node Runners is an open-source `aws-samples` project (MIT-0). Its site says "not an AWS service" and it has no SLA. Consider adding that caveat. | docs URL above; https://aws-samples.github.io/aws-blockchain-node-runners/ |
| CloudHSM hsm2m.medium is validated to FIPS 140-3 Level 3 | VERIFIED | Precision: Certificate #4703. FIPS-approved HSMs apply to clusters in FIPS mode. CloudHSM also offers non-FIPS clusters. hsm1.medium (FIPS 140-2 cert #4218) moved to the NIST historical list on 4 Jan 2026. | https://docs.aws.amazon.com/cloudhsm/latest/userguide/fips-validation.html |
| AWS KMS supports secp256k1 (ECC_SECG_P256K1) and can sign Ethereum transactions without the key leaving the service | VERIFIED (mostly) | AWS: ECC_SECG_P256K1 is "commonly used for cryptocurrencies" and is for sign/verify only (ECDSA_SHA_256); "the private key ... never leaves AWS KMS unencrypted". KMS does not produce Ethereum-ready signatures on its own. The app must convert KMS's DER signature, normalise low-s, and recover `v`. Suggested wording: "can produce the ECDSA signatures for Ethereum transactions". | https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-choose-key-spec.html |
| AWS recommends at least two HSMs in different AZs per cluster for production | VERIFIED | Can add: for mission-critical workloads AWS recommends at least three HSMs in at least two AZs. The best-practices guide also says "+1 redundancy" and "at least three HSMs" for durability of newly generated keys. | https://aws.amazon.com/cloudhsm/faqs/ ; https://docs.aws.amazon.com/cloudhsm/latest/userguide/bp-cluster-management.html |
| Both services are billed by AWS to your account | VERIFIED | none | https://aws.amazon.com/cloudhsm/pricing/ ; https://aws.amazon.com/kms/pricing/ |
| Title "AWS Blockchain Partnership"; hero "AWS is our cloud infrastructure partner"; "As an AWS partner, we build in your AWS account" | PARTNERSHIP-RISK | "AWS partner" is easily read as AWS Partner Network (APN) membership or tier, which is not documented. Use "We build on AWS" or "AWS is the cloud platform we deploy enterprise blockchain on". Drop "As an AWS partner". | https://aws.amazon.com/partners/ |
| Credibility chips (Self-managed Fabric, CloudHSM, KMS secp256k1, EC2/EKS) | VERIFIED (as capabilities) | none | above |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| CloudHSM bills an hourly fee per HSM (partial hours count). Clusters with no HSMs and encrypted backups are not billed. There is no reserved pricing and no free tier. Data transfer is billed separately. | https://aws.amazon.com/cloudhsm/faqs/ | 2026-12 |
| KMS: each KMS key costs $1/month (prorated hourly). Sign and GetPublicKey requests on asymmetric keys are excluded from the 20,000-request free tier. The pricing-page example bills ECC sign requests at $0.15 per 10,000. | https://aws.amazon.com/kms/pricing/ | 2026-12 |
| hsm2m.medium has higher login latency than hsm1.medium, which AWS attributes to FIPS 140-3 L3 requirements. AWS's workaround is to serialize logins. Mutual TLS client authentication is available only on hsm2m.medium clusters. | https://docs.aws.amazon.com/cloudhsm/latest/userguide/bp-cluster-management.html ; https://docs.aws.amazon.com/cloudhsm/latest/userguide/ki-hsm2m-medium.html | 2026-12 |
| KMS secp256k1 keys cannot be used for key agreement or encryption, only sign/verify. A key's spec cannot be changed after creation. | KMS key-spec URL above | 2026-12 |
| AMB Query is a SigV4-authenticated indexed API. Migrating off it is "not an endpoint-only change" because a standard node lacks the indexed queries. AWS suggests QuickNode (API-oriented) or Allium (dataset/query-oriented). | AMB EoS docs URL | 2026-12 |
| AWS Blockchain Node Runners: CDK (TypeScript) blueprints for Ethereum, Solana, Base, BNB Chain, Bitcoin and others. It is an open-source aws-samples project, "AS IS", with no SLA. | https://aws-samples.github.io/aws-blockchain-node-runners/ | 2026-12 |
| Commercial account: yes. The AWS account, CloudHSM clusters and KMS keys are billed to the client's AWS account. | AWS pricing pages | 2026-12 |
| Public partner programme: AWS Partner Network (APN), "a global community of organizations that leverage AWS technologies". Do not assert ClickMasters membership. | https://aws.amazon.com/partners/ | 2026-12 |

---

## 2. blockchain-partner-alchemy

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Alchemy provides hosted RPC for Ethereum and many other networks | VERIFIED | none | https://www.alchemy.com/docs/reference/nft-api-endpoints (chain list points to Chains page) ; https://www.alchemy.com/pricing |
| `alchemy_getAssetTransfers`: token transfer history for an address | VERIFIED | It covers Ethereum and supported L2s and is paginated via `pageKey` (120 CU per call). It returns one network per call. A beta Multichain Transfers API covers up to 5 networks. | https://www.alchemy.com/docs/data/transfers-api/transfers-endpoints/alchemy-get-asset-transfers ; https://www.alchemy.com/blog/introducing-the-multichain-transfers-api |
| `alchemy_getTokenBalances`: ERC-20 balances in one call | VERIFIED | none | https://www.alchemy.com/docs/data/llms.txt (Token API index) |
| NFT API for ownership and metadata | VERIFIED | e.g. `getNFTsForOwner` v3 | https://www.alchemy.com/docs/reference/nft-api-endpoints |
| Transaction simulation | VERIFIED | `alchemy_simulateAssetChanges` / `alchemy_simulateExecution` (released Jan 2023) | https://www.alchemy.com/docs/reference/alchemy-simulateassetchanges |
| Webhooks for address activity | VERIFIED | Types: Custom, Address Activity (up to 100,000 addresses per webhook), NFT Activity | https://www.alchemy.com/docs/reference/webhook-types |
| Alchemy deprecated its standalone JS SDK and points developers to viem | VERIFIED, now OUTDATED in tense | The README says the SDK "has been deprecated and will be archived January 2026". The GitHub repo is now archived and read-only (API `archived: true`; banner says archived 13 Jul 2026). Recommended replacements: viem for JS Ethereum development, Alchemy Smart Wallets SDK (aa-sdk) for transacting apps, Solana web3.js for Solana. Suggested wording: "Alchemy has deprecated and archived its JavaScript SDK and recommends viem". | https://github.com/alchemyplatform/alchemy-sdk-js |
| viem `fallback([http(..., { retryCount: 3 }), ...])` code | VERIFIED | API is correct. Note: viem says a child transport with its own `retryCount` "retries first, before fallback moves on". With retryCount 3 on the primary, failover is slower. Consider `retryCount: 1` on children, or `fallback(..., { rank: true })`. | https://viem.sh/docs/clients/transports/fallback |
| Infura: long-running Ethereum RPC from Consensys, MetaMask integration | VERIFIED | MetaMask connects to Infura by default, and both are Consensys products | https://support.metamask.io/more-web3/learn/what-is-infura-and-why-does-metamask-use-it |
| QuickNode: wide chain coverage and add-on marketplace | UNSUPPORTED (not checked against an official source this pass) | Keep it general or cite quicknode.com/marketplace | none |
| Provider-specific APIs create lock-in; keep JSON-RPC neutral behind an adapter | Opinion/advice | OK | none |
| Title "Alchemy Partnership"; hero "Alchemy is our technology partner and our primary blockchain RPC provider"; H2 "Why We Partner with Alchemy"; CTA "Build on Alchemy infrastructure" | PARTNERSHIP-RISK | "Technology partner" is not documented. Use "Alchemy is the RPC provider we use by default". "Our Primary RPC Infrastructure" is OK as a usage statement but not as a formal relationship. | none |
| "The Alchemy account and API keys are in your company's name" | Process claim (ClickMasters) | OK | none |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Pricing is public and based on compute units (CUs). Free: 30M CU/month, 15 req/s, 5 apps, 5 webhooks. Pay As You Go: $0.50 per 1M CU for the first 300M CU/month, then $0.45 per 1M; 300 req/s. Enterprise: custom, with signed SLAs. Each method costs a different number of CUs. | https://www.alchemy.com/pricing | 2026-12 |
| AWS's own AMB end-of-support guide names Alchemy (with QuickNode and Kaleido) as an AWS Partner offering managed node/RPC for AMB Access migrations. Useful cross-link to the AWS page. | AMB EoS docs URL | 2026-12 |
| The Address Activity webhook tracks ETH, ERC-20, ERC-721 and ERC-1155 transfers for up to 100,000 addresses per webhook. Custom webhooks cover arbitrary contract activity. | https://www.alchemy.com/docs/reference/webhook-types | 2026-12 |
| Limitation: enhanced APIs (Transfers, Token, NFT, Simulation, Webhooks) are Alchemy-specific, and chain coverage differs per product. Alchemy's docs say to check the Chains page per product. | https://www.alchemy.com/docs/reference/nft-api-endpoints | 2026-12 |
| Alchemy runs a Startup Program with credits and onboarding support. No public agency or reseller partner programme was found on alchemy.com. | https://www.alchemy.com/startup-program | 2026-12 |
| Commercial account: yes. The client holds the Alchemy account and plan, and billing is per CU. | pricing URL | 2026-12 |

---

## 3. blockchain-partner-magic-privy

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Both create a non-custodial wallet at email/social sign-in | VERIFIED | Magic: "Embedded Wallets are non-custodial wallets". Privy: "Privy wallets are non-custodial". | https://docs.magic.link/embedded-wallets/introduction ; https://docs.privy.io/security/overview |
| Magic TKMS combines TEEs, key sharding and AWS KMS | VERIFIED | Magic: each shard is "encrypted and secured in Trusted Execution Environments (TEEs) with AWS KMS". Shards are recombined only inside the TEE. TKMS is described as patent-pending and as the successor to Magic's DKMS. | https://docs.magic.link/home/security |
| Privy splits keys with Shamir's secret sharing and reconstructs only inside a TEE (AWS Nitro Enclaves) | VERIFIED | Privy: "Every wallet uses Shamir secret sharing to produce split, encrypted key shares". Reconstruction happens in-memory inside the enclave. "Privy uses AWS Nitro Enclaves." | https://docs.privy.io/security/wallet-infrastructure/secure-enclaves ; https://docs.privy.io/security/overview |
| Magic: users export EVM key via `revealEVMPrivateKey()` | VERIFIED | `magic.user.revealEVMPrivateKey()` replaced `revealPrivateKey()` for EVM in JS SDK 31.0.0 / React Native 32.0.0. Non-EVM chains use each extension's `revealPrivateKey`. | https://docs.magic.link/embedded-wallets/wallets/features/key-export |
| Privy: export via export modal | VERIFIED | `useExportWallet().exportWallet()` opens a modal on a separate origin. Also available: programmatic export (`useGetWalletPrivateKey`) and server-side export by a key-quorum member. | https://docs.privy.io/wallets/wallets/export ; https://docs.privy.io/wallets/wallets/programmatic-export |
| Privy combines embedded wallets and external wallets (MetaMask, WalletConnect wallets) in one SDK | VERIFIED | EVM external wallets need no extra configuration. Solana external wallets need `toSolanaWalletConnectors`. Known limitation: a WalletConnect session on Solana cannot also connect to Ethereum chains. | https://docs.privy.io/wallets/connectors/overview |
| Privy: one auth layer across EVM and Solana | VERIFIED | Privy also lists Tempo and Tron as fully supported, plus signing-only support for others (e.g. XRPL, Sui) | https://docs.privy.io/wallets/overview/chains |
| Magic "best for: sponsored (gasless) transactions" | VERIFIED with caveat | Current path: Magic Smart Account extension (EIP-7702, powered by Alchemy Smart Wallet infra, sponsorship via an Alchemy Gas Manager policy ID). Older "Gas Subsidy" feature: Polygon/Etherlink, quote-based. | https://docs.magic.link/embedded-wallets/wallets/features/smart-account ; https://magic.link/docs/wallets/enterprise-features/gas-subsidy |
| "Confirm current external wallet support with Magic" | OK (hedged) | Magic's older Universal Wallet offered MetaMask/Coinbase Wallet login, but that is legacy. Keep the hedge. | https://magic.link/docs/universal/resources/faqs |
| Both price by monthly active wallets or users | VERIFIED, incomplete | Magic meters Monthly Active Wallets (MAW) plus signatures. Privy meters MAU plus signatures and transaction volume. Suggested wording: "Magic prices by monthly active wallets, Privy by monthly active users; both also meter signatures". | https://magic.link/pricing ; https://www.privy.io/pricing |
| Alternatives: Dynamic, Web3Auth, Turnkey, Coinbase embedded wallets | OUTDATED (names) | Web3Auth was acquired by Consensys (June 2025) and is now documented as "MetaMask Embedded Wallets (formerly Web3Auth)". Dynamic was acquired by Fireblocks (announced 23 Oct 2025). Suggested wording: "MetaMask Embedded Wallets (formerly Web3Auth), Dynamic (now part of Fireblocks)". | https://docs.metamask.io/embedded-wallets ; https://www.fireblocks.com/company-news-updates/fireblocks-acquires-dynamic |
| FAQ: for smart wallets the exported key is the signer key | VERIFIED in principle (ERC-4337 / 7702 model) | OK | general |
| Title "Magic and Privy Partnerships"; "Our wallet partners Magic and Privy"; H2 "How the Partnership Works" | PARTNERSHIP-RISK | Use "Embedded wallets we integrate: Magic and Privy" and "How we work with Magic and Privy". | none |
| (Missing) Privy ownership | addition needed | Stripe announced its acquisition of Privy on 11 Jun 2025; Privy continues as a standalone product. No official closing date was found; Privy's announcement post now returns 404. | https://www.theblock.co/news/deals/2025-06-11-payment-giant-stripe-to-buy-crypto-wallet-firm-privy-report-357803 (3P) ; https://siliconangle.com/2025/06/11/stripe-acquires-crypto-wallet-infrastructure-provider-privy/ (3P) ; https://www.bloomberg.com/news/articles/2025-06-11/payment-company-stripe-to-acquire-crypto-wallet-provider-privy (3P) |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Magic pricing: Developer $0 (1,000 MAW + 50,000 signatures; extra MAW $0.045, extra signature $0.005), Startup $99/month (2,500 MAW), Enterprise custom | https://magic.link/pricing | 2026-12 |
| Privy pricing: Free 0-499 MAU; Core $299/month (500-2,499 MAU); Scale $499/month (2,500-9,999 MAU); 50K signatures + $1M transaction volume free monthly. Above 10K MAU: $2,000 base + $0.05/MAU + $0.01/signature over 50K. Enterprise custom. | https://www.privy.io/pricing | 2026-12 |
| Privy states it is SOC 2 Type I and Type II compliant and has been audited by Cure53, Zellic and Doyensec. Its Shamir library (`privy-io/shamir-secret-sharing`) is open source. | https://docs.privy.io/security/overview | 2026-12 |
| Magic: no single party, Magic included, "holds a complete, usable key outside the enclave". Each request to the TEE service passes an additional authentication layer that restricts users to their own keys. | https://docs.magic.link/home/security | 2026-12 |
| Magic supports custom/bring-your-own auth (e.g. Auth0, Firebase) alongside native email OTP, SMS and social logins | https://magic.link/ ; https://docs.magic.link/embedded-wallets/introduction | 2026-12 |
| Limitation: Privy Solana external wallets and Solana embedded-wallet UIs need extra configuration. Mobile browsers do not show QR-code wallet options. | https://docs.privy.io/wallets/connectors/overview | 2026-12 |
| Commercial accounts: yes for both. The client holds the Magic dashboard/plan and the Privy app/plan. | pricing URLs | 2026-12 |
| Public partner programmes: none found for Magic or Privy (not searched exhaustively). | none | 2026-12 |

---

## 4. blockchain-partner-fireblocks

### Existing claims

| Claim | Status | Correction | Source |
|---|---|---|---|
| Fireblocks uses MPC-CMP; key never assembled in one place | VERIFIED | "never gathering a private key as one whole"; shares distributed across multiple cloud environments | https://developers.fireblocks.com/docs/what-is-fireblocks |
| Shares split between Fireblocks infrastructure and the client's devices or co-signers | VERIFIED | Default model: the customer holds one share (mobile app or API Co-Signer) and Fireblocks Cloud Co-Signers hold two. A Hosted MPC option also lets the customer host all three. | https://developers.fireblocks.com/docs/cosigner-architecture-overview ; https://support.fireblocks.io/hc/en-us/articles/12901739472924-Hosted-MPC-Overview |
| Policy engine decides auto-sign vs human approval | VERIFIED | The official name is Transaction Authorization Policy (TAP); marketing calls it the "Policy Engine". Rule actions are Block / Allow / Request approval. Approver groups have thresholds and AND/OR logic. Limitation: only Fireblocks workspace users can approve, not end-user (NCW) wallets. | https://developers.fireblocks.com/reference/transaction-authorization-objects ; https://developers.fireblocks.com/docs/tap-api-developer-guide |
| Example rule ($10k allowlisted auto-approve; >$100k two approvers) | VERIFIED as expressible | Amount thresholds and approver counts are supported. Label it as an illustrative example. | same |
| Multi-chain: Bitcoin, Ethereum/EVM, Solana and others through one API | VERIFIED | Fireblocks claims 150+ blockchains (vendor claim). On many chains only the base asset is supported. | https://www.fireblocks.com/blockchain-integrations ; https://developers.fireblocks.com/docs/supported-networks |
| `@fireblocks/ts-sdk`: `new Fireblocks({ apiKey, secretKey, basePath: BasePath.Sandbox })` | VERIFIED | BasePath enum: `Sandbox`, `US`, `EU` (also env-var init). | https://github.com/fireblocks/ts-sdk (README; client/clientConfiguration.ts) |
| `fireblocks.vaults.createVaultAccount({ createVaultAccountRequest: { name, hiddenOnUI } })` | VERIFIED | Optional: `autoFuel`, `idempotencyKey` (recommended for retries) | https://github.com/fireblocks/ts-sdk/blob/master/docs/apis/VaultsApi.md |
| `fireblocks.vaults.createVaultAccountAsset({ vaultAccountId, assetId })` and `vault.data.id` | VERIFIED | `FireblocksResponse<T>` exposes `.data`. Asset IDs vary by network: `ETH` and `BTC` are mainnet IDs, while sandbox/testnet workspaces use test IDs (e.g. `ETH_TEST5`, `BTC_TEST`). Check the code comment, since the sample runs against Sandbox. | VaultsApi.md; response/fireblocksResponse.ts |
| "Fireblocks does not publish full pricing; quotes depend on volume..." | OUTDATED / partially | Fireblocks now publishes an Essentials plan ($999/month for up to 6 months; $1M quarterly outbound volume; 0.20% overage; 2 workspaces, 5 users, 5,000 Dynamic embedded wallets). Custom plans (Pro/Enterprise/Enterprise+) start at $36,000/year. Both plans go through sales. A Developer Sandbox is free. Suggested wording: "Entry pricing is published; most exchange deployments are on custom annual plans". | https://www.fireblocks.com/pricing |
| Alternatives: Copper, BitGo, Anchorage Digital; self-managed MPC/HSM; Safe multisig | Not checked in depth; generally accurate | OK as general guidance | none |
| FAQ: withdrawals to hardware wallets are ordinary addresses; policy can require approval above thresholds | VERIFIED in principle | OK | TAP docs |
| Excerpt "our recommended custody partner"; hero "Fireblocks is our custody technology partner"; H2 "Why We Partner with Fireblocks"; "How the Partnership Works" | PARTNERSHIP-RISK | Fireblocks runs a formal partner page (Technology Partners; Consultants & System Integrators, with "Become a partner"), so "partner" reads as membership there. Use "the custody platform we recommend and integrate". | https://www.fireblocks.com/partners |

### Verified additions

| Fact | Source | As of |
|---|---|---|
| Fireblocks acquired Dynamic (embedded wallets/auth), announced 23 Oct 2025. Its embedded-wallet docs now point to Dynamic Embedded Wallets as the recommended path, and the Essentials plan bundles 5,000 Dynamic wallets. | https://www.fireblocks.com/company-news-updates/fireblocks-acquires-dynamic ; https://developers.fireblocks.com/docs/embedded-wallet-mpc-key-generation | 2026-12 |
| API Co-Signer automates signing for API users. It can be deployed on AWS (Nitro), Azure or IBM, and supports a callback handler for custom approve/reject logic. | https://developers.fireblocks.com/reference/api-co-signer ; https://developers.fireblocks.com/reference/automated-signer-callback | 2026-12 |
| Fireblocks Network: an institutional transfer network that automates deposit-address authentication between counterparties (30+ exchanges/fiat providers connected, vendor claim) | https://developers.fireblocks.com/docs/what-is-fireblocks | 2026-12 |
| Vault accounts can be segregated (per user) or omnibus, with policies applied per vault. Relevant to exchange architecture and cost, since per-user vaults multiply vault counts. | same | 2026-12 |
| Key shares can be refreshed/rotated without changing wallet addresses (vendor documentation) | https://www.fireblocks.com/what-is-mpc | 2026-12 |
| Fireblocks also runs a Global Custodian Partner Program (launched 2024). Its public partner page lists Technology Partners and Consultants & System Integrators. Do not assert ClickMasters membership. | https://www.fireblocks.com/partners ; https://fireblocks.com/global-custodian-partner | 2026-12 |
| Commercial account: yes. The client holds the Fireblocks workspace and annual/monthly plan. | https://www.fireblocks.com/pricing | 2026-12 |
