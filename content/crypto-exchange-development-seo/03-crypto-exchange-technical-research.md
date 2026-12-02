# 03 — Crypto Exchange Technical Research

**Checked:** 30 Nov 2026. Sources were official documentation and primary references where they could be reached.
**Labels:** **[V]** confirmed against an official or primary source · **[S]** secondary sources only · **[U]** not confirmed this session. Check every [U] item before you rely on it in page copy.

---

## 0. Findings that change what the page should say

| # | Finding | Source | Page implication |
|---|---|---|---|
| 1 | The current page says "matching engines in Go (2,400+ TPS)" with no workload, hardware or scope stated. Even LMAX's widely quoted ~6M orders/s applies only to its business-logic processor running its own workload [V/S] | https://martinfowler.com/articles/lmax.html | **Remove the TPS figure.** Explain how performance should be measured instead |
| 2 | **Redis can lose recent writes** (about 1 s with the default `appendfsync everysec`; RDB loses everything since the last snapshot) [V] | https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/ | Balances need a durable system of record. Redis is a cache, not the ledger |
| 3 | Kafka guarantees ordering **only within a partition**. Exactly-once covers Kafka-to-Kafka processing, not external side effects such as a blockchain broadcast [S] | https://kafka.apache.org/documentation/#semantics | Withdrawals need idempotency at the business level, not just broker settings |
| 4 | **Bitcoin's "6 confirmations" is a convention, not a protocol rule** [S]. ethereum.org gives Ethereum finality as **"about 15 minutes"** (12.8 min is the arithmetic minimum) [V]. Solana commitment levels: processed → confirmed → finalized [S] | https://en.bitcoin.it/wiki/Confirmation ; https://ethereum.org/en/roadmap/single-slot-finality/ | Deposit-crediting policy is set per chain and scaled by amount |
| 5 | **FIPS 140-2 certificates moved to CMVP's Historical list on 21 Sep 2026.** New validations are FIPS 140-3 only [V/S] | https://csrc.nist.gov/projects/cryptographic-module-validation-program | Say "FIPS 140-3 validated HSMs" |
| 6 | **Coinbase deprecated its FIX 4.2 gateway (3 Jun 2025).** Exchange FIX now runs on 5.0 SP2 [V] | https://docs.cdp.coinbase.com/exchange/changes/changelog | Name "FIX 4.4 / 5.0 SP2" as typical, not 4.2 |
| 7 | **The largest recent exchange losses came from signing workflows and supply chains, not broken cryptography:** Bybit 2025 (~$1.5B, a compromised Safe{Wallet} UI, attributed by the FBI to DPRK "TraderTraitor"), WazirX 2024 (multisig signers approved a transaction whose display didn't match its content), DMM Bitcoin 2024 (wallet-vendor employee compromised) [V/S] | https://www.ic3.gov/PSA/2025/PSA250226 ; https://www.npa.go.jp/bureau/cyber/koho/caution/caution20241224.html | Using MPC, HSM or multisig **doesn't make a platform secure on its own**. Independent transaction verification and policy engines matter |
| 8 | **dYdX v3 was sunset (28 Oct 2024)** and **Loopring's DEX shut down on 28 Jun 2026** [S] | https://dydx.xyz/blog/v3-product-sunset ; https://www.theblock.co/post/406492/loopring-sunsets-dex | Don't use them as current hybrid examples |
| 9 | **SOC 2 is an attestation report, not a certification** [S]. **CCSS v9.0** is current [V] | https://cryptoconsortium.org/standards-2/ | Wording: "SOC 2 Type II report", "aligned with CCSS" |
| 10 | The current page lists **OpenZeppelin Defender**, which has been sunset (see the Web3 package, 03) | https://www.openzeppelin.com/news/defender-sunset-faq | Remove it |

---

## 4.1 Exchange models

| Dimension | Centralized (CEX) | Decentralized: AMM | Decentralized: on-chain / appchain order book | Hybrid (off-chain match, on-chain settle) | P2P |
|---|---|---|---|---|---|
| **Custody** | The operator holds user assets (in-house wallets or a custody provider) | Users keep custody. Funds are in pool contracts only while providing liquidity | Users or the protocol custody via contracts or a chain | Usually escrow contracts or user-controlled accounts | Escrow (custodial or contract) during a trade |
| **Execution** | Off-chain matching engine | Pricing formula in contracts | Order book in validators or contracts | Off-chain matcher | Counterparties agree on a trade |
| **Settlement** | Internal ledger entries. On-chain only at deposit and withdrawal | On-chain, per swap | On-chain | Batched or per trade on-chain | Escrow release |
| **Performance** | The fastest. Limited only by engine design | Limited by block time and gas | Depends on chain design (for example dYdX v4 validators keep in-memory books) [V] | Fast matching, slower settlement | Human-speed |
| **Liquidity** | Market makers plus users | Liquidity providers (LPs) | Market makers | Market makers | Users posting offers |
| **Key risks** | Custody theft, insolvency, ledger errors | Contract bugs, MEV, impermanent loss | Validator or operator design | Operator liveness, fair ordering, data availability, upgrade keys [V] | Fraud, chargebacks, disputes |
| **Operator burden** | Highest (custody, KYC/AML, banking, support) | Lowest operationally. Front-end and legal questions remain | Chain operations | Mixed | Disputes and fraud operations |

**White-label vs custom:**
- *White-label* means licensed software that's quick to brand. The usual trade-offs are limited source access, vendor-controlled upgrades, licence or revenue-share fees, and customisation limits.
- *Custom* means owned code and full control. The trade-off is a longer build and full responsibility for maintenance.
- Neither is universally better.

**References:**
- dYdX v4 architecture: https://docs.dydx.xyz/concepts/architecture/overview [V]
- Hyperliquid HyperCore (fully on-chain order books): https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/overview [V/S]
- Current hybrid examples: Paradex (off-chain book, Starknet appchain settlement) and Lighter (ZK rollup with proven matching), both L2BEAT Stage 0 [S]
- StarkEx data-availability modes: rollup vs validium (a committee can withhold data) [V] https://docs.starkware.co/starkex/con_data_availability.html

## 4.2 Matching engine

- **What it is:** a deterministic program that keeps the order book for each market and matches incoming orders against it.
  - It isn't the trading UI, which only displays data and submits orders.
  - It isn't a database either. It keeps state in memory and processes orders one at a time, in sequence, to guarantee fair ordering.
- **Price-time priority (FIFO):** the best price fills first. At the same price, the earliest order fills first. CME uses FIFO as its default and also documents pro-rata alternatives [S]: https://cmegroup.com/education/matching-algorithm-overview.html
- **Order types:**
  - market, limit, stop / stop-limit
  - time-in-force: GTC, IOC, FOK
  - post-only
  - cancel and cancel/replace
  - partial fills leave the remainder resting (GTC) or cancel it (IOC) [U as general practice]
- **LMAX pattern:** a single-threaded business-logic processor that runs in memory. All inputs are journalled (event sourcing), so state can be rebuilt by deterministic replay. Snapshots and hot replicas support failover [V/S]. Fowler's article is the reference.
- **Sequencing:** a sequencer assigns one total order to inbound commands. Partitioning by market (one engine per symbol group) scales horizontally, because markets are independent.
- **Persistence and recovery:**
  - Journal every input before acknowledging it.
  - Snapshot periodically.
  - On failure, replay from the last snapshot to rebuild the identical state.
  - Hand over to a replica without double fills.
- **Measuring performance:** a claim is only meaningful with these defined:
  - the order mix (adds, cancels, market orders)
  - the number of instruments and book depth
  - the cancel-to-trade ratio
  - hardware
  - whether network, persistence, risk checks and market-data fan-out are included
  - latency percentiles (p50, p99, p99.9)

  Without them, numbers can't be compared.

## 4.3 Ledger and accounting

- **Double-entry:** every movement posts balanced debits and credits that sum to zero per asset.
  - Uber's payments platform: https://www.uber.com/blog/ubers-payments-platform/ [V]
  - Square "Books" (an immutable double-entry service): https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service/ [V]
  - Both are engineering blogs, not standards.
- **Available vs held:**
  - Placing an order moves funds from available to held.
  - A fill debits held funds and credits the counterparty, minus fees posted to fee accounts.
  - A cancel releases the held funds.
  - Pending withdrawals are held until they're broadcast and confirmed [U, standard practice].
- **Who does what:**
  - The **matching engine** decides *which trades happened*.
  - The **ledger** is the *authoritative record of who owns what*.
  - The risk pre-check reads ledger balances (or a reserved view) before an order reaches the engine.
  - Each trade event is posted to the ledger exactly once.
  - Keeping these roles separate means a bug in one component doesn't silently corrupt the other.
- **Idempotency:** every externally triggered operation carries a unique key, and a retry returns the original result instead of executing twice. Examples are API order placement, deposit crediting and withdrawal requests.
  - Stripe's documented pattern stores results for at least 24 h and returns 409 for concurrent conflicts [V]: https://docs.stripe.com/api/idempotent_requests
- **Database:** PostgreSQL SERIALIZABLE isolation makes transactions behave as if run one after another, but applications **must retry on SQLSTATE 40001**. The default isolation level is Read Committed [V]: https://www.postgresql.org/docs/current/transaction-iso.html
- **Reconciliation:**
  - Compare ledger totals per asset against on-chain wallet balances, custodian statements and bank balances on a schedule. Treat any break as an incident.
  - Proof-of-reserves (a Merkle tree of liabilities plus attested assets) is an optional transparency layer [U].
- **Audit trail:** an append-only journal of events and every admin action.

## 4.4 Wallets and custody

- **Tiers:**
  - **Hot:** online, signs automatically, holds only a limited float.
  - **Warm:** semi-online, gated by policy.
  - **Cold:** offline or air-gapped, with manual ceremonies.
  - Fireblocks describes its tiers by where the MPC key shares sit [S].
- **MPC:** the key is split into shares that never come together. Signing is a joint computation.
  - Fireblocks MPC-CMP [S]: https://support.fireblocks.io/hc/en-us/articles/6984668676124-MPC-CMP
  - Coinbase **cb-mpc** is open source (C++ with a Go wrapper) [V]: https://github.com/coinbase/cb-mpc
- **HSM:** tamper-resistant hardware that never exports keys. Look for **FIPS 140-3** validation [V].
- **Multisig:**
  - Bitcoin: P2WSH `OP_CHECKMULTISIG`; Taproot `OP_CHECKSIGADD` (BIP 342) with `multi_a()` descriptors (BIP 387) [V].
  - EVM: Safe M-of-N smart accounts. **Safe modules can execute without threshold signatures, so only add audited ones.** Guards add checks before and after execution [V]: https://docs.safe.global/advanced/smart-account-concepts
- **Policy engines:**
  - Fireblocks TAP sets rules by source, destination, asset and amount. Rules are approved by an admin quorum and enforced inside SGX [S].
  - BitGo uses whitelists and velocity limits. **Policies apply only to transactions co-signed with the BitGo key** [V]: https://developers.bitgo.com/docs/policies-overview
- **Withdrawal pipeline:**
  1. Request with an idempotency key.
  2. Ledger hold.
  3. Risk scoring (new address, velocity, size, sanctions or KYT result).
  4. Approval tier: automatic, then one approver, then several.
  5. Signing in the right wallet tier.
  6. Broadcast.
  7. Confirmation tracking.
  8. Ledger settlement.

  Supporting controls: address allowlisting with a cooldown, per-user and global limits, and separation of duties.
- **Deposit pipeline:**
  - A per-chain node or indexer adapter detects the transfer.
  - Funds are credited only after the chain-specific confirmation or finality policy is met. Use Ethereum's `safe` and `finalized` block tags [V], and Solana's `finalized` commitment for high value [S].
  - Handle reorgs by reversing anything not yet final.
- **Chain adapters:** every chain has its own transaction format, fee model and finality rules (UTXO for Bitcoin, accounts for EVM, Solana's account model), so they need separate adapters.
- **Custody providers (integration options, not endorsements):**
  - **Fireblocks:** MPC and TAP. The first system certified under CCSS v9.0 Level 3 (July 2025) [V].
  - **BitGo:** multisig and MPC with policies [V].
  - **Coinbase Prime/Custody:** held at Coinbase Custody Trust Company, a NYDFS-chartered trust company [V].
  - **Anchorage Digital:** OCC conditional approval in 2021. Current status not rechecked [V/U].
- **Software vs custody business:** building wallet software is engineering. **Holding customer assets as a business** is a regulated activity in many jurisdictions (see 04). Many operators use a regulated custodian for some or all assets.

## 4.5 DEX and AMM

- **Constant product (Uniswap v2): x·y = k** [U]. The price moves with trade size relative to the pool, which is what slippage and price impact are.
- **Concentrated liquidity (Uniswap v3):** LPs provide liquidity within a price range they choose [U].
- **Uniswap v4:**
  - A singleton PoolManager holds all pools.
  - Hooks are optional, per pool, and selected by the low bits of the hook contract's address.
  - Launched 31 Jan 2025 after 9 audits.
  - Sources [V/S]: https://docs.uniswap.org/contracts/v4/concepts/PoolManager · https://docs.uniswap.org/contracts/v4/concepts/hooks
  - Hook security guidance: Trail of Bits, Jul 2026 [S].
- **Curve StableSwap:** blends constant-sum and constant-product pricing. The amplification factor A sets how flat the curve is near the peg [V]: https://docs.curve.fi/references/whitepapers/stableswap
- **Balancer v3:** weighted pools of up to 8 tokens, a single Vault and hooks [V]: https://docs.balancer.fi/
- **On-chain order books:** Phoenix on Solana (fully on-chain, crankless, OtterSec audited) [V], Hyperliquid [V/S], and dYdX v4 (an off-chain in-memory book per validator, with trades committed in blocks) [V].
- **MEV:**
  - Sandwich attacks profit within the victim's slippage tolerance.
  - Flashbots Protect is a private mempool with refunds [V]: https://docs.flashbots.net/flashbots-protect/overview
  - CoW Protocol settles in batches at a uniform clearing price, which neutralises reordering inside a batch [V]: https://docs.cow.fi/cow-protocol/concepts/benefits/mev-protection
- **Oracles:** TWAPs are vulnerable to multi-block manipulation and low liquidity [V/S]: https://docs.uniswap.org/concepts/protocol/oracle
- **Upgradeability risks:**
  - storage collisions (mitigated by ERC-7201 namespaces)
  - uninitialised proxies
  - admin-key concentration
  - Sources [V]: https://docs.openzeppelin.com/upgrades-plugins/proxies ; OWASP SC10
- **CEX vs DEX execution:**
  - A CEX engine matches in memory and moves internal balances, with no blockchain transaction per trade.
  - A DEX executes each trade as a public blockchain transaction. That costs gas, waits for block inclusion, and is visible before inclusion, which is where MEV comes from.

## 4.6 Risk management and trading features

- **Spot:**
  - pre-trade balance check against available funds
  - order validation (tick size, lot size, minimum notional)
  - price bands, e.g. Binance `PERCENT_PRICE_BY_SIDE` [S]
  - per-user rate limits
  - fee engine (maker/taker tiers)
  - self-trade prevention
- **Margin, futures and perpetuals need a separate risk stack:**
  - **Margin:** initial and maintenance margin. Hyperliquid's maintenance margin is half the initial margin at maximum leverage [V/S].
  - **Mark price** from a multi-venue index, so liquidations can't be triggered by manipulating one venue.
  - **Liquidation engine:** an automated process that closes positions below maintenance margin.
  - **Insurance fund:** absorbs losses when a liquidation can't close at a non-negative price.
  - **Auto-deleveraging (ADL):** the last resort, which ranks counterparties by profit and leverage. Binance [S]; dYdX's order is liquidation → insurance fund → deleveraging [V]: https://docs.dydx.xyz/concepts/trading/liquidations
  - **Funding rate (perpetuals):** Binance charges every 8 h at an interest component plus a premium index [V]: https://www.binance.com/en/support/faq/360033525031. dYdX accrues per second with a rate updated hourly [S].
  - **Incident example:** in Nov 2023 the dYdX v3 insurance fund lost about $9M on YFI through alleged manipulation [S].
- **Surveillance:** wash-trade, spoofing and layering detection, cross-account linkage, abnormal price moves, circuit breakers and trading halts [U as general practice].

## 4.7 Liquidity and market connectivity

- **Building software isn't the same as supplying liquidity.** The software provides:
  - market-maker APIs and FIX
  - fee rebates and maker programme configuration
  - external venue connectors
  - aggregation and smart order routing
  - hedging tools
  - liquidity monitoring

  The *liquidity* itself comes from market-maker agreements (spread, depth and uptime obligations, often with retainers or fees), the operator's own capital, or external venues.
- **Aggregation and SOR:** normalise symbols and tick/lot sizes, keep local books for each external venue, and route by price, fees and latency.
- **External books:** Binance's guide covers the snapshot plus diff stream, `U`/`u` sequence checks, and resyncing on gaps [V]: https://developers.binance.com/docs/binance-spot-api-docs/web-socket-streams
- **CCXT:** an actively maintained unified API for 100+ exchanges, useful for connectivity and prototyping. Latency-critical links usually use native APIs or FIX [V/S]: https://github.com/ccxt/ccxt
- **Metrics:** spread (bps), depth within ±x% of mid, slippage for a reference order size, uptime.

## 4.8 APIs (reference designs)

| Element | Coinbase | Kraken | Binance |
|---|---|---|---|
| REST signing | HMAC-SHA256 over timestamp + method + path + body, with four headers (Exchange). Advanced Trade uses short-lived JWTs (ES256) [V] | HMAC-SHA512 with an increasing nonce [V] | HMAC, RSA or **Ed25519** (recommended). `recvWindow` defaults to 5000 ms, max 60000 [V] |
| Rate limits | Token bucket. Public ≈ 10 req/s per IP, burst 15 [V/S] | Account-level bucket shared with WS v2 for FIX [V] | 6000 request weight per minute per IP. 429 → back off; repeated → 418 IP ban [V] |
| WebSocket | L1/L2/L3 feeds [V] | WS v2 (`wss://ws.kraken.com/v2`). Private access needs a REST token [V] | Max 24 h per connection, ping every 20 s, 1024 streams per connection [V] |
| FIX | **5.0 SP2**. 4.2 deprecated in Jun 2025 [V] | **FIX 4.4** "Unified FIX" for spot and derivatives [V] | — |

**Design points:**
- Keep public and private endpoints separate.
- Scope API key permissions (read, trade, withdraw) and allowlist IPs [U for exact venue settings].
- Rate-limit per key and per IP, weighted by endpoint cost.
- Version the API.
- Return deterministic error codes.
- Give market-data streams sequence numbers so clients can detect gaps.
- Support client order IDs, which give idempotency.

**FIX:** FIXT 1.1 separates the session layer from the application version [V]: https://www.fixtrading.org/standards/fixt/

**Who cares about what:**
- Algorithmic traders need low-jitter WebSockets and FIX, sequence numbers and cancel-on-disconnect.
- Institutions need FIX, sub-accounts and drop-copy.
- Third-party integrators need stable, versioned REST.

## 4.9 Frontend, mobile and admin

- **Trading UI:**
  - real-time order book (diff updates rendered efficiently)
  - charts (e.g. a TradingView library [U])
  - order entry with pre-validation
  - balances and portfolio
  - order and trade history
  - deposit and withdrawal flows showing confirmation progress
  - KYC onboarding screens
  - security settings (MFA, passkeys, API keys, withdrawal allowlist)
- **Performance:** perceived speed depends on WebSocket delivery, throttled rendering of high-frequency updates, and optimistic UI handled carefully. Never show a fill before the engine confirms it.
- **Mobile:** native or cross-platform apps. Use biometric re-authentication for withdrawals, plus push notifications.
- **Admin:**
  - asset and market listing (tick/lot sizes, fees)
  - user management and restrictions
  - KYC case views
  - withdrawal approval queues
  - fee configuration
  - operational dashboards
  - **role-based permissions with four-eyes approval for sensitive actions**
  - an immutable admin audit log

## 4.10 Infrastructure and reliability

- **Service isolation:** gateway, auth, risk, matching (per market), ledger, wallet services, market data, notifications, compliance and admin.
- **Messaging:** Kafka or similar for event distribution. Ordering per partition, and the idempotent producer prevents duplicates from retries [S].
- **Storage:** PostgreSQL for the ledger (durable, ACID). Redis for caches and rate limits only [V]. Time-series and analytics stores for market data.
- **Kubernetes:** StatefulSets give stable pod identity [V]. PodDisruptionBudgets cover voluntary disruptions only [U]. Latency-critical matching engines often run on dedicated or pinned nodes.
- **Operations:**
  - infrastructure as code
  - CI/CD with staged rollouts
  - secrets in a vault or KMS
  - monitoring and alerting (engine lag, ledger imbalance, hot-wallet balance, node sync, withdrawal queue age)
  - DR with tested restores and documented RPO/RTO targets
  - load and chaos testing
  - incident runbooks (chain halts, reorgs, price anomalies, wallet compromise)
- **No single required stack.** The architecture depends on scale, custody model, product scope and operating model.

## Security baselines (also see 04)

| Item | Detail | Source |
|---|---|---|
| OWASP ASVS | **5.0.0** (May 2025) | https://owasp.org/www-project-application-security-verification-standard/ [V] |
| OWASP API Security Top 10 | 2023 edition (BOLA, broken auth, resource consumption…) | https://owasp.org/API-Security/editions/2023/en/0x11-t10/ [V] |
| NIST SP 800-63B-4 | Final (Jul 2025). Syncable passkeys can meet AAL2 | https://csrc.nist.gov/pubs/sp/800/63/b/4/final [V] |
| WebAuthn Level 3 | W3C Recommendation (25 Aug 2026) | https://www.w3.org/news/2026/web-authentication-an-api-for-accessing-public-key-credentials-level-3-is-now-a-w3c-recommendation/ [V] |
| CCSS | v9.0 | https://cryptoconsortium.org/standards-2/ [V] |

## Sources still to check

- Kafka official docs (the content came from Confluent and the KIP pages)
- Solana RPC docs (returned 429)
- bitcoin.org developer guide
- Advanced Trade rate-limit numbers
- Kraken key permission settings
- Hyperliquid funding interval
- OpenBook v2
- Anchorage's current charter status
- CCXT's latest release
