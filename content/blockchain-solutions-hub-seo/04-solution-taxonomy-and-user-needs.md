# 04 — Solution Taxonomy and User Needs

**Basis:**
- The site's actual offerings, taken from the sitemaps and from `/services`, `/industries`, `/technologies` and `/solution` (file 01).
- Competitor patterns (file 02).
- Audience journeys (file 06).

Every URL listed returned **HTTP 200** on 2 Dec 2026. No category is proposed unless an existing page supports it.

---

## 1. Groupings evaluated

| Grouping | Visitor need | Supported by existing pages? | Verdict |
|---|---|---|---|
| **By business need / use case** | "I have a problem: which kind of solution fits?" | Yes. The 12 service categories plus deep technical pages | **Primary axis.** It is already the page's H1 concept, and it is the hub's unique role (`/industries` and `/services` cover the other axes) |
| **By industry** | "Show me what's relevant to my sector" | Yes. 18 industry guides under `/industries/` (with a duplicate `/services/` tree) | **Secondary axis.** Provide a compact entry that links to `/industries/*` and `/industries`. Do not rebuild the industry hub |
| **By solution type** (build type) | "I already know I need a wallet or an exchange" | Yes, and it largely overlaps with the use-case axis | **Merge into the primary axis.** Use job-based labels with the solution type as a subtitle |
| **By project stage** | "We're exploring / planning / building / launching" | Yes. Consulting, comparison, business case, architecture, spec, vendor evaluation, development, QA, audit guide, checklist, monitoring | **Tertiary axis.** It is a documented content opportunity, since no competitor offers it (file 02 O3), and every destination already exists |
| **By organisation type** (startup, enterprise, bank, small business) | "Is this for organisations like mine?" | Partly: `/services/blockchain-development-startups`, `/services/enterprise-blockchain-solutions`, `/services/blockchain-consulting-banks`, `/industries/blockchain-for-small-business` | **Fold into the stage and industry sections as short routing lines.** Not enough distinct pages to justify a full axis |
| **By technology / platform** | "We've chosen a chain" | Yes. `/technologies` plus 12 platform pages | **Single link** to `/technologies`. The hub should stay problem-first |

## 2. Primary axis: solutions by business need

The order runs from foundational to specialised and puts the decision path first. Labels are written as the job the visitor needs done, with the conventional category name as a sub-label for scanning and SEO.

| # | Recommended navigation label (job) | Sub-label (category) | Visitor's likely need | Existing pages (verified) | Dedicated page? | Missing / duplicated content | Notes |
|---|---|---|---|---|---|---|---|
| 1 | **Decide whether blockchain fits** | Strategy and consulting | Validate the use case; compare network types; avoid a costly wrong turn | /services/blockchain-consulting · /comparison/blockchain-vs-traditional-database · /howto/how-to-write-blockchain-business-case · /services/blockchain-consulting-banks (banks) | Yes | Database comparison duplicated (3 URLs), so link to the /comparison/ version only | **Moved to the first slot.** On the current page it is last; for undecided visitors it is the first step |
| 2 | **Automate agreements between parties** | Smart contracts | Encode rules for escrow, payouts, access and settlement | /services/smart-contract-development · /services/smart-contract-design-patterns · /services/smart-contract-upgrade-patterns | Yes | `/calculators/smart-contract-upgrade-patterns` duplicates the upgrade-patterns slug, so link to /services/ | |
| 3 | **Share trusted records across organisations** | Enterprise / permissioned blockchain | Multi-party traceability, reconciliation, consortium records | /services/enterprise-blockchain-solutions · /services/hyperledger-fabric-network-setup · /services/enterprise-blockchain-governance | Yes | Overlaps the industry pages (supply chain, government) | Most prone to "a database would do". Pair it with an alternatives line |
| 4 | **Tokenize real-world assets** | Asset tokenization | Fractional ownership, faster settlement, programmable transfer restrictions | /services/asset-tokenization-platform · /services/real-estate-tokenization-platform · /services/private-credit-tokenization · /services/commodity-tokenization | Yes | Real estate tokenization also appears in industry pages and several service variants (REIT, crowdfunding, multi-tranche) | Regulatory-heavy. Add a counsel line |
| 5 | **Hold, send and accept digital assets** | Wallets and crypto payments | Embed wallets, accept stablecoin or crypto payments, settle and reconcile | /services/crypto-wallet-development · /services/crypto-payment-gateway-development · /services/social-recovery-wallet · /services/hardware-wallet-integration | Yes | — | |
| 6 | **Build decentralised financial products** | DeFi protocols | Lending, AMMs, staking, stablecoin mechanisms | /services/defi-development-company · /services/defi-mev-protection · /services/defi-stablecoin-mechanisms · /process/defi-protocol-security | Yes | `defi-stablecoin-mechanisms` and `defi-stablecoin-mechanics` duplicate each other; link one | |
| 7 | **Operate a digital-asset trading venue** | Crypto exchanges | CEX, DEX or hybrid; custody; KYC/AML | /services/crypto-exchange-development · /services/crypto-exchange-kyc-aml · /services/crypto-exchange-cold-storage · /services/crypto-exchange-regulatory-strategy | Yes | `crypto-exchange-aml-compliance` overlaps `crypto-exchange-kyc-aml` | Licensing-heavy |
| 8 | **Create digital ownership and Web3 experiences** | Web3 apps, NFTs and games | dApps, NFT marketplaces, game economies | /services/web3-development-company · /services/nft-development-company · /services/gamefi-development-company · /services/blockchain-gaming-economy-design · /services/web3-mobile-app-development | Yes | **NFT is missing from the current hub** even though it is a top-level service | |
| 9 | **Test, secure and launch with confidence** | Security, testing and launch readiness | Plan testing, audits, monitoring and recovery before value is at risk | /services/blockchain-qa-testing-strategy · /process/smart-contract-audit-process · /tools/smart-contract-security-checklist · /howto/how-to-set-up-blockchain-monitoring · /services/blockchain-disaster-recovery-planning | QA: yes. **Audit service page: no** (homepage lists "Blockchain Security Audits" but no page exists) | Missing audit service page. **Recommendation only**: create one if the client confirms the offering | New hub category. Supported by existing pages, and it fills the gap the current page's "delivery and operations" section only describes |

A routing line under category 9 or in the intro points to the general **/service/blockchain-development-services** for custom builds that don't fit a category.

## 3. Secondary axis: solutions by industry

Link to the `/industries/` version of each industry, which is the hub-owned tree, until the owner resolves the duplicate `/services/` industry pages.

| Navigation label | Destination | Visitor need | Duplicate to resolve |
|---|---|---|---|
| Financial services | /industries/blockchain-development-finance (+ FinTech: /industries/blockchain-development-fintech) | Settlement, payments, tokenized assets | /services/blockchain-development-finance |
| Banks | /services/blockchain-consulting-banks | Digital-asset strategy for regulated banks | — (distinct intent) |
| Supply chain and logistics | /industries/blockchain-development-supply-chain (+ /industries/blockchain-development-logistics) | Traceability, provenance | /services/blockchain-development-supply-chain |
| Healthcare | /industries/blockchain-development-healthcare | Data exchange, supply integrity | /services/blockchain-development-healthcare |
| Real estate | /industries/blockchain-development-real-estate (+ PropTech) | Tokenization, escrow | /services/blockchain-development-real-estate |
| Insurance | /industries/blockchain-development-insurance | Claims, reconciliation | /services/blockchain-insurance-solutions, /services/blockchain-development-insurance |
| Energy | /industries/blockchain-development-energy | Certificates, trading | /services/blockchain-energy-solutions, /services/blockchain-development-energy |
| Gaming and media | /industries/blockchain-development-gaming · /industries/blockchain-development-media | Digital items, rights | /services/blockchain-development-media |
| Government | /industries/blockchain-development-government | Records, procurement | /services/blockchain-government-solutions |
| Small business | /industries/blockchain-for-small-business | Payments, loyalty | /services/blockchain-for-small-business |
| All industries | /industries | Browse all 18 guides | — |

**Note:** industry pages carry unverified badges and statistics (file 01 S1, S2). The hub links to them for navigation only and does not repeat their claims.

## 4. Tertiary axis: solutions by project stage

| Stage | Navigation label | Visitor need | Destinations (verified) |
|---|---|---|---|
| Exploring | **Still deciding** | Is blockchain right? Which network type? | /services/blockchain-consulting · /comparison/blockchain-vs-traditional-database · /comparison/public-vs-private-vs-consortium-blockchain |
| Planning | **Planning the build** | Business case, architecture, specification, vendor choice | /howto/how-to-write-blockchain-business-case · /process/blockchain-architecture-design · /howto/how-to-write-blockchain-technical-specification · /resources/enterprise-blockchain-vendor-evaluation |
| Building | **Ready to build** | Development partner or team | /services/blockchain-development-services · /services/blockchain-development-startups · /hire |
| Launching | **Preparing to launch** | Testing, audit, launch checks | /services/blockchain-qa-testing-strategy · /process/smart-contract-audit-process · /tools/smart-contract-security-checklist |
| Operating | **Running in production** | Monitoring, upgrades, recovery | /howto/how-to-set-up-blockchain-monitoring · /services/smart-contract-upgrade-patterns · /services/blockchain-disaster-recovery-planning |

## 5. Labels: naming rules

- Lead with the job, then give the category name: "Share trusted records across organisations — *Enterprise blockchain*".
- Use one label per destination; don't create synonyms for the same page.
- Use British or American spelling consistently with the site, which appears to use US English ("organizations"). **Confirm with the client.** The draft uses US spelling to match.
- Keep each description to 2–3 sentences: what it is, when it fits, and when to consider alternatives.

## 6. Content that is missing or duplicated (owner actions)

| Item | Type | Recommendation |
|---|---|---|
| Blockchain security audit service page | **Missing** | Create one only if the client confirms the service (**proposed new page, not existing**) |
| Duplicate industry trees (/industries vs /services) | Duplicated | Consolidate (file 10) |
| /industries title "Blockchain Solutions by Industry" | Overlap | Retitle |
| Upgrade patterns (/services vs /calculators) | Duplicated | Canonicalise |
| Stablecoin mechanisms vs mechanics | Duplicated | Consolidate |
| Exchange KYC/AML vs AML compliance | Overlap | Differentiate or consolidate |
| /services directory link label mismatch ("Concentrated Liquidity Healthcare Tokenomics") | Error | Fix the label |
