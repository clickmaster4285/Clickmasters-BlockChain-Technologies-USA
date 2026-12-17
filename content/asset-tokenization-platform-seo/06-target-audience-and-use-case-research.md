# 06 — Target Audience and Use-Case Research

**Research date:** 1 December 2026
**Inputs:** competitor FAQs and positioning (02); technical and regulatory research (04, 05); search themes (03); provider case material (Securitize/BUIDL, Franklin BENJI, Centrifuge/Anemoy, DigiShares, RealT's 2025–26 collapse, DTCC's tokenization service).

**Labelling:**
- **Observed:** taken from source material.
- **Inferred:** buyer-research reasoning, not survey data.

No buyer interviews or proprietary survey data were available. Persona priorities below are reasoned from sources and are not measured.

---

## 1. Who buys a tokenization *platform build* (rather than a token or a SaaS seat)

A buyer reaches a custom-development page when at least one of these is true (inferred from the build-vs-buy patterns in 02 §3.1):
1. They will issue **repeatedly**: many properties, funds, loans or series. A one-off token doesn't justify a platform.
2. Their **workflow doesn't fit** SaaS templates: waterfalls, capital calls, multi-tranche credit, physical redemption.
3. They must **integrate with existing systems**: fund admin, transfer agent, core banking, CRM, ERP, investor-relations portals.
4. They want **ownership**: their brand, their data, no per-investor or per-asset SaaS fees, and a chain choice that isn't limited by a vendor's supported list.
5. They are a **fintech or venue** building tokenization *as their product*.

---

## 2. Personas

### 2.1 Real estate developers and property investment companies

| Aspect | Detail |
|---|---|
| Goals | Raise equity or debt per project from a wider investor base; automate rent or profit distributions; reduce investor-admin overhead; offer some transferability |
| Operational problems | Spreadsheet cap tables; manual K-1 and distribution workflows; investor onboarding by email and PDF; illiquid LLC interests with GP-consent transfers |
| Technical requirements | One SPV/series per property; per-property token or token class; KYC and accreditation; lock-ups; distribution engine (net of reserves and fees); document vault; investor portal |
| Buying criteria | Experience with SPV-per-asset structures; distribution accuracy; investor UX; cost per additional property |
| Concerns | "Does the token give investors legal title?" (No: it represents an interest in the SPV.) Liquidity promises; title and property-management risk. RealT's 2025–26 Detroit problems show that **off-chain asset operations decide outcomes**, not the token (02 §3, observed) |
| Page needs | Real-estate H3 (with a link to /services/real-estate-tokenization-platform), legal-ownership FAQ, distribution mechanics |

### 2.2 Private equity firms and venture capital firms

| Aspect | Detail |
|---|---|
| Goals | Digitise LP interests and feeder funds; lower minimums for wealth channels; streamline subscriptions, capital calls and transfers |
| Operational problems | Subscription documents and capital-call notices handled manually; secondary LP transfers needing GP consent; NAV reporting through the fund administrator |
| Technical requirements | Commitment vs paid-in tracking; capital-call workflow; GP-approval transfer flow (request → approve); holder caps (3(c)(1)) or qualified-purchaser checks (3(c)(7)); fund-admin integration; quarterly NAV publishing |
| Buying criteria | Fund-admin and transfer-agent integration; investor-type rules; auditability |
| Concerns | Investment Company Act holder limits being breached by transferability; confidentiality of positions on public chains |
| Page needs | PE/fund H3; ERC-7540 explanation; holder-cap modules; private/permissioned chain options |

### 2.3 Private credit funds and debt issuers

| Aspect | Detail |
|---|---|
| Goals | Tokenize loans, notes or fund units; automate coupons; reach new distribution channels; enable use as collateral |
| Operational problems | Coupon calculations, amortisation schedules, waterfall payments across tranches, servicer data feeds |
| Technical requirements | Coupon and amortisation schedule engine; day-count conventions; tranche partitions; maturity and redemption burn; default-state handling; loan-tape data via oracle or data room |
| Buying criteria | Payment-calculation correctness; reconciliation with the servicer; reporting |
| Concerns | Waterfall errors; data integrity of off-chain loan performance |
| Page needs | Credit H3 (link to /services/private-credit-tokenization); distribution and redemption details; link to the multi-tranche page |

### 2.4 Asset managers and fund issuers (incl. money-market and treasury funds)

| Aspect | Detail |
|---|---|
| Goals | On-chain share classes; faster settlement; distribution through digital channels; collateral use |
| Observed market | Tokenized fund share classes operate on public chains with a transfer agent keeping the official record. Examples: BlackRock BUIDL via Securitize; Franklin's FOBXX/BENJI, where "the transfer agent maintains the official record… via a blockchain-integrated system" (04 §5) |
| Technical requirements | NAV oracle or admin updates; subscription and redemption queues (ERC-7540); dividends as cash or reinvested shares; multi-chain share classes; allow-listed holders |
| Concerns | Golden-record design; cross-chain supply integrity; custody-bank integration |
| Page needs | Funds H3, Ownership registry H2, Blockchain selection (multi-chain) |

### 2.5 Fintech companies and digital-securities venues

| Aspect | Detail |
|---|---|
| Goals | Launch tokenization as a product: issuance for clients, a marketplace, wealth-app distribution |
| Technical requirements | Multi-tenant issuer onboarding; white-label branding; APIs and webhooks; venue or broker-dealer integration; scalable indexing |
| Buying criteria | Architecture quality, code ownership, API design, security posture |
| Concerns | Regulatory perimeter (they may need broker-dealer, ATS or CASP licences themselves); vendor lock-in |
| Page needs | APIs H2, Dashboards H2, Build vs buy H2, responsibility matrix |

### 2.6 Commodity businesses

| Aspect | Detail |
|---|---|
| Goals | Fractional ownership of metals or warehouse stock; faster settlement; trade-finance use |
| Technical requirements | Custodian/vault integration; serialised bar lists or warehouse receipts; **proof of reserve gating mint**; physical redemption workflow; fee handling |
| Concerns | Whether tokens are commodities, securities or e-money depends on structure and jurisdiction; reserve audits |
| Page needs | Commodity H3 (link to /services/commodity-tokenization) |

### 2.7 Infrastructure and renewable energy businesses

| Aspect | Detail |
|---|---|
| Goals | Fund projects with revenue-share or debt tokens; reach community or impact investors |
| Technical requirements | Project-finance SPV; revenue-linked distributions; meter, SCADA or IoT data via oracle; reporting |
| Concerns | **Separating financial claims from environmental attributes.** RECs and carbon credits live in their own registries, and double counting is a risk. Long project timelines |
| Page needs | Infrastructure/renewables H3 that makes that distinction |

---

## 3. Questions buyers ask (they shape FAQs and section content)

| Question | Persona(s) | Answered in |
|---|---|---|
| Does the token legally represent ownership of the asset? | All | On-chain/off-chain H2, FAQ |
| Which token standard should we use? | Fintech, funds, credit | Standards H2, FAQ |
| Can we use our existing KYC provider / transfer agent / custodian? | All | Onboarding, registry, custody and integrations H2s |
| How do distributions actually get paid, in stablecoin or fiat? | Real estate, credit, funds | Distributions H2 |
| Can investors trade the tokens? | All | Secondary market H2, FAQ |
| Is our platform "SEC-compliant" once you build it? | All | Regulation H2, FAQ ("software supports, it doesn't confer compliance") |
| Should we build or use Tokeny / Securitize / a white-label? | All | Build vs buy H2 |
| Which blockchain, and can we go multi-chain? | Funds, fintech | Blockchain selection H2 |
| Who controls the admin keys? What if an investor loses a wallet? | All | Custody and Security H2s, FAQ |
| What do we own at the end? | All | Deliverables H2 |
| How long and how much? | All | Process H2, cost FAQ → cost guide |

---

## 4. Use-case matrix

| Use case | Typical legal wrapper | Token pattern | Key platform modules |
|---|---|---|---|
| Single-property equity | LLC / SPV per property | ERC-3643 per SPV | KYC, lock-ups, rent distribution, documents |
| Multi-property platform | SPV per asset or series LLC | Factory-deployed token per asset, or ERC-1155 classes | Asset onboarding workflow, per-asset compliance, portfolio view |
| Real estate debt / notes | Note issuer SPV | Permissioned ERC-20 with maturity | Coupon engine, redemption at maturity |
| Private equity / VC fund interests | LP / feeder vehicle | ERC-3643 + ERC-7540 vault, or a partitioned token | Capital calls, GP approval, NAV, holder caps |
| Tokenized money-market / treasury fund | Registered or private fund | Permissioned share token, multi-chain | NAV, dividends as shares, transfer-agent sync |
| Private credit pool | Fund / SPV with tranches | Partitions or token per tranche | Waterfall, servicer data, default handling |
| Precious metals | Trust / custodial receipt | Permissioned or allow-listed ERC-20 | PoR-gated mint, physical redemption, bar list |
| Renewable project revenue share | Project SPV | Permissioned ERC-20 | Meter-data oracle, revenue distributions |
| Company equity / ESOP | Corporation | Permissioned share token | Cap table, vesting, corporate actions (link to ESOP page) |

---

## 5. Implications for the page

1. **Lead with the platform as a system** (assets, investors, compliance, records, servicing, transfers), because every persona's problem is operational rather than "minting a token".
2. **Give each asset class its own mechanics**, not one sentence each.
3. **Answer the trust questions directly:** legal ownership, "SEC-compliant", keys, ownership of code.
4. **Make integration with existing providers a first-class section.** Every persona already has a transfer agent, fund administrator, KYC vendor or custodian, or will need one.
5. **CTA tailored to the buyer's situation:** a tokenization architecture consultation, with a short pre-call brief (asset type, jurisdiction, investor type, existing providers).
