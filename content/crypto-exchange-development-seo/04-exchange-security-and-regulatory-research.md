# 04 — Exchange Security and Regulatory Research

**Research date:** 30 Nov 2026. **This is not legal advice.** It describes what triggers obligations, based on primary sources where they could be reached.

**Confidence labels:**
- **[V]** verified on an official or primary source
- **[S]** secondary sources only (law firms, trade press, or official-site search snippets)
- **[U]** not verified

**Access limits:** congress.gov, dfs.ny.gov, ecfr.gov and the DFPI pages were blocked or returned errors. Items that depend on them are flagged.

---

## Part A — Exchange security

### A1. Security architecture (what the page should describe)

| Layer | Controls | Reference |
|---|---|---|
| Identity and access | MFA for all users. Passkeys (WebAuthn L3, now a W3C Recommendation, 25 Aug 2026), which can meet AAL2 under NIST SP 800-63B-4 (final, Jul 2025). Re-authentication before withdrawals, API key creation and security changes. Device and session binding with short session lifetimes | [V] https://csrc.nist.gov/pubs/sp/800/63/b/4/final ; https://www.w3.org/news/2026/web-authentication-an-api-for-accessing-public-key-credentials-level-3-is-now-a-w3c-recommendation/ |
| Application | Verification against OWASP ASVS 5.0.0. API threats per OWASP API Security Top 10 2023 (BOLA, broken authentication, unrestricted resource consumption, function-level authorization) | [V] https://owasp.org/www-project-application-security-verification-standard/ ; https://owasp.org/API-Security/editions/2023/en/0x11-t10/ |
| API keys | Scoped permissions (read, trade, withdraw), IP allowlists, key-signing schemes (HMAC/Ed25519, see 03), rate limits weighted per key and IP, withdraw permission off by default | [V/U] (see 03 §4.8) |
| Privileged access | RBAC, four-eyes approval for sensitive admin actions, just-in-time access, an immutable admin audit log, separation of duties between wallet operators, compliance and engineering | Industry practice [U] |
| Data | TLS in transit, encryption at rest, secrets held in a vault or KMS, database access restricted by service identity, PII kept out of logs | Industry practice [U] |
| Keys and wallets | HSM (FIPS 140-3) or MPC. Multisig for cold storage. Policy engine (limits, allowlists, approvals). Hot-wallet float limits | [V] (see 03 §4.4) |
| Transaction verification | **Decode and simulate every high-value or cold-wallet transaction independently of the signing UI, on a separate device or path.** This is the lesson from Bybit, WazirX and DMM | [V/S] (see A2) |
| Network | DDoS protection or CDN, WAF, network segmentation (signers isolated), egress control | Industry practice [U] |
| Monitoring | Alerts on ledger imbalance, withdrawal anomalies, admin actions, hot-wallet balance and login anomalies. A SIEM | Industry practice [U] |
| Resilience | Backups with tested restores, DR, documented incident runbooks | Industry practice [U] |
| Standards to align with | CCSS v9.0 (CryptoCurrency Security Standard, C4). A SOC 2 Type II report (an **attestation, not a certification**). ISO 27001 (certifiable) | [V] https://cryptoconsortium.org/standards-2/ |

### A2. Common attack scenarios

| Scenario | Real example | Primary controls |
|---|---|---|
| **Signing-workflow / supply-chain compromise** | **Bybit, 21 Feb 2025, ~$1.5B.** A Safe{Wallet} developer machine and AWS credentials were compromised. Malicious JavaScript changed what cold-wallet signers approved. The FBI attributed it to DPRK "TraderTraitor" [V] https://www.ic3.gov/PSA/2025/PSA250226 | Independent transaction decoding and simulation, hardware signers, policy engines, time-locked allowlists, vendor risk management |
| **Multisig approval of a malicious transaction** | **WazirX, Jul 2024, ~$230M.** A 4-of-6 Safe was upgraded to an attacker contract after signers approved a transaction whose display didn't match its content [S] | The same, plus restricted multisig upgrades and modules |
| **Social engineering of a vendor employee** | **DMM Bitcoin, May 2024, ~$305M BTC.** A fake recruiter compromised an employee of wallet vendor Ginco. Attribution by FBI, DC3 and Japan's NPA [V/S] https://www.npa.go.jp/bureau/cyber/koho/caution/caution20241224.html | Security training, device hardening, session-token protection, no single person able to move funds |
| Account takeover / credential theft | — | MFA or passkeys, breached-password checks, a cooldown on new withdrawal addresses, device alerts |
| API key compromise | — | Scoped keys, IP allowlists, withdraw permission disabled by default |
| Hot-wallet compromise | — | Float limits, sweeps to cold storage, HSM/MPC, anomaly alerts |
| Insider threat | — | Separation of duties, quorum approvals, audit logs, access reviews |
| Withdrawal manipulation / race conditions | — | Ledger holds, idempotency, serialized balance checks (see 03 §4.3) |
| Ledger inconsistency | — | Double-entry invariants, automated reconciliation, alerts on any imbalance |
| Price manipulation / market abuse | dYdX v3 YFI insurance-fund loss, Nov 2023, ~$9M [S] | Index-based mark price, price bands, position limits, surveillance |
| Smart contract exploits (DEX/hybrid) | — | Audits, invariant testing, limited upgrade keys (see 03 §4.5) |
| DDoS | — | CDN/WAF, rate limits, separate capacity for the matching engine |

**What these cases teach:** the largest recent losses came from compromised signing workflows and supply chains, not from broken cryptography. **Using MPC, HSM or multisig doesn't make a platform secure on its own.** What matters is how transactions are verified, approved and monitored.

### A3. Kinds of security testing and what each one shows

| Activity | What it is | What it doesn't do |
|---|---|---|
| Automated testing | Unit, integration and property tests, including ledger invariants | It can't find vulnerabilities nobody thought to test for |
| Security scanning | SAST, DAST, dependency and container scanning | It produces false positives and misses logic flaws |
| Code review | Peer review of every change. Security review of sensitive modules | It's limited by the reviewer's attention and expertise |
| Penetration testing | Time-boxed attacks by specialists against the deployed system | It's a snapshot. It doesn't guarantee absence of vulnerabilities |
| Smart contract audit | Expert review of contract code, often with formal or fuzz methods | It covers only the audited code and version |
| Independent security assessment | A third party reviews architecture, operations and controls (e.g. CCSS assessment, SOC 2 examination) | It's an assessment against criteria, not a guarantee |

**No audit or test guarantees complete security.** The page must say this.

---

## Part B — KYC/AML infrastructure

### B1. Functional components (what the software provides)

- Identity verification: document + selfie/liveness, NFC chip reading where supported.
- KYB for corporate clients.
- Customer due diligence, enhanced due diligence workflows and risk scoring.
- Sanctions and PEP screening.
- Blockchain analytics: address screening, transaction monitoring (KYT).
- Rules-based transaction monitoring and alerting.
- **Case management** for compliance analysts, plus SAR **preparation** support. The decision and filing belong to the operator.
- Recordkeeping and data retention.
- **Travel Rule** data exchange with counterparty VASPs.
- Verification-status gating: what each tier of user can do.
- Geofencing and jurisdiction restrictions configured to counsel's design.

### B2. Provider landscape

These are vendor claims taken from each vendor's own site. They're integration options, not endorsements. `[CONFIRM]` which ones ClickMasters has actually integrated. The current page names **Jumio and Chainalysis**.

| Provider | What it offers | Source |
|---|---|---|
| Jumio | ID document + selfie/liveness verification | https://www.jumio.com/products/identity-verification/ |
| Onfido (now Entrust IDV) | Document, biometric and NFC verification | https://www.entrust.com/company/onfido-is-now-entrust |
| Sumsub | KYC/KYB, AML screening, monitoring, Travel Rule (multi-protocol) | https://docs.sumsub.com/docs/travel-rule |
| Persona | Configurable KYC/KYB, watchlists, case management | https://withpersona.com/platform/ |
| Veriff | Document + biometric verification, optional AML screening | https://www.veriff.com/product/identity-verification |
| Chainalysis KYT | Real-time crypto transaction monitoring and sanctions-exposure alerts | https://www.chainalysis.com/product/kyt/ |
| TRM Labs | Wallet screening and transaction monitoring | https://www.trmlabs.com/ |
| Elliptic Lens | Wallet/transaction screening and monitoring (Navigator is now part of Lens) | https://www.elliptic.co/products/lens/ |
| Notabene | Travel Rule platform and VASP directory | https://notabene.id/travel-rule-compliance |
| TRISA / TRP | Open Travel Rule protocols | https://trisacrypto.github.io ; https://gitlab.com/openVASP |

**Integrating these tools doesn't make an exchange compliant.** The operator remains responsible for its AML programme, risk assessment, SAR decisions and licensing.

---

## Part C — United States

### C1. FinCEN (federal AML)

- **FIN-2019-G001** (9 May 2019) [V]: https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models (PDF: https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf)
  - **Exchangers and administrators** that accept and transmit convertible virtual currency (CVC) as a business are generally **money transmitters**. This applies to foreign operators doing business wholly or substantially in the US.
  - **Trading platforms (§5.1):**
    - A forum-only platform, where parties settle outside it through wallets the platform doesn't host, "does not qualify as a money transmitter".
    - A platform that buys from the seller and sells to the buyer is acting as a CVC exchanger, which makes it a money transmitter.
    - **The obligations depend on the business model.**
  - **Software developers and tool suppliers** (§4.5.1(b)) are generally engaged in trade, not money transmission. They may acquire obligations if they also use the software to transmit value as a business. *This is the basis for saying a development company isn't, by building software, an MSB.*
  - **Obligations for a money transmitter:** a written AML programme (policies, a designated compliance officer, training, independent review), CTRs (31 CFR 1022.310), SARs (31 CFR 1022.320), recordkeeping, and the **Funds Travel Rule** for transmittals of **$3,000 or more** (31 CFR 1010.410(f)).
- **MSB registration (FinCEN Form 107)** [V]: https://www.fincen.gov/resources/money-services-business-msb-registration/
  - Due within 180 days of establishment, and renewed every two years.
  - **It's a registration, not a licence.** FinCEN states it "does not license MSBs", and that MSBs, "with very limited exception", need a licence in each state or territory where they operate. The RMSB filing instructions state: "This registration does not satisfy any state or local licensing or registration requirements" [S, fincen.gov documents]: https://www.fincen.gov/sites/default/files/2024-12/Alert-FinCEN-Scams-FINAL508.pdf
- **2025–2026 changes:**
  - **Withdrawn (6 Oct 2026):** the 2023 proposed rule on CVC mixing [V]: https://public-inspection.federalregister.gov/2026-20429.pdf
  - **Reportedly withdrawn:** the Dec 2020 proposed rule on unhosted wallets [S]
  - **Proposed (10 Apr 2026):** a joint FinCEN/OFAC rule treating GENIUS Act stablecoin issuers as BSA financial institutions [V]. Finalisation status is [U].
  - **Unchanged:** no change was found to the $3,000 Travel Rule threshold.

### C2. State law

- Money transmission licensing is **state by state**, through NMLS checklists. How each state treats virtual currency varies [V/S]:
  - **Montana** says it doesn't regulate money transmitters, though other licences may apply [S].
  - **Wyoming** statutorily excludes virtual currency from its Money Transmitters Act (W.S. 40-22-104(a)(vi)) [S].
  - **Indiana** says it doesn't license crypto transmission as such, but a licence may be needed if fiat is involved [S].
  - **Connecticut** requires a $1M surety bond for virtual currency transmitters [S].
- **MTMA (the Money Transmission Modernization Act):** CSBS says "thirty-one states have enacted the law in full or in part" (page dated 17 Nov 2026) [V]: https://www.csbs.org/csbs-model-money-transmission-modernization-act. Counts differ between sources, so cite this one with its date or don't cite a count.
- **New York** [S, dfs.ny.gov snippet]: virtual currency business activity needs a **BitLicense** (23 NYCRR Part 200) or a **limited purpose trust charter**. A BitLicense applicant also needs a separate NY money transmitter licence. Custody guidance was updated 30 Sep 2025: https://www.dfs.ny.gov/apps_and_licensing/virtual_currency_businesses
- **California DFAL** [S, strong]: since **1 Jul 2026**, covered digital financial asset business activity with California residents needs a DFPI licence (or a complete application filed by that date). Applications go through NMLS: https://dfpi.ca.gov/regulated-industries/digital-financial-assets/ ; https://www.mofo.com/resources/insights/260729-california-digital-assets-and-fintech-update

### C3. SEC, CFTC and federal legislation

- **SEC** [V]:
  - Crypto Task Force (Jan 2025).
  - SAB 122 rescinded SAB 121 (Jan 2025).
  - Project Crypto (Jul 2025).
  - **SEC/CFTC joint staff statement (2 Sep 2025):** registered exchanges (NSEs, DCMs, FBOTs) aren't prohibited from facilitating certain spot crypto products.
  - **Token taxonomy interpretation (17 Mar 2026, Release 33-11412):** five categories (digital commodities, collectibles, tools, stablecoins, digital securities).
  - Proposed "Regulation Crypto Assets" (18 Aug 2026), covering offerings only.
  - An innovation exemption (Sep 2026), narrowly limited to permissioned AMM venues for tokenized NMS stocks.
  - **Implication:** trading crypto assets that are securities can still trigger exchange, ATS or broker-dealer registration. **No general crypto-exchange registration framework has been adopted.**
  - Sources: https://www.sec.gov/newsroom/press-releases/2025-110-sec-cftc-staff-issue-joint-statement-trading-certain-spot-crypto-asset-products ; https://www.sec.gov/newsroom/press-releases/2026-30-sec-clarifies-application-federal-securities-laws-crypto-assets
- **CFTC:**
  - First listed spot crypto trading on registered futures exchanges (4 Dec 2025) [V]: https://www.cftc.gov/PressRoom/PressReleases/9145-25
  - **Derivatives:** under CEA 2(c)(2)(D), leveraged, margined or financed retail commodity transactions, including digital assets, are treated as futures unless actual delivery happens within 28 days [V]: https://www.cftc.gov/PressRoom/PressReleases/8139-20
  - **Safe wording:** "Offering futures, perpetual-style contracts, or leveraged/margined trading to US retail generally implicates CFTC registration (e.g., designated contract market, FCM/introducing broker). Consult counsel."
- **GENIUS Act** (stablecoins): S. 1582, signed 18 Jul 2025, Public Law 119-27 [V]. The OCC says it takes effect **18 Jan 2027** [V]: https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html
- **CLARITY Act** (market structure): **not law.** It passed the House in Jul 2025. A Senate cloture vote failed on 15 Sep 2026, so it likely has to be reintroduced in 2027 [S]: https://www.dlapiper.com/en/insights/publications/2026/09/senate-fails-to-advance-the-clarity-act. **Don't describe it as passed.**

---

## Part D — International

| Jurisdiction | Current position | Source |
|---|---|---|
| **EU, MiCA** (Reg. 2023/1114) | CASP authorisation is required. CASP rules have applied since 30 Dec 2024. **The transitional period ended EU-wide on 1 Jul 2026.** A pending application gives no right to operate [V] | https://eur-lex.europa.eu/eli/reg/2023/1114/oj ; https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf |
| EU, Transfer of Funds Regulation (Reg. 2023/1113) | Travel Rule for crypto-asset transfers since 30 Dec 2024, including self-hosted wallet rules [V] | https://eur-lex.europa.eu/eli/reg/2023/1113/oj |
| EU, AML package | AMLR applies from 10 Jul 2027 (CASPs are obliged entities). AMLA has operated since Jul 2025 [S] | — |
| **UK** | FCA MLR registration and the financial promotions regime (since 8 Oct 2023) apply now. **A new FSMA cryptoasset regime applies from 25 Oct 2027.** The authorisation gateway is open 30 Sep 2026 – 28 Feb 2027, and MLR registration doesn't convert automatically [V/S] | https://www.fca.org.uk/firms/cryptoasset-financial-promotions-and-fiat-crypto-ramp-services ; https://www.fca.org.uk/publications/consultation-papers/cp25-40-regulating-cryptoasset-activities |
| **FATF** | R.15 / INR.15 Travel Rule for VASPs. R.16 revised Jun 2025. 7th Targeted Update Jul 2026 [V] | https://www.fatf-gafi.org/en/news/targeted-updated-va-vasps-2026.html |
| **Singapore (MAS)** | PSA DPT licences. Since 30 Jun 2025, FSMA Part 9 requires a DTSP licence for firms serving only overseas customers, and MAS "will generally not issue" one [V] | https://www.mas.gov.sg/news/media-releases/2025/mas-clarifies-regulatory-regime-for-digital-token-service-providers |
| **Dubai (VARA)** | A VARA licence is required for exchange services. There's an Exchange Services Rulebook, margin needs specific authorisation, and physical presence is required [V] | https://rulebooks.vara.ae |
| **Hong Kong (SFC)** | Centralised VATPs need SFC licensing under AMLO/SFO. 13 were licensed as of end-June 2026 [V/S] | https://www.sfc.hk/en/Rules-and-standards/Virtual-assets/Virtual-asset-trading-platforms-operators |

**No universal licensing checklist exists, and the page shouldn't attempt one.**

---

## Part E — Who's responsible for what

This table is used on the page.

| Responsibility | Software developer (ClickMasters) | Exchange operator, with qualified counsel and compliance staff |
|---|---|---|
| Exchange software and infrastructure | ✔ Builds it | Owns it and operates it |
| Technical compliance integrations (KYC, KYT, Travel Rule, screening, audit logs, reporting exports) | ✔ Builds and configures to the operator's specification | Chooses vendors and defines rules and thresholds |
| Compliance programme design (AML policies, risk assessment, compliance officer, training, independent review) | — (can support with tooling) | ✔ |
| SAR/CTR decisions and filing | — | ✔ |
| Regulatory registration (e.g. FinCEN MSB) | — | ✔ |
| Licensing (state MTLs, BitLicense, DFAL, MiCA CASP, FCA, MAS, VARA, SFC) | — | ✔ |
| Custody authorisation / qualified custodian arrangements | — (can integrate custody providers) | ✔ |
| Banking and fiat rails | — (can integrate payment providers) | ✔ |
| Liquidity (market-maker agreements, capital) | — (can build connectivity) | ✔ |
| Operating the exchange (support, surveillance, incident response) | Optional operational support, if contracted `[CONFIRM]` | ✔ |

---

## Part F — Current page claims rated

| Current claim (target page FAQ and meta) | Rating | Recommendation |
|---|---|---|
| "FinCEN-compliant KYC/AML integration" (meta and H1 area) | **Misleading.** Software can't be "compliant". Compliance belongs to the operator | Replace with "KYC/AML provider integrations that support your compliance programme" |
| "Minimum: FinCEN MSB registration (federal)" | **Misleading / partial.** Registration isn't a licence and isn't the whole of the obligation, and it depends on the business model | Use the safe wording in §G |
| "State Money Transmitter Licenses (49 states require separate licenses)" | **Inaccurate / unverifiable.** No official source supports "49". Montana, Wyoming and Indiana are exceptions or variations | "Most states license money transmission separately, and treatment of virtual currency varies" |
| "New York: additional BitLicense" | **Mostly accurate, incomplete.** It omits the trust-charter alternative, the separate MTL for BitLicensees, and California's DFAL | Expand as in C2 |
| "Timeline: 12–24 months for all state licenses" | **Unverifiable** | Remove |
| "Cost: $200,000–$500,000+ in legal fees" | **Unverifiable.** It also ignores bonds, net worth requirements and staffing | Remove |
| "matching engines in Go (2,400+ TPS)" | **Unsupported.** No workload, environment or methodology | Remove. Explain how to measure instead |
| Timelines: "White-label 10–16 weeks… Custom CEX 22–36 weeks…" | **Unverified.** They conflict with the page's own "Build 3–8 weeks" and with the hire page's "22–38 weeks" | Remove. Explain timeline drivers |
| "OpenZeppelin Defender" under Integrations | **Outdated** (sunset) | Remove |

**Related site issues outside this page:** the /services hub snippet for the CEX compliance engine says "SAR filing for suspicious transactions over $5,000" and "Travel Rule (FinCEN 1073)".
- For MSBs, the SAR reporting threshold in 31 CFR 1022.320 is **$2,000**. $5,000 is the threshold for banks [U, not re-verified this session; check eCFR].
- The Travel Rule is **31 CFR 1010.410(f)**.

**Legal review is required** before either text is reused.

## Part G — Safe statements for the page

1. "We build exchange software and integrations. We are not an exchange operator, money transmitter or licensed financial institution, and we don't provide legal advice."
2. "Operating an exchange usually triggers regulatory obligations that depend on your business model, the assets you list, whether you hold customer funds, and where your customers are. Your counsel determines your licensing path."
3. "In the US, businesses that exchange or transmit convertible virtual currency as a business are generally money transmitters under FinCEN rules. They must register as an MSB and run a BSA/AML programme, but FinCEN registration is not a licence. Most states license money transmission separately, and their treatment of virtual currency varies."
4. "Offering margin, futures or perpetual-style products to US persons generally implicates CFTC registration. Listing assets that are securities can implicate SEC requirements."
5. "In the EU, exchanges need MiCA CASP authorisation, and the transitional period ended on 1 July 2026. The UK, Singapore, Dubai and Hong Kong run their own regimes."
6. "Our KYC/AML integrations support, but don't by themselves achieve, compliance. The operator remains responsible."
7. "Regulation is changing. For example, US market-structure legislation had not been enacted as of November 2026. Confirm current requirements before launch."

## Part H — Claims needing review

| Item | Reviewer |
|---|---|
| All regulatory statements on the page (Part G wording) | **Legal review** |
| The FinCEN "software developer" exemption framing | **Legal review** |
| KYC/KYT vendors ClickMasters has actually integrated (Jumio and Chainalysis are named today) | Company confirmation |
| Custody providers integrated (Fireblocks, BitGo, etc.) | Company confirmation |
| Whether ClickMasters offers operational support (24/7 monitoring, incident response) | Company confirmation |
| Security partners and pen-testing firms used | Company confirmation |
| The hub's SAR threshold and Travel Rule citation | Legal review + site fix |
