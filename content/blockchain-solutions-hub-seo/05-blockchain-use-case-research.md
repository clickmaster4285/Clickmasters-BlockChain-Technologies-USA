# 05 — Blockchain Use-Case Research

**Research and access date:** 2 December 2026.
**Scope:** only use cases represented by ClickMasters' actual offerings (file 04).
**Confidence:** High = primary source read; Med = reputable secondary source or a search excerpt of the primary; Low = unverified or conflicting.
**Note:** the evidence brief cited the OWASP Smart Contract Top 10 **2025** ordering. The current edition is **2026** (verified at https://scs.owasp.org/sctop10/ in the companion projects), so this file uses the 2026 ordering.

---

## 0. Cross-cutting decision frameworks

- **NIST IR 8202, *Blockchain Technology Overview* (Oct 2018)** — https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf (High).
  - §7 covers limitations and misconceptions (immutability, governance, "beyond the digital", malicious users, resource usage, identity).
  - §8 covers application considerations and reprints the **DHS Science & Technology Directorate flowchart** (Figure 6). The flowchart is DHS's, not NIST's own.
- **Wüst & Gervais, "Do you need a Blockchain?" (CVCBT 2018; IACR ePrint 2017/375)** — https://eprint.iacr.org/2017/375 (High).
  - The test runs: store state → multiple writers → can an always-online trusted third party be used → are writers known → are writers trusted → is public verifiability needed.
  - If a trusted third party is available, the answer is no blockchain.
- **EDPB Guidelines 02/2025, v2.0 (adopted 7 Jul 2026)** — https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf (High).
  - Generally avoid storing personal data on-chain.
  - The need for a blockchain must be justified and documented.

**Hub implication:** each category card should state "when it fits" *and* "consider alternatives when…". A single "Is blockchain the right tool?" route should point to consulting and the database comparison.

---

## 1. Smart contracts (automating agreements)

| Aspect | Findings |
|---|---|
| Problem | Counterparties need conditional transfers (escrow, settlement, payouts) without relying on one intermediary |
| How blockchain may help | Every validating node executes the same code over shared state, leaving an auditable execution history (NIST IR 8202 §6) |
| Limitations | **Oracle dependence:** a contract is only as reliable as its external inputs. **Immutability vs upgrades:** ethereum.org notes immutability "may be a drawback" because bugs can't simply be patched; proxy upgrade patterns add complexity and admin-key trust (https://ethereum.org/developers/docs/smart-contracts/upgrading/). **Code is not law:** the SEC's 2017 DAO report found DAO tokens were securities (https://www.sec.gov/news/press-release/2017-131), and the legal treatment of exploits remains unsettled (Mango Markets ruling, May 2025; appeal outcome not found) |
| When a database may be better | One trusted operator or a regulated escrow agent already exists; rules change often or need human discretion. A workflow engine with audit logs is simpler |
| Considerations | OWASP SC Top 10 2026 (SC01 Access Control first); independent audits; multisig and timelocks for admin keys; oracle redundancy; legal enforceability; pause functions |
| Best ClickMasters destination | /services/smart-contract-development (security route: /process/smart-contract-audit-process) |

## 2. DeFi protocols

| Aspect | Findings |
|---|---|
| Problem | Open, around-the-clock lending, trading and yield without account gatekeepers |
| How blockchain may help | Composable liquidity pools, over-collateralised lending, transparent reserves |
| Limitations | **Loss data (Chainalysis):** "over $3.4 billion" stolen from January to early December 2025, including Bybit (~$1.5bn), which was a **centralised exchange**, not DeFi. Chainalysis says DeFi hack losses "remained suppressed" in 2024–25 but gives no DeFi-specific dollar figure. **Do not call $3.4bn "DeFi losses".** (https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/, High). Other risks: oracle and flash-loan manipulation, liquidation cascades, governance attacks, bridge risk (Ronin ~$625m, Mar 2022) |
| When a non-blockchain approach may be better | Regulated lending or trading for identified customers, where licensed intermediaries give recourse, KYC and reversibility |
| Regulatory touchpoints | EU MiCA Recital 22 excludes services provided "in a fully decentralised manner without any intermediary" but leaves the term undefined (EBA/ESMA Art. 142 report, Jan 2025); FATF 2025 and 2026 targeted updates flag DeFi and stablecoin illicit use; US IRS DeFi broker rule repealed (signed 10 Apr 2025) (Med–High) |
| Best destination | /services/defi-development-company (+ /process/defi-protocol-security) |

## 3. Asset tokenization

| Aspect | Findings |
|---|---|
| Problem | Slow settlement, fragmented records, limited fractional access, poor collateral mobility |
| How blockchain may help | Programmable ownership records, atomic delivery-versus-payment, 24/7 transferability |
| Adoption evidence | rwa.xyz dashboard (read 2 Dec 2026): distributed tokenized RWA value **$42.83B** (High; definitions should be checked before quoting). Tokenized Treasury products such as Franklin's FOBXX/BENJI (inception 2021) and BlackRock BUIDL. BUIDL's size conflicts between sources (~$1.5B on rwa.xyz vs $2.8–2.9B in mid-2026 press), so **do not quote it** |
| Regulator views | **FSB (22 Oct 2024):** tokenisation does "not currently pose a material risk to financial stability" given low adoption; vulnerabilities include liquidity mismatch, leverage, interconnectedness and operational fragility (https://www.fsb.org/2024/10/the-financial-stability-implications-of-tokenisation/). **IOSCO final report (Nov 2025):** impact "evolutionary rather than revolutionary"; DLT doesn't change how a product is regulated (https://www.iosco.org/library/pubdocs/pdf/IOSCOPD809.pdf). **BIS Annual Economic Report 2025, Ch. III:** proposes a tokenised unified ledger (https://www.bis.org/publ/arpdf/ar2025e3.htm). **SEC staff statement on tokenized securities (28 Jan 2026):** on-chain format does not change how securities law applies (https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826) |
| When a non-blockchain approach may be better | The asset still needs off-chain legal transfer (land registries); the investor base is small and known; there is no on-chain cash leg. Modernised transfer-agent or CSD systems can capture much of the efficiency |
| Considerations | Legal link between token and asset; custody; transfer restrictions and KYC; NAV and oracle feeds; redemption liquidity; smart-contract risk; **qualified securities counsel** |
| Best destination | /services/asset-tokenization-platform |

## 4. Wallets and crypto payments

| Aspect | Findings |
|---|---|
| Problem | Cross-border payment cost and speed; programmable payments; merchant access to digital-asset customers |
| How blockchain may help | Stablecoin rails; smart accounts (ERC-4337; EIP-7702, live with Pectra on 7 May 2025) enabling gas sponsorship, batching, recovery and spending limits (https://eips.ethereum.org/EIPS/eip-7702) |
| Limitations | Key management: non-custodial puts loss and phishing risk on the user, while custodial adds counterparty risk. EIP-7702 delegation abuse: Wintermute reported >80% of delegations pointed to "sweeper" contracts (Jun 2025; Med). Volatility and stablecoin depegs |
| Regulation | US **GENIUS Act** signed 18 Jul 2025 (reserve, BSA and no-yield provisions); per the OCC, the Act and OCC rule take effect 18 Jan 2027 (High; see the consulting project file 05). EU MiCA e-money tokens (Title IV) |
| When a non-blockchain approach may be better | Domestic payments where instant-payment systems exist (FedNow, SEPA Instant, UPI, Pix) or where chargebacks and consumer protection matter |
| Best destination | /services/crypto-wallet-development · /services/crypto-payment-gateway-development |

## 5. Crypto exchanges

| Aspect | Findings |
|---|---|
| Problem | Liquidity and price discovery for digital assets |
| Licensing | EU MiCA CASP authorisation (transitional period ended by 1 Jul 2026; ESMA statement). US FinCEN MSB registration for exchangers and administrators (FIN-2019-G001), plus state money-transmitter licences (NYDFS BitLicense not re-verified) (High/Med) |
| Custody and reserves | PCAOB investor advisory (Mar 2023): proof-of-reserve reports are not audits; they omit liabilities and are point-in-time (https://pcaobus.org/resources/information-for-investors/investor-advisories/investor-advisory-exercise-caution-with-third-party-verification-proof-of-reserve-reports) |
| Failures | FTX collapse (Nov 2022; founder sentenced 28 Mar 2024); Bybit theft ~$1.5bn (Feb 2025; operational/supply-chain compromise) |
| When a non-blockchain approach may be better | A CEX's order book is already a conventional database. A DEX adds value mainly for self-custody and permissionless listing, at the cost of MEV and contract risk |
| Best destination | /services/crypto-exchange-development (+ /services/crypto-exchange-kyc-aml) |

## 6. Enterprise / permissioned blockchain (shared records)

| Aspect | Findings |
|---|---|
| Problem | Multi-party records (traceability, reconciliation) where no single party should control the ledger |
| How blockchain may help | A shared, permissioned ledger with access control; tamper-evident history |
| Evidence of limits | **TradeLens** (Maersk/IBM) discontinued, announced 29 Nov 2022: "the need for full global industry collaboration has not been achieved" (https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens). **we.trade** ceased 2022. **Marco Polo** insolvent 2023. **B3i** insolvency Jul 2022. **ASX CHESS replacement** abandoned Nov 2022 with a A$245–255m pre-tax write-off. **Azure Blockchain Service** retired 10 Sep 2021. **Amazon Managed Blockchain** "will no longer accept new customers beginning October 29, 2026"; existing customers until 29 Sep 2027; for Fabric users AWS offers migration "to an AWS database" if "you no longer require a blockchain" (https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html, High). **Lesson:** failures were driven mainly by governance, network effects and funding |
| Positive data point | Walmart 2018 pilot: mango trace time from ~7 days to 2.2 seconds (House testimony, 14 Feb 2018). It was a pilot, and much of the gain came from digitised data capture (Med) |
| When a database may be better | **Usually** when a dominant party or neutral operator exists. A shared database, API-based data exchange (e.g., GS1 EPCIS) or signed append-only logs can provide traceability without consensus overhead |
| Considerations | Consortium governance, partner onboarding, node hosting, managed-service exit plans, data privacy (EDPB) |
| Best destination | /services/enterprise-blockchain-solutions (+ industry pages) |

## 7. Web3 applications, NFTs and games

| Aspect | Findings |
|---|---|
| Problem | Consumer products where ownership of digital items or open participation is part of the value |
| Evidence | **Axie Infinity:** daily active users peaked ~2.72m (Nov 2021) and fell to ~1.48m by Mar 2022; the Ronin bridge hack (~$625m) was attributed to Lazarus. **NFT market:** CryptoSlam put 2025 sales at ~$5.63bn, ~37% below 2024; DappRadar uses a different methodology, so don't compare the two (Med) |
| Limitations | Play-to-earn economies that depend on new-player inflows proved unstable; bridge security; IP rights vs token ownership; possible securities or gambling classification |
| When a database may be better | In-game items in a single publisher's game: a server database is cheaper, faster and easier to moderate |
| Best destination | /services/web3-development-company · /services/nft-development-company · /services/gamefi-development-company |

## 8. Strategy and consulting

| Aspect | Findings |
|---|---|
| Problem | Uncertainty about whether, where and how blockchain fits |
| Approach | Feasibility tests (§0), network-type choice, platform criteria, vendor review (see companion project `blockchain-consulting-seo`) |
| Best destination | /services/blockchain-consulting (banks: /services/blockchain-consulting-banks) |

## 9. Security, testing and launch readiness

| Aspect | Findings |
|---|---|
| Problem | Code and keys controlling value; failures are often irreversible |
| Evidence | OWASP SC Top 10 2026; audits do not guarantee safety (ethereum.org; SEAL Frameworks). Large losses also come from key and infrastructure compromise (Ronin 2022, Bybit 2025) (see companion project `smart-contract-audit-process-seo`) |
| Best destination | /services/blockchain-qa-testing-strategy · /process/smart-contract-audit-process · /tools/smart-contract-security-checklist |

## 10. Sector notes (for industry routing; brief)

| Sector | Evidence / caution | Source (Med unless noted) |
|---|---|---|
| Healthcare | No HHS/OCR blockchain-specific guidance found; HIPAA Security Rule applies to ePHI whatever the technology; immutability conflicts with the right to amend; Estonia's KSI anchors hashes (data stays off-chain) | https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations ; https://e-estonia.com/solutions/cyber-security/ksi-blockchain/ |
| Government / land title | Georgia anchored ~1.5m titles, but verifying data accuracy before it goes on the ledger was unresolved; many land-registry pilots stalled | https://www.newamerica.org/insights/blockchain-for-property-rights-georgia/ |
| Carbon credits | Verra banned tokens made from retired credits (25 May 2022); double-counting and integrity risks | https://verra.org/verra-addresses-crypto-instruments-and-tokens/ |
| Insurance | B3i consortium insolvency (2022) shows adoption depends on industry-wide participation | https://www.insurancejournal.com/news/international/2022/07/29/677926.htm |
| Energy certificates | No authoritative outcome data found | — |

## 11. Hub copy principles derived from this research

1. Every category includes a fit condition and an alternative condition.
2. No market-size, adoption or loss statistics on the hub. They date quickly and belong on detail pages with sources.
3. Regulated categories (tokenization, payments, exchanges, DeFi) carry a one-line note that legal and licensing questions need qualified advice.
4. Enterprise shared records gets the strongest alternatives line, because the evidence of discontinued networks is extensive.

## 12. Uncertain items

BUIDL size; rwa.xyz definitions; Chainalysis $3.4bn (Jan–early Dec 2025; may be revised); IOSCO 2026 report (excerpts only); EIP-7702 abuse share; IBM Food Trust current status; Marco Polo and we.trade exact dates; Mango appeal outcome; land-registry outcomes for Sweden and Honduras after 2019; GENIUS implementing rules from agencies other than the OCC; NYDFS BitLicense details.
