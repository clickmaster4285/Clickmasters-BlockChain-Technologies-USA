const industries = [
  {
    id: 1,
    slug: "blockchain-development-finance",
    title: "Blockchain Development for Financial Services — Tokenization, Settlement and Compliance for Banks and Asset Managers",
    excerpt: "Blockchain development for banks, asset managers and capital markets: tokenized funds, deposit tokens, repo and settlement systems built to US compliance rules.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "19 min read",
    image: "/assets/finance-industry.svg",
    hero: {
      badge: "FINANCIAL SERVICES",
      title: "Blockchain Development for Financial Services and Capital Markets",
      description: "We design and build tokenization, settlement and shared-ledger systems for banks, asset managers and market infrastructure firms. Regulatory mapping, audited contracts and core-system integration are planned together from the first week.",
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Permissioned and public-chain delivery",
      "US regulatory mapping in discovery",
      "Independent audit before go-live",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for financial services is the design and engineering of shared-ledger systems for regulated institutions: tokenized funds and deposits, on-chain settlement, collateral movement and audit-ready records. For banks, asset managers and market infrastructure firms, it means the ledger, the smart contracts and the compliance controls are built together and connected to existing core systems.",
      },
      {
        type: "heading",
        text: "What Blockchain Development for Financial Services Covers",
      },
      {
        type: "paragraph",
        text: "This page is for regulated institutions: commercial and custody banks, asset and fund managers, broker-dealers, transfer agents, and the firms that run payment and settlement infrastructure. The work is wholesale. It moves cash, securities and collateral between institutions, and every design decision has to survive a supervisory exam, an external audit and an operational risk review. If you are building a consumer app, wallet or neobank feature, our page on [blockchain development for fintech companies](/industries/blockchain-development-fintech) covers that work.",
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 and has delivered 1,000+ projects across finance, real estate and enterprise. For a financial client the deliverable is rarely a single smart contract. It is a ledger design, the controls around it, and the integrations that let treasury, operations and compliance teams use it without changing how they report.",
      },
      {
        type: "paragraph",
        text: "The market has moved past proofs of concept. J.P. Morgan reports more than $4 trillion in transaction volume across its [Kinexys platform](https://www.jpmorgan.com/kinexys/index) since inception and more than $7 billion in average daily volume. Broadridge's Distributed Ledger Repo platform settled about [$7.6 trillion of repo in October 2026](https://fxnewsgroup.com/forex-news/platforms/broadridges-dlr-platform-processes-345bn-in-daily-repo-transactions-in-october-2026/). For most institutions the open question is no longer whether the technology works. It is which workflow justifies the integration, audit and compliance cost.",
      },
      {
        type: "heading",
        text: "Where Banks and Asset Managers Use Blockchain in Production",
      },
      {
        type: "paragraph",
        text: "The table lists named, public deployments. Together they show which patterns have reached production scale and which are still pilots. Figures come from the operators or regulators and were checked on 3 December 2026.",
      },
      {
        type: "table",
        headers: [
          "Deployment",
          "What it does",
          "Status (December 2026)",
        ],
        rows: [
          [
            "J.P. Morgan Kinexys",
            "Deposit-token payments, programmable payments, on-chain FX and intraday liquidity for institutional clients",
            "Production. More than $7 billion average daily volume, per J.P. Morgan",
          ],
          [
            "Broadridge Distributed Ledger Repo",
            "Records and settles repo transactions on a shared ledger, so collateral can move within the day",
            "Production. About $345 billion a day and $7.6 trillion in October 2026",
          ],
          [
            "Tokenized US Treasury funds (BlackRock BUIDL, Franklin Templeton BENJI, Ondo USDY, Circle USYC and others)",
            "Fund shares issued and transferred as tokens to verified holders",
            "Production. About $14.3 billion distributed value across 123 products, per [rwa.xyz](https://app.rwa.xyz/treasuries)",
          ],
          [
            "DTC tokenized entitlements pilot",
            "DTC participants can hold entitlements to highly liquid securities on a ledger while Cede & Co. stays the registered owner",
            "Three-year pilot under SEC staff [no-action relief](https://www.sec.gov/files/tm/no-action/dtc-nal-121125.pdf) granted in December 2025",
          ],
          [
            "BIS Project Agorá",
            "Tokenized central bank reserves and commercial bank deposits on one programmable platform for cross-border payments",
            "Real-value test in July 2026: about CHF 800,000 across 30 transactions, about 80 seconds on average to settle, per the [BIS](https://www.bis.org/project/agora)",
          ],
          [
            "Swift shared ledger",
            "Blockchain-based ledger for 24/7 cross-border payments between banks",
            "Announced in September 2025 with more than 30 institutions. First use case: real-time cross-border payments",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The pattern is consistent. Production volume sits in wholesale cash, repo and fund shares, where a small group of large participants agrees to share one ledger. Multi-bank trade networks have a much weaker record, as the next section shows.",
      },
      {
        type: "heading",
        text: "Three Failure Modes That Sink Financial Blockchain Projects",
      },
      {
        type: "subheading",
        text: "1. A consortium where no one pays for the network",
      },
      {
        type: "paragraph",
        text: "Trade finance was the first large test of bank consortia, and it went badly. we.trade, owned by 12 European banks, closed in 2022. Marco Polo, built on Corda with more than 30 bank backers, entered insolvency in 2023. Contour told members in October 2023 that it would stop operating on 30 November 2023 after its bank shareholders declined to fund it further ([Global Trade Review](https://www.gtreview.com/news/fintech/exclusive-contour-to-shut-down-as-bank-shareholders-pull-funding/)). The software worked. The networks failed because no member had a business case strong enough to fund shared infrastructure, and corporate users never joined at scale. The cost was the full build plus years of integration work at each member bank.",
      },
      {
        type: "subheading",
        text: "2. Copying a legacy system onto a ledger",
      },
      {
        type: "paragraph",
        text: "The Australian Securities Exchange spent about seven years on a distributed-ledger replacement for its CHESS clearing and settlement system. It cancelled the project in November 2022 and booked a pre-tax write-off of A$245–255 million ([iTnews](https://www.itnews.com.au/news/asx-axes-blockchain-based-core-replacement-587904)). ASX said the design would not meet its or the market's standards, and the external review found significant gaps in delivery capability. Rebuilding every feature of a central system on a distributed one adds coordination cost without removing work. A ledger earns its place when it removes a reconciliation step, an intermediary or a settlement delay that the old design could not.",
      },
      {
        type: "subheading",
        text: "3. Compliance added after the contracts are written",
      },
      {
        type: "paragraph",
        text: "A token that any wallet can receive can also reach a sanctioned address. Transfer restrictions for private securities, Travel Rule records for transmittals of $3,000 or more, sanctions screening, and the freeze capability that payment stablecoin issuers must have all change the contract design. Added late, they force a redeploy and a second audit, and they often require holders to migrate to a new contract. We map these obligations before any contract code is written.",
      },
      {
        type: "heading",
        text: "Use Cases for Banks, Asset Managers and Capital Markets",
      },
      {
        type: "paragraph",
        text: "Each use case lists the mechanism, what changes for operations, and where to read more. Results depend on transaction volume and on how many counterparties join, so we model them in the business case instead of promising them here.",
      },
      {
        type: "subheading",
        text: "Tokenized funds and money market fund shares",
      },
      {
        type: "paragraph",
        text: "Mechanism: fund shares are issued as tokens, the transfer agent's register stays in sync with the ledger, and transfers are limited to verified holders on an allow-list. Outcome: shares can move or serve as collateral outside dealing cut-off times, and distributions can be calculated and paid by contract. See [asset tokenization platform development](/service/asset-tokenization-platform) for the platform build.",
      },
      {
        type: "subheading",
        text: "Wholesale settlement with tokenized deposits or stablecoins",
      },
      {
        type: "paragraph",
        text: "Mechanism: a bank-issued deposit token or a regulated payment stablecoin settles the cash leg, and a contract releases payment only when agreed conditions are met, such as invoice approval or delivery of the asset. Outcome: settlement runs 24/7 between participants, with fewer correspondent hops and a shared status record that removes most payment queries. A tokenized deposit remains a liability of the issuing bank. A payment stablecoin falls under the GENIUS Act from January 2027. The choice changes the legal, capital and accounting treatment, so we settle it in discovery. For merchant and B2B acceptance flows, see [crypto payment gateway development](/service/crypto-payment-gateway-development).",
      },
      {
        type: "subheading",
        text: "Intraday repo and collateral mobility",
      },
      {
        type: "paragraph",
        text: "Mechanism: collateral stays with the custodian while ownership or pledge status changes on a shared ledger, so a repo can open and close within the same day. Outcome: treasury desks can source liquidity for hours instead of overnight, and collateral moves without a custodian-to-custodian transfer. Measured by volume, this is the most mature institutional pattern.",
      },
      {
        type: "subheading",
        text: "Delivery versus payment for tokenized securities",
      },
      {
        type: "paragraph",
        text: "Mechanism: the asset leg and the cash leg settle in one atomic transaction, or neither settles. Outcome: principal risk between trade and settlement disappears for trades on the ledger. Most US securities trades have settled on T+1 since 28 May 2024 ([SEC](https://www.sec.gov/news/press-release/2024-62)), so the gain is less about speed than about fewer failed trades, less pre-funding and less manual matching. Settling every trade gross can need more liquidity than netting, and the design has to plan for that.",
      },
      {
        type: "subheading",
        text: "Private credit and structured product tokenization",
      },
      {
        type: "paragraph",
        text: "Mechanism: loan participations, notes or fund interests are issued with transfer restrictions and payment waterfall logic in the contracts, and servicing data arrives through an oracle. Outcome: the cap table and the waterfall run from one record, and investors see their positions without a spreadsheet hand-off. See [private credit tokenization](/service/private-credit-tokenization).",
      },
      {
        type: "subheading",
        text: "Shared-ledger reconciliation between counterparties",
      },
      {
        type: "paragraph",
        text: "Mechanism: counterparties that each keep their own records of the same trades write to one permissioned ledger, with channels or private data collections keeping commercial terms private. Outcome: breaks are caught when the trade is entered instead of in the end-of-day reconciliation. A permissioned network built with [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup) often fits, provided the participants agree who runs and pays for the nodes.",
      },
      {
        type: "subheading",
        text: "Trade finance documents",
      },
      {
        type: "paragraph",
        text: "Mechanism: letters of credit, bills of lading and invoices become shared digital records, and payment is released when the documents match the contract terms. Outcome: fewer couriered documents and manual checks. Given the consortium failures above, we recommend this only where one bank, one corporate group or an existing platform will carry the network costs.",
      },
      {
        type: "subheading",
        text: "Permissioned access to on-chain lending and liquidity",
      },
      {
        type: "paragraph",
        text: "Mechanism: lending or liquidity pools open only to verified institutions, with risk parameters set through governance and audited. Outcome: institutional desks can reach on-chain liquidity inside their investment mandate. This is a specialist protocol build. See [DeFi development](/service/defi-development-company).",
      },
      {
        type: "paragraph",
        text: "For a worked example of the settlement pattern, read our [illustrative cross-border settlement scenario](/case-studies/case-study-blockchain-settlement-financial-services). Its figures are examples, not verified client results.",
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain",
      },
      {
        type: "paragraph",
        text: "Most financial data should never touch a ledger. Personal data, core banking balances, pricing models and documents stay off-chain. The ledger holds only the facts that several parties must agree on.",
      },
      {
        type: "table",
        headers: [
          "Layer",
          "On-chain",
          "Off-chain",
          "Typical components",
        ],
        rows: [
          [
            "Asset and cash",
            "Token balances, ownership and pledge status, settlement events",
            "Fund accounting, general ledger, core banking balances",
            "Permissioned token contracts (such as ERC-3643), Fabric chaincode or Daml contracts",
          ],
          [
            "Identity and eligibility",
            "Allow-list status or a credential reference, never personal data",
            "KYC files, accredited-investor evidence, sanctions results",
            "KYC provider, identity registry contract",
          ],
          [
            "Business rules",
            "Transfer restrictions, settlement conditions, distribution logic",
            "Pricing, NAV calculation, credit decisions",
            "Audited smart contracts, with price and NAV data delivered by oracle",
          ],
          [
            "Keys and custody",
            "Signatures and multi-party approval policies",
            "Key material, approval workflows",
            "HSM or MPC custody, policy engine",
          ],
          [
            "Integration",
            "Events emitted for each state change",
            "Core banking, order management, treasury, ERP, reporting",
            "Event indexers, APIs, ISO 20022 message mapping",
          ],
          [
            "Monitoring and reporting",
            "Complete event history",
            "Transaction monitoring, SAR workflow, regulatory reports",
            "Blockchain analytics, SIEM, reporting data warehouse",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Two rules shape every design. No personal data goes on an immutable ledger. And every on-chain state change must map to an entry that your books and records can explain to an auditor.",
      },
      {
        type: "heading",
        text: "Choosing a Platform: Permissioned, Public or Hybrid",
      },
      {
        type: "paragraph",
        text: "There is no default chain for finance. The choice follows from who the participants are, what must stay private, and whether the asset has to reach investors and custodians outside a closed group.",
      },
      {
        type: "table",
        headers: [
          "Platform",
          "Model",
          "Good fit",
          "Watch-outs",
        ],
        rows: [
          [
            "Hyperledger Fabric",
            "Permissioned, with channels and private data collections",
            "Bilateral or consortium reconciliation, internal ledgers",
            "No native token standard. v2.5 is the long-term support line and 3.x adds BFT ordering. Consortium governance is needed",
          ],
          [
            "Hyperledger Besu (permissioned)",
            "Permissioned Ethereum client",
            "Bank-run networks that want Ethereum tooling and later public-chain interoperability",
            "Built-in Tessera privacy and contract-based permissioning are being removed, so privacy is designed at the application layer",
          ],
          [
            "Canton Network (Daml)",
            "Permissioned, interoperable network with sub-transaction privacy",
            "Multi-party workflows that need strong privacy, such as collateral and repo",
            "Smaller developer pool. Daml skills required",
          ],
          [
            "Ethereum mainnet",
            "Public, permissionless base layer",
            "Tokenized funds and assets that need broad distribution and custody support",
            "Fees vary with demand and transfers are publicly visible. Permissioned token logic is required",
          ],
          [
            "Ethereum layer 2 networks (such as Arbitrum or Base)",
            "Public rollups that settle to Ethereum",
            "Lower-cost transfers for tokenized assets and payments",
            "Sequencer and bridge risk. Check each network's upgrade controls",
          ],
          [
            "GoQuorum and other legacy private EVM networks",
            "Permissioned EVM",
            "Existing deployments only",
            "GoQuorum is no longer actively developed by Consensys. Plan a migration path, usually to Besu",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Many institutions end up with a hybrid: private workflow on a permissioned ledger, with distribution or settlement on a public chain. Our [public vs private blockchain comparison for enterprises](/comparison/public-vs-private-blockchain-enterprise) sets out the trade-offs in more detail.",
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements",
      },
      {
        type: "paragraph",
        text: "US rules for banks and digital assets changed more in 2025 and 2026 than in the previous five years. This summary is current to 3 December 2026. It is not legal advice, and every engagement includes review by your own counsel and compliance team.",
      },
      {
        type: "subheading",
        text: "Bank permissions and custody",
      },
      {
        type: "paragraph",
        text: "The OCC's [Interpretive Letter 1183](https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-16.html) (March 2025) confirmed that national banks and federal savings associations may provide crypto-asset custody, hold stablecoin reserves and take part in node networks without prior supervisory non-objection. Interpretive Letter 1184 (May 2025) added that banks may buy and sell custodied assets at a customer's direction and may outsource these activities, subject to third-party risk management. The FDIC (FIL-7-2025, March 2025) and the Federal Reserve (April 2025) withdrew their prior-notice requirements, and the SEC's SAB 122 rescinded SAB 121 in January 2025. Examiners still expect safe and sound operation, so the same risk management evidence is needed as for any new activity.",
      },
      {
        type: "subheading",
        text: "Payment stablecoins under the GENIUS Act",
      },
      {
        type: "paragraph",
        text: "The GENIUS Act became law on 18 July 2025. The OCC issued its [final implementing rule](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html) on 21 October 2026, and the Act and the rule take effect on 18 January 2027. Issuers need full reserve backing with liquid assets, redemption policies and monthly reserve disclosure, and they may not pay holders interest or yield simply for holding the stablecoin. FinCEN and OFAC proposed AML and sanctions program rules for issuers in April 2026, including the technical ability to block, freeze and reject transactions. That freeze capability is a contract design requirement, not just a policy.",
      },
      {
        type: "subheading",
        text: "Securities law and tokenized assets",
      },
      {
        type: "paragraph",
        text: "A tokenized security is still a security. Private offerings use Regulation D. Regulation A Tier 2 allows up to $75 million in 12 months, with investment limits for non-accredited investors, and Regulation Crowdfunding allows up to $5 million. In September 2026 the SEC issued a five-year exemptive order for trading tokenized NMS stocks on qualifying venues. The CLARITY Act market structure bill passed the House in July 2025 but failed a Senate cloture vote on 15 September 2026, so the split between SEC and CFTC jurisdiction over many digital assets remains unsettled.",
      },
      {
        type: "subheading",
        text: "BSA/AML, sanctions and commercial law",
      },
      {
        type: "paragraph",
        text: "A blockchain rail does not change Bank Secrecy Act duties: customer due diligence, transaction monitoring, suspicious activity reports, currency transaction reports for cash over $10,000, Travel Rule records for transmittals of $3,000 or more, and OFAC screening. FinCEN's 2019 guidance (FIN-2019-G001) explains when convertible virtual currency activity counts as money transmission. When tokens serve as collateral, the 2022 UCC amendments (Article 12, controllable electronic records) set rules on control and good-faith purchase in the states that have enacted them.",
      },
      {
        type: "table",
        headers: [
          "Obligation",
          "Source",
          "What it changes in the build",
        ],
        rows: [
          [
            "Transfer restrictions for private securities",
            "SEC Regulation D and Rule 144",
            "Allow-listed transfers, lock-up timers, and forced transfer by an authorized agent",
          ],
          [
            "Freeze, block and reject",
            "GENIUS Act and the proposed FinCEN/OFAC rule",
            "Contract-level freeze and burn roles under multi-party approval",
          ],
          [
            "Travel Rule records",
            "31 CFR 1010.410(f) and FinCEN's 2019 guidance",
            "Off-chain exchange of originator and beneficiary data linked to each transfer",
          ],
          [
            "Sanctions screening",
            "OFAC regulations",
            "Address screening before each transaction and monitoring after it",
          ],
          [
            "Books and records",
            "Bank and broker-dealer recordkeeping rules",
            "Event indexing mapped to the general ledger, with retention rules",
          ],
          [
            "Custody controls",
            "OCC Interpretive Letters 1183 and 1184, SOC 1 and SOC 2 expectations",
            "HSM or MPC key custody, dual control and documented key ceremonies",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "We build these controls with your compliance team. The identity, screening and monitoring components share architecture with our [KYC and AML compliance builds](/service/crypto-exchange-kyc-aml).",
      },
      {
        type: "heading",
        text: "The LEDGER Delivery Method",
      },
      {
        type: "paragraph",
        text: "LEDGER is the six-stage method we use with regulated financial clients. Each stage ends with a named document, so your risk, compliance and procurement teams can review the work before the next stage starts.",
      },
      {
        type: "list",
        items: [
          "L: Legal and regulatory map (weeks 1–3). With your counsel, we list the charters, licenses, exemptions and rules that apply to the workflow. Output: Regulatory Requirements Register.",
          "E: Economics and fit (weeks 2–4). We model the cost of the current process, the volume needed to break even, and which counterparties must join. Output: Business Case and Fit Assessment, including a written no-go recommendation if the numbers do not hold.",
          "D: Design of ledger, contracts and controls (weeks 4–8). Platform choice, the on-chain and off-chain data split, key custody and integration points. Output: Solution Architecture and Control Design.",
          "G: Governance and operating model (weeks 6–9, overlapping design). Who runs nodes, who can upgrade or pause contracts, and how incidents and disputes are handled. Output: Network Governance Rulebook.",
          "E: Engineering and integration (weeks 8–20 for a typical pilot). Contracts, APIs, core and reporting integration, monitoring and test environments. Output: tested release with an Integration Test Report.",
          "R: Review, audit and run (final 4–6 weeks, then ongoing). Independent smart contract audit, penetration test, operational risk review, go-live and hypercare. Output: Audit Report with Remediation Log, and a Production Runbook.",
        ],
      },
      {
        type: "paragraph",
        text: "The audit stage follows our documented [smart contract audit process](/process/smart-contract-audit-process). No audit can prove code is free of vulnerabilities, so production systems also get monitoring, pause controls and an incident runbook.",
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges",
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. Scope, the number of integrations and the regulatory work set the final price, and we give a fixed-scope proposal after discovery.",
      },
      {
        type: "table",
        headers: [
          "Engagement",
          "Starting from",
          "Typical timeline",
        ],
        rows: [
          [
            "Use-case assessment and regulatory mapping (standalone)",
            "$15,000–$30,000, depending on scope",
            "2–4 weeks",
          ],
          [
            "Production pilot (one workflow, limited participants)",
            "$80,000, depending on scope",
            "16–20 weeks (12 minimum, 24 for complex pilots)",
          ],
          [
            "Asset or fund tokenization platform",
            "$60,000, depending on scope",
            "16–24 weeks for one asset; 36–52 weeks for an institutional platform with secondary transfers",
          ],
          [
            "Settlement or payment gateway",
            "$15,000, depending on scope",
            "10–14 weeks (6 minimum, 20 for complex builds)",
          ],
          [
            "Permissioned DeFi or liquidity protocol",
            "$150,000, depending on scope",
            "24–28 weeks (16 minimum, 36 for complex builds)",
          ],
          [
            "Core banking integration (such as FIS, Temenos or Finastra)",
            "$50,000–$120,000 as an add-on",
            "Adds 10–18 weeks",
          ],
        ],
      },
      {
        type: "list",
        items: [
          "Number of counterparties, and who operates and pays for nodes",
          "Integrations: core banking, order management, custody, fund accounting and reporting",
          "Regulatory scope: securities exemptions, stablecoin rules and state licensing",
          "Key custody model: HSM, MPC or a qualified custodian",
          "Audit depth: number of contracts, formal verification and penetration testing",
          "Data residency and privacy requirements",
        ],
      },
      {
        type: "paragraph",
        text: "Timelines assume a completed discovery and specification phase. Skipping specification typically adds about twice the specification time in development delays. Line-item ranges are in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and [asset tokenization cost guide](/cost/asset-tokenization-cost).",
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit",
      },
      {
        type: "paragraph",
        text: "We recommend against a ledger in these situations, and we say so in the Fit Assessment:",
      },
      {
        type: "list",
        items: [
          "One institution controls all the data. A well-designed database with audit logging is cheaper and faster.",
          "The only goal is faster domestic payments. FedNow and RTP already settle instantly in the US.",
          "Counterparties will not join or share costs. A shared ledger with one participant is an expensive database.",
          "The process depends on reversing entries, such as chargebacks or corrections made without a counter-entry.",
          "Personal data must be erasable on request and cannot be kept off-chain.",
          "The business case rests on a token's price rising rather than on lower operating cost or new revenue.",
          "Volume is too low to cover integration, audit and node operating costs.",
        ],
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Vendor",
      },
      {
        type: "table",
        headers: [
          "Area",
          "Clickmasters",
          "Typical blockchain vendor",
        ],
        rows: [
          [
            "Regulatory mapping",
            "Mandatory first stage. Output is a requirements register reviewed with your counsel",
            "Sometimes. Often left to the client",
          ],
          [
            "Business case",
            "Fit assessment with a written no-go option",
            "Rarely. Scope usually starts at the build",
          ],
          [
            "Platform choice",
            "Permissioned, public or hybrid, chosen against written criteria",
            "Often defaults to the chain the team already knows",
          ],
          [
            "Compliance controls in contracts",
            "Freeze, transfer restriction and Travel Rule hooks designed before coding",
            "Sometimes. Often added after an audit finding",
          ],
          [
            "Core system integration",
            "Scoped and priced as its own workstream",
            "Sometimes underestimated in the first quote",
          ],
          [
            "Independent audit",
            "Independent audit where assets are at risk, completed before production go-live",
            "Usually recommended, sometimes optional",
          ],
          [
            "Key custody",
            "HSM or MPC design with documented key ceremonies",
            "Varies. Hot wallets are common in pilots",
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal after discovery",
            "Often hourly, with open-ended scope",
          ],
          [
            "Confidentiality",
            "Mutual NDA before the first call",
            "Usually available on request",
          ],
          [
            "Where we are not the right choice",
            "We do not run our own chain or custody product, so node hosting and custody are contracted separately",
            "Platform vendors bundle hosting and custody, with less choice",
          ],
        ],
      },
      {
        type: "heading",
        text: "Related Services for Financial Institutions",
      },
      {
        type: "list",
        items: [
          "[Blockchain consulting for banks](/service/blockchain-consulting-banks): digital asset strategy, use-case selection and board-level business cases.",
          "[Enterprise blockchain for banking](/service/enterprise-blockchain-banking): permissioned network builds for interbank and internal workflows.",
          "[Asset tokenization cost guide](/cost/asset-tokenization-cost): budget ranges for fund and security token platforms, including legal and audit lines.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does blockchain development for financial services cost?",
        answer: "A production pilot for one workflow starts from $80,000, depending on scope. Asset or fund tokenization platforms start from $60,000, settlement and payment gateways from $15,000, and permissioned DeFi protocols from $150,000. Core banking integration is usually priced separately at $50,000–$120,000. The final figure depends on counterparties, integrations, regulatory scope and audit depth, and we issue a fixed-scope proposal after discovery. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for line items.",
      },
      {
        question: "How long does a financial services blockchain project take?",
        answer: "A production pilot typically takes 16–20 weeks after discovery, with 12 weeks as a realistic minimum and 24 weeks for complex integrations. An institutional tokenization platform with investor onboarding and secondary transfers takes 36–52 weeks. Discovery and regulatory mapping add 2–4 weeks up front. Internal approval cycles at the institution are a frequent source of delay, so we schedule review points into the plan.",
      },
      {
        question: "Should a bank use a permissioned or a public blockchain?",
        answer: "Use a permissioned network when all participants are known institutions, data must stay private between them, and no outside investor needs access, as in interbank reconciliation, repo and internal ledgers. Use a public chain with permissioned token logic when the asset needs broad distribution, third-party custody support or interoperability, as tokenized Treasury funds do. Many institutions run a hybrid. We make the choice against written criteria in the design stage.",
      },
      {
        question: "Do our counterparties need to hold cryptocurrency to settle on a blockchain?",
        answer: "No. Settlement can use a bank-issued tokenized deposit or a regulated dollar stablecoin, and counterparties that prefer fiat can receive a bank transfer through a conversion step at settlement. They need an account or wallet arrangement with the network operator or their bank, but no exposure to volatile crypto assets. Each conversion point is a regulated activity, so the operating model must show who performs it and under which license.",
      },
      {
        question: "How does our AML program apply to a blockchain payment system?",
        answer: "The same Bank Secrecy Act obligations apply as on conventional rails: customer due diligence, transaction monitoring, suspicious activity reports, currency transaction reports for cash over $10,000, Travel Rule records for transmittals of $3,000 or more, and OFAC sanctions screening. On a blockchain you add wallet screening and on-chain analytics. We connect a blockchain analytics provider, such as Chainalysis or an equivalent, to your existing case management so alerts reach the same investigators.",
      },
      {
        question: "Can tokenized securities be offered to retail investors in the US?",
        answer: "Yes, under exemptions that allow non-accredited investors. Regulation A Tier 2 permits up to $75 million in 12 months with investment limits, and Regulation Crowdfunding permits up to $5 million through a registered funding portal. Regulation D offerings have no dollar cap but are limited mainly to accredited investors. Secondary trading must run through a registered broker-dealer or alternative trading system. Securities counsel must approve the structure before any offering.",
      },
      {
        question: "Can a US bank custody digital assets or issue a stablecoin?",
        answer: "National banks and federal savings associations may provide crypto-asset custody without prior non-objection under OCC Interpretive Letters 1183 and 1184, issued in 2025, provided the activity is run safely and soundly. Payment stablecoin issuance falls under the GENIUS Act: bank subsidiaries and approved nonbank issuers apply under the OCC's final rule, which takes effect on 18 January 2027. State-chartered banks also follow their state regulator and the FDIC or Federal Reserve. Confirm your charter's position with counsel before design.",
      },
      {
        question: "What is the difference between a tokenized deposit and a stablecoin?",
        answer: "A tokenized deposit is a bank deposit recorded on a ledger. It stays a liability of the issuing bank, sits within existing bank regulation, can pay interest like any deposit, and usually circulates among the bank's clients or partner banks. A payment stablecoin is issued by a permitted issuer under the GENIUS Act, backed one-for-one by reserves, and can circulate more widely, but the issuer may not pay holders interest for simply holding it.",
      },
      {
        question: "Does tokenized settlement still matter now that US securities settle on T+1?",
        answer: "Yes, but for reasons other than speed. Most US broker-dealer trades have settled on T+1 since 28 May 2024. Atomic settlement on a ledger removes principal risk between trade and settlement, reduces failed trades and manual matching, and allows collateral to move 24/7. It can also raise liquidity needs, because settling each trade gross gives up the netting that central clearing provides. We model both effects in the business case.",
      },
      {
        question: "How does a blockchain system connect to core banking and existing systems?",
        answer: "Through an integration layer, not by replacing the core. Ledger events are indexed and posted to the general ledger, payment instructions arrive from treasury or ERP systems by API, and messages are mapped to ISO 20022 where the bank uses it. Our cost guide prices integration with core platforms such as FIS, Temenos and Finastra as a separate workstream, typically adding 10–18 weeks.",
      },
      {
        question: "How do you secure smart contracts and keys for a regulated institution?",
        answer: "Every contract goes through internal review, automated analysis and an independent third-party audit before production, and fixes are reviewed again. Keys sit in hardware security modules or MPC custody, with multi-party approval for upgrades, freezes and minting. No audit guarantees that code is free of vulnerabilities, so we also set up monitoring, pause controls and an incident runbook. Details are in our [smart contract audit process](/process/smart-contract-audit-process).",
      },
      {
        question: "Do you also build for fintech startups and consumer apps?",
        answer: "Yes, on a separate track. This page covers banks, asset managers, broker-dealers and market infrastructure firms. Consumer wallets, neobank features and payment apps are covered on our [fintech blockchain development](/industries/blockchain-development-fintech) page, and strategy work for banks is described under [blockchain consulting for banks](/service/blockchain-consulting-banks). If you are unsure which applies, [contact our team](/contact) and we will route the request.",
      },
    ],
    cta: {
      title: "Discuss Your Financial Services Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we review the workflow and its regulatory context, 2) we run discovery and a fit assessment, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Financial Services Blockchain Proposal",
    },
  },
  {
    id: 2,
    slug: "blockchain-development-supply-chain",
    title: "Blockchain Development for Supply Chain — Traceability, Provenance and Multi-Party Coordination for Manufacturers, Pharma and Food",
    excerpt: "Blockchain development for supply chain traceability and provenance: shared FSMA 204, DSCSA and UFLPA records across suppliers, plants and brand owners.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "21 min read",
    image: "/assets/supply-chain-industry.svg",
    hero: {
      badge: "SUPPLY CHAIN",
      title: "Blockchain Development for Supply Chain Traceability and Provenance",
      description: "We design and build shared traceability ledgers for manufacturers, pharmaceutical companies, food brands and consumer goods makers. Partner data agreements, regulatory records and ERP integration are planned together, and we tell you when a shared database will do the job instead.",
    },
    credibility: [
      "Building blockchain systems since 2014",
      "GS1 EPCIS-based event design",
      "FSMA 204, DSCSA and UFLPA mapping",
      "Independent review before go-live",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for supply chain is the design and engineering of a shared, tamper-evident ledger that suppliers, manufacturers, distributors and brand owners all write to, so each product's origin, custody changes and compliance records can be checked by every party. It runs beside existing ERP and warehouse systems and stores proofs and events, not full commercial data.",
      },
      {
        type: "heading",
        text: "What Blockchain Development for Supply Chain Covers",
      },
      {
        type: "paragraph",
        text: "This page is for companies that need several independent organizations to agree on the history of a product: manufacturers with multi-tier suppliers, pharmaceutical manufacturers, distributors and dispensers, food processors and brands, and consumer goods companies that sell into regulated or export markets. Tracking inside one company is rarely the hard part. The hard part is proving to a regulator, a customer or a customs officer what happened at facilities you do not own. That is a multi-party coordination problem before it is a technology one.",
      },
      {
        type: "paragraph",
        text: "Shipment tracking, freight documents and carrier compliance are covered on our page on [blockchain development for logistics](/industries/blockchain-development-logistics). Farm records and crop programs sit under [blockchain development for agriculture](/industries/blockchain-development-agriculture), and consumer loyalty and payments under [blockchain development for retail](/industries/blockchain-development-retail). This page covers the multi-party traceability and provenance layer that runs across all three.",
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014. On a supply chain project the main deliverable is less a smart contract than a data agreement: which events each partner records, in which standard format, who can see them, and how the shared record answers a regulator's request on time.",
      },
      {
        type: "paragraph",
        text: "The pressure to prove provenance is commercial as well as regulatory. The OECD and EUIPO estimate that counterfeit and pirated goods made up as much as 2.3% of world trade in 2021, about $467 billion ([OECD, May 2025](https://www.oecd.org/en/about/news/press-releases/2025/05/global-trade-in-fake-goods-reached-USD-467-billion-posing-risks-to-consumer-safety-and-compromising-intellectual-property.html)). US rules now ask for records that cross company boundaries: lot-level food traceability, package-level drug tracing, and evidence that inputs were not made with forced labor. A shared ledger is one way to hold those records. It is not the only way, and the fit section below says when another approach is better.",
      },
      {
        type: "heading",
        text: "Where Supply Chain Blockchain Runs Today, and What Shut Down",
      },
      {
        type: "paragraph",
        text: "The table lists named, public examples. Together they show which network models lasted and which did not. Status was checked on 3 December 2026.",
      },
      {
        type: "table",
        headers: ["Network", "What it does", "Status (December 2026)"],
        rows: [
          [
            "Walmart food traceability on IBM Food Trust",
            "Traces fresh produce from store back to farm on a Hyperledger Fabric network. In 2018 Walmart asked leafy green suppliers to trace to the farm by September 2019",
            "Walmart reported that a pilot cut the time to trace mangoes from about seven days to 2.2 seconds ([Walmart, 2018](https://corporate.walmart.com/news/2018/09/24/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens)). IBM still offers Food Trust; the current scope of Walmart's use is not public",
          ],
          [
            "MediLedger product verification (pharma)",
            "Routes product identifier checks between manufacturers and wholesalers, first built for DSCSA saleable returns",
            "NABP acquired the verification system from Chronicled in June 2023 and runs it within its Pulse DSCSA platform ([NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/))",
          ],
          [
            "Tracr (diamonds)",
            "Registers rough diamonds at the mine and follows them through cutting and polishing",
            "More than five million rough diamonds registered at source. GIA agreed in May 2026 to take a 30% stake so Tracr can run as an industry platform ([GIA](https://www.gia.edu/gia-news-press/gia-and-tracr))",
          ],
          [
            "TradeLens (Maersk and IBM)",
            "Shared shipping events and trade documents among carriers, ports, forwarders and customs authorities",
            "Closure announced on 29 November 2022, with the platform planned to go offline by the end of March 2023, after it failed to reach commercial viability ([Maersk](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens))",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Two patterns stand out. Networks last when one party with a clear reason to pay, such as a large retailer, a trade association or the brand owner, carries the cost and sets the data rules. They struggle when competitors are asked to share data on a platform that one of them controls. For a wider ranked list, see our guide to the [best blockchain use cases for supply chain](/listicles/best-blockchain-use-cases-supply-chain).",
      },
      {
        type: "heading",
        text: "Three Failure Modes in Supply Chain Blockchain Projects",
      },
      {
        type: "subheading",
        text: "1. A network that one competitor owns",
      },
      {
        type: "paragraph",
        text: "TradeLens had more than 300 member organizations, including carriers, terminals and customs authorities, yet Maersk said the full global industry collaboration the platform needed was never achieved. Other carriers had little reason to put their operating data on a platform run by a rival. The software worked; the ownership model did not. New networks need neutral governance from the start, written rules on who pays and who can leave, and data in open standards so the records outlive any single platform.",
      },
      {
        type: "subheading",
        text: "2. Bad data, recorded permanently",
      },
      {
        type: "paragraph",
        text: "A ledger proves that a record has not changed since it was written. It does not prove the record was true. A mislabelled lot, a skipped scan or a sensor placed in the wrong part of a trailer is preserved just as faithfully as good data. The controls belong at the point of capture: signed device readings, validation rules before an event is accepted, periodic physical checks, and correction events that add to the history instead of overwriting it. Our [blockchain oracle integration process](/process/blockchain-oracle-integration) covers how external data is brought on-chain.",
      },
      {
        type: "subheading",
        text: "3. Building to a deadline that moved, for a rule that does not require blockchain",
      },
      {
        type: "paragraph",
        text: "The FDA Food Traceability Rule was due on 20 January 2026. Congress then barred enforcement before 20 July 2028, and DSCSA exemptions have been extended in stages. Teams that rushed a ledger to meet the original dates often found their trading partners were not ready to send data. Neither FSMA 204 nor DSCSA names blockchain as a requirement. Both specify the records. The design should start from the record the regulator will ask for, then decide whether a shared ledger adds anything over the exchange the industry already uses.",
      },
      {
        type: "heading",
        text: "Use Cases for Manufacturers, Pharma, Food and Consumer Goods",
      },
      {
        type: "paragraph",
        text: "Each use case lists the mechanism and what changes for operations. Results depend on how many partners record events and how well they capture data, so we model them in the business case instead of promising them here.",
      },
      {
        type: "subheading",
        text: "Food traceability records for FSMA 204",
      },
      {
        type: "paragraph",
        text: "Mechanism: each partner records the Key Data Elements for its Critical Tracking Events (harvesting, cooling, initial packing, first land-based receiving, shipping, receiving and transformation) against a traceability lot code. The ledger holds event fingerprints and lot links, and full records stay in each partner's system. Outcome: the electronic sortable spreadsheet the FDA can request within 24 hours is built from one shared event history instead of emails to suppliers. See [blockchain for food and beverage companies](/service/blockchain-development-food-safety).",
      },
      {
        type: "subheading",
        text: "Drug serialization and verification under DSCSA",
      },
      {
        type: "paragraph",
        text: "Mechanism: verification requests for a product identifier (GTIN, serial number, lot and expiry) are routed to the manufacturer, and the ledger records the response and each change of ownership. Transaction information moves between partners as GS1 EPCIS events. Outcome: faster saleable-return checks and suspect-product investigations with one audit trail across partners. Many trading partners meet DSCSA through EPCIS exchange without a ledger, so we test that option first. See [blockchain for pharmaceutical manufacturers](/service/blockchain-development-pharmaceutical).",
      },
      {
        type: "subheading",
        text: "Forced-labor and origin evidence for UFLPA",
      },
      {
        type: "paragraph",
        text: "Mechanism: suppliers at each tier attach signed documents, such as purchase orders, production records, invoices and transport papers, to the input lots they ship. The ledger links those lots to finished goods and screens every supplier record against the UFLPA Entity List. Outcome: when CBP detains a shipment, the importer can assemble its tracing package from linked records instead of rebuilding it under deadline. A ledger cannot prove that an upstream statement is true, so supplier audits are still needed.",
      },
      {
        type: "subheading",
        text: "Supplier certifications and compliance documents",
      },
      {
        type: "paragraph",
        text: "Mechanism: certifying bodies or suppliers issue certificates, such as organic, food safety or conflict-minerals declarations, as signed verifiable credentials. The ledger stores a fingerprint and a status (valid, expired or revoked). Outcome: procurement checks whether a certificate is genuine and current in one query, and any change to a file after submission is detectable.",
      },
      {
        type: "subheading",
        text: "Purchase order and invoice automation",
      },
      {
        type: "paragraph",
        text: "Mechanism: a smart contract holds the agreed conditions for a purchase order, such as delivery confirmation, quality inspection sign-off and quantity match, and marks the invoice approved for payment when every party has recorded its event. Payment can then be released by the buyer's bank or, where both sides agree, from escrow through a regulated payment partner. Outcome: fewer invoice disputes and faster approvals, because buyer and supplier read the same delivery and inspection record. Payment terms stay a commercial decision; the contract enforces them but does not shorten them by itself.",
      },
      {
        type: "subheading",
        text: "Cold chain condition records",
      },
      {
        type: "paragraph",
        text: "Mechanism: data loggers sign their readings, a gateway records any temperature excursions and a summary per shipment, and raw readings stay off-chain. Outcome: the shipper, carrier and receiver share one condition record for temperature-sensitive drugs and food, which shortens disputes over spoiled goods. Route planning and shipment tracking are logistics work and sit on the logistics page.",
      },
      {
        type: "subheading",
        text: "Product authentication and anti-counterfeiting",
      },
      {
        type: "paragraph",
        text: "Mechanism: each unit gets a serialized identifier on a secure tag or label, and the ledger records manufacture, first sale and custody changes. A scan by a distributor, retailer or consumer checks the serial's status. Outcome: a serial scanned in two places, or sold twice, is flagged. Cheap printed codes can be copied, so the tag technology matters as much as the ledger.",
      },
      {
        type: "subheading",
        text: "Digital product passports for EU exports",
      },
      {
        type: "paragraph",
        text: "Mechanism: material, origin, carbon and repair data for each product model or unit is collected from suppliers and published through a passport identifier, with access levels for the public, repairers and authorities. Outcome: US exporters of EV and industrial batteries can prepare for the EU battery passport, and other product groups for the passports that later ESPR rules will require. A ledger is optional here; the requirement is the data.",
      },
      {
        type: "subheading",
        text: "Recall scoping",
      },
      {
        type: "paragraph",
        text: "Mechanism: transformation events link every input lot to the output lots it went into, so a query can trace forward from a contaminated ingredient or back from a complaint. Outcome: the recall can be limited to the lots actually affected, and the evidence for that scope is shared with partners and regulators.",
      },
      {
        type: "paragraph",
        text: "For a worked example of the pharmaceutical pattern, read our [illustrative DSCSA traceability scenario](/case-studies/case-study-supply-chain-blockchain-pharma). Its figures are examples, not verified client results.",
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain",
      },
      {
        type: "paragraph",
        text: "A supply chain ledger should be small. Partners will not put prices, volumes or supplier lists where competitors can read them, and regulators do not need that data on a ledger. The ledger holds only the facts several parties must agree on.",
      },
      {
        type: "table",
        headers: ["Layer", "On-chain", "Off-chain", "Typical components"],
        rows: [
          [
            "Product identity",
            "Lot or serial identifiers, hashed where needed",
            "Master data, bills of materials, formulations",
            "GS1 GTIN and serialized GTIN, product registry",
          ],
          [
            "Events",
            "Event fingerprint, time, recording party, custody change",
            "Full event payloads, quantities, prices",
            "GS1 EPCIS 2.0 repository, event indexer",
          ],
          [
            "Documents and certificates",
            "Document hash, issuer signature, status",
            "PDFs, audit reports, lab results",
            "Document store, verifiable credentials, status list",
          ],
          [
            "Partner identity and access",
            "Organization identity, role and permissions",
            "Contracts, contacts, onboarding files",
            "Fabric certificate authority or allow-list contract, partner portal",
          ],
          [
            "Sensor data",
            "Signed summaries and excursion alerts",
            "Raw readings",
            "Data loggers, IoT gateway, device keys, oracle",
          ],
          [
            "Integration and reporting",
            "Events emitted for each state change",
            "ERP, WMS and MES records, regulatory reports",
            "APIs, ERP connectors, FDA spreadsheet export",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Three rules shape every design. No personal data goes on an immutable ledger. Commercially sensitive data stays in private channels or off-chain stores, with only a fingerprint shared. And every on-chain record must point to a business document an auditor can open.",
      },
      {
        type: "heading",
        text: "Data Standards and System Integration",
      },
      {
        type: "paragraph",
        text: "Supply chain partners already exchange data, so a ledger has to fit the standards they use. GS1 EPCIS 2.0 is the event standard for what, where, when and why a product moved, with a REST interface and JSON format. GS1 US guidance for DSCSA is built on EPCIS, and GS1 US has published guidance that maps FSMA 204 tracking events to the same model. Building on EPCIS means partners can send the same events they already produce, and the data stays portable if the network changes.",
      },
      {
        type: "paragraph",
        text: "For certificates and supplier attestations, the W3C Verifiable Credentials 2.0 specifications became W3C Recommendations in 2025. They let a certifier sign a credential once and any partner check it without calling the issuer.",
      },
      {
        type: "list",
        items: [
          "SAP integration: $40,000–$100,000, adding 8–16 weeks.",
          "Oracle Fusion integration: $35,000–$90,000, adding 6–14 weeks.",
          "Microsoft Dynamics integration: $30,000–$75,000, adding 6–12 weeks.",
          "Custom ERP or legacy system: $25,000–$80,000, adding 4–12 weeks.",
          "Small suppliers: a web portal or file upload, with no node or wallet to run.",
        ],
      },
      {
        type: "paragraph",
        text: "The integration ranges come from our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). Integration is usually the largest budget risk in a traceability project, so we scope it as its own workstream.",
      },
      {
        type: "heading",
        text: "Choosing a Platform: Permissioned, Public Anchoring or No Ledger",
      },
      {
        type: "paragraph",
        text: "There is no default chain for supply chain work. The choice follows from who the partners are, what must stay private, and whether outsiders such as consumers or customs need to verify records.",
      },
      {
        type: "table",
        headers: ["Option", "Model", "Good fit", "Watch-outs"],
        rows: [
          [
            "Hyperledger Fabric",
            "Permissioned, with channels and private data collections",
            "Consortia of known partners sharing confidential commercial data",
            "Partners must agree who runs nodes. v2.5 is the long-term support line and 3.x adds BFT ordering",
          ],
          [
            "Hyperledger Besu (permissioned)",
            "Permissioned Ethereum client",
            "Networks that want Ethereum tooling, tokens for product units, or later public anchoring",
            "Built-in Tessera privacy is being removed, so privacy is designed at the application layer",
          ],
          [
            "Hedera Consensus Service",
            "Public network with council governance, used for ordered, timestamped messages",
            "Low-cost timestamping of hashed events that outsiders can verify",
            "Message contents are public unless encrypted. Governance sits with the Hedera council",
          ],
          [
            "Ethereum layer 2 anchoring",
            "Public rollup that settles to Ethereum",
            "Periodic anchoring of fingerprints from a private system; consumer-facing verification",
            "Never post raw data. Check each network's sequencer and upgrade controls",
          ],
          [
            "Shared database with signed audit log",
            "Central operator, no blockchain",
            "One trusted party runs the system, or an existing industry network already meets the rule",
            "Partners must trust the operator. Usually cheaper and faster to build",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Many networks combine options: confidential events on a permissioned ledger, with fingerprints anchored to a public chain so third parties can check them. Our [public vs private blockchain comparison for enterprises](/comparison/public-vs-private-blockchain-enterprise) sets out the trade-offs, and [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup) covers the permissioned build.",
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements",
      },
      {
        type: "paragraph",
        text: "This summary is current to 3 December 2026. It is not legal advice. Every engagement includes review by your own regulatory counsel and compliance team.",
      },
      {
        type: "subheading",
        text: "FSMA 204: the FDA Food Traceability Rule",
      },
      {
        type: "paragraph",
        text: "The [Food Traceability Rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods) applies to foods on the FDA's Food Traceability List, such as leafy greens, fresh-cut fruit, shell eggs, finfish and soft cheeses. Covered firms must keep Key Data Elements for each Critical Tracking Event, maintain a written traceability plan, and give the FDA records within 24 hours of a request, including an electronic sortable spreadsheet when needed during an outbreak or recall. The compliance date was 20 January 2026. The FDA proposed a 30-month extension in August 2025, and the funding law enacted on 12 November 2025 ([Public Law 119-37](https://www.congress.gov/119/plaws/publ37/PLAW-119publ37.htm)) bars the FDA from enforcing the rule before 20 July 2028. The rule specifies the records, not the technology used to keep them.",
      },
      {
        type: "subheading",
        text: "DSCSA: drug supply chain security",
      },
      {
        type: "paragraph",
        text: "The Drug Supply Chain Security Act requires interoperable, electronic, package-level tracing of prescription drugs, product verification, and notice to the FDA within 24 hours after a firm determines a product is illegitimate. The enhanced requirements took effect on 27 November 2023 with a one-year stabilization period. FDA exemptions then ended in stages: 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors, and 27 November 2025 for dispensers with 26 or more full-time pharmacists and technicians. Small dispensers are exempt from certain requirements until [27 November 2027](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act).",
      },
      {
        type: "subheading",
        text: "UFLPA and CBP forced-labor enforcement",
      },
      {
        type: "paragraph",
        text: "Since 21 June 2022, the [Uyghur Forced Labor Prevention Act](https://www.cbp.gov/trade/forced-labor/UFLPA) has presumed that goods made wholly or in part in Xinjiang, or by entities on the UFLPA Entity List, are made with forced labor and barred from entry. An importer seeking an exception must show by clear and convincing evidence that no forced labor was involved, and must trace the supply chain and answer CBP requests in full. The Entity List grew sharply in 2026, including 43 additions announced at the end of July, and DHS updated it again on 28 October 2026. Screening has to run against the current list, not a copy taken at onboarding.",
      },
      {
        type: "subheading",
        text: "EU rules that reach US exporters",
      },
      {
        type: "paragraph",
        text: "The EU Deforestation Regulation applies to large and medium operators from [30 December 2026](https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en) and to micro and small operators from 30 June 2027. It covers cattle, cocoa, coffee, oil palm, rubber, soya and wood, and requires geolocation of the plots where they were produced. Under the EU Batteries Regulation, a [battery passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en) is required from 18 February 2027 for EV, light-transport and industrial batteries above 2 kWh. Passports for other product groups will follow through delegated acts under the Ecodesign for Sustainable Products Regulation.",
      },
      {
        type: "table",
        headers: ["Obligation", "Source", "What it changes in the build"],
        rows: [
          [
            "Key Data Elements per Critical Tracking Event; 24-hour records and sortable spreadsheet",
            "FSMA 204 (21 CFR Part 1, Subpart S)",
            "Event schema per tracking event, lot code links, spreadsheet export",
          ],
          [
            "Package-level transaction data, verification, 24-hour illegitimate product notice",
            "DSCSA (FD&C Act section 582)",
            "EPCIS exchange, product identifier verification, investigation workflow",
          ],
          [
            "Tracing to raw materials, entity screening",
            "UFLPA and CBP importer guidance",
            "Multi-tier supplier map, linked documents, Entity List screening on each supplier",
          ],
          [
            "Plot geolocation and due diligence statements",
            "EU Deforestation Regulation",
            "Geolocation fields per lot, link to the due diligence statement reference",
          ],
          [
            "Battery passport data",
            "EU Batteries Regulation (2023/1542)",
            "Passport data model, product identifier, access levels by audience",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "A system that records these data points does not make a company compliant on its own. Compliance depends on the data partners supply and on the company's own procedures, which is why mapping obligations is the first stage of our method.",
      },
      {
        type: "heading",
        text: "The TRACE Delivery Method",
      },
      {
        type: "paragraph",
        text: "TRACE is the five-stage method we use for multi-party supply chain projects. Each stage ends with a named document, so operations, quality, compliance and procurement teams can review the work before the next stage starts.",
      },
      {
        type: "list",
        items: [
          "T: Trading partners and rules (weeks 1–3). We map the partners, the products in scope and the rules that apply, with your counsel. Output: Partner and Obligation Register.",
          "R: Records design and fit (weeks 2–5). We define each event and data element, compare a shared ledger with your existing exchange, and model the cost of the current process. Output: Data Agreement and Fit Assessment, including a written no-go recommendation if a ledger does not pay off.",
          "A: Architecture and governance (weeks 4–8). Platform choice, the on-chain and off-chain split, node ownership, cost sharing and partner exit rules. Output: Solution Architecture and Network Governance Rulebook.",
          "C: Connect and build (weeks 8–20 for a typical pilot). Contracts, ERP and warehouse connectors, the supplier portal and device integration. Output: tested release with an Integration Test Report and a Supplier Onboarding Kit.",
          "E: Evaluate, audit and expand (final 4–6 weeks, then ongoing). Independent contract review where contracts control value or regulated records, penetration testing, and a mock 24-hour regulator request before go-live. Output: Audit Report, Mock Recall Report and Production Runbook.",
        ],
      },
      {
        type: "paragraph",
        text: "Governance work follows our [enterprise blockchain governance process](/process/enterprise-blockchain-governance), and contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so production networks also get monitoring and an incident runbook.",
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges",
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. Scope, the number of partners and integrations, and the regulatory work set the final price. We give a fixed-scope proposal after discovery.",
      },
      {
        type: "table",
        headers: ["Engagement", "Starting from", "Typical timeline"],
        rows: [
          [
            "Traceability assessment and regulatory mapping",
            "$15,000–$30,000, depending on scope",
            "2–4 weeks",
          ],
          [
            "Focused pilot (one product line, a few partners)",
            "$80,000, depending on scope",
            "12–18 weeks",
          ],
          [
            "Supply chain traceability pilot with supplier portal and one ERP",
            "$120,000–$200,000, depending on scope",
            "12–18 weeks after discovery",
          ],
          [
            "Full traceability deployment",
            "$350,000, depending on scope",
            "18–40 weeks, depending on processes and partners",
          ],
          [
            "Consortium network with multi-company governance",
            "$430,000, depending on scope",
            "36–52 weeks",
          ],
          [
            "Running costs after launch",
            "$2,000–$5,000 a month for monitoring, plus $3,000–$10,000 a month for node hosting",
            "Ongoing",
          ],
        ],
      },
      {
        type: "list",
        items: [
          "Number of partners that record events, and who operates and pays for nodes",
          "Integrations: ERP, warehouse, manufacturing execution and labelling systems",
          "Regulatory scope: FSMA 204, DSCSA, UFLPA, EUDR or battery passport data",
          "Data capture: scanning, serialization and IoT device work",
          "Supplier onboarding: number of suppliers, languages and training",
          "Review depth: contract audit, penetration testing and mock regulator requests",
        ],
      },
      {
        type: "paragraph",
        text: "Line-item ranges are in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). Timelines assume completed discovery; skipping specification usually costs more time in development than it saves.",
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit",
      },
      {
        type: "paragraph",
        text: "We recommend against a ledger in these situations, and we say so in the Fit Assessment:",
      },
      {
        type: "list",
        items: [
          "One company controls all the records and its partners accept its reports. A database with an audit log is cheaper and faster.",
          "Your trading partners already exchange the required data through a network that meets the rule, such as EPCIS exchange for DSCSA. A ledger would duplicate it.",
          "Partners will not record events or share running costs. A shared ledger with one writer is an expensive database.",
          "Data capture is unreliable. Fix scanning, labelling and master data first, or the ledger will preserve the errors.",
          "The goal is consumer marketing only. A signed product page behind a QR code can do that without a network.",
          "Records must be erasable on request and cannot be kept off-chain.",
          "Volume and risk are too low to cover integration, onboarding and node costs.",
        ],
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Vendor",
      },
      {
        type: "table",
        headers: ["Area", "Clickmasters", "Typical blockchain vendor"],
        rows: [
          [
            "Regulatory mapping",
            "First stage. Output is a Partner and Obligation Register reviewed with your counsel",
            "Sometimes. Often left to the client",
          ],
          [
            "Fit assessment",
            "Written no-go option, including keeping your existing EPCIS exchange",
            "Rarely. Scope usually starts at the build",
          ],
          [
            "Data standards",
            "GS1 EPCIS 2.0 event model agreed before contracts are written",
            "Custom schemas are common",
          ],
          [
            "Supplier onboarding",
            "Portal, file upload or API; small suppliers do not run nodes",
            "Sometimes assumes every partner runs a node",
          ],
          [
            "Network governance",
            "Rulebook on node ownership, cost sharing, exit and data portability",
            "Often deferred until after the pilot",
          ],
          [
            "Platform choice",
            "Permissioned, public anchoring or no ledger, chosen against written criteria",
            "Often defaults to the chain the team already knows",
          ],
          [
            "ERP integration",
            "Scoped and priced as its own workstream",
            "Sometimes underestimated in the first quote",
          ],
          [
            "Independent review",
            "Independent audit where contracts control value or regulated records, before go-live",
            "Varies",
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal after discovery",
            "Often hourly, with open-ended scope",
          ],
          [
            "Where we are not the right choice",
            "We do not sell a ready-made traceability SaaS. If a packaged network already covers your products and partners, it is usually faster to join it",
            "Packaged platforms start faster but give less control over data and governance",
          ],
        ],
      },
      {
        type: "heading",
        text: "Related Services for Supply Chain Teams",
      },
      {
        type: "list",
        items: [
          "[Blockchain consulting](/service/blockchain-consulting): use-case selection, business cases and partner workshops before any build.",
          "[Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation): questions to ask any traceability vendor, including us.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does blockchain development for supply chain cost?",
        answer: "A traceability assessment with regulatory mapping costs $15,000–$30,000. A focused pilot starts from $80,000, depending on scope, and a supply chain traceability pilot with a supplier portal and one ERP integration typically runs $120,000–$200,000. Full deployments start from $350,000 and multi-company consortium networks from $430,000. ERP integration adds $25,000–$100,000 depending on the system. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for line items.",
      },
      {
        question: "How long does a supply chain blockchain project take?",
        answer: "A focused pilot typically takes 12–18 weeks after a 2–4 week assessment. A full deployment takes 18–40 weeks depending on the number of processes and partners, and a consortium network with shared governance takes 36–52 weeks. The usual source of delay is partner readiness: suppliers need time to map their data and connect, so onboarding is planned in waves.",
      },
      {
        question: "Should we use a permissioned or a public blockchain for traceability?",
        answer: "Use a permissioned ledger such as Hyperledger Fabric when the partners are known companies and the data is commercially sensitive. Use public anchoring, which posts only fingerprints to a public chain, when consumers, customs or other outsiders must verify records without joining the network. Many networks combine the two. If one party is trusted to run the system, a shared database with a signed audit log may be enough.",
      },
      {
        question: "Does FSMA 204 require blockchain?",
        answer: "No. The FDA Food Traceability Rule specifies the records: Key Data Elements for each Critical Tracking Event, a traceability plan, and records to the FDA within 24 hours of a request, including a sortable spreadsheet when needed. It does not require any particular technology. The compliance date was 20 January 2026, but a November 2025 funding law bars the FDA from enforcing the rule before 20 July 2028. A ledger is useful when several partners must contribute to the same lot history.",
      },
      {
        question: "Can blockchain help with DSCSA compliance?",
        answer: "It can, but DSCSA does not require it. The law requires interoperable, electronic, package-level tracing, product verification and 24-hour notice of illegitimate products. Most trading partners exchange this data as GS1 EPCIS events. A ledger adds value for shared verification and investigation records across partners, which is how MediLedger began. FDA exemptions for manufacturers, wholesalers and larger dispensers ended in 2025, and small dispensers are exempt from certain requirements until 27 November 2027.",
      },
      {
        question: "Do all our suppliers need to run blockchain nodes?",
        answer: "No. Most suppliers send data through a web portal, a file upload or an API, and never handle a node, wallet or token. Nodes are usually run by the brand owner and a few large partners, or hosted by the network operator. The governance rulebook sets who runs nodes, who pays, and what happens to a supplier's data if it leaves the network.",
      },
      {
        question: "How does a supply chain blockchain connect to our ERP?",
        answer: "Through an integration layer, not by replacing the ERP. Events from SAP, Oracle, Microsoft Dynamics or warehouse systems are mapped to GS1 EPCIS events and written to the ledger, and ledger events are indexed back into your reporting. Our cost guide prices SAP integration at $40,000–$100,000, adding 8–16 weeks, and Oracle Fusion at $35,000–$90,000, adding 6–14 weeks. The ERP stays your system of record for operations.",
      },
      {
        question: "Can blockchain stop counterfeit products?",
        answer: "It makes counterfeits easier to detect, not impossible to make. Each unit gets a serialized identifier, and the ledger records manufacture, first sale and custody changes, so a serial scanned in two places or sold twice is flagged. Printed codes can be copied, so high-value goods need secure tags such as NFC chips with cryptographic keys. The OECD and EUIPO put counterfeit and pirated goods at up to 2.3% of world trade in 2021.",
      },
      {
        question: "How do you make sure data entered on the blockchain is accurate?",
        answer: "A ledger only proves a record has not changed since it was written, so accuracy is controlled at capture. We use signed readings from data loggers, validation rules before an event is accepted, scanner and label checks, and periodic physical audits. Errors are fixed with correction events that keep the original visible. Our [blockchain oracle integration process](/process/blockchain-oracle-integration) describes how external data is checked before it reaches the ledger.",
      },
      {
        question: "What happened to TradeLens, and what does it mean for new projects?",
        answer: "Maersk and IBM announced on 29 November 2022 that they would close TradeLens, with the platform planned to go offline by the end of March 2023. Maersk said it had not reached commercial viability or the full industry collaboration it needed. The lesson for new networks is to agree neutral governance, cost sharing and exit rules before building, and to keep data in open standards such as EPCIS so it outlives the platform.",
      },
      {
        question: "Can blockchain help with UFLPA forced-labor compliance?",
        answer: "It can help organize the evidence. Under the UFLPA, goods linked to Xinjiang or to listed entities are presumed barred, and importers must show by clear and convincing evidence that no forced labor was involved. A traceability ledger links supplier documents at each tier to finished goods and screens suppliers against the current Entity List. It cannot prove that a supplier's statement is true, so audits and counsel review remain essential.",
      },
      {
        question: "Do you also handle logistics, agriculture and retail projects?",
        answer: "Yes, on separate pages. Shipment tracking, freight documents and carrier compliance are covered under [blockchain development for logistics](/industries/blockchain-development-logistics). Farm records and crop programs are under agriculture, and loyalty and payments under retail. This page covers multi-party traceability and provenance for manufacturers, pharma, food and consumer goods. If you are unsure which applies, [contact our team](/contact) and we will route the request.",
      },
    ],
    cta: {
      title: "Discuss Your Supply Chain Traceability Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your partners, products and the rules that apply, 2) we run a fit assessment against your existing data exchange, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Traceability Assessment",
    },
  },
  {
    id: 3,
    slug: "blockchain-development-healthcare",
    title: "Blockchain Development for Healthcare — Consent, Data Exchange, Clinical Trials and Pharma Records with PHI Kept Off-Chain",
    excerpt: "Blockchain development for healthcare: consent registries, access audit trails and clinical trial records, with PHI kept off-chain and HIPAA and Part 11 mapped.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "25 min read",
    image: "/assets/healthcare-industry.svg",
    hero: {
      badge: "HEALTHCARE",
      title: "Blockchain Development for Healthcare: Consent, Records and Trials",
      description: "We design and build permissioned ledgers for health systems, payers, research sponsors and pharmaceutical companies. Protected health information stays in your own systems; the ledger records consent, access and record-integrity events that several organizations need to agree on. HIPAA, FDA and state privacy rules are mapped before any code is written.",
    },
    credibility: [
      "Building blockchain systems since 2014",
      "PHI kept off-chain by design",
      "HIPAA, Part 11 and TEFCA mapping",
      "Independent review before go-live",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for healthcare is the design and engineering of a shared, permissioned ledger that lets hospitals, payers, research sponsors and pharmaceutical companies agree on consent, access and record-integrity events without pooling patient data in one database. Protected health information stays in each organization's own systems. The ledger holds identifiers, permissions and tamper-evident fingerprints.",
      },
      {
        type: "heading",
        text: "What Blockchain Development for Healthcare Covers",
      },
      {
        type: "paragraph",
        text: "This page is for organizations that exchange health data or regulated records with other organizations they do not control: health systems and hospital networks, health information exchanges, payers, contract research organizations and trial sponsors, pharmaceutical manufacturers and distributors, and digital health companies that hold consumer health data. Inside one organization, a well-run database with an audit log is usually enough. The problem a ledger can address is narrower: several independent parties need the same answer to questions such as who consented to what, who accessed which record, and whether a trial record has changed since it was signed.",
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 and has delivered 1,000+ projects across industries. On a healthcare project the first deliverable is a data boundary, not a smart contract: a written map of which data is protected health information (PHI), which systems hold it, and which small set of non-identifying facts the participants will share on a ledger. Everything else on this page follows from that boundary.",
      },
      {
        type: "paragraph",
        text: "The pressure behind these projects is real. The February 2024 ransomware attack on Change Healthcare affected about 192.7 million people, the largest health data breach reported to HHS ([TechTarget, August 2025](https://www.techtarget.com/healthtechsecurity/news/366628716/Change-Healthcare-data-breach-victim-count-rises-to-193-million)). IBM's 2025 Cost of a Data Breach study found that healthcare breaches averaged $7.42 million and remained the most expensive of any industry it studied ([IBM, July 2025](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls)). A ledger does not prevent breaches of the systems that hold PHI. What it can do is remove the need for one organization to hold everyone's consent and access records, and make tampering with shared records detectable.",
      },
      {
        type: "heading",
        text: "Where Healthcare Blockchain Runs Today, and What Stalled",
      },
      {
        type: "paragraph",
        text: "Healthcare has more blockchain pilots than production networks. The table lists named, public examples and their status as of December 2026. Read it as a record of which patterns lasted, not as an endorsement of any vendor.",
      },
      {
        type: "table",
        headers: ["Network or project", "What it does", "Status (December 2026)"],
        rows: [
          [
            "MediLedger (Chronicled)",
            "Shared contract, chargeback and pricing-eligibility records between pharmaceutical manufacturers, wholesalers and group purchasing organizations",
            "Running. Chronicled still markets the contracts and chargebacks network. Its DSCSA product verification service was [acquired by NABP](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/) in June 2023",
          ],
          [
            "Avaneer Health",
            "Payer and provider network for administrative data, launched with a $50 million seed round in January 2022 and described then as built on blockchain and FHIR",
            "Running. Its [Coverage Direct product](https://www.prnewswire.com/news-releases/avaneer-health-announces-the-launch-of-its-coverage-direct-solution-302152146.html) launched in May 2024 with Cleveland Clinic as the first provider pilot. Launch materials describe a decentralized network and no longer mention blockchain",
          ],
          [
            "Estonia e-Health with Guardtime KSI",
            "Fingerprints of health records and system access logs, so any alteration is detectable. Records stay in conventional databases",
            "Still described as deployed by [e-Estonia](https://e-estonia.com/solutions/cyber-security/ksi-blockchain/)",
          ],
          [
            "Synaptic Health Alliance",
            "Provider directory data shared between payers and data suppliers, started as a pilot by Humana, MultiPlan, Optum, Quest and UnitedHealthcare",
            "Pilot from 2018; expansion announced in 2022. The website remains, but we found no public updates since 2022",
          ],
          [
            "Change Healthcare Intelligent Healthcare Network",
            "Claims status tracking on Hyperledger Fabric, announced as generally available in January 2018",
            "No public updates since 2019. Change Healthcare became part of Optum in October 2022. Current status not public",
          ],
          [
            "ProCredEx and Hashed Health",
            "A professional credentials exchange launched in 2018 by Hashed Health, a healthcare blockchain studio",
            "Pivoted. ProCredEx now markets credentialing for medical transport companies, and Hashed Health describes itself as a venture studio. Neither leads with blockchain",
          ],
          [
            "Akiri",
            "Health data network-as-a-service spun out of the AMA-backed Health2047 in 2018",
            "Closed. The website was taken down and the domain was listed for sale by April 2023",
          ],
          [
            "FDA DSCSA Pilot Project Program",
            "20 industry pilots from 2019 to 2020, several of them on blockchain, testing package-level drug tracing",
            "Completed; [final report May 2023](https://www.fda.gov/media/168307/download). One pilot concluded that blockchain may not be the best solution and switched to existing technology. FDA endorses no technology",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Two patterns stand out. The networks still running sit on a workflow that moves money or removes a cost someone already pays for, such as pharmaceutical chargebacks or insurance coverage checks. And the ones that lasted stopped selling the ledger: participants buy the outcome, and the blockchain becomes an implementation detail. Networks built around patient-held records or general data sharing have mostly stalled.",
      },
      {
        type: "heading",
        text: "Three Failure Modes in Healthcare Blockchain Projects",
      },
      {
        type: "subheading",
        text: "1. Putting PHI, or fingerprints that reveal it, on the ledger",
      },
      {
        type: "paragraph",
        text: "A ledger is copied to every node and cannot be edited. If PHI is written to it, every organization that runs a node holds PHI and becomes a business associate, the data cannot be disposed of when retention ends, and a leak cannot be contained. Hashing is not a fix on its own. A plain hash of a small value, such as a date of birth plus a medical record number, can be reversed by trying every combination. Prevention: PHI stays in the covered entity's systems, patients are referenced on the ledger by a network-specific pseudonymous identifier, and record fingerprints use a keyed hash whose key never leaves the record holder. Destroying the key makes the fingerprint meaningless.",
      },
      {
        type: "subheading",
        text: "2. A network that no one pays to run",
      },
      {
        type: "paragraph",
        text: "Healthcare consortia are easy to announce and hard to fund. Synaptic Health Alliance, ProCredEx, Akiri and Hashed Health each began with credible partners, and each either went quiet or moved away from blockchain. The common gap was a business model: shared infrastructure needs someone who pays for nodes, support and onboarding after the pilot money runs out. Prevention: before any build, write down who pays for what, how a member leaves with its data, and which existing cost the network replaces. MediLedger and Avaneer lasted because they attached to a cost that pharmaceutical companies and payers already carry.",
      },
      {
        type: "subheading",
        text: "3. Mistaking a ledger for interoperability or compliance",
      },
      {
        type: "paragraph",
        text: "A ledger does not map one EHR's data to another's, does not make a system compliant with FDA 21 CFR Part 11, and does not satisfy the information blocking rules. An earlier version of this page said that Part 11 requirements were met by a blockchain's audit trail. That was wrong: Part 11 also requires system validation, access and authority checks, signature controls and written procedures. Exchange standards already exist, including HL7 FHIR, the United States Core Data for Interoperability (USCDI) and TEFCA. Prevention: use those standards for the data, use the ledger only for the shared facts they do not cover, and map each regulatory control to the component that meets it.",
      },
      {
        type: "heading",
        text: "Use Cases for Health Systems, Payers, Research Sponsors and Pharma",
      },
      {
        type: "paragraph",
        text: "Each use case lists the mechanism and what changes for operations. Results depend on how many participants record events and on the quality of the source data, so we estimate outcomes in the fit assessment rather than promise them here.",
      },
      {
        type: "subheading",
        text: "Patient consent registry and record locator",
      },
      {
        type: "paragraph",
        text: "Mechanism: each organization records a patient's consent decisions as entries on a permissioned ledger: who may access which categories of record, for which purpose, and until when. The entry holds a pseudonymous patient identifier, scope codes and a version, while the signed consent form stays with the organization that collected it. A record locator lists which member holds records for that identifier, and the records themselves are retrieved over FHIR APIs from the holder's own systems. Outcome: every member checks the same, current consent state before releasing data, and revocations take effect across the network at once. This suits consents that HIPAA alone does not settle, such as substance use disorder records under 42 CFR Part 2 and state-law consents for sensitive data. Our page on [healthcare data exchange blockchain](/service/healthcare-data-exchange-blockchain) covers how a consent layer sits beside TEFCA exchange.",
      },
      {
        type: "subheading",
        text: "Cross-organization access audit trails",
      },
      {
        type: "paragraph",
        text: "Mechanism: each member's systems write an access event, recording who accessed a record, from which organization, for what purpose and when, to its own audit log. A fingerprint of each batch of events is anchored on the shared ledger. Outcome: a hospital, an HIE or a patient advocate can check that the access history they are shown is complete and unaltered, which supports the HIPAA Security Rule's audit control and integrity standards. This is the pattern Estonia uses with Guardtime KSI, and it does not require putting the log itself on a ledger.",
      },
      {
        type: "subheading",
        text: "Clinical trial data integrity",
      },
      {
        type: "paragraph",
        text: "Mechanism: the sponsor, the contract research organization, the sites and, where agreed, an independent auditor each run a node. Fingerprints of the protocol, the statistical analysis plan, consent form versions and each change to case report form data are recorded with a time and the signer's identity. The data stays in the electronic data capture system. Outcome: anyone can show that a document existed in a given form at a given time and that later changes were recorded, which makes undisclosed changes detectable. The problem is real: a 2019 study of 67 trials in five major journals found that 58, or 87%, misreported their pre-specified outcomes ([Goldacre et al., Trials, 2019](https://pubmed.ncbi.nlm.nih.gov/30760329/)). A ledger does not stop anyone changing a plan; it makes the change visible. Our [illustrative clinical trial case study](/case-studies/case-study-clinical-trial-blockchain) shows the pattern; its figures are examples, not verified client results.",
      },
      {
        type: "subheading",
        text: "Provider credentialing and directory data",
      },
      {
        type: "paragraph",
        text: "Mechanism: licensing boards, schools and certifying bodies issue signed, verifiable credentials for licenses, board certifications and training, and the ledger records each credential's status (valid, expired or revoked). Payers that share a provider directory record each update with its source and date. Outcome: a credential verified once can be checked by the next hospital or plan in one query, and directory changes carry an audit trail. The No Surprises Act requires health plans to verify provider directory information at least every 90 days, which keeps this use case relevant. The history is a warning, though: both Synaptic and ProCredEx built on it and stalled, so funding and issuer participation decide the outcome.",
      },
      {
        type: "subheading",
        text: "Claims and prior authorization status",
      },
      {
        type: "paragraph",
        text: "Mechanism: a payer and a provider share status events for a claim or prior authorization request: submitted, pended for information, approved or denied, with the reason code. Smart contracts apply only deterministic rules both sides have agreed, such as whether a required document is attached or a decision deadline has passed. Clinical judgment and claim adjudication stay with the payer's own systems and staff. Outcome: both sides see the same status and timestamps, which reduces calls and resubmissions. CMS's [Interoperability and Prior Authorization rule](https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f) set decision deadlines from 1 January 2026, generally 72 hours for expedited and 7 days for standard requests, and requires impacted payers to offer a Prior Authorization API from 1 January 2027, so status data is becoming more structured either way. The 2025 CAQH Index estimates that a further $18.7 billion a year could be saved by automating medical administrative transactions ([CAQH, February 2026](https://index.caqh.org/hubfs/2025-26_Index_Dashboard/AskTheIndex_KnowledgeBase/2025%20CAQH%20Index%20Report%20Executive%20Report.pdf)). Most of that comes from standard electronic transactions, not from blockchain. Insurer-side products such as parametric cover are covered on our page on [blockchain development for insurance](/industries/blockchain-development-insurance).",
      },
      {
        type: "subheading",
        text: "Pharmaceutical contracts, chargebacks and pricing eligibility",
      },
      {
        type: "paragraph",
        text: "Mechanism: manufacturers, wholesalers and group purchasing organizations record contract terms, customer eligibility and chargeback claims on a shared ledger, so each party validates a chargeback against the same contract version. Outcome: fewer disputed and rejected chargebacks, because the parties stop reconciling separate copies of the same contract. MediLedger runs this pattern in production today, which makes it one of the better-evidenced healthcare uses of a ledger.",
      },
      {
        type: "subheading",
        text: "Drug supply chain records under DSCSA",
      },
      {
        type: "paragraph",
        text: "Mechanism: product identifiers, verification responses and changes of ownership for prescription drug packages are exchanged between trading partners, with a ledger as one option for the shared record. DSCSA requires interoperable, electronic tracing at package level, not blockchain, and many partners meet it through GS1 EPCIS exchange without a ledger. We cover DSCSA dates, verification and recall scoping on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain), so they are not repeated here.",
      },
      {
        type: "subheading",
        text: "Medical device and manufacturing quality records",
      },
      {
        type: "paragraph",
        text: "Mechanism: device identifiers, lot records, batch release decisions and quality certificates are fingerprinted and shared with distributors, contract manufacturers or notified parties. Outcome: a partner can confirm that a batch record or certificate has not changed since release. See [blockchain for medical device manufacturers](/service/blockchain-medical-device-manufacturer) and [blockchain for pharmaceutical manufacturers](/service/blockchain-development-pharmaceutical) for the manufacturing detail.",
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain",
      },
      {
        type: "paragraph",
        text: "A healthcare ledger should hold as little as possible. Clinical data, demographics and documents stay in the systems your health information management team already governs. The ledger holds only the facts the participants must agree on, in a form that does not identify a patient to someone without access to your systems.",
      },
      {
        type: "table",
        headers: ["Layer", "On-chain", "Off-chain", "Typical components"],
        rows: [
          [
            "Identity",
            "Member organization identities and roles; a network-specific pseudonymous patient identifier",
            "Names, dates of birth, medical record numbers, SSNs, addresses",
            "Fabric certificate authority or allow-list contract, master patient index, identity proofing service",
          ],
          [
            "Consent",
            "Consent ID, scope codes, purpose, status, version, expiry",
            "Signed consent forms, Part 2 consent documents, notes",
            "FHIR Consent resources, consent management service",
          ],
          [
            "Clinical records",
            "Record locator entry and a keyed fingerprint of the record version",
            "The records themselves: FHIR resources, documents, images",
            "EHR, FHIR server, HIE or QHIN connection, encrypted object store",
          ],
          [
            "Access events",
            "Fingerprint of each batch of access events, accessing organization, purpose of use, time",
            "Full access logs with user detail",
            "Audit service, SIEM, log anchoring job",
          ],
          [
            "Trial records",
            "Fingerprints of protocol, analysis plan, consent versions and data change events; signer identity",
            "Case report form data, source documents, trial master file",
            "EDC system, eTMF, electronic signature service",
          ],
          [
            "Integration",
            "An event for every agreed state change",
            "EHR, practice management, claims and ERP records",
            "FHIR R4 APIs, HL7 v2 interface engine, X12 transactions, event gateway",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Three rules shape every design. No PHI goes on the ledger, and that includes plain hashes of PHI that could be guessed. Every on-chain entry points to a record that your health information management team can produce on request. And access to the ledger itself is limited to members under written agreements, because even pseudonymous activity patterns can reveal sensitive facts about a patient.",
      },
      {
        type: "subheading",
        text: "How immutability fits HIPAA's right to amend",
      },
      {
        type: "paragraph",
        text: "HIPAA gives individuals a right to request an amendment to their records. A covered entity must act within 60 days, with one 30-day extension, and makes an accepted amendment by identifying the affected records and appending the amendment or linking to it ([45 CFR 164.526](https://www.law.cornell.edu/cfr/text/45/164.526)). That is append-only by design, so an amendment fits a ledger when the ledger holds only pointers and fingerprints: the record holder updates the record, and the ledger gets a new version entry. The real conflicts arise when PHI itself is on-chain. It cannot be disposed of when retention ends, it cannot be removed after a mistaken disclosure, and state laws such as Washington's My Health My Data Act give consumers a right to deletion that extends to archives and backups. Keeping PHI off-chain avoids all three.",
      },
      {
        type: "heading",
        text: "Data Standards and EHR Integration",
      },
      {
        type: "paragraph",
        text: "Health data already moves through established standards, and a ledger has to fit them. We design around HL7 FHIR R4 APIs, which certified EHRs expose under ONC certification rules, and use the FHIR Consent, Provenance and AuditEvent resources where they apply. Older interfaces use HL7 v2 messages through an interface engine. Claims and eligibility data use X12 transactions, and prior authorization is moving to FHIR-based APIs under CMS rules.",
      },
      {
        type: "list",
        items: [
          "EHR connection: FHIR APIs where the EHR vendor supports them, or an interface engine for HL7 v2 feeds. EHR vendor programs, app approval and interface fees vary by vendor and are scoped in discovery.",
          "Identity matching: a master patient index or the HIE's matching service links local records to the network's pseudonymous identifier. Poor matching is a common cause of wrong-patient errors, so we test it early.",
          "Exchange networks: where members already exchange records through an HIE or a TEFCA QHIN, the ledger adds consent and audit facts and does not duplicate document exchange.",
          "Clinical trial systems: EDC, eTMF and e-consent platforms send change events through an API or export to the anchoring service.",
          "Security operations: ledger nodes, keys and gateways are monitored in the same SIEM and incident process as your other systems holding PHI.",
        ],
      },
      {
        type: "paragraph",
        text: "Custom integration with legacy systems typically costs $25,000–$80,000 per system on our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). It is priced as its own workstream because integration, not the ledger, is where most healthcare projects overrun.",
      },
      {
        type: "heading",
        text: "Choosing a Platform: Permissioned, Public Anchoring or No Ledger",
      },
      {
        type: "paragraph",
        text: "There is no default chain for healthcare. The choice follows from who the participants are, what must stay private, and who outside the network needs to verify anything.",
      },
      {
        type: "table",
        headers: ["Option", "Model", "Good fit", "Watch-outs"],
        rows: [
          [
            "Hyperledger Fabric",
            "Permissioned; known members; channels and private data collections",
            "Consent registries, access audit and trial networks among named organizations. Private data can be purged from peers, although its hash stays on the channel ledger",
            "Members must agree who runs and pays for nodes. Fewer developers than EVM chains. See our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)",
          ],
          [
            "Hyperledger Besu (permissioned)",
            "Permissioned Ethereum-compatible network",
            "Teams that want Solidity tooling and an option to anchor to public Ethereum later",
            "Confidential data must live off-chain; check privacy features against the current release before relying on them",
          ],
          [
            "Public chain anchoring",
            "Fingerprints posted to a public network",
            "Proving that a trial protocol or document existed at a given time, to anyone, without joining a network",
            "Never post PHI or guessable hashes. Public records are permanent and visible to everyone",
          ],
          [
            "No ledger",
            "Database with a signed, append-only audit log, or an existing HIE or TEFCA connection",
            "One trusted operator, or an exchange that already covers the need",
            "Participants must trust the operator. Usually cheaper and faster, and often the right answer",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "We compare these options against written criteria in the fit assessment. For a broader comparison see [public vs private blockchain for enterprises](/comparison/public-vs-private-blockchain-enterprise).",
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements",
      },
      {
        type: "paragraph",
        text: "This summary is current to 3 December 2026. It is not legal advice. Every engagement maps the rules that apply with your privacy officer and counsel, and no software makes an organization compliant on its own.",
      },
      {
        type: "subheading",
        text: "HIPAA Privacy and Security Rules",
      },
      {
        type: "paragraph",
        text: "The HIPAA Security Rule's technical safeguards require audit controls, integrity protections, person or entity authentication and, as an addressable specification, encryption of electronic PHI ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)). A ledger can support the audit and integrity controls. It does not replace the risk analysis, access management and contingency planning the rule also requires. Any organization that stores PHI for a covered entity is a business associate, even if the data is encrypted and it holds no key, according to HHS's guidance on [cloud services](https://www.hhs.gov/hipaa/for-professionals/faq/2076/if-a-csp-stores-only-encrypted-ephi-and-does-not-have-a-decryption-key-is-it-a-hipaa-business-associate/index.html). A ledger that holds encrypted PHI would therefore make every node operator a business associate, which is one more reason to keep PHI off it.",
      },
      {
        type: "paragraph",
        text: "Two rule changes are in progress. HHS proposed a major update to the Security Rule in January 2025, including mandatory encryption and multi-factor authentication; in 2026 it moved the rule to its long-term agenda with a target of July 2027, so the current rule still applies ([HIPAA Journal](https://www.hipaajournal.com/hipaa-security-rule-update/)). Separately, HHS published a final Privacy Rule update on 19 November 2026 that shortens the right-of-access response time to 15 calendar days, with one 30-day extension, from a compliance date of 19 July 2027 ([DLA Piper summary](https://www.dlapiper.com/en/insights/publications/2026/11/hhs-finalizes-hipaa-privacy-rule-changes-to-right-of-access-key-points)). A federal court vacated most of the 2024 reproductive health privacy rule in June 2025, while the 42 CFR Part 2 rule for substance use disorder records stands, with compliance required from 16 February 2026.",
      },
      {
        type: "subheading",
        text: "Cures Act information blocking, HTI rules and TEFCA",
      },
      {
        type: "paragraph",
        text: "Under the 21st Century Cures Act, health care providers, certified health IT developers and health information networks or exchanges must not interfere with access, exchange or use of electronic health information except as the rules allow ([45 CFR Part 171](https://www.healthit.gov/informationblocking)). Developers and networks have faced civil money penalties of up to $1 million per violation since 1 September 2023, and HHS announced stepped-up enforcement in September 2025. A consortium that controls exchange between members may itself be a health information network under these rules, and consent logic must not withhold data beyond what law and patient choice permit. ASTP/ONC's HTI rules update certification and information blocking requirements; HTI-5, finalized in October 2026, narrowed certification criteria and deferred its proposed information blocking changes.",
      },
      {
        type: "paragraph",
        text: "TEFCA, the federal framework for nationwide exchange, went live on 12 December 2023 with five Qualified Health Information Networks (QHINs). ASTP/ONC now lists 11 QHINs and reports that 464 million documents had been exchanged by the end of 2025 ([ASTP/ONC](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/)). TEFCA does not require or use blockchain. A ledger can complement it with shared consent or audit facts, but should not duplicate QHIN exchange.",
      },
      {
        type: "subheading",
        text: "FDA: 21 CFR Part 11 and DSCSA",
      },
      {
        type: "paragraph",
        text: "Part 11 sets the controls for electronic records and signatures in FDA-regulated work, including system validation, secure computer-generated time-stamped audit trails, authority checks and signature controls ([21 CFR 11.10](https://www.law.cornell.edu/cfr/text/21/11.10)). FDA's [October 2024 guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electronic-systems-electronic-records-and-electronic-signatures-clinical-investigations-questions) explains how Part 11 applies in clinical investigations, and FDA does not pre-certify systems. ICH E6(R3), adopted by FDA as final guidance in September 2025, adds risk-based expectations for trial data governance. A ledger can supply part of the audit trail. Validation, procedures and training remain your responsibility. DSCSA dates and requirements are covered on our [supply chain page](/industries/blockchain-development-supply-chain).",
      },
      {
        type: "subheading",
        text: "State health privacy laws and non-HIPAA health data",
      },
      {
        type: "paragraph",
        text: "Washington's [My Health My Data Act](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy) has applied since 31 March 2024 (30 June 2024 for small businesses) to consumer health data outside HIPAA. It requires consent to collect and share that data, gives consumers a right to deletion that reaches archived and backup systems, and is enforceable through private lawsuits; the first class action was filed against Amazon in February 2025. Digital health apps outside HIPAA also fall under the FTC's Health Breach Notification Rule, as amended from 29 July 2024. For these companies, any immutable store of consumer health data is a direct legal risk.",
      },
      {
        type: "table",
        headers: ["Obligation", "Source", "What it changes in the build"],
        rows: [
          [
            "Audit controls, integrity, authentication, encryption",
            "HIPAA Security Rule (45 CFR 164.312)",
            "Access event anchoring, keyed fingerprints, node and user authentication, encrypted off-chain stores",
          ],
          [
            "Business associate agreements",
            "HIPAA (45 CFR 164.502(e), 164.504(e))",
            "No PHI on nodes; BAAs for any party that stores or processes PHI off-chain",
          ],
          [
            "Right of access and right to amend",
            "HIPAA Privacy Rule (45 CFR 164.524, 164.526)",
            "Records produced from source systems; amendments recorded as new versions with links",
          ],
          [
            "Part 2 consent and redisclosure limits",
            "42 CFR Part 2",
            "Consent scope codes for substance use disorder records; segmented data flags",
          ],
          [
            "No interference with access and exchange",
            "Cures Act information blocking (45 CFR Part 171)",
            "Consent logic reviewed against exceptions; response time monitoring",
          ],
          [
            "Validated systems, audit trails, e-signatures",
            "FDA 21 CFR Part 11",
            "Validation package, signature binding, audit trail review procedures",
          ],
          [
            "Consent and deletion for consumer health data",
            "Washington My Health My Data Act; other state laws",
            "No consumer health data on-chain; deletion workflow across stores",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "A system that records these data points does not make an organization compliant. Compliance depends on your policies, training and risk analysis, which is why mapping obligations is the first stage of our method.",
      },
      {
        type: "heading",
        text: "The PULSE Delivery Method",
      },
      {
        type: "paragraph",
        text: "PULSE is the five-stage method we use for healthcare blockchain projects. Each stage ends with a named document, so your privacy, security, clinical and compliance teams can review the work before the next stage starts.",
      },
      {
        type: "list",
        items: [
          "P: PHI boundary and obligations (weeks 1–3). We map data flows, identify PHI and consumer health data, and list the HIPAA, Part 2, FDA, information blocking and state rules that apply, with your privacy officer and counsel. Output: Data Boundary Map and Obligation Register.",
          "U: Use-case fit (weeks 2–5). We compare a shared ledger with a database, an HIE or TEFCA connection, and your existing systems, and model the cost of the current process. Output: Fit Assessment, including a written no-go recommendation if a ledger does not pay off.",
          "L: Ledger architecture and governance (weeks 4–8). Platform choice, the on-chain and off-chain split, key management, node ownership, cost sharing, member exit rules and BAA requirements. Output: Solution Architecture and Network Governance Rulebook.",
          "S: Systems integration and build (weeks 8–20 for a typical pilot). Contracts, FHIR and interface engine connections, identity matching, the consent or audit service and the member portal. Output: tested release with an Integration Test Report and validation documentation where Part 11 applies.",
          "E: Evaluate, audit and go live (final 4–6 weeks, then ongoing). Independent smart contract review, penetration testing, a privacy review of everything written on-chain, and a mock access request and amendment before go-live. Output: Audit Report, Privacy Review and Production Runbook.",
        ],
      },
      {
        type: "paragraph",
        text: "Governance work follows our [enterprise blockchain governance process](/process/enterprise-blockchain-governance), and contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so production networks also get monitoring and an incident runbook tied to your breach response plan.",
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges",
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. Scope, the number of participating organizations and integrations, and validation work set the final price. We give a fixed-scope proposal after discovery.",
      },
      {
        type: "table",
        headers: ["Engagement", "Starting from", "Typical timeline"],
        rows: [
          [
            "Healthcare blockchain assessment with PHI boundary and regulatory mapping",
            "$15,000–$30,000, depending on scope",
            "2–4 weeks",
          ],
          [
            "Focused pilot (one workflow, such as a consent registry or audit anchoring, a few members)",
            "$80,000, depending on scope",
            "12–18 weeks",
          ],
          [
            "Full implementation of one workflow with EHR or EDC integration",
            "$185,000, depending on scope",
            "18–28 weeks",
          ],
          [
            "Multi-organization network with shared governance",
            "$430,000, depending on scope",
            "36–52 weeks",
          ],
          [
            "Running costs after launch",
            "$2,000–$5,000 a month for monitoring, plus $3,000–$10,000 a month for node hosting",
            "Ongoing",
          ],
        ],
      },
      {
        type: "list",
        items: [
          "Number of member organizations and who operates and pays for nodes",
          "Integrations: EHR, HIE or QHIN connection, EDC and eTMF, claims and practice management systems",
          "Regulatory scope: HIPAA, Part 2, Part 11 validation, information blocking and state privacy law",
          "Identity work: patient matching, identity proofing and credential issuers",
          "Key management and security operations: HSMs or cloud key services, monitoring and incident response",
          "Review depth: contract audit, penetration testing, privacy review and validation documentation",
        ],
      },
      {
        type: "paragraph",
        text: "Line-item ranges are in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost). Timelines assume completed discovery and specification; skipping specification usually costs about twice the specification time in development delays.",
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit",
      },
      {
        type: "paragraph",
        text: "We recommend against a ledger in these situations, and we say so in the Fit Assessment:",
      },
      {
        type: "list",
        items: [
          "One organization holds the records and the others accept its reports. A database with a signed audit log is cheaper and faster.",
          "Your members already exchange records through an HIE or a TEFCA QHIN that meets the need. A ledger would duplicate it.",
          "The plan requires storing PHI or consumer health data on-chain. We will not build that.",
          "The real problem is data quality, patient matching or EHR mapping. A ledger records the errors faithfully; fix the data first.",
          "No member will fund nodes, support and onboarding after the pilot. The network will stall, as several healthcare consortia have.",
          "The goal is a patient-facing token or health data marketplace without a clear legal basis for selling or sharing the data.",
          "Volume and risk are too low to cover integration, validation and running costs.",
        ],
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Vendor",
      },
      {
        type: "table",
        headers: ["Area", "Clickmasters", "Typical blockchain vendor"],
        rows: [
          [
            "PHI boundary",
            "First stage. Written Data Boundary Map reviewed with your privacy officer before design",
            "Sometimes. PHI handling is often decided during the build",
          ],
          [
            "Fit assessment",
            "Written no-go option, including keeping your HIE or TEFCA exchange",
            "Rarely. Scope usually starts at the build",
          ],
          [
            "Data standards",
            "FHIR R4, HL7 v2 and X12 integration planned with the ledger design",
            "Custom data models are common",
          ],
          [
            "Compliance claims",
            "We map controls to HIPAA, Part 11 and state rules and do not call a system compliant",
            "Often markets platforms as HIPAA compliant",
          ],
          [
            "Business associate exposure",
            "Nodes hold no PHI, so node operators do not need access to patient data",
            "Sometimes stores encrypted PHI on-chain",
          ],
          [
            "Network governance",
            "Rulebook on node ownership, cost sharing, member exit and data return",
            "Often deferred until after the pilot",
          ],
          [
            "Platform choice",
            "Permissioned, public anchoring or no ledger, chosen against written criteria",
            "Often defaults to the chain the team already knows",
          ],
          [
            "Independent review",
            "Independent contract review, penetration testing and an on-chain privacy review before go-live",
            "Varies",
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal after discovery",
            "Often hourly, with open-ended scope",
          ],
          [
            "Where we are not the right choice",
            "We do not sell a ready-made EHR, HIE or credentialing product. If an existing network already covers your members, joining it is usually faster",
            "Packaged platforms start faster but give less control over data and governance",
          ],
        ],
      },
      {
        type: "heading",
        text: "Related Services for Healthcare Teams",
      },
      {
        type: "list",
        items: [
          "[Blockchain for healthcare services](/service/blockchain-development-healthcare): an overview of our healthcare engagements and deliverables.",
          "[Blockchain consulting](/service/blockchain-consulting): use-case selection, business cases and member workshops before any build.",
          "[On-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage): how to decide what belongs on a ledger.",
          "[Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation): questions to ask any healthcare blockchain vendor, including us.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does blockchain development for healthcare cost?",
        answer: "An assessment with PHI boundary and regulatory mapping costs $15,000–$30,000. A focused pilot, such as a consent registry or audit anchoring service with a few members, starts from $80,000, depending on scope. A full implementation of one workflow with EHR or EDC integration starts from $185,000, and a multi-organization network with shared governance from $430,000. Running costs are typically $2,000–$5,000 a month for monitoring plus $3,000–$10,000 a month for node hosting. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for line items.",
      },
      {
        question: "How long does a healthcare blockchain project take?",
        answer: "A focused pilot typically takes 12–18 weeks after a 2–4 week assessment. A full implementation of one workflow takes 18–28 weeks, and a multi-organization network takes 36–52 weeks. The usual sources of delay are EHR integration approvals, patient matching, validation work where Part 11 applies, and agreeing governance between member organizations.",
      },
      {
        question: "Can PHI be stored on a blockchain?",
        answer: "It should not be. A ledger is copied to every node and cannot be edited, so PHI written to it cannot be disposed of when retention ends or removed after a mistaken disclosure, and every node operator would become a HIPAA business associate. Plain hashes of PHI are not safe either, because small values can be guessed. The design we use keeps PHI in the covered entity's systems and puts only pseudonymous identifiers, consent states, keyed fingerprints and access events on the ledger.",
      },
      {
        question: "Is blockchain HIPAA compliant?",
        answer: "No technology is HIPAA compliant on its own, and HHS does not certify products. HIPAA applies to covered entities and business associates and how they handle PHI. A blockchain-based system can support HIPAA compliance when PHI stays off-chain, node operators and service providers sign business associate agreements where they handle PHI, and the system meets the Security Rule's safeguards as part of your risk analysis. We map those controls in discovery and do not describe a system as compliant.",
      },
      {
        question: "How does an immutable ledger handle HIPAA's right to amend?",
        answer: "HIPAA amendments are append-only by design: a covered entity identifies the affected records and appends the amendment or links to it, within 60 days of the request. When the ledger holds only pointers and fingerprints, the record holder updates the record in its own system and the ledger records a new version entry that links to it. The history stays intact and the current version is clear. The conflict only arises if PHI itself is on-chain, which our designs avoid.",
      },
      {
        question: "Should a healthcare network use a permissioned or a public blockchain?",
        answer: "For consent, access and trial records shared between known organizations, a permissioned ledger such as Hyperledger Fabric is usually the right choice, because only members run nodes and see entries. A public chain is useful only for posting non-identifying fingerprints that outsiders must verify, such as proof that a trial protocol existed on a given date. In some cases the right answer is no ledger at all: a database with a signed audit log, or your existing HIE or TEFCA exchange.",
      },
      {
        question: "Does a blockchain system meet FDA 21 CFR Part 11 for clinical trials?",
        answer: "Not by itself. A ledger can provide part of the secure, time-stamped audit trail that Part 11 requires, and can show that records and plans have not changed undetected. Part 11 also requires system validation, access and authority checks, electronic signature controls, training and written procedures, and FDA does not pre-certify systems. We produce validation documentation for the ledger components and integrate with your EDC and e-signature systems, while your quality team owns the overall Part 11 program.",
      },
      {
        question: "Does TEFCA or the Cures Act require blockchain?",
        answer: "No. TEFCA defines how Qualified Health Information Networks exchange data and does not use blockchain. The Cures Act information blocking rules require providers, certified health IT developers and health information networks not to interfere with access to electronic health information, whatever technology they use. A ledger can complement TEFCA with shared consent or audit records, but consent logic has to be reviewed so it does not block access that the rules require.",
      },
      {
        question: "How does a healthcare blockchain connect to our EHR?",
        answer: "Through the interfaces your EHR already supports. We use HL7 FHIR R4 APIs where available and an interface engine for HL7 v2 feeds, and we send claims and eligibility data as X12 transactions. The EHR remains the system of record: it sends consent and access events to the ledger service and serves records over its own APIs when the ledger confirms access is permitted. EHR vendor app programs and interface fees vary and are scoped in discovery.",
      },
      {
        question: "Do node operators need business associate agreements?",
        answer: "If a node stores or processes PHI, its operator is a business associate and needs a BAA, even if the data is encrypted and the operator holds no key, according to HHS guidance on cloud services. Keeping PHI off the ledger means node operators hold only non-identifying records, which keeps patient data out of their hands. BAAs are still needed for any service that handles PHI off-chain, such as the integration layer or an encrypted document store. Confirm the analysis with your counsel.",
      },
      {
        question: "Can blockchain help with DSCSA compliance?",
        answer: "It can hold the shared record of product verification and ownership changes between trading partners, but DSCSA does not require blockchain, and many partners meet it through GS1 EPCIS exchange without a ledger. We cover DSCSA requirements, dates and design options on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain).",
      },
      {
        question: "Why have so many healthcare blockchain consortia stalled?",
        answer: "Mostly because no member paid to keep the network running after the pilot. Synaptic Health Alliance, ProCredEx, Akiri and Hashed Health all started with credible partners and either went quiet or moved away from blockchain. Networks that lasted, such as MediLedger for pharmaceutical chargebacks and Avaneer Health for coverage data, attached to a cost their members already carried. We write funding, cost sharing and exit rules into the governance rulebook before the build starts.",
      },
    ],
    cta: {
      title: "Discuss Your Healthcare Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your data flows, members and the rules that apply, 2) we run a fit assessment against your existing exchange and systems, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Healthcare Blockchain Assessment",
    },
  },
  {
    id: 4,
    slug: "blockchain-development-insurance",
    title: "Blockchain Development for Insurance — Parametric Products, Claims Automation, Fraud Reduction and Reinsurance Records",
    excerpt: "Blockchain development for insurance: parametric products, claims data exchange, subrogation and reinsurance records, mapped to state law, NAIC and OFAC rules.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "27 min read",
    image: "/assets/insurance-industry.svg",
    hero: {
      badge: "INSURANCE",
      title: "Blockchain Development for Insurance: Parametric, Claims and Fraud",
      description: "We design and build parametric products, claims data exchanges and reinsurance records on blockchain for carriers, MGAs, reinsurers and brokers. Policyholder data stays in your own systems and the filed policy form stays the contract. State insurance law, NAIC data security rules and OFAC sanctions screening are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Policyholder data kept off-chain",
      "State, NAIC and OFAC rules mapped",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for insurance is the design and engineering of shared ledgers and smart contracts that let carriers, MGAs, reinsurers, brokers and capital providers agree on policy, trigger, claim and payment records without one company running everyone's database. Policyholder data stays in each company's own systems. The ledger holds identifiers, event records, trigger results and fingerprints."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Insurance Covers"
      },
      {
        type: "paragraph",
        text: "This page is for insurance companies that exchange policy, claim or settlement data with other companies they do not control: property and casualty and specialty carriers, managing general agents and program administrators, reinsurers and retrocession buyers, brokers, third-party claims administrators, insurance-linked securities (ILS) fund managers and parametric product providers. Inside one company, a policy administration and claims system with an audit log is usually enough. The problem a ledger can address is narrower: several companies need the same answer to questions such as whether a trigger event happened and what the contract owes, whether a claim has already been reported to another carrier, what was ceded under a treaty this quarter and what has been paid, and whether a certificate of insurance is still current."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 and has delivered 1,000+ projects across industries. On an insurance project the first deliverable is not a smart contract. It is a coverage and obligations map: which product is in scope, which state's law and which filed policy form govern it, which personal data stays in your systems, and which small set of facts the participants will share. The code then executes the terms of the filed policy. It does not replace them."
      },
      {
        type: "paragraph",
        text: "The cost pressure behind these projects is measurable. In 2025, US property and casualty insurers incurred $86.0 billion in loss adjustment expenses on $958.7 billion of net earned premium, about 9 cents per premium dollar, according to the [NAIC's 2025 full-year industry report](https://content.naic.org/sites/default/files/2025-annual-property-and-casualty-and-title-insurance-industries-analysis-report.pdf). A 2022 study for the Coalition Against Insurance Fraud estimated that fraud costs $308.6 billion a year across all lines, including $68.7 billion in Medicare and Medicaid and $74.7 billion in life insurance, with $45 billion in property and casualty ([Coalition Against Insurance Fraud, August 2022](https://insurancefraud.org/wp-content/uploads/The-Impact-of-Insurance-Fraud-on-the-U.S.-Economy-Report-2022-8.26.2022.pdf)). Researchers at Rutgers have questioned the study's method, so treat the total as an estimate. A ledger addresses a slice of both costs: re-keying between companies, duplicate claims across participating carriers, and payout speed for parametric triggers. It does not detect a staged accident or an inflated repair estimate."
      },
      {
        type: "heading",
        text: "Where Insurance Blockchain Runs Today, and What Closed"
      },
      {
        type: "paragraph",
        text: "Insurance has produced more blockchain announcements than lasting networks. The table lists named, public examples and their status as of December 2026. Read it as a record of which patterns lasted, not as an endorsement of any vendor."
      },
      {
        type: "table",
        headers: [
          "Network or project",
          "What it does",
          "Status (December 2026)"
        ],
        rows: [
          [
            "RiskStream Collaborative (The Institutes)",
            "US insurer consortium. Its Canopy network started with proof-of-insurance and first notice of loss applications in member testing from 2019",
            "Running. RiskStream announced the [production launch of RAPID X](https://insurance-canada.ca/2026/02/16/institutes-riskstream-launch-rapid-x/), an auto claims data exchange, on 12 February 2026, with US auto insurers it did not name as early partners"
          ],
          [
            "State Farm and USAA subrogation",
            "Carrier-to-carrier subrogation payments recorded on a shared ledger instead of exchanged as paper checks",
            "In production since January 2021, covering about 75,000 subrogation payments a year between the two carriers ([State Farm, January 2021](https://www.statefarm.com/newsroom/news-releases/blockchain-solution)). We found no later public update"
          ],
          [
            "OnRe (formerly Nayms)",
            "Bermuda-regulated marketplace for on-chain insurance and reinsurance capital. Placed a crypto-collateralized industry loss warranty for US named windstorm in 2023",
            "Running. Licensed in Bermuda in May 2022, rebranded OnRe in 2025, and now offers a tokenized reinsurance product mainly on Solana"
          ],
          [
            "Oxbridge Re and SurancePlus",
            "Nasdaq-listed Cayman reinsurer issuing tokenized reinsurance securities that fund Gulf Coast and Florida cover",
            "Running. Closed five tokenized offerings raising about $7.1 million on Solana in 2026, three linked to HCI Group's Fortex Re ([Artemis, July 2026](https://www.artemis.bm/news/oxbridge-re-closes-five-tokenized-reinsurance-security-offerings-raising-7-1m-on-solana/))"
          ],
          [
            "Schroders Capital and Hannover Re",
            "Tokenization added to an ILS investment platform, with Archax as broker, tokenization and custody provider",
            "Live. First collateralized reinsurance transaction on the platform completed in April 2026 ([Artemis, April 2026](https://www.artemis.bm/news/schroders-capital-hannover-re-integrate-tokenization-capability-into-ils-platform/))"
          ],
          [
            "Lemonade Crypto Climate Coalition with Etherisc",
            "Parametric weather cover for smallholder farmers in Kenya, run as a stablecoin application on Avalanche with Chainlink oracles. Launched March 2022",
            "Running as of May 2025, when Etherisc described it as entering its fifth season with more than 15,000 farmers served. We found no newer update"
          ],
          [
            "B3i Services AG",
            "Reinsurance consortium formed in 2016 by Aegon, Allianz, Munich Re, Swiss Re and Zurich. Built a catastrophe excess-of-loss platform on Corda",
            "Closed. Allianz and Swiss Re placed the first legally bound contract on it in April 2022; B3i [filed for insolvency in July 2022](https://www.reinsurancene.ws/b3i-fails-to-raise-new-capital-enters-insolvency/) after failed funding rounds"
          ],
          [
            "AXA fizzy",
            "Flight-delay cover on public Ethereum that paid automatically for delays of two hours or more. Launched September 2017",
            "Closed. AXA [stopped selling it in November 2019](https://www.ledgerinsights.com/axa-blockchain-flight-delay-compensation/); trade press cited low demand and limited distribution"
          ],
          [
            "Insurwave",
            "Marine insurance platform from EY, Guardtime and Maersk, live on Corda from 2018",
            "Pivoted. Acquired by IncubEx in 2021 and now marketed as an exposure management platform without reference to blockchain"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Two patterns stand out. The networks still running sit on a workflow where companies already exchange money and re-key the same data, such as subrogation, auto claims data and reinsurance capital. And the ones that closed lacked volume or distribution: explaining B3i's closure, Swiss Re's chief financial officer said \"we did not see the volumes in the demand\" ([Insurance Journal, July 2022](https://www.insurancejournal.com/news/international/2022/07/29/677926.htm))."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Insurance Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. A network without enough participants"
      },
      {
        type: "paragraph",
        text: "A shared ledger is only useful when the companies on the other side of the transaction use it. B3i had more than a dozen of the largest re/insurers as shareholders, ran a parallel test of 30 reinsurance contracts at the 1 January 2020 renewals and placed its first legally bound contract in April 2022, then closed three months later because premium volume on the platform could not fund it. Prevention: before any build, name the counterparties who will use the network in its first renewal cycle, agree who pays for nodes, support and onboarding, and define which existing cost or manual step the network replaces. A network that only one carrier and its own subsidiaries use is a database."
      },
      {
        type: "subheading",
        text: "2. A parametric product that customers do not buy, or that pays the wrong amount"
      },
      {
        type: "paragraph",
        text: "AXA's fizzy worked technically and still closed, because the product did not reach enough buyers through its distribution channels. Parametric cover also carries basis risk: the index can trigger when the policyholder has no loss, or miss a loss that did happen, because the measured value at the weather station or airport differs from what happened at the insured site. Prevention: test demand and distribution before engineering, back-test the trigger against historical data and real loss records, explain basis risk in plain language in the policy and marketing, and set the payout schedule with your actuaries and reinsurers, not in the code."
      },
      {
        type: "subheading",
        text: "3. Treating the smart contract as the policy"
      },
      {
        type: "paragraph",
        text: "A smart contract that pays on a trigger is still an insurance contract under state law. It needs a licensed insurer or a surplus lines placement, an approved or filed form where required, claims handling that follows the state's unfair claims settlement rules, and sanctions screening before every payment. The earlier version of this page said parametric contracts mean \"no fraud\" and \"payment in minutes\". That was wrong: trigger data can be wrong or manipulated, payees still have to be verified and screened against OFAC lists, and code defects can pay the wrong amount. Prevention: keep the filed policy wording as the contract, give the code a defined role inside it, include a dispute and correction process, and have the contracts independently reviewed before launch."
      },
      {
        type: "heading",
        text: "Use Cases for Carriers, MGAs, Reinsurers and Brokers"
      },
      {
        type: "paragraph",
        text: "Each use case lists the mechanism and what changes for operations. Results depend on how many counterparties record events and on the quality of the source data, so we estimate outcomes in the fit assessment rather than promise them here."
      },
      {
        type: "subheading",
        text: "Parametric insurance smart contracts"
      },
      {
        type: "paragraph",
        text: "Mechanism: a parametric policy pays a pre-agreed amount when a measured index crosses a threshold, such as a flight delayed more than two hours, rainfall below a set level over a defined area and period, or an earthquake above a set magnitude within a set distance as reported by the US Geological Survey. The smart contract holds the trigger definition and payout schedule from the filed policy, reads the agreed data source through an oracle, calculates the amount owed and records the result. Payment then passes through payee verification and sanctions screening before funds move by bank transfer or, where permitted, a payment stablecoin. Outcome: the amount owed is calculated and visible to the insurer, its reinsurers, the distributor and the capital provider as soon as the index data is final, instead of after a loss adjustment cycle. What the ledger adds is a shared, verifiable record of the data and the calculation between those companies. The index itself does not need a blockchain: the federal [Pasture, Rangeland, Forage rainfall index product](https://www.rma.usda.gov/en/Policy-and-Procedure/Insurance-Plans/Pasture-Rangeland-Forage) already insures US ranchers against low rainfall using NOAA grid data. Crop and weather programs are also covered on our page on [blockchain development for agriculture](/industries/blockchain-development-agriculture)."
      },
      {
        type: "subheading",
        text: "Claims processing automation and claims data exchange"
      },
      {
        type: "paragraph",
        text: "Not every claim can be parametric. Mechanism: for routine, low-value claims such as auto glass or small property losses below a set threshold, a smart contract can apply deterministic rules that the carrier, its repair network and any other party have agreed, for example whether the policy was in force on the date of loss, whether the required documents are attached, and whether the invoice falls within an agreed price schedule. Claims judgment, reserving and coverage decisions stay with your adjusters and your claims system. Between carriers, a shared exchange records first notice of loss, liability and status events for claims involving more than one insurer, which is the pattern RiskStream's RAPID X uses for auto claims. Outcome: fewer re-keyed forms and status calls between companies, and a timestamped record of when each party was notified, which helps evidence the acknowledgment and decision deadlines that state claims rules set. We do not quote an automation percentage before seeing your claims mix."
      },
      {
        type: "subheading",
        text: "Subrogation between carriers"
      },
      {
        type: "paragraph",
        text: "Mechanism: when one carrier pays its policyholder and recovers from the at-fault party's insurer, both carriers record the demand, the agreed amount and the settlement on a shared ledger, and net settlements replace individual checks. Outcome: fewer paper checks and reconciliation items. State Farm and USAA have run this in production since 2021. The value depends on how many carriers you subrogate against join, which is why our [insurance claims processing service](/service/blockchain-insurance-claims-processing) starts with a counterparty map."
      },
      {
        type: "subheading",
        text: "Fraud reduction with a shared duplicate-claim registry"
      },
      {
        type: "paragraph",
        text: "Mechanism: each participating carrier writes a keyed fingerprint of a claim's identifying facts, such as vehicle identification number, date and location of loss and claimant identifier, to a shared registry. A match against another carrier's fingerprint raises a flag for your special investigations unit without either carrier sharing the underlying claim file. Outcome: duplicate claims for the same loss across participating carriers become detectable when they are filed. The limits are important. The registry sees only participants' claims; it does not detect staged accidents, inflated estimates or false injury claims, which still need investigation and analytics. Industry databases such as Verisk's ClaimSearch already match claims across many US carriers, so a ledger is worth building only where it records something those services do not, or where participants will not send data to a central operator."
      },
      {
        type: "subheading",
        text: "Reinsurance accounts, bordereaux and settlement"
      },
      {
        type: "paragraph",
        text: "Mechanism: the cedant records ceded premium and losses per treaty as structured entries, and the reinsurer and broker confirm or query each entry on the same record, using ACORD data standards where they apply. Settlement status and collateral movements are recorded against the same treaty. Outcome: both sides work from one record of what was ceded and paid, so queries are raised on individual entries during the period instead of at quarter-end. B3i built this pattern for catastrophe excess-of-loss contracts and the technology worked; it closed for lack of volume. A reinsurance network needs brokers and reinsurers committed before the build, and pilots should line up with renewal dates such as 1 January and 1 June. Our page on [enterprise blockchain for insurance](/service/enterprise-blockchain-insurance) covers the settlement architecture in more depth."
      },
      {
        type: "subheading",
        text: "Proof of insurance and certificates of insurance"
      },
      {
        type: "paragraph",
        text: "Mechanism: the carrier or its agent records a fingerprint and status for each certificate or proof-of-insurance document, and a lender, landlord, general contractor or state agency checks the status by scanning a code instead of calling the broker. Outcome: lapsed or altered certificates are caught when they are checked. RiskStream chose proof of insurance as the first production application on Canopy. The status must come from the carrier's policy system, and cancellations must update the record promptly, or the registry becomes a source of false assurance."
      },
      {
        type: "subheading",
        text: "Tokenized insurance-linked securities and reinsurance collateral"
      },
      {
        type: "paragraph",
        text: "Mechanism: a special purpose insurer or reinsurance sidecar issues notes or shares representing a slice of catastrophe risk, and the ownership record, collateral holdings and payout calculation are kept on a ledger. Outcome: smaller ticket sizes, faster settlement of transfers between eligible investors, and a shared view of collateral. The market is still small. The catastrophe bond market reached a record $61.3 billion outstanding at the end of 2025 ([Artemis, January 2026](https://www.artemis.bm/marketreports/q4-2025-record-q4-and-full-year-issuance-lifts-outstanding-market-24-to-more-than-60bn/)), while the tokenized deals in the table above are measured in millions, and respondents to the Bermuda Monetary Authority's 2025 tokenization discussion paper said demand for tokenized ILS has not yet materialised. Tokenized notes are securities, so investor eligibility, custody and transfer rules are part of the design (see the regulatory section below). Our [asset tokenization platform service](/service/asset-tokenization-platform) covers the issuance and transfer components."
      },
      {
        type: "heading",
        text: "How a Parametric Payout Works, Step by Step"
      },
      {
        type: "list",
        items: [
          "Step 1: The policy is issued on a filed or approved form by a licensed insurer or through a surplus lines placement. The policy states the index, data source, location, threshold, payout schedule, and a fallback source if the primary one fails.",
          "Step 2: The policy record on the ledger holds a pseudonymous policy identifier, the trigger parameters and the payout schedule. The policyholder's name, address and bank details stay in your policy administration system.",
          "Step 3: When the measurement period ends, the oracle delivers the reading from the agreed source, such as a national weather service grid, an airport's flight status or a USGS earthquake report, with a timestamp and a signature that can be checked.",
          "Step 4: The smart contract compares the reading with the threshold and records the calculated amount. If two data sources disagree beyond a set tolerance, it records a dispute instead of a payment.",
          "Step 5: Your claims system picks up the result, confirms the policy was in force and the payee is correct, and screens the payee against the OFAC sanctions lists.",
          "Step 6: Funds move by bank transfer or, where permitted, a payment stablecoin, and the payment reference is recorded against the claim.",
          "Step 7: Reinsurers and capital providers see the same trigger reading and calculated amount, which supports faster recoveries under the reinsurance contract."
        ]
      },
      {
        type: "paragraph",
        text: "Most of the time saved comes from steps 3 and 4. Steps 5 and 6 still follow your controls, and step 1 still follows state insurance law."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "paragraph",
        text: "The ledger shares a small set of facts that several companies need to agree on. Everything that identifies a policyholder, claimant or beneficiary stays in the systems you already operate."
      },
      {
        type: "table",
        headers: [
          "Layer",
          "On-chain",
          "Off-chain",
          "Typical components"
        ],
        rows: [
          [
            "Parties and identity",
            "Member company identifiers, roles and signing keys",
            "Names, addresses, Social Security and driver's license numbers",
            "Identity and access management, KYC vendor"
          ],
          [
            "Policy",
            "Pseudonymous policy ID, product version fingerprint, trigger parameters for parametric cover",
            "Filed form, declarations, underwriting file",
            "Policy administration system"
          ],
          [
            "Trigger data",
            "Data source ID, reading, time, signed oracle report",
            "Raw datasets and vendor licences",
            "Oracle network, data vendors"
          ],
          [
            "Claims",
            "Keyed claim fingerprint, status events, amounts agreed between companies",
            "Adjuster notes, photos, medical and repair records",
            "Claims system, document store"
          ],
          [
            "Payments",
            "Payment instruction ID, amount, status, screening reference",
            "Bank details, sanctions screening detail",
            "Payments hub, OFAC screening service"
          ],
          [
            "Reinsurance",
            "Treaty ID, ceded premium and loss entries, settlement and collateral status",
            "Full bordereaux and contract wording",
            "Reinsurance accounting system"
          ]
        ]
      },
      {
        type: "subheading",
        text: "Why policyholder data stays off the ledger"
      },
      {
        type: "paragraph",
        text: "A ledger is copied to every member's node and entries cannot be deleted. Personal information written to it falls under each member's privacy obligations under the Gramm-Leach-Bliley Act and state insurance privacy laws, widens the scope of any cybersecurity event that must be reported under state data security laws, and cannot be disposed of when retention ends. Plain hashes of small values, such as a policy number or a date of birth, can be reversed by trying every combination. We reference people by pseudonymous identifiers and use keyed fingerprints whose key never leaves the record holder. Destroying the key makes the fingerprint meaningless."
      },
      {
        type: "subheading",
        text: "Oracles and trigger data"
      },
      {
        type: "paragraph",
        text: "The oracle is the part of a parametric system most likely to fail. A single data feed can be late, revised or wrong, and an attacker who controls it controls the payouts. We specify the primary and fallback sources in the policy, take readings from more than one provider where the product allows, check signatures on every report, add a dispute window before payment for large amounts, and log the data used for every calculation so regulators and reinsurers can reproduce it. Oracle networks such as Chainlink were used in Etherisc's flight-delay product and the Lemonade coalition; whether a given data provider is available through a given oracle network has to be checked for each product. See our [blockchain oracle integration process](/process/blockchain-oracle-integration) and [oracle provider comparison](/comparison/blockchain-oracle-comparison)."
      },
      {
        type: "heading",
        text: "Choosing a Platform: Permissioned, Public or No Ledger"
      },
      {
        type: "table",
        headers: [
          "Option",
          "Examples",
          "Good fit",
          "Watch-outs"
        ],
        rows: [
          [
            "Permissioned ledger",
            "Hyperledger Fabric, Corda, Hyperledger Besu in permissioned mode",
            "Claims data exchange, subrogation, reinsurance accounts and proof of insurance among known companies",
            "Members must agree who runs and pays for nodes. B3i used Corda; RiskStream built Canopy on Kaleido"
          ],
          [
            "Public chain or layer 2",
            "Ethereum, Avalanche, Solana",
            "Tokenized reinsurance and parametric capital where investors sit outside a consortium, as at Oxbridge Re, OnRe and the Lemonade coalition",
            "Entries are public and permanent; key custody, wallet screening and securities law apply"
          ],
          [
            "No ledger",
            "A shared database run by a trusted bureau or vendor, ACORD message exchange, an existing industry network",
            "One trusted operator, or an existing service such as an industry claims database that already covers the need",
            "Members must trust the operator; usually cheaper and faster to start"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "For workflows among carriers that already know each other, a permissioned ledger is usually the right choice. A public chain makes sense when outside capital or third-party verification is the point, and then only for non-identifying records. Our comparison of [public and private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise) sets out the trade-offs, and [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup) covers the permissioned option."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "Insurance in the US is regulated by the states, so the rules that apply depend on the product, the states where policyholders live and how the risk is placed. This section summarizes the rules that most often change a blockchain design. It is current to 3 December 2026 and is not legal advice; confirm the analysis with your counsel and the relevant Department of Insurance."
      },
      {
        type: "subheading",
        text: "State insurance regulation, licensing and claims rules"
      },
      {
        type: "paragraph",
        text: "The [McCarran-Ferguson Act](https://www.law.cornell.edu/uscode/text/15/1012) leaves the business of insurance to state law, and a federal law does not override state insurance law unless it specifically relates to insurance. Each state's Department of Insurance licenses insurers, producers and adjusters and reviews policy forms and rates. The National Association of Insurance Commissioners (NAIC) writes model laws, but it does not regulate insurers or issue licences; a model applies only once a state adopts it. The federal Federal Insurance Office monitors the industry and has no general supervisory authority over it. For a blockchain project this means the licensed insurer, the filed form and the state's claims rules come first. The NAIC's unfair claims settlement model regulation, for example, expects property and casualty claims to be acknowledged within 15 calendar days, and states set their own deadlines. A ledger can evidence when each step happened; it does not change the deadline."
      },
      {
        type: "subheading",
        text: "Parametric products are insurance, not a workaround"
      },
      {
        type: "paragraph",
        text: "Parametric cover sold to people or businesses with an insurable interest is insurance and is written by a licensed insurer or placed through surplus lines. The NAIC notes that few states have rules specific to parametric policies and that parametric insurers are subject to the same solvency and market conduct oversight as other insurers ([NAIC CIPR](https://content.naic.org/cipr-topics/parametric-disaster-insurance)). New York added parametric cover for weather-related events to its Insurance Law in December 2024, allowed excess line brokers to place it, and required a disclosure that it is not a substitute for property or flood insurance ([New York S9420, chapter 569 of 2024](https://www.nysenate.gov/legislation/bills/2023/S9420)). Puerto Rico regulates personal-lines parametric products under Rule 103. Contracts that pay on an index without an insurable interest can fall outside the insurance safe harbor that the CFTC and SEC set in 2012 and be treated as swaps ([77 FR 48208](https://www.federalregister.gov/documents/2012/08/13/2012-18003/)). The earlier version of this page grouped weather derivatives and catastrophe bonds with parametric insurance; they are regulated as derivatives and securities, not insurance."
      },
      {
        type: "subheading",
        text: "Data security, privacy and AI rules"
      },
      {
        type: "paragraph",
        text: "The NAIC [Insurance Data Security Model Law (#668)](https://content.naic.org/sites/default/files/government-affairs-brief-data-security-model-law.pdf) requires a written information security program based on a risk assessment, oversight of third-party service providers and notice to the home-state commissioner within 72 hours of determining that a cybersecurity event occurred. The NAIC counted 28 adopting jurisdictions in October 2026. New York's 23 NYCRR 500 applies its own cybersecurity rules to DFS-licensed insurers; the last phased requirements of its 2023 amendment, including multi-factor authentication and an asset inventory, took effect on 1 November 2025. Node operators, oracle providers and the build partner are third-party service providers under these rules. Customer privacy follows the Gramm-Leach-Bliley Act as implemented by state insurance privacy laws; the NAIC dropped its proposed new privacy model (#674) in 2024 and was revising its existing privacy regulation through 2026. If a project uses AI models for underwriting, pricing or claims triage alongside the ledger, the NAIC [model bulletin on insurers' use of AI systems](https://content.naic.org/sites/default/files/legal-adoption-map-ai-model-bulletin.pdf), adopted in December 2023, had been adopted by 30 jurisdictions by November 2026, and Colorado's SB21-169 adds testing for unfair discrimination."
      },
      {
        type: "subheading",
        text: "Sanctions, AML and payment rails"
      },
      {
        type: "paragraph",
        text: "OFAC rules apply to every claim and premium payment, automated or not. OFAC's [insurance guidance](https://ofac.treasury.gov/faqs/topic/1616) says a claim under a blocked policy cannot be paid without OFAC authorization, and that screening only at policy issue is not enough: insurers should screen on a risk basis at renewal, amendment, claim submission and claim payment. A smart contract that pays automatically must therefore call a screening step before funds move and stop when there is a potential match. OFAC's 2021 guidance for the virtual currency industry applies the same obligations to payments in digital assets. FinCEN's insurance anti-money-laundering program rule covers insurers issuing permanent life insurance, annuities and other products with cash value or investment features ([31 CFR 1025.210](https://www.law.cornell.edu/cfr/text/31/1025.210)), not property and casualty cover. Paying claims in stablecoins raises further questions: under the GENIUS Act, signed on 18 July 2025, only permitted issuers may issue payment stablecoins in the US, and the Act takes effect on 18 January 2027 or 120 days after final regulations, whichever is earlier. State rules on how claims may be paid still apply."
      },
      {
        type: "subheading",
        text: "Tokenized risk transfer and securities law"
      },
      {
        type: "paragraph",
        text: "Catastrophe bonds and most ILS are securities. They are usually issued by special purpose insurers in Bermuda and sold in the US to qualified institutional buyers under [SEC Rule 144A](https://www.law.cornell.edu/cfr/text/17/230.144A), which generally means institutions owning and investing at least $100 million in securities. Putting the notes on a blockchain does not change that. The SEC staff said in January 2026 that a security's format does not affect how the federal securities laws apply ([SEC staff statement on tokenized securities](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826)). A tokenized ILS platform therefore needs transfer restrictions that keep holders eligible, a custody model, and offering documents prepared with securities counsel, alongside the insurance regulator's approval of the issuing vehicle."
      },
      {
        type: "subheading",
        text: "Electronic records and smart contract enforceability"
      },
      {
        type: "paragraph",
        text: "The federal [E-SIGN Act](https://www.law.cornell.edu/uscode/text/15/7001) gives electronic records and signatures legal effect and states that it applies to the business of insurance, but consumer disclosures still need affirmative consent to electronic delivery. Some states, such as Arizona since 2017, expressly recognize blockchain records and smart contract terms. State insurance laws set their own rules on how notices such as cancellations must be delivered. The filed policy wording should define what the code does, which data source governs and how disputes are resolved."
      },
      {
        type: "table",
        headers: [
          "Obligation",
          "Source",
          "What it changes in the build"
        ],
        rows: [
          [
            "Licensed insurer, filed forms, claims deadlines",
            "State insurance law; NAIC models #900 and #902 as adopted",
            "The filed policy is the contract; status events evidence deadlines"
          ],
          [
            "Parametric product rules",
            "State law (for example New York chapter 569 of 2024); CFTC and SEC insurance safe harbor",
            "Insurable interest, disclosures, licensing route"
          ],
          [
            "Information security and incident notice",
            "NAIC #668 as adopted (28 jurisdictions, October 2026); 23 NYCRR 500",
            "Node operators and oracles treated as third-party service providers; 72-hour notice plan"
          ],
          [
            "Customer privacy",
            "Gramm-Leach-Bliley Act; state insurance privacy laws",
            "No personal data on-chain; keyed fingerprints"
          ],
          [
            "Sanctions",
            "OFAC regulations and insurance guidance",
            "Screening step before every automated payment"
          ],
          [
            "Securities",
            "Securities Act; Rule 144A; SEC staff statement, January 2026",
            "Investor eligibility and transfer restrictions in token contracts"
          ],
          [
            "Stablecoin payments",
            "GENIUS Act (effective by 18 January 2027)",
            "Permitted issuers only; state claim payment rules"
          ]
        ]
      },
      {
        type: "heading",
        text: "The COVER Delivery Method"
      },
      {
        type: "paragraph",
        text: "COVER is the five-stage method we use for insurance blockchain projects. Each stage ends with a named document, so your product, claims, compliance, actuarial and security teams can review the work before the next stage starts."
      },
      {
        type: "list",
        items: [
          "C: Coverage and obligations map (weeks 1–3). We define the product or workflow, the states and the licensing route (admitted, surplus lines or reinsurance), the filed forms involved, and the data security, privacy, sanctions and securities rules that apply, with your compliance team and counsel. Output: Coverage and Obligations Register.",
          "O: Operating-model fit (weeks 2–5). We compare a shared ledger with a database, an existing industry network or a standard data feed, name the counterparties who will use it in the first renewal cycle, and model the cost of the current process. Output: Fit Assessment, including a written no-go recommendation if a ledger does not pay off.",
          "V: Verified data and ledger architecture (weeks 4–8). Trigger data sources and fallbacks, oracle design, the on-chain and off-chain split, platform choice, key management, node ownership, cost sharing and member exit rules. Output: Solution Architecture, Trigger Data Specification and Network Rulebook.",
          "E: Engineering and integration (weeks 8–20 for a typical pilot). Smart contracts, policy administration, claims and billing integration, the screening and payment hooks, and partner portals. Output: tested release with an Integration Test Report and, for parametric products, a back-test of the trigger against historical data.",
          "R: Review, parallel run and go-live (final 4–6 weeks, then ongoing). Independent smart contract review, penetration testing, a privacy review of everything written on-chain, and a parallel run against your existing process before the ledger becomes the record. Output: Audit Report, Parallel-Run Report and Production Runbook."
        ]
      },
      {
        type: "paragraph",
        text: "Governance work follows our [enterprise blockchain governance process](/process/enterprise-blockchain-governance), and contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so production networks also get monitoring, a payment pause control and an incident runbook tied to your cybersecurity event notice plan."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. Scope, the number of participating companies and integrations, and review depth set the final price. We give a fixed-scope proposal after discovery."
      },
      {
        type: "table",
        headers: [
          "Engagement",
          "Starting from",
          "Typical timeline"
        ],
        rows: [
          [
            "Insurance blockchain assessment with coverage and regulatory mapping",
            "$15,000–$30,000, depending on scope",
            "2–4 weeks"
          ],
          [
            "Parametric smart contract and oracle integration for one product",
            "$25,000, depending on scope",
            "8–12 weeks"
          ],
          [
            "Focused pilot (one workflow, such as subrogation or proof of insurance, a few members)",
            "$80,000, depending on scope",
            "12–18 weeks"
          ],
          [
            "Full implementation of one workflow with policy and claims system integration",
            "$185,000, depending on scope",
            "18–28 weeks"
          ],
          [
            "Multi-company network with shared governance",
            "$430,000, depending on scope",
            "36–52 weeks"
          ],
          [
            "Running costs after launch",
            "$2,000–$5,000 a month for monitoring, plus $3,000–$10,000 a month for node hosting",
            "Ongoing"
          ]
        ]
      },
      {
        type: "list",
        items: [
          "Number of member companies and who operates and pays for nodes",
          "Integrations: policy administration, claims, billing, reinsurance accounting and payments systems",
          "Trigger data: licensed data feeds, fallback sources and oracle fees for parametric products",
          "Regulatory scope: states, licensing route, data security rules, sanctions screening and securities work for tokenized risk",
          "Key management and security operations: hardware security modules or cloud key services, monitoring and incident response",
          "Review depth: contract audit, penetration testing, privacy review and parallel run"
        ]
      },
      {
        type: "paragraph",
        text: "Line-item ranges are in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and [smart contract development cost guide](/cost/smart-contract-development-cost). Timelines assume completed discovery and specification; for reinsurance work, pilots are planned around renewal dates."
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "paragraph",
        text: "We recommend against a ledger in these situations, and we say so in the Fit Assessment:"
      },
      {
        type: "list",
        items: [
          "One company holds the records and the others accept its reports. A database with a signed audit log is cheaper and faster.",
          "An industry database, bureau or existing network already covers the need, such as cross-carrier claim matching. A ledger would duplicate it.",
          "The counterparties you need will not commit to using the network in its first renewal cycle. It will stall, as B3i did.",
          "The goal is to sell parametric cover without a licensed insurer or surplus lines placement. We will not build that.",
          "The plan requires personal data or claim files on-chain. We will not build that either.",
          "The real problem is claims data quality or a slow core system. A ledger records the errors faithfully; fix the data first.",
          "Premium volume and claim counts are too low to cover integration, review and running costs."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Vendor"
      },
      {
        type: "table",
        headers: [
          "Area",
          "Clickmasters",
          "Typical blockchain vendor"
        ],
        rows: [
          [
            "Regulatory starting point",
            "First stage. Coverage and Obligations Register reviewed with your compliance team before design",
            "Often starts with the smart contract; state rules raised later"
          ],
          [
            "Fit assessment",
            "Written no-go option, including using an existing industry network",
            "Rarely. Scope usually starts at the build"
          ],
          [
            "Parametric products",
            "Trigger back-test, fallback data sources and basis-risk disclosure planned with your actuaries",
            "Often presented as fraud-free and instant"
          ],
          [
            "Payments",
            "OFAC screening and payee checks before every automated payment",
            "Sometimes pays straight from the contract"
          ],
          [
            "Personal data",
            "Kept off-chain; keyed fingerprints only",
            "Sometimes stores encrypted personal data on-chain"
          ],
          [
            "Network governance",
            "Rulebook on node ownership, cost sharing, member exit and data return",
            "Often deferred until after the pilot"
          ],
          [
            "Platform choice",
            "Permissioned, public or no ledger, chosen against written criteria",
            "Often defaults to the chain the team already knows"
          ],
          [
            "Independent review",
            "Independent contract review, penetration testing, privacy review and a parallel run before go-live",
            "Varies"
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal after discovery",
            "Often hourly, with open-ended scope"
          ],
          [
            "Where we are not the right choice",
            "We are not an insurer, broker or licensed ILS platform, and we do not sell a ready-made policy administration system. If an existing industry network covers your counterparties, joining it is usually faster",
            "Packaged insurance platforms start faster but give less control over data and governance"
          ]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Insurance Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain for insurance services](/service/blockchain-development-insurance): an overview of our insurance engagements and deliverables.",
          "[Smart contract development](/service/smart-contract-development): contract design, testing and deployment for parametric and settlement logic.",
          "[Blockchain consulting](/service/blockchain-consulting): use-case selection, business cases and member workshops before any build.",
          "[On-chain vs off-chain storage](/comparison/on-chain-vs-off-chain-storage): how to decide what belongs on a ledger.",
          "[DeFi insurance in 2025](/news/defi-insurance-2025): how on-chain cover for smart contract risk works, which is a different market from regulated insurance.",
          "[Blockchain development for financial services](/industries/blockchain-development-finance): payment, settlement and tokenization work for banks and capital markets firms.",
          "[Enterprise blockchain vendor evaluation](/resources/enterprise-blockchain-vendor-evaluation): questions to ask any insurance blockchain vendor, including us."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does blockchain development for insurance cost?",
        answer: "An assessment with coverage and regulatory mapping starts from $15,000–$30,000, a parametric smart contract with oracle integration for one product from $25,000, a focused pilot from $80,000, and a full implementation of one workflow with policy and claims system integration from $185,000, each depending on scope. Multi-company networks start from $430,000. Running costs add monitoring and node hosting. We give a fixed-scope proposal after discovery."
      },
      {
        question: "How long does an insurance blockchain project take?",
        answer: "An assessment takes 2–4 weeks, a parametric product 8–12 weeks, a focused pilot 12–18 weeks and a full implementation of one workflow 18–28 weeks. Multi-company networks take 36–52 weeks, mostly because of governance, onboarding and integration with each member's systems. Reinsurance pilots are usually timed around renewal dates, and a parallel run against your current process adds time before the ledger becomes the record."
      },
      {
        question: "Should an insurance network use a permissioned or a public blockchain?",
        answer: "For claims data exchange, subrogation, reinsurance accounts and proof of insurance between known companies, a permissioned ledger such as Hyperledger Fabric or Corda is usually the right choice, because only members run nodes and see entries. Public chains such as Ethereum, Avalanche and Solana are used for tokenized reinsurance and parametric capital where investors sit outside a consortium, and then only for non-identifying records. Sometimes the right answer is no ledger: a shared database or an existing industry network."
      },
      {
        question: "What is parametric insurance and how does blockchain enable it?",
        answer: "Parametric insurance pays a pre-agreed amount when a measured index, such as rainfall, wind speed, earthquake magnitude or flight delay, crosses a threshold, instead of paying the assessed loss. Blockchain does not create the index. It gives the insurer, reinsurers, distributors and capital providers one shared, verifiable record of the trigger data and the payout calculation, which can lower the cost of small-ticket products. The product still needs a licensed insurer, a filed form, sanctions screening and a basis-risk disclosure."
      },
      {
        question: "What data oracles are used for insurance triggers?",
        answer: "The oracle delivers the trigger reading from the source named in the policy: national weather service grids or licensed weather data for rainfall and wind, flight status data for delay cover, and USGS reports for earthquakes. Oracle networks such as Chainlink were used in Etherisc's flight-delay product and the Lemonade coalition. We check provider availability for each product, use a fallback source, verify signatures on each report and record the data behind every payout so it can be reproduced."
      },
      {
        question: "Does a parametric product on blockchain need an insurance license?",
        answer: "Yes, if it is sold as insurance to people or businesses with an insurable interest. It must be written by a licensed insurer or placed with an eligible surplus lines insurer, on a filed or approved form where the state requires one. New York added specific rules for weather parametric cover in 2024. Contracts that pay on an index without an insurable interest may be treated as swaps under CFTC and SEC rules instead. Confirm the route with counsel before building."
      },
      {
        question: "Can blockchain stop insurance fraud?",
        answer: "It can reduce one kind: duplicate claims for the same loss filed with several participating carriers, which a shared registry of keyed claim fingerprints can detect when they are filed. It does not detect staged accidents, inflated repair estimates or false injury claims, which still need investigation and analytics, and it sees only participants' claims. Parametric products remove disputes about loss size but add a different risk: manipulated or wrong trigger data, which oracle design has to address."
      },
      {
        question: "Can a smart contract pay claims automatically?",
        answer: "It can calculate and record the amount owed automatically for parametric triggers and for simple, rule-based claims that all parties have agreed. Before funds move, the payment should still pass payee verification and OFAC sanctions screening, and claims involving judgment, such as liability or bodily injury, stay with your adjusters. Automation also has to respect state claims rules, including how decisions and denials are communicated to the policyholder."
      },
      {
        question: "How do OFAC sanctions rules apply to automated claim payments?",
        answer: "The same way they apply to manual payments. OFAC's insurance guidance says a claim under a blocked policy cannot be paid without OFAC authorization, and that insurers should screen at claim submission and claim payment as well as at policy issue. An automated parametric payout therefore needs a screening step that can stop the payment on a potential match. Payments in digital assets carry the same obligations, and wallet addresses can also appear on OFAC's lists."
      },
      {
        question: "Can insurers pay claims in stablecoins?",
        answer: "Possibly, but with care. The GENIUS Act, signed in July 2025 and effective by 18 January 2027, limits payment stablecoin issuance in the US to permitted issuers, and implementing rules were still being finalized in late 2026. State insurance laws and the policy itself govern how claims may be paid, and policyholders must be able to receive the funds. Most US programs pay by bank transfer and record the payment reference on the ledger."
      },
      {
        question: "Are tokenized catastrophe bonds or ILS securities?",
        answer: "Yes. Catastrophe bonds and most insurance-linked securities are securities, typically sold in the US to qualified institutional buyers under SEC Rule 144A. In January 2026 SEC staff said that putting a security on a blockchain does not change how the securities laws apply. A tokenized ILS platform needs transfer restrictions that keep holders eligible, a custody model, securities counsel and the regulator's approval of the issuing vehicle, usually a Bermuda special purpose insurer."
      },
      {
        question: "What happened to B3i, and what does it teach?",
        answer: "B3i was a reinsurance consortium formed in 2016 by large re/insurers including Allianz, Munich Re, Swiss Re and Zurich. Its platform placed the first legally bound catastrophe excess-of-loss contract on a ledger in April 2022, and the company filed for insolvency in July 2022 after failing to raise new capital. The technology worked; the volume did not come. The lesson is to secure counterparties, funding and a cost the network replaces before building."
      }
    ],
    cta: {
      title: "Discuss Your Insurance Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your product or workflow, counterparties and the rules that apply, 2) we run a fit assessment against your existing systems and industry networks, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request an Insurance Blockchain Assessment"
    }
  },
  {
    id: 5,
    slug: "blockchain-development-gaming",
    title: "Blockchain Development for Gaming — NFT In-Game Assets, Player-Owned Economies and Sustainable Reward Mechanics",
    excerpt: "Blockchain development for gaming: NFT in-game assets, player-owned economies and reward systems, built around app store rules and SEC, FTC and COPPA law.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "27 min read",
    image: "/assets/gaming-industry.svg",
    hero: {
      badge: "GAMING",
      title: "Blockchain Development for Gaming: NFT Assets and Player Economies",
      description: "We design and build NFT in-game assets, player-owned economies and reward systems for game studios and publishers. The game has to be worth playing without the token, and the economy is modelled and stress-tested before any contract is written. App store rules and securities, gambling and children's privacy questions are mapped before you commit a budget."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Economy modelled before any code",
      "Steam, Apple and Google Play rules mapped",
      "Independent contract review before launch"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for gaming is the design and engineering of smart contracts, wallets and backend services that let players hold game items as tokens they control, trade them under rules the studio sets, and earn rewards from an economy that has been modelled and tested. Gameplay and player data stay on the studio's servers. The chain records ownership and transfers."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Gaming Covers"
      },
      {
        type: "paragraph",
        text: "This page is for game companies weighing on-chain items or rewards: independent and mid-size studios with a live game, publishers testing digital ownership in one title, web3-native game teams planning a launch, and platform companies building marketplaces, launchers or wallets for games. The question we help answer is narrower than \"should games use blockchain\". It is whether your players gain something they value from holding an item outside your database, whether your economy can afford the rewards you plan to offer, and whether the stores, payment partners and regulators you depend on will accept the design."
      },
      {
        type: "paragraph",
        text: "The case for ownership is real but limited. In a conventional game, an item is a licence under the publisher's terms of service, recorded in the publisher's database. An NFT moves the ownership record to a ledger the player can read and transfer without asking the studio. That lets players resell items, carry them to compatible games and keep them if a marketplace closes. It does not make the item useful outside your game unless another game chooses to support it, and the art and game logic still run on servers someone has to pay for."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a game project the first deliverable is not a token contract. It is a loop, platform and regulatory map: which part of the game loop the chain touches, which stores the game ships on and what they allow, whether any token can be exchanged for money, and whether children play the game."
      },
      {
        type: "paragraph",
        text: "The market is large and mostly not on-chain. Newzoo estimated global games revenue at $196.7 billion in 2025, including about $108 billion from mobile ([GamesBeat on Newzoo, December 2025](https://gamesbeat.com/global-game-revenues-hit-196-7b-in-2025-up-7-4-newzoo/)). Blockchain games are a small, volatile slice of that, and forecasts for their size disagree by hundreds of billions of dollars, so we do not plan projects around them."
      },
      {
        type: "heading",
        text: "What Happened to Play-to-Earn, and What Replaced It"
      },
      {
        type: "paragraph",
        text: "Play-to-earn games paid players in tokens they could sell. Axie Infinity made the model famous in 2021: players bred and battled NFT creatures and earned Smooth Love Potion (SLP), a reward token, which many sold for income, often through \"scholarships\" in which guilds lent Axies to players and took a share of earnings. The model depended on new players buying in. When growth slowed, SLP issuance outran demand, the token price fell and players left. By the week ending 28 March 2022, Axie's daily active users had fallen 45% from the November 2021 peak, to 1.48 million, according to Sky Mavis data reported by [Bloomberg](https://www.bloomberg.com/news/articles/2022-04-04/axie-infinity-was-losing-gamers-even-before-record-crypto-hack). Sky Mavis cut SLP rewards in February 2022 and, in January 2026, removed SLP farming from Axie Origins, saying SLP \"was accelerating too fast\" ([Axie Infinity, January 2026](https://blog.axieinfinity.com/p/lunacian-lounge-episode-2-recap))."
      },
      {
        type: "paragraph",
        text: "The same month the user decline showed, Axie's Ronin bridge was drained. On 23 March 2022 attackers used five of the nine validator keys to withdraw 173,600 ETH and 25.5 million USDC, worth more than $600 million at the time, and the theft went unnoticed until 29 March ([The Block, March 2022](https://www.theblock.co/post/139761/axie-infinitys-ethereum-sidechain-ronin-hit-by-600-million-exploit)). On 14 April 2022 the FBI attributed the attack to North Korea's Lazarus Group and APT38, and OFAC added the attacker's address to its sanctions list the same day ([OFAC, April 2022](https://ofac.treasury.gov/recent-actions/20220414))."
      },
      {
        type: "paragraph",
        text: "Most of the games that followed did not survive either. A CoinGecko study counted 2,127 of 2,817 web3 games launched from 2018 to 2023, about 75.5%, as failed, meaning their 14-day average of active users had fallen 99% or more from its peak ([CoinGecko, December 2023](https://www.coingecko.com/research/publications/how-many-gamefi-dead))."
      },
      {
        type: "paragraph",
        text: "What replaced play-to-earn is quieter. The games still running treat ownership as an option layered on a game people play for its own sake: tradeable cosmetics and cards, rewards funded by game revenue rather than token issuance, wallets created in the background, and items that give no competitive advantage. Ubisoft described the blockchain cards in Might & Magic Fates, built with Immutable, as optional ([GamesRadar, April 2025](https://www.gamesradar.com/games/strategy/ubisoft-takes-another-shot-at-the-blockchain-with-a-new-might-and-magic-trading-card-game-says-its-entirely-optional-and-offers-no-competitive-advantage)). That is the model we build for."
      },
      {
        type: "heading",
        text: "Where Blockchain Games Run Today, and What Shut Down"
      },
      {
        type: "paragraph",
        text: "The table lists named, public examples and their status as of December 2026. It is a record of which patterns lasted, not an endorsement of any game, chain or token."
      },
      {
        type: "table",
        headers: [
          "Game or network",
          "What it does",
          "Status (December 2026)"
        ],
        rows: [
          [
            "Gods Unchained (Immutable)",
            "Trading card game whose cards are NFTs",
            "Running. Moved to Immutable zkEVM in 2025 ([Gods Unchained, June 2025](https://portal.godsunchained.com/blog/gods-unchained-ascends-to-immutable-zkevm))"
          ],
          [
            "MapleStory N (Nexon)",
            "Blockchain version of MapleStory on Henesys, an Avalanche L1 with gasless transactions for players",
            "Running since May 2025 ([Decrypt, May 2025](https://decrypt.co/320289))"
          ],
          [
            "Axie Infinity (Sky Mavis)",
            "The original play-to-earn game, on Ronin",
            "Running with a reset economy: SLP farming removed in January 2026. Ronin itself became an Ethereum layer 2 in May 2026"
          ],
          [
            "Guild of Guardians (Immutable)",
            "Mobile RPG launched on iOS and Android in May 2024",
            "Moved to maintenance mode in June 2026, when Immutable cut game development roles ([Blockchain Gamer, June 2026](https://www.blockchaingamer.biz/news/42476/))"
          ],
          [
            "Ubisoft Quartz (Ghost Recon Breakpoint)",
            "Limited-edition cosmetic NFTs (\"Digits\") inside a released AAA game",
            "Ended. The last Digit was released in March 2022, and Ubisoft said in April 2022 that no more would come ([PC Gamer, April 2022](https://www.pcgamer.com/ubisoft-ends-its-nft-experiment-in-ghost-recon-breakpoint-but-promises-theyre-coming-to-other-games))"
          ],
          [
            "Champions Tactics: Grimoria Chronicles (Ubisoft)",
            "NFT tactics game launched in 2024",
            "Closed. Ubisoft announced in August 2026 that servers would close on 30 October 2026 ([Engadget, August 2026](https://www.engadget.com/2228041/ubisoft-is-shutting-down-its-weird-nft-game))"
          ],
          [
            "Ember Sword, Nyan Heroes, The Walking Dead: Empires, Tokyo Beast, Pirate Nation",
            "Funded web3 games across several chains",
            "Shut down during 2025. Tokyo Beast closed about 11 weeks after launch ([Decrypt shutdown tracker, 2025](https://decrypt.co/323136/crypto-game-crashouts-shutdowns-2025))"
          ],
          [
            "Proof of Play's two Pirate Nation chains",
            "Dedicated Arbitrum-based chains launched to carry the game's transaction load",
            "Retired with the game in September 2025; the studio said running two chains no longer made sense \"from a dollars-and-cents business perspective\" ([Decrypt, August 2025](https://decrypt.co/335879))"
          ],
          [
            "S.T.A.L.K.E.R. 2 (GSC Game World) and MetaWorms (Team17)",
            "NFT plans announced for traditional games",
            "Cancelled within about a day of announcement in December 2021 and February 2022 after player backlash"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Three patterns stand out. Games that survived make ownership optional and keep the game playable without a wallet. Games that closed usually ran out of funding before they found players, and their tokens fell with them. And players of traditional games have rejected NFTs added to games they already play, which is why the fit check below starts with your players, not your token."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Blockchain Game Projects"
      },
      {
        type: "subheading",
        text: "1. Rewards that pay out more than the game earns"
      },
      {
        type: "paragraph",
        text: "A token economy has faucets, where tokens enter (rewards, airdrops, unlocks), and sinks, where they leave (crafting, repairs, entry fees, upgrades). When faucets outrun sinks and new buyers, the price falls, the real value of rewards drops, players who came to earn leave, and demand falls further. This is the \"death spiral\" Axie went through. Prevention: model emission, sinks and player numbers before writing contracts, stress-test the model against a large price fall and a drop in new players, tie emission to activity rather than a fixed schedule, and fund rewards from game revenue where possible. Our sustainable play-to-earn approach is set out on the [sustainable play-to-earn design](/service/sustainable-play-to-earn-design) page."
      },
      {
        type: "subheading",
        text: "2. Bridges, keys and custody as the weak point"
      },
      {
        type: "paragraph",
        text: "The largest losses in blockchain gaming came from infrastructure, not gameplay. Ronin's 2022 bridge needed five of nine validator signatures, and four of those keys were held by one company. In August 2024 a misconfigured Ronin bridge upgrade let about $12 million be withdrawn before white-hat hackers returned it ([CoinDesk, August 2024](https://www.coindesk.com/tech/2024/08/06/ronin-bridge-paused-after-9m-drained-in-apparent-whitehat-hack)). Prevention: avoid custom bridges where an audited standard bridge exists, spread signing keys across independent parties in hardware security modules, add withdrawal limits and pause controls, monitor flows, and have every contract and upgrade reviewed before release."
      },
      {
        type: "subheading",
        text: "3. A game that players, stores or regulators reject"
      },
      {
        type: "paragraph",
        text: "Studios have announced NFT features and withdrawn them within days after players objected, as GSC Game World and Team17 did. Steam does not accept games that issue or allow exchange of cryptocurrencies or NFTs, Apple and Google set strict rules for NFTs in apps, and a token that is marketed as an investment, sold through randomized packs or cashed out by children brings securities, gambling and privacy law into scope. Prevention: test the idea with your players, map each store's rules and the regulatory questions in the first weeks, and design a version of the game that ships where blockchain features are not allowed."
      },
      {
        type: "heading",
        text: "Use Cases for Studios and Publishers"
      },
      {
        type: "subheading",
        text: "NFT in-game assets"
      },
      {
        type: "paragraph",
        text: "Characters, weapons, land, vehicles, skins and cards can be issued as [ERC-721](https://eips.ethereum.org/EIPS/eip-721) tokens, one contract entry per unique item, or as [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) tokens, which hold many item types and quantities in one contract and suit games with large inventories. Items can carry dynamic attributes that change through play: the game server records progress and periodically commits it on-chain, rather than paying for a transaction every time a sword levels up. Players own the token and can sell, lend or hold it. Using it in another game needs that game to read the contract and support the item, so cross-game use is a partnership decision, not a property of the token. Our [NFT development](/service/nft-development-company) and [GameFi smart contract suite](/service/gamefi-smart-contract-suite) pages cover the contract work."
      },
      {
        type: "subheading",
        text: "Player-owned economies and marketplaces"
      },
      {
        type: "paragraph",
        text: "A marketplace lets players trade items with each other for in-game currency, tokens or, through a payment partner, money. The studio sets listing rules, fees and which items can trade. Creator royalties can be declared with [ERC-2981](https://eips.ethereum.org/EIPS/eip-2981), but the standard says payment is voluntary, and major marketplaces made creator fees optional from 2023 ([The Block, August 2023](https://www.theblock.co/post/246095/opensea-disables-royalty-enforcement-tool-makes-creator-fees-optional)). Royalty income is therefore reliable on your own marketplace and uncertain elsewhere; see [NFT royalties for game assets](/service/nft-game-asset-royalties)."
      },
      {
        type: "subheading",
        text: "Reward and play-to-earn mechanics, rebuilt"
      },
      {
        type: "paragraph",
        text: "Reward systems can still pay players for competitive performance, content creation and time played. The design challenge the live page named remains the central one: rewards must not inflate token supply faster than demand grows. Current designs separate a non-tradeable soft currency for everyday play from a capped, tradeable token or item earned through competition or seasons, cap emission by active players, and fund prizes from revenue. We model this before writing code, using a tool such as our [token economics simulator](/calculators/token-economics-simulator) as a starting point."
      },
      {
        type: "subheading",
        text: "Item rentals and guilds"
      },
      {
        type: "paragraph",
        text: "Scholarships are now best handled as rentals. [ERC-4907](https://eips.ethereum.org/EIPS/eip-4907) lets an owner grant a time-limited \"user\" role on an NFT, so a player can use an item without being able to sell it. Revenue sharing between owner and player is a separate contract, and if it is paid in a tradeable token it raises the money transmission and tax questions covered below."
      },
      {
        type: "subheading",
        text: "Provable randomness and item drops"
      },
      {
        type: "paragraph",
        text: "Drop rates and crafting outcomes can use verifiable randomness, such as [Chainlink VRF](/howto/how-to-integrate-chainlink-vrf), so players and auditors can check that results were not manipulated. Provable fairness does not settle the legal question: a paid, randomized reward with a resale value can look like gambling under state law and is restricted by Google Play, as the regulatory section explains."
      },
      {
        type: "subheading",
        text: "Tournaments and prize pools"
      },
      {
        type: "paragraph",
        text: "Entry fees, prize pools and burns of entry fees can run on contracts that pay winners automatically and publish results. Skill-based competitions with fixed prizes are treated differently from games of chance in most states, but the line is state law and needs counsel's review before launch, especially where entry is paid in a token."
      },
      {
        type: "subheading",
        text: "Player wallets without the friction"
      },
      {
        type: "paragraph",
        text: "Most players do not want a seed phrase. Embedded wallets created at sign-in with an email or social login, account abstraction under [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337), and gas sponsorship let a studio pay transaction fees so the player never buys a token to play. Self-custody is offered to players who ask for it. Our [crypto wallet development](/service/crypto-wallet-development) page and the [custodial vs non-custodial wallet comparison](/comparison/custodial-vs-non-custodial-wallet) cover the trade-offs."
      },
      {
        type: "subheading",
        text: "Adding blockchain to an existing Unity or Unreal game"
      },
      {
        type: "paragraph",
        text: "You do not need to rebuild a game to add ownership. We integrate an engine SDK into the existing client for wallet sign-in, NFT inventory loading, token balance display and transaction signing, and connect the game server to the contracts for reward calculation and minting. The game client is not rebuilt; blockchain is added as a module, and the store versions that cannot carry it simply hide it."
      },
      {
        type: "heading",
        text: "How an Owned Item Moves, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the path of an item a player earns, trades and cashes out in a typical design. The chain records ownership and transfers; the game server keeps authority over gameplay."
      },
      {
        type: "list",
        items: [
          "Step 1: The player earns or buys the item in the game. The game server validates the result, as it does today.",
          "Step 2: The server mints the item, or assigns it from inventory, to the player's wallet. With an embedded wallet and gas sponsorship the player sees no fee.",
          "Step 3: The item's metadata points to art and attributes stored off-chain, with a content hash so changes are detectable.",
          "Step 4: The player lists the item on the studio's marketplace. The contract enforces listing rules and fees, and records the sale.",
          "Step 5: The buyer pays in in-game currency or a token. Where real money is involved, a licensed payment or on-ramp partner handles it, with identity checks and sanctions screening.",
          "Step 6: If the player wants to cash out, the same licensed partner converts tokens to money. The studio does not hold or transmit player funds itself unless it is licensed to.",
          "Step 7: The game reads ownership from the chain at sign-in, and the store builds that cannot carry blockchain features show only the gameplay version."
        ]
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "paragraph",
        text: "The ledger should hold the facts that players and other parties must be able to verify without trusting your database: who owns what, what was traded and what the rules are. Everything else stays in your game stack."
      },
      {
        type: "table",
        headers: [
          "Layer",
          "On-chain",
          "Off-chain (your systems)"
        ],
        rows: [
          [
            "Items",
            "Token ID, owner, item type, supply caps, rental user and expiry",
            "Art, 3D models, animations, full stat tables"
          ],
          [
            "Progress",
            "Periodic commitments of item attributes or season results",
            "Match state, physics, moves, matchmaking"
          ],
          [
            "Economy",
            "Token supply, emission and burn rules, marketplace fees",
            "Soft currency balances, pricing tests, analytics"
          ],
          [
            "Trading",
            "Listings, sales, royalty declarations",
            "Fraud and bot detection, customer support"
          ],
          [
            "Players",
            "Wallet addresses",
            "Accounts, emails, age data, payment details, chat"
          ],
          [
            "Compliance",
            "Allowlists or blocklists of addresses where required",
            "Identity checks, sanctions screening detail, tax records"
          ]
        ]
      },
      {
        type: "subheading",
        text: "Why gameplay stays on your servers"
      },
      {
        type: "paragraph",
        text: "Putting game logic on a public chain makes every move a paid, public transaction that cheaters can read in advance. Authoritative servers remain the right place for gameplay, anti-cheat and matchmaking. The chain records outcomes that matter for ownership."
      },
      {
        type: "subheading",
        text: "Where item metadata lives"
      },
      {
        type: "paragraph",
        text: "Images and attributes are usually stored on a content-addressed network such as IPFS or Arweave, or on the studio's servers with a hash recorded on-chain. Each option trades permanence against the ability to update an item; our [IPFS vs Arweave vs on-chain comparison](/comparison/ipfs-vs-arweave-vs-on-chain-nft) explains the choice. Player personal data, including age, never goes on-chain."
      },
      {
        type: "heading",
        text: "Designing an Economy That Survives a Falling Token Price"
      },
      {
        type: "paragraph",
        text: "The tokenomics model is the part of a blockchain game that most often decides whether it lasts. We build it as a quantitative model, not a whitepaper table, and the development team, your counsel and your investors work from the same document."
      },
      {
        type: "list",
        items: [
          "Supply and emission: total and circulating supply, emission per active player, vesting for team and investors, and the point at which unlocked supply exceeds plausible demand.",
          "Sinks: what players must spend tokens on to keep playing, such as crafting, repairs, upgrades and entry fees, and whether those sinks still work when the price falls.",
          "Two currencies: a non-tradeable soft currency for everyday play and a capped tradeable token or item layer, so routine rewards do not create selling pressure.",
          "Revenue linkage: prizes and rewards funded by game revenue such as item sales, battle passes and marketplace fees, rather than by new token issuance.",
          "Stress tests: a large token price fall, a halving of new players, a whale exit and bot farming, with the model's response to each.",
          "Controls: who can change emission parameters, how players are told, and which limits are fixed in the contract."
        ]
      },
      {
        type: "paragraph",
        text: "The live version of this page described a mobile strategy game case study with a token up 34% after six months. That example appears on our site only as an [illustrative tokenomics case study](/case-studies/case-study-gamefi-tokenomics-bear-market), not a verified client result, so we do not rely on it here. The method is what matters: model first, stress-test, and change the design before the build. For a detailed design engagement, see [blockchain gaming economy design](/service/blockchain-gaming-economy-design) and [token burn mechanisms](/service/token-burn-mechanisms)."
      },
      {
        type: "heading",
        text: "Choosing a Chain for a Game in 2026"
      },
      {
        type: "paragraph",
        text: "Chain choice follows from your players, your engine, the stores you ship on and who pays transaction fees. Several networks that game studios relied on changed status in 2025 and 2026, so check the current state before committing."
      },
      {
        type: "table",
        headers: [
          "Option",
          "Best fit",
          "Status and cautions (December 2026)"
        ],
        rows: [
          [
            "Immutable Chain (Immutable zkEVM)",
            "Studios wanting a game-focused EVM chain with a player wallet (Passport) and gas sponsorship",
            "Immutable X closed on 11 February 2026 and remaining assets moved to Immutable zkEVM in March 2026 ([Immutable migration repository](https://github.com/immutable/imx-migration-contracts)). Immutable scaled back its own game development in 2026"
          ],
          [
            "Ronin",
            "Games that want Ronin's player base and marketplace",
            "Became an OP Stack layer 2 on Ethereum in May 2026, keeping RON as the gas token ([Ronin, May 2026](https://blog.roninchain.com/p/ronin-is-home)). The 2022 bridge hack is covered above"
          ],
          [
            "Avalanche L1s (formerly subnets)",
            "Studios that want their own chain with a custom gas token or gasless play",
            "Renamed and made cheaper to run by the Avalanche9000 upgrade in December 2024 ([Avalanche Builder Hub](https://build.avax.network/blog/etna-changes)). Used by Nexon's Henesys, Gunzilla's GUNZ and Beam. You run or pay for validators"
          ],
          [
            "Arbitrum Orbit and other layer 3 chains",
            "Large games that need dedicated block space and control of fees",
            "Xai runs as a gaming layer 3. Proof of Play retired its two Pirate Nation chains in 2025 when the game closed; a dedicated chain is a fixed monthly cost whether players come or not. See [Arbitrum development](/technologies/arbitrum-development)"
          ],
          [
            "Polygon PoS",
            "Mobile and browser games wanting a widely supported, low-fee EVM chain",
            "Fees are low but vary with congestion. Polygon's zkEVM rollup was shut down in 2026 ([Polygon](https://polygon.technology/solutions/polygon-zkevm)); Polygon PoS was not affected. See [Polygon development](/technologies/polygon-blockchain-development)"
          ],
          [
            "Solana",
            "Games with frequent on-chain actions and teams comfortable with Rust",
            "Sub-second block times; finality is improving with 2026 upgrades. Not EVM-compatible, so tooling and audits differ"
          ],
          [
            "Base, Abstract and other consumer layer 2s",
            "Casual and social games aimed at mainstream wallets",
            "Low fees, large consumer wallet reach; fewer game-specific tools than Immutable or Ronin"
          ],
          [
            "No chain",
            "Games whose players want items but not resale outside your game",
            "A server-side inventory with signed receipts gives you most of the experience with none of the store or securities exposure"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "For most studios adding ownership to one game, an established EVM chain with gas sponsorship is the lower-risk start. A dedicated chain makes sense only when transaction volume and control needs justify a fixed running cost. Our [Avalanche development](/technologies/avalanche-blockchain-development) page covers L1 builds."
      },
      {
        type: "heading",
        text: "App Store, Google Play and Steam Rules for Blockchain Games"
      },
      {
        type: "paragraph",
        text: "Distribution rules decide what a blockchain game can do on each platform. They change, so we check the current text in discovery and design each store build to fit."
      },
      {
        type: "table",
        headers: [
          "Platform",
          "What it allows (December 2026)",
          "Design consequence"
        ],
        rows: [
          [
            "Steam",
            "Does not accept \"applications built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs\" ([Steamworks onboarding](https://partner.steamgames.com/doc/gettingstarted/onboarding))",
            "A Steam build must leave out NFT and token features, or the game ships elsewhere on PC"
          ],
          [
            "Apple App Store",
            "Apps may sell NFT-related services through in-app purchase and show users their own NFTs, \"provided that NFT ownership does not unlock features or functionality within the app.\" Crypto apps may not offer currency for tasks such as downloading other apps ([App Review Guidelines 3.1.1 and 3.1.5](https://developer.apple.com/app-store/review/guidelines/))",
            "Owned items cannot grant gameplay advantages in the iOS build. US storefront apps may link to outside purchase options; that rule is under Supreme Court review, with argument set for January 2027"
          ],
          [
            "Google Play",
            "Apps that sell or let users earn tokenized digital assets must declare it, label in-app products that are tokenized assets, and may not \"promote or glamorize any potential earning from playing or trading activities.\" NFTs of unknown value may not be sold for money outside approved gambling apps ([Google Play blockchain-based content policy](https://support.google.com/googleplay/android-developer/answer/13607354))",
            "No randomized paid NFT packs, no earnings marketing, purchased NFTs must be used in the game"
          ],
          [
            "Epic Games Store",
            "Said in 2021 it would accept blockchain games that follow relevant laws, disclose their terms and are age-rated ([Game Developer, October 2021](https://www.gamedeveloper.com/business/epic-games-store-to-welcome-games-that-use-blockchain-tech))",
            "The main PC store option for blockchain features; terms and age rating must be in place"
          ],
          [
            "Web and direct download",
            "No store rules apply; your own terms and payment partners do",
            "Common place for marketplace, wallet and cash-out features linked from store builds where allowed"
          ]
        ]
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "Rules for blockchain games come from several regulators at once, and several changed in 2025 and 2026. This section summarizes the main questions as of 3 December 2026. It is not legal advice; your counsel decides how they apply to your game."
      },
      {
        type: "subheading",
        text: "Securities: is your token or item a security?"
      },
      {
        type: "paragraph",
        text: "The SEC and CFTC issued a joint interpretation in March 2026 that sorts crypto assets into categories. It describes a \"digital collectible\" as an asset \"designed to be collected and/or used\" that may convey rights to \"in-game items\", says video games use collectibles such as \"video game 'skins'\", and treats digital collectibles as not themselves securities ([SEC and CFTC interpretation, Release 33-11412, effective 23 March 2026](https://www.sec.gov/files/rules/interp/2026/33-11412.pdf)). The same release says a non-security asset can still be sold subject to an investment contract. How you sell matters: in 2023 the SEC settled with [Impact Theory](https://www.sec.gov/newsroom/press-releases/2023-163) and [Stoner Cats 2](https://www.sec.gov/newsroom/press-releases/2023-178) over NFTs marketed with the prospect of profit. A fungible game token sold to fund development, or promoted for price gains, needs securities counsel. The SEC proposed \"Regulation Crypto Assets\", including offering exemptions, in August 2026 ([SEC, August 2026](https://www.sec.gov/newsroom/press-releases/2026-76-sec-proposes-new-regulation-crypto-assets)); it had not been adopted as of December 2026."
      },
      {
        type: "subheading",
        text: "Commodities and market structure"
      },
      {
        type: "paragraph",
        text: "Tokens that are not securities and trade on exchanges may be commodities, where the CFTC can act against fraud and manipulation; the March 2026 release says the CFTC will apply its rules consistently with the SEC's interpretation. The CLARITY Act, which would give the CFTC fuller authority over spot digital commodity markets, passed the House in July 2025 but failed a Senate procedural vote in September 2026 and is not law."
      },
      {
        type: "subheading",
        text: "Money transmission and cash-out"
      },
      {
        type: "paragraph",
        text: "If players can exchange a game token for money or other crypto, the business that accepts and transmits that value may be a money transmitter. FinCEN's 2019 guidance applies money transmission rules to convertible virtual currency, which it defines by function, not label ([FinCEN, May 2019](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf)). States license money transmitters separately; 31 states have enacted the Money Transmission Modernization Act in full or in part ([CSBS, November 2026](https://www.csbs.org/node/231461)). New York's virtual currency rule excludes digital units used solely within online gaming platforms that cannot be converted into money or virtual currency ([23 NYCRR 200.2](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.2)). A tradeable token falls outside that exclusion. Most studios avoid holding player funds by routing purchases and cash-out through a licensed partner."
      },
      {
        type: "subheading",
        text: "Loot boxes, sweepstakes and gambling"
      },
      {
        type: "paragraph",
        text: "State gambling laws generally turn on three elements: a prize, chance and consideration. A paid, randomized drop of an NFT that can be resold has all three. The FTC's January 2025 order against the maker of Genshin Impact included a $20 million penalty, banned loot box sales to under-16s without parental consent and required odds disclosure ([FTC, January 2025](https://www.ftc.gov/news-events/news/press-releases/2025/01/genshin-impact-game-developer-will-be-banned-selling-lootboxes-teens-under-16-without-parental)). Several states banned dual-currency online sweepstakes in 2025 and 2026, including New York ([S5935A, signed December 2025](https://www.nysenate.gov/legislation/bills/2025/S5935/amendment/A)) and California, so \"sweeps\" designs that pair a free coin with a redeemable one carry real risk."
      },
      {
        type: "subheading",
        text: "Children's privacy and dark patterns"
      },
      {
        type: "paragraph",
        text: "If children under 13 play, the FTC's amended COPPA Rule applies: it took effect on 23 June 2025, with compliance required by 22 April 2026, and requires separate parental consent before disclosing children's data to third parties and a written data retention policy ([Federal Register, April 2025](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)). In December 2022 Epic Games agreed to a $275 million COPPA penalty and $245 million in refunds over design that led players into unwanted purchases ([FTC, December 2022](https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations)). Purchase and trading flows need clear prices, confirmation steps and easy cancellation, and wallet features need age gating."
      },
      {
        type: "subheading",
        text: "Sanctions and taxes"
      },
      {
        type: "paragraph",
        text: "Payments and payouts in digital assets carry the same OFAC sanctions obligations as other payments, and wallet addresses can appear on OFAC's list, as the Ronin attacker's did. Marketplaces and cash-out partners screen addresses. For tax, the IRS treats NFTs as digital assets, and custodial brokers report gross proceeds on Form 1099-DA for transactions from 1 January 2025 ([IRS digital assets](https://www.irs.gov/filing/digital-assets))."
      },
      {
        type: "table",
        headers: [
          "Question",
          "Main source",
          "What it changes in the build"
        ],
        rows: [
          [
            "Is the token or item a security?",
            "Securities Act; SEC and CFTC interpretation (March 2026)",
            "Item design, sale terms and marketing reviewed by counsel"
          ],
          [
            "Can players cash out?",
            "FinCEN 2019 guidance; state money transmitter laws; NY 23 NYCRR 200",
            "Licensed payment or on-ramp partner; no studio custody of funds"
          ],
          [
            "Are paid random drops gambling?",
            "State gambling and sweepstakes laws; Google Play policy",
            "Fixed-content packs or odds disclosure; no paid random NFTs outside licensed gambling"
          ],
          [
            "Do children play?",
            "COPPA Rule as amended (compliance by 22 April 2026)",
            "Age gate, parental consent, no child data on-chain, limited trading"
          ],
          [
            "Are purchase flows fair?",
            "FTC Act; Epic (2022) and Genshin (2025) orders",
            "Clear prices, confirmations, refunds and odds"
          ],
          [
            "Sanctions and tax",
            "OFAC rules; IRS Form 1099-DA",
            "Address screening; partner reporting"
          ]
        ]
      },
      {
        type: "heading",
        text: "The LEVEL Delivery Method"
      },
      {
        type: "paragraph",
        text: "LEVEL is the five-stage method we use for blockchain game projects. Each stage ends with a named document, so your design, engineering, legal and finance teams can review it before the next stage starts."
      },
      {
        type: "list",
        items: [
          "L: Loop, legal and platform map (weeks 1–3). We define which part of the game loop the chain touches, which stores the game ships on and their current rules, whether tokens can be exchanged for money, and whether children play, with your counsel. Output: Platform and Obligations Register.",
          "E: Economy model and fit decision (weeks 2–6). Supply, emission, sinks, revenue linkage and stress tests, compared with a no-chain design that gives players most of the value. Output: Economy Model and Fit Assessment, including a written recommendation not to build if the numbers do not work.",
          "V: Vault, wallet and chain architecture (weeks 4–8). Chain choice, wallet and gas sponsorship design, key management, bridge policy, metadata storage and the on-chain and off-chain split. Output: Solution Architecture and Key Management Plan.",
          "E: Engineering and engine integration (weeks 8–24 for a typical integration). Contracts, game server integration, Unity or Unreal SDK work, marketplace and store-specific builds. Output: tested release with an Integration Test Report and an economy simulation run against the built contracts.",
          "L: Launch review and live operations (final 4–6 weeks, then ongoing). Independent smart contract review, economic attack review, a capped soft launch, monitoring and a pause control. Output: Audit Report, Launch Runbook and live economy dashboard."
        ]
      },
      {
        type: "paragraph",
        text: "Contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so live games also get withdrawal limits, monitoring and an incident plan."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. Scope, the number of item types and integrations, and review depth set the final price. We give a fixed-scope proposal after discovery."
      },
      {
        type: "table",
        headers: [
          "Engagement",
          "Starting from",
          "Typical timeline"
        ],
        rows: [
          [
            "Tokenomics and economy design only",
            "$15,000–$40,000, depending on scope",
            "3–6 weeks"
          ],
          [
            "Wallet sign-in and NFT inventory in an existing game",
            "$15,000, depending on scope",
            "6–10 weeks"
          ],
          [
            "NFT in-game asset system with marketplace contracts",
            "$70,000, depending on scope",
            "14–20 weeks"
          ],
          [
            "Reward or play-to-earn layer added to an existing Unity game",
            "$85,000, depending on scope",
            "14–22 weeks"
          ],
          [
            "Full GameFi platform (game, contracts and marketplace)",
            "$150,000; most land between $300,000 and $400,000, depending on scope",
            "28–36 weeks typical; 20 weeks minimum, 48 for complex builds"
          ],
          [
            "Running costs after launch",
            "$500–$3,000 a month for blockchain infrastructure, plus game server and monitoring costs",
            "Ongoing"
          ]
        ]
      },
      {
        type: "list",
        items: [
          "The number of item types, dynamic attributes and crafting or breeding rules",
          "Engine and platform: Unity or Unreal, mobile, browser or PC, and how many store-specific builds are needed",
          "Economy complexity: one or two currencies, staking, tournaments and rentals",
          "Wallets and fees: embedded wallets, gas sponsorship budget and self-custody options",
          "Payments and cash-out partners, and the legal review of tokens, drops and sweepstakes risk",
          "Review depth: contract audit, economic attack review and soft-launch monitoring"
        ]
      },
      {
        type: "paragraph",
        text: "Line items are broken down in our [GameFi development cost guide](/cost/gamefi-development-cost) and [NFT development cost guide](/cost/nft-development-cost). Timelines assume completed discovery and specification; skipping the specification stage typically adds about twice its length in development delays."
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "paragraph",
        text: "We recommend against on-chain features in these situations, and we say so in the Fit Assessment:"
      },
      {
        type: "list",
        items: [
          "Players do not want to trade items outside your game. A server-side inventory is cheaper and avoids store and securities exposure.",
          "The game is not fun without the rewards. Tokens will attract players who leave when prices fall.",
          "The business plan depends on token sales or rising token prices to fund development. That is a securities question first and a game second.",
          "Your main platform is Steam, or your iOS design needs owned items to unlock gameplay. The stores will not allow it.",
          "A large share of players are under 13, and the design involves trading or cash-out.",
          "The design depends on paid random drops of resellable items. We will not build that without a gambling licence route.",
          "Transaction volume does not justify a dedicated chain, but the plan includes one."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Game Vendor"
      },
      {
        type: "table",
        headers: [
          "Area",
          "Clickmasters",
          "Typical blockchain game vendor"
        ],
        rows: [
          [
            "Starting point",
            "Loop, platform and regulatory map, then an economy model, before contract code",
            "Often starts with token and NFT contracts"
          ],
          [
            "Fit assessment",
            "Written no-go option, including a no-chain design",
            "Rarely; scope usually starts at the build"
          ],
          [
            "Economy",
            "Quantitative model with stress tests reviewed with your team",
            "Often a vesting table in a whitepaper"
          ],
          [
            "Store rules",
            "Steam, Apple and Google Play builds planned in discovery",
            "Sometimes discovered at submission"
          ],
          [
            "Regulation",
            "Securities, money transmission, gambling and COPPA questions listed for your counsel",
            "Rarely discussed"
          ],
          [
            "Player experience",
            "Embedded wallets and gas sponsorship as default",
            "Often requires players to buy crypto first"
          ],
          [
            "Security",
            "Independent contract review, economic attack review, key management plan and withdrawal limits",
            "Varies"
          ],
          [
            "Chain choice",
            "Chosen against written criteria, including no chain",
            "Often defaults to the chain the team knows"
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal",
            "Often hourly with open scope"
          ],
          [
            "Where we are not the right choice",
            "We are not a game art or full-service game studio for a whole title, and we do not run token sales or market tokens. If you need a complete game built from concept, a game studio partner leads and we build the blockchain layer",
            "Full-service game studios build the whole game but may treat blockchain as an add-on"
          ]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Game Studios"
      },
      {
        type: "list",
        items: [
          "[GameFi development](/service/gamefi-development-company): full GameFi builds, from contracts to marketplace.",
          "[Sustainable play-to-earn design](/service/sustainable-play-to-earn-design): reward models that do not depend on new buyers.",
          "[Blockchain gaming economy design](/service/blockchain-gaming-economy-design): acquisition, retention and player segments.",
          "[GameFi smart contract suite](/service/gamefi-smart-contract-suite): token, NFT, staking and tournament contracts.",
          "[GameFi vs traditional gaming](/comparison/gamefi-vs-traditional-gaming): how the economic models differ.",
          "[GameFi development FAQ](/faqs/gamefi-development-faq): short answers on death spirals, scholarships and chains.",
          "[Hire GameFi developers](/hire/hire-gamefi-developer): team extension for studios with their own engineers.",
          "[Blockchain development for media and entertainment](/industries/blockchain-development-media): rights, royalties and fan products for studios and labels."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does blockchain game development cost?",
        answer: "It depends on scope. Economy design alone starts from $15,000–$40,000. Adding wallet sign-in and NFT inventory to an existing game starts from about $15,000, an NFT asset system with marketplace contracts from about $70,000, and a reward or play-to-earn layer for an existing Unity game from about $85,000. A full GameFi platform starts from $150,000, and most land between $300,000 and $400,000. We give a fixed-scope proposal after discovery."
      },
      {
        question: "How long does it take to build a blockchain game?",
        answer: "Economy design takes 3–6 weeks. Adding blockchain features to an existing game typically takes 14–22 weeks. A full GameFi platform takes 28–36 weeks in a typical case, with 20 weeks as a minimum and about 48 for complex builds. These timelines assume discovery and specification are complete; skipping specification usually costs more time later."
      },
      {
        question: "What blockchain should we build our game on?",
        answer: "Choose on players, engine, stores and fees rather than headline speed. For most studios an established EVM chain with gas sponsorship, such as Immutable zkEVM, Polygon PoS or a consumer layer 2, is the lower-risk start. Ronin suits games that want its player base. Avalanche L1s and Arbitrum layer 3s suit large games that need their own chain and can carry its cost. Solana suits teams comfortable with Rust. Immutable X closed in 2026, so new games should not target it."
      },
      {
        question: "Can we add blockchain to our existing Unity game?",
        answer: "Yes. We integrate an engine SDK for wallet sign-in, NFT inventory loading, token balance display and transaction signing, and connect your game server to the contracts. The client is not rebuilt. Wallet and inventory features start from about $15,000; a full reward or play-to-earn layer starts from about $85,000, depending on scope. Store builds that cannot carry blockchain features hide them."
      },
      {
        question: "Can blockchain games be published on Steam, the App Store and Google Play?",
        answer: "Not in the same form everywhere. Steam does not accept games that issue or allow exchange of cryptocurrencies or NFTs. Apple allows NFT services through in-app purchase but NFT ownership may not unlock features in the app. Google Play allows tokenized assets with declarations and disclosures, but not earnings marketing or paid NFTs of unknown value outside approved gambling apps. Epic Games Store accepts blockchain games that meet its conditions."
      },
      {
        question: "Are in-game NFTs or game tokens securities?",
        answer: "In-game items and skins sold for use in a game are described as digital collectibles, not themselves securities, in the SEC and CFTC's March 2026 interpretation. An item or token can still be sold as part of an investment contract if it is marketed with the prospect of profit from the studio's efforts, as in the SEC's 2023 NFT settlements. Fungible tokens sold to fund development need securities counsel before launch."
      },
      {
        question: "Is play-to-earn still viable?",
        answer: "Not in its 2021 form, where new players' purchases paid existing players. Most games built that way have declined or closed. Rewards are still viable when the game is worth playing without them, everyday rewards use a non-tradeable currency, tradeable rewards are capped and earned through competition or seasons, and prizes are funded by game revenue. Store rules also limit how earnings can be marketed."
      },
      {
        question: "How do you prevent a token death spiral?",
        answer: "By modelling the economy before building it. We set emission per active player rather than on a fixed schedule, add sinks players use in normal play, separate everyday currency from the tradeable token, fund rewards from revenue, and stress-test the model against a large price fall, a drop in new players and bot farming. Parameters that can change are governed and disclosed."
      },
      {
        question: "Do players need a crypto wallet?",
        answer: "Not to start. Embedded wallets can be created at sign-in with an email or social login, and gas sponsorship lets the studio pay transaction fees, so players never buy crypto to play. Players who want full control can connect their own wallet. Where children may play, wallet and trading features need age gating and parental consent."
      },
      {
        question: "Are NFT loot boxes legal in the US?",
        answer: "It depends on state law and design. A paid, randomized drop of an item that can be resold for value can meet the prize, chance and consideration test for gambling. Google Play does not allow paid NFTs of unknown value outside approved gambling apps, and the FTC's 2025 Genshin Impact order required odds disclosure and parental consent for under-16s. Fixed-content packs with disclosed odds are the safer pattern."
      },
      {
        question: "Can players use their NFT items in other games?",
        answer: "Only if the other game chooses to support them. An NFT proves ownership on a chain any game can read, but each game decides whether to recognise an item and what it does, and art, balance and licensing have to be agreed between studios. Plan cross-game use as a partnership, and do not promise it to players before it exists."
      },
      {
        question: "What happened to the Ronin bridge, and what does it teach?",
        answer: "In March 2022 attackers took control of five of the nine validator keys securing Axie Infinity's Ronin bridge and withdrew more than $600 million in ETH and USDC. The FBI attributed the attack to North Korea's Lazarus Group. Four of the keys were held by one company. The lesson is to avoid custom bridges where possible, spread keys across independent parties, cap withdrawals and monitor flows."
      }
    ],
    cta: {
      title: "Discuss Your Blockchain Game Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your game loop, the stores you ship on and the rules that apply, 2) we model the economy and compare it with a no-chain design, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Game Economy Assessment"
    }
  },
  {
    id: 6,
    slug: "blockchain-development-energy",
    title: "Blockchain Development for Energy — Renewable Energy Certificates, Carbon Credits, Hourly Matching and Peer-to-Peer Trading",
    excerpt: "Blockchain development for energy: REC and carbon credit platforms, hourly certificates and peer-to-peer trading, built around registry, FERC and state rules.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "22 min read",
    image: "/assets/energy-industry.svg",
    hero: {
      badge: "ENERGY",
      title: "Blockchain Development for Energy: RECs, Carbon Credits, P2P Trading",
      description: "We build renewable energy certificate platforms, carbon credit tokenization systems and peer-to-peer energy trading software for generators, utilities, traders and corporate buyers. The registry that issues a certificate stays the record that counts, and meter and project data are checked before anything goes on a ledger. FERC, state utility and registry rules are mapped before you commit a budget."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Registry stays the source of truth",
      "FERC and state rules mapped first",
      "Independent contract review before launch"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for energy is the design and engineering of shared ledgers, smart contracts and integrations that record who owns an energy attribute, such as a renewable energy certificate or a carbon credit, how it was traded and when it was retired. The issuing registry stays authoritative; the ledger adds a record every party can check."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Energy Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that issue, trade, buy or account for energy attributes: renewable generators and developers selling certificates, utilities and retail suppliers running green tariffs, brokers and marketplaces, DER aggregators and community energy projects, hydrogen and clean fuel producers that must prove where their power came from, and corporate buyers reporting Scope 2 emissions. The question we help answer is narrower than \"should energy use blockchain\". It is whether several organizations need one record of who owns an attribute and when it was used, whether the data feeding that record can be trusted, and whether the registries and regulators you depend on will accept the design."
      },
      {
        type: "paragraph",
        text: "The live version of this page named three uses: renewable energy certificate (REC) tokenization, carbon credit tokenization and peer-to-peer energy trading. All three stay. What has changed since 2022 is how they have to be built. Carbon registries restrict tokens made without their consent, US REC tracking systems now issue hourly certificates, and most US states still do not let a household sell electricity to a neighbour. A ledger that ignores those facts creates a second record that nobody recognizes."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On an energy project the first deliverable is not a token contract. It is a market and obligations map: which registry issues the attribute, what its terms allow, who must be able to verify each transfer, which meters and data sources feed the record, and which federal and state rules apply to the transaction."
      },
      {
        type: "heading",
        text: "How US Energy Attribute Markets Work Today"
      },
      {
        type: "paragraph",
        text: "A REC represents the legal property rights to the environmental attributes of one megawatt-hour of renewable electricity, and the REC owner holds the exclusive right to claim using that electricity ([EPA Green Power Partnership](https://www.epa.gov/green-power-markets/renewable-energy-certificates-recs)). RECs are issued, transferred and retired in regional tracking systems, not on public blockchains. Each certificate carries a serial number, the generator, the fuel type, the location and the vintage. Retirement in the tracking system is what supports a claim."
      },
      {
        type: "table",
        headers: [
          "Tracking system",
          "Coverage",
          "Notes (December 2026)"
        ],
        rows: [
          [
            "M-RETS (now CleanCounts)",
            "Midwest and many voluntary-market states",
            "Founded in 2007 as M-RETS and now operating as CleanCounts. Has tracked hourly RECs since 2019, and completed its first hourly REC transaction with Google in 2021 ([M-RETS](https://www.mrets.org/hourlydata))"
          ],
          [
            "PJM-GATS (PJM-EIS)",
            "PJM region, 13 states and DC",
            "Began issuing hourly, time-stamped certificates in March 2023 ([PJM Inside Lines](https://insidelines.pjm.com/pjm-eis-to-produce-energy-certificates-hourly/)); hourly trading followed in 2024"
          ],
          [
            "ERCOT REC Trading Program",
            "Texas (ERCOT region)",
            "The state's mandatory renewable portfolio standard was retired under House Bill 1500, effective 1 September 2025; ERCOT continues to run a voluntary REC trading program"
          ],
          [
            "WREGIS",
            "Western Interconnection",
            "Run by WECC since 2006; moved to M-RETS software in November 2022. WECC papers in 2025 proposed separating WREGIS from WECC"
          ],
          [
            "NAR (Xpansiv)",
            "About 30 US states and Canadian provinces plus Puerto Rico and Guam",
            "Issues RECs, hourly RECs and zero-emission certificates ([Xpansiv](https://www.xpansiv.com/registries/nar-renewable-energy-registry)); issued the first hourly RECs in Texas in July 2026"
          ],
          [
            "NEPOOL-GIS, NYGATS and others",
            "New England, New York and state programs",
            "Track all generation attributes, not only renewables"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Carbon credits are a different instrument. A carbon credit represents one metric ton of carbon dioxide equivalent avoided or removed by a project and is issued by a crediting program such as Verra, Gold Standard, the American Carbon Registry or the Climate Action Reserve. The voluntary carbon market is smaller and more volatile than often claimed: Ecosystem Marketplace measured transactions worth $723 million in 2023 and $535 million in 2024, down from a record $2.1 billion in 2021 ([Forest Trends, 2025](https://www.forest-trends.org/pressroom/benchmark-report-finds-the-voluntary-carbon-market-in-transition-demand-holding-steady-as-turnover-stabilizes/)). We do not size projects on market forecasts."
      },
      {
        type: "heading",
        text: "Where Energy Blockchain Projects Stand, and What Stopped"
      },
      {
        type: "paragraph",
        text: "The table lists named, public projects and their status as of December 2026. It records which patterns lasted. It is not an endorsement of any company, network or token."
      },
      {
        type: "table",
        headers: [
          "Project",
          "What it does",
          "Status (December 2026)"
        ],
        rows: [
          [
            "Powerledger TraceX",
            "REC marketplace on Powerledger's ledger",
            "Running. Integrated with M-RETS, with purchases written back to the buyer's M-RETS account ([Powerledger](https://powerledger.io/clients/m-rets-united-states/)), and with the ERCOT registry from July 2025 ([Powerledger, July 2025](https://abnnewswire.net/press/en/133207/))"
          ],
          [
            "Energy Web",
            "Nonprofit building open-source tools for energy markets",
            "Running. Now presents Green Proofs, book-and-claim registries for environmental commodities, and a data backbone for grid operations ([Energy Web](https://www.energyweb.org/))"
          ],
          [
            "Kinexys by J.P. Morgan",
            "Tokenizing carbon credits at the registry layer",
            "Testing announced July 2025 with EcoRegistry, the International Carbon Registry and S&P Global; Kinexys said it is \"not an authority on\" credit quality ([J.P. Morgan](https://www.jpmorgan.com/payments/newsroom/kda-blockchain-carbon-market-tokenization))"
          ],
          [
            "Toucan and KlimaDAO",
            "Bridged Verra credits into tokens and pooled them",
            "Scaled back. Verra stopped tokens based on retired credits in May 2022. Admin control of Toucan's BCT pool passed to KlimaDAO in 2024, and Toucan moved to open-source licences in 2025 ([Toucan docs](https://docs.toucan.earth/resources/frequently-asked-questions/faq-for-transition-to-open-source))"
          ],
          [
            "Brooklyn Microgrid (LO3 Energy)",
            "Neighbourhood solar trading in New York",
            "Trading limited to energy attributes in a state-approved sandbox, because New York law reserved energy sales to utilities and retail providers. Later status not confirmed"
          ],
          [
            "Vermont Green (Green Mountain Power and LO3)",
            "REC auctions between local solar owners and businesses",
            "Pilot launched December 2019 for up to 50 businesses, subject to state approval. Later status not confirmed"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Three patterns stand out. Projects that lasted connect to the issuing registry rather than replacing it. Projects that bridged credits without the registry's consent were cut off by the registry. And US peer-to-peer pilots traded certificates or attributes, not electricity, because state utility law did not allow the physical sale."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Energy Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. A second registry that nobody recognizes"
      },
      {
        type: "paragraph",
        text: "When a token is created from a certificate but the certificate stays live in its registry, the same megawatt-hour or ton can be claimed twice: once by the token holder and once by whoever holds or retires the registry record. That is the double counting the live page set out to prevent. In 2021 and 2022, credits retired on Verra's registry were turned into tokens that kept trading. On 25 May 2022 Verra prohibited \"creating instruments or tokens based on retired credits\" and proposed immobilizing credits in registry accounts instead ([Verra, May 2022](https://verra.org/verra-addresses-crypto-instruments-and-tokens/)). Verra's registry terms already required its written consent for instruments linked to its credits ([Verra, November 2021](https://verra.org/statement-on-crypto/)). Prevention: get the registry's consent, lock or immobilize the certificate before a token exists, write retirements back to the registry, and treat the registry record as the one that counts."
      },
      {
        type: "subheading",
        text: "2. Data the ledger cannot verify"
      },
      {
        type: "paragraph",
        text: "A ledger records what it is told. If a meter reading is wrong, a project's baseline is inflated or a generator is double-registered, the error becomes permanent and looks authoritative. Prevention: take generation data from revenue-grade meters or the registry's own feeds, sign readings at the source, reconcile ledger totals against registry and settlement data, and keep quality judgments with the crediting program and verifiers. Our [oracle integration process](/process/blockchain-oracle-integration) covers how outside data is brought on-chain."
      },
      {
        type: "subheading",
        text: "3. A market the law does not allow"
      },
      {
        type: "paragraph",
        text: "In most US states, selling electricity to the public makes the seller a regulated utility. Florida's Supreme Court held that even a sale to a single customer brought a third party under the public utility statute ([PW Ventures v. Nichols, 1988](https://caselaw.findlaw.com/court/fl-supreme-court/1914045.html)). Brooklyn Microgrid needed a state sandbox to let neighbours trade, and even then traded attributes rather than power. Prevention: map state law and utility tariffs in the first weeks, design for certificates, bill credits or a licensed retail supplier where direct sales are not allowed, and bring energy regulatory counsel in before launch."
      },
      {
        type: "heading",
        text: "Use Cases for Energy Companies and Buyers"
      },
      {
        type: "subheading",
        text: "Renewable energy certificate trading and retirement"
      },
      {
        type: "paragraph",
        text: "The live page described converting RECs into tokens, one per MWh, with retirement removing them from circulation. That holds when the token mirrors a REC that is locked in its tracking system. A marketplace imports certificates from the buyer's or seller's registry account, holds them in a dedicated account while they trade, records each transfer on a shared ledger, and writes the final transfer or retirement back to the registry. Buyers see serial number, generator, fuel, location and vintage, and auditors can match each claim to a registry retirement. ERC-1155 suits batches of certificates with shared attributes; see our [ERC-20 vs ERC-721 vs ERC-1155 comparison](/comparison/erc20-vs-erc721-vs-erc1155). The reconciliation saved depends on how many parties currently swap spreadsheets; we measure it in discovery rather than promise it."
      },
      {
        type: "subheading",
        text: "Carbon credit tokenization with registry consent"
      },
      {
        type: "paragraph",
        text: "Credits from Verra, Gold Standard, the American Carbon Registry or the Climate Action Reserve can be represented on a ledger once the program allows it and the credit is immobilized in its registry. The token carries the serial range, project, methodology, vintage and any labels, such as the ICVCM's Core Carbon Principles (CCP) label. Retirement burns the token and retires the credit in the registry in one controlled step, with the beneficiary recorded. Fractional units let smaller buyers take part, but each fraction must still trace to a whole credit. Quality stays with the crediting program and the [Integrity Council for the Voluntary Carbon Market](https://www.icvcm.org/); a ledger does not make a weak credit better. Our [commodity tokenization service](/service/commodity-tokenization) covers custody and reserves."
      },
      {
        type: "subheading",
        text: "Peer-to-peer and local energy trading, within the rules"
      },
      {
        type: "paragraph",
        text: "Prosumers with solar and batteries can trade surplus generation with neighbours on a platform that matches offers, reads smart meters and settles automatically. In the US the practical designs are: trading the RECs or bill credits from local generation; a program run by the utility under a tariff the state commission has approved; or a licensed retail electric provider in a retail choice state passing local trades through its billing. Direct sales of electricity between households remain restricted in most states."
      },
      {
        type: "subheading",
        text: "Hourly certificates for 24/7 clean energy matching"
      },
      {
        type: "paragraph",
        text: "Buyers that want to match consumption with clean generation hour by hour need certificates that carry a timestamp. PJM-GATS, M-RETS and NAR now issue hourly certificates. A shared ledger can match hourly consumption data against hourly certificates across several registries and suppliers, flag hours that are short, and give the buyer and its auditor one matching record. The section on 24/7 matching below sets out where the standards stand."
      },
      {
        type: "subheading",
        text: "DER aggregation records"
      },
      {
        type: "paragraph",
        text: "FERC Order No. 2222 lets aggregations of distributed energy resources, such as rooftop solar, batteries and electric vehicle chargers, take part in organized wholesale markets. Aggregators must meter, dispatch and settle many small resources and report to the grid operator and the distribution utility. A permissioned ledger can hold enrolment, telemetry summaries and settlement records that the aggregator, utility and grid operator all read, so disputes start from one record."
      },
      {
        type: "subheading",
        text: "Clean hydrogen and clean fuel provenance"
      },
      {
        type: "paragraph",
        text: "Producers claiming the Section 45V clean hydrogen credit must show that the electricity they used was matched with qualifying certificates. The rules require annual matching through 2029 and hourly matching from 2030. A ledger that links electrolyzer metering to retired certificates gives the producer and its tax adviser an evidence trail; it does not decide eligibility."
      },
      {
        type: "subheading",
        text: "Corporate claims and disclosure evidence"
      },
      {
        type: "paragraph",
        text: "Companies reporting Scope 2 emissions, under California's SB 253 or voluntary frameworks, need to show which certificates back which claims and that no one else claimed them. A ledger can collect contracts, registry retirements and consumption data into one audit trail for the reporting team and its assurance provider."
      },
      {
        type: "subheading",
        text: "PPA settlement and attribute reconciliation"
      },
      {
        type: "paragraph",
        text: "Power purchase agreements deliver energy and certificates on different schedules through different systems. Smart contracts can calculate settlement from metered volumes and market prices and confirm that the certificates due under the contract were transferred, with exceptions sent to people to resolve. Bundled sales of energy with RECs stay within FERC's jurisdiction, so contract terms are reviewed by counsel."
      },
      {
        type: "heading",
        text: "How a Tokenized Certificate Moves, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the path of a REC sold on a marketplace that is connected to its tracking system. The registry remains authoritative throughout."
      },
      {
        type: "list",
        items: [
          "The generator's meter data reaches the tracking system, which issues the certificate with a serial number, as it does today.",
          "The seller links its registry account and moves the certificate into a marketplace account, where it is locked and cannot be transferred elsewhere.",
          "The marketplace mints a token that mirrors the locked certificate's serial number and attributes.",
          "A buyer purchases the token. Payment runs through a regulated payment provider, and the ledger records the transfer.",
          "The marketplace writes the change of ownership back to the registry, or holds the certificate for the new owner.",
          "When the buyer makes its claim, the token is burned and the certificate is retired in the registry in the buyer's name, with the reporting year and purpose.",
          "The buyer and its auditor check the retirement in the registry and the matching ledger record."
        ]
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "paragraph",
        text: "The ledger should hold the facts that several organizations must check without trusting one company's database: who holds an attribute, how it moved and whether it was used. Everything else stays in your systems or the registry's."
      },
      {
        type: "table",
        headers: [
          "Layer",
          "On-chain",
          "Off-chain (registry and your systems)"
        ],
        rows: [
          [
            "Certificates and credits",
            "Token ID, registry serial range, lock status, owner, retirement record",
            "Issuance, the authoritative registry record, registry terms"
          ],
          [
            "Generation data",
            "Hashes or signed summaries of meter readings by interval",
            "Raw meter data, SCADA, settlement data"
          ],
          [
            "Trading",
            "Orders, matched trades, transfer records",
            "Pricing, credit checks, invoicing, payments"
          ],
          [
            "Participants",
            "Wallet or account addresses with roles",
            "Company identity, KYC records, contracts"
          ],
          [
            "Claims",
            "Retirement beneficiary, period and purpose",
            "Emissions inventories, disclosure reports"
          ],
          [
            "DER aggregation",
            "Enrolment and settlement summaries",
            "Customer data, device telemetry, dispatch systems"
          ]
        ]
      },
      {
        type: "subheading",
        text: "Why the registry stays authoritative"
      },
      {
        type: "paragraph",
        text: "Regulators, state programs, standards such as Green-e and buyers' auditors recognize retirements in tracking systems and crediting programs. A ledger that disagrees with the registry creates doubt rather than removing it. Locking certificates before tokens exist and writing every change back keeps the two in step; our [blockchain oracle comparison](/comparison/blockchain-oracle-comparison) covers ways to bring registry and meter data on-chain."
      },
      {
        type: "subheading",
        text: "Why customer data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Household meter data shows when people are home. It stays in the utility's or aggregator's systems under state privacy rules. The ledger records hashes and summaries that prove a reading existed without exposing it."
      },
      {
        type: "heading",
        text: "24/7 Matching and Granular Certificates"
      },
      {
        type: "paragraph",
        text: "Annual matching lets a buyer cover a year's consumption with certificates from any hour. Hourly matching requires clean generation in the same hour, and often the same grid region, as the consumption. Three developments decide how far this goes."
      },
      {
        type: "list",
        items: [
          "Registries: PJM-GATS began issuing hourly certificates in March 2023. M-RETS has tracked hourly RECs since 2019. Xpansiv's NAR issues hourly RECs and issued the first hourly RECs in Texas in July 2026. EnergyTag publishes a Granular Certificate Scheme Standard that registries can be audited against ([EnergyTag](https://www.energytag.org/)).",
          "Markets: LevelTen, the Granular Certificate Trading Alliance and the Intercontinental Exchange launched a granular certificate marketplace in PJM in October 2025, and Google said in November 2026 that most registries had until recently lacked the ability to handle these certificates ([Google, November 2026](https://blog.google/company-news/outreach-and-initiatives/sustainability/granular-certificates-clean-energy-2026/)).",
          "Accounting: the GHG Protocol consulted from October 2025 to January 2026 on revising Scope 2 to require hourly matching and deliverability ([GHG Protocol](https://ghgprotocol.org/blog/upcoming-scope-2-public-consultation-hourly-matching-and-deliverability)). Its July 2026 feedback summary reported low support for the proposals as written, and no revised standard had been published by December 2026."
        ]
      },
      {
        type: "paragraph",
        text: "For clean hydrogen, Treasury's final Section 45V rules of January 2025 require annual matching through 2029 and hourly matching from 2030 ([Holland & Knight, January 2025](https://www.hklaw.com/en/insights/publications/2025/01/treasury-department-irs-release-section-45v-clean-hydrogen-ptc)). The 2025 budget law ended the credit for facilities that begin construction after 31 December 2027 ([K&L Gates, July 2025](https://www.klgates.com/thought-leadership/Navigating-the-One-Big-Beautiful-Bill-Act-Critical-Updates-to-Clean-Energy-Credits-7-23-2025)), so hourly matching applies to the output of plants that started in time."
      },
      {
        type: "heading",
        text: "Choosing a Platform for an Energy Project"
      },
      {
        type: "paragraph",
        text: "Platform choice follows from who must read and write the record, what the registry allows and whether tokens will be traded by outsiders. Several public carbon token projects lost value or registry access after 2022, so check the current state of any network before committing."
      },
      {
        type: "table",
        headers: [
          "Option",
          "Best fit",
          "Cautions (December 2026)"
        ],
        rows: [
          [
            "Registry API plus a conventional database",
            "One company tracking its own certificates and claims",
            "Often enough. No shared record for other parties, but no token or consent questions"
          ],
          [
            "Permissioned ledger (for example Hyperledger Fabric)",
            "A consortium of utilities, aggregators or traders that know each other",
            "Members run nodes and agree governance; see [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"
          ],
          [
            "Energy Web tools",
            "Book-and-claim registries and energy data exchange",
            "Focused on energy use cases; check which components are in production for your market"
          ],
          [
            "Public EVM chain or layer 2",
            "Open marketplaces where outside buyers hold tokens",
            "Registry consent and immobilization required; tokens sold as investments raise securities questions; see [public vs private vs consortium blockchain](/comparison/public-vs-private-vs-consortium-blockchain)"
          ],
          [
            "Existing marketplace integration",
            "Buyers or sellers that only need access to REC liquidity",
            "Platforms such as Powerledger TraceX already connect to M-RETS and ERCOT; building your own may not pay"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "For most US REC and carbon projects, a permissioned ledger connected to the registries, or an integration with an existing marketplace, is the lower-risk start. A public chain makes sense when outside buyers must hold and transfer tokens and the registry has agreed."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "Energy attribute projects answer to federal energy regulators, state utility commissions, registries and, for some carbon products, financial regulators. This section summarizes the main questions as of 3 December 2026. It is not legal advice; your counsel decides how they apply."
      },
      {
        type: "subheading",
        text: "FERC and wholesale markets"
      },
      {
        type: "paragraph",
        text: "FERC regulates wholesale electricity sales and transmission in interstate commerce. In 2012 it held that unbundled REC sales, without energy, fall outside its jurisdiction, while RECs sold together with wholesale energy are part of a jurisdictional sale. FERC Order No. 2222, issued in September 2020, requires grid operators to let DER aggregations take part in wholesale markets, with a minimum size no higher than 100 kW; it does not apply in ERCOT, and states keep authority over individual DER interconnection ([FERC](https://www.ferc.gov/ferc-order-no-2222-explainer-facilitating-participation-electricity-markets-distributed-energy)). Implementation runs late in the decade: CAISO completed compliance in November 2024, PJM's full model takes effect in February 2028, and MISO and SPP plan phased starts through 2029 and 2030 ([mGrid, March 2025](https://mgrid.org/2025/03/05/ferc-order-2222-der-aggregation-reaches-2024-milestone-as-caiso-and-iso-ne-complete-compliance-pjm-delays-to-2028/))."
      },
      {
        type: "subheading",
        text: "State utility law, retail choice and peer-to-peer trading"
      },
      {
        type: "paragraph",
        text: "Retail electricity sales are regulated by states. Only 13 states and the District of Columbia have active retail choice for residential customers, and in Texas retail choice is mandatory in the ERCOT region ([EIA](https://www.eia.gov/todayinenergy/detail.php?id=55820)). Elsewhere a utility usually holds an exclusive franchise, and a business that sells electricity to others can be treated as a public utility. Peer-to-peer designs therefore trade certificates or bill credits, run through a utility program approved by the state commission, or sell through a licensed retail provider. Net metering, community solar and microgrid rules vary by state and are checked one state at a time."
      },
      {
        type: "subheading",
        text: "Registries and certificate claims"
      },
      {
        type: "paragraph",
        text: "Registry terms of use decide whether tokens may be created. Verra requires its consent and bars tokens based on retired credits; we found no final Verra tokenization policy published as of December 2026. The FTC's Green Guides say a marketer that sells the RECs for all the renewable energy it generates should not claim it uses renewable energy, and that fossil-based use supports a renewable claim only when matched with RECs ([16 CFR 260.15](https://www.law.cornell.edu/cfr/text/16/260.15))."
      },
      {
        type: "subheading",
        text: "Carbon credit integrity, derivatives and Article 6"
      },
      {
        type: "paragraph",
        text: "The ICVCM assesses crediting programs and methodologies against its Core Carbon Principles and allows approved credits to carry the CCP label. The CFTC approved guidance on listing voluntary carbon credit derivative contracts in September 2024 and withdrew it on 10 September 2025, saying its existing rules were sufficient ([Beveridge & Diamond](https://www.bdlaw.com/publications/cftc-withdraws-guidance-on-voluntary-carbon-credit-derivatives/)); its anti-fraud and anti-manipulation authority over these markets remains. Under the Paris Agreement, the UN's Article 6.4 mechanism approved its first credit issuance in February 2026 ([UNFCCC](https://unfccc.int/node/655916)); credits authorized for use by another country need a corresponding adjustment, which affects how they may be claimed."
      },
      {
        type: "subheading",
        text: "Disclosure and tax"
      },
      {
        type: "paragraph",
        text: "California's SB 253 requires large companies doing business in the state to report Scope 1 and Scope 2 emissions; the first deadline was moved to 10 November 2026 ([Mayer Brown, August 2026](https://www.mayerbrown.com/en/insights/publications/2026/08/california-climate-disclosure-laws-carb-finalizes-its-initial-rulemaking-resets-the-2026-deadline-and-previews-the-2027-framework)). SB 261 climate risk reporting has been on hold since a Ninth Circuit injunction in November 2025. The Section 45V rules above decide which electricity a hydrogen producer may count."
      },
      {
        type: "table",
        headers: [
          "Question",
          "Main source",
          "What it changes in the build"
        ],
        rows: [
          [
            "May we tokenize these certificates or credits?",
            "Registry terms of use; Verra May 2022 statement",
            "Registry consent, immobilization and write-back before any token"
          ],
          [
            "Is the sale wholesale or retail?",
            "Federal Power Act; FERC 2012 REC ruling; state utility law",
            "Unbundled certificates only, or a licensed partner for energy sales"
          ],
          [
            "Can neighbours trade electricity?",
            "State public utility definitions; retail choice laws",
            "Certificates, bill credits or a utility-run program"
          ],
          [
            "Can aggregated DERs bid into wholesale markets?",
            "FERC Order 2222; RTO tariffs and dates",
            "Aggregator records, metering and settlement design per region"
          ],
          [
            "Is the claim accurate?",
            "FTC Green Guides; GHG Protocol Scope 2",
            "Retirement in the claimant's name; matching method recorded"
          ],
          [
            "Are carbon tokens financial products?",
            "Securities law; CFTC authority over derivatives",
            "Counsel reviews any token marketed for price gains or traded as a derivative"
          ],
          [
            "Does hydrogen qualify for 45V?",
            "Treasury final rules (January 2025); 2025 budget law",
            "Hourly matching evidence for output from 2030"
          ]
        ]
      },
      {
        type: "heading",
        text: "The METER Delivery Method"
      },
      {
        type: "paragraph",
        text: "METER is the five-stage method we use for energy attribute and trading projects. Each stage ends with a named document, so your commercial, engineering, regulatory and finance teams can review it before the next stage starts."
      },
      {
        type: "list",
        items: [
          "M: Market and obligations map (weeks 1–3). Which registries issue the attributes, what their terms allow, which FERC, state and disclosure rules apply, and who must be able to check each record, with your counsel. Output: Market and Obligations Register.",
          "E: Evidence and fit assessment (weeks 2–5). Where meter, registry and project data come from, how good it is, and whether a shared ledger adds anything over a registry integration or an existing marketplace. Output: Data Trust Assessment and Fit Recommendation, including a written recommendation not to build if it does not.",
          "T: Trust architecture (weeks 4–8). Platform choice, registry locking and write-back, oracle and meter data design, key management, roles and governance for each participant. Output: Solution Architecture and Registry Integration Plan.",
          "E: Engineering and integration (weeks 8–24 for a typical build). Contracts, registry APIs, meter and settlement integrations, marketplace or matching engine, and dashboards. Output: tested release with an Integration Test Report and a reconciliation report against registry data.",
          "R: Review, parallel run and release (final 4–6 weeks). Independent smart contract review, a parallel run in which ledger totals are reconciled against the registry, a controlled launch, monitoring and an incident plan. Output: Audit Report, Parallel-Run Reconciliation and Launch Runbook."
        ]
      },
      {
        type: "paragraph",
        text: "Contract review follows our [smart contract audit process](/process/smart-contract-audit-process). No review proves code is free of defects, so live systems also get transfer limits, monitoring and a pause control."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "The figures below are starting points, not quotes. The number of registries, participants and integrations, and the regulatory work, set the final price. We give a fixed-scope proposal after discovery."
      },
      {
        type: "table",
        headers: [
          "Engagement",
          "Starting from",
          "Typical timeline"
        ],
        rows: [
          [
            "Market, registry and regulatory assessment",
            "$15,000–$30,000, depending on scope",
            "3–5 weeks"
          ],
          [
            "Registry integration or connection to an existing marketplace",
            "$15,000, depending on scope",
            "6–10 weeks"
          ],
          [
            "REC or carbon credit marketplace with registry locking and retirement",
            "$60,000, depending on scope",
            "14–22 weeks"
          ],
          [
            "Permissioned ledger pilot for a consortium (hourly matching, DER records or PPA settlement)",
            "$80,000, depending on scope",
            "12–20 weeks"
          ],
          [
            "Multi-registry platform with hourly matching and partner onboarding",
            "$150,000–$250,000, depending on scope",
            "24–40 weeks"
          ],
          [
            "Running costs after launch",
            "$2,000–$5,000 a month for hosting and monitoring, plus registry and data fees",
            "Ongoing"
          ]
        ]
      },
      {
        type: "list",
        items: [
          "The number of registries and crediting programs, and whether each offers an API and consent for tokens",
          "Meter and data sources: registry feeds, utility data, smart meters or device telemetry",
          "Matching granularity: annual, monthly or hourly",
          "Participants: one company, a consortium, or an open marketplace with outside buyers",
          "Payments, custody and any licensed partner for energy sales",
          "Review depth: contract audit, parallel run length and reconciliation tests"
        ]
      },
      {
        type: "paragraph",
        text: "Line items are broken down in our [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and [asset tokenization cost guide](/cost/asset-tokenization-cost). Timelines assume registry access is agreed in the first stage; waiting for registry consent is the most common cause of delay."
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "paragraph",
        text: "We recommend against a ledger in these situations, and we say so in the Fit Recommendation:"
      },
      {
        type: "list",
        items: [
          "One company tracks its own certificates and claims. A registry account and a reporting database do the job.",
          "The registry does not allow tokens or will not lock certificates. A token would create the double counting it was meant to prevent.",
          "The data feeding the ledger cannot be checked. The ledger would make errors permanent.",
          "The plan depends on households selling electricity to each other in a state that reserves those sales to utilities or licensed suppliers.",
          "An existing marketplace already gives you the access to buyers or sellers you need.",
          "The business case rests on token price gains. That is a securities question first.",
          "Participants will not agree who runs nodes, who can change the rules and how disputes are settled."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Energy Blockchain Vendor"
      },
      {
        type: "table",
        headers: [
          "Area",
          "Clickmasters",
          "Typical energy blockchain vendor"
        ],
        rows: [
          [
            "Starting point",
            "Registry, data and regulatory map before contract code",
            "Often starts with a token contract"
          ],
          [
            "Registry",
            "Certificates locked and written back; registry treated as authoritative",
            "Sometimes runs a parallel token record"
          ],
          [
            "Fit assessment",
            "Written no-go option, including a registry integration without a ledger",
            "Rarely; scope usually starts at the build"
          ],
          [
            "Data",
            "Meter and registry data sources assessed and signed at source",
            "Often assumed accurate"
          ],
          [
            "Peer-to-peer trading",
            "Designed around state utility law: certificates, bill credits or licensed partners",
            "Often presented as direct neighbour-to-neighbour power sales"
          ],
          [
            "Regulation",
            "FERC, state, FTC, CFTC and disclosure questions listed for your counsel",
            "Often limited to a note to consult lawyers"
          ],
          [
            "Security",
            "Independent contract review, parallel run and reconciliation, key management plan",
            "Varies"
          ],
          [
            "Pricing",
            "Published starting ranges and a fixed-scope proposal",
            "Often hourly with open scope"
          ],
          [
            "Where we are not the right choice",
            "We are not a registry, verifier, licensed retail supplier or carbon project developer, and we do not issue or market tokens. If you need any of those roles, a licensed or accredited partner fills it and we build the software",
            "Some vendors present themselves as covering every role"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "The live version of this page described a carbon credit marketplace case study with $4.2 million in volume and settlement cut from 30 days to real time. The related example on our site is labelled an [illustrative carbon credit tokenization case study](/case-studies/case-study-carbon-credit-tokenization), with different figures, not a verified client result, so we do not rely on it here."
      },
      {
        type: "heading",
        text: "Related Services for Energy Companies"
      },
      {
        type: "list",
        items: [
          "[Blockchain for energy service](/service/blockchain-development-energy): REC, carbon and grid modules as a service engagement.",
          "[Blockchain development for energy companies](/service/blockchain-energy-solutions): REC and microgrid contract patterns for utilities and developers.",
          "[Commodity tokenization](/service/commodity-tokenization): carbon credits, RECs and physical commodities with custody and reserves.",
          "[Asset tokenization platform](/service/asset-tokenization-platform): issuance, investor onboarding and transfer controls.",
          "[Enterprise blockchain solutions](/service/enterprise-blockchain-solutions): permissioned networks for utilities and consortia.",
          "[Enterprise blockchain governance](/process/enterprise-blockchain-governance): node operators, voting and dispute rules for a consortium.",
          "[Blockchain development for agriculture](/industries/blockchain-development-agriculture): soil carbon and supply data for farms and food companies.",
          "[Blockchain development in Houston](/locations/blockchain-development-houston): local delivery for Texas energy companies."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does energy blockchain development cost?",
        answer: "It depends on scope. A market, registry and regulatory assessment starts from $15,000–$30,000. Connecting to a registry or an existing marketplace starts from about $15,000, a REC or carbon credit marketplace with registry locking from about $60,000, and a consortium ledger pilot from about $80,000. A multi-registry platform with hourly matching typically runs $150,000–$250,000. We give a fixed-scope proposal after discovery."
      },
      {
        question: "How long does an energy blockchain project take?",
        answer: "An assessment takes 3–5 weeks. A registry integration takes 6–10 weeks, a certificate marketplace 14–22 weeks, and a consortium pilot 12–20 weeks. A multi-registry platform with hourly matching takes 24–40 weeks. These timelines assume the registry agrees access and token terms in the first stage; waiting for registry consent is the most common delay."
      },
      {
        question: "Should we put certificates on a public or a permissioned blockchain?",
        answer: "Choose by who must read and write the record. A permissioned ledger suits utilities, aggregators and traders that know each other and want shared governance. A public chain suits open marketplaces where outside buyers hold tokens, but only with the registry's consent and certificates locked in the registry. If one company is the only user, a registry integration without a ledger is usually enough."
      },
      {
        question: "How does blockchain prevent double counting of carbon credits and RECs?",
        answer: "On one ledger, a token can sit in only one account at a time, and burning it on retirement stops it being sold again. That prevents double spending of the token. It does not stop double counting between the ledger and the registry, so the certificate must be locked in its registry before the token exists, and retirement must be recorded in the registry in the buyer's name."
      },
      {
        question: "Can you tokenize Verra carbon credits?",
        answer: "Only with Verra's consent. Verra's registry terms bar creating instruments linked to its credits without written consent, and since May 2022 it has prohibited tokens based on retired credits. It has proposed immobilizing credits in registry accounts so tokens can trace to them, but we found no final policy published as of December 2026. Other programs set their own rules, which we check first."
      },
      {
        question: "Is peer-to-peer energy trading legal in the US?",
        answer: "Direct sales of electricity between households are restricted in most states, because selling power to others can make the seller a regulated utility, and only 13 states and DC have residential retail choice. Legal designs trade RECs or bill credits, run through a utility program the state commission approves, or sell through a licensed retail provider. Each state is checked separately."
      },
      {
        question: "Do RECs tracked on a blockchain count toward Scope 2 goals?",
        answer: "They can, if the claim rests on a certificate retired in a recognized tracking system in the claimant's name, from a generator that meets the program or standard you report under. The ledger record supports the evidence trail; the registry retirement is what auditors and standards such as Green-e look for. A token with no matching registry retirement should not support a claim."
      },
      {
        question: "What is hourly or 24/7 matching, and can blockchain support it?",
        answer: "Hourly matching pairs each hour of electricity use with clean generation in the same hour, usually in the same grid region. PJM-GATS, M-RETS and NAR now issue hourly certificates, and EnergyTag sets a standard for them. A shared ledger can match hourly consumption to hourly certificates across several registries and show which hours are short. The GHG Protocol had not finalized hourly rules by December 2026."
      },
      {
        question: "How does FERC Order 2222 affect DER aggregation platforms?",
        answer: "It requires grid operators to let aggregations of distributed resources, with a minimum size no higher than 100 kW, take part in wholesale markets. Aggregators meter, dispatch and settle many small resources and report to the grid operator and the utility. Start dates differ: CAISO completed compliance in 2024, PJM's full model starts in February 2028, and MISO and SPP plan phased starts through 2029–2030. ERCOT is not covered."
      },
      {
        question: "Do RECs need FERC or state approval to trade?",
        answer: "Unbundled RECs, sold without energy, are outside FERC's jurisdiction under a 2012 FERC ruling, and trading them needs no utility commission approval, although state renewable programs set which RECs count for compliance. RECs sold together with wholesale power are part of a FERC-jurisdictional sale. Claims about using renewable energy must also follow the FTC's Green Guides."
      },
      {
        question: "What happened to tokenized carbon credit projects such as Toucan and KlimaDAO?",
        answer: "They bridged retired Verra credits into tokens in 2021 and 2022. In May 2022 Verra prohibited tokens based on retired credits, which cut off that route. Admin control of Toucan's BCT pool passed to KlimaDAO in 2024, and Toucan moved to open-source licences in 2025. The lesson is to work with the registry: immobilize credits with consent rather than tokenizing retired ones."
      },
      {
        question: "Can blockchain help with Section 45V clean hydrogen matching?",
        answer: "It can hold the evidence. Treasury's January 2025 rules require hydrogen producers to match electricity with qualifying certificates annually through 2029 and hourly from 2030, and the 2025 budget law limits the credit to facilities that begin construction before 2028. A ledger linking electrolyzer metering to retired certificates gives the producer and its adviser a clear trail. Eligibility remains a tax question."
      }
    ],
    cta: {
      title: "Discuss Your Energy Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map the registries, data sources, and FERC, state and disclosure rules that apply, 2) we assess the data and compare a ledger with a registry integration or an existing marketplace, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request an Energy Market Assessment"
    }
  },
  {
    id: 7,
    slug: "blockchain-development-real-estate",
    title: "Blockchain Development for Real Estate — Title Transfer, Tokenization, Settlement and Closing Automation",
    excerpt: "Blockchain development for real estate: tokenized property offerings, deed and title records and closing settlement, built around SEC, county and title rules.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "25 min read",
    image: "/assets/real-estate-industry.svg",
    hero: {
      badge: "REAL ESTATE",
      title: "Blockchain Development for Real Estate: Title, Tokenization, Closings",
      description: "We build tokenized property offerings, deed and title record systems and closing settlement workflows for sponsors, fund managers, title and escrow companies, lenders and recorders. The deed recorded with the county stays the legal record of ownership, and the securities route is chosen with your counsel before any token is designed."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "County record stays the legal title",
      "Securities route chosen before code",
      "Independent contract review before launch"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for real estate is the design and engineering of tokens, smart contracts and integrations that record fractional ownership of a property-owning entity, track deed and title events, and automate closing and distribution steps. In the US the recorded deed and title insurance still decide who owns the land; the ledger adds a shared, checkable record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Real Estate Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that move money, ownership or records in property transactions: sponsors and fund managers who want to sell interests in buildings to more investors, title and escrow companies that hold funds and clear title, lenders and servicers moving to electronic notes, county recorders modernizing their land records, and the software companies that serve all of them. The question we help answer is narrower than \"should real estate use blockchain\". It is whether several parties need one record they can all check, which legal record a ledger entry must match, and whether the securities, recording and escrow rules that apply will accept the design."
      },
      {
        type: "paragraph",
        text: "The live version of this page set out three uses: title transfer, property tokenization with fractional ownership, and smart contract settlement and escrow. All three stay, and each is expanded below. What has changed is the evidence. Ten years of pilots show which designs held up: the ones that worked alongside the county recorder and the title company rather than trying to replace them, and the tokenized offerings that treated the token as a security from the first day. Since January 2026 the SEC's staff has said plainly that putting a security on a blockchain does not change how securities law applies to it."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a real estate project the first deliverable is not a token contract. It is a transaction and obligations map: which entity holds title, which county records it, which securities exemption the offering will use, who acts as transfer agent and escrow holder, which payment rails move the money, and which reporting duties apply."
      },
      {
        type: "heading",
        text: "How a US Property Transaction Works Today"
      },
      {
        type: "paragraph",
        text: "US land ownership is not held in one national register. Deeds, mortgages and liens are recorded by county recorders, registers of deeds and county clerks, about 3,600 recording jurisdictions in all ([ALTA, citing PRIA, 2019](https://alta.org/news-and-publications/news/20190820-Number-of-E-recording-Enabled-Jurisdictions-Passes-2000)). Recording gives public notice and sets priority between competing claims under each state's recording act. It does not guarantee that the person who signed a deed owned the property. That gap is why title search and title insurance exist."
      },
      {
        type: "table",
        headers: [
          "Part of the transaction",
          "Who does it today",
          "What it means for a blockchain design"
        ],
        rows: [
          [
            "Recording the deed or mortgage",
            "County recorder. PRIA lists 2,750 jurisdictions in 49 states that accept electronic recording as of 31 October 2026; Vermont has none ([PRIA](https://www.pria.us/))",
            "A ledger entry does not give public notice. The deed still has to be recorded, on paper or electronically"
          ],
          [
            "Title search and clearance",
            "Title agents and title insurers. ALTA's March 2026 study found nearly 60% of transactions need three to five title issues cleared before closing, and mortgage payoffs occur in more than 90% of them ([ALTA](https://www.alta.org/file/Measuring-the-Complexity-of-Title-Production.pdf))",
            "Most closing work is clearing old liens, payoffs and HOA items held in other systems. A ledger cannot see those unless they are fed to it"
          ],
          [
            "Title insurance",
            "Owner's and lender's policies. ALTA describes the owner's policy as a one-time fee of around 0.5% of the purchase price ([ALTA FAQ](https://www.alta.org/business-operations/marketing/resource-files/homeowner-the-faqs-of-title-insurance-for-homeowners.pdf))",
            "Insurers and lenders still expect a policy. A tokenized structure insures the property-owning entity's title"
          ],
          [
            "Escrow and settlement",
            "Escrow, title or closing attorneys, depending on the state, holding funds in trust accounts. ALTA Best Practices 5.0 took effect on 8 October 2026",
            "Whoever holds funds is regulated. A smart contract that holds buyer funds raises escrow and money transmission questions"
          ],
          [
            "Notarization",
            "In person, or remote online notarization (RON). At least 45 states had passed RON laws by September 2023 ([ALTA](https://www.alta.org/news-and-publications/news/20230914-California-Passes-RON-Legislation))",
            "Signatures and notarization stay with notaries and e-signature platforms; a ledger can record that they happened"
          ],
          [
            "The mortgage note",
            "Paper notes or eNotes. The MERS eRegistry passed 3 million eNotes in March 2026 ([ICE](https://ir.theice.com/press/news-details/2026/ICE-Announces-MERS-eRegistry-Surpasses-3-Million-eNotes/default.aspx))",
            "eNotes already have a registry of record that Fannie Mae and Freddie Mac require"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "How long does this take? ICE reported that the average purchase loan closed in 36.8 days in March 2026, the fastest since it began tracking in 2019, with about 26 of those days between rate lock and closing ([MBA Newslink, citing ICE](https://newslink.mba.org/mba-newslinks/2026/may/ice-mortgage-monitor-home-prices-post-strongest-monthly-gain-in-nearly-two-years/)). Much of that time goes to underwriting, appraisal and title clearance, which a ledger does not remove. Be wary of any vendor that promises to cut closings from weeks to hours on blockchain alone."
      },
      {
        type: "heading",
        text: "What Happened to Real Estate Blockchain Pilots and Tokenized Deals"
      },
      {
        type: "paragraph",
        text: "The table lists named, public projects and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or token."
      },
      {
        type: "table",
        headers: [
          "Project",
          "What it did",
          "Status (December 2026)"
        ],
        rows: [
          [
            "Cook County, Illinois (Velox.RE)",
            "Recorder of Deeds pilot, 2016–2017, testing title transfers on a blockchain alongside official records",
            "Not adopted. The final report (May 2017) found that records had to be digitized and data standardized first. The Recorder's office merged into the County Clerk on 7 December 2020 ([Cook County](https://www.cookcountyil.gov/agency/recorder-deeds))"
          ],
          [
            "Lantmäteriet, Sweden (ChromaWay, Telia, Kairos Future, banks)",
            "Land registry testbed, 2016–2018, with smart contracts replacing a paper bill of sale",
            "Completed through a live demo in June 2018 but not adopted. Swedish law required handwritten signatures on property purchase deeds"
          ],
          [
            "South Burlington, Vermont (Propy)",
            "City clerk pilot, 2018, recording a deed that carried a blockchain reference",
            "Completed as a pilot. The deed was still recorded in the city's land records"
          ],
          [
            "Teton County, Wyoming (Medici Land Governance)",
            "Memorandum signed in 2018 to put land records on a blockchain platform",
            "Later use not confirmed from official sources"
          ],
          [
            "Bergen County, New Jersey (Balcony)",
            "Five-year agreement signed in May 2025 to digitize about 370,000 deeds on an Avalanche-based ledger ([Bergen County Clerk](https://www.bergencountyclerk.gov/News/View/2335))",
            "Rollout under way. We found no published county report confirming that all deeds are on the ledger. The clerk keeps custody of the official record"
          ],
          [
            "Propy",
            "Kyiv apartment sale on Ethereum (2017); NFT-linked sale of a Gulfport, Florida house held in an LLC (2022); title and escrow services from 2022",
            "Operating as a title and escrow business, buying title agencies in Alabama (2025) and Florida (2026). Deeds are still recorded with the county; the blockchain record is an added layer"
          ],
          [
            "Aspen Digital (St. Regis Aspen Resort)",
            "About $18 million of security tokens, roughly 18.9% indirect equity, sold in 2018 under Rule 506(c)",
            "The tokens began trading on tZERO's ATS in 2020. A further hotel token offering by RSRV was put on hold in November 2024"
          ],
          [
            "RealT (Detroit and other cities)",
            "Rental homes held in an LLC per property, with tokens sold to investors worldwide",
            "The City of Detroit sued in July 2025 over code violations at more than 400 homes; the court barred rent collection at non-compliant homes and in April 2026 approved a special fiduciary over about 700 properties. RealT announced voluntary liquidation in July 2026 ([City of Detroit](https://detroitmi.gov/news/city-scores-major-win-tenants-living-troubled-real-token-properties-are-subject-sweeping-lawsuit))"
          ],
          [
            "Figure (Provenance blockchain)",
            "Home equity lending with loan and lien records on its own blockchain",
            "Operating. Listed on Nasdaq in September 2025"
          ],
          [
            "Dubai Land Department (Prypco Mint)",
            "Government-backed fractional title deed tokens on the XRP Ledger, from May 2025",
            "Operating in a regulatory sandbox, open to UAE ID holders at launch. Outside US rules, listed for comparison"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Three patterns stand out. Every land-record pilot that lasted runs beside the official record and leaves the recorder in charge. Tokenized offerings that lasted were structured as securities, with a regulated venue for any trading. And the largest failure, RealT, was not a software failure: it was the cost of owning and maintaining hundreds of older rental homes, which a token cannot pay for."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Real Estate Blockchain Projects"
      },
      {
        type: "subheading",
        text: "A token that is not the title"
      },
      {
        type: "paragraph",
        text: "In US deed-recording states, a transfer that is not recorded may bind the buyer and seller but does not protect the buyer against later purchasers, lenders or lien holders. A token that claims to \"be\" the deed gives a holder nothing a court or title insurer will recognize unless the deed itself is recorded. Every pilot in the table kept the county record. Prevention: tokenize an interest in the entity that holds title, or anchor a hash and recording reference of the recorded deed; never present a token as the deed."
      },
      {
        type: "subheading",
        text: "Liquidity the market and the law cannot deliver"
      },
      {
        type: "paragraph",
        text: "The live page said secondary trading turns an illiquid building into one with an active market. That is the promise most tokenized offerings failed to keep. Securities sold under Regulation D are restricted securities: Rule 144 generally requires holding them for one year when the issuer does not file reports with the SEC. US secondary trading of a security token needs a registered broker-dealer, usually running an alternative trading system (ATS). And even on an ATS, few buyers turn up for one building's shares. Prevention: choose the exemption with investors' exit route in mind, plan for an ATS or an issuer-run buyback window, and describe liquidity honestly in offering documents."
      },
      {
        type: "subheading",
        text: "Property operations the chain cannot run"
      },
      {
        type: "paragraph",
        text: "A token can distribute rent automatically. It cannot fix a roof, pay property taxes or answer a tenant. RealT's Detroit homes paid stablecoin rent to token holders while the city counted unpaid blight fines and code violations, and in July 2025 a judge stopped rent collection at non-compliant homes. Prevention: budget property management, reserves, insurance and tax payments before distributions; put a licensed manager and reporting duties in the operating agreement; and make the smart contract pay operating reserves before investors."
      },
      {
        type: "heading",
        text: "Use Cases for Real Estate Businesses"
      },
      {
        type: "subheading",
        text: "Title transfer and deed records"
      },
      {
        type: "paragraph",
        text: "The live page named title transfer as a core use. It stays, with the county in the loop. A recorder or title plant can write a hash, instrument number and timestamp of each recorded document to a ledger so that later changes or forged copies are detectable, as Bergen County's agreement describes. Title companies can share a ledger of document and payoff status across agent, underwriter and lender. Electronic recording through a PRIA-standard submission channel still files the deed; the ledger proves what was recorded and when."
      },
      {
        type: "subheading",
        text: "Property tokenization and fractional ownership"
      },
      {
        type: "paragraph",
        text: "The live page's model also stays: a property is held by a special purpose LLC, and investors buy tokens that represent membership interests, with income distributed pro rata by smart contract. Worked example: a $5 million property split into 5,000 tokens at $1,000 each. What changes is the legal frame. Interests in the LLC are securities, so the offering uses an SEC exemption, investors pass identity and eligibility checks, and the token contract enforces transfer restrictions, typically with the ERC-3643 permissioned token standard. Under Rule 506(c), a $1,000 minimum means each investor's accredited status must be verified with documents, because the SEC staff's March 2025 relief for minimum-investment verification applies only at $200,000 or more for individuals ([SEC](https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-corporation-finance-no-action/latham-watkins-503c-031225)). See our [real estate tokenization platform service](/service/real-estate-tokenization-platform) for the platform build."
      },
      {
        type: "subheading",
        text: "Smart contract settlement and escrow"
      },
      {
        type: "paragraph",
        text: "The live page described a smart contract escrow that releases funds when title is clear, the survey is complete and financing is confirmed, with conditions confirmed by oracle data or by signatures from designated parties. That design stays, with two limits. First, someone licensed still decides each condition: the title agent issues the commitment, the lender funds, the closing attorney or escrow officer confirms. The contract records their signed confirmations and releases funds only when all are present. Second, most US closings settle in dollars through bank wires, and a contract can only release what it holds. Workable designs either control tokenized funds, such as a payment stablecoin or tokenized deposit held under the escrow holder's licence, or send a signed release instruction to the escrow holder's bank. A smart contract escrow example is described in our [illustrative escrow case study](/case-studies/case-study-smart-contract-escrow-real-estate)."
      },
      {
        type: "subheading",
        text: "Distributions, investor records and reporting"
      },
      {
        type: "paragraph",
        text: "Rent and sale proceeds can be paid to token holders in proportion to their holdings, with each payment recorded against the holder list. The off-chain parts matter as much: the issuer or its transfer agent keeps the legal record of holders, tax forms are produced from the same data, and distributions follow the operating agreement's waterfall rather than a simple split."
      },
      {
        type: "subheading",
        text: "eNotes, liens and loan records"
      },
      {
        type: "paragraph",
        text: "Lenders already sign eNotes and register them on the MERS eRegistry, which Fannie Mae requires within one business day of signing. A blockchain lien or loan registry, such as Figure's use of Provenance, records loan and lien events for a lender and its investors. Any design has to fit the investor's rules on who controls the authoritative copy of the note."
      },
      {
        type: "subheading",
        text: "Wire-fraud resistant payment instructions"
      },
      {
        type: "paragraph",
        text: "The FBI's Internet Crime Complaint Center received 12,368 real estate fraud complaints with $275.1 million in losses in 2025, and 24,768 business email compromise complaints with losses of about $3.05 billion ([IC3 2025 report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)). Many closing frauds start with a fake email changing wiring instructions. A ledger can hold payment instructions signed by verified parties, so a change of account has to be signed by a known key rather than sent by email. It does not stop a party whose own keys or accounts are compromised."
      },
      {
        type: "subheading",
        text: "Co-ownership through a Wyoming DAO LLC"
      },
      {
        type: "paragraph",
        text: "Wyoming lets an LLC declare itself a decentralized autonomous organization, with management by smart contract or members, under a supplement in force since 1 July 2021 ([Wyoming Legislature, SF0038](https://www.wyoleg.gov/2021/Enroll/SF0038.pdf)). CityDAO used one to buy about 40 acres in Park County in 2021. The LLC still holds title in its own name and records its deed with the county; the DAO structure governs the members, not the land records."
      },
      {
        type: "subheading",
        text: "Title plant and curative data sharing"
      },
      {
        type: "paragraph",
        text: "Title plants, underwriters and agents repeatedly search the same records and clear the same liens. A permissioned ledger shared by an underwriter and its agents can record which payoffs, releases and curative steps are done for a parcel, with documents kept off-chain. The value depends on how many parties join; a single title company gains little over its own database."
      },
      {
        type: "heading",
        text: "How a Tokenized Property Offering Works, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the path of a typical US offering of interests in one income-producing property. The recorded deed, the offering documents and the holder record kept by the issuer or transfer agent remain the legal records."
      },
      {
        type: "list",
        items: [
          "The sponsor forms a special purpose LLC, which buys the property and records the deed in its own name with title insurance.",
          "Securities counsel chooses the exemption (for example Rule 506(c) or Regulation A Tier 2) and prepares the offering documents and operating agreement.",
          "Investors complete identity, sanctions and eligibility checks; accredited status is verified where the exemption requires it.",
          "Investors sign subscription agreements and pay, through a bank or a regulated payment provider.",
          "The token contract issues tokens to verified wallets. Transfer rules, such as holding periods and eligible-investor lists, are enforced on every transfer.",
          "The issuer or a registered transfer agent keeps the official holder record and reconciles it against the token ledger.",
          "The property manager collects rent and pays expenses and reserves; net income is distributed to holders according to the operating agreement.",
          "Any resale runs through a broker-dealer's ATS, or an issuer-approved transfer between eligible investors after the holding period."
        ]
      },
      {
        type: "heading",
        text: "Choosing an SEC Exemption for a Tokenized Property"
      },
      {
        type: "paragraph",
        text: "The SEC staff's January 2026 statement on tokenized securities says that whether a security is held on-chain or off-chain does not affect how the federal securities laws apply ([SEC staff statement](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities)). The choice of exemption shapes who can invest, how much can be raised and how soon tokens can trade."
      },
      {
        type: "table",
        headers: [
          "Route",
          "Who can invest",
          "Limit",
          "Resale and trading",
          "Fits"
        ],
        rows: [
          [
            "Rule 506(b)",
            "Accredited investors, plus up to 35 sophisticated non-accredited investors; no general solicitation",
            "No cap",
            "Restricted securities; Rule 144 holding period",
            "Sponsors raising from an existing investor network"
          ],
          [
            "Rule 506(c)",
            "Accredited investors only, with verification; general solicitation allowed",
            "No cap",
            "Restricted securities; Rule 144 holding period",
            "Online offerings to accredited investors, the route used by Aspen Digital"
          ],
          [
            "Regulation A Tier 2",
            "The public, with investment limits for non-accredited investors",
            "$75 million in 12 months",
            "Not restricted; SEC qualification and ongoing reports",
            "Retail-facing offerings with a larger investor base"
          ],
          [
            "Regulation CF",
            "The public, with investment limits",
            "$5 million in 12 months",
            "One-year resale restriction; offered through a registered funding portal or broker-dealer",
            "Small single-property raises"
          ],
          [
            "Regulation S",
            "Non-US investors outside the US",
            "No cap",
            "Distribution compliance period and resale limits into the US",
            "Offerings with overseas investors, alongside Reg D"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Limits are from the SEC's [small business compliance guide](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/facilitating-capital-formation-expanding-investment-opportunities-improving-access-capital-private). State notice filings, Form D and investor disclosure duties apply as well. For crowdfunding structures see [blockchain for real estate crowdfunding](/service/blockchain-real-estate-crowdfunding), and for the entity and filing steps see the [asset tokenization legal structure guide](/process/asset-tokenization-legal-structure)."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "paragraph",
        text: "The ledger should hold the facts several parties must check without trusting one company's database: who holds an interest, which conditions have been confirmed, what was paid and which recorded document a record refers to. Personal data and the legal records stay off-chain."
      },
      {
        type: "table",
        headers: [
          "Area",
          "On-chain",
          "Off-chain (the legal record and your systems)"
        ],
        rows: [
          [
            "Ownership interests",
            "Token balances, wallet addresses, transfer-restriction status",
            "Investor identity, accreditation evidence, the holder record kept by the issuer or transfer agent"
          ],
          [
            "Deeds and title",
            "Document hash, recording reference and timestamp",
            "The recorded deed at the county, title commitment, survey, title policies"
          ],
          [
            "Closing",
            "Condition checkpoints, signed confirmations, release events",
            "Purchase contract, Closing Disclosure, bank wires, escrow trust account records"
          ],
          [
            "Payment instructions",
            "Signed account details and changes",
            "Bank account data, call-back verification records"
          ],
          [
            "Distributions",
            "Amount per token and payment records",
            "Rent rolls, operating accounts, tax forms"
          ],
          [
            "Loans and liens",
            "Lien or loan event records where a lender's registry uses them",
            "eNote in the MERS eRegistry, borrower data, appraisals"
          ],
          [
            "Property operations",
            "Nothing, or hashes of reports",
            "Inspections, code compliance, maintenance, insurance"
          ]
        ]
      },
      {
        type: "subheading",
        text: "Why the county record stays authoritative"
      },
      {
        type: "paragraph",
        text: "Recording acts decide priority between buyers, lenders and lien holders, and title insurers write policies on the public record. Moving the legal record onto a ledger would need a change in state law, and we know of no US state that has made one. Designs that work refer to the recorded instrument and prove it has not changed."
      },
      {
        type: "subheading",
        text: "Why investor data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Identity, accreditation and tax data are personal information, and public ledgers keep data permanently. The ledger holds wallet addresses and eligibility flags; the documents stay with the issuer, transfer agent or verification provider."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Real Estate Project"
      },
      {
        type: "table",
        headers: [
          "Option",
          "Fits",
          "Watch for"
        ],
        rows: [
          [
            "No blockchain: e-recording, title and escrow software, a transfer agent's database",
            "One issuer, one property, few investors and no plan to trade",
            "Usually the cheapest answer; we recommend it when a ledger adds nothing"
          ],
          [
            "Public EVM chain or layer 2 (Ethereum, Base, Polygon, Avalanche C-Chain) with ERC-3643 tokens",
            "Tokenized offerings that need investor wallets, transfer agent integration and ATS connectivity",
            "Fees, key loss and recovery, public visibility of transfers"
          ],
          [
            "Permissioned or dedicated network (Hyperledger Fabric, an Avalanche L1, Provenance)",
            "Recorder, title or lender consortia sharing document and lien records",
            "Who runs nodes, governance, and the cost of keeping the network alive"
          ],
          [
            "Other public networks (Algorand, Stellar, Hedera, XRP Ledger)",
            "Issuers whose transfer agent, ATS or investors already use them",
            "Fewer US transfer agents and ATSs support some networks"
          ],
          [
            "Hash anchoring only",
            "Proving that a deed or closing file has not changed",
            "Proves a document existed unchanged, not that it is valid or recorded"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "We compare at least two options, including no chain, in writing before recommending one. For the trade-offs between network types see [public vs private blockchain for enterprise](/comparison/public-vs-private-blockchain-enterprise)."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section summarizes rules current to 3 December 2026. It is not legal advice; your counsel decides how they apply."
      },
      {
        type: "subheading",
        text: "Securities law, transfer agents and trading venues"
      },
      {
        type: "paragraph",
        text: "Interests in a property-owning entity sold to passive investors are securities, on or off a blockchain. Offerings use registration or an exemption, as in the table above. Trading between investors through a platform that matches buyers and sellers requires a registered broker-dealer, usually operating an ATS that has filed Form ATS with the SEC. Transfer agents for securities registered under Section 12 of the Exchange Act must register; issuers of private offerings often appoint a registered transfer agent anyway so that the holder record is reliable. The SEC's 2025 and 2026 actions, including a December 2025 no-action letter for DTC's tokenization pilot and a September 2026 exemptive order for venues trading tokenized NMS stock, apply to listed securities, not to private real estate tokens."
      },
      {
        type: "subheading",
        text: "Recording, e-recording and remote notarization"
      },
      {
        type: "paragraph",
        text: "Deeds are recorded under state law with county recorders. Many states have adopted the Uniform Real Property Electronic Recording Act, and PRIA standards govern electronic submissions. Remote online notarization is allowed by state law in most states; a federal standard, the SECURE Notarization Act (H.R. 1777 and S. 1561), was still in committee in late 2026."
      },
      {
        type: "subheading",
        text: "eNotes, E-SIGN and UCC Article 12"
      },
      {
        type: "paragraph",
        text: "An eNote is a \"transferable record\" under the federal E-SIGN Act when it would be a note under UCC Article 3 and relates to a loan secured by real property ([15 U.S.C. 7021](https://www.law.cornell.edu/uscode/text/15/7021)). The 2022 amendments adding UCC Article 12 on controllable electronic records, enacted in a majority of states, expressly exclude transferable records, so eNotes stay under E-SIGN and UETA. Land title is governed by state property and recording law, not by Article 12."
      },
      {
        type: "subheading",
        text: "Anti-money-laundering and FinCEN"
      },
      {
        type: "paragraph",
        text: "FinCEN's Residential Real Estate Rule would have required reports on non-financed transfers of residential property to entities and trusts. Its start was postponed from 1 December 2025 to 1 March 2026, and on 19 March 2026 a federal court in Texas vacated it in Flowers Title Companies v. Bessent. FinCEN states that reporting persons are not required to file while that order stands; the government has appealed ([FinCEN](https://www.fincen.gov/resources/rre/)). Its geographic targeting orders for residential real estate ran to 28 February 2026, and we found no later renewal. Platforms that hold or transmit funds may still be money services businesses with Bank Secrecy Act and sanctions duties, and SPV purchases of residential property should be designed so they can report if the rule returns."
      },
      {
        type: "subheading",
        text: "Escrow, RESPA and closing disclosures"
      },
      {
        type: "paragraph",
        text: "For federally related mortgage loans, RESPA's Regulation X limits escrow account cushions to one-sixth of annual disbursements and requires annual escrow analyses ([12 CFR 1024.17](https://www.consumerfinance.gov/rules-policy/regulations/1024/17/)), and TRID requires that borrowers receive the Closing Disclosure at least three business days before consummation. Escrow holders are licensed or regulated by states. A smart contract does not change who is responsible for these duties; it has to be operated by, or on behalf of, the licensed party."
      },
      {
        type: "subheading",
        text: "Stablecoins and crypto in mortgages"
      },
      {
        type: "paragraph",
        text: "The GENIUS Act, signed on 18 July 2025, created a federal framework for payment stablecoins that takes effect by January 2027 at the latest ([White House](https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-signs-genius-act-into-law/)). In June 2025 the FHFA directed Fannie Mae and Freddie Mac to prepare proposals for counting crypto held on US-regulated exchanges as reserves in mortgage risk assessments; we found no published evidence that they have done so. A closing that settles in stablecoins still needs a licensed escrow holder, sanctions screening and a lender that will accept the funds."
      },
      {
        type: "heading",
        text: "The DEED Delivery Method"
      },
      {
        type: "paragraph",
        text: "Every project follows four stages. Each ends with a document your team, counsel and title or escrow partners can review, and each can end with a decision not to continue."
      },
      {
        type: "table",
        headers: [
          "Stage",
          "What happens",
          "Output",
          "Typical length"
        ],
        rows: [
          [
            "D: Define the transaction",
            "Map parties, entities, recording jurisdictions, money flows and the securities, escrow and AML rules that apply",
            "Transaction and Obligations Map",
            "Weeks 1–3"
          ],
          [
            "E: Evaluate fit and structure",
            "Compare a ledger with your current systems and a no-chain option; confirm the exemption and entity with your counsel",
            "Fit and Structure Assessment, with a written no-go option",
            "Weeks 2–5"
          ],
          [
            "E: Engineer",
            "Architecture, token and escrow contracts, transfer restrictions, integrations with KYC, transfer agent, title, escrow and banking systems; testing",
            "Tested release and integration test report",
            "Weeks 4–24"
          ],
          [
            "D: Deliver and verify",
            "Independent smart contract review, a parallel run reconciled against the transfer agent and closing records, launch runbook and handover",
            "Review report, reconciliation results, Launch Runbook",
            "Final 4–6 weeks"
          ]
        ]
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "Ranges below come from our [asset tokenization cost guide](/cost/asset-tokenization-cost) and include legal and audit work where stated. They are starting points, depending on scope, not quotes."
      },
      {
        type: "table",
        headers: [
          "Project",
          "Starting from",
          "Typical timeline"
        ],
        rows: [
          [
            "Fit and structure assessment",
            "From $15,000, depending on scope",
            "3–5 weeks"
          ],
          [
            "Single-asset token, no investor platform (development, audit and legal)",
            "$48,000–$120,000",
            "10–16 weeks"
          ],
          [
            "Single-asset platform with investor onboarding and distributions",
            "$110,000–$230,000",
            "16–24 weeks"
          ],
          [
            "Multi-asset platform (up to 10 properties)",
            "$205,000–$405,000",
            "20–32 weeks"
          ],
          [
            "Tokenization marketplace with secondary trading module",
            "$310,000–$620,000",
            "26–40 weeks"
          ],
          [
            "Institutional platform ready to connect to an ATS",
            "$470,000–$870,000 and up",
            "36–52 weeks"
          ],
          [
            "Closing, escrow or deed-record workflow pilot",
            "From $80,000, depending on scope",
            "12–20 weeks"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: the cost guide lists securities counsel retainers of $5,000–$15,000 a month and cap table management of $2,000–$5,000 a month, plus transfer agent, broker-dealer or ATS fees, network fees and hosting. The largest variables are the exemption (Regulation A costs more than Regulation D in legal work), the number of properties, a secondary market, and the number of outside systems to integrate."
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "You want to replace the county record. We know of no US state that treats a ledger entry as a recorded deed. Use e-recording and, if useful, anchor recorded documents.",
          "One company holds all the records. A title company or sponsor with one database and no outside parties needing to check it gains little from a shared ledger.",
          "The investors expect liquidity on day one. Restricted securities and thin markets mean most token holders cannot sell quickly. If liquidity is the main promise, a ledger will not deliver it.",
          "The property cannot carry its operating costs. Tokens do not change the economics of a building. A sponsor who cannot fund management, reserves and taxes should not tokenize it.",
          "Settlement must stay in bank wires and no party will sign on-chain. Then a closing management system with verified payment instructions does the job without a ledger.",
          "The offering has no securities counsel. We do not build token contracts for an offering whose exemption and documents are not settled."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Real Estate Blockchain Vendor"
      },
      {
        type: "table",
        headers: [
          "Question",
          "Typical vendor",
          "Clickmasters"
        ],
        rows: [
          [
            "Where does legal ownership sit?",
            "Token described as the property or the deed",
            "Recorded deed and title policy stay the legal record; tokens represent entity interests"
          ],
          [
            "Securities route",
            "\"Reg D compliant\" platform claim",
            "Exemption chosen with your counsel first; the platform enforces its transfer rules but does not make an offering compliant"
          ],
          [
            "Liquidity",
            "Secondary trading promised",
            "Resale route, holding periods and ATS options set out before launch"
          ],
          [
            "Closing automation",
            "\"Weeks to hours\" claims",
            "Licensed parties confirm each condition; the contract records and releases; time savings measured, not promised"
          ],
          [
            "Evidence",
            "Unsourced market forecasts and anonymous results",
            "Sources linked; illustrative examples labelled; no client results claimed without permission"
          ],
          [
            "Before launch",
            "Code audit, if any",
            "Independent smart contract review and a parallel run against transfer agent and closing records"
          ],
          [
            "Where we are not the right choice",
            "Rarely stated",
            "We are not a title insurer, escrow agent, broker-dealer, transfer agent or law firm, and we do not sell or market tokens. We work with those parties"
          ]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Real Estate Teams"
      },
      {
        type: "list",
        items: [
          "[Real estate tokenization platform](/service/real-estate-tokenization-platform): investor onboarding, token issuance and distributions for property offerings.",
          "[Asset tokenization platform development](/service/asset-tokenization-platform): multi-asset platforms covering property, funds and private credit.",
          "[REIT tokenization](/service/blockchain-reit-tokenization): tokenized interests in private REITs and their distribution contracts.",
          "[How to tokenize real estate](/howto/how-to-tokenize-real-estate): a step-by-step guide to structuring and launching a property offering.",
          "[Smart contract audit process](/process/smart-contract-audit-process): how token and escrow contracts are reviewed before launch.",
          "[Blockchain development for proptech](/industries/blockchain-development-proptech): smart building data, tenant credentials and property data networks. That page covers buildings and tenants; this one covers transactions, title and tokenization.",
          "[Blockchain development for financial services](/industries/blockchain-development-finance): settlement, tokenized funds and deposit tokens for lenders and asset managers.",
          "Our [illustrative real estate tokenization case study](/case-studies/case-study-real-estate-tokenization) shows a sample structure and is labelled as an example, not a client result."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does real estate blockchain development cost?",
        answer: "It depends on scope. A single-asset token with legal and audit work starts at $48,000–$120,000; a platform for one property with investor onboarding and distributions runs $110,000–$230,000; a multi-property platform $205,000–$405,000; and a marketplace with secondary trading $310,000–$620,000. A closing or deed-record pilot starts from about $80,000. Securities counsel, transfer agent and ATS fees continue after launch."
      },
      {
        question: "How long does a real estate blockchain project take?",
        answer: "A fit and structure assessment takes three to five weeks. A single-asset token takes 10–16 weeks and a single-property platform 16–24 weeks, largely because offering documents, investor verification and integrations take time. Multi-property platforms take 20–32 weeks and marketplaces 26–40 weeks. A closing workflow pilot with a title or escrow partner usually takes 12–20 weeks."
      },
      {
        question: "Can a blockchain record replace a recorded deed in the US?",
        answer: "No. Ownership and priority depend on deeds recorded with the county under state recording acts, and title insurers write policies on that record. Pilots in Cook County, South Burlington and Bergen County all kept the county record. A ledger can store a hash and recording reference of the deed to show it has not changed, or record interests in an entity that holds title."
      },
      {
        question: "Is fractional real estate tokenization legal in the US?",
        answer: "Yes, when it is structured as a securities offering. The property is usually held by an LLC or series LLC, and tokens represent membership interests sold under an exemption such as Rule 506(b), Rule 506(c), Regulation A or Regulation CF, or registered with the SEC. Securities counsel should settle the exemption and documents before development starts. The SEC staff said in January 2026 that tokenization does not change how securities law applies."
      },
      {
        question: "Can smart contracts replace closing attorneys or escrow agents?",
        answer: "No. Smart contracts can record each closing condition, collect signed confirmations from the title agent, lender and closing attorney, and release funds they control when every condition is met. They do not replace the legal judgment, licensing or trust-account duties of the attorney or escrow holder. In practice the licensed party operates the contract or signs the release, and the contract gives every party the same record."
      },
      {
        question: "Which SEC exemption should a tokenized property offering use?",
        answer: "Rule 506(c) suits online offerings to verified accredited investors with no cap on the raise. Rule 506(b) suits sponsors with an existing investor network. Regulation A Tier 2 allows public investors up to $75 million a year but needs SEC qualification and ongoing reports, and Regulation CF allows up to $5 million a year through a funding portal. Regulation S covers non-US investors. Your counsel makes the choice."
      },
      {
        question: "Can tokenized property shares be traded on a secondary market?",
        answer: "Sometimes, but slowly. Regulation D tokens are restricted securities, and Rule 144 generally means a one-year hold when the issuer does not report to the SEC. After that, trading between investors through a platform needs a registered broker-dealer, usually operating an ATS; Aspen Digital tokens were listed this way on tZERO's ATS in 2020. Buyer demand for single-property tokens has been thin, so liquidity should not be promised."
      },
      {
        question: "Should we use a public or a permissioned blockchain?",
        answer: "Tokenized offerings usually use a public chain or layer 2 with permissioned tokens such as ERC-3643, because investor wallets, transfer agents and ATSs connect to them, while transfer rules limit who can hold tokens. Records shared by a recorder, title companies or lenders often suit a permissioned network that those parties run. In both cases personal data stays off-chain. We also cost a no-chain option."
      },
      {
        question: "Does FinCEN's residential real estate rule apply to tokenized property?",
        answer: "The rule would have required reports when residential property is transferred without bank financing to an entity or trust, which covers many SPV purchases. It was vacated nationwide by a federal court in Texas on 19 March 2026, and FinCEN says reporting persons need not file while that order stands; the government has appealed. Design the purchase records so that you can report if the rule is restored."
      },
      {
        question: "Can stablecoins be used to close a property purchase?",
        answer: "They can be part of a closing if the escrow holder accepts them, screens the wallets and converts or holds them under its licence, and if any lender agrees. The GENIUS Act created a federal framework for payment stablecoins in July 2025. Most US closings still settle in dollars by wire, so many designs use stablecoins only for investor distributions or between parties that already hold them."
      },
      {
        question: "What happened to RealT in Detroit?",
        answer: "The City of Detroit sued RealT and related entities in July 2025 over code violations and unpaid blight fines at more than 400 rental homes. A judge barred rent collection at homes without a certificate of compliance, and in April 2026 the court approved a special fiduciary over about 700 properties. RealT told investors in July 2026 that it was entering voluntary liquidation. The lesson is that tokenized ownership does not reduce the work of managing property."
      },
      {
        question: "How does blockchain help reduce wire fraud in closings?",
        answer: "The FBI recorded 12,368 real estate fraud complaints with $275.1 million in losses in 2025, and many closing losses come from fake emails changing wiring instructions. A ledger can hold payment instructions signed by verified parties, so any change must be signed with a known key and is visible to everyone in the transaction. It does not protect a party whose own keys or accounts are compromised, so call-back checks stay in place."
      }
    ],
    cta: {
      title: "Discuss Your Real Estate Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map the parties, entities, recording jurisdictions, money flows and the securities, escrow and anti-money-laundering rules that apply, 2) we compare a ledger with your current systems and a no-chain option and confirm the structure with your counsel, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Real Estate Project Assessment"
    }
  },
  {
    id: 8,
    slug: "blockchain-development-retail",
    title: "Blockchain Development for Retail — Product Authentication, Digital Passports, Tokenized Loyalty and Stablecoin Checkout",
    excerpt: "Blockchain development for retail: product authentication and passports, tokenized loyalty and stablecoin checkout, built around FTC, FinCEN and EU rules.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "20 min read",
    image: "/assets/retail-industry.svg",
    hero: {
      badge: "RETAIL",
      title: "Blockchain Development for Retail: Authentication, Loyalty, Payments",
      description: "We build product authentication and digital product passports, tokenized loyalty programs and crypto or stablecoin checkout for brands, retailers, marketplaces and resale platforms. Each design starts with what a ledger cannot fix on its own: the tag on the item, the customer who does not want a wallet, and the refund, tax and money-transmission rules.",
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Physical tag security designed first",
      "Customer data kept off-chain",
      "Independent contract review before launch",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for retail is the design and engineering of shared ledgers, tokens and integrations that record a product's identity and ownership, run loyalty rewards as tokens, and accept crypto or stablecoin payments. The ledger is one layer: tags on the item, the store's systems and payment providers do most of the work.",
      },
      {
        type: "heading",
        text: "What Blockchain Development for Retail Covers",
      },
      {
        type: "paragraph",
        text: "This page is for teams that sell physical goods and want a record several outside parties can check: brand protection and product teams at consumer brands, loyalty and CRM owners at retailers and restaurant groups, grocery and food-safety teams, marketplaces and resale platforms, and ecommerce and payments leads. The question we help answer is narrower than \"should retail use blockchain\". It is whether a brand, its resellers, its suppliers or its customers need a shared record that none of them controls alone, and whether the tags, apps and payment rails around that record will hold up.",
      },
      {
        type: "paragraph",
        text: "The live version of this page set out three uses: product authentication, crypto payment acceptance and NFT loyalty programs. All three stay and are expanded below, with corrections. A QR code alone can be copied, so authentication now starts with the tag. Crypto checkout has moved from niche plugins to mainstream processors that settle in dollars. And the best-known brand loyalty tokens of 2022 were closed, which shows what a tradable reward program has to plan for.",
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a retail project the first deliverable is not a token contract. It is a program and obligations map: which items and channels are in scope, which tag or code each item carries, which systems hold customer, inventory and payment data, which processors and marketplaces are involved, and which consumer protection, payment and data rules apply.",
      },
      {
        type: "heading",
        text: "The Retail Problems a Shared Ledger Can Help With",
      },
      {
        type: "paragraph",
        text: "Retail already runs on databases that work. A ledger is worth adding only where several organizations that do not fully trust each other must rely on the same facts. Three problems fit that test, and the evidence below shows their scale.",
      },
      {
        type: "table",
        headers: [
          "Problem",
          "What the evidence shows",
          "Where a ledger can help",
        ],
        rows: [
          [
            "Counterfeit goods",
            "The OECD and EUIPO estimate counterfeit trade at USD 467 billion in 2021, 2.3% of world imports; clothing, footwear and leather goods made up 62% of seized fakes ([OECD, May 2025](https://www.oecd.org/en/about/news/press-releases/2025/05/global-trade-in-fake-goods-reached-USD-467-billion-posing-risks-to-consumer-safety-and-compromising-intellectual-property.html)). US Customs seized 78.4 million infringing items in fiscal 2025, worth $7.4 billion at retail if genuine, led by jewelry, watches and handbags ([CBP, May 2026](https://www.cbp.gov/document/annual-report/fy-2025-ipr-seizure-statistics))",
            "A brand-signed identity for each item that resellers, marketplaces and buyers can check without calling the brand",
          ],
          [
            "Loyalty and gift card fraud",
            "In NRF's 2026 survey of 66 retail companies, 51% reported more loyalty fraud in 2025 and 42% more gift card theft or fraud, even as shoplifting incidents fell 12.4% ([NRF, July 2026](https://nrf.com/media-center/press-releases/retailers-see-fraud-schemes-evolve-as-shoplifting-declines-nrf-study-finds))",
            "A tamper-evident record of how rewards were earned, moved and redeemed, shared with partner brands",
          ],
          [
            "Supplier and recall data",
            "FDA's Food Traceability Rule requires key data elements for foods on its list; Congress directed FDA not to enforce it before 20 July 2028 ([FDA](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods))",
            "One record of lot codes and shipping events that suppliers, distributors and the retailer each write to",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Survey figures describe retailers' reports, not measured losses. They show where the pressure is; they do not show that a blockchain reduces it. That has to be tested in a pilot.",
      },
      {
        type: "heading",
        text: "What Happened to Retail Blockchain Programs",
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or token.",
      },
      {
        type: "table",
        headers: ["Program", "What it did", "Status (December 2026)"],
        rows: [
          [
            "Starbucks Odyssey (Polygon)",
            "Loyalty extension launched in beta in September 2022, with collectible \"stamps\" that members could trade",
            "Closed. The beta ended on 31 March 2024; remaining points expired and stamps moved to Nifty Gateway ([TechCrunch](https://techcrunch.com/2024/02/22/starbucks-odysseys-nfts-brand-loyalty/))",
          ],
          [
            "Nike and RTFKT",
            "Digital sneakers and collectibles sold as NFTs",
            "Wind-down announced in December 2024. Buyers filed a class action in April 2025 claiming the NFTs were unregistered securities; in January 2026 the court sent the case to arbitration ([The Block](https://www.theblock.co/post/352129/nike-class-action-lawsuit-nft-rtfkt), [DLA Piper](https://www.dlapiper.com/news/2026/01/dla-piper-secures-pivotal-ruling-for-nike-in-nft-class-action))",
          ],
          [
            "Aura Blockchain Consortium",
            "Private ledger founded in 2021 by LVMH, Prada and Cartier for luxury product passports",
            "Operating. The consortium reported more than 40 million products recorded in 2024 (company figure) ([Luxury Tribune](https://www.luxurytribune.com/en/aura-blockchain-tops-the-40-million-mark-for-encrypted-products))",
          ],
          [
            "De Beers Tracr",
            "Diamond provenance from mine to polished stone",
            "Operating. More than five million rough diamonds registered at source; GIA agreed to take a 30% stake in May 2026 ([GIA](https://www.gia.edu/gia-news-press/gia-and-tracr))",
          ],
          [
            "Walmart food traceability (Hyperledger Fabric)",
            "Required leafy-green suppliers to trace produce back to the farm on a ledger",
            "Announced in September 2018 with a September 2019 deadline ([Walmart](https://corporate.walmart.com/content/dam/corporate/documents/press-center/in-wake-of-romaine-e-coli-scare-walmart-deploys-blockchain-to-track-leafy-greens/press-release-leafy-greens-on-blockchain.pdf)). Current scope not confirmed",
          ],
          [
            "Walmart Canada freight invoices (DLT Labs)",
            "Shared ledger for carrier invoices and payments",
            "In production from 2020. Walmart reported invoice disputes falling from over 70% at peak to under 2% (company figure) ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/2020/10/20/dlt-labs-turns-to-hyperledger-fabric-to-resolve-freight-transportation-invoice-and-payment-challenges-for-walmart-canada))",
          ],
          [
            "Shopify USDC checkout (Coinbase, Stripe)",
            "USDC payments on Base for Shopify merchants",
            "Announced June 2025. Merchants can take dollars or USDC; Shopify says it is charged at the standard Shopify Payments rate ([Shopify](https://www.shopify.com/news/stablecoins-on-shopify))",
          ],
          [
            "PayPal Pay with Crypto",
            "US merchants accept 100+ crypto assets and receive dollars",
            "Launched July 2025. A 0.99% introductory rate ran to 31 July 2026, then 1.5% ([PayPal](https://www.paypal.com/us/campaign/pay-with-crypto))",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The pattern: programs that lasted solved a problem between businesses (provenance, supplier records, invoices) or sat inside an existing payment provider. The consumer token programs that closed were sold on collectability and resale value, which customers lost when the program ended.",
      },
      {
        type: "heading",
        text: "Three Failure Modes in Retail Blockchain Projects",
      },
      {
        type: "subheading",
        text: "The tag is not the product",
      },
      {
        type: "paragraph",
        text: "A ledger record proves that a brand created an identity; it does not prove that the item in the customer's hand is the one that identity belongs to. A printed QR code can be photographed and copied onto a thousand fakes, and a simple NFC tag can be read and cloned. The live version of this page said a counterfeit \"cannot have a matching blockchain record\". That is only true if the tag cannot be copied or moved. Prevention: cryptographic NFC tags that produce a new signed message on every tap (NXP's NTAG 424 DNA is one example), a server that rejects repeated messages, tags fixed so that removal destroys them, and alerts when one identity is scanned in two places.",
      },
      {
        type: "subheading",
        text: "Tokens customers do not want, or want for the wrong reason",
      },
      {
        type: "paragraph",
        text: "Points work because they are simple. A loyalty token that asks customers to set up a wallet, or that is marketed by its resale value, adds friction and legal risk. Starbucks closed Odyssey after 18 months, and Nike's NFT buyers sued when RTFKT wound down. Tradable rewards also attract the fraud NRF now reports. Prevention: rewards customers use in the store, wallets created behind a normal login, no promise of resale value, a written plan for what happens to tokens if the program ends, and a no-token option costed beside the token design.",
      },
      {
        type: "subheading",
        text: "Checkout that the back office cannot run",
      },
      {
        type: "paragraph",
        text: "Taking a crypto payment is the easy part. Refunds, partial returns, sales tax, price swings between quote and settlement, accounting entries and sanctions screening all have to work too. A crypto payment cannot be charged back like a card payment, so refunds need their own process and customer-service script. Prevention: use a processor that settles in dollars unless you plan to hold digital assets, accept stablecoins before volatile assets, write the refund flow before launch, and reconcile each payment into the ERP the same day.",
      },
      {
        type: "heading",
        text: "Use Cases for Retail Businesses",
      },
      {
        type: "subheading",
        text: "Product authentication and digital product passports",
      },
      {
        type: "paragraph",
        text: "Each item, or each batch for lower-value goods, carries a tag or 2D code linked to a brand-signed record: model, materials, production date and site, and any repair or ownership events. A customer, reseller or marketplace taps or scans to check it. The ledger lets parties outside the brand check the record without access to its systems; the brand keeps the master data. Where the EU Digital Product Passport applies, the same identity can carry the required data, but the regulation does not require a blockchain. See our [illustrative luxury goods authentication case study](/case-studies/case-study-luxury-goods-authentication-blockchain).",
      },
      {
        type: "subheading",
        text: "Authenticated resale and ownership transfer",
      },
      {
        type: "paragraph",
        text: "When an item is resold, the passport can move to the new owner after a check, so a resale platform can show its history and the brand can offer warranty or repair to later owners. The design choice is who may approve a transfer: the brand, the platform or the owner's wallet. Personal details of each owner stay off-chain.",
      },
      {
        type: "subheading",
        text: "Return and warranty fraud checks",
      },
      {
        type: "paragraph",
        text: "Swapping a fake or a used item into a return is a common loss. A tap at the returns desk can confirm that the returned item carries the identity sold on the original order, and warranty claims can be checked against the registered owner. The ledger matters here only if several retailers or service partners handle the same brand's returns; a single retailer can do this with its own database.",
      },
      {
        type: "subheading",
        text: "Tokenized loyalty and memberships",
      },
      {
        type: "paragraph",
        text: "Rewards are issued as tokens, often in tiers, and redeemed for discounts, early access or events. Tokens can be locked to the member or made transferable within limits, which allows gifting and partner-brand redemption. Most programs that work hide the wallet behind an email or phone login. Our guide on [how to build a blockchain loyalty program](/howto/how-to-build-blockchain-loyalty-program) covers the token design, and the [illustrative NFT loyalty case study](/case-studies/case-study-nft-loyalty-program-retail) shows one tier structure. Neither shows verified client results.",
      },
      {
        type: "subheading",
        text: "Crypto and stablecoin checkout",
      },
      {
        type: "paragraph",
        text: "Online, a processor or a [crypto payment gateway](/service/crypto-payment-gateway-development) creates a payment request per order, watches the chain for the payment and confirms the order. In store, the POS shows a QR code that the customer's wallet pays. Most retailers take dollars at settlement, so they carry no price risk. A custom gateway makes sense for high volumes, unusual settlement needs or a marketplace that pays many sellers. Our [guide to accepting crypto payments](/howto/how-to-accept-crypto-payments) compares the plugin route with a custom build.",
      },
      {
        type: "subheading",
        text: "Supplier traceability and recalls",
      },
      {
        type: "paragraph",
        text: "For grocers and food brands, suppliers record lot codes and shipping events to a shared ledger, so a recall can be traced back to the farm or plant and forward to the stores. This is where Walmart's leafy-green program started. Multi-tier supply chain design is covered on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain); this page covers the retailer's end of it.",
      },
      {
        type: "subheading",
        text: "Freight and supplier invoice reconciliation",
      },
      {
        type: "paragraph",
        text: "Carriers and suppliers record agreed rates, delivery events and invoices to one ledger, so each invoice can be checked against the same data before payment. Walmart Canada's carrier network is the best-known production example. Shipment tracking itself belongs to our page on [blockchain development for logistics](/industries/blockchain-development-logistics).",
      },
      {
        type: "subheading",
        text: "Gift cards and stored value, with caution",
      },
      {
        type: "paragraph",
        text: "Gift card balances can be tracked as tokens, but gift cards sit under federal and state gift card, unclaimed property and money transmission rules. A tokenized gift card that can be resold or redeemed at other merchants may be stored value. We treat this use case as legal-first, and in most cases recommend keeping balances in the existing gift card system with a ledger only for fraud checks between partners.",
      },
      {
        type: "heading",
        text: "How a Product Passport Scan Works",
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a brand-issued digital product passport with a secure NFC tag.",
      },
      {
        type: "list",
        items: [
          "Make and tag: the factory fits a secure tag and the brand's system creates the product identity, linked to the item's GTIN and serial number.",
          "Sign and record: the brand signs the identity and writes it, with a hash of the product data, to the ledger. The full product data stays in the brand's systems.",
          "Ship and sell: distribution and sale events can be added by the brand or its partners, if they agree to share them.",
          "Tap: the customer taps the item with a phone. The tag returns a one-time signed message in a web link, so no app is needed.",
          "Check: the brand's verification service checks the message and its counter, then looks up the identity on the ledger.",
          "Show: the customer sees whether the item is genuine, its passport data and any ownership history the brand allows.",
          "Transfer or flag: on resale, the passport moves to the new owner. If the same identity is tapped in two cities in a day, or after it was reported stolen, the brand is alerted.",
        ],
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 4, not the ledger. If tags can be fitted to fakes or moved between items, the record proves nothing.",
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain",
      },
      {
        type: "table",
        headers: ["Layer", "On-chain", "Off-chain"],
        rows: [
          [
            "Product identity",
            "Brand-signed identity, hash of product data, status (active, reported stolen, retired)",
            "Full product data, images, materials and compliance files, in the brand's PIM or passport service",
          ],
          [
            "Ownership and resale",
            "Current holder (a wallet or account reference), transfer events",
            "Owner names, addresses and contact details",
          ],
          [
            "Loyalty",
            "Token balances, tier, issue and redemption events",
            "Member profiles, purchase history, marketing consent",
          ],
          [
            "Payments",
            "Stablecoin or crypto transfers, payment references",
            "Orders, refunds, card data, tax and accounting entries",
          ],
          [
            "Supplier records",
            "Lot code, shipping and receiving events, document hashes",
            "Contracts, prices, certificates, supplier contact data",
          ],
          [
            "Tags",
            "Nothing. The tag's keys never touch the chain",
            "Tag keys in a hardware security module or key service; tap counters in the verification service",
          ],
        ],
      },
      {
        type: "subheading",
        text: "Why customer data stays off-chain",
      },
      {
        type: "paragraph",
        text: "Ledger entries are hard to delete, and a wallet address linked to a customer account is personal information under state privacy laws such as the California Consumer Privacy Act. We keep names, contact details and purchase history in your systems, and put only references or hashes on-chain. If a customer asks for deletion, you delete the off-chain record and the on-chain reference no longer points to anyone.",
      },
      {
        type: "subheading",
        text: "Why the brand keeps the master record",
      },
      {
        type: "paragraph",
        text: "The ledger is a shared, checkable copy of what the brand has signed. Corrections, recalls and retired products are made in the brand's systems first and then signed to the ledger. This keeps product data correct even if the ledger changes later.",
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Retail Project",
      },
      {
        type: "table",
        headers: ["Option", "Suits", "Watch for"],
        rows: [
          [
            "No blockchain: shared database or API, with GS1 Digital Link codes",
            "One brand checking its own products, a single retailer's loyalty program, any case where all parties already trust one operator",
            "Usually the cheapest and simplest. We cost it beside every ledger option",
          ],
          [
            "Public layer 2 network (for example Base or Polygon PoS)",
            "Loyalty tokens, consumer-facing passports, stablecoin payments where wallets and processors already connect",
            "Low fees but public data: keep personal data off-chain; plan for network changes",
          ],
          [
            "Ethereum mainnet",
            "Brand records meant to last, high-value item passports",
            "Higher and variable fees; batch writes or anchor hashes",
          ],
          [
            "Permissioned ledger (for example Hyperledger Fabric)",
            "Supplier traceability, freight invoices, records shared by known companies",
            "A governance agreement between members; someone has to run nodes",
          ],
          [
            "Industry consortium (for example Aura for luxury, Tracr for diamonds)",
            "Brands in a sector where a shared platform already exists",
            "Join and integrate rather than build; check membership terms and data rights",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The tag and the verification service matter more than the chain. Whatever platform you choose, plan how the records move if you change it later.",
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements",
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your program.",
      },
      {
        type: "subheading",
        text: "Consumer protection and authenticity claims",
      },
      {
        type: "paragraph",
        text: "Claims such as \"verified authentic\" or \"every item authenticated\" are advertising claims under the FTC Act and need evidence behind them. If tags can be copied or are not fitted to every item, say so. Marketplaces that sell new consumer products from high-volume third-party sellers must collect, verify and disclose seller details under the INFORM Consumers Act, in effect since 27 June 2023 ([FTC](https://www.ftc.gov/business-guidance/resources/informing-businesses-about-inform-consumers-act)). A passport check does not replace those duties.",
      },
      {
        type: "subheading",
        text: "Loyalty tokens, securities and unclaimed property",
      },
      {
        type: "paragraph",
        text: "A reward that customers buy, or that is promoted by its resale value, starts to look like an investment. In April 2025 buyers of Nike's NFTs claimed they were unregistered securities; the court sent the case to arbitration in January 2026 without deciding that question. The SEC closed its investigation of the NFT marketplace OpenSea in February 2025 without action, but there is no SEC rule that settles when a loyalty token is a security. Designs that earn tokens through purchases, avoid promises of value and limit transfers carry less risk. Federal gift card rules exclude loyalty, award and promotional cards ([12 CFR 1005.20](https://www.ecfr.gov/current/title-12/chapter-X/part-1005/subpart-A/section-1005.20)), but state gift card and unclaimed property laws vary on whether unused rewards or stored value must be reported or paid to the state.",
      },
      {
        type: "subheading",
        text: "Payments, money transmission and stablecoins",
      },
      {
        type: "paragraph",
        text: "FinCEN's 2019 guidance says a person using virtual currency to buy goods or services on their own behalf is not a money transmitter, while a business that accepts and transmits value for others, such as a payment processor for merchants, generally is ([FinCEN FIN-2019-G001](https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf)). A retailer accepting crypto for its own sales through a licensed processor is in a different position from a marketplace that holds and pays out customer funds. The GENIUS Act created a federal framework for payment stablecoin issuers in July 2025; the OCC issued its final rule in October 2026, effective 18 January 2027 ([OCC](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html)). Card payments in the same checkout stay under PCI DSS.",
      },
      {
        type: "subheading",
        text: "Tax and reporting",
      },
      {
        type: "paragraph",
        text: "The IRS treats digital assets as property. A law change would make businesses count digital assets received toward the $10,000 Form 8300 cash reporting threshold, but the IRS has said this does not apply until it issues regulations ([IRS, January 2024](https://www.irs.gov/newsroom/treasury-and-irs-announce-that-businesses-do-not-have-to-report-certain-transactions-involving-digital-assets-until-regulations-are-issued)). Sales tax applies to the sale as normal. Your tax adviser should confirm the treatment for your program.",
      },
      {
        type: "subheading",
        text: "Customer data and privacy",
      },
      {
        type: "paragraph",
        text: "State privacy laws treat unique identifiers linked to a person as personal information. Keep customer data off-chain, publish what the ledger holds in your privacy notice, and make sure deletion requests can be met.",
      },
      {
        type: "subheading",
        text: "Food traceability",
      },
      {
        type: "paragraph",
        text: "FDA's Food Traceability Rule (FSMA section 204) requires key data elements and critical tracking events for foods on its Food Traceability List. FDA proposed moving compliance from 20 January 2026 to 20 July 2028, and Congress directed FDA not to enforce the rule before that date. The rule does not require a blockchain; it requires records that can be produced to FDA within 24 hours on request.",
      },
      {
        type: "subheading",
        text: "EU and packaging rules that affect US brands",
      },
      {
        type: "paragraph",
        text: "US brands selling into the EU should track the Digital Product Passport under the Ecodesign Regulation (EU) 2024/1781. The Commission's timeline makes battery passports mandatory from 18 February 2027 and plans the textiles rules for 2027, with at least 18 months before they apply ([European Commission](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en)). At home, GS1 US's Sunrise 2027 asks retailers to make point-of-sale scanners read 2D barcodes by the end of 2027 ([GS1 US](https://www.gs1us.org/industries-and-insights/by-topic/sunrise-2027)). A QR code carrying a GS1 Digital Link can serve both checkout and a passport.",
      },
      {
        type: "heading",
        text: "The CART Delivery Method",
      },
      {
        type: "paragraph",
        text: "We deliver retail blockchain projects in four stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue.",
      },
      {
        type: "table",
        headers: ["Stage", "What happens", "Output", "Typical length"],
        rows: [
          [
            "1. Chart the program",
            "Map products, channels, tags, systems, partners and money flows; list the consumer, payment, tax and privacy rules that apply",
            "Program and Obligations Map",
            "1–3 weeks",
          ],
          [
            "2. Assess fit and rails",
            "Compare a ledger with a shared database; choose tags, chain or no chain, wallet approach and payment processor; cost each option",
            "Fit and Architecture Assessment, with a no-build option",
            "2–4 weeks",
          ],
          [
            "3. Realize the build",
            "Smart contracts, verification service, wallet onboarding, POS, ecommerce, ERP and CRM integration; tag key management",
            "Tested release and integration test report",
            "6–20 weeks",
          ],
          [
            "4. Test, pilot and launch",
            "Independent smart contract review, tag attack tests, a pilot in a limited set of stores, products or members, refund and support drills",
            "Review report, pilot results and Launch Runbook",
            "4–8 weeks",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete; projects that skip specification usually lose about twice the specification time later in rework.",
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges",
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes.",
      },
      {
        type: "table",
        headers: ["Project type", "Starting from", "Typical timeline"],
        rows: [
          ["Fit and architecture assessment", "$15,000", "3–7 weeks"],
          [
            "Crypto or stablecoin checkout through an existing processor plugin",
            "Processor fees only (the site's gateway page cites 1–2% per transaction); integration work is quoted separately",
            "Days to a few weeks",
          ],
          [
            "Custom crypto payment gateway",
            "$15,000; $40,000–$80,000 for mid-range builds",
            "6 weeks minimum; 10–14 weeks typical",
          ],
          [
            "Tokenized loyalty added to an existing app (contracts, wallet login, POS or ecommerce link)",
            "$15,000; $30,000–$60,000 for mid-range builds",
            "8–16 weeks",
          ],
          [
            "Loyalty token contract alone (ERC-1155, including audit)",
            "$20,000–$40,000",
            "5–9 weeks",
          ],
          [
            "Product authentication or digital passport pilot with secure tags",
            "$80,000 (enterprise pilot entry point)",
            "12–24 weeks",
          ],
          [
            "Authenticated resale marketplace (white-label)",
            "$40,000; $60,000–$90,000 for mid-range builds",
            "8–16 weeks",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Running costs are separate: tags (per item), network fees, node or API services, verification hosting, key management, monitoring and annual reviews. See the [NFT development cost guide](/cost/nft-development-cost) and the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for the line items behind these ranges.",
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit",
      },
      {
        type: "list",
        items: [
          "One brand verifying only its own products through its own app: a signed database record and secure tags do the job.",
          "A single retailer's points program with no partners: your loyalty platform is simpler, and customers already understand it.",
          "Low-value goods where a tag costs more than the counterfeit risk: use batch codes, packaging security and marketplace enforcement.",
          "Payments where your processor already offers crypto or stablecoin acceptance: integrate it rather than build a gateway.",
          "Any program whose appeal depends on resale value or speculation: the legal and reputational risk outweighs the marketing benefit.",
          "Data that must be deleted on request, if no off-chain design is accepted.",
        ],
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Retail Blockchain Vendor",
      },
      {
        type: "table",
        headers: ["Question", "Typical vendor", "Clickmasters"],
        rows: [
          [
            "Where the project starts",
            "A token or NFT contract",
            "A program and obligations map, with a no-build option",
          ],
          [
            "Product authentication",
            "QR code linked to a token",
            "Secure tags, replay checks and tag key management designed first",
          ],
          [
            "Loyalty",
            "Tradable NFTs promoted by value",
            "Utility-first rewards, hidden wallets, an end-of-program plan",
          ],
          [
            "Payments",
            "Custom gateway by default",
            "Processor plugin first; custom gateway only where volume or settlement needs justify it",
          ],
          [
            "Customer data",
            "Sometimes written on-chain",
            "Off-chain, with references only",
          ],
          [
            "Evidence",
            "Large percentage gains, often unsourced",
            "Sourced figures; illustrative case studies labelled as such",
          ],
          [
            "Review before launch",
            "Optional",
            "Independent smart contract review and a limited pilot",
          ],
          [
            "Where we are not the right choice",
            "Rarely stated",
            "We do not make tags, run payment processing, hold customer funds or give legal advice; we work with the providers who do",
          ],
        ],
      },
      {
        type: "heading",
        text: "Related Services for Retail Teams",
      },
      {
        type: "list",
        items: [
          "[Crypto payment gateway development](/service/crypto-payment-gateway-development) for custom checkout and settlement.",
          "[NFT development](/service/nft-development-company) for passport and loyalty token contracts.",
          "[Crypto wallet development](/service/crypto-wallet-development) for customer wallets behind a normal login.",
          "[Smart contract development](/service/smart-contract-development) for loyalty, transfer and redemption rules.",
          "[Blockchain development for supply chain](/industries/blockchain-development-supply-chain) for multi-tier traceability.",
          "[Blockchain for small business](/industries/blockchain-for-small-business) for smaller retailers starting with payments.",
          "[Retail blockchain services overview](/service/blockchain-development-retail) for a short summary of the same services.",
          "[All industries we serve](/industries).",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does retail blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from about $15,000. A loyalty program added to an existing app starts from $15,000, with mid-range builds at $30,000–$60,000. A custom crypto payment gateway starts from $15,000, and a product authentication pilot with secure tags starts from about $80,000. Tags, network fees and hosting are running costs on top.",
      },
      {
        question: "How long does a retail blockchain project take?",
        answer: "A checkout through an existing processor plugin can go live in days. A loyalty token program typically takes 8–16 weeks, a custom payment gateway 10–14 weeks, and a product passport pilot 12–24 weeks. These times assume the requirements and architecture are agreed first; skipping that stage usually costs more time later.",
      },
      {
        question: "How does blockchain product authentication stop counterfeits?",
        answer: "The brand creates a signed identity for each item and records it on a ledger, and the item carries a tag linked to that identity. A buyer or reseller taps the tag to check it. This works only if the tag cannot be copied or moved to a fake, so secure NFC tags that produce a new signed message on each tap, tamper-evident fitting and duplicate-scan alerts matter more than the choice of chain.",
      },
      {
        question: "Can NFC tags or QR codes be cloned?",
        answer: "A printed QR code can be copied with a photo, and a basic NFC tag can be read and cloned. Cryptographic tags such as NXP's NTAG 424 DNA produce a different signed message on each tap, and the verification service rejects repeats, which makes copying much harder. No tag is impossible to attack, so we test tags and monitor scan patterns.",
      },
      {
        question: "Can we accept crypto in a physical retail store?",
        answer: "Yes. The POS displays a QR code for the order, the customer pays from a wallet, and the processor confirms the payment and usually settles to you in dollars. Confirmation time depends on the network and the asset: stablecoins on fast networks usually confirm in seconds to a minute, while Bitcoin can take longer. Refunds need their own process because there are no card chargebacks.",
      },
      {
        question: "Do we need a money transmitter license to accept crypto or stablecoins?",
        answer: "FinCEN's guidance says a merchant accepting virtual currency for its own goods is generally not a money transmitter, while a processor that accepts and passes on value for merchants generally is. That is why most retailers use a licensed processor. A marketplace that holds or pays out funds for sellers may be in a different position; confirm with counsel.",
      },
      {
        question: "Are tradable loyalty tokens securities?",
        answer: "Not automatically, but the risk rises when customers pay for tokens or are told they may gain value. Nike's NFT buyers made that claim in 2025, and the court sent the case to arbitration without deciding it. Tokens earned through purchases, redeemed for products and not promoted by resale value carry less risk. Your counsel should review the design.",
      },
      {
        question: "Why did Starbucks Odyssey shut down?",
        answer: "Starbucks did not give a detailed reason. It said in February 2024 that the beta would close on 31 March 2024 so it could prepare for what came next. Members' remaining points expired and their collectible stamps moved to Nifty Gateway. The lesson for other retailers is to plan from the start what customers keep if a program ends.",
      },
      {
        question: "Do customers need a crypto wallet?",
        answer: "Not a separate one. Most retail programs create a wallet behind an email, phone or social login, so customers see their rewards rather than a wallet. Customers who already hold a wallet can connect it. Who controls the keys, the customer or a provider, changes your security and regulatory duties, so we decide it in the architecture stage.",
      },
      {
        question: "Does the EU Digital Product Passport require blockchain?",
        answer: "No. The Ecodesign Regulation requires passport data to be reachable through a data carrier, such as a QR code, linked to a unique product identifier, but it does not mandate a blockchain. Battery passports apply from 18 February 2027, and textiles rules are planned for 2027 with at least 18 months before they apply. A ledger can help where several parties must update the passport.",
      },
      {
        question: "Does FSMA 204 require blockchain for food traceability?",
        answer: "No. The Food Traceability Rule requires key data elements for critical tracking events and records that can be produced to FDA within 24 hours. Compliance is expected from 20 July 2028. A shared ledger is one way to collect those records across suppliers, but a well-run database or a standards-based data exchange can also meet the rule.",
      },
      {
        question: "Should we use a public or a permissioned blockchain?",
        answer: "Consumer-facing loyalty tokens, passports and stablecoin payments usually suit a public layer 2 network, because wallets and processors connect to it and fees are low. Records shared only by known companies, such as supplier traceability or freight invoices, usually suit a permissioned ledger they govern together. In both cases customer data stays off-chain, and we also cost a no-chain option.",
      },
    ],
    cta: {
      title: "Discuss Your Retail Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your products, channels, tags, systems and payment flows and the consumer, payment and privacy rules that apply, 2) we compare a ledger with your current systems and a no-chain option and test the weakest point, usually the tag or the customer sign-up, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Retail Project Assessment",
    },
  },
  {
    id: 9,
    slug: "blockchain-development-agriculture",
    title: "Blockchain Development for Agriculture — Farm Traceability, Certification and Origin Records, Commodity Trade and Index Crop Insurance",
    excerpt: "Blockchain development for agriculture: farm lot traceability, organic and EUDR origin records, grain trade documents and index-based crop insurance.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "24 min read",
    image: "/assets/agriculture-industry.svg",
    hero: {
      badge: "AGRICULTURE",
      title: "Blockchain Development for Agriculture: Traceability, Trade, Insurance",
      description: "We design and build shared ledgers for growers, packers, cooperatives, grain merchants, food companies and agricultural insurers: lot traceability, certification and origin records, trade documents and index-based crop insurance contracts. Farm data stays in each party's own systems, and FSMA 204, USDA organic, EUDR, insurance and payment rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Farm data stays off-chain",
      "FSMA 204, NOP and EUDR fields mapped",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for agriculture is the design and engineering of shared ledgers, smart contracts and integrations that record where a crop or animal came from, who certified it, who holds title to it and when a payment or insurance payout is due, so that farms, buyers, lenders, certifiers and insurers can each check the same record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Agriculture Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that produce, buy, certify, store, finance or insure farm products: growers and cooperatives, packers and first receivers, grain elevators and merchants, organic and sustainability certifiers, food companies sourcing from many farms, agricultural lenders, and the insurers and reinsurers that cover crop and weather risk. The common thread is a record that starts on the farm and has to be trusted by people who were not there."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: farm-to-table traceability, parametric crop insurance and commodity trading automation. All three stay and are expanded below, with corrections. Traceability now starts with the farm's own key data elements under the FDA Food Traceability Rule, whose compliance date moved to July 2028. Index insurance is shown with the licensing and data limits that apply. And commodity trade is framed around the documents and payment rules that already govern it, rather than a promise to remove payment terms."
      },
      {
        type: "paragraph",
        text: "Multi-tier traceability across processors, distributors and retailers is covered in depth on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain), and freight and shipment tracking on [blockchain development for logistics](/industries/blockchain-development-logistics). Insurer-side systems are covered on [blockchain development for insurance](/industries/blockchain-development-insurance). This page covers the farm end: field, harvest, certification, storage, sale and crop risk."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On an agriculture project the first deliverable is not a smart contract. It is a farm-to-buyer data map: which lots, fields and animals are in scope, who records each event and on what device, which certificates and contracts each record depends on, and which food safety, organic, export, insurance and payment rules apply."
      },
      {
        type: "heading",
        text: "The Agriculture Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most farm and food records already exist on paper, in spreadsheets or in farm management software. A ledger is worth adding only where several organizations must rely on the same facts and none of them should control the record alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: [
          "Problem",
          "What the evidence shows",
          "Where a ledger can help"
        ],
        rows: [
          [
            "Slow traceback in outbreaks",
            "In the 2018 E. coli outbreak linked to romaine from the Yuma region, 210 people fell ill in 36 states and five died ([CDC](https://archive.cdc.gov/www_cdc_gov/ecoli/2018/o157h7-04-18/index.html)). FDA traced the lettuce to 36 fields on 23 farms, and commingling at fresh-cut plants made it impossible to say which farms supplied the contaminated product ([FDA](https://www.fda.gov/food/outbreaks-foodborne-illness/environmental-assessment-factors-potentially-contributing-contamination-romaine-lettuce-implicated))",
            "Lot codes that link each output lot back to the harvest lots and fields that went into it, recorded by the farm, cooler, packer and processor"
          ],
          [
            "False certification and origin claims",
            "In the largest organic fraud case in US history, an Iowa grain broker sold conventional grain as organic, admitted at least $142 million in grain sales, most of them fraudulent, and was sentenced in August 2019 to 122 months ([US Attorney, N.D. Iowa](https://www.justice.gov/usao-ndia/pr/field-schemes-fraud-results-over-decade-federal-prison-leader-largest-organic-fraud)). FDA cites expert estimates that food fraud costs the global food industry $10–15 billion a year, with some newer estimates as high as $40 billion ([FDA](https://www.fda.gov/food/compliance-enforcement-food/economically-motivated-adulteration-food-fraud))",
            "Certifier-signed records of scope and status, linked to lots, with volume checks that flag more certified output than a farm can produce"
          ],
          [
            "Proof of origin for export markets",
            "The EU Deforestation Regulation applies from 30 December 2026 to cattle, cocoa, coffee, palm oil, rubber, soy and wood, and requires the geolocation of every plot of land behind a product ([European Commission](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation_en))",
            "Plot geolocation captured once at the farm and carried with each lot to the exporter's due diligence statement"
          ],
          [
            "Paper-heavy trade, storage and claims",
            "Bulk grain trade still runs on contracts, shipping and quality documents passed between many parties; index insurance depends on data that insurer, reinsurer and capital provider must all accept",
            "One record of contract terms, delivery and quality events, warehouse receipts and index readings that each party can check before money moves"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "The traceback figures show how long a manual search can take. In a 2018 test described to Congress, Walmart's food safety lead said tracing sliced mangoes to the farm took about seven days by traditional methods and 2.2 seconds on a blockchain system ([House Science Committee testimony, February 2018](https://docs.house.gov/meetings/SY/SY21/20180214/106862/HHRG-115-SY21-Wstate-YiannasF-20180214.pdf)). That speed came from every party recording lot data in a standard form, which a well-run shared database can also do. None of these figures shows that a blockchain prevents fraud or outbreaks. That has to be tested in a pilot."
      },
      {
        type: "heading",
        text: "What Happened to Agriculture Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: [
          "Program",
          "What it did",
          "Status (December 2026)"
        ],
        rows: [
          [
            "Covantis (grain and oilseed trade)",
            "Founded by ADM, Bunge, Cargill, COFCO, Louis Dreyfus Company and Glencore Agriculture (now Viterra) to move post-trade execution for bulk shipments onto a shared platform built on Quorum, an enterprise version of Ethereum. It went into production in February 2021 for bulk corn and soybean shipments from Brazil ([Ledger Insights](https://www.ledgerinsights.com/cargill-adm-backed-commodities-agribusiness-blockchain-covantis-live/))",
            "Operating. Covantis reports capturing 63% of physical exports in its active markets and 808 million metric tons of transactional volume in 2024 (company figures). Its own site now describes the product by workflow and no longer mentions blockchain ([Covantis](https://www.covantis.io/))"
          ],
          [
            "USDA electronic warehouse receipts",
            "Cotton, grain and peanut warehouse receipts issued and transferred electronically through USDA-approved providers under the US Warehouse Act ([USDA AMS](https://www.ams.usda.gov/rules-regulations/uswa/agreements-approved-providers))",
            "Operating. Not a blockchain: the title document is already electronic, so any ledger has to work with an approved provider, not replace it"
          ],
          [
            "Etherisc and ACRE Africa (Kenya)",
            "Index-based crop insurance for smallholders on Etherisc's smart contract framework, with payouts sent through mobile money",
            "Reported in July 2021 to cover more than 17,000 farmers in Kenya, some of whom had received payouts ([Cointelegraph](https://cointelegraph.com/news/etherisc-onboards-17k-kenyan-farmers-covered-by-blockchain-based-crop-insurance)). Current status not confirmed"
          ],
          [
            "USDA Rainfall Index for pasture, rangeland and forage",
            "Federal index insurance that pays when a grid's NOAA precipitation index falls below the level the rancher chose ([USDA RMA](https://www.rma.usda.gov/en/Policy-and-Procedure/Insurance-Plans/Pasture-Rangeland-Forage))",
            "Operating in all 48 contiguous states. No blockchain: index insurance works without one"
          ],
          [
            "AgriDigital (Australia)",
            "Grain management and settlement software; its first blockchain proof of concept ran in 2015–2016 ([AgriDigital](https://www.agridigital.io/about-us))",
            "Operating as grain and fertilizer software. The role blockchain still plays in the product is not confirmed"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: programs that lasted solved a document or settlement problem that a trade group, a regulator or a large buyer already wanted fixed, and they kept the ledger behind familiar workflows. Insurance pilots for smallholders showed that the payout calculation is the easy part; distribution, data quality and a licensed insurer are what take time."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Agriculture Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. The record is only as true as the field entry"
      },
      {
        type: "paragraph",
        text: "A ledger proves who wrote an entry and when. It does not prove that the field was organic, that the harvest date was right or that the lot code on the bin matches the lot code in the app. The organic grain fraud above ran on paper certificates; a ledger with the same unchecked inputs would have recorded the same false claims, permanently. Prevention: certifier-signed credentials rather than self-declared ones, volume checks against certified acreage and expected yield, scans at physical handover points instead of typed entries, sensor or scale readings where they exist, and a correction process that adds a new entry instead of hiding the old one."
      },
      {
        type: "subheading",
        text: "2. Farmers asked to do the work without a reason"
      },
      {
        type: "paragraph",
        text: "Most of the data starts with growers, who see the cost of entering it and rarely the benefit. Rural connectivity is patchy, harvest crews are busy, and an app that needs a crypto wallet will not be used. Prevention: capture data in tools farms already use, such as farm management software, scale tickets and packing-line labels; work offline and sync later; hide keys behind a normal login; and agree what growers get back, such as faster payment, a price premium or less paperwork for buyers' audits."
      },
      {
        type: "subheading",
        text: "3. A smart contract that promises what the rules do not allow"
      },
      {
        type: "paragraph",
        text: "The live version of this page said crop insurance contracts would pay \"with no claims adjudication\" and that trading contracts would \"eliminate\" 30–60 day payment cycles. Neither holds as stated. Insurance must be issued by a licensed insurer under state law or the federal crop insurance program, and the policy, not the code, sets who is paid. A tokenized commodity contract that can be cash-settled or traded freely may be regulated as a swap or future. Payment terms for produce and livestock are already set by federal prompt-payment rules and written agreements. Prevention: start from the policy, contract and payment rules, then write the smart contract to calculate and record what they already say."
      },
      {
        type: "heading",
        text: "Use Cases for Farms, Food Companies, Traders and Insurers"
      },
      {
        type: "subheading",
        text: "Lot-level traceability from field to first receiver"
      },
      {
        type: "paragraph",
        text: "For foods on the FDA Food Traceability List, farms record key data elements at harvesting, cooling and initial packing, and growers keep a farm map. Each harvest lot gets a traceability lot code that the packer or first receiver links to its own lots. The ledger holds the event, the lot code and a hash of the full record; the farm keeps the detail. When a recall starts, any party can walk the lot links back to fields. Multi-tier links beyond the first receiver are covered on our [supply chain page](/industries/blockchain-development-supply-chain), and food brands can see our [food and beverage blockchain services](/service/blockchain-development-food-safety)."
      },
      {
        type: "subheading",
        text: "Organic, regenerative and other certification records"
      },
      {
        type: "paragraph",
        text: "An accredited certifier issues a credential to the operation that holds its scope, status and expiry, and suspends or revokes it on the same record. Each lot sold as certified points to a credential that was valid on the sale date, and volume checks flag sales above what the certified acreage could produce. Under the USDA Strengthening Organic Enforcement rule, organic imports need electronic NOP Import Certificates and more businesses in the chain must be certified, so the same links help importers and traders. Regenerative and soil-carbon evidence trails are covered on our [regenerative agriculture blockchain service](/service/blockchain-regenerative-agriculture)."
      },
      {
        type: "subheading",
        text: "EUDR origin and geolocation for export commodities"
      },
      {
        type: "paragraph",
        text: "Exporters of soy, beef, leather, coffee, cocoa, rubber and wood products into the EU must show the plots where the commodity was produced and that they were not deforested after 31 December 2020. Plot coordinates or polygons are captured once, linked to each lot as it is aggregated, and exported to the buyer's due diligence statement. The ledger lets a cooperative, exporter and EU importer each check that the plots on a statement match the lots shipped, without each collecting the data again."
      },
      {
        type: "subheading",
        text: "Livestock identification and movement records"
      },
      {
        type: "paragraph",
        text: "Since November 2024, official eartags for covered cattle and bison moving between states must be both visually and electronically readable. Tag reads at sale barns, feedlots and packers can be recorded as movement events on a shared ledger, so a disease investigation or a verified-source program can follow an animal across owners. Animal health officials keep their own official records; the ledger is a shared copy between businesses, not a replacement."
      },
      {
        type: "subheading",
        text: "Grain and commodity trade documents"
      },
      {
        type: "paragraph",
        text: "Contracts, nominations, quality certificates, weight tickets and shipping documents are recorded as signed events against one trade reference, so buyer, seller, inspector and bank can check the same version. Payment instructions can be released when the agreed documents are present. This is where the large merchants' Covantis platform started. For physical goods held in custody, our [commodity tokenization service](/service/commodity-tokenization) covers custody-backed tokens."
      },
      {
        type: "subheading",
        text: "Warehouse receipts and inventory finance"
      },
      {
        type: "paragraph",
        text: "Grain or cotton in a licensed warehouse can back a loan if the lender knows the receipt is genuine, unpledged and covers the stated grade and quantity. A ledger can give the warehouse, the depositor and the lender one view of each receipt's status and any lien. For federally licensed warehouses, electronic receipts are issued through USDA-approved providers, so the design integrates with that provider rather than issuing a competing token."
      },
      {
        type: "subheading",
        text: "Index-based crop and weather insurance"
      },
      {
        type: "paragraph",
        text: "A policy pays a set amount when a measured index, such as rainfall over a grid and period, crosses a threshold. The smart contract holds the trigger and payout schedule from the filed policy, reads the agreed data source through an oracle, calculates what is owed and records it for the insurer, reinsurer and any capital provider. Payment still passes through the insurer's controls. The [federal rainfall index product](https://www.rma.usda.gov/en/Policy-and-Procedure/Insurance-Plans/Pasture-Rangeland-Forage) shows the index model working without a ledger; the ledger adds a shared, checkable calculation between companies. Insurer-side design is covered on our page on [blockchain development for insurance](/industries/blockchain-development-insurance), and data feeds in our guide to [blockchain oracle integration](/process/blockchain-oracle-integration)."
      },
      {
        type: "subheading",
        text: "Grower payments and settlement"
      },
      {
        type: "paragraph",
        text: "Delivery and grading events can trigger a payment instruction to a grower as soon as the agreed evidence is recorded. For perishable produce, federal rules already require payment within 10 days of acceptance unless the parties agree other terms in writing, and livestock buyers must generally pay by the next business day. A ledger shortens disputes over what was delivered and graded; it does not change those rules or remove the buyer's credit risk. Payment can be made by bank transfer or, where both sides accept it, a regulated payment stablecoin."
      },
      {
        type: "subheading",
        text: "Sustainability and carbon claims"
      },
      {
        type: "paragraph",
        text: "Practice records, soil tests and verifier sign-offs can be hashed to the ledger so a buyer's scope 3 or premium-program claim can be traced to evidence. Credits themselves are issued by registries, not token contracts. See the [regenerative agriculture service](/service/blockchain-regenerative-agriculture) for registry rules and our [illustrative carbon credit tokenization case study](/case-studies/case-study-carbon-credit-tokenization); its figures are examples, not client results."
      },
      {
        type: "heading",
        text: "How a Farm Lot Record Moves from Field to Buyer"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a harvest lot of a traceable crop sold through a packer to a food company."
      },
      {
        type: "list",
        items: [
          "Step 1: Register: the farm, its fields or plots (with coordinates or polygons where export rules require them) and any certifications are registered once. Certifiers sign their own credentials.",
          "Step 2: Harvest: the crew or harvest supervisor creates a harvest lot in the farm's app or scale system, offline if needed, with field, crop, date and quantity. A label with the lot code goes on the bin or pallet.",
          "Step 3: Sign and record: when the device syncs, the farm's system signs the event and writes the lot code, event type, time and a hash of the full record to the ledger. Detail stays in the farm's system.",
          "Step 4: Cool and pack: the cooler or packer scans the incoming label, records receipt and links its packed lots to the harvest lots that went into them.",
          "Step 5: Check: the platform checks the event against the farm's certification status and expected volumes, and flags gaps, duplicates or volumes above plausible yield.",
          "Step 6: Sell and settle: the buyer's receipt and grade are recorded, which can trigger the payment instruction and any premium due under the contract.",
          "Step 7: Trace or prove: for a recall, an FDA request, an EUDR statement or a buyer audit, any authorized party follows the lot links and receives the underlying records from their owners."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 2 and 4, where a physical bin meets a digital record. If labels can be swapped or lots typed in later from memory, the ledger records the error faithfully."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: [
          "Layer",
          "On-chain",
          "Off-chain"
        ],
        rows: [
          [
            "Farm and plot identity",
            "Farm and plot identifiers, signing keys' public parts, hash of plot geometry",
            "Owner names, addresses, full field maps and yield history, in the farm's systems"
          ],
          [
            "Lot events",
            "Lot codes, event type and time, links between input and output lots, record hashes",
            "Full key data elements, quantities, scale tickets, packing records"
          ],
          [
            "Certifications",
            "Certifier-signed credential: scope, status, validity dates, hash of the certificate",
            "Audit reports, inspection notes, corrective actions"
          ],
          [
            "Trade and storage",
            "Contract reference, document hashes, delivery and grade events, receipt status and liens",
            "Prices, counterparties' commercial terms, full documents"
          ],
          [
            "Insurance",
            "Policy trigger parameters, index readings used, calculated amounts, payout status",
            "Policyholder details, premiums, bank details, underwriting files"
          ],
          [
            "Payments",
            "Payment instruction references; stablecoin transfers if used",
            "Bank details, invoices, tax and accounting entries"
          ]
        ]
      },
      {
        type: "subheading",
        text: "Why farm data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Yields, input use, field maps and prices are commercially sensitive, and growers are wary of who sees them. Ledger entries are hard to delete, so we write only identifiers, links and hashes, and keep the detail with the party that owns it. Access to the detail is granted per request, such as a recall, an audit or a lender check, and logged."
      },
      {
        type: "subheading",
        text: "Why each party keeps its own master record"
      },
      {
        type: "paragraph",
        text: "The ledger is a shared, checkable index of what each party has signed. The farm, packer, certifier and insurer keep their own systems of record, and corrections are made there first and then signed to the ledger as new entries. This keeps the project from depending on every partner adopting a new system at once."
      },
      {
        type: "heading",
        text: "Data Standards and Field Integration"
      },
      {
        type: "paragraph",
        text: "A farm record that nobody else can read does not help a buyer or a regulator. We use the standards trading partners already exchange: GS1 identifiers such as GTINs and global location numbers, traceability lot codes, and GS1 EPCIS events for what moved, where, when and why. FDA's Food Traceability Rule asks for records that can be provided as an electronic sortable spreadsheet within 24 hours of a request, so we design that export first. EUDR geolocation is exchanged as GeoJSON points or polygons. On the farm side we connect to farm management and grower accounting software, scale-house and packing-line systems, and handheld scanners that work offline. On the buyer side, the ERP and food safety system receive events through APIs rather than a new portal."
      },
      {
        type: "heading",
        text: "Choosing a Platform for an Agriculture Project"
      },
      {
        type: "table",
        headers: [
          "Option",
          "Suits",
          "Watch for"
        ],
        rows: [
          [
            "No blockchain: a shared database or data exchange using GS1 standards",
            "One buyer collecting records from its own growers; any program where all parties already trust one operator",
            "Usually the cheapest and quickest. We cost it beside every ledger option"
          ],
          [
            "Permissioned ledger (for example Hyperledger Fabric)",
            "Traceability, certification and trade records shared by known companies that compete with each other",
            "Needs a governance agreement between members and someone to run nodes; see our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"
          ],
          [
            "Public chain anchoring (hashes on Ethereum or a layer 2 network)",
            "Proof that records existed and were not changed, for consumer-facing provenance or premium claims",
            "Only hashes go public; fees and network choice need a plan for the record's lifetime"
          ],
          [
            "Public network with stablecoins and oracles",
            "Index insurance calculations shared with outside capital; grower payments in stablecoins",
            "Data feed reliability, key management, insurance and payment licensing"
          ],
          [
            "Join an existing industry platform",
            "Grain and oilseed trade documents (Covantis), electronic warehouse receipts (USDA-approved providers)",
            "Integrate rather than build; check membership terms and data rights"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). The capture process and governance matter more than the chain. Whatever platform you choose, plan how records move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your operation."
      },
      {
        type: "subheading",
        text: "FSMA 204: the FDA Food Traceability Rule"
      },
      {
        type: "paragraph",
        text: "The [Food Traceability Rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods) applies to foods on the [Food Traceability List](https://www.fda.gov/food/food-safety-modernization-act-fsma/food-traceability-list), including fresh leafy greens, tomatoes, peppers, cucumbers, herbs, melons, sprouts, tropical tree fruits, shell eggs, soft cheeses and several seafood groups. Farms that grow these foods record key data elements for harvesting, cooling and initial packing, and growers other than egg producers keep a farm map. Records must be available to FDA within 24 hours of a request, with an electronic sortable spreadsheet during an outbreak or recall. The original compliance date was 20 January 2026; FDA proposed moving it to 20 July 2028, and Congress directed FDA not to enforce the rule before that date. Some farms are exempt, and FDA provides an exemption tool. The rule allows paper or electronic records and does not require a blockchain."
      },
      {
        type: "subheading",
        text: "USDA organic: Strengthening Organic Enforcement"
      },
      {
        type: "paragraph",
        text: "The [Strengthening Organic Enforcement rule](https://www.federalregister.gov/documents/2023/01/19/2023-00702/national-organic-program-nop-strengthening-organic-enforcement), published in January 2023 with compliance from 19 March 2024, requires more businesses that handle organic products, such as many brokers and traders, to be certified, requires electronic NOP Import Certificates for organic imports, and adds supply chain traceability and fraud prevention duties. Certification remains with USDA-accredited certifiers. A ledger can make certificate status and lot links easy to check; it does not certify anything."
      },
      {
        type: "subheading",
        text: "Animal disease traceability"
      },
      {
        type: "paragraph",
        text: "USDA APHIS's [electronic identification rule](https://www.federalregister.gov/documents/2024/05/09/2024-09717/use-of-electronic-identification-eartags-as-official-identification-in-cattle-and-bison), effective 5 November 2024, requires official eartags for covered cattle and bison moving interstate, such as sexually intact animals 18 months and older and all dairy cattle, to be visually and electronically readable. State and federal animal health officials hold the official records."
      },
      {
        type: "subheading",
        text: "Crop and weather insurance"
      },
      {
        type: "paragraph",
        text: "Federal crop insurance is sold and serviced by approved insurance providers under the Federal Crop Insurance Corporation, on terms set by USDA's Risk Management Agency. Private index and weather products are insurance under state law and must be issued by a licensed insurer and sold by licensed producers. A smart contract can calculate and record a payout under a filed policy; it cannot be the insurer. Data sources, trigger definitions and basis risk, the gap between the index and the farm's actual loss, need to be explained to buyers."
      },
      {
        type: "subheading",
        text: "Commodity contracts, warehouse receipts and payments"
      },
      {
        type: "paragraph",
        text: "Forward contracts for physical delivery of a nonfinancial commodity are excluded from the swap definition when the parties intend to deliver ([CFTC and SEC, 2012](https://www.federalregister.gov/documents/2012/08/13/2012-18003/further-definition-of-swap-security-based-swap-and-security-based-swap-agreement-mixed-swaps)). A tokenized contract that is cash-settled or traded freely may fall outside that exclusion, so the design needs commodities counsel early. Electronic warehouse receipts for federally licensed warehouses are issued through USDA-approved providers under [7 CFR Part 869](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-VIII/subchapter-B/part-869); state-licensed warehouses follow state law and UCC Article 7. Under PACA, a buyer must pay for produce [within 10 days after acceptance](https://www.ecfr.gov/current/title-7/subtitle-B/chapter-I/subchapter-B/part-46/subpart-A/section-46.2) unless other terms are agreed in writing beforehand, and the Packers and Stockyards Act sets next-business-day payment for most livestock purchases ([USDA AMS](https://www.ams.usda.gov/sites/default/files/media/PromptPaymentFactsheet.pdf)). Payment stablecoins now have a federal framework under the GENIUS Act of July 2025; see our [summary of US stablecoin legislation](/news/us-stablecoin-legislation)."
      },
      {
        type: "subheading",
        text: "EU rules that reach US exporters"
      },
      {
        type: "paragraph",
        text: "The EU Deforestation Regulation applies from 30 December 2026 for large and medium operators and from 30 June 2027 for micro and small operators, after a one-year postponement in Regulation (EU) 2025/2650. Operators must file a due diligence statement with the [geolocation of each plot](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/traceability-and-geolocation-commodities-subject-eudr_en): a point for plots up to four hectares and a polygon for larger plots, except for cattle, where the establishments where animals were kept are given. The Commission has published simplification measures during 2026, so check the current text before building. The regulation does not require a blockchain."
      },
      {
        type: "heading",
        text: "The FIELD Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver agriculture blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: [
          "Stage",
          "What happens",
          "Output",
          "Typical length"
        ],
        rows: [
          [
            "1. Frame the program",
            "Map lots, fields, animals, partners, documents and money flows; list the food safety, organic, export, insurance and payment rules that apply",
            "Farm-to-Buyer Data and Obligations Map",
            "1–3 weeks"
          ],
          [
            "2. Inspect fit and capture",
            "Compare a ledger with a shared database; test how data is captured on farms and at handover points; choose chain or no chain; cost each option",
            "Fit and Architecture Assessment, with a no-build option",
            "2–4 weeks"
          ],
          [
            "3. Engineer the build",
            "Smart contracts, credential and lot registries, offline capture apps, ERP, farm software, scale and packing-line integration, oracles and key management",
            "Tested release and integration test report",
            "8–24 weeks"
          ],
          [
            "4. Launch a pilot",
            "Independent smart contract review; one crop, region or product line with a small group of growers and buyers; mock recall or regulator request",
            "Review report, pilot results and adoption report",
            "One season or 8–16 weeks"
          ],
          [
            "5. Deliver and maintain",
            "Roll out to more growers and partners, train field staff, monitor data quality, update for rule changes",
            "Launch Runbook and data quality reports",
            "Ongoing"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. In agriculture the pilot often has to follow the growing season, so we plan the build backwards from harvest."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: [
          "Project type",
          "Starting from",
          "Typical timeline"
        ],
        rows: [
          [
            "Fit and architecture assessment",
            "$15,000–$30,000",
            "2–4 weeks"
          ],
          [
            "Single smart contract (for example an index insurance payout calculator or delivery-based payment release), including review",
            "$8,000; $25,000–$60,000 for mid-range builds",
            "4–10 weeks"
          ],
          [
            "Ledger features added to an existing farm or grower app",
            "$15,000; $30,000–$60,000 for mid-range builds",
            "6–12 weeks"
          ],
          [
            "Traceability or certification pilot (one crop or product line, a few partners)",
            "$80,000; $150,000–$200,000 for mid-range builds",
            "12–18 weeks, aligned to a season"
          ],
          [
            "Warehouse receipt or commodity token platform",
            "$60,000; $150,000–$250,000 for mid-range builds",
            "16–30 weeks"
          ],
          [
            "Multi-company network with governance",
            "$350,000",
            "36–52 weeks"
          ]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: node hosting and monitoring, oracle and data fees, network fees for any public anchoring, field devices and labels, grower onboarding and annual reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of growers, sites and partners that record events, and who pays for their onboarding",
          "Field capture: offline apps, scanners, scales, sensors and labels",
          "Integrations: farm management, grower accounting, ERP, food safety and lender systems",
          "Regulatory scope: FSMA 204, organic, animal disease traceability, EUDR, insurance or commodity rules",
          "Review depth: smart contract audit, oracle testing, mock recalls and regulator requests"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "One buyer collecting records from its own contracted growers: a shared database or traceability software is simpler, and FSMA 204 does not require more.",
          "A cooperative selling to a single customer that both trust: a shared spreadsheet or portal will do.",
          "Index insurance where one insurer holds the risk and the data: the policy system already calculates payouts.",
          "Grain stored in a federally licensed warehouse where an approved electronic receipt provider already serves your lenders.",
          "Programs where growers will not enter data and no one will pay them to: no technology fixes missing inputs.",
          "Claims you cannot evidence in the field, such as regenerative outcomes without measurement: a ledger would make an unproven claim look certain."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Agriculture Blockchain Vendor"
      },
      {
        type: "table",
        headers: [
          "Question",
          "Typical vendor",
          "Clickmasters"
        ],
        rows: [
          [
            "Where the project starts",
            "A traceability app or token",
            "A farm-to-buyer data and obligations map, with a no-build option"
          ],
          [
            "Data capture",
            "Assumes farmers type entries online",
            "Offline capture, scans at handover points, existing farm software"
          ],
          [
            "Data quality",
            "\"Immutable, so trustworthy\"",
            "Certifier-signed credentials, volume checks, correction entries"
          ],
          [
            "Insurance",
            "\"No claims process\"",
            "Payout calculation under a filed policy, with a licensed insurer and basis risk explained"
          ],
          [
            "Commodity trade",
            "Tokens for every contract",
            "Document and settlement records first; commodities counsel before any tradable token"
          ],
          [
            "Farm data",
            "Sometimes written on-chain",
            "Off-chain, with identifiers and hashes only"
          ],
          [
            "Evidence",
            "Market size forecasts and unsourced savings",
            "Sourced figures; illustrative case studies labelled as such"
          ],
          [
            "Where we are not the right choice",
            "Rarely stated",
            "We do not certify organic or origin, underwrite insurance, license warehouses or give legal advice; we work with the parties who do"
          ]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Agriculture Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for supply chain](/industries/blockchain-development-supply-chain) for multi-tier traceability, DSCSA and UFLPA.",
          "[Regenerative agriculture blockchain](/service/blockchain-regenerative-agriculture) for certification credentials and soil-carbon evidence trails.",
          "[Food and beverage blockchain services](/service/blockchain-development-food-safety) for FSMA 204 records at food brands.",
          "[Blockchain development for insurance](/industries/blockchain-development-insurance) for parametric policies and claims records.",
          "[Commodity tokenization](/service/commodity-tokenization) for custody-backed commodity tokens.",
          "[Smart contract development](/service/smart-contract-development) for payment release and payout logic.",
          "[Illustrative coffee traceability case study](/case-studies/case-study-supply-chain-transparency-coffee): an example scenario, not a verified client result.",
          "[Agriculture blockchain services overview](/service/blockchain-development-agriculture) for a short summary of the same services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does agriculture blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. A single smart contract, such as an index insurance payout calculator, starts from $8,000. A traceability or certification pilot for one crop and a few partners starts from about $80,000, with mid-range pilots at $150,000–$200,000. A multi-company network starts from about $350,000. Hosting, data feeds, field devices and grower onboarding are running costs on top."
      },
      {
        question: "How long does an agriculture blockchain project take?",
        answer: "An assessment takes 2–4 weeks. A pilot typically takes 12–18 weeks of build and then runs through at least part of a growing season, so the start date is usually planned back from harvest. A multi-company network takes 36–52 weeks. These times assume the data map and architecture are agreed first."
      },
      {
        question: "Should we use a permissioned or a public blockchain for farm and food records?",
        answer: "Records shared by known companies, such as lot events, certificates and trade documents, usually suit a permissioned ledger they govern together, because the data is commercially sensitive. Public networks suit hash anchoring for consumer-facing proof and index insurance shared with outside capital. In both cases farm detail stays off-chain, and we also cost a shared database with no chain."
      },
      {
        question: "Does FSMA 204 require blockchain, and what must farms record?",
        answer: "No. The Food Traceability Rule requires key data elements for critical tracking events and records that can be produced to FDA within 24 hours, on paper or electronically. Farms that grow foods on the Food Traceability List record harvesting, cooling and initial packing data, and growers keep a farm map. Compliance is expected from 20 July 2028. A ledger is one way to share these records with packers and buyers, not a requirement."
      },
      {
        question: "How do farmers take part without blockchain knowledge or good connectivity?",
        answer: "Through the tools they already use: a mobile app, a web portal, scale-house software or packing-line labels. Entries are captured offline and sync when there is signal, and the platform signs them behind a normal login, so growers never handle keys or tokens. What matters most is that each entry is captured at a physical handover point, such as a bin scan, rather than typed in later."
      },
      {
        question: "Can blockchain prove a crop is organic?",
        answer: "No. Only a USDA-accredited certifier can certify an organic operation. A ledger can hold the certifier's signed credential, show whether it was valid when a lot was sold and flag sales above what the certified acreage could produce. That makes false claims harder to hide, but inspections, residue testing and the certifier's judgment still decide what is organic."
      },
      {
        question: "Can blockchain help with EU Deforestation Regulation compliance?",
        answer: "It can help carry plot geolocation and lot links from farms and cooperatives to the exporter and EU importer, so the due diligence statement matches the lots shipped. The regulation applies from 30 December 2026 for large and medium operators and requires geolocation of each plot, with polygons for plots over four hectares except for cattle. It does not require a blockchain, and deforestation checks still depend on satellite and land records."
      },
      {
        question: "How does index-based crop insurance on a smart contract work?",
        answer: "The policy defines an index, such as rainfall over a grid and period, and a payout schedule. The smart contract holds those terms, reads the agreed data source through an oracle and calculates the amount owed when the index crosses the trigger. The insurer then pays through its normal controls. The policy must still be issued by a licensed insurer, and buyers should understand basis risk: the index can miss a loss on a specific farm."
      },
      {
        question: "Can smart contracts pay farmers automatically on delivery?",
        answer: "They can issue a payment instruction once the agreed delivery and grading evidence is recorded, which shortens disputes. They do not change payment law: PACA already requires produce buyers to pay within 10 days after acceptance unless other terms are agreed in writing, and livestock buyers generally pay by the next business day. Funds still have to be available, and the buyer's credit risk remains."
      },
      {
        question: "Can grain warehouse receipts be put on a blockchain?",
        answer: "The receipt itself is a document of title. For federally licensed warehouses, electronic receipts are issued and transferred through USDA-approved providers, so a ledger should integrate with that provider and give lenders a shared view of status and liens. For state-licensed warehouses, state law and UCC Article 7 apply. Any token that represents title needs legal review before it is used as collateral or traded."
      },
      {
        question: "Can blockchain help with livestock traceability under the USDA EID rule?",
        answer: "Yes, as a shared movement record between businesses. Since November 2024, official eartags for covered cattle and bison moving interstate must be electronically readable, so tag reads at sale barns, feedlots and packers can be recorded as events. Official animal disease records stay with state and federal animal health officials; the ledger helps private programs and investigations follow animals across owners."
      },
      {
        question: "Who owns farm data recorded on a shared ledger?",
        answer: "The farm, unless its contracts say otherwise. We put only identifiers, lot links and hashes on the ledger and keep yields, field maps, inputs and prices in the farm's own systems. Data-sharing terms set who can request the detail and for what purpose, such as a recall or an audit, and every request is logged. Growers are more willing to take part when those terms are written down before the pilot."
      }
    ],
    cta: {
      title: "Discuss Your Agriculture Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your lots, fields, partners, documents and payment flows and the rules that apply, 2) we compare a ledger with your current systems and a no-chain option, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request an Agriculture Project Assessment"
    }
  },
  {
    id: 10,
    slug: "blockchain-development-education",
    title: "Blockchain Development for Education — Digital Diplomas, Learner Records, Badges, Continuing Education Credits and Research Records",
    excerpt: "Blockchain development for education: verifiable diplomas, transcripts and badges on W3C and Open Badges 3.0 standards, with FERPA-aware design.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "22 min read",
    image: "/assets/education-industry.svg",
    hero: {
      badge: "EDUCATION",
      title: "Blockchain Development for Education: Credentials, Records, Research",
      description: "We design and build credential issuance and verification systems for universities, colleges, school systems, training providers and professional bodies: digital diplomas, transcripts and learner records, badges, continuing education credits and research records. Credentials follow W3C and 1EdTech standards, student records stay in the institution's systems, and FERPA, accessibility and regulator rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Student records stay off-chain",
      "W3C VC 2.0 and Open Badges 3.0",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for education is the design and engineering of systems that let a school, college or professional body issue diplomas, transcripts, badges and credit records as digitally signed credentials, and use a ledger where it helps, for issuer registries, revocation lists or proof that a record existed, so that employers, other schools and licensing boards can check them without calling the registrar."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Education Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that issue or rely on academic and professional credentials: universities and colleges, school districts and state education agencies, training and certification providers, continuing education sponsors, licensing bodies and university research offices. The common problem is a record created by one institution that has to be trusted by people who cannot easily check it with that institution."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: digital credential issuance, continuing education credits and academic IP and research records. All three stay and are expanded below, with corrections. Credentials are now described on the current open standards, W3C Verifiable Credentials 2.0, Open Badges 3.0 and the Comprehensive Learner Record, under which the credential itself is a signed file and a blockchain is optional. The privacy statement is corrected: a hash of student data is still treated as personal data in some jurisdictions. And research timestamps are described for what they prove, which is not patent priority."
      },
      {
        type: "paragraph",
        text: "Employer-side checks, such as background screening and applicant consent, are covered on our page on [blockchain development for HR](/industries/blockchain-development-hr). Government-issued credentials such as licences and IDs are covered on [blockchain development for government](/industries/blockchain-development-government), and general self-sovereign identity on our [blockchain customer identity management](/comparison/blockchain-customer-identity-management) comparison. This page covers the issuer: what an institution signs, how it is checked and how it is withdrawn."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On an education project the first deliverable is not a smart contract. It is a credential and obligations map: which credentials are in scope, who signs each one and with which key, which systems hold the source record, who will verify them and how, and which student privacy, accessibility and regulator rules apply."
      },
      {
        type: "heading",
        text: "The Credential Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most academic records already exist in a student information system, and many institutions already send signed PDFs through a transcript service. A ledger is worth adding only where credentials move between organizations that do not share a system and none of them should control the record alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where signed credentials and a ledger can help"],
        rows: [
          ["Fake and purchased credentials","In Operation Nightingale, announced in January 2023, federal investigators charged people involved in selling more than 7,600 fake nursing diplomas and transcripts tied to accredited Florida nursing schools ([HHS-OIG](https://oig.hhs.gov/newsroom/media-materials/nightingale)). In 2004 GAO found records of 463 federal employees enrolled with three unaccredited schools, and eight agencies reported 28 senior-level employees with such degrees ([GAO-04-771T](https://www.gao.gov/assets/a110920.html))","A credential signed by a key tied to a vetted, accredited issuer, so that a document from an unknown issuer fails the check"],
          ["Slow and patchy verification","SHRM reported in 2017 that only about half of employers verify education ([SHRM](https://www.shrm.org/topics-tools/news/talent-acquisition/verify-degrees-protect-company-resume-fraud)). In HireRight's 2025 survey of more than 1,000 employers, more than three-quarters had found candidate discrepancies during screening in the previous 12 months ([HireRight via Business Wire](https://www.businesswire.com/news/home/20250915364914/en))","A check that takes seconds and needs no phone call, so more employers and schools actually do it"],
          ["Records that do not travel","Learners hold degrees, certificates, badges and work records from many issuers in many formats. California launched the pilot phase of its Career Passport, a state learning and employment record, in June 2026 ([Office of the Governor](https://www.gov.ca.gov/2026/06/17/californias-career-passport-to-connect-qualified-workers-to-employment-with-or-without-a-four-year-degree/))","Credentials in one standard format that the learner holds and shares, whichever system issued them"],
          ["Credit records spread across providers","For physicians, accredited providers report learner credit to ACCME's PARS system on an optional basis, and 17 licensing boards designated or used it as of April 2026 ([ACCME](https://accme.org/newsletter/spring-data-updates/)). Most other continuing education still runs on certificates kept by the professional","Credit records signed by each provider that the professional, the board and the employer can all check"]
        ]
      },
      {
        type: "paragraph",
        text: "None of these figures shows that a blockchain stops credential fraud. In Operation Nightingale the documents came from real, accredited schools, so a valid signature would not have helped. What a signed credential does is remove the easy forgeries and make every check fast and the same. Whether a school deserves to be trusted is still decided by accreditation and regulators."
      },
      {
        type: "heading",
        text: "What Happened to Education Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["MIT digital diplomas","Opt-in digital diplomas issued with Learning Machine using Blockcerts from 2017. Only a transaction proving MIT issued the record goes on the Bitcoin blockchain; the diploma data does not ([MIT News](https://news.mit.edu/2017/mit-debuts-secure-digital-diploma-using-bitcoin-blockchain-technology-1017))","Operating. MIT's registrar still offers free digital diplomas, checked at its own verification site ([MIT Registrar](https://registrar.mit.edu/transcripts-records/diplomas/digital-diplomas))"],
          ["Blockcerts and Hyland Credentials","Blockcerts began as an MIT Media Lab and Learning Machine project in 2016. Hyland acquired Learning Machine in February 2020 and sells the platform as Hyland Credentials ([Hyland](https://www.hyland.com/en/company/newsroom/hyland-acquires-blockchain-credentialing-provider-learning-machine))","Operating. Blockcerts version 3 is based on W3C Verifiable Credentials, and its open-source verifier was last released on 3 December 2026 ([GitHub](https://github.com/blockchain-certificates/cert-verifier-js))"],
          ["Malta education certificates","Ministry for Education pilot with Learning Machine from 2017, extended in February 2019 to all education certificates ([Government of Malta](https://www.gov.mt/en/Government/DOI/Press%20Releases/Pages/2019/February/21/pr190340.aspx))","Operating for school-leaving certificates and some colleges, per the government's service page"],
          ["Singapore OpenCerts","Government platform launched in 2019 for academic certificates. A batch fingerprint is written to an Ethereum smart contract, and the issuer is identified through its own internet domain ([GovTech Singapore](https://www.tech.gov.sg/technews/losing-your-educational-certs-a-thing-of-the-past/))","Operating"],
          ["Digital Credentials Consortium Learner Credential Wallet","Free learner wallet started by an MIT-led group of universities in 2020, using W3C Verifiable Credentials and no blockchain. Stewardship passed to the OpenWallet Foundation in January 2025 ([MIT Open Learning](https://openlearning.mit.edu/news/dcc-transfers-stewardship-learner-credential-wallet-openwallet-foundation))","Transferred; the consortium reported a code freeze in June 2026. Shows the risk of depending on one wallet project"],
          ["European Digital Credentials for Learning","EU format for diplomas and certificates, sealed with an eIDAS electronic seal that carries a legal presumption of authenticity ([Europass](https://europass.europa.eu/en/european-digital-credentials-learning))","Operating. No blockchain required"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: programs that lasted were run or backed by an institution or government that owned the problem, kept student data off the chain and let verifiers check credentials on a familiar web page. The ledger, where there is one, does a narrow job: it proves an issuer signed a batch of records at a point in time. Several large programs work with no blockchain at all."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Education Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. A valid signature on a false credential"
      },
      {
        type: "paragraph",
        text: "A signature proves which key signed a credential. It does not prove that the key belongs to an accredited school, or that the school's records are honest. A diploma mill can sign its own credentials perfectly, a stolen issuer key can sign anything, and in Operation Nightingale the fake diplomas came from real schools. The W3C standard says it plainly: a credential being verifiable \"does not imply the truth of claims\" in it ([W3C](https://www.w3.org/TR/vc-data-model-2.0/)). The fix is outside the code: link each issuer key to an accredited institution in a registry verifiers trust, keep signing keys in hardware with named custodians, and plan how a compromised key is replaced and its credentials re-checked."
      },
      {
        type: "subheading",
        text: "2. Student data written where it cannot be deleted"
      },
      {
        type: "paragraph",
        text: "The live version of this page said a hash of credential data \"cannot be reverse-engineered to reveal personal data\". That is not safe to rely on. Names, student numbers and dates of birth are easy to guess, so an unsalted hash of them can be reversed by trying likely values. The European Data Protection Board's 2026 blockchain guidelines treat even a salted or keyed hash as personal data and advise against putting hashed personal data on a blockchain ([EDPB Guidelines 02/2025, v2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf)). We write no student data to a ledger, not even hashed. The credential lives with the student and the record stays in the institution's systems."
      },
      {
        type: "subheading",
        text: "3. Credentials that outlive the vendor or the chain"
      },
      {
        type: "paragraph",
        text: "A diploma has to verify for decades. Credentials tied to one vendor's portal, a token on a network that later changes, or a wallet project that stops being maintained can become hard to check long before the graduate retires. Verification also depends on things the issuer keeps online, such as its public keys and its revocation list. We design for portability: open standards, keys and status lists the institution controls, verification that still works if any one vendor or network disappears, and a written plan for moving credentials to a new platform."
      },
      {
        type: "heading",
        text: "Use Cases for Schools, Colleges and Credentialing Bodies"
      },
      {
        type: "subheading",
        text: "Diplomas and degree certificates"
      },
      {
        type: "paragraph",
        text: "The registrar issues each graduate a signed digital diploma alongside the paper one, in a standard format the graduate can store in a wallet or share as a link. An employer or another school checks the signature, the issuer and the revocation status in seconds. A ledger, if used, records a batch fingerprint and the issuer's registry entry, not the diploma."
      },
      {
        type: "subheading",
        text: "Transcripts and comprehensive learner records"
      },
      {
        type: "paragraph",
        text: "A transcript can be issued as a signed Comprehensive Learner Record, which can carry courses, grades, competencies and co-curricular achievements in one credential. The 1EdTech CLR 2.0 standard, released in March 2025, is built on W3C Verifiable Credentials and aligned with Open Badges 3.0 ([1EdTech](https://www.1edtech.org/1edtech-article/latest-comprehensive-learner-record-standard-improves-security-portability-and)). Most institutions already send transcripts through an exchange service, so we connect to it rather than replace it."
      },
      {
        type: "subheading",
        text: "Badges, certificates and micro-credentials"
      },
      {
        type: "paragraph",
        text: "Bootcamps, online course providers, continuing education units and employers issue badges for short courses and skills. Open Badges 3.0, final since May 2024, structures each badge as a W3C Verifiable Credential ([1EdTech](https://www.1edtech.org/1edtech-article/new-open-badges-30-standard-provides-enhanced-security-and-mobility/411060)), so the same checks work for a badge and a degree. Badges should not be built as tradable NFTs; a credential belongs to one person."
      },
      {
        type: "subheading",
        text: "Continuing education credits (CPE, CLE, CME)"
      },
      {
        type: "paragraph",
        text: "Accountants, lawyers, physicians, nurses and engineers must earn and report continuing education credits, usually from many providers. Providers can issue each completion as a signed credential with the sponsor, hours and subject that the regulator's certificate rules require, and professionals can share a single portfolio with their board or employer. Boards still set what they accept: NASBA's CPE sponsor rules list required certificate elements, ACCME's PARS takes provider-reported CME, and we found no state bar or accountancy board that requires blockchain credentials."
      },
      {
        type: "subheading",
        text: "Learning and employment records"
      },
      {
        type: "paragraph",
        text: "A learning and employment record combines education, training, licences and work history that the learner holds and shares. States and workforce boards are piloting them, and the US Chamber of Commerce Foundation's T3 network publishes implementation guidance for records issued as verifiable credentials ([US Chamber Foundation](https://uschamberfoundation.org/t3-innovation)). We build the issuing side for schools and training providers and connect it to the wallets and state programs learners use."
      },
      {
        type: "subheading",
        text: "Research data and academic records"
      },
      {
        type: "paragraph",
        text: "A research office can anchor a fingerprint of a dataset, lab notebook or protocol version so that anyone can later check it existed in that form at that time. Trusted timestamps under the RFC 3161 standard or public anchoring with OpenTimestamps both do this. A timestamp does not establish patent priority in the US, where the first inventor to file wins, and a fingerprint alone discloses nothing, so it is no substitute for a patent filing or publication."
      },
      {
        type: "heading",
        text: "How a Digital Diploma Is Issued and Verified"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a graduating class at a university or college."
      },
      {
        type: "list",
        items: [
          "Step 1: Register the issuer: the institution creates its signing keys in hardware, publishes its public keys under its own domain, and is listed in the registries verifiers trust, such as a state or network issuer registry.",
          "Step 2: Confirm the record: the registrar's office confirms degree conferral in the student information system, the same approval that releases the paper diploma.",
          "Step 3: Build and sign: the issuance service builds each credential in a standard format, such as Open Badges 3.0 or a CLR, and signs it with the institution's key. A batch fingerprint may be anchored on a ledger.",
          "Step 4: Deliver: the graduate claims the credential through a secure link into a wallet of their choice, or downloads it as a file, along with the paper diploma.",
          "Step 5: Share: the graduate decides who sees the credential, for example by sharing a link or presenting it to an employer's or another school's system.",
          "Step 6: Verify: the verifier's software checks the signature, the issuer's registry entry and the revocation list, and shows the result on a plain web page.",
          "Step 7: Correct or revoke: if a degree is rescinded or a name changes, the registrar revokes the old credential and issues a new one. The revocation list updates and every later check shows the change."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 7: proving the issuer is who it claims to be, and keeping revocation working for as long as credentials are in use. If either fails, a valid-looking credential can be wrong."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain (if a ledger is used)","Off-chain"],
        rows: [
          ["Issuer identity","Issuer identifier, public keys, registry entry linking the key to an accredited institution","Accreditation evidence, key custody records, the institution's legal details"],
          ["Credentials","Nothing about the student; at most a fingerprint of a batch of credentials","The signed credential, held by the learner; the source record in the student information system"],
          ["Revocation and status","Pointer to the status list, or the list itself where the network supports it","Reasons for revocation, correction history"],
          ["Learner records","Nothing","Grades, transcripts, disciplinary and financial records, identity documents"],
          ["Continuing education","Provider registry entries, course identifiers","Learner names, completions, board reports"],
          ["Research","Fingerprints and times of datasets, notebooks or protocols","The data itself, consent forms, IRB records"]
        ]
      },
      {
        type: "subheading",
        text: "Why student data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Education records are protected by law, and many students are minors. A record on a ledger is hard to delete, and a hash of a name or ID number can be guessed. So we keep every piece of student data, including hashes of it, in the credential the student holds and in the institution's own systems. The ledger carries only what verifiers need to trust the issuer."
      },
      {
        type: "subheading",
        text: "Do you need a blockchain at all?"
      },
      {
        type: "paragraph",
        text: "Often not. A W3C Verifiable Credential is signed by the issuer and can be checked without any ledger, and several large programs, such as the European Digital Credentials for Learning, use none. A ledger earns its place when several institutions need a shared issuer registry that no single member controls, when revocation status must stay available even if an issuer's website goes down, or when a public, independent record that a batch existed at a given time is part of the value. We cost the no-ledger option on every project."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A credential that no verifier can read does not help a graduate. We use the open standards already supported by wallets, transcript services and employers: W3C Verifiable Credentials 2.0 and Bitstring Status List for revocation, both W3C Recommendations since May 2025 ([W3C](https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation)); Open Badges 3.0 and CLR 2.0 from 1EdTech; decentralized identifiers for issuers where a network uses them; and Blockcerts where an institution already issues with it. On the institution side we connect to student information systems such as Banner, PeopleSoft and Workday Student, learning management systems such as Canvas and Moodle, and existing transcript and badge services, so the registrar approves credentials where it already works. Signing keys sit in a hardware security module or a cloud key service; see our guide to [crypto wallet key management](/process/crypto-wallet-key-management) for the custody patterns."
      },
      {
        type: "heading",
        text: "Choosing a Platform for an Education Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: signed verifiable credentials with web-hosted keys and status lists","A single institution issuing diplomas, transcripts or badges that employers check","Usually the cheapest and quickest. Verification depends on the institution keeping its keys and status list online"],
          ["Public chain anchoring (Blockcerts on Bitcoin or Ethereum; a document store contract as in OpenCerts)","Institutions that want an independent, public record that a batch was issued and not changed","Only fingerprints go public; plan network fees and what happens if the chain or method changes"],
          ["Permissioned ledger shared by several institutions (for example Hyperledger Fabric)","A state system, consortium or professional body that needs a shared issuer registry and status service","Needs a governance agreement and someone to run nodes; see our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"],
          ["Join an existing network","Schools in a national or regional program, such as an EU network or a state learning and employment record pilot","Integrate rather than build; check the network's governance, costs and data terms"],
          ["Buy a credential platform (for example Hyland Credentials, Credly or Parchment)","Institutions that want issuance without building software","Check exportability, standard support and what happens to credentials if you leave"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). Issuer vetting, key custody and revocation matter more than the chain. Whatever platform you choose, plan how credentials will be verified if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your institution."
      },
      {
        type: "subheading",
        text: "FERPA and student records"
      },
      {
        type: "paragraph",
        text: "FERPA (34 CFR Part 99) governs education records at schools that receive US Department of Education funds. The institution holds the record, and disclosing personal information from it generally needs the student's written consent unless an exception applies ([34 CFR 99.31](https://www.law.cornell.edu/cfr/text/34/99.31)). Degrees and awards can be designated directory information and disclosed without consent, but only after annual notice and a chance to opt out ([34 CFR 99.37](https://www.law.cornell.edu/cfr/text/34/99.37)). No software is FERPA-compliant in itself. Designs that let the student control sharing and put no student data on a ledger make the institution's obligations easier to meet."
      },
      {
        type: "subheading",
        text: "Student privacy beyond FERPA"
      },
      {
        type: "paragraph",
        text: "For services directed to children under 13, the FTC's amended COPPA rule applies, with a compliance date of 22 April 2026 ([Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)). Many states have their own student data laws; California's Student Online Personal Information Protection Act, for example, bars operators of K-12 services from selling student data or using it for targeted advertising. Vendors handling student data usually sign a data privacy agreement with each district or institution."
      },
      {
        type: "subheading",
        text: "Accessibility of credential portals and wallets"
      },
      {
        type: "paragraph",
        text: "Public colleges, universities and school districts are covered by the Department of Justice's 2024 ADA Title II rule, which requires web content and mobile apps to meet WCAG 2.1 Level AA. An interim final rule in April 2026 moved the compliance dates to 26 April 2027 for entities serving 50,000 or more people and 26 April 2028 for smaller ones ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm)). Claim pages, wallets and verification pages should be built to that standard from the start."
      },
      {
        type: "subheading",
        text: "Continuing education regulators"
      },
      {
        type: "paragraph",
        text: "Professional regulators decide what counts as a valid credit record. NASBA's National Registry of CPE Sponsors lists the elements a CPE certificate of completion must include ([NASBA](https://www.nasbaregistry.org/what-sponsors-need-to-know/elements-required-included-certificate-completion)), state bars set CLE reporting rules, and medical boards set CME rules, some through ACCME's PARS. A signed credential has to carry the same elements as the paper certificate. None of these regulators requires blockchain."
      },
      {
        type: "subheading",
        text: "Research records and intellectual property"
      },
      {
        type: "paragraph",
        text: "For US patent applications filed on or after 16 March 2013, priority goes to the first inventor to file, and the date of invention is not relevant ([USPTO MPEP 2151](https://www.uspto.gov/web/offices/pac/mpep/s2151.html)). A timestamp can support evidence of when a dataset or notebook existed; it does not replace a filing. Research subject to the Common Rule must keep IRB records for at least three years after the research ends ([45 CFR 46.115](https://www.law.cornell.edu/cfr/text/45/46.115)), on paper or electronically."
      },
      {
        type: "subheading",
        text: "EU rules for institutions with EU students or partners"
      },
      {
        type: "paragraph",
        text: "Institutions that process EU residents' data are subject to the GDPR's right to erasure, and the EDPB's 2026 guidelines advise keeping personal data off blockchains (see failure mode 2). EU Member States must offer European Digital Identity Wallets, which can hold diplomas, by 24 December 2026, though many will be late ([Euronews](https://www.euronews.com/my-europe/2026/09/16/eu-digital-wallet-24-of-27-members-will-miss-the-deadline)). If you issue to students who will study or work in the EU, plan for the European credential formats as well as the US ones."
      },
      {
        type: "heading",
        text: "The ISSUE Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver education blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Inventory credentials and obligations","List credentials, issuers, source systems and verifiers; map FERPA, state privacy, accessibility and regulator rules; define who signs what","Credential and Obligations Map","1–3 weeks"],
          ["2. Select standards and architecture","Choose credential standards, key custody and revocation; compare a ledger, signed credentials with no ledger and a bought platform; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Sign and build","Issuance service, student information system and LMS integration, signing with hardware keys, status lists, claim pages, verification page, any smart contracts","Tested release, accessibility report and integration test report","8–20 weeks"],
          ["4. Use in a pilot","Independent security review; one graduating class, program or course catalogue; test verification with real employers or schools","Review report and pilot results","8–16 weeks, timed to a graduation or term"],
          ["5. Expand and maintain","More credential types and issuers, key rotation drills, revocation monitoring, updates when standards change","Operations Runbook and annual review","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework during the build. In education the pilot usually has to meet a graduation date, so we plan the build backwards from it."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Credential issuance added to an existing student or course system","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Single smart contract (for example an issuer registry or batch anchoring contract), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Custom issuance and verification platform pilot (one institution, several credential types)","$80,000; $150,000–$200,000 for mid-range builds","12–20 weeks"],
          ["Multi-institution network with shared registry and governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: hosting and monitoring, key management services, any network fees for anchoring, wallet and verification support, and annual security reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number and types of credentials, issuers and graduating cohorts",
          "Integrations: student information system, LMS, transcript exchange, badge platforms and state programs",
          "Key custody: hardware security modules, signing approvals and rotation",
          "Regulatory scope: FERPA, state student privacy laws, accessibility, professional regulators and any EU formats",
          "Review depth: security review, accessibility testing and verifier testing"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "A single institution issuing credentials that employers check on its website: signed credentials with no ledger are simpler.",
          "Transcripts already sent through a transcript exchange that your receiving schools accept: integrate and add verifiable credentials only where they add something.",
          "Records that must be deleted or changed often, such as disciplinary or financial records: keep them in the institution's systems.",
          "Programs that need students to manage crypto wallets or tokens: most students and employers will not.",
          "Continuing education credits where the board only accepts its own reporting system: report there first.",
          "Research priority claims: file the patent or publish; a timestamp is supporting evidence at most."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Education Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A credential portal or token","A credential and obligations map, with a no-build option"],
          ["Credential format","Sometimes a proprietary format or NFT","W3C VC 2.0, Open Badges 3.0, CLR 2.0 or Blockcerts, exportable"],
          ["Student data","\"Only a hash goes on-chain\"","No student data on-chain, hashed or not"],
          ["Fraud claims","\"Forgery is impossible\"","Issuer vetting, hardware keys and revocation, with limits explained"],
          ["Revocation and correction","Often an afterthought","Designed in step one; status lists the institution controls"],
          ["Vendor exit","Rarely planned","Keys and status lists owned by the institution; written migration plan"],
          ["Accessibility","Sometimes tested","WCAG 2.1 AA for claim, wallet and verification pages"],
          ["Where we are not the right choice","Rarely stated","We do not accredit institutions, certify continuing education or give legal advice; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Education Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for HR](/industries/blockchain-development-hr) for employer-side credential checks and hiring workflows.",
          "[Blockchain development for government](/industries/blockchain-development-government) for licences, IDs and public-sector records.",
          "[Blockchain customer identity management](/comparison/blockchain-customer-identity-management) for self-sovereign identity and verifiable credential patterns.",
          "[Smart contract development](/service/smart-contract-development) for issuer registries and anchoring contracts.",
          "[Crypto wallet development](/service/crypto-wallet-development) for learner wallet apps.",
          "[Blockchain architecture design](/process/blockchain-architecture-design) for platform and governance choices.",
          "[Blockchain development for healthcare](/industries/blockchain-development-healthcare) for provider credentialing and clinical records.",
          "[Education blockchain services overview](/service/blockchain-development-education) for a short summary of the same services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does education blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Adding credential issuance to an existing student or course system starts from $15,000. A custom issuance and verification pilot for one institution starts from about $80,000, with mid-range pilots at $150,000–$200,000. A multi-institution network with a shared registry starts from about $350,000. Hosting, key management and annual reviews are running costs on top."
      },
      {
        question: "How long does an education blockchain project take?",
        answer: "An assessment takes 2–4 weeks. A pilot typically takes 12–20 weeks of build and is timed to a graduation or the end of a term, so the start date is planned back from that. A multi-institution network takes 36–52 weeks. These times assume the credential map and architecture are agreed first."
      },
      {
        question: "Do we need a blockchain to issue verifiable digital diplomas?",
        answer: "Not always. A W3C Verifiable Credential is signed by the institution and can be checked without a ledger. A blockchain helps when several institutions share an issuer registry, when revocation must stay available independently of one website, or when a public record that a batch was issued at a given time adds value. We cost both options."
      },
      {
        question: "How does an employer verify a blockchain diploma?",
        answer: "The graduate shares the credential as a link or file. The employer's browser or screening software checks the institution's signature, confirms the issuer is listed in a registry it trusts, and checks the revocation list. The result shows in seconds without a phone call to the registrar. The employer still decides which issuers it trusts."
      },
      {
        question: "Does student data go on the blockchain?",
        answer: "No. We write no student data to a ledger, not even a hash, because names and ID numbers can be guessed from unsalted hashes and European regulators treat even salted hashes as personal data. The credential is held by the student, and the source record stays in the institution's systems. The ledger, if used, holds issuer keys, registry entries, status list pointers or batch fingerprints."
      },
      {
        question: "Is a blockchain credential system FERPA-compliant?",
        answer: "No system is FERPA-compliant in itself; FERPA governs how the institution discloses education records. A design that puts no student data on a ledger, lets the student control sharing and discloses degrees only as permitted directory information or with consent supports the institution's obligations. Your counsel and registrar decide how FERPA applies."
      },
      {
        question: "How do you revoke or correct a credential on an immutable ledger?",
        answer: "The credential itself is not on the ledger. Each credential points to a status list that the institution publishes and can update, using the W3C Bitstring Status List standard. To revoke, the registrar flips the credential's status; to correct a name or record, it revokes the old credential and issues a new one. Every later check shows the current status."
      },
      {
        question: "What is the difference between Open Badges 3.0, CLR 2.0 and W3C Verifiable Credentials?",
        answer: "W3C Verifiable Credentials 2.0 is the general data model for signed, checkable claims. Open Badges 3.0, from 1EdTech, uses that model for a single achievement such as a badge, certificate or diploma. CLR 2.0 bundles many achievements, such as a full transcript with courses and competencies, into one credential. All three can be checked with the same software."
      },
      {
        question: "Can blockchain prevent diploma mills and fake degrees?",
        answer: "It can stop forged copies of a real school's credentials, because a forger does not have the school's key. It cannot stop a diploma mill from signing its own credentials, or a real school from issuing a fraudulent one. Verifiers must check that the issuer is accredited, for example against the US Department of Education's accreditation database or a registry they trust."
      },
      {
        question: "Can continuing education credits be tracked on a blockchain?",
        answer: "Yes, as signed credentials from each provider that professionals collect in one portfolio and share with boards and employers. Each credential must carry what the regulator requires, such as sponsor ID, hours and field of study. Boards still decide what they accept: many take certificates or their own reporting system, and none we found requires blockchain."
      },
      {
        question: "Can a blockchain timestamp protect academic research or establish patent priority?",
        answer: "A timestamp can prove a dataset, notebook or protocol existed in a given form at a given time, which helps research integrity and disputes about who had what. It does not establish US patent priority, which goes to the first inventor to file. File or publish to protect an invention; use timestamps as supporting evidence."
      },
      {
        question: "What happens to our credentials if the vendor or blockchain network shuts down?",
        answer: "If the credentials follow open standards and the institution controls its keys and status lists, they keep working: verifiers check signatures and status without the vendor. We avoid designs that depend on one vendor's portal or one network, and we document how to move issuance and verification to another provider."
      }
    ],
    cta: {
      title: "Discuss Your Education Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your credentials, issuers, source systems and verifiers and the rules that apply, 2) we compare signed credentials with no ledger, a ledger and a bought platform, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request an Education Project Assessment"
    }
  },
  {
    id: 11,
    slug: "blockchain-development-media",
    title: "Blockchain Development for Media and Entertainment — Royalty Splits, Rights Records, Content Provenance, Fan Access and Ticketing",
    excerpt: "Blockchain development for media and entertainment: royalty splits on DDEX and ISRC data, rights records, C2PA provenance, fan access and ticketing.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "23 min read",
    image: "/assets/media-industry.svg",
    hero: {
      badge: "MEDIA & ENTERTAINMENT",
      title: "Blockchain Development for Media & Entertainment: Royalties and Rights",
      description: "We design and build royalty, rights and fan systems for labels, publishers, distributors, studios, streaming and live event companies: royalty splits and payouts, rights and licence records, content provenance, fan access passes and ticketing. Rates, usage and fan data stay in each company's systems, and copyright, securities, ticketing, payment and tax rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "DDEX, ISRC and ISWC data first",
      "Securities and ticketing rules mapped",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for media and entertainment is the design and engineering of shared ledgers, smart contracts and integrations that record who owns and shares in a song, film or show, which licences apply, how revenue is split and paid, and whether a file, ticket or fan pass is authentic, so that labels, publishers, studios, artists and platforms can each check the same record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Media and Entertainment Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that create, own, license, distribute or sell access to music, film, television, games, news and live events. The common problem is money and rights that pass through many hands: a stream earns revenue that is split between a label, artists, a publisher, songwriters and producers, each with their own systems and statements."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: automated royalty distribution, an IP rights registry and direct fan monetization through NFTs. All three stay and are expanded below, with corrections. Royalty splits are shown where they fit alongside The MLC, performing rights organizations and SoundExchange, which a smart contract cannot replace. The rights registry is described as evidence that supports a Copyright Office registration, not a substitute for one. And fan tokens are described with the securities and ticketing rules that now apply to them."
      },
      {
        type: "paragraph",
        text: "Generic NFT development is covered on our [NFT development company](/service/nft-development-company) page, and resale royalties on NFT marketplaces in our guide to [NFT royalty mechanics](/process/nft-royalty-mechanics). Game assets are covered on [blockchain development for gaming](/industries/blockchain-development-gaming). This page covers the media business: rights, royalties, provenance, fans and events."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a media project the first deliverable is not a smart contract. It is a rights and revenue map: which works, recordings and titles are in scope, which identifiers and agreements define who owns what, where revenue arrives and on what schedule, who must be paid and reported to, and which copyright, securities, ticketing, payment and tax rules apply."
      },
      {
        type: "heading",
        text: "The Media Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most rights and royalty data already lives in royalty accounting systems, distributor portals and collecting society databases. A ledger is worth adding only where several organizations must rely on the same split, licence or provenance record and none of them should control it alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where a ledger can help"],
        rows: [
          ["Royalties that cannot be matched to owners","In February 2021 streaming services transferred $424 million of historical unmatched mechanical royalties to The MLC, since adjusted to about $397 million; about 59% had been distributed by May 2026 ([The MLC](https://www.themlc.com/historical-royalties); [May 2026 update](https://pages.themlc.com/may-2026-historical-royalties-update))","A shared, signed record of who owns which share of a work or recording, linked to its ISRC and ISWC, that publishers, labels and administrators all check"],
          ["Slow, layered payments","The MLC pays mechanical royalties monthly, about 75 days after the end of each usage month ([The MLC](https://www.themlc.com/blanket-payments)). ASCAP pays US performance royalties to writers about three quarters after the performance quarter ([ASCAP](https://www.ascap.com/help/royalties-and-payment/payment/payment)). Label and distributor payouts follow each contract","Splits that pay out within minutes of revenue reaching the contract, with a statement every party can check"],
          ["Content whose origin cannot be shown","EU AI Act transparency duties for AI-generated content have applied since 2 August 2026, and California's AI Transparency Act became operative the same day ([Morgan Lewis](https://www.morganlewis.com/pubs/2026/08/new-california-ai-disclosure-rules-become-operative))","Signed provenance records for original footage, photos and audio, alongside C2PA Content Credentials"],
          ["Ticket fees, bots and resale","The FTC's rule requiring all-in prices for live-event tickets took effect on 12 May 2025 ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-01-10/html/2024-30293.htm)). In April 2026 a jury found that Live Nation and Ticketmaster had illegally monopolized ticketing markets ([Axios](https://www.axios.com/2026/04/15/live-nation-ticketmaster-lose-antitrust-case))","Tickets with transfer and resale rules written into the ticket, and a shared record of who holds each one"]
        ]
      },
      {
        type: "paragraph",
        text: "The money involved is large. US recorded music earned a record $11.5 billion at wholesale in 2025, 82% of it from streaming ([RIAA](https://www.riaa.com/reports/2025-year-end-music-industry-revenue-report/)). None of these figures shows that a blockchain fixes rights data or ticketing. Unmatched royalties are mainly a data problem, and a ledger only helps if the people who own the data sign it."
      },
      {
        type: "heading",
        text: "What Happened to Media Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["The MLC","The mechanical licensing collective created by the Music Modernization Act, issuing a blanket licence to streaming services since 1 January 2021 ([US Copyright Office](https://www.copyright.gov/music-modernization/))","Operating, with no blockchain. The Copyright Office continued its designation in June 2026 ([Copyright Office](https://copyright.gov/newsnet/2026/1087.html)). Any royalty system for US streaming must work with it"],
          ["Audius","Decentralized music streaming service launched on its own token","Relaunched as the Open Audio Protocol in October 2025 and still operating ([Audius](https://blog.audius.co/posts/openaudioprotocol))"],
          ["Royal and Sound.xyz","Royal sold tokens carrying a share of song royalties; Sound.xyz sold music NFTs to fans","Royal reportedly wound down its marketplace in 2024. Sound.xyz moved to maintenance mode, with new uploads stopped ([Sound](https://sound.mirror.xyz/oSH1U7V5AEdS7wyIdR6wTRUhX-kgCFVbxDEcIc6-CQY))"],
          ["Paramount and Recur","Star Trek digital collectibles sold through the Recur platform in April 2022","Recur shut down in August 2023 ([Fortune](https://fortune.com/2023/08/24/recur-nft-startup-closing/)), leaving brands to support collectibles on a platform that no longer existed"],
          ["Ticketmaster token-gated sales","Presale access for holders of a band's NFT collection, launched in March 2023; about 1,000 tickets were bought this way at launch ([Decrypt](https://decrypt.co/124607/ticketmaster-debuts-nft-gated-ticket-sales-starting-avenged-sevenfold))","Offered as a feature for artists; the ticket itself stayed in Ticketmaster's system"],
          ["GET Protocol, now OPEN Ticketing","Tickets issued on a public blockchain through partner ticketing companies, with the fan seeing a normal app","Rebranded in 2024; about 5 million tickets reported issued since 2016 ([The Cryptonomist](https://en.cryptonomist.ch/2024/03/27/228019/))"],
          ["C2PA Content Credentials","Open standard for signed provenance data attached to images, video and audio, backed by Adobe, Google, the BBC and others","Operating, with no blockchain required. Version 2.3 was released in early 2026, and Google's Pixel 10 adds credentials in its camera ([C2PA](https://c2pa.org/the-c2pa-launches-content-credentials-2-3-and-celebrates-5-years-of-impact-across-the-digital-ecosystem/); [Google](https://security.googleblog.com/2025/09/pixel-android-trusted-images-c2pa-content-credentials.html))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: what lasted used the ledger as plumbing behind a familiar product, such as a ticket app or a presale code, and worked with the existing rights bodies. Speculative fan tokens and royalty marketplaces mostly closed. The largest provenance standard in use needs no blockchain at all."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Media Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Paying out fast on wrong rights data"
      },
      {
        type: "paragraph",
        text: "A smart contract pays exactly the split it is given. If a songwriter is missing from the split sheet, two publishers claim the same share, or a recording is linked to the wrong work, the contract pays the wrong people quickly and permanently. Most royalty disputes start with metadata, not payment speed. The fix is outside the code: build the split from registered identifiers (ISRC, ISWC, IPI), have each rights holder sign their share, hold payment where claims conflict, and keep a governed way to correct a split."
      },
      {
        type: "subheading",
        text: "2. Selling a security by accident"
      },
      {
        type: "paragraph",
        text: "The SEC settled with Impact Theory in August 2023 and Stoner Cats 2 in September 2023 over NFTs it treated as investment contracts, in the second case citing a 2.5% royalty on resales ([SEC](https://www.sec.gov/news/press-release/2023-163); [SEC](https://www.sec.gov/news/press-release/2023-178)). The SEC's March 2026 interpretive release places digital collectibles, including NFTs, outside the definition of securities in themselves, but a collectible can still be sold as part of an investment contract ([SEC](https://www.sec.gov/newsroom/press-releases/2026-30-sec-clarifies-application-federal-securities-laws-crypto-assets)). A token that gives fans a share of royalties is a security and needs a registration or exemption, such as Regulation Crowdfunding or Regulation A. Marketing that promises fans a return can turn a collectible into one too."
      },
      {
        type: "subheading",
        text: "3. Building on a platform that disappears"
      },
      {
        type: "paragraph",
        text: "Recur's shutdown left Star Trek collectibles without their platform, music NFT marketplaces wound down, and NFT resale royalties became optional on most marketplaces, which is covered in our guide to [NFT royalty mechanics](/process/nft-royalty-mechanics). A fan pass or collectible is a promise to fans that has to outlive the vendor. We design for portability: open token standards, media stored where it will stay available (see [IPFS vs Arweave vs on-chain storage](/comparison/ipfs-vs-arweave-vs-on-chain-nft)), contracts the rights owner controls, and a written plan for honoring passes if a platform closes."
      },
      {
        type: "heading",
        text: "Use Cases for Labels, Publishers, Studios and Event Companies"
      },
      {
        type: "subheading",
        text: "Royalty splits and payouts for music"
      },
      {
        type: "paragraph",
        text: "When revenue arrives from a distributor, The MLC, a performing rights organization or a direct licence, a smart contract splits it according to a signed split sheet and pays each party, in dollars through a bank or in a regulated stablecoin, with a statement that shows the source, the period and each share. It speeds up the last step, from the label or publisher to artists, writers and producers. It does not speed up the services' own reporting cycles, and statutory mechanicals for US streaming still flow through The MLC."
      },
      {
        type: "subheading",
        text: "Rights and ownership records"
      },
      {
        type: "paragraph",
        text: "A shared record of who owns or administers each work and recording, signed by the owners and linked to their identifiers, reduces conflicting claims between publishers, labels and administrators and can be checked before a catalogue sale or licence. It supports a Copyright Office registration; it does not replace one. In their March 2024 joint report on NFTs, the Copyright Office and USPTO concluded that adding blockchain to their registration systems was not necessary or advisable at that time ([US Copyright Office](https://copyright.gov/newsnet/2024/1040.html))."
      },
      {
        type: "subheading",
        text: "Content provenance and authenticity"
      },
      {
        type: "paragraph",
        text: "Newsrooms, photo agencies, studios and labels can sign original content at capture or export with C2PA Content Credentials, and anchor a fingerprint of the credential or of a master file on a ledger where an independent record helps. This lets platforms and audiences check that a clip came from the claimed source and was not altered, and helps meet AI labelling rules for synthetic content. A ledger adds an independent timestamp; it does not detect deepfakes on its own."
      },
      {
        type: "subheading",
        text: "Film, TV and publishing participations"
      },
      {
        type: "paragraph",
        text: "Producers, talent and investors in a film or series are paid from revenue waterfalls defined in contracts. A shared ledger can record each distribution statement and the resulting participation payments so that every party sees the same numbers, which reduces audit disputes. Participation rights offered to the public are securities and need a registration or exemption."
      },
      {
        type: "subheading",
        text: "Fan access passes and digital collectibles"
      },
      {
        type: "paragraph",
        text: "Artists, studios and sports and media brands issue passes that unlock presales, members-only content or experiences, and collectibles tied to a release or event. Fans should not need to understand crypto: wallets can be created behind a normal login. Passes should promise access, not returns. For build detail, see our [NFT development company](/service/nft-development-company) page."
      },
      {
        type: "subheading",
        text: "Event ticketing"
      },
      {
        type: "paragraph",
        text: "Tickets issued as tokens can carry transfer rules, resale price caps where state law requires them, and royalties to the organizer on resale, with a record of who holds each ticket. They must still show all-in prices under the FTC fee rule and follow state resale laws. Our [illustrative NFT ticketing case study](/case-studies/case-study-nft-ticketing-music-festival) shows an example scenario, not a verified client result."
      },
      {
        type: "subheading",
        text: "Licensing, including sync and sampling"
      },
      {
        type: "paragraph",
        text: "Pre-agreed licence terms, such as a library's standard sync rates, can be encoded so that a licensee pays and receives a signed licence record at once. Sampling is different: a sample can need licences from both the owner of the recording and the owner of the song, and there is no compulsory licence for it ([US Copyright Office](https://copyright.gov/music-modernization/educational-materials/Sampling-Interpolations-Beat-Stores-and-More-An-Introduction-for-Musicians-Using-Preexisting.pdf)). A smart contract can pay a sample royalty only after both owners have agreed the terms."
      },
      {
        type: "heading",
        text: "How a Royalty Payment Moves from Stream to Split"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a label or publisher paying artists, writers and producers."
      },
      {
        type: "list",
        items: [
          "Step 1: Register: each recording and work is registered with its ISRC or ISWC, and every rights holder signs their share of the split sheet. Conflicting claims are flagged before any money moves.",
          "Step 2: Receive: a distributor, The MLC, a performing rights organization or a licensee pays the label or publisher on its own schedule, with a usage and revenue statement, often in DDEX format.",
          "Step 3: Match: the platform matches each statement line to registered recordings and works, and holds unmatched or disputed lines.",
          "Step 4: Record: the matched revenue, its source and period, and a fingerprint of the statement are recorded on the ledger.",
          "Step 5: Split: the smart contract calculates each party's share, applying any recoupment or advance rules agreed in the contracts.",
          "Step 6: Pay: each party is paid by bank transfer or regulated stablecoin, and tax reporting data is produced for the year-end forms.",
          "Step 7: Report and audit: every party sees a statement linked to the same ledger entries, and auditors can trace any payment back to its source."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 3: getting complete, signed split data and matching usage to it. If either is wrong, the contract pays the wrong people quickly."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Works and recordings","Identifiers (ISRC, ISWC), hash of registration data, rights holder keys","Audio, artwork, full metadata, lyrics, registration certificates"],
          ["Splits and agreements","Signed split percentages, version history, hash of the agreement","Full contracts, advances and recoupment terms, personal details"],
          ["Usage and revenue","Statement fingerprints, period, source and total per work","Line-level usage data from services, which is licensed and confidential"],
          ["Payouts","Calculated shares, payment references; stablecoin transfers if used","Bank details, tax IDs, 1099 data"],
          ["Fan passes and tickets","Token ownership, transfer rules, event and access status","Fan identity, contact details, payment card data, seat maps"],
          ["Provenance","Fingerprints of masters or Content Credentials, signer and time","The content itself, edit history, source files"]
        ]
      },
      {
        type: "subheading",
        text: "Why commercial and personal data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Royalty rates, advances, usage data and fan details are confidential, and some are licensed under terms that forbid publication. Ledger entries are hard to delete, so we write only identifiers, signed splits, fingerprints and totals, and keep the detail with the party that owns it."
      },
      {
        type: "subheading",
        text: "Why each party keeps its own royalty system"
      },
      {
        type: "paragraph",
        text: "Labels, publishers and administrators keep their royalty accounting systems as the master record. The ledger is a shared, checkable layer on top: corrections are made in the source system and signed to the ledger as new entries. This keeps the project from depending on every partner changing systems at once."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A royalty record that no one else can read does not help a songwriter or an auditor. We use the identifiers and message standards the industry already exchanges: ISRC for recordings, ISWC for musical works, ISNI and IPI for creators and rights holders, and DDEX messages for release delivery (ERN), sales and usage reporting (DSR) and musical work right shares (MWN). For provenance we use C2PA Content Credentials. On the business side we connect to royalty accounting and rights management systems, distributor and collecting society statements, ticketing and CRM systems, and payment providers, so finance teams keep working where they already do. Data feeds from outside the ledger, such as usage statements, come in through [blockchain oracle integration](/process/blockchain-oracle-integration)."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Media Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: a shared royalty or rights database with signed statements","A label or publisher paying its own artists and writers","Usually the cheapest and quickest. We cost it beside every ledger option"],
          ["Permissioned ledger shared by rights holders (for example Hyperledger Fabric)","Splits and rights records shared by competing publishers, labels and administrators","Needs a governance agreement between members and someone to run nodes"],
          ["Public chain with stablecoin payouts","Payments to many artists, writers or creators in different countries","Wallet set-up for payees, regulated stablecoin choice, tax reporting"],
          ["Public chain or layer 2 for fan passes and tickets","Fan access, collectibles and tickets that fans hold and transfer","Fees, wallet experience, storage of media, securities and ticketing rules"],
          ["C2PA Content Credentials, with optional anchoring","Newsrooms, photo agencies and studios proving origin","Signing keys and certificates matter more than any chain"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). The rights data and the legal structure matter more than the chain. Whatever platform you choose, plan how records and tokens move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your business."
      },
      {
        type: "subheading",
        text: "Copyright registration and music licensing"
      },
      {
        type: "paragraph",
        text: "For a US work, registration with the Copyright Office is generally required before suing for infringement ([17 U.S.C. 411](https://www.law.cornell.edu/uscode/text/17/411)), and statutory damages and attorney's fees are usually unavailable for infringement that began before registration ([17 U.S.C. 412](https://www.law.cornell.edu/uscode/text/17/412)). A ledger record is evidence, not registration. Interactive streaming services get mechanical licences through The MLC's blanket licence or direct deals; the current statutory headline rate rises to 15.35% of service revenue in 2027, and the Copyright Royalty Board opened the proceeding for 2028–2032 rates in December 2025 ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2025-12-31/html/2025-24044.htm)). Performance royalties flow through ASCAP, BMI, SESAC and GMR, and digital radio royalties through SoundExchange."
      },
      {
        type: "subheading",
        text: "Securities law for fan tokens and royalty shares"
      },
      {
        type: "paragraph",
        text: "NFTs sold as collectibles are not securities in themselves under the SEC's March 2026 release, but royalty shares and tokens marketed with a promise of profit are. Offerings of royalty interests use exemptions such as Regulation Crowdfunding (up to $5 million in 12 months) or Regulation A Tier 2 (up to $75 million in 12 months) ([SEC](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/regulation-guidance-issuers)). Have securities counsel review any token that carries revenue, resale royalties shared with holders, or investment-style marketing."
      },
      {
        type: "subheading",
        text: "Ticketing rules"
      },
      {
        type: "paragraph",
        text: "The FTC's Rule on Unfair or Deceptive Fees requires the total price of live-event tickets, including mandatory fees, to be shown up front from 12 May 2025. The BOTS Act bars circumventing ticket purchase limits, and an Executive Order of March 2025 directed the FTC to enforce it. States add their own rules: Vermont capped resale at 110% of face value in May 2026, and several states require that tickets be transferable. Token tickets must follow the rules of every state where the event takes place."
      },
      {
        type: "subheading",
        text: "Payments, stablecoins and tax reporting"
      },
      {
        type: "paragraph",
        text: "Payment stablecoins have a federal framework under the GENIUS Act of July 2025, which takes effect by 18 January 2027 at the latest; see our [summary of US stablecoin legislation](/news/us-stablecoin-legislation). Royalty payments are reported to the IRS on Form 1099-MISC, and brokers report digital asset sales on Form 1099-DA from 2025 ([IRS](https://www.irs.gov/instructions/i1099da)). A payout system has to collect tax forms and produce year-end reporting whichever way it pays."
      },
      {
        type: "subheading",
        text: "AI labelling and content provenance"
      },
      {
        type: "paragraph",
        text: "EU AI Act transparency duties for AI-generated and manipulated content have applied since 2 August 2026, with extra time to 2 December 2026 for machine-readable marking by some systems already on the market. California's AI Transparency Act requires large generative AI providers to embed disclosures and offer a free detection tool from 2 August 2026, with duties for large online platforms from 2027. Media companies that publish or distribute such content should plan for provenance data now."
      },
      {
        type: "subheading",
        text: "Children and fans under 13"
      },
      {
        type: "paragraph",
        text: "Fan apps directed to children under 13, or that knowingly collect their data, must follow the FTC's amended COPPA rule, with compliance required from 22 April 2026 ([Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)). Most token and wallet features should be restricted to adults."
      },
      {
        type: "heading",
        text: "The SCORE Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver media blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Scope rights and revenue","Map works, recordings and titles, identifiers, agreements, revenue sources and payees; list copyright, securities, ticketing, payment and tax rules","Rights and Revenue Map","1–3 weeks"],
          ["2. Choose standards and architecture","Compare a ledger with a shared database; choose identifiers, DDEX messages, chain or no chain and payout method; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Onboard rights holders and build","Smart contracts, split and rights registries, statement matching, royalty system and payment integration, fan wallets or ticketing, key management","Tested release and integration test report","8–24 weeks"],
          ["4. Run a pilot","Independent smart contract review; one catalogue, release, tour or event; parallel run against the existing royalty statements","Review report and pilot results","8–16 weeks, aligned to a release or event"],
          ["5. Expand and maintain","More catalogues, partners and payees; monitoring; updates for rate decisions and rule changes","Operations Runbook and quarterly reconciliation reports","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework during the build. For royalty systems we run the new statements in parallel with the old ones for at least one cycle before switching."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Single smart contract (for example a royalty split or ticket contract), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Fan passes or ticketing added to an existing app","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Royalty split and payout platform pilot (one catalogue or label)","$80,000; $150,000–$200,000 for mid-range builds","12–20 weeks"],
          ["Custom NFT marketplace for a media brand","$90,000; $150,000–$200,000 for mid-range builds","16–24 weeks"],
          ["Multi-company rights network with governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: hosting and monitoring, network fees, media storage, payment and stablecoin fees, tax form handling and annual reviews. See the [NFT development cost guide](/cost/nft-development-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of works, recordings and titles, rights holders and payees",
          "Data clean-up: missing identifiers, conflicting claims and split sheets",
          "Integrations: royalty accounting, distributor and society statements, ticketing, CRM and payments",
          "Regulatory scope: securities review, ticketing laws by state, stablecoin and tax reporting",
          "Review depth: smart contract audit, parallel statement runs and load testing for on-sales"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "A label or publisher paying its own artists and writers from one royalty system: better statements and faster payment runs are simpler.",
          "Royalties that must flow through The MLC, a performing rights organization or SoundExchange: work with them; a contract cannot collect in their place.",
          "Proving ownership in a dispute: register the work with the Copyright Office; a ledger entry is supporting evidence at most.",
          "Fan tokens whose main appeal is that they may rise in value: that is a securities offering, not a fan product.",
          "Provenance where C2PA Content Credentials already meet your needs: add a ledger only if an independent public record adds something.",
          "Ticketing where your primary seller controls the inventory and will not integrate: a token ticket nobody can scan at the door does not help."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Media Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","An NFT drop or token","A rights and revenue map, with a no-build option"],
          ["Rights data","Assumed correct","Built from ISRC, ISWC and IPI, signed by each rights holder, with dispute holds"],
          ["Collecting societies","\"Cut out the middlemen\"","Integrate with The MLC, PROs and SoundExchange, which law and contracts require"],
          ["Ownership claims","\"Prove ownership on-chain\"","Ledger as evidence; Copyright Office registration for legal rights"],
          ["Fan tokens","Promised as investments","Access and collectibles; securities counsel for anything with revenue"],
          ["Ticketing","Resale royalties first","All-in pricing, state resale rules and door scanning first"],
          ["Evidence","Unsourced market sizes","Sourced, dated figures; illustrative case studies labelled as such"],
          ["Where we are not the right choice","Rarely stated","We do not register copyrights, act as a collecting society, give legal or tax advice or run ticket sales; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Media Teams"
      },
      {
        type: "list",
        items: [
          "[NFT development company](/service/nft-development-company) for fan passes, collectibles and ticket contracts.",
          "[NFT royalty enforcement architecture](/service/nft-royalty-enforcement-architecture) for resale royalty options on marketplaces.",
          "[Asset tokenization platform](/service/asset-tokenization-platform) for royalty interests offered under a securities exemption.",
          "[Smart contract development](/service/smart-contract-development) for split and payout logic.",
          "[Crypto wallet development](/service/crypto-wallet-development) for fan and payee wallets.",
          "[Blockchain development for gaming](/industries/blockchain-development-gaming) for in-game assets.",
          "[Blockchain for media rights and royalties](/comparison/blockchain-media-entertainment) for a short comparison of music and film use cases.",
          "[Media blockchain services overview](/service/blockchain-development-media) for a short summary of the same services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does media blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. A single smart contract, such as a royalty split or ticket contract, starts from $8,000. A royalty split and payout pilot for one catalogue starts from about $80,000, with mid-range pilots at $150,000–$200,000. A custom NFT marketplace for a media brand starts from about $90,000. Hosting, network fees and payment costs are running costs on top."
      },
      {
        question: "How long does a media blockchain project take?",
        answer: "An assessment takes 2–4 weeks. A royalty pilot typically takes 12–20 weeks of build, followed by at least one statement cycle run in parallel with the existing system. A custom marketplace takes 16–24 weeks, and a multi-company rights network 36–52 weeks. These times assume the rights and revenue map is agreed first."
      },
      {
        question: "Should we use a public or a permissioned blockchain for royalties and rights?",
        answer: "Rights records and splits shared by competing publishers, labels and administrators usually suit a permissioned ledger they govern together, because rates and usage data are confidential. Public networks suit fan passes, tickets and stablecoin payouts to many payees. In both cases commercial and personal data stays off-chain, and we also cost a shared database with no chain."
      },
      {
        question: "How does blockchain royalty distribution work with multiple rights holders?",
        answer: "Each rights holder signs their share of a split sheet linked to the recording's ISRC or the work's ISWC. When revenue reaches the contract, it calculates each share and pays it by bank transfer or regulated stablecoin, with a statement every party can check. The split can be set up so that changes need the agreed signers, with a governed path for corrections and court orders."
      },
      {
        question: "Can blockchain pay artists in minutes instead of months?",
        answer: "Only for the last step. A contract can pay within minutes once revenue reaches it, but streaming services, The MLC, performing rights organizations and distributors still pay on their own schedules, from monthly to quarterly or longer. Blockchain shortens the time from the label or publisher to artists, writers and producers, and makes each payment traceable."
      },
      {
        question: "Can blockchain replace The MLC, ASCAP, BMI or SoundExchange?",
        answer: "No. US interactive streaming services get statutory mechanical licences through The MLC's blanket licence or direct deals, and performance and digital radio royalties are collected by performing rights organizations and SoundExchange. A ledger can sit on the receiving side, splitting and tracing what those bodies pay, and can help keep the rights data sent to them consistent."
      },
      {
        question: "Does recording a work on a blockchain register its copyright?",
        answer: "No. A ledger entry can show that a file existed at a given time and who signed it, which is useful evidence. In the US, registration with the Copyright Office is generally needed before suing for infringement, and early registration is needed for statutory damages. Trademarks and patents come only from the USPTO."
      },
      {
        question: "Can a smart contract handle music sampling licences automatically?",
        answer: "Only once both owners agree. A sample can need licences from the owner of the recording and the owner of the song, and there is no compulsory licence for sampling. Where both have agreed standard terms in advance, a contract can collect payment and issue the licence record at once; otherwise the licence still has to be negotiated."
      },
      {
        question: "Are music NFTs or fan tokens securities?",
        answer: "It depends on what is sold and how. Under the SEC's March 2026 release, NFTs sold as collectibles are not securities in themselves. A token that gives holders a share of royalties or revenue is a security, and marketing that promises a return can make any token part of an investment contract. Royalty shares are offered under exemptions such as Regulation Crowdfunding or Regulation A."
      },
      {
        question: "Do NFT tickets stop scalpers?",
        answer: "They can limit resale through transfer rules, price caps and organizer royalties written into the ticket, and they show who holds each ticket. They do not stop bots at the point of sale on their own, and they must still follow the FTC's all-in pricing rule and state resale laws. Most fans should never see the blockchain: tickets live in the event app."
      },
      {
        question: "Does C2PA content provenance use blockchain?",
        answer: "No. C2PA Content Credentials use cryptographic hashes, certificates and signed manifests attached to the file, with no blockchain required. Some services anchor a fingerprint of the credential on a ledger as an independent timestamp. For most newsrooms and studios, signing at capture or export with C2PA is the first step, and a ledger is optional."
      },
      {
        question: "What happens to fan passes and collectibles if the platform shuts down?",
        answer: "If they use open token standards, the media is stored somewhere that stays available, and the rights owner controls the contract, they keep working: fans hold them in any compatible wallet. We document how passes will be honored and supported if a vendor or marketplace closes, which was a gap when platforms such as Recur shut down."
      }
    ],
    cta: {
      title: "Discuss Your Media Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your works, rights holders, revenue sources and payees and the rules that apply, 2) we compare a ledger with your current royalty and ticketing systems and a no-chain option, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Media Project Assessment"
    }
  },
  {
    id: 12,
    slug: "blockchain-development-logistics",
    title: "Blockchain Development for Logistics — Electronic Bills of Lading, Carrier Vetting, Freight Audit and Payment, Shipment Events",
    excerpt: "Blockchain development for logistics: electronic bills of lading on DCSA standards, carrier vetting records, freight audit and payment, shipment events.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "23 min read",
    image: "/assets/logistics-industry.svg",
    hero: {
      badge: "LOGISTICS",
      title: "Blockchain Development for Logistics: Freight Documents and Payments",
      description: "We design and build shared records for shippers, brokers, carriers, forwarders, ocean carriers, terminals and freight payers: electronic bills of lading and proof of delivery, carrier vetting records, freight invoice audit and payment, accessorial charges and shipment condition events. Rates and driver data stay in each company's systems, and document-of-title, FMCSA, ocean shipping, customs and payment rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "DCSA, UCC Article 7 and FMCSA rules mapped",
      "TMS and freight audit integration",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for logistics is the design and engineering of shared ledgers, smart contracts and integrations that record who holds a shipment's documents, which carrier was checked and hired, what happened to the freight at each handover and what is owed for it, so that shippers, carriers, brokers, forwarders, banks and payers can each check the same record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Logistics Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that move freight or pay for it: shippers, freight brokers and third-party logistics providers, motor carriers, ocean carriers, freight forwarders and NVOCCs, terminals, freight audit and payment providers, factoring companies and the banks that finance trade. The common problem is a shipment that passes through several companies, each holding its own copy of the documents, the events and the bill."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: bill of lading automation, carrier compliance records and freight payment automation. All three stay and are expanded below, with corrections. Electronic bills of lading are described with the laws and platform rulebooks that make them valid documents of title. Carrier compliance is described as recorded checks against FMCSA's own data, which stays the authoritative source. And freight payment is described alongside the quick pay and factoring options carriers already use."
      },
      {
        type: "paragraph",
        text: "Product traceability across suppliers and plants, including FSMA 204, DSCSA and pharmaceutical cold chain, is covered on our page on [blockchain development for supply chain](/industries/blockchain-development-supply-chain), along with the history of TradeLens. Payments and lending products are covered on [blockchain development for fintech](/industries/blockchain-development-fintech). This page covers the movement of freight: documents, carriers, events, charges and payment."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a logistics project the first deliverable is not a smart contract. It is a lane and document map: which lanes, modes and partners are in scope, which documents and data each handover produces, who must trust them, where money changes hands, and which transport, customs, ocean shipping and payment rules apply."
      },
      {
        type: "heading",
        text: "The Logistics Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most freight data already lives in transportation management systems, carrier portals, EDI messages and freight audit platforms. A ledger is worth adding only where several companies must rely on the same document or event and none of them should control it alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where a ledger can help"],
        rows: [
          ["Paper ocean documents","Nearly 5% of ocean bills of lading were electronic in the first half of 2024, according to DCSA data ([GTR](https://www.gtreview.com/news/digital-trade/ebl-adoption-doubles-to-5-but-barriers-to-digitisation-remain-dcsa-finds/)), against a carrier target of 100% by 2030 ([DCSA](https://dcsa.org/100-percent-ebl/)). In an October 2026 survey only 22.2% of banks reported even partial eBL use ([ICC](https://iccwbo.org/news-publications/news/electronic-bill-of-lading-adoption-grows-as-focus-shifts-to-interoperability/))","A single record of who controls each electronic bill, shared by carrier, shipper, banks and consignee across platforms"],
          ["Fraud and theft","Verisk CargoNet estimated US and Canadian cargo theft losses at about $725 million in 2025, up 60% on 2024 ([Verisk](https://www.verisk.com/company/newsroom/cargo-theft-losses-surge-to-estimated-$725-million-in-2025-verisk-cargonet-analysis-reveals/))","Signed records of each carrier check, tender and handover, so impersonation and double brokering are harder to hide"],
          ["Invoice disputes","When Walmart Canada moved carrier invoicing onto a shared Hyperledger Fabric network with DLT Labs, the companies reported invoice disputes falling from more than 70% to under 2% ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/blog/2020/10/20/dlt-labs-turns-to-hyperledger-fabric-to-resolve-freight-transportation-invoice-and-payment-challenges-for-walmart-canada))","Rates, events and charges agreed in one record before the invoice is raised"],
          ["Disputed accessorial charges","Since May 2024 the Federal Maritime Commission has required detention and demurrage invoices to go to the right party and carry set information ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2024-02-26/pdf/2024-02926.pdf))","Time-stamped gate, availability and appointment events that each party can check against the invoice"]
        ]
      },
      {
        type: "paragraph",
        text: "The scale is large: US business logistics costs were about $2.4 trillion in 2025 ([SCDigest summary of the CSCMP State of Logistics report](https://www.scdigest.com/firstthoughts/26-06-26.php)). The Walmart Canada figures are reported by the companies involved, and the dispute reduction came from one large shipper requiring its carriers to use the network. None of these figures shows that a blockchain stops fraud or disputes on its own; that has to be tested on real lanes."
      },
      {
        type: "heading",
        text: "What Happened to Logistics Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["TradeLens (Maersk and IBM)","Shared shipping events and documents among carriers, ports and customs authorities","Closed in early 2023 after failing to win full industry collaboration ([Maersk](https://www.maersk.com/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens)). Covered in detail on our supply chain page"],
          ["DCSA eBL standard and interoperability","Ocean carriers' standard for electronic bills of lading. In June 2026 five eBL platforms, including the blockchain-based CargoX, adopted a common interoperability annex approved by the P&I clubs ([DCSA](https://dcsa.org/newsroom/five-ebl-platforms-adopt-dcsa-interoperability-annex))","Operating. Electronic bills can now move between approved platforms, whatever technology each uses"],
          ["CargoX and Egypt's Advance Cargo Information system","Blockchain document platform used as the gateway for Egypt's mandatory pre-arrival cargo filing for sea freight from October 2021 ([Nafeza](https://nafeza.gov.eg/en/pages/15))","Operating. A government mandate drove adoption"],
          ["Walmart Canada and DLT Labs freight invoicing","Shared invoice and payment network for Walmart Canada's carriers on Hyperledger Fabric","Reported live from about 2019–2020 with large drops in disputes; current status not confirmed"],
          ["ShipChain","Shipment tracking platform funded by a token sale","Settled with the SEC in December 2020 over an unregistered token offering and ceased operations ([SEC](https://www.sec.gov/enforcement-litigation/distributions-harmed-investors/matter-shipchain-inc-admin-proc-file-no-3-20185))"],
          ["Contour and Marco Polo","Bank-backed blockchain networks for letters of credit and trade finance","Marco Polo entered insolvency in early 2023; Contour shut down in late 2023 after its bank shareholders withdrew funding ([GTR](https://www.gtreview.com/news/fintech/exclusive-contour-to-shut-down-as-bank-shareholders-pull-funding/))"],
          ["US Customs and Border Protection pilots","Proofs of concept for certificates of origin (2018) and intellectual property licences","Tests only; no production use in CBP's ACE system found ([CBP](https://www.cbp.gov/newsroom/national-media-release/cbp-leverages-blockchain-innovation-protect-american-business))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: what lasted had a party with the power to require participation, such as a large shipper or a customs authority, or it plugged into an industry standard instead of asking competitors to join one company's network. Networks that needed rivals to share their data, or that were funded by selling tokens, closed."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Logistics Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. A token that is not a legal document"
      },
      {
        type: "paragraph",
        text: "A bill of lading for ocean freight is a document of title: whoever controls it can claim the goods, and banks lend against it. A token is only an electronic bill of lading where the law recognizes electronic transferable records, as the UK's Electronic Trade Documents Act 2023 does, or where every party has signed a platform rulebook, and P&I insurance cover applies only to platforms the International Group of P&I Clubs has approved. A token issued outside that framework can leave the cargo owner, the bank and the carrier unsure who is entitled to the goods. The fix is legal before it is technical: use an approved platform or rulebook, follow the DCSA standard and connect to the other platforms through the interoperability annex."
      },
      {
        type: "subheading",
        text: "2. Copying carrier data instead of checking it"
      },
      {
        type: "paragraph",
        text: "The live version of this page proposed storing FMCSA compliance records on-chain. FMCSA's own systems, including the Motus registration system launched in May 2026, are the authoritative source, and a copy goes stale the day a carrier's authority or insurance lapses. Driver records are also protected: drug and alcohol Clearinghouse queries need the driver's consent, and motor vehicle and background reports fall under the Driver's Privacy Protection Act and the Fair Credit Reporting Act. We record the result of each check, when it was made and against which source, never the driver's personal data, and we re-check at tender."
      },
      {
        type: "subheading",
        text: "3. A network nobody else joins"
      },
      {
        type: "paragraph",
        text: "TradeLens had more than 300 member organizations and still closed, because other carriers had little reason to put their data on a platform run by a competitor. Trucking has the same problem at smaller scale: a shipper cannot make thousands of small carriers download another app. We design for the partners you have: a mandate from the party that pays, standards such as DCSA and EDI that partners already use, and carrier participation through tools they already have, such as their load board, ELD provider or factoring company."
      },
      {
        type: "heading",
        text: "Use Cases for Shippers, Brokers, Carriers and Forwarders"
      },
      {
        type: "subheading",
        text: "Electronic bills of lading for ocean and multimodal freight"
      },
      {
        type: "paragraph",
        text: "For negotiable ocean bills, we connect your systems to P&I-approved eBL platforms through the DCSA standard and its interoperability annex, so the bill can pass from carrier to shipper to bank to consignee. Where a shared ledger helps, it records who controls each bill and each transfer, so every party sees the same chain of control. The legal effect comes from the platform rulebook or the governing law, not from the chain."
      },
      {
        type: "subheading",
        text: "Electronic BOL and proof of delivery for trucking"
      },
      {
        type: "paragraph",
        text: "Domestic truck bills of lading are usually non-negotiable, so the value is in the data, not in transferring title. Pickup and delivery records signed by shipper, driver and receiver, with times, seal numbers, piece counts and exceptions, give broker, carrier and shipper one proof of delivery to bill and settle against."
      },
      {
        type: "subheading",
        text: "Carrier vetting and broker records"
      },
      {
        type: "paragraph",
        text: "Before tender, a broker or shipper checks a carrier's operating authority, insurance and safety record against FMCSA data and its own rules, and records the result with the time and source. The record shows that a check was made, which helps in disputes and audits, and flags when a carrier's details change between tender and pickup, a common sign of fraud. Brokers also keep the transaction records that carriers may review under FMCSA's broker regulations."
      },
      {
        type: "subheading",
        text: "Freight invoice audit and payment"
      },
      {
        type: "paragraph",
        text: "When rate confirmations, accessorial approvals and delivery events are recorded as they happen, the invoice can be checked against them automatically and approved without a back-and-forth. A smart contract can then release payment on the agreed terms, or pass the approved invoice to a quick pay or factoring provider. It does not remove a payer's credit risk, and carriers already have same-day options through factoring."
      },
      {
        type: "subheading",
        text: "Detention, demurrage and accessorial charges"
      },
      {
        type: "paragraph",
        text: "Gate moves, container availability, appointment times and free-time clocks recorded by the terminal, carrier and trucker give one timeline to check detention and demurrage invoices against. Since May 2024 ocean carriers and terminals must include set information on these invoices and bill the right party, so a shared timeline makes the check faster."
      },
      {
        type: "subheading",
        text: "Shipment condition and cold chain"
      },
      {
        type: "paragraph",
        text: "Temperature and shock loggers can sign their readings, with excursions and a summary per shipment recorded for the shipper, carrier and receiver. Under FDA's Sanitary Transportation rule, shippers of food that needs temperature control must specify it in writing, and carriers must show they maintained it when asked. The rule does not require a recording device or a ledger. Pharmaceutical cold chain is covered on our supply chain page."
      },
      {
        type: "subheading",
        text: "Customs and trade documents"
      },
      {
        type: "paragraph",
        text: "Certificates of origin, commercial invoices and packing lists can be shared as signed records with brokers and forwarders. CBP's blockchain pilots did not reach production, so filings still go through ACE. The suspension of the de minimis exemption in August 2025 means far more low-value e-commerce shipments now need formal entry data, which raises the value of clean, shared shipment data."
      },
      {
        type: "heading",
        text: "How a Truckload Moves from Tender to Payment"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a brokered full-truckload shipment."
      },
      {
        type: "list",
        items: [
          "Step 1: Vet the carrier: the broker checks the carrier's authority, insurance and safety record against FMCSA data and its own rules, and records the result with time and source.",
          "Step 2: Tender and confirm: the rate confirmation, with rate, accessorials and payment terms, is signed by broker and carrier and its fingerprint recorded.",
          "Step 3: Pick up: the driver and shipper sign the electronic bill of lading in the carrier's app or ELD workflow, with seal number and piece count.",
          "Step 4: Track: milestone and condition events arrive from the ELD provider, visibility platform or loggers, and exceptions are flagged against the plan.",
          "Step 5: Deliver: the receiver signs the proof of delivery, noting any shortage or damage.",
          "Step 6: Audit: the carrier's invoice is checked against the rate confirmation, approved accessorials and recorded events, and approved or held with a reason.",
          "Step 7: Pay: payment is released on the agreed terms, or the approved invoice goes to quick pay or a factoring company, and every party sees the same status."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 3: confirming the carrier is really the one hired, and capturing the pickup record at the dock rather than typing it in later. If either fails, the ledger records the fraud or the error faithfully."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Parties and carriers","Company identifiers (USDOT, SCAC, LEI), check results with time and source","Driver personal data, Clearinghouse results, motor vehicle records, contracts"],
          ["Documents","Fingerprints of bills of lading, rate confirmations and PODs; control and transfer records for eBLs where the platform allows","The full documents, held by each party or the eBL platform"],
          ["Shipment events","Milestones, times, locations at handover, exceptions","Continuous GPS traces, telematics, routes"],
          ["Condition","Excursions, summaries per shipment, logger signatures","Raw sensor readings"],
          ["Charges and invoices","Agreed rates as fingerprints, accessorial approvals, invoice status","Rates and pricing in clear, bank details"],
          ["Payments","Payment instruction references; stablecoin transfers if used","Bank details, factoring agreements, tax data"]
        ]
      },
      {
        type: "subheading",
        text: "Why rates and personal data stay off-chain"
      },
      {
        type: "paragraph",
        text: "Freight rates are commercially sensitive, and driver records are protected by law. Ledger entries are hard to delete, so we write only identifiers, fingerprints, statuses and events, and keep the detail with the party that owns it."
      },
      {
        type: "subheading",
        text: "Why each party keeps its own system"
      },
      {
        type: "paragraph",
        text: "Shippers, brokers and carriers keep their transportation management, dispatch and accounting systems as the master record. The ledger is a shared, checkable layer between them, fed through integrations, so the project does not depend on every partner changing systems."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A freight record that a partner's system cannot read does not help anyone. We use the standards the industry already exchanges: DCSA standards for ocean bills of lading, booking and track-and-trace events; the ICC Digital Standards Initiative's key trade documents and data elements, published in full in April 2024 ([ICC](https://iccwbo.org/news-publications/news/icc-digital-standards-initiative-launches-complete-framework-for-supply-chain-digitalisation)); X12 EDI messages such as the 204 load tender, 214 status and 210 freight invoice; and identifiers such as USDOT numbers, SCAC codes and container numbers. On the business side we connect to transportation management systems, visibility platforms, ELD providers, freight audit and payment platforms, factoring companies and ERP systems. Data from outside the ledger, such as FMCSA lookups and sensor feeds, comes in through [blockchain oracle integration](/process/blockchain-oracle-integration)."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Logistics Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: a shared portal or EDI hub with signed documents","One shipper or broker working with its own carriers","Usually the cheapest and quickest. We cost it beside every ledger option"],
          ["Join an approved eBL platform through the DCSA standard","Ocean shippers, forwarders, carriers and banks issuing or receiving negotiable bills","Integrate rather than build; P&I approval and rulebooks decide legal effect"],
          ["Permissioned ledger shared by trading partners (for example Hyperledger Fabric)","A large shipper or broker network that requires its carriers to share invoices and events","Needs a governance agreement and someone to run nodes; see our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"],
          ["Public chain anchoring or stablecoin payments","Proof that documents existed unchanged; cross-border carrier payments","Only fingerprints go public; stablecoin choice, payee onboarding and tax reporting"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). The legal framework and partner participation matter more than the chain. Whatever platform you choose, plan how records move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your business."
      },
      {
        type: "subheading",
        text: "Documents of title and electronic bills of lading"
      },
      {
        type: "paragraph",
        text: "US states have adopted Article 7 of the Uniform Commercial Code, which recognizes electronic documents of title and replaces possession with \"control\" ([UCC Article 7](https://www.law.cornell.edu/ucc/7)). The federal Bills of Lading Act, which governs bills issued by common carriers for interstate and export shipments, does not expressly provide for electronic bills, and we found no federal bill to adopt the UNCITRAL Model Law on Electronic Transferable Records. The UK's Electronic Trade Documents Act 2023 has been in force since 20 September 2023 ([legislation.gov.uk](https://www.legislation.gov.uk/ukpga/2023/38/notes/division/7/index.htm)), and other countries, including Singapore and Bahrain, have adopted the Model Law. In practice most international eBLs rely on platform rulebooks approved by the P&I clubs. Your counsel should confirm which law governs each bill."
      },
      {
        type: "subheading",
        text: "FMCSA rules for brokers and carriers"
      },
      {
        type: "paragraph",
        text: "Since 16 January 2026 brokers and freight forwarders must keep $75,000 of financial security available, and authority is suspended if it is not restored quickly after falling short ([FMCSA](https://www.fmcsa.dot.gov/registration/broker-and-freight-forwarder-financial-responsibility-rule-overview-and-compliance)). FMCSA's Motus registration system, launched in May 2026, adds identity verification for registrants; MC numbers have not been eliminated, and that change is still only under consideration. FMCSA proposed updates to its broker transparency rule in November 2024, and a supplemental proposal was under White House review from August 2026; it is not final. Driver data is covered by the Clearinghouse consent rules in 49 CFR Part 382, the Driver's Privacy Protection Act and the Fair Credit Reporting Act."
      },
      {
        type: "subheading",
        text: "Ocean shipping"
      },
      {
        type: "paragraph",
        text: "The Ocean Shipping Reform Act of 2022 gave the Federal Maritime Commission new powers over carrier practices. Its detention and demurrage billing rule, effective 28 May 2024, sets who may be billed, what each invoice must contain and how disputes are handled. A shared event timeline helps carriers and terminals show their charges are correct and helps shippers check them."
      },
      {
        type: "subheading",
        text: "Customs and e-commerce shipments"
      },
      {
        type: "paragraph",
        text: "Duty-free de minimis treatment for low-value shipments was suspended for all countries from 29 August 2025, CBP made the suspension indefinite in June 2026 ([Federal Register](https://www.federalregister.gov/documents/2026/06/24/2026-12670/indefinite-suspension-of-the-de-minimis-exemption-for-merchandise-arriving-through-all-modes-other)), and the exemption is repealed by statute from 1 July 2027. Filings go through CBP's ACE system; a ledger can supply cleaner shipment data to brokers, not replace the filing."
      },
      {
        type: "subheading",
        text: "Food transport"
      },
      {
        type: "paragraph",
        text: "FDA's Sanitary Transportation rule for human and animal food has applied since 2017–2018 ([FDA](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-sanitary-transportation-human-and-animal-food)). Shippers must specify temperature requirements in writing, and carriers must be able to show they met them when asked. Signed condition records are one way to do that; the rule does not require any particular technology."
      },
      {
        type: "subheading",
        text: "Freight payments and stablecoins"
      },
      {
        type: "paragraph",
        text: "Freight payment terms are set by contract; quick pay and factoring already give carriers same-day or next-day options for a fee. Payment stablecoins have a federal framework under the GENIUS Act of July 2025, which takes effect by 18 January 2027 at the latest; see our [summary of US stablecoin legislation](/news/us-stablecoin-legislation). Any stablecoin payout needs payee onboarding and tax reporting like any other payment."
      },
      {
        type: "heading",
        text: "The LANES Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver logistics blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Lay out lanes and documents","Map lanes, modes, partners, documents, events, charges and payment flows; list document-of-title, FMCSA, FMC, customs, food transport and payment rules","Lane and Document Map","1–3 weeks"],
          ["2. Assess fit and architecture","Compare a ledger with a portal or EDI hub and with joining an eBL platform; test partner participation; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Network build","Smart contracts, document and event registries, TMS, EDI, ELD, visibility and freight audit integration, carrier checks, key management","Tested release and integration test report","8–24 weeks"],
          ["4. Exercise a pilot","Independent smart contract review; one lane, customer or trade route with a small group of partners; parallel run against current invoices","Review report and pilot results","8–16 weeks"],
          ["5. Scale and support","More lanes and partners, carrier onboarding through existing tools, monitoring, updates for rule changes","Operations Runbook and monthly dispute reports","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework during the build. We measure the pilot on disputes, days to payment and document turnaround, not on the number of transactions recorded."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Single smart contract (for example payment release on approved POD), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["eBL platform integration or ledger features added to an existing TMS","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Freight document and invoice network pilot (one lane or customer, a few partners)","$80,000; $150,000–$200,000 for mid-range builds","12–20 weeks"],
          ["Multi-company logistics network with governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: hosting and monitoring, node operation, eBL platform fees, any network fees for public anchoring, logger hardware, partner onboarding and annual reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges, or estimate returns with our [supply chain blockchain ROI calculator](/calculators/supply-chain-blockchain-roi-calculator)."
      },
      {
        type: "list",
        items: [
          "Number of lanes, partners and shipments, and who pays for partner onboarding",
          "Integrations: TMS, EDI, ELD and visibility providers, freight audit, factoring, ERP and eBL platforms",
          "Legal scope: document-of-title law, platform rulebooks and P&I approval",
          "Regulatory scope: FMCSA, FMC, CBP, FDA transport and payment rules",
          "Review depth: smart contract audit, parallel invoice runs and security testing"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "A shipper or broker working with its own carriers through one TMS or portal: better integration is simpler.",
          "Ocean bills of lading where an approved eBL platform already serves your carriers and banks: integrate with it.",
          "Carrier vetting where you only need to check FMCSA data at tender: use the data directly and log the check in your TMS.",
          "Fast carrier payment alone: quick pay and factoring already exist.",
          "Networks that need competitors to share operating data with no one to require it: that is how TradeLens ended.",
          "Cold chain programs that only need to show temperature records on request: a logger platform may be enough."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Logistics Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A tracking platform or token","A lane and document map, with a no-build option"],
          ["Electronic bills of lading","\"Bills of lading as tokens\"","Approved platforms, DCSA standard and rulebooks; ledger for control records only where it helps"],
          ["Carrier compliance","FMCSA data copied on-chain","Checks against FMCSA at tender, recorded with time and source; no driver data on-chain"],
          ["Partner adoption","Assumed","Mandate, existing standards and carriers' existing tools"],
          ["Payments","\"No more 30-day terms\"","Audit-ready invoices; payment on agreed terms, quick pay or factoring"],
          ["Evidence","Unsourced industry losses","Sourced, dated figures; illustrative case studies labelled as such"],
          ["Pilot measures","Transactions recorded","Disputes, days to payment, document turnaround"],
          ["Where we are not the right choice","Rarely stated","We do not act as a carrier, broker, customs broker or eBL platform, or give legal advice; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Logistics Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for supply chain](/industries/blockchain-development-supply-chain) for product traceability, DSCSA, FSMA 204 and the TradeLens story.",
          "[Supply chain blockchain services](/service/blockchain-development-supply-chain) for a short summary of traceability services.",
          "[Blockchain development for fintech](/industries/blockchain-development-fintech) for payments and lending products.",
          "[Smart contract development](/service/smart-contract-development) for payment release and document logic.",
          "[Blockchain architecture design](/process/blockchain-architecture-design) for platform and governance choices.",
          "[Enterprise blockchain solutions](/service/enterprise-blockchain-solutions) for permissioned networks across companies.",
          "[Illustrative cross-border payment case study](/case-studies/case-study-cross-border-payment-blockchain): an example scenario, not a verified client result.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does logistics blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Integrating an eBL platform or adding ledger features to an existing TMS starts from $15,000. A freight document and invoice pilot for one lane or customer starts from about $80,000, with mid-range pilots at $150,000–$200,000. A multi-company network starts from about $350,000. Hosting, platform fees and partner onboarding are running costs on top."
      },
      {
        question: "How long does a logistics blockchain project take?",
        answer: "An assessment takes 2–4 weeks. A pilot typically takes 12–20 weeks of build, followed by a parallel run against current invoices on one lane or customer. A multi-company network takes 36–52 weeks. These times assume the lane and document map and the architecture are agreed first."
      },
      {
        question: "Should we use a permissioned or a public blockchain for freight records?",
        answer: "Freight documents, rates and events shared by known trading partners usually suit a permissioned ledger they govern together, or an existing eBL platform, because the data is commercially sensitive. Public networks suit fingerprint anchoring and stablecoin payments. In both cases rates and personal data stay off-chain, and we also cost a portal or EDI hub with no chain."
      },
      {
        question: "Is an electronic bill of lading on a blockchain legally valid?",
        answer: "It can be, but the blockchain is not what makes it valid. An electronic bill works as a document of title where the governing law recognizes electronic transferable records, such as the UK's 2023 Act or UCC Article 7 in US states, or where all parties have signed a platform rulebook. P&I insurance cover applies only to platforms approved by the International Group of P&I Clubs."
      },
      {
        question: "Do all my carriers need to use the same platform?",
        answer: "No. Most carriers should take part through tools they already use: their TMS, ELD provider, load board, factoring company or EDI. The ledger sits behind those connections. Adoption is highest when the party that pays the freight requires it and when carriers get something back, such as faster approval of their invoices."
      },
      {
        question: "How does this integrate with our TMS?",
        answer: "Through APIs and EDI. We connect to transportation management systems such as McLeod, Trimble TMW and Oracle Transportation Management, and to custom systems, so tenders, status events, PODs and invoices flow both ways. The TMS stays the system of record; the ledger holds fingerprints, statuses and shared events."
      },
      {
        question: "Can blockchain stop double brokering and freight fraud?",
        answer: "It can make fraud harder to hide. Recording each carrier check, tender and handover with its source shows when a carrier's details change between tender and pickup, or when a load is re-brokered without approval. It does not verify identity by itself; that depends on FMCSA's registration checks, your vetting rules and confirming who actually arrives at the dock."
      },
      {
        question: "Can smart contracts pay carriers on delivery?",
        answer: "They can release payment once the agreed proof of delivery and invoice checks are recorded, which removes most invoice back-and-forth. Payment still depends on the payer having funds and on the terms agreed; quick pay and factoring already offer same-day payment for a fee. A smart contract makes payment faster to approve, not risk-free."
      },
      {
        question: "Should we store FMCSA carrier data on a blockchain?",
        answer: "No. FMCSA's systems are the authoritative source, and a copy goes out of date as soon as a carrier's authority or insurance changes. We record the result of each check, when it was made and against which source, and re-check at tender. Driver personal data, Clearinghouse results and motor vehicle records never go on a ledger."
      },
      {
        question: "Can blockchain resolve detention and demurrage disputes?",
        answer: "It can give carrier, terminal, trucker and shipper one time-stamped record of container availability, appointments, gate moves and free time to check invoices against. Under the FMC's 2024 billing rule, invoices must go to the right party and include set information, so a shared timeline makes it quicker to confirm or challenge a charge."
      },
      {
        question: "Can blockchain help with cold chain compliance in trucking?",
        answer: "It can hold signed temperature excursions and shipment summaries from loggers, shared by shipper, carrier and receiver. Under FDA's Sanitary Transportation rule, carriers must be able to show they maintained the temperature the shipper specified when asked; the rule does not require a recording device or a ledger. Pharmaceutical cold chain is covered on our supply chain page."
      },
      {
        question: "What happened to TradeLens, and what does it mean for new projects?",
        answer: "Maersk and IBM closed TradeLens in early 2023 after it failed to win the full industry collaboration it needed. The lesson is to plug into shared standards, such as DCSA's eBL interoperability annex, and to start where one party can require participation, rather than asking competitors to join a network one of them controls."
      }
    ],
    cta: {
      title: "Discuss Your Logistics Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your lanes, partners, documents, charges and payment flows and the rules that apply, 2) we compare a ledger with your current TMS, EDI and eBL options and a no-chain option, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Logistics Project Assessment"
    }
  },
  {
    id: 13,
    slug: "blockchain-development-government",
    title: "Blockchain Development for Government — Public Records Integrity, Procurement and Benefits Audit Trails, Credential Trust Lists and Election Custody Records",
    excerpt: "Blockchain development for government: tamper-evident public records, procurement and benefits audit trails, mobile ID trust lists, election custody logs.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "24 min read",
    image: "/assets/government-industry.svg",
    hero: {
      badge: "GOVERNMENT",
      title: "Blockchain Development for Government: Records, Credentials, Audits",
      description: "We design and build tamper-evident record systems for federal, state and local agencies and their integrators: public records integrity, procurement and benefits audit trails, trust lists for government-issued credentials, recorder data and election chain-of-custody logs. Records and personal data stay in agency systems, and security, records, procurement, privacy, accessibility and election rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "NIST SP 800-53 controls mapped",
      "No personal data on-chain",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for government is the design and engineering of shared ledgers, smart contracts and integrations that let public agencies, their partners and auditors prove that a record, decision, payment or credential has not been changed since it was signed, without publishing information the law requires the agency to protect."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Government Covers"
      },
      {
        type: "paragraph",
        text: "This page is for public bodies and the companies that build systems for them: federal agencies, state departments, counties and cities, recorders and clerks, procurement and finance offices, benefits agencies, motor vehicle departments, election offices and inspectors general. The common need is a record that several offices, contractors, auditors or the public must be able to trust, kept by an organization that may itself be under scrutiny."
      },
      {
        type: "paragraph",
        text: "The live version of this page described four uses: procurement transparency, benefits payment automation, land registry and title records, and voting record integrity. All four stay and are expanded below, with corrections. Procurement records are described within the Procurement Integrity Act, which forbids publishing bids before award. Benefits are described as payment-integrity checks, because no US benefits program pays in blockchain tokens. Land records are described from the recorder's side, with the detail on our real estate page. And election records are limited to chain of custody and audits, not voting."
      },
      {
        type: "paragraph",
        text: "Deed and title records for buyers, lenders and title companies are covered on our page on [blockchain development for real estate](/industries/blockchain-development-real-estate). Academic credentials are covered on [blockchain development for education](/industries/blockchain-development-education), and general self-sovereign identity on our [blockchain customer identity management](/comparison/blockchain-customer-identity-management) comparison. This page covers the agency: its records, purchases, payments, credentials and elections."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a government project the first deliverable is not a smart contract. It is a records and obligations map: which records and decisions are in scope, who creates and signs each one, which must stay confidential and for how long, who needs to verify them, and which security, records, procurement, privacy, accessibility and election rules apply."
      },
      {
        type: "heading",
        text: "The Public-Sector Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most government records already sit in case management, financial, recording and credential systems. A ledger is worth adding only where several bodies or the public must rely on the same record and no single office should be able to change it unseen. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where a ledger can help"],
        rows: [
          ["Improper payments and fraud","GAO estimated federal improper payments at about $186 billion in fiscal year 2025 ([GAO-26-108694](https://www.gao.gov/products/GAO-26-108694)) and, separately, federal fraud losses at $233 billion to $521 billion a year based on 2018–2022 data ([GAO-24-105833](https://www.gao.gov/products/GAO-24-105833)). GAO notes the two figures measure different things","A shared, signed record of eligibility checks and payment decisions across agencies, so duplicate or post-death payments are easier to catch and audit"],
          ["Records that must be trusted later","Federal records include all recorded information \"regardless of form or characteristics\" ([44 U.S.C. 3301](https://www.law.cornell.edu/uscode/text/44/3301)), and the National Archives has said existing records rules apply to blockchain records ([NARA](https://records-express.blogs.archives.gov/2019/02/25/blockchain-white-paper))","Fingerprints of records anchored when they are created, so auditors and courts can check that a document is the one originally filed"],
          ["Credentials checked by strangers","REAL ID enforcement began on 7 May 2025, and TSA accepts mobile driver's licences from states granted a waiver under its October 2024 rule ([Federal Register](https://www.govinfo.gov/content/pkg/FR-2024-10-25/html/2024-23881.htm)). AAMVA counted 21 states and Puerto Rico issuing standards-based mobile licences in 2026 ([Route Fifty](https://www.route-fifty.com/emerging-tech/2026/09/mobile-ids-are-easy-sell-state-leaders-urge-more-education/415833/))","A trust list of issuer keys and revocation status that relying parties can check, without tracking where a person shows their ID"],
          ["Procurement audits","Federal spending is already public on USAspending.gov under the DATA Act ([USAspending](https://www.usaspending.gov/about)), but evaluation steps and bid handling are not, and disputes turn on what happened when","A time-stamped audit trail of bids received and evaluation steps, kept confidential until award and checkable by auditors and, after award, by the public"]
        ]
      },
      {
        type: "paragraph",
        text: "None of these figures shows that a blockchain prevents fraud. GAO's 2022 technology assessment found that blockchain is most useful where many participants do not trust each other, that a database may be simpler for a few trusted users, and that moving away from a blockchain after heavy investment is costly ([GAO-22-104625](https://gao.gov/products/gao-22-104625)). A ledger proves that a record has not changed; it does not prove the record was honest."
      },
      {
        type: "heading",
        text: "What Happened to Government Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["Cook County, Illinois, Recorder of Deeds","Pilot in 2016–2017 testing property transfers on a blockchain alongside official records","Not adopted. The final report (May 2017) found that digitization and data standards had to come first ([Illinois Blockchain Initiative](https://medium.com/the-illinois-blockchain-initiative/blockchain-cook-county-final-report-1f56ab3bf89)). Covered in detail on our real estate page"],
          ["Bergen County, New Jersey, deed records","Five-year agreement announced in May 2025 to put about 370,000 deed records on an Avalanche-based network with Balcony ([Bergen County Clerk](https://www.bergencountyclerk.gov/News/View/2335))","Under way; no migration or outcome figures published as of December 2026"],
          ["California DMV vehicle titles","Pilot from 2023, then 42 million car titles recorded on Avalanche in July 2024, with consumer access planned for 2025 ([CoinDesk](https://coindesk.com/business/2024/07/30/california-dmv-puts-42m-car-titles-on-the-avalanche-network-in-digitization-push))","No DMV confirmation of a consumer launch found"],
          ["Wyoming Frontier Stable Token","First state-issued stable token, backed by dollars and short-term Treasuries, launched in August 2025 ([Wyoming Stable Token Commission](https://stabletoken.wyo.gov/))","Operating"],
          ["DHS Science and Technology startup program","Funded startups from 2018 for blockchain and credential work for CBP and USCIS; the work moved to W3C verifiable credentials and privacy-preserving wallets, with new awards in July 2024 ([DHS](https://dhs.gov/science-and-technology/news/2024/07/08/homeland-security-awards-contracts-six-startups-identify-develop-and-implement-privacy-enhancing-digital-wallets))","Pilots and standards work; no public rollout confirmed. Blockchain is not required by the approach"],
          ["GSA FASt Lane proof of concept","2017 prototype applying a ledger and machine learning to IT Schedule proposal reviews","No production system confirmed"],
          ["West Virginia and Voatz","Blockchain-based mobile voting app used in 2018 for some overseas and military voters","Dropped for 2020 after an MIT security analysis found serious vulnerabilities ([MIT News](https://news.mit.edu/2020/voting-voatz-app-hack-issues-0213))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: in GAO's 2023 review, several agencies' blockchain efforts ended or never moved beyond a pilot ([GAO-23-106051](https://www.gao.gov/products/gao-23-106051)). Projects that lasted had a narrow job, such as anchoring records already digitized, or issuing a token under a state law written for it. Projects that asked a ledger to fix unclean data or to run an election did not."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Government Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Publishing what the law keeps confidential"
      },
      {
        type: "paragraph",
        text: "The live version of this page said procurement records would be \"publicly verifiable\" from bid submission onward. The Procurement Integrity Act forbids disclosing bid and source-selection information before award ([41 U.S.C. 2102](https://www.law.cornell.edu/uscode/text/41/2102)), FOIA protects contractors' trade secrets, and benefits and identity records are protected by privacy law. A public ledger that carries any of this cannot be recalled. The fix: keep records in agency systems, write only fingerprints and status to the ledger, and release the underlying documents only as the law allows."
      },
      {
        type: "subheading",
        text: "2. A record the law requires you to change"
      },
      {
        type: "paragraph",
        text: "Government records are corrected, sealed, expunged and destroyed under retention schedules approved by the National Archives or state archivists. Court orders, name changes and data-privacy laws can require changes too. A design that writes records themselves to an immutable ledger cannot follow those rules. We anchor fingerprints and keep the record in a system that can follow its schedule; when the record is destroyed, the fingerprint on the ledger no longer reveals anything."
      },
      {
        type: "subheading",
        text: "3. A pilot that never reaches production"
      },
      {
        type: "paragraph",
        text: "GAO's reviews found agency blockchain efforts that ended at the pilot stage, and Cook County's recorder found that unclean, undigitized records were the real obstacle. Public-sector projects also need security authorization, records scheduling, accessibility and procurement before they can go live, which pilots often skip. We plan for production from the start: the authorization path, the records schedule, the operating budget and an exit plan are part of the first assessment."
      },
      {
        type: "heading",
        text: "Use Cases for Federal, State and Local Agencies"
      },
      {
        type: "subheading",
        text: "Public records integrity and audit trails"
      },
      {
        type: "paragraph",
        text: "Agencies can anchor a fingerprint of a record, such as a permit, inspection, meeting minute, court filing or dataset, when it is created, and anyone with the record can later check it has not been changed. Inspectors general and auditors get an independent, time-stamped trail of who signed what and when. The records stay in the agency's systems and follow their retention schedules."
      },
      {
        type: "subheading",
        text: "Procurement audit trails"
      },
      {
        type: "paragraph",
        text: "Bids received, opening times, evaluator scores and award decisions can be recorded as signed fingerprints when they happen, kept confidential before award and checkable by auditors and protest reviewers. After award, the agency can publish the records the law allows and let anyone confirm they match what was recorded at the time. Our [government procurement blockchain service](/service/blockchain-government-solutions) covers this in more detail, and our [illustrative procurement case study](/case-studies/case-study-blockchain-government-procurement) shows an example scenario, not a verified result."
      },
      {
        type: "subheading",
        text: "Benefits eligibility and payment integrity"
      },
      {
        type: "paragraph",
        text: "Benefits agencies, payment offices and data sources, such as death records and wage data, can record signed results of eligibility checks and payment decisions in a shared ledger, so duplicate enrollments across programs or states, and payments after a disqualifying event, are easier to detect and audit. Benefits themselves keep flowing through EBT cards, bank transfers and existing payment systems; we found no US benefits program paying in blockchain tokens."
      },
      {
        type: "subheading",
        text: "Government-issued credentials and mobile IDs"
      },
      {
        type: "paragraph",
        text: "Mobile driver's licences follow the ISO/IEC 18013-5 standard, and permits and professional licences can be issued as W3C verifiable credentials. A ledger, where it helps, holds the trust list of issuer keys and revocation status that relying parties check, so an airport, bank or employer can verify an ID offline without contacting the issuer each time and without creating a record of where the person used it."
      },
      {
        type: "subheading",
        text: "Land and property records"
      },
      {
        type: "paragraph",
        text: "County recorders can anchor fingerprints of recorded documents and their index entries, so title companies, lenders and courts can check that a recorded deed has not been altered since recording. The county record remains the legal record. Our [real estate page](/industries/blockchain-development-real-estate) covers deeds, title and closing in depth."
      },
      {
        type: "subheading",
        text: "Election chain-of-custody and audit records"
      },
      {
        type: "paragraph",
        text: "Election offices can record ballot transfers, seal numbers, equipment logs, canvass steps and audit results as signed, time-stamped entries that observers and auditors can check. Voting and tabulation stay on certified systems and paper ballots. We do not build internet or blockchain voting: the National Academies advised in 2018 that internet voting should not be used until strong guarantees exist ([National Academies](https://www.nationalacademies.org/news/2018/09/securing-the-vote-new-report)), and federal agencies rate electronic ballot return as high risk ([CISA](https://www.cisa.gov/resources-tools/resources/risk-management-electronic-ballot-delivery-marking-and-return))."
      },
      {
        type: "subheading",
        text: "Public payments and state-issued tokens"
      },
      {
        type: "paragraph",
        text: "States can issue tokens under their own laws, as Wyoming did with its stable token in 2025, and agencies can accept or make payments in regulated payment stablecoins once the GENIUS Act's rules apply. These need treasury, legal and accounting decisions long before any code; see our [summary of US stablecoin legislation](/news/us-stablecoin-legislation)."
      },
      {
        type: "heading",
        text: "How a Procurement Audit Trail Works, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a competitive procurement."
      },
      {
        type: "list",
        items: [
          "Step 1: Publish the solicitation: the solicitation and any amendments are published as usual, and their fingerprints are recorded with time stamps.",
          "Step 2: Receive bids: each bid or proposal is received in the agency's e-procurement system, and a signed receipt with the bid's fingerprint and time is recorded. Contents stay confidential.",
          "Step 3: Open and evaluate: bid opening for sealed bids, and each evaluation step for negotiated procurements, is recorded as signed fingerprints of scores and evaluator attestations.",
          "Step 4: Decide and award: the award decision and its basis are signed by the contracting officer and recorded.",
          "Step 5: Publish after award: the agency releases what the law allows, and anyone can check the released documents against the fingerprints recorded during the process.",
          "Step 6: Manage the contract: modifications, deliverable acceptances and payments are recorded, linked to the award.",
          "Step 7: Audit or protest: inspectors general, auditors or protest reviewers follow the trail and request the underlying records from the agency."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 2 and 3: making sure every bid and every evaluation step is actually recorded, and that what is recorded is honest. A ledger proves the trail was not edited; it does not stop a dishonest evaluator."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Records","Fingerprints, record type, creating office, time","The records themselves, under their retention schedules"],
          ["Procurement","Signed fingerprints of bids, scores and decisions; status","Bid contents, proprietary information, evaluation files"],
          ["Benefits","Signed check results and payment decision references","Applicant identity, income, health and case data"],
          ["Credentials","Issuer keys, trust lists, revocation status","Holder identity, photos, biometric data, usage"],
          ["Land records","Fingerprints of recorded documents and index entries","The recorded documents and the official index"],
          ["Elections","Custody, equipment, canvass and audit log entries","Ballots, voter records, poll books"]
        ]
      },
      {
        type: "subheading",
        text: "Why personal and confidential data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Public-sector records include personal data, protected procurement information and records that must be destroyed on schedule. Ledger entries are hard to delete, so we write only fingerprints, signatures and statuses, and keep the records with the office that owns them."
      },
      {
        type: "subheading",
        text: "Why permissioned networks are the usual choice"
      },
      {
        type: "paragraph",
        text: "Most government ledgers run on permissioned networks operated by the agency, a group of agencies or an approved cloud provider, so that hosting can be authorized under FedRAMP, GovRAMP or state frameworks and every node operator is known. Public chains are used, if at all, only to anchor fingerprints."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A record no other office can read does not help an auditor. We use the standards agencies already work with: NIST SP 800-53 security controls; NIST SP 800-63-4 for identity proofing and authentication, finalized in July 2025 ([NIST](https://csrc.nist.gov/pubs/sp/800/63/4/final)); ISO/IEC 18013-5 and 18013-7 for mobile driver's licences; W3C Verifiable Credentials for permits and licences; and the agency's records schedules and metadata standards. On the systems side we connect to e-procurement, ERP and financial systems, case management and eligibility systems, recorder and land records systems, motor vehicle systems and election management systems through their APIs or export files. Signing keys sit in hardware security modules under named custodians."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Government Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: an append-only audit log or signed records database","One agency that controls the system and its auditors trust the controls","Usually the cheapest and quickest. We cost it beside every ledger option"],
          ["Permissioned ledger run by the agency or a group of agencies (for example Hyperledger Fabric)","Records shared by several agencies, levels of government or contractors","Needs a governance agreement, an authorized hosting environment and someone to run nodes; see our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"],
          ["Public chain anchoring","Independent public proof that records existed unchanged, such as published datasets or recorded documents","Only fingerprints go public; choose a network and anchoring method that will last as long as the records"],
          ["Verifiable credentials with trust lists","Mobile IDs, permits and licences checked by many relying parties","Wallet support, revocation and privacy; a ledger is optional"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). Authorization, records law and governance matter more than the chain. Whatever platform you choose, plan how records move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel and authorizing officials should confirm how each rule applies."
      },
      {
        type: "subheading",
        text: "Security authorization"
      },
      {
        type: "paragraph",
        text: "Federal agencies may use cloud services only with FedRAMP authorization. FedRAMP published consolidated rules in June 2026 that become mandatory on 1 January 2027 ([FedRAMP](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/)). \"FedRAMP Ready\" is a formal marketplace status that requires an accepted third-party readiness assessment, so we do not claim it. Many states use GovRAMP, the former StateRAMP, renamed in February 2025. Criminal justice systems follow the FBI CJIS Security Policy, now version 6.1, and systems handling federal tax information follow IRS Publication 1075. We build to the NIST SP 800-53 controls behind these frameworks and support the agency's authorization."
      },
      {
        type: "subheading",
        text: "Records management and public records laws"
      },
      {
        type: "paragraph",
        text: "Federal records must be scheduled and disposed of under National Archives rules, and states have their own records and public records laws. Blockchain entries can be records. Designs must let the agency follow its schedules, respond to FOIA and state open-records requests, and protect exempt information."
      },
      {
        type: "subheading",
        text: "Procurement law"
      },
      {
        type: "paragraph",
        text: "The Procurement Integrity Act and FAR 3.104 forbid disclosing bid, proposal and source-selection information before award. Sealed bids are opened in public ([FAR 14.402-1](https://www.acquisition.gov/far/14.402-1)), but negotiated proposals are not. The FAR is being rewritten through a government-wide overhaul, so check current deviations. State and local procurement codes add their own rules."
      },
      {
        type: "subheading",
        text: "Identity and credentials"
      },
      {
        type: "paragraph",
        text: "Identity proofing for public services follows NIST SP 800-63-4. TSA's 2024 rule allows mobile driver's licences from REAL ID-compliant states with a waiver, and states issue them under their own motor vehicle laws. Privacy laws limit what an issuer may learn about where a credential is used."
      },
      {
        type: "subheading",
        text: "State laws on blockchain records"
      },
      {
        type: "paragraph",
        text: "Several states recognize blockchain records and signatures: Arizona since 2017 ([A.R.S. 44-7061](https://www.azleg.gov/ars/44/07061.htm)), Vermont's rule making certain blockchain records self-authenticating evidence, Illinois's Blockchain Technology Act effective 2020, and Tennessee's 2018 amendments. These laws allow blockchain records; they do not require them or override records retention."
      },
      {
        type: "subheading",
        text: "Accessibility"
      },
      {
        type: "paragraph",
        text: "Public entities must meet WCAG 2.1 Level AA for web content and apps under the 2024 ADA Title II rule, now due from 26 April 2027 for entities serving 50,000 or more people and 26 April 2028 for smaller ones ([Federal Register](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)). Federal agencies follow Section 508."
      },
      {
        type: "subheading",
        text: "Elections"
      },
      {
        type: "paragraph",
        text: "Voting systems are certified against the Election Assistance Commission's Voluntary Voting System Guidelines 2.0, adopted in February 2021; the first system certified to them was announced in July 2025 ([EAC](https://www.eac.gov/news/2025/07/10/eac-announces-first-certified-voting-system-voluntary-voting-system-guidelines-vvsg)), and state law adds its own certification. Audit and custody records sit outside the certified voting system and must not connect to it."
      },
      {
        type: "heading",
        text: "The CIVIC Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver government blockchain projects in five stages. Each ends with a document your team and authorizing officials can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Catalogue records and obligations","Map records, decisions, parties and verifiers; list security, records, procurement, privacy, accessibility and election rules; identify what must stay confidential","Records and Obligations Map","2–4 weeks"],
          ["2. Inspect fit and architecture","Compare a ledger with an audit log or signed database; choose network, hosting and authorization path; cost each option","Fit and Architecture Assessment, with a no-build option","3–6 weeks"],
          ["3. Validate controls and build","Smart contracts, fingerprinting services, integrations, key management, NIST SP 800-53 control documentation, accessibility testing","Tested release, control documentation and accessibility report","12–28 weeks"],
          ["4. Introduce a pilot","Independent security review; one program, office or record type; parallel run with existing processes","Review report and pilot results","8–16 weeks"],
          ["5. Carry on and maintain","Authorization support, more record types and agencies, monitoring, key rotation, records schedule checks","Operations Runbook and annual review","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete and do not include the agency's procurement or authorization time, which often takes longer than the build. Skipping the first two stages usually costs about twice their length in rework."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes and exclude agency procurement and authorization costs."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","3–6 weeks"],
          ["Single smart contract (for example a fingerprint registry or trust list), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Records anchoring added to an existing agency system","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Audit trail pilot (one program or record type)","$80,000; $150,000–$200,000 for mid-range builds","12–24 weeks"],
          ["Multi-agency network with governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: authorized hosting, node operation, key management, security monitoring, accessibility maintenance and annual reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of offices, agencies and contractors, and who runs the network",
          "Integrations: e-procurement, ERP, case management, recorder, motor vehicle and election systems",
          "Security authorization: FedRAMP, GovRAMP, CJIS or IRS Publication 1075 scope",
          "Records, privacy, accessibility and procurement requirements",
          "Review depth: security assessment, penetration testing and accessibility audits"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "One agency that controls the system and whose auditors trust its controls: an append-only audit log is simpler.",
          "Records that are not yet digitized or cleaned: fix the records first, as Cook County found.",
          "Any form of internet or blockchain voting: we do not build it.",
          "Benefits delivery: existing EBT and payment rails work; use a ledger only for cross-agency integrity checks.",
          "Programs that need to publish confidential bid, case or personal data to be useful: the law will not allow it.",
          "Projects with no budget for authorization, operations and maintenance after the pilot."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Government Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A platform demo","A records and obligations map, with a no-build option"],
          ["Confidential data","\"Fully transparent and public\"","Fingerprints only; records released as law allows"],
          ["Records retention","Not considered","Designed around retention schedules and FOIA"],
          ["Security authorization","\"FedRAMP-ready\" claims","NIST SP 800-53 controls documented to support the agency's authorization; no readiness claims we do not hold"],
          ["Fraud claims","\"Eliminates fraud\"","Audit trails and cross-checks, with limits explained"],
          ["Elections","Online or blockchain voting","Custody and audit records only"],
          ["Evidence","Unsourced waste figures","GAO and agency sources; illustrative case studies labelled as such"],
          ["Where we are not the right choice","Rarely stated","We do not certify voting systems, issue credentials, hold FedRAMP authorization or give legal advice; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Public-Sector Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for real estate](/industries/blockchain-development-real-estate) for deeds, title records and recording.",
          "[Blockchain development for education](/industries/blockchain-development-education) for academic credentials.",
          "[Blockchain customer identity management](/comparison/blockchain-customer-identity-management) for verifiable credential and identity patterns.",
          "[Government procurement blockchain](/service/blockchain-government-solutions) for procurement audit trails.",
          "[Blockchain architecture design](/process/blockchain-architecture-design) for platform and governance choices.",
          "[Crypto wallet key management](/process/crypto-wallet-key-management) for signing key custody.",
          "[Blockchain in government: 2025 roundup](/listicles/blockchain-news-government-2025) for recent public-sector programs.",
          "[Blockchain for government use cases](/comparison/blockchain-government-solutions) for a short list of use cases.",
          "[Government blockchain services overview](/service/blockchain-development-government) for a short summary of the same services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does government blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Adding records anchoring to an existing agency system starts from $15,000. An audit trail pilot for one program or record type starts from about $80,000, with mid-range pilots at $150,000–$200,000. A multi-agency network starts from about $350,000. Authorized hosting, security monitoring and annual reviews are running costs on top, and agency procurement and authorization costs are separate."
      },
      {
        question: "How long does a government blockchain project take?",
        answer: "An assessment takes 3–6 weeks. A pilot typically takes 12–24 weeks of build, followed by a parallel run with existing processes. A multi-agency network takes 36–52 weeks. These times assume the records map and architecture are agreed first, and they do not include procurement or security authorization, which often take longer."
      },
      {
        question: "Should government use a public or a permissioned blockchain?",
        answer: "Usually permissioned. Most government ledgers run on networks operated by the agency or a group of agencies in authorized hosting, so every node operator is known and the system can pass FedRAMP, GovRAMP or state review. Public chains are suitable only for anchoring fingerprints of records that can be shown publicly. We also cost an audit log with no chain."
      },
      {
        question: "Is blockchain appropriate for online voting?",
        answer: "No. The National Academies advised in 2018 that internet voting should not be used until strong guarantees of security and verifiability exist, and federal agencies rate electronic ballot return as high risk. Blockchain does not solve voter authentication, coercion or device security. A ledger can help with chain-of-custody and audit records around paper ballots and certified systems."
      },
      {
        question: "What certifications are required for government blockchain systems?",
        answer: "It depends on the data and the agency. Federal cloud services need FedRAMP authorization, which is moving to new rules mandatory from January 2027. Many states use GovRAMP. Criminal justice data needs the CJIS Security Policy, federal tax information needs IRS Publication 1075, and most federal systems use NIST SP 800-53 controls. Public-facing parts must also meet accessibility rules."
      },
      {
        question: "Can blockchain stop procurement fraud?",
        answer: "It can make tampering with the record of a procurement visible: if a bid's time, a score or an award decision is changed after it was recorded, the fingerprint will not match. It cannot stop a dishonest evaluator from recording a dishonest score, and bid contents must stay confidential until award under the Procurement Integrity Act. It is an audit tool, not a fraud cure."
      },
      {
        question: "Can benefits be paid on a blockchain?",
        answer: "We found no US benefits program paying in blockchain tokens; SNAP and other programs use EBT cards and bank payments, and USDA's modernization pilots are mobile EBT. A ledger is more useful behind the scenes, as a shared, signed record of eligibility checks and payment decisions that helps agencies catch duplicate or improper payments."
      },
      {
        question: "Can a county put land records on a blockchain?",
        answer: "A county can anchor fingerprints of recorded documents on a ledger so anyone can check they have not been altered, as Bergen County, New Jersey, began doing in 2025. The county's recorded document and index remain the legal record under state recording law. Cook County's 2017 pilot found that clean, digitized records were needed first."
      },
      {
        question: "How do mobile driver's licences relate to blockchain?",
        answer: "Mobile driver's licences follow the ISO/IEC 18013-5 standard and do not require a blockchain. A ledger can hold the trust list of issuing authorities' keys and revocation status that verifiers check, but most states use certificate-based trust lists. TSA accepts mobile licences from states granted a waiver under its 2024 rule."
      },
      {
        question: "Do blockchain records count as government records?",
        answer: "Yes, if they record government business. Federal records include recorded information regardless of form, and the National Archives says existing records rules apply to blockchain. That is why we keep records in systems that follow retention schedules and FOIA, and put only fingerprints on the ledger."
      },
      {
        question: "Is a blockchain record admissible as evidence?",
        answer: "Several states address this. Vermont allows certain blockchain records to be self-authenticating with a sworn declaration, and Arizona and Illinois recognize blockchain signatures and records. Admissibility still depends on the court and the rules of evidence; a fingerprint helps show a record is unchanged, not that its contents are true."
      },
      {
        question: "How do you handle accessibility for public-facing parts?",
        answer: "Any portal, wallet or verification page a public entity provides must meet WCAG 2.1 Level AA under the 2024 ADA Title II rule, now due from April 2027 or April 2028 depending on the entity's size, and federal agencies follow Section 508. We test against these standards during the build and document the results."
      }
    ],
    cta: {
      title: "Discuss Your Government Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your records, decisions, parties and verifiers and the rules that apply, 2) we compare a ledger with an audit log or signed database and a no-chain option, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Government Project Assessment"
    }
  },
  {
    id: 14,
    slug: "blockchain-development-hr",
    title: "Blockchain Development for HR and Workforce — Work History and Credential Verification, Candidate Identity, Stablecoin Contractor Payouts and Portable Records",
    excerpt: "Blockchain development for HR: verifiable work history and credentials, candidate identity checks, stablecoin contractor payouts and portable records.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "24 min read",
    image: "/assets/hr-industry.svg",
    hero: {
      badge: "HR & WORKFORCE",
      title: "Blockchain Development for HR: Verification, Payroll, Work Records",
      description: "We design and build verification and payment systems for employers, staffing firms, screening companies, HR platforms and employer-of-record providers: checks of work history and credentials, candidate identity checks, contractor payouts in regulated stablecoins and portable work records. Worker data stays in HR and screening systems, and background-check, immigration, wage, tax, privacy and sanctions rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "FCRA, I-9 and wage rules mapped",
      "No candidate data on-chain",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for HR is the design and engineering of systems that let employers check signed records of a candidate's work history, education and licences, confirm who the candidate is, and pay contractors across borders, using verifiable credentials, shared ledgers and regulated stablecoins where they help, so that employers, workers, screening firms and payroll providers can each check the same record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for HR Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that hire, screen, onboard and pay people: employers and their HR and talent teams, staffing firms, background screening companies, HR and payroll software providers, employer-of-record and contractor-management platforms. The common problem is trusting claims about people, such as where they worked, what they studied and who they are, and paying them quickly and lawfully wherever they live."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses and a case study: employee credential verification, international contractor payments, portable skills records, and a stablecoin contractor payroll example. All stay and are expanded below, with corrections. Credential checks now include candidate identity, because fake applicants using stolen identities are a growing problem. Contractor payments are described alongside the wage, tax and sanctions rules that apply. And the payroll example is labelled as what it is: an illustrative scenario, not a verified client result."
      },
      {
        type: "paragraph",
        text: "Credential issuance by universities, colleges and training providers is covered on our page on [blockchain development for education](/industries/blockchain-development-education). Cross-border business payments in general are covered on [blockchain development for fintech](/industries/blockchain-development-fintech), and self-sovereign identity on our [blockchain customer identity management](/comparison/blockchain-customer-identity-management) comparison. This page covers the employer: checking candidates, onboarding them and paying the workforce."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On an HR project the first deliverable is not a smart contract. It is a hiring and payment map: which checks are made, by whom and with what consent, which records come from which issuers, how workers are classified and paid in each country, and which background-check, anti-discrimination, immigration, wage, tax, privacy and sanctions rules apply."
      },
      {
        type: "heading",
        text: "The Workforce Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most hiring data already sits in applicant tracking systems, background screening platforms, HR information systems and payroll. A ledger or signed credential is worth adding only where several organizations must rely on the same claim about a worker and none of them should control it alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where verifiable records can help"],
        rows: [
          ["Discrepancies found in screening","In HireRight's 2025 survey of more than 1,000 HR, risk and talent professionals, over three-quarters had found candidate discrepancies in the previous 12 months, with employment history the most common type in some regions ([Business Wire](https://www.businesswire.com/news/home/20250605004980/en))","Signed records of employment dates and roles from former employers, checked against the candidate's claims"],
          ["Fake candidates and stolen identities","The FBI warned in 2022 of applicants using deepfakes and stolen personal data to apply for remote technology jobs ([FBI IC3](https://www.ic3.gov/PSA/2022/PSA220628)). In June 2025 the Justice Department announced actions against North Korean remote IT worker schemes, including searches of 29 suspected laptop farms in 16 states ([DOJ](https://www.justice.gov/opa/pr/justice-department-announces-coordinated-nationwide-actions-combat-north-korean-remote))","Identity proofing bound to the credentials a candidate presents, so a borrowed record does not pass"],
          ["Slow last-mile contractor payments","Swift reported in October 2024 that 90% of cross-border payments on its network reach the destination bank within an hour, but only 43% reach the end customer's account in that time ([Swift](https://www.swift.com/news-events/press-releases/swift-cross-border-payment-processing-speed-stretches-further-ahead-g20-target))","Stablecoin payouts that reach the contractor's wallet in minutes, with local conversion handled by a regulated provider"],
          ["Work records that do not travel","LinkedIn reported more than 100 million verified members in December 2025, most of them through workplace verification ([LinkedIn](https://news.linkedin.com/2025/verified--linkedin-crosses-100m-member-milestone)), showing demand for checkable work records","Records in open standards that the worker holds and shares with any employer"]
        ]
      },
      {
        type: "paragraph",
        text: "None of these figures shows that a blockchain stops hiring fraud. Most discrepancies concern employment history and criminal records, not forged diplomas, and a valid credential in the wrong hands is still fraud. What verifiable records do is make the checks faster, consistent and harder to fake, while the employer keeps its legal duties."
      },
      {
        type: "heading",
        text: "What Happened to Workforce Credential and Payroll Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["The Work Number (Equifax)","Central database of employment and income records used by employers and lenders, operated as a consumer reporting agency under FCRA ([CFPB](https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/work-number/))","Operating, with no blockchain. Any new verification network competes with or connects to services like it"],
          ["LinkedIn verification","Free identity and workplace verification from April 2023, including Microsoft Entra Verified ID for work email checks ([LinkedIn](https://news.linkedin.com/2023/april/linkedin-s-new-verification-features-include-clear--microsoft-en))","Operating; more than 100 million verified members by December 2025"],
          ["Velocity Network Foundation","Nonprofit network for career credentials using W3C verifiable credentials, with a career wallet from 2022 and a 1EdTech partnership in 2024 ([1EdTech](https://www.1edtech.org/1edtech-article/1edtech-consortium-and-velocity-network-foundation-partner-to-expand-the-use-of))","Operating as of 2025; no 2026 news found"],
          ["HR Open LER-RS standard","Learning and employment record resume standard from HR Open Standards, carrying 1EdTech Open Badges and comprehensive learner records ([1EdTech](https://1edtech.org/1edtech-article/1edtech-and-hr-open-improve-learning-to-employment-with-updated-standard/410921))","Published and maintained; adoption growing through HR platforms"],
          ["Deel stablecoin payouts","Payroll and contractor platform adding stablecoin salary payouts with MoonPay, live from about May 2026 ([Deel](https://www.deel.com/blog/introducing-stablecoin-salary-payouts/))","Operating (vendor-reported). Workers choose stablecoins inside a normal payroll product"],
          ["Visa stablecoin settlement","USDC settlement for US card issuers and acquirers launched in December 2025 ([Visa](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21951.html))","Operating; shows stablecoins moving into mainstream payment plumbing"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: verification that lasted sits inside tools employers already use, such as the professional network, the screening provider or the HR platform, and uses open credential standards rather than a new chain. Stablecoin payouts that lasted are an option inside regulated payroll and contractor platforms, not a separate crypto app the worker has to learn."
      },
      {
        type: "heading",
        text: "Three Failure Modes in HR Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Verifying the document, not the person"
      },
      {
        type: "paragraph",
        text: "The live version of this page said a verifiable blockchain credential \"cannot be faked\". A signed credential does show who issued it and that it was not changed, but it says nothing about whether the person presenting it is the person it was issued to. Fake candidates using stolen identities and deepfaked interviews pass a document check easily. A signature also proves nothing about a diploma mill or a stolen issuer key. We bind credentials to identity proofing at the right moments, check issuers against trusted registries, and keep the Form I-9 process in place."
      },
      {
        type: "subheading",
        text: "2. Paying wages in a form the law does not allow"
      },
      {
        type: "paragraph",
        text: "Federal rules require wages to be paid in cash or a negotiable instrument payable at par ([29 CFR 531.27](https://www.law.cornell.edu/cfr/text/29/531.27)), and states add their own wage payment rules; the GENIUS Act does not make stablecoins legal tender. Employees' crypto pay is taxable wages subject to withholding, and contractor payouts need 1099 reporting for US payees and sanctions screening for everyone. A payout contract that ignores these rules creates wage claims and tax exposure. We start from the worker's classification and country and design the payout around the rules, usually offering stablecoins as an option for contractors outside the US."
      },
      {
        type: "subheading",
        text: "3. A background check outside the Fair Credit Reporting Act"
      },
      {
        type: "paragraph",
        text: "A company that assembles information about candidates for employers to use in hiring can be a consumer reporting agency under FCRA, with duties of accuracy, disputes and adverse-action notices. Employers must give a standalone disclosure and get written authorization before ordering a report ([15 U.S.C. 1681b](https://www.law.cornell.edu/uscode/text/15/1681b)). A ledger that records negative information permanently cannot meet the duty to correct it. We keep reports and personal data in systems that can be corrected, record only consents, credential checks and their results, and work with licensed screening firms."
      },
      {
        type: "heading",
        text: "Use Cases for Employers, Screening Firms and HR Platforms"
      },
      {
        type: "subheading",
        text: "Employment history and reference verification"
      },
      {
        type: "paragraph",
        text: "Former employers, or their HR platforms, issue signed credentials stating job title, dates and, where the worker consents, other details. A new employer checks the signature, the issuer and the revocation status, instead of waiting for a call or a third-party database lookup. This targets the most common type of discrepancy, employment history."
      },
      {
        type: "subheading",
        text: "Education and licence checks"
      },
      {
        type: "paragraph",
        text: "Candidates share diplomas, certificates and professional licences issued as verifiable credentials by schools, training providers and licensing boards, and the employer's applicant tracking system checks them automatically. Issuance by schools is covered on our [education page](/industries/blockchain-development-education); credentials not yet issued digitally still go through traditional verification."
      },
      {
        type: "subheading",
        text: "Candidate identity and remote hiring"
      },
      {
        type: "paragraph",
        text: "For remote roles, identity proofing at application, interview and start date is tied to the credentials the candidate presents, using government ID checks that follow NIST guidance and, where appropriate, reusable verified identity credentials. The system flags when the person, device or bank details change between offer and start, a common sign of fake-worker schemes."
      },
      {
        type: "subheading",
        text: "Contractor payouts in stablecoins"
      },
      {
        type: "paragraph",
        text: "Companies paying contractors in many countries can offer payouts in a regulated US dollar stablecoin, delivered to the contractor's wallet in minutes, with conversion to local currency through licensed providers. Every payout is screened against sanctions lists, recorded for 1099 or local tax reporting, and reconciled with the contractor's invoice. Our [illustrative stablecoin payroll case study](/case-studies/case-study-stablecoin-payroll-protocol) shows an example scenario, not a verified client result."
      },
      {
        type: "subheading",
        text: "Employee payroll"
      },
      {
        type: "paragraph",
        text: "Employees in the US are paid in dollars through payroll; any stablecoin feature for employees has to be an optional, revocable conversion after a lawful wage payment, set up with employment counsel. Most of the value for employees is in faster, verifiable pay records rather than in paying wages in crypto."
      },
      {
        type: "subheading",
        text: "Portable skills and learning and employment records"
      },
      {
        type: "paragraph",
        text: "Workers can hold records of skills, training, licences and work history in open formats, such as the HR Open LER-RS standard and Open Badges 3.0, and share them with any employer, staffing firm or workforce program. Gig workers with many short engagements gain the most, because no single employer holds their full history."
      },
      {
        type: "subheading",
        text: "Onboarding and compliance records"
      },
      {
        type: "paragraph",
        text: "Signed records of consents, policy acknowledgements, training completions and right-to-work checks give employers and auditors a tamper-evident trail. Form I-9 itself stays in the employer's system, and remote document examination is available only to employers in good standing with E-Verify."
      },
      {
        type: "heading",
        text: "How a Verified Hire Moves from Application to First Payout"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a remote hire who may be an employee or a contractor."
      },
      {
        type: "list",
        items: [
          "Step 1: Consent: the candidate receives the standalone FCRA disclosure and authorizes any background check; consents are recorded.",
          "Step 2: Share: the candidate shares credentials, such as past employment, degrees and licences, from a wallet or profile.",
          "Step 3: Verify: the employer's system checks each credential's signature, issuer and revocation status, and flags gaps for traditional verification.",
          "Step 4: Confirm identity: identity is proofed against government ID and bound to the credentials, and checked again at offer and start date.",
          "Step 5: Screen: any background check runs through a consumer reporting agency, with pre-adverse and adverse action steps if needed.",
          "Step 6: Classify and onboard: the worker is classified as employee or contractor under the rules of their country, and Form I-9, W-4, W-9 or W-8BEN are completed.",
          "Step 7: Pay: employees are paid in dollars through payroll; contractors can choose bank or stablecoin payouts, each screened against sanctions lists and recorded for tax reporting."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 4 and 6: making sure the person is who the credentials say, and classifying the worker correctly. If either is wrong, the cleanest credential check and the fastest payout do not help."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain (if a ledger is used)","Off-chain"],
        rows: [
          ["Issuers","Issuer identifiers, public keys, trust registry entries","Accreditation and licensing evidence"],
          ["Credentials","Nothing about the worker; at most revocation status lists","Signed credentials held by the worker; issuer records"],
          ["Checks and consents","Fingerprints of consent records and check results, with time","The consent forms, background reports, identity documents"],
          ["Identity","Nothing","ID images, biometrics, liveness results"],
          ["Payouts","Stablecoin transfers to contractor wallets; payment references","Bank details, tax forms, invoices, sanctions screening records"],
          ["Work records","Nothing about the worker","Employment records in the employer's HRIS"]
        ]
      },
      {
        type: "subheading",
        text: "Why worker data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Background reports, identity documents and employment records are personal data covered by FCRA, state privacy laws and, for workers abroad, local laws such as the GDPR. Many must be correctable or deleted. A ledger entry is hard to remove, so we never write worker data to it, only fingerprints, statuses and payments."
      },
      {
        type: "subheading",
        text: "Do you need a blockchain at all?"
      },
      {
        type: "paragraph",
        text: "Often not. Verifiable credentials can be checked without any ledger, and a trusted screening provider or HR platform can host issuer lists. A ledger helps when several competing employers, staffing firms or platforms need a shared trust registry, or when payouts themselves move on a public network as stablecoins. We cost the no-ledger option on every project."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A credential that no applicant tracking system can read does not help a recruiter. We use the standards HR platforms are adopting: W3C Verifiable Credentials 2.0 and Bitstring Status List, W3C Recommendations since May 2025 ([W3C](https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation)); HR Open Standards including LER-RS; 1EdTech Open Badges 3.0 and CLR 2.0; and NIST SP 800-63 for identity proofing. On the business side we connect to applicant tracking systems, HR information systems such as Workday, SAP SuccessFactors and UKG, background screening providers, identity verification vendors, payroll and contractor-management platforms, and stablecoin payout and on- and off-ramp providers. Signing and payout keys sit in hardware or managed key services; see our guide to [crypto wallet key management](/process/crypto-wallet-key-management)."
      },
      {
        type: "heading",
        text: "Choosing a Platform for an HR Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: verifiable credentials checked against issuer lists hosted by a trusted provider","One employer or screening provider checking credentials from known issuers","Usually the cheapest and quickest. We cost it beside every ledger option"],
          ["Shared trust registry on a permissioned ledger","A group of employers, staffing firms or platforms that issue and accept each other's work credentials","Needs a governance agreement and someone to run nodes"],
          ["Stablecoin payouts through a regulated provider","Contractor payouts across many countries","Provider licensing, payee onboarding, sanctions screening, tax reporting, local conversion"],
          ["Custom stablecoin payout contracts","Platforms paying large numbers of contractors with their own treasury","Key management, smart contract review and the same compliance duties"],
          ["Use an existing network or HR platform feature","Employers that want credential checks or stablecoin payouts without building","Integrate; check data rights and exit terms"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). Consent, identity proofing and classification matter more than the chain. Whatever platform you choose, plan how records and payouts move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal or tax advice. Your employment and tax counsel should confirm how each rule applies."
      },
      {
        type: "subheading",
        text: "Background checks and the Fair Credit Reporting Act"
      },
      {
        type: "paragraph",
        text: "Employers must give a standalone written disclosure and get written authorization before ordering a consumer report, provide a copy of the report and a summary of rights before taking adverse action, and send an adverse action notice afterwards. Screening firms that assemble reports are consumer reporting agencies with accuracy and dispute duties. The FTC and the Consumer Financial Protection Bureau share oversight ([15 U.S.C. 1681m](https://www.law.cornell.edu/uscode/text/15/1681m))."
      },
      {
        type: "subheading",
        text: "Anti-discrimination and fair-chance hiring"
      },
      {
        type: "paragraph",
        text: "Title VII still prohibits discrimination in how employers use criminal records, although the EEOC rescinded its 2012 guidance on arrest and conviction records in October 2026 ([EEOC](https://www.eeoc.gov/newsroom/eeoc-votes-rescind-enforcement-guidance-arrest-and-conviction-records)). Many states and cities have fair-chance or ban-the-box laws limiting when employers can ask about records. Automated screening rules built on credentials must respect them."
      },
      {
        type: "subheading",
        text: "Form I-9 and E-Verify"
      },
      {
        type: "paragraph",
        text: "Every US hire needs a Form I-9. Since 1 August 2023, employers in good standing with E-Verify may examine documents remotely under a DHS alternative procedure ([USCIS](https://www.uscis.gov/i-9-central/remote-examination-of-documents)). Digital credentials can support identity checks but do not replace the I-9 document review."
      },
      {
        type: "subheading",
        text: "Worker classification"
      },
      {
        type: "paragraph",
        text: "The Department of Labor stopped enforcing its 2024 independent contractor rule in May 2025 and issued a final rule in November 2026 that rescinds it, effective 22 January 2027 ([DOL](https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking)). States apply their own tests, and workers abroad are governed by local law. Misclassification affects wages, tax and benefits, whatever the payment method."
      },
      {
        type: "subheading",
        text: "Wages, tax reporting and payment medium"
      },
      {
        type: "paragraph",
        text: "Wages must be paid in cash or a negotiable instrument payable at par under federal rules, with stricter state rules in places such as Colorado and California. Crypto paid as wages is taxable at its fair market value and reported on Form W-2; payments to US contractors are reported on Form 1099-NEC, with the threshold raised to $2,000 for payments after 2025 ([IRS](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)). Brokers report digital asset sales on Form 1099-DA from 2025."
      },
      {
        type: "subheading",
        text: "Stablecoins and sanctions"
      },
      {
        type: "paragraph",
        text: "Payment stablecoins have a federal framework under the GENIUS Act of July 2025, which takes effect on 18 January 2027; the OCC issued its final implementing rule in October 2026. See our [summary of US stablecoin legislation](/news/us-stablecoin-legislation). OFAC's 2021 guidance applies sanctions obligations equally to virtual currency, so payouts need screening of payees, countries and wallet addresses ([OFAC](https://ofac.treasury.gov/recent-actions/20211015))."
      },
      {
        type: "heading",
        text: "The HIRED Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver HR blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Hiring and payment map","Map checks, consents, issuers, identity steps, worker classifications, countries and payout routes; list FCRA, EEOC, I-9, wage, tax, privacy and sanctions rules","Hiring and Payment Map","1–3 weeks"],
          ["2. Inspect fit and architecture","Compare credential checks with and without a ledger, existing networks and platform features, and payout providers; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Realize the build","Credential verification, identity integration, consent records, payout contracts or provider integration, sanctions screening, tax data, ATS, HRIS and payroll integration","Tested release and integration test report","8–20 weeks"],
          ["4. Evaluate in a pilot","Independent security review; one role family, country or contractor group; parallel run with current checks and payments","Review report and pilot results","8–12 weeks"],
          ["5. Deploy and maintain","More roles, issuers and countries; monitoring; key rotation; updates for rule changes","Operations Runbook and quarterly compliance review","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework. We measure the pilot on time to verify, discrepancies caught, payout time and cost, and compliance exceptions."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Credential verification added to an existing ATS or HR platform","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Stablecoin contractor payout integration through a regulated provider","$15,000; $40,000–$80,000 for mid-range builds","6–14 weeks"],
          ["Single smart contract (for example a payout or trust registry contract), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Verification and payout platform pilot","$80,000; $150,000–$200,000 for mid-range builds","12–20 weeks"],
          ["Multi-employer credential network with governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: hosting, identity verification and screening fees, payout provider and conversion fees, key management, compliance monitoring and annual reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of hires, issuers, countries and contractors",
          "Integrations: ATS, HRIS, payroll, screening, identity and payout providers",
          "Classification and payout rules by country",
          "Regulatory scope: FCRA, fair-chance laws, I-9, wage, tax, privacy and sanctions",
          "Review depth: smart contract audit, security testing and compliance review"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "Degree checks that a clearinghouse or screening provider already returns quickly: integrate with it.",
          "One employer checking its own internal records: an HR system is enough.",
          "Paying US employees their wages: use payroll in dollars.",
          "Contractors in countries where stablecoin conversion is unreliable or restricted: use local payout providers.",
          "Background reports or adverse information that must be correctable: keep them in systems that can be corrected.",
          "Programs where workers will not keep or share credentials: start with employer-to-employer verification."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical HR Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A credential wallet or token","A hiring and payment map, with a no-build option"],
          ["Fraud claims","\"Credentials cannot be faked\"","Issuer checks plus identity proofing, with limits explained"],
          ["Candidate data","Sometimes hashed on-chain","No candidate data on-chain; consents and results only"],
          ["Background checks","Outside FCRA","Through consumer reporting agencies with FCRA steps"],
          ["Payroll","\"Pay everyone in USDC\"","Dollars for employees; stablecoin option for contractors with tax and sanctions controls"],
          ["Evidence","Unsourced cost-per-hire and fraud figures","Sourced, dated figures; illustrative case studies labelled as such"],
          ["Standards","Proprietary formats","W3C VC 2.0, HR Open LER-RS, Open Badges 3.0"],
          ["Where we are not the right choice","Rarely stated","We do not run background checks, act as employer of record, give legal or tax advice or hold customer funds; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for HR Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for education](/industries/blockchain-development-education) for diplomas, transcripts and badges issued by schools.",
          "[Blockchain development for fintech](/industries/blockchain-development-fintech) for cross-border payments and stablecoin products.",
          "[Blockchain customer identity management](/comparison/blockchain-customer-identity-management) for identity and verifiable credential patterns.",
          "[Smart contract development](/service/smart-contract-development) for payout and registry contracts.",
          "[Crypto wallet development](/service/crypto-wallet-development) for worker and contractor wallets.",
          "[Illustrative cross-border payment case study](/case-studies/case-study-cross-border-payment-blockchain): an example scenario, not a verified client result.",
          "[HR blockchain services overview](/service/blockchain-development-hr) for a short summary of the same services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does HR blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Adding credential verification to an existing applicant tracking system or HR platform starts from $15,000, and a stablecoin contractor payout integration through a regulated provider also starts from about $15,000. A verification and payout platform pilot starts from about $80,000, with mid-range pilots at $150,000–$200,000. Screening, identity and payout fees are running costs on top."
      },
      {
        question: "How long does an HR blockchain project take?",
        answer: "An assessment takes 2–4 weeks. Integrations into existing platforms typically take 6–14 weeks, and a platform pilot 12–20 weeks of build followed by a parallel run with current checks and payments. A multi-employer credential network takes 36–52 weeks. These times assume the hiring and payment map is agreed first."
      },
      {
        question: "Do we need a blockchain to verify candidates' credentials?",
        answer: "Usually not. Verifiable credentials can be checked against the issuer's published keys and revocation lists with no ledger. A blockchain helps when several employers, staffing firms or platforms need a shared registry of trusted issuers that none of them controls alone. We cost both options."
      },
      {
        question: "Can we verify a job applicant's credentials on blockchain instantly?",
        answer: "Yes, for credentials the issuer has issued in a verifiable format: the check of signature, issuer and revocation status takes seconds. Paper or PDF credentials still need traditional verification until issuers adopt digital credentials. A fast credential check does not confirm the applicant's identity, so we pair it with identity proofing."
      },
      {
        question: "Can blockchain credentials stop resume fraud?",
        answer: "They can stop altered or forged credentials from passing a check, and signed employment records target the most common discrepancy, employment history. They cannot stop a candidate using someone else's genuine credentials or a diploma mill's signed certificate. Identity proofing, trusted issuer registries and the employer's own checks are still needed."
      },
      {
        question: "Is USDC payroll legal in the US?",
        answer: "For employees, wages must be paid in cash or a negotiable instrument payable at par under federal rules, and states add their own requirements, so employees are normally paid in dollars, with any stablecoin conversion optional and set up with counsel. Contractors can usually be paid in stablecoins by agreement, with 1099 reporting for US payees, sanctions screening and the GENIUS Act's rules from January 2027."
      },
      {
        question: "How are stablecoin payouts to contractors taxed and reported?",
        answer: "The fair market value in dollars on the payment date is income to the contractor. US contractors receive Form 1099-NEC when payments reach the threshold, which is $2,000 for payments after 2025. Non-US contractors working abroad usually provide Form W-8BEN and are taxed under local law. Contractors who sell stablecoins through a broker may also receive Form 1099-DA."
      },
      {
        question: "Does a blockchain background check have to follow the FCRA?",
        answer: "Yes, if it is a consumer report used for employment. The employer needs a standalone disclosure and written authorization, and must follow pre-adverse and adverse action steps; the screening firm has accuracy and dispute duties. Because negative information must be correctable, we never record background report contents on a ledger, only consents and check results."
      },
      {
        question: "How do you stop fake candidates and deepfake interviews?",
        answer: "By tying credentials to identity proofing against government ID at application, offer and start date, flagging changes in identity, device, location or bank details between those steps, and keeping the Form I-9 review in place. Federal agencies have warned about stolen identities and deepfakes in remote hiring, and verifiable credentials alone do not solve it."
      },
      {
        question: "What are portable work records, and who owns them?",
        answer: "They are records of a worker's employment, skills, training and licences, issued by employers and training providers in open formats such as HR Open's LER-RS and held by the worker. The worker decides who sees them, and any employer or staffing firm that supports the standard can check them. Issuers can revoke a record if it was issued in error."
      },
      {
        question: "Can a smart contract pay contractors automatically when work is approved?",
        answer: "Yes. Once an invoice or milestone is approved in your contractor-management system, a contract or payout provider can release payment in minutes, after sanctions screening and with tax data recorded. Classification still matters: paying a worker like a contractor does not make them one under the Department of Labor's or a state's test."
      },
      {
        question: "How does this integrate with our ATS and HRIS?",
        answer: "Through APIs. We connect credential verification to applicant tracking systems so checks run when a candidate applies, and identity, consent and payout records to HR information systems such as Workday, SAP SuccessFactors and UKG, and to payroll and contractor platforms. Recruiters see results in the tools they already use."
      }
    ],
    cta: {
      title: "Discuss Your HR Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your checks, consents, worker classifications, countries and payout routes and the rules that apply, 2) we compare credential checks with and without a ledger, existing platforms and payout providers, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request an HR Project Assessment"
    }
  },
  {
    id: 15,
    slug: "blockchain-development-proptech",
    title: "Blockchain Development for PropTech — Lease and Rent Records, Security Deposits, Tenant-Consented Rental History, Property Data and Building Performance",
    excerpt: "Blockchain development for proptech: lease and rent records within state law, tenant-consented rental history, property and building energy data.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "25 min read",
    image: "/assets/proptech-industry.svg",
    hero: {
      badge: "PROPTECH",
      title: "Blockchain Development for PropTech: Leases, Tenants, Building Data",
      description: "We design and build shared records for property managers, landlords, proptech platforms, lenders, appraisers, insurers and building owners: lease and rent records, security deposits, tenant-consented rental history, property data and building energy and maintenance data. Tenant data stays in property and screening systems, and landlord-tenant, FCRA, fair housing, payment and building performance rules are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "State landlord-tenant rules mapped",
      "No tenant data on-chain",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for proptech is the design and engineering of shared ledgers, smart contracts and integrations that record lease terms, rent and deposit events, tenant-consented rental history, property condition and building performance data, so that landlords, tenants, lenders, appraisers, insurers and regulators can each check the same record."
      },
      {
        type: "heading",
        text: "What Blockchain Development for PropTech Covers"
      },
      {
        type: "paragraph",
        text: "This page is for organizations that run, finance, insure or regulate buildings after they are bought: property managers and landlords, rent payment and leasing platforms, owners of commercial and multifamily buildings, lenders, appraisers and insurers, and the software companies that serve them. The common problem is property data held in many places, such as leases, ledgers, inspection reports, meter readings and maintenance logs, that several parties must trust."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: smart lease agreements, a property data network and IoT smart building integration, plus a tenant screening FAQ. All stay and are expanded below, with corrections. Lease automation is shown within state limits on late fees, deposits and payment methods. Tenant records are treated as consumer reports under the Fair Credit Reporting Act. And building data is tied to the benchmarking and performance standards that now apply in a growing number of cities and states."
      },
      {
        type: "paragraph",
        text: "Buying, selling, tokenizing and recording property, including deeds, title and closing escrow, is covered on our page on [blockchain development for real estate](/industries/blockchain-development-real-estate). Grid, renewable energy certificate and energy trading systems are covered on [blockchain development for energy](/industries/blockchain-development-energy). This page covers operating the building: leases, tenants, money, data and performance."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a proptech project the first deliverable is not a smart contract. It is a property data and obligations map: which properties, units and parties are in scope, which records each party creates and relies on, which payments flow and when, and which landlord-tenant, consumer reporting, fair housing, payment, building performance and privacy rules apply in each state and city."
      },
      {
        type: "heading",
        text: "The Property Problems a Shared Ledger Can Help With"
      },
      {
        type: "paragraph",
        text: "Most property data already sits in property management systems, payment processors, screening services and energy benchmarking tools. A ledger is worth adding only where several organizations must rely on the same record and none of them should control it alone. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where a ledger can help"],
        rows: [
          ["Errors in tenant screening","The CFPB reviewed about 26,700 complaints about tenant screening from 2019 to 2022, more than 16,000 of them about incorrect information ([CFPB](https://www.consumerfinance.gov/about-us/newsroom/cfpb-reports-highlight-problems-with-tenant-background-checks)). In October 2023 TransUnion's rental screening businesses agreed to pay $15 million over inaccurate eviction records ([Bloomberg Law](https://news.bloomberglaw.com/banking-law/transunion-to-pay-15-million-fine-over-renter-screening-1))","Rental history signed by the landlords who created it and shared with the tenant's consent, so records are traceable to their source and easier to dispute"],
          ["Rent history that does not count","The CFPB estimated in 2022 that rental payment data reached only about 1.7–2.3% of renters in the credit reporting system ([CFPB](https://files.consumerfinance.gov/f/documents/cfpb_tenant-background-checks-market_report_2022-11.pdf)). Fannie Mae and Freddie Mac now run positive rent reporting programs for multifamily properties ([Fannie Mae](https://www.fanniemae.com/about-us/what-we-do/positive-rent-payment-reporting))","A tenant-held record of on-time payments that other landlords can check"],
          ["Building performance rules","New York City's Local Law 97 charges $268 for each ton of carbon dioxide equivalent over a building's limit, every year, with first reports for 2024 ([NYC Buildings](https://www.nyc.gov/assets/buildings/pdf/ll97yr1.pdf)). The Institute for Market Transformation counts 16 US jurisdictions with building performance standards ([IMT](https://imt.org/bps))","Signed meter, retrofit and verification records that owners, tenants, lenders and regulators can check against reported results"],
          ["Property data collected again by every party","Appraisals submitted to Fannie Mae and Freddie Mac must use the redesigned UAD 3.6 dataset from 2 November 2026 ([Fannie Mae](https://singlefamily.fanniemae.com/uniform-mortgage-data-program/uniform-appraisal-dataset-uad))","Fingerprints of standard reports and inspections that lenders, appraisers and insurers can rely on without re-requesting documents"]
        ]
      },
      {
        type: "paragraph",
        text: "About 46 million US households rent their homes ([Census Bureau via FRED](https://fred.stlouisfed.org/series/ERNTOCCUSQ176N)). None of the figures above shows that a blockchain fixes screening errors or building emissions. A signed record traces data to its source; it does not make the source accurate."
      },
      {
        type: "heading",
        text: "What Happened to PropTech Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["Rentberry","Rental platform that raised money in a 2018 token sale to build blockchain leases and deposits","Operates as a conventional rental platform; no evidence the blockchain lease features were delivered"],
          ["ShelterZoom","Blockchain offer, acceptance and smart contract tools for real estate, announced 2017–2019","No recent activity found; treat as historical"],
          ["Roofstock onChain","Single-family rental homes held in LLCs and sold as NFTs on Ethereum from 2022","No activity found since 2023; current status not confirmed"],
          ["RealT","Tokenized Detroit rental homes; announced voluntary liquidation in July 2026 after investor payouts stopped and the city sued over code violations and unpaid taxes ([Michigan Public](https://www.michiganpublic.org/social-justice/2026-03-20/the-model-no-longer-works-crypto-landlords-detroit-enterprise-is-crumbling))","In liquidation. Covered on our real estate page; the lesson for proptech is that tokens do not run buildings"],
          ["Fannie Mae and Freddie Mac positive rent reporting","Multifamily programs that report on-time rent to credit bureaus, from 2021–2022","Operating, with no blockchain"],
          ["ENERGY STAR Portfolio Manager","The benchmarking tool behind most US building benchmarking and performance laws","Operating; funded for fiscal 2026 and moved to the Department of Energy in March 2026 ([Utility Dive](https://www.utilitydive.com/news/energy-star-gets-full-2026-funding-from-congress/811087/))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: the systems landlords and regulators actually use, such as rent reporting programs and Portfolio Manager, run without blockchain, while blockchain proptech that sold tokens or promised automated leases mostly stalled. A ledger is useful only as a shared, checkable layer on top of those systems."
      },
      {
        type: "heading",
        text: "Three Failure Modes in PropTech Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Code that breaks landlord-tenant law"
      },
      {
        type: "paragraph",
        text: "The live version of this page described automatic late fees and deposit release \"on inspection confirmation\". State law sets the rules: New York allows no late fee until rent is more than five days late and caps it at the lesser of $50 or 5% of monthly rent ([NY RPL 238-a](https://www.nysenate.gov/legislation/laws/RPP/238-A)); California requires deposits to be returned or itemized within 21 days ([Cal. Civ. Code 1950.5](https://california.public.law/codes/ca_civ_code_section_1950.5)) and requires landlords to accept at least one payment method that is neither cash nor electronic transfer ([Cal. Civ. Code 1947.3](https://law.justia.com/codes/california/code-civ/division-3/part-4/title-5/chapter-2/section-1947-3/)). A smart contract that charges a fee too early, holds a deposit past the deadline or accepts only on-chain payment breaks the law automatically. We write rules per state and city, keep a non-crypto payment option and let staff override the contract."
      },
      {
        type: "subheading",
        text: "2. A tenant record outside the FCRA and fair housing law"
      },
      {
        type: "paragraph",
        text: "A platform that assembles rental history, eviction or credit data for landlords to use in choosing tenants is very likely a consumer reporting agency, with duties of accuracy, disputes and adverse-action notices. Tenant-held credentials do not remove those duties. The Fair Housing Act also applies to screening criteria, and a permanent ledger entry cannot be corrected or removed when it is wrong. We keep screening data in systems that can be corrected, record only consents and signed payment history, and work with licensed screening providers."
      },
      {
        type: "subheading",
        text: "3. Building data nobody can trust"
      },
      {
        type: "paragraph",
        text: "A ledger proves a reading has not changed since it was recorded; it does not prove the meter was accurate or the device secure. Many smart building devices have weak security, and the FCC's US Cyber Trust Mark labeling program had not confirmed any labeled products by late 2026. We take energy data from utility feeds through the Green Button standard and from benchmarking tools where we can, sign data at the gateway, and treat device data as evidence to be checked, not as proof."
      },
      {
        type: "heading",
        text: "Use Cases for Landlords, Property Managers and Building Owners"
      },
      {
        type: "subheading",
        text: "Lease records and e-signatures"
      },
      {
        type: "paragraph",
        text: "Leases are signed electronically under the federal E-SIGN Act and state electronic transactions laws, and a fingerprint of each signed lease and amendment is recorded so landlord, tenant and later buyers or lenders can confirm which version is in force. Arizona and Tennessee also recognize smart contract terms by statute. The lease document, not the code, remains the legal agreement."
      },
      {
        type: "subheading",
        text: "Rent payments and autopay"
      },
      {
        type: "paragraph",
        text: "Rent can be paid by bank transfer, card, check or, where both sides agree, a regulated stablecoin, with each payment recorded against the lease. Recurring debits need the tenant's written authorization and a right to stop payment under Regulation E ([CFPB](https://www.consumerfinance.gov/rules-policy/regulations/1005/10/)). Late fees are calculated by the rules for that property's state and city, after the grace period."
      },
      {
        type: "subheading",
        text: "Security deposits"
      },
      {
        type: "paragraph",
        text: "Deposits can be held in a separate account or smart contract with a clear record of the amount, the move-in condition report and any deductions. The system tracks each state's return deadline and itemization rules, such as California's photo requirements, so deposits are returned or itemized on time. The landlord decides deductions; the contract records and pays them."
      },
      {
        type: "subheading",
        text: "Tenant-consented rental history"
      },
      {
        type: "paragraph",
        text: "A tenant can hold a record of on-time payments and lease history signed by past landlords and share it, with consent, when applying elsewhere. Where the record is used to decide on an application, the platform works with a consumer reporting agency and follows FCRA steps. Credit and eviction data stay with licensed screening providers, not on a ledger."
      },
      {
        type: "subheading",
        text: "Property data for lenders, appraisers and insurers"
      },
      {
        type: "paragraph",
        text: "Inspection reports, appraisals in the UAD 3.6 format, property data collections in the GSEs' uniform format, insurance inspections and capital expense records can be fingerprinted when created. A lender, appraiser or insurer can then check that the report they receive is the one originally filed, without asking the owner to send the same documents again."
      },
      {
        type: "subheading",
        text: "Building energy benchmarking and performance standards"
      },
      {
        type: "paragraph",
        text: "Meter data from utilities, retrofit records, verification reports and Portfolio Manager submissions can be recorded as signed, time-stamped entries. Owners facing Local Law 97, Washington's Clean Buildings Performance Standard or similar laws get a trail that shows how each reported number was produced, which helps with audits and green lease clauses shared with tenants."
      },
      {
        type: "subheading",
        text: "Maintenance, inspection and warranty records"
      },
      {
        type: "paragraph",
        text: "Work orders, inspection results, equipment warranties and service records signed by contractors and inspectors give owners, buyers and insurers a history they can check. This is often the simplest place to start, because the data is not personal and many parties need it."
      },
      {
        type: "subheading",
        text: "Access and smart home device records"
      },
      {
        type: "paragraph",
        text: "Access events and device status can be logged for audit, while access itself stays with the access control system. Device security and tenant privacy come first: we record events, not continuous tracking of residents."
      },
      {
        type: "heading",
        text: "How a Lease Moves from Application to Deposit Return"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a multifamily lease."
      },
      {
        type: "list",
        items: [
          "Step 1: Apply: the applicant consents to screening and, if they wish, shares a rental history credential; any consumer report comes through a screening provider under FCRA.",
          "Step 2: Sign: the lease is signed electronically and its fingerprint recorded, with the state and city rules for fees, deposits and payment methods attached to the unit.",
          "Step 3: Move in: the deposit is received and held as state law requires, and the move-in condition report with photos is fingerprinted.",
          "Step 4: Pay rent: each payment, by any method the tenant chooses, is recorded against the lease; late fees are applied only after the grace period and within the cap.",
          "Step 5: Maintain: work orders, inspections and resolutions are recorded with times and signatures.",
          "Step 6: Move out: the move-out inspection is recorded, deductions are itemized with photos, and the deposit is returned within the legal deadline.",
          "Step 7: Carry the history: the tenant can receive a signed record of on-time payments to share with a future landlord."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 6: handling screening data lawfully, and making sure the deposit is returned on time even when the inspection is late or disputed."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Leases","Fingerprints of signed leases and amendments, unit and rule references","The lease documents, tenant identities"],
          ["Payments","Payment status and references; stablecoin transfers if used","Bank and card details, amounts in clear where required"],
          ["Deposits","Deposit status, deadline, condition report fingerprints","Photos, deduction details, bank accounts"],
          ["Tenant history","Nothing about the tenant; at most issuer keys and revocation status","Signed credentials held by the tenant; screening reports"],
          ["Property data","Fingerprints of appraisals, inspections and property data reports","The reports themselves"],
          ["Building performance","Signed meter, retrofit and verification records","Raw interval data, device telemetry"]
        ]
      },
      {
        type: "subheading",
        text: "Why tenant data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Tenant identity, payment, screening and eviction data are regulated and must be correctable, and some must be deleted on request under state privacy laws. A ledger entry is hard to remove, so we keep tenant data in the property management and screening systems and record only fingerprints, statuses and consents."
      },
      {
        type: "subheading",
        text: "Why each party keeps its own system"
      },
      {
        type: "paragraph",
        text: "Landlords keep their property management systems, lenders their loan systems and owners their benchmarking tools. The ledger is a shared, checkable index of what each has signed, so the project does not depend on every party changing software."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A property record no other system can read does not help a lender or a regulator. We use the formats the industry already exchanges: MISMO-based mortgage datasets such as UAD 3.6 and the Uniform Property Dataset, ENERGY STAR Portfolio Manager data exchange, the Green Button standard for utility data, and W3C Verifiable Credentials for tenant-held records. On the business side we connect to property management systems such as Yardi, RealPage, Entrata and AppFolio, rent payment and screening providers, accounting systems, building management systems and IoT gateways through their APIs. Data from outside the ledger, such as utility and sensor feeds, comes in through [blockchain oracle integration](/process/blockchain-oracle-integration)."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a PropTech Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: property management software with an audit log and signed documents","A single operator managing its own portfolio","Usually the cheapest and quickest. We cost it beside every ledger option"],
          ["Permissioned ledger shared by owners, lenders and service providers (for example Hyperledger Fabric)","Property and building data shared across a portfolio's lenders, insurers and managers","Needs a governance agreement and someone to run nodes; see our [Hyperledger Fabric network setup](/service/hyperledger-fabric-network-setup)"],
          ["Public chain anchoring","Independent proof that a lease, inspection or performance report existed unchanged","Only fingerprints go public"],
          ["Verifiable credentials for tenant history","Tenants carrying rental history between landlords","FCRA and fair housing duties; consent and correction"],
          ["Stablecoin rent and deposit options","Landlords and tenants who both want them","Keep standard payment methods; deposit law still applies"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader comparison, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). State rules, consent and data quality matter more than the chain. Whatever platform you choose, plan how records move if you change it later."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies in each state and city where you operate."
      },
      {
        type: "subheading",
        text: "Landlord-tenant law"
      },
      {
        type: "paragraph",
        text: "Late fees, grace periods, security deposit caps and return deadlines, required payment methods and notice rules vary by state and city. Examples: New York's five-day grace period and fee cap; Colorado's seven-day grace period and cap at the greater of $50 or 5%; California's one-month deposit cap for most landlords from July 2024 and 21-day return deadline; and California's rule that landlords must accept a payment method that is neither cash nor electronic transfer. Smart contracts must encode these rules per property."
      },
      {
        type: "subheading",
        text: "Rent payments"
      },
      {
        type: "paragraph",
        text: "Recurring electronic debits from tenants' accounts need written authorization and allow stop-payment under Regulation E. Payment stablecoins have a federal framework under the GENIUS Act, which takes effect on 18 January 2027; see our [summary of US stablecoin legislation](/news/us-stablecoin-legislation). Stablecoin rent should be an option alongside standard methods, not a requirement."
      },
      {
        type: "subheading",
        text: "Tenant screening and the FCRA"
      },
      {
        type: "paragraph",
        text: "Tenant screening reports are consumer reports. Screening companies must follow reasonable procedures for accuracy and handle disputes, and landlords must give adverse action notices. The FTC and CFPB have brought cases, including the $15 million TransUnion settlement in 2023 and a $4.25 million penalty against AppFolio in 2020 ([FTC](https://www.ftc.gov/business-guidance/blog/2020/12/ftcs-appfolio-case-fair-credit-reporting-act-does-more-just-abide)). The CFPB withdrew several advisory opinions on screening in May 2025, but the statute's accuracy duty is unchanged."
      },
      {
        type: "subheading",
        text: "Fair housing"
      },
      {
        type: "paragraph",
        text: "The Fair Housing Act prohibits discrimination in rental decisions, including through screening criteria with unjustified discriminatory effects. HUD issued guidance on tenant screening in 2024 and withdrew a number of fair housing guidance documents in September 2025; check which guidance remains in force. Automated screening rules need fair housing review whatever technology runs them."
      },
      {
        type: "subheading",
        text: "Building performance and climate disclosure"
      },
      {
        type: "paragraph",
        text: "Building benchmarking and performance standards apply in New York City, Washington State, Colorado, Maryland, Boston and other places, with deadlines and penalties that differ by law. At the federal level, the SEC's climate disclosure rule never took effect and the SEC proposed rescinding it in May 2026. California's SB 253 requires large companies to report Scope 1 and 2 emissions, after a November 2026 appeals court ruling let that part proceed. Owners should plan data trails around the local laws that apply to their buildings."
      },
      {
        type: "subheading",
        text: "Mortgage data standards"
      },
      {
        type: "paragraph",
        text: "Appraisals delivered to Fannie Mae and Freddie Mac must use UAD 3.6 from 2 November 2026, and property data collections use the GSEs' uniform property dataset. Any property data network must carry these formats unchanged."
      },
      {
        type: "subheading",
        text: "Device security"
      },
      {
        type: "paragraph",
        text: "The FCC's US Cyber Trust Mark labeling program for consumer IoT devices launched in January 2025, and the FCC named a new lead administrator in April 2026 ([FCC](https://www.fcc.gov/cybertrustmark)). Until labeled products are available, device security has to be assessed directly."
      },
      {
        type: "heading",
        text: "The LEASE Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver proptech blockchain projects in five stages. Each ends with a document your team can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Lay out properties and rules","Map properties, units, parties, records and payment flows; list landlord-tenant rules by state and city, FCRA, fair housing, payment, building performance and privacy rules","Property Data and Obligations Map","1–3 weeks"],
          ["2. Evaluate fit and architecture","Compare a ledger with property management software and an audit log; choose network and integrations; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Assemble the build","Smart contracts with state rule sets, document fingerprinting, payment and deposit handling, tenant credentials, PMS, screening, benchmarking and IoT integration","Tested release and integration test report","8–20 weeks"],
          ["4. Start a pilot","Independent smart contract review; one building, portfolio or state; parallel run with existing processes","Review report and pilot results","8–16 weeks"],
          ["5. Extend and maintain","More properties and states; monitoring; rule updates when laws change","Operations Runbook and quarterly rules review","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework. Because landlord-tenant law changes often, we include a quarterly review of the rule sets in maintenance."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Document fingerprinting or tenant credentials added to an existing PMS or platform","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Single smart contract (for example deposit handling with state rules), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Lease, payment and building data pilot (one portfolio or state)","$80,000; $150,000–$200,000 for mid-range builds","12–20 weeks"],
          ["Multi-party property data network with governance","$350,000","36–52 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: hosting, node operation, payment and screening provider fees, IoT gateways, rule updates and annual reviews. See the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of properties, units, states and cities",
          "Integrations: property management, payments, screening, accounting, benchmarking, building systems",
          "Rule sets: landlord-tenant law per jurisdiction, building performance laws",
          "Regulatory scope: FCRA, fair housing, payments and privacy",
          "Review depth: smart contract audit, security testing and legal review of rule sets"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "A single operator using one property management system: its audit log is enough.",
          "Rent collection alone: payment processors already handle it.",
          "Tenant screening decisions: use licensed screening providers; share only tenant-consented history.",
          "Energy benchmarking where Portfolio Manager and utility data already satisfy the regulator.",
          "Smart home features where device security cannot be assured.",
          "Programs that need tokens to attract investors: that is a securities offering, covered on our real estate page."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical PropTech Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A smart lease or token","A property data and obligations map, with a no-build option"],
          ["Late fees and deposits","\"Fully automated\"","Encoded per state and city, with staff override"],
          ["Payment methods","Crypto-first","Standard methods first; stablecoins optional"],
          ["Tenant data","\"One-click portable screening\"","Tenant-consented history; screening through FCRA providers"],
          ["Building data","\"Immutable sensor data\"","Utility and benchmarking data first; device data treated as evidence"],
          ["Evidence","Market size forecasts","Sourced, dated figures"],
          ["Standards","Proprietary formats","UAD 3.6, UPD, Portfolio Manager, Green Button, W3C VC"],
          ["Where we are not the right choice","Rarely stated","We do not screen tenants, manage properties, verify emissions or give legal advice; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for PropTech Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for real estate](/industries/blockchain-development-real-estate) for tokenization, deeds, title and closing.",
          "[Blockchain development for energy](/industries/blockchain-development-energy) for grid data, RECs and energy trading.",
          "[Blockchain development for HR](/industries/blockchain-development-hr) for FCRA-aware verification patterns.",
          "[Smart contract development](/service/smart-contract-development) for deposit and payment logic.",
          "[Blockchain architecture design](/process/blockchain-architecture-design) for platform and governance choices.",
          "[Real estate blockchain services](/service/blockchain-development-real-estate) for a short summary of property transaction services.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does proptech blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Adding document fingerprinting or tenant credentials to an existing property management system starts from $15,000. A lease, payment and building data pilot for one portfolio or state starts from about $80,000, with mid-range pilots at $150,000–$200,000. A multi-party property data network starts from about $350,000."
      },
      {
        question: "How long does a proptech blockchain project take?",
        answer: "An assessment takes 2–4 weeks. Integrations into existing platforms typically take 6–12 weeks, and a pilot 12–20 weeks of build followed by a parallel run with existing processes. A multi-party network takes 36–52 weeks. These times assume the property data map and state rule sets are agreed first."
      },
      {
        question: "Should we use a public or a permissioned blockchain for property data?",
        answer: "Property and building data shared by owners, lenders, insurers and managers usually suits a permissioned ledger they govern together, because lease and financial data are sensitive. Public chains suit anchoring fingerprints of leases, inspections or performance reports. Tenant data stays off-chain either way, and we also cost an audit log with no chain."
      },
      {
        question: "Can smart contracts replace lease agreements?",
        answer: "No. Smart contracts can carry out parts of a lease, such as recording rent, calculating late fees within the legal limits and tracking the deposit deadline. The signed lease remains the legal agreement under landlord-tenant law, E-SIGN and state electronic transactions laws. Arizona and Tennessee recognize smart contract terms, but neither lets code override tenant protections."
      },
      {
        question: "Can late fees and deposits be fully automated?",
        answer: "Partly. Late fees can be calculated automatically after the state's grace period and within its cap, and deposit deadlines can be tracked and paid on time. Deductions still need a person's judgment and evidence such as photos, and staff must be able to override the contract. The rules differ by state and city, so they are set per property."
      },
      {
        question: "How does blockchain improve tenant screening?",
        answer: "It lets tenants carry a signed, consented record of rental history from past landlords, which reduces repeated paperwork and makes errors traceable to their source. It does not take screening outside the Fair Credit Reporting Act: where the record is used to decide on an application, consumer reporting rules and fair housing law apply. Credit and eviction data stay with licensed providers."
      },
      {
        question: "Can tenants pay rent in stablecoins?",
        answer: "Yes, where landlord and tenant agree, alongside standard payment methods. California requires landlords to accept at least one method that is neither cash nor electronic transfer, so crypto-only rent is not an option there. Security deposits still follow state law. Payment stablecoins come under the GENIUS Act's rules from January 2027."
      },
      {
        question: "Can blockchain help with Local Law 97 and building performance standards?",
        answer: "It can give owners a signed, time-stamped trail of meter data, retrofits and verification reports behind each reported number, which helps with audits and tenant reporting. Compliance itself is measured through the city's or state's process and tools such as ENERGY STAR Portfolio Manager. The ledger records evidence; it does not reduce emissions."
      },
      {
        question: "Can IoT sensor data on a blockchain be trusted?",
        answer: "Only as far as the sensor. A ledger proves a reading has not been changed since it was recorded, not that the meter was accurate or the device secure. We prefer utility data through Green Button and benchmarking tools for compliance, sign device data at a secured gateway, and use sensor data as supporting evidence."
      },
      {
        question: "How does a property data network help lenders, appraisers and insurers?",
        answer: "Each report, such as an appraisal in UAD 3.6 format, a property data collection or an insurance inspection, is fingerprinted when created. Lenders, appraisers and insurers can confirm that the report they receive matches the original, and owners do not have to send the same documents repeatedly. The reports themselves stay in their existing systems."
      },
      {
        question: "Who owns property and tenant data on a shared ledger?",
        answer: "The parties who create it, under their agreements. Owners and managers keep property data, tenants control their credentials, and screening providers hold consumer reports. Only fingerprints, statuses and consents go on the ledger, and data-sharing terms set who can request the underlying records."
      },
      {
        question: "Is there a difference between proptech and real estate blockchain projects?",
        answer: "Yes, on this site. Real estate projects deal with buying, selling, financing and recording property: tokenized offerings, deeds, title and closing. Proptech projects deal with operating it: leases, rent, deposits, tenants, maintenance and building performance. Many owners need both, and we keep the records connected."
      }
    ],
    cta: {
      title: "Discuss Your PropTech Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your properties, parties, records and payment flows and the rules that apply, 2) we compare a ledger with your property management software and an audit log, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a PropTech Project Assessment"
    }
  },
  {
    id: 16,
    slug: "blockchain-development-fintech",
    title: "Blockchain Development for FinTech — Stablecoin Payments and Payouts, Crypto Features Through Licensed Partners, Crypto-Backed Lending and Compliance",
    excerpt: "Blockchain development for fintech: stablecoin payments and payouts, crypto features through licensed partners, crypto-backed lending and compliance.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "25 min read",
    image: "/assets/fintech-industry.svg",
    hero: {
      badge: "FINTECH",
      title: "Blockchain Development for FinTech: Stablecoin Payments and Compliance",
      description: "We design and build stablecoin and crypto features for payment companies, neobanks and their partner banks, remittance and wallet apps, lenders and marketplaces: stablecoin pay-ins and payouts, cross-border transfers, crypto buy, sell and hold through licensed partners, crypto-backed lending and compliance tooling. Money flows, licences and partner bank reconciliation are mapped before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Licensing, BSA and GENIUS Act mapped",
      "Ledgers reconciled to bank records",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for fintech is the design and engineering of stablecoin, wallet, payment and lending features, smart contracts and integrations that let a fintech move and hold digital dollars and crypto assets for its customers, through licensed partners where required, with the compliance and reconciliation that regulators and partner banks expect."
      },
      {
        type: "heading",
        text: "What Blockchain Development for FinTech Covers"
      },
      {
        type: "paragraph",
        text: "This page is for non-bank financial technology companies and the banks that partner with them: payment processors and facilitators, neobanks and banking-as-a-service platforms, remittance and cross-border payout companies, wallet apps, consumer and business lenders, marketplaces and payroll platforms. The common question is how to add stablecoins or crypto features to a regulated product without breaking the licences, bank agreements and controls it already depends on."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: cross-border payment rails, lending protocol integration and compliance automation, plus a licensing FAQ. All stay and are rewritten below, with corrections. The cost-saving example on the old page did not add up and has been removed. The suggestion that a neobank could place customer deposits in DeFi protocols has been withdrawn: customer funds sit at partner banks, and the named protocols are no longer operating. And compliance is described as tooling inside an anti-money-laundering program, not code that replaces one."
      },
      {
        type: "paragraph",
        text: "Banks, asset managers, tokenized funds and wholesale settlement are covered on our page on [blockchain development for finance](/industries/blockchain-development-finance). Build detail for specific products is on our pages for [crypto wallet development](/service/crypto-wallet-development), [crypto payment gateway development](/service/crypto-payment-gateway-development) and [crypto exchange development](/service/crypto-exchange-development). This page covers the fintech product: what to build, with which partners, under which rules."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a fintech project the first deliverable is not a smart contract. It is a money flow and licence map: where customer funds sit at each step, which entity holds which licence, which partner bank, stablecoin issuer and on- and off-ramp providers are involved, and which state, federal and card-network rules apply."
      },
      {
        type: "heading",
        text: "The FinTech Problems Stablecoins Can Help With"
      },
      {
        type: "paragraph",
        text: "Most fintech money already moves through card networks, ACH, wires and real-time payment systems, and those rails are getting faster. Stablecoins are worth adding where they solve a specific problem better: weekends and holidays, slow last-mile cross-border payouts, or settlement with partners who already hold digital dollars. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where stablecoins can help"],
        rows: [
          ["The last mile of cross-border payments","Swift reported in October 2024 that 90% of cross-border payments on its network reach the beneficiary's bank within an hour, but only 43% reach the end customer's account in that time ([Swift](https://www.swift.com/news-events/press-releases/swift-cross-border-payment-processing-speed-stretches-further-ahead-g20-target))","Payouts that reach a recipient's wallet or local payout partner in minutes, every day of the week"],
          ["The cost of small international transfers","The World Bank put the global average cost of sending $200 at 6.49% in the first quarter of 2025 ([World Bank](https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf))","Low network fees for the on-chain leg; total cost then depends on on- and off-ramp fees and FX"],
          ["Settlement with card networks and partners","Visa launched USDC settlement for US issuers and acquirers in December 2025 ([Visa](https://investor.visa.com/news/news-details/2025/Visa-Launches-Stablecoin-Settlement-in-the-United-States-Marking-a-Breakthrough-for-Stablecoin-Integration/default.aspx)), and Mastercard announced stablecoin settlement in June 2026 ([Mastercard](https://www.mastercard.com/gb/en/news-and-trends/press/2026/june/mastercard-expands-settlement-capabilities-to-include-stablecoin.html))","Settlement accounts in regulated stablecoins alongside dollar accounts, reconciled to the same ledger"],
          ["Ledgers that do not match the bank","When banking-as-a-service provider Synapse failed in 2024, the CFPB estimated a shortfall of roughly $60–90 million between what customers were owed and what partner banks held ([CFPB](https://www.consumerfinance.gov/enforcement/actions/synapse-financial-technologies-inc/))","A shared, signed record of balances and movements that the fintech and partner bank reconcile continuously"]
        ]
      },
      {
        type: "paragraph",
        text: "These figures do not mean stablecoins are always cheaper. For large business payments, a wire can cost a flat fee plus an FX spread, and on- and off-ramps add their own fees. We model the total cost per corridor, including ramps, FX, compliance and float, before recommending a stablecoin route."
      },
      {
        type: "heading",
        text: "What Happened to FinTech Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company, network or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["Stripe and Bridge","Stripe acquired stablecoin infrastructure company Bridge, completing the deal in February 2025 ([Stripe](https://stripe.com/newsroom/news/stripe-completes-bridge-acquisition))","Operating; stablecoin accounts and payouts offered to Stripe's business users"],
          ["Western Union USDPT","Stablecoin issued by Anchorage Digital Bank for Western Union's network, launched in May 2026 ([The Block](https://www.theblock.co/news/markets/2026-05-04-western-union-launches-usdpt-stablecoin-anchorage-solana-399890))","Operating in first corridors"],
          ["Coinbase crypto-backed loans via Morpho","USDC loans against bitcoin through a DeFi lending protocol, launched January 2025 ([The Block](https://www.theblock.co/news/markets/2025-01-16-coinbase-bitcoin-backed-onchain-loans-morpho-335007))","Operating; more than $1 billion originated by October 2025"],
          ["Aave Arc","Permissioned DeFi lending pool for institutions, launched January 2022","Effectively empty by 2023, according to Aave's governance forum ([Aave](https://governance.aave.com/t/aave-arc-what-happened/13758))"],
          ["Compound Treasury","Fixed-rate USDC yield product for businesses, launched 2021","Not operating; reported closed by 2023"],
          ["Celsius, Voyager and BlockFi","Consumer crypto lenders and yield products","All filed for bankruptcy in 2022 ([The Block](https://www.theblock.co/news/regulation/2022-07-13-crypto-lender-celsius-declares-chapter-11-bankruptcy-in-new-york-157491))"],
          ["Synapse","Banking-as-a-service middleware between fintechs and partner banks","Bankrupt in 2024; customer funds could not be fully reconciled"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: stablecoin features that lasted were built into regulated payment companies and card networks, with licensed issuers and partner banks. Yield products that took customer money into crypto lending, and middleware that could not reconcile balances, failed. The lesson for fintechs is to know where every dollar sits."
      },
      {
        type: "heading",
        text: "Three Failure Modes in FinTech Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Putting customer money where it does not belong"
      },
      {
        type: "paragraph",
        text: "The live version of this page suggested a neobank could deploy user deposits to permissioned DeFi protocols for 4–7% yield. A neobank does not hold deposits: customer funds sit at partner banks, usually in accounts that rely on FDIC pass-through insurance, under program agreements that set how they may be used. The FDIC's rules also prohibit implying that crypto products are insured ([12 CFR 328 subpart B](https://www.ecfr.gov/current/title-12/chapter-III/subchapter-B/part-328/subpart-B)). And under the GENIUS Act, payment stablecoin issuers may not pay interest to holders. We design products around where funds are legally held and never route customer money into yield strategies without a licensed structure and clear disclosure."
      },
      {
        type: "subheading",
        text: "2. Compliance written into code instead of a program"
      },
      {
        type: "paragraph",
        text: "A smart contract can screen wallet addresses and block sanctioned parties, but the Bank Secrecy Act puts the duty on the business: a written anti-money-laundering program, a compliance officer, training, independent testing and suspicious activity reports ([31 CFR 1022.210](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022)). Transfers of $3,000 or more must carry Travel Rule information, and OFAC expects a risk-based sanctions program ([OFAC](https://ofac.treasury.gov/recent-actions/20211015)). We build screening, monitoring and Travel Rule tooling that feeds your compliance team's decisions, not tooling that claims to replace them."
      },
      {
        type: "subheading",
        text: "3. A ledger that does not match the bank"
      },
      {
        type: "paragraph",
        text: "The Synapse failure showed what happens when a fintech's ledger, a middleware ledger and partner bank records diverge. Adding a blockchain adds another ledger. We design one reconciliation model across bank accounts, stablecoin wallets and the product ledger, with daily or continuous matching, exception queues and records the partner bank can inspect."
      },
      {
        type: "heading",
        text: "Use Cases for Payment Companies, Neobanks and Lenders"
      },
      {
        type: "subheading",
        text: "Stablecoin pay-ins and payouts"
      },
      {
        type: "paragraph",
        text: "Businesses and platforms can accept and send regulated dollar stablecoins alongside cards, ACH and wires, with each movement recorded against the customer's account. Issuance and redemption go through licensed issuers or partners, and every wallet address is screened. See our guide on [how to accept crypto payments](/howto/how-to-accept-crypto-payments) for merchant acceptance."
      },
      {
        type: "subheading",
        text: "Cross-border payouts and remittances"
      },
      {
        type: "paragraph",
        text: "Payout and remittance companies can fund transfers in stablecoins and pay out through local partners or wallets, reaching recipients in minutes on weekends and holidays. Total cost depends on the off-ramp, FX and compliance in the destination country, so we model it corridor by corridor. Our [illustrative cross-border payment case study](/case-studies/case-study-cross-border-payment-blockchain) shows an example scenario, not a verified client result."
      },
      {
        type: "subheading",
        text: "Settlement with partners and card networks"
      },
      {
        type: "paragraph",
        text: "Fintechs that settle with card networks, processors or overseas partners can hold settlement balances in regulated stablecoins where those partners accept them, reducing cut-off and weekend gaps. Treasury and reconciliation stay with the finance team, and balances are matched to bank records daily."
      },
      {
        type: "subheading",
        text: "Crypto buy, sell and hold through licensed partners"
      },
      {
        type: "paragraph",
        text: "Apps can offer customers crypto buying, selling and holding through licensed partners that hold the money transmitter, BitLicense or trust licences and the custody, while the fintech owns the experience. We build the integration, the customer ledger, statements and disclosures. Building your own exchange is a different project, covered on our [crypto exchange development](/service/crypto-exchange-development) page."
      },
      {
        type: "subheading",
        text: "Embedded wallets"
      },
      {
        type: "paragraph",
        text: "Wallets created behind a normal login let customers hold stablecoins or crypto without managing seed phrases, with custody by the fintech, a licensed custodian or the customer depending on the licence and product. See our comparison of [custodial and non-custodial wallets](/comparison/custodial-vs-non-custodial-wallet) and our guide to [wallet key management](/process/crypto-wallet-key-management)."
      },
      {
        type: "subheading",
        text: "Crypto-backed lending"
      },
      {
        type: "paragraph",
        text: "Lenders can offer dollar or stablecoin loans secured by customers' crypto, with collateral held by a custodian or a lending protocol, automated margin calls and liquidation rules disclosed up front. State lending licences, truth-in-lending disclosures and the 2022 failures of crypto lenders shape the design. Our [P2P lending platform](/service/blockchain-p2p-lending-platform) page covers platform builds."
      },
      {
        type: "subheading",
        text: "Compliance tooling"
      },
      {
        type: "paragraph",
        text: "Wallet screening, transaction monitoring rules, Travel Rule message exchange, sanctions checks and case management connect to your existing compliance stack. Our [crypto exchange AML compliance](/service/crypto-exchange-aml-compliance) page covers the controls in detail."
      },
      {
        type: "heading",
        text: "How a Cross-Border Stablecoin Payout Works, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a US platform paying recipients abroad."
      },
      {
        type: "list",
        items: [
          "Step 1: Onboard: the sender and recipient are identified and screened under the platform's KYC and sanctions program.",
          "Step 2: Fund: the sender pays in dollars into the platform's account at its partner bank.",
          "Step 3: Convert: the platform's licensed partner or issuer converts dollars to a regulated stablecoin; the conversion and balances are recorded in the product ledger.",
          "Step 4: Screen and send: the destination wallet or payout partner is screened, Travel Rule information is attached where required, and the stablecoin is sent.",
          "Step 5: Off-ramp: the payout partner in the destination country converts to local currency under its own licence.",
          "Step 6: Pay out: the recipient is paid through local rails or receives the stablecoin in their wallet if lawful and requested.",
          "Step 7: Reconcile and report: bank, stablecoin and product ledgers are matched, exceptions are worked, and regulatory and tax reports are produced."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 5 and 7: the reliability, licensing and cost of the off-ramp partner, and reconciling three ledgers. Network speed is rarely the bottleneck."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Customers","Wallet addresses (screened), allowlist status","Identity, KYC files, risk scores"],
          ["Payments","Stablecoin transfers, transaction hashes","Payment instructions, bank transfers, Travel Rule messages"],
          ["Balances","Wallet balances held in platform or custodian wallets","Customer sub-ledger, partner bank balances, reconciliation"],
          ["Lending","Collateral positions and liquidation logic if a protocol is used","Loan agreements, disclosures, credit decisions"],
          ["Compliance","Sanctioned-address blocks, freeze functions where the issuer provides them","Monitoring alerts, SARs, case files"],
          ["Reporting","—","Regulatory, tax and partner bank reports"]
        ]
      },
      {
        type: "subheading",
        text: "Why customer data stays off-chain"
      },
      {
        type: "paragraph",
        text: "KYC data, credit decisions and suspicious activity reports are confidential by law; SARs may not be disclosed at all. Public blockchains are public, so only addresses and transfers live there, and even those can reveal customer activity. We minimise address reuse and keep everything else in the fintech's systems."
      },
      {
        type: "subheading",
        text: "Why one reconciliation model matters"
      },
      {
        type: "paragraph",
        text: "The product ledger is the record customers see; the partner bank and the stablecoin wallets hold the money. We design one model that ties every customer balance to a bank or wallet balance, with automated matching and documented exception handling that a partner bank or examiner can follow."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A stablecoin feature that finance and compliance cannot see does not survive an audit. We connect to the systems fintechs already run: core ledgers and banking-as-a-service platforms, payment processors, card issuing platforms, ISO 20022 and ACH files from partner banks, stablecoin issuer and on- and off-ramp APIs, custody providers, blockchain analytics and sanctions screening, Travel Rule networks and case management tools. Network choice follows where the stablecoin and your partners operate, such as Ethereum, Solana or a layer 2 network. Signing keys sit in hardware security modules or multi-party computation wallets with policy controls."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a FinTech Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: faster domestic rails and existing cross-border partners","Domestic payments; corridors already cheap and fast","Usually the simplest. We cost it beside every stablecoin option"],
          ["Stablecoin infrastructure provider (issuer, ramps and wallets as a service)","Fintechs that want stablecoin accounts and payouts without holding new licences","Provider licensing, fees, data rights, exit terms"],
          ["Licensed crypto partner for buy, sell and hold","Apps adding crypto trading for customers","Partner licences by state, custody, disclosures, revenue share"],
          ["Own wallets and smart contracts on public networks","Platforms with their own licences and treasury operations","Key management, smart contract review, full compliance program"],
          ["DeFi protocol integration (for example for crypto-backed loans)","Lenders with a licensed structure and risk appetite","Protocol risk, liquidation design, disclosures, state lending law"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader view of chains, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). Licences, partners and reconciliation matter more than the chain."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section is general information current to 3 December 2026. It is not legal advice. Your counsel should confirm how each rule applies to your products and states."
      },
      {
        type: "subheading",
        text: "Money transmission and virtual currency licensing"
      },
      {
        type: "paragraph",
        text: "Exchangers and administrators of virtual currency are money transmitters under FinCEN's 2019 guidance and must register as money services businesses ([FinCEN](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models)). States license money transmission; CSBS reports that 31 states had enacted its Money Transmission Modernization Act in full or in part by November 2026, but the act's virtual currency article is optional and treatment still varies by state. New York requires a BitLicense or trust charter, and California's Digital Financial Assets Law licensing became mandatory on 1 July 2026 ([DFPI](https://dfpi.ca.gov/regulated-industries/digital-financial-assets/)). Many fintechs launch through licensed partners for this reason."
      },
      {
        type: "subheading",
        text: "Payment stablecoins under the GENIUS Act"
      },
      {
        type: "paragraph",
        text: "The GENIUS Act, signed on 18 July 2025, takes effect on 18 January 2027. The OCC issued the first final implementing rule in October 2026 ([OCC](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html)), keeping the ban on paying yield to holders and two-business-day redemption. Treasury's anti-money-laundering rules for issuers and its principles for state regimes were still proposals in late 2026. See our [summary of US stablecoin legislation](/news/us-stablecoin-legislation). Fintechs that use, rather than issue, stablecoins should choose permitted issuers once the regime applies."
      },
      {
        type: "subheading",
        text: "Anti-money laundering, Travel Rule and sanctions"
      },
      {
        type: "paragraph",
        text: "Money services businesses need a written AML program, suspicious activity and currency transaction reporting, and record keeping. The Travel Rule applies to transfers of $3,000 or more, including virtual currency. OFAC sanctions apply to virtual currency the same as to dollars, with screening of persons, wallets and locations. FATF reported in July 2026 that 83% of surveyed jurisdictions had passed Travel Rule laws, so cross-border partners need compatible messaging."
      },
      {
        type: "subheading",
        text: "Bank partnerships and deposit insurance"
      },
      {
        type: "paragraph",
        text: "Fintechs that offer accounts through partner banks must follow the bank's program agreement and its regulators' expectations. In 2025 the OCC, FDIC and Federal Reserve withdrew earlier guidance that had required banks to get approval before crypto activities, but safety and soundness, third-party risk management and FDIC rules against misrepresenting deposit insurance still apply. Stablecoins and crypto held for customers are not FDIC-insured deposits, and disclosures must say so."
      },
      {
        type: "subheading",
        text: "Securities and commodities"
      },
      {
        type: "paragraph",
        text: "Whether a token is a security or a commodity still turns on its facts. Congress has not passed a crypto market structure law: the CLARITY Act passed the House in July 2025 but failed a Senate cloture vote in September 2026. Products that list tokens, pay returns or pool customer assets need securities and commodities counsel."
      },
      {
        type: "subheading",
        text: "Consumer protection"
      },
      {
        type: "paragraph",
        text: "Electronic transfers from consumer accounts are covered by Regulation E, including error resolution and authorization rules. The CFPB's open banking rule under Section 1033 was finalized in October 2024 and has been under reconsideration since 2025, so check current compliance dates. Lending products need state licences and truth-in-lending disclosures."
      },
      {
        type: "heading",
        text: "The RAILS Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver fintech blockchain projects in five stages. Each ends with a document your team and partner bank can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Review money flows and licences","Map where funds sit at each step, which entity holds which licence, partner bank, issuer and ramp providers, and the rules by state and product","Money Flow and Licence Map","1–3 weeks"],
          ["2. Assess fit and partners","Compare stablecoin routes with existing rails per corridor or use case, including ramps, FX and compliance; choose partners and chains; cost each option","Fit, Partner and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Integrate and build","Wallets, smart contracts if needed, issuer and ramp integration, product ledger, reconciliation, screening, Travel Rule and reporting","Tested release, reconciliation test report and compliance control mapping","8–24 weeks"],
          ["4. Launch a limited pilot","Independent smart contract and security review; one corridor, customer segment or product; partner bank review","Review report and pilot results","8–12 weeks"],
          ["5. Scale and supervise","More corridors and customers, monitoring, key rotation, rule updates as GENIUS Act and state rules take effect","Operations Runbook and monthly reconciliation and compliance reports","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete and exclude licensing, which can take months. Skipping the first two stages usually costs about twice their length in rework. Partner bank review often sets the launch date, so we bring the bank in at stage 1."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit, partner and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Stablecoin pay-ins and payouts added to an existing app through a provider","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Crypto payment gateway","$15,000; $40,000–$80,000 for mid-range builds","10–14 weeks"],
          ["Non-custodial or embedded wallet","$60,000; $100,000–$150,000 for mid-range builds","16–20 weeks"],
          ["Cross-border payout or settlement platform with own wallets","$80,000; $150,000–$200,000 for mid-range builds","16–24 weeks"],
          ["Crypto-backed lending product","$150,000; $250,000–$400,000 for mid-range builds","24–28 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: provider and ramp fees, network fees, custody, blockchain analytics and screening, compliance staff, security reviews and hosting. See the [crypto wallet development cost guide](/cost/crypto-wallet-development-cost) and the [smart contract development cost guide](/cost/smart-contract-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Corridors, currencies and volumes",
          "Licences held versus partner licences needed",
          "Integrations: partner bank, core ledger, processors, issuers, ramps, custody, compliance tools",
          "Reconciliation design and reporting",
          "Review depth: smart contract audit, penetration testing, partner bank and compliance review"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "Domestic payments that real-time rails or ACH already handle well.",
          "Corridors where existing partners are already cheap and fast, or where off-ramps are unreliable or restricted.",
          "Yield products using customer funds: the rules and the history of 2022 say no.",
          "Teams without a compliance program or partner able to run one.",
          "Products whose main appeal is token price exposure: that raises securities questions.",
          "Fintechs whose partner bank will not support crypto activity: change the plan or the partner first."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical FinTech Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A token or wallet build","A money flow and licence map, with a no-build option"],
          ["Savings claims","Headline percentages","Corridor-by-corridor cost models including ramps, FX and compliance"],
          ["Customer funds","\"Earn yield in DeFi\"","Funds kept where they are legally held; no yield on customer money without a licensed structure"],
          ["Compliance","\"Automated by smart contracts\"","Tooling inside your AML program; your team decides"],
          ["Licensing","Assumed","Mapped by state; licensed partners where you do not hold licences"],
          ["Reconciliation","Afterthought","One model across bank, wallets and product ledger"],
          ["Evidence","Undocumented case studies","Sourced, dated facts; illustrative case studies labelled as such"],
          ["Where we are not the right choice","Rarely stated","We do not hold licences, custody funds, issue stablecoins or give legal advice; we work with those who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for FinTech Teams"
      },
      {
        type: "list",
        items: [
          "[Blockchain development for finance](/industries/blockchain-development-finance) for banks, asset managers and tokenized funds.",
          "[Crypto wallet development](/service/crypto-wallet-development) for embedded and non-custodial wallets.",
          "[Crypto payment gateway development](/service/crypto-payment-gateway-development) for merchant acceptance.",
          "[Crypto exchange development](/service/crypto-exchange-development) for trading platforms.",
          "[Crypto exchange AML compliance](/service/crypto-exchange-aml-compliance) for monitoring and Travel Rule controls.",
          "[Blockchain development for HR](/industries/blockchain-development-hr) for contractor payouts.",
          "[CBDC vs stablecoin](/comparison/cbdc-vs-stablecoin) for the difference between public and private digital dollars.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does fintech blockchain development cost?",
        answer: "It depends on scope. A fit, partner and architecture assessment starts from $15,000–$30,000. Adding stablecoin pay-ins and payouts to an existing app through a provider starts from about $15,000. A crypto payment gateway starts from $15,000, a non-custodial wallet from $60,000, and a cross-border payout platform with its own wallets from about $80,000. Provider, ramp, custody and compliance costs are running costs on top."
      },
      {
        question: "How long does a fintech blockchain project take?",
        answer: "An assessment takes 2–4 weeks. Provider integrations typically take 6–12 weeks, wallets 16–20 weeks and payout platforms 16–24 weeks, followed by a limited pilot. Licensing and partner bank review are separate and often take longer than the build, so we start them in the first stage."
      },
      {
        question: "Should we build on our own wallets and contracts or use a stablecoin infrastructure provider?",
        answer: "Most fintechs start with a provider that holds the licences and runs issuance, ramps and wallets, because it is faster and keeps regulatory scope smaller. Building your own wallets and contracts makes sense when you hold the licences, run treasury operations and need control of costs or features. We compare both with your licences and volumes."
      },
      {
        question: "Do stablecoin payments actually save money?",
        answer: "Sometimes. Network fees are usually low, but total cost includes on- and off-ramp fees, FX and compliance. Small cross-border payments and corridors with slow or expensive last-mile delivery often benefit; domestic payments and large business transfers in well-served corridors may not. We model the total cost per corridor before recommending a stablecoin route."
      },
      {
        question: "Can a fintech with a money transmitter licence offer crypto?",
        answer: "It depends on the state and the licence wording. Some states' money transmitter licences cover virtual currency, some need an amendment or separate licence, New York requires a BitLicense or trust charter, and California requires a DFAL licence from July 2026. Many fintechs launch through a licensed partner while they assess their own licensing."
      },
      {
        question: "Can a neobank earn yield on customer deposits in DeFi?",
        answer: "No, not as the old version of this page suggested. A neobank's customer funds sit at partner banks under program agreements and deposit insurance rules, not with the fintech. The permissioned DeFi products once marketed for this are no longer operating, and payment stablecoin issuers may not pay interest to holders under the GENIUS Act. Any yield product needs a licensed structure and clear disclosure."
      },
      {
        question: "Can smart contracts automate KYC, AML and sanctions compliance?",
        answer: "They can automate parts of it, such as blocking sanctioned addresses, screening wallets and attaching Travel Rule data. The anti-money-laundering program, including the compliance officer, risk assessment, monitoring decisions and suspicious activity reports, remains the business's responsibility. We build tools that feed your compliance team, not replace it."
      },
      {
        question: "What does the GENIUS Act mean for fintechs using stablecoins?",
        answer: "From 18 January 2027 payment stablecoins in the US must be issued by permitted issuers under federal or approved state oversight, with full reserves, redemption rights and no interest paid to holders. Fintechs that use stablecoins should choose permitted issuers, update disclosures and confirm how their own activities are licensed. Implementing rules were still being finalized in late 2026."
      },
      {
        question: "How do you reconcile stablecoin balances with partner bank records?",
        answer: "With one reconciliation model: every customer balance in the product ledger is tied to a balance at the partner bank or in a stablecoin wallet, matched daily or continuously, with exception queues and reports the bank can review. The Synapse failure in 2024 showed the cost of ledgers that do not match."
      },
      {
        question: "Are customer stablecoin balances FDIC-insured?",
        answer: "No. Stablecoins and crypto held for customers are not insured deposits, even when a fintech's dollar accounts are held at an FDIC-insured partner bank. FDIC rules prohibit implying otherwise, so product screens and disclosures must make the difference clear."
      },
      {
        question: "Can we offer crypto-backed loans?",
        answer: "Yes, with state lending licences, required disclosures and a clear collateral and liquidation design. Collateral can be held by a custodian or a lending protocol, as in Coinbase's bitcoin-backed loans through Morpho since January 2025. The 2022 failures of Celsius, Voyager and BlockFi show why collateral handling and customer disclosures matter."
      },
      {
        question: "Which blockchain should a fintech use for stablecoin payments?",
        answer: "The one where your stablecoin, partners and recipients already operate, with low fees and reliable infrastructure, such as Ethereum, a layer 2 network or Solana. Card networks and payout partners choose specific chains for settlement, so partner support usually decides. We avoid locking a product to one chain where partners may move."
      }
    ],
    cta: {
      title: "Discuss Your FinTech Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your money flows, licences, partner bank, issuers and ramp providers and the rules that apply, 2) we compare stablecoin routes with your existing rails corridor by corridor, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a FinTech Project Assessment"
    }
  },
  {
    id: 17,
    slug: "blockchain-development-legal",
    title: "Blockchain Development for Legal Services — Document Attestation, Evidence Records, Escrow Logic With Licensed Holders and DAO Legal Wrappers",
    excerpt: "Blockchain development for legal services: document attestation, evidence records, escrow logic with licensed holders and DAO legal wrappers.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "25 min read",
    image: "/assets/legal-industry.svg",
    hero: {
      badge: "LEGAL SERVICES",
      title: "Blockchain Development for Legal Services: Escrow, Evidence and DAOs",
      description: "We design and build blockchain records and smart contracts for law firms, legal technology companies and legal departments: document attestation and timestamps, evidence and chain-of-custody records, escrow and settlement records, smart legal contracts and DAO legal wrappers. Documents, keys, funds and the evidence, ethics and entity rules are mapped with your counsel before any code is written."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Evidence rules and bar opinions mapped",
      "Hashes on-chain, client documents off-chain",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain development for legal services is the design and engineering of ledgers, smart contracts and integrations that let law firms, legal technology companies and legal departments record when a document existed and that it has not changed, track evidence and escrow conditions across parties, and run governance for entities such as DAO LLCs, within the evidence, ethics and entity rules that apply to them."
      },
      {
        type: "heading",
        text: "What Blockchain Development for Legal Services Covers"
      },
      {
        type: "paragraph",
        text: "This page is for teams that build or buy technology for legal work: law firms and their knowledge management, legal operations and IT groups; legal technology companies selling e-signature, notarization, contract lifecycle, e-discovery and evidence tools; corporate legal departments; transaction lawyers handling escrow and settlements; litigation teams; and founders who need a legal entity for a decentralized organization. The common question is what a blockchain adds to the documents, signatures and records a legal team already manages, and what rules apply when it does."
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: smart contract escrow, digital signatures with on-chain attestation and DAO legal structures, plus one FAQ. All stay and are rewritten below, with corrections. The claim that smart contract escrow cut a 21-day closing to 48 hours had no source and has been removed. Escrow is no longer described as \"proven, in production\" for M&A and litigation settlements: we found no public example, and in practice a licensed escrow holder or a lawyer's trust account still holds the money. And the description of Wyoming DAO LLCs is corrected: the articles and smart contracts govern the DAO, and membership can be defined by tokens but does not have to be."
      },
      {
        type: "paragraph",
        text: "Courts, clerks and public records are covered on our page on [blockchain development for government](/industries/blockchain-development-government), and deed recording and real estate closings on our page on [blockchain development for real estate](/industries/blockchain-development-real-estate). Contract engineering is covered on our [smart contract development](/service/smart-contract-development) page and our [legal blockchain development services](/service/blockchain-development-legal) page. This page covers the legal use: what to build, for whom, under which rules."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a legal project the first deliverable is not a smart contract. It is a matter and rules map: which documents, parties and funds are involved, who holds keys and money, what must stay confidential, which evidence and ethics rules apply, and which outside counsel signs off."
      },
      {
        type: "heading",
        text: "The Legal Problems Blockchain Can Help With"
      },
      {
        type: "paragraph",
        text: "Most legal records already live in document management systems, e-signature platforms and court e-filing systems, and their audit trails are accepted every day. A blockchain is worth adding where a record must be checked by someone who does not trust the system that holds it: an opposing party, a court, another firm, or a regulator years later. Four problems pass that test."
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where blockchain can help"],
        rows: [
          ["Proving a file has not changed","Since 1 December 2017, Federal Rule of Evidence 902(14) lets data copied from a device or file be authenticated by certification, ordinarily by comparing hash values ([FRE 902](https://www.law.cornell.edu/rules/fre/rule_902))","An independent, time-ordered record of each file's hash that any party can check without trusting the firm's systems"],
          ["Proving when a document existed","Vermont's blockchain evidence statute presumes a blockchain record's date and authenticity, but not the truth or validity of its contents ([12 V.S.A. §1913](https://legislature.vermont.gov/statutes/section/12/081/01913))","Anchored timestamps for drafts, notices, disclosures and IP records"],
          ["Conditions spread across several parties","California requires a licence to provide internet escrow services to Californians, with a narrow attorney exemption ([DFPI](https://dfpi.ca.gov/regulated-industries/escrow-law/about-the-escrow-law/))","A shared record of escrow conditions and approvals, with release run by the licensed holder"],
          ["DAO members exposed to unlimited liability","Federal courts allowed claims that bZx DAO (March 2023) and Lido DAO (November 2024) are general partnerships to proceed past the pleading stage ([Samuels v. Lido DAO](https://storage.courtlistener.com/recap/gov.uscourts.cand.422388/gov.uscourts.cand.422388.115.0.pdf))","Governance contracts built to match a state legal wrapper such as a Wyoming DAO LLC or DUNA"]
        ]
      },
      {
        type: "paragraph",
        text: "None of this makes a record true. A blockchain proves that a particular file existed by a particular time and has not changed since. Who created it, whether a signer consented and whether the content is accurate still have to be shown the usual way."
      },
      {
        type: "heading",
        text: "What Happened to Legal Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company or product."
      },
      {
        type: "table",
        headers: ["Program","What it did","Status (December 2026)"],
        rows: [
          ["Clause and DocuSign","Smart legal contract company and founder of the Accord Project; DocuSign acquired its IP and team, closing on 1 June 2021 ([DocuSign](https://www.docusign.com/blog/clause-docusign-smart-agreement-journey))","Absorbed into DocuSign's agreement products"],
          ["OpenLaw","Ethereum-based legal agreement platform, used in a 2018 M&A escrow pilot by Canadian law firms","Rebranded as Tribute Labs, a DAO tooling studio, in 2021 ([Decrypt](https://decrypt.co/81469/ethereum-startup-openlaw-rebrands-tribute-labs-dao-incubator))"],
          ["Global Legal Blockchain Consortium","Law firm and technology consortium formed in August 2017 ([LawNext](https://www.lawnext.com/2017/08/consortium-formed-drive-blockchain-adoption-legal-industry.html))","No public activity found since about 2019"],
          ["Kleros","Decentralized arbitration protocol using juror token holders","Operating; development updates published in 2026 ([Kleros](https://blog.kleros.io/kleros-development-update-february-2026))"],
          ["Propy","Blockchain-based title and escrow services launched in 2022; the deed was recorded by the county after a licensed title company confirmed the transfer ([ALTA](https://alta.org/news-and-publications/news/20220607-Propy-Launches-Blockchain-based-Title-and-Escrow-Services))","Operating, working through title companies"],
          ["Bergen County, New Jersey","County clerk contracted Balcony in May 2025 to digitise about 370,000 deeds on an Avalanche-based ledger ([Bergen County Clerk](https://www.bergencountyclerk.gov/News/View/2335))","Under way; the clerk does not say the ledger is the official record"],
          ["Uniswap DUNI","Uniswap governance adopted a Wyoming DUNA as its legal entity, executed on 12 September 2025 ([Uniswap](https://vote.uniswapfoundation.org/proposals/90))","Operating"],
          ["Ooki DAO","DAO running a trading protocol with no legal entity","Default judgment in June 2023: $643,542 penalty and an order to shut down ([CFTC](https://www.cftc.gov/PressRoom/PressReleases/8715-23))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: programs that lasted worked inside existing legal institutions, such as e-signature vendors, licensed title companies, county clerks and state entity statutes. Stand-alone platforms that aimed to replace those institutions were acquired, pivoted or went quiet. The lesson for legal teams is to build blockchain records into the systems and roles that courts and regulators already recognise."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Legal Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Treating the smart contract as the escrow agent"
      },
      {
        type: "paragraph",
        text: "A smart contract can hold digital assets and release them when conditions are met. It cannot hold an escrow licence, sign an escrow agreement, or answer to a bar regulator. California requires a licence for internet escrow serving Californians, and the attorney exemption applies only within a genuine client matter. Bar opinions differ on crypto held for clients: North Carolina says it cannot go in a trust account ([2019 FEO 5](https://www.ncbar.gov/for-lawyers/ethics/adopted-opinions/2019-formal-ethics-opinion-5/)), Nebraska requires immediate conversion to dollars, and Ohio, Virginia and Maryland allow it as safeguarded client property outside the IOLTA account. A bug or a lost key can also lock funds. We design escrow logic that a licensed escrow holder or the law firm controls, with multi-signature keys, an off-chain escrow agreement that governs, and tested recovery paths."
      },
      {
        type: "subheading",
        text: "2. Putting client confidences on a public chain"
      },
      {
        type: "paragraph",
        text: "Model Rule 1.6(c) requires lawyers to make reasonable efforts to prevent unauthorized disclosure of client information ([ABA Model Rule 1.6](https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_6_confidentiality_of_information/)). A public ledger is public and permanent: anything written there cannot be deleted under a court order, a retention policy or a privacy request. Even metadata, such as which wallet anchors which matter and when, can reveal a deal. We put only salted hashes and proofs on-chain, keep documents and identities in the firm's document management system, and separate anchoring wallets from client and matter names."
      },
      {
        type: "subheading",
        text: "3. A DAO without a wrapper, or contracts that do not match it"
      },
      {
        type: "paragraph",
        text: "The Ooki DAO judgment held that a DAO can be sued as a \"person\", and the bZx and Lido rulings let general-partnership claims against token holders proceed. A legal wrapper helps only if the code matches it. Wyoming requires a DAO LLC's articles to include a publicly available identifier of each smart contract that manages it, gives the filer 30 days to cure a missing one, and lets the smart contract prevail over the articles in most conflicts ([Wyoming SF0068, 2022](https://wyoleg.gov/2022/Enroll/SF0068.pdf)). We build governance contracts with counsel's articles and operating agreement in hand, so that membership, voting, upgrades and dispute resolution in code match the documents filed with the state."
      },
      {
        type: "heading",
        text: "Use Cases for Law Firms, Legal Tech and Legal Departments"
      },
      {
        type: "subheading",
        text: "Document attestation and timestamping"
      },
      {
        type: "paragraph",
        text: "Record a fingerprint (hash) of each final document, signature packet or notice on a ledger at the moment it is finalised. Anyone holding the document and its proof can later check that it existed by that time and has not changed, without relying on the firm or vendor. E-signature and notarization vendors use this as an extra, independent audit trail; e-signatures themselves are already binding under the federal ESIGN Act and state UETA laws without a blockchain."
      },
      {
        type: "subheading",
        text: "Evidence and chain-of-custody records"
      },
      {
        type: "paragraph",
        text: "Record each acquisition, transfer, copy and analysis of digital evidence as a hashed, time-ordered entry that both sides can inspect. This supports authentication under Federal Rules of Evidence 901 and 902(14) and state statutes, and makes gaps in custody visible. Investigations involving crypto assets add on-chain tracing, usually done with specialised analytics vendors."
      },
      {
        type: "subheading",
        text: "Escrow and settlement records"
      },
      {
        type: "paragraph",
        text: "Track the conditions for releasing escrowed funds or settlement payments, such as signatures, regulatory approvals, closing deliverables and claim validations, in one shared record that each party can see. Release is executed by the licensed escrow holder or the firm, through bank rails or, where lawful, a stablecoin wallet under multi-signature control. Real estate closing escrow is covered in our [illustrative real estate escrow case study](/case-studies/case-study-smart-contract-escrow-real-estate) (labelled illustrative on its page)."
      },
      {
        type: "subheading",
        text: "Smart legal contracts"
      },
      {
        type: "paragraph",
        text: "Link clauses in a natural-language agreement to code that calculates or executes them, such as payment schedules, price adjustments, milestone releases or royalty splits. The prose agreement stays the contract and says what happens if the code fails or the parties disagree. Templates follow the approach of the Accord Project, the open-source effort founded by Clause and now supported by DocuSign. A lawyer drafts; we build what the contract refers to."
      },
      {
        type: "subheading",
        text: "DAO legal wrappers"
      },
      {
        type: "paragraph",
        text: "Build or adapt governance contracts, membership registries and treasury controls so that they match a legal entity: a Wyoming DAO LLC or DUNA, a Utah DAO, a Tennessee DAO LLC or a non-US foundation chosen by counsel. Read [how DAOs work](/listicles/how-daos-work), our guide on [how to create a DAO](/howto/how-to-create-dao) and our [DAO governance design process](/process/dao-governance-design) for the governance side."
      },
      {
        type: "subheading",
        text: "Corporate records and digital asset matters"
      },
      {
        type: "paragraph",
        text: "Delaware has allowed corporations to keep stock ledgers on distributed electronic networks since August 2017, provided they can produce the stockholder lists the law requires. Legal departments also handle digital assets in financings, M&A, estates and disputes: UCC Article 12, enacted in more than 30 states, sets how control of a \"controllable electronic record\" works for secured lending. We build cap table and record systems, custody integrations and asset registers that produce the records counsel needs. For tokenized securities, see our [asset tokenization legal structure](/process/asset-tokenization-legal-structure) process."
      },
      {
        type: "subheading",
        text: "IP timestamps and licensing records"
      },
      {
        type: "paragraph",
        text: "Anchor hashes of designs, source code, manuscripts and invention records to show they existed by a certain date, and record licence grants and royalty splits. A timestamp is evidence of prior existence. It does not register copyright, file a patent or a trademark, or prove who created the work."
      },
      {
        type: "heading",
        text: "How Blockchain Document Attestation Works, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the flow we design for a law firm or legal technology product."
      },
      {
        type: "list",
        items: [
          "Step 1: Finalise: the document, signature packet or evidence file is finalised in the document management or e-signature system.",
          "Step 2: Hash: the system computes a SHA-256 fingerprint locally, with a random salt for short or predictable documents; the document never leaves the firm.",
          "Step 3: Batch: fingerprints are combined into a Merkle tree, so one ledger transaction can anchor thousands of documents at low cost.",
          "Step 4: Anchor: the tree's root is written to a public or permissioned ledger; the block time becomes the timestamp.",
          "Step 5: Store the proof: the hash, salt, Merkle path and transaction ID are saved with the matter in the document management system.",
          "Step 6: Verify: anyone with the document and proof can recompute the hash and check it against the ledger, using open tools rather than the vendor's.",
          "Step 7: Certify: for litigation, a qualified person certifies the process under Federal Rule of Evidence 902(13) or 902(14) or the relevant state statute, with the required notice to the other side."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 7: a fingerprint of the wrong or already-altered file is perfectly preserved, and a court still needs a witness or certification describing the process. Ledger immutability is rarely the issue."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Layer","On-chain","Off-chain"],
        rows: [
          ["Documents","Salted hashes, Merkle roots, anchoring transaction IDs","Documents, drafts, privileged material, matter files"],
          ["Signatures","Hash of the signed packet; signer wallet addresses where used","Signer identity, consent records, e-signature audit trail"],
          ["Evidence","Hashes of each custody event","Evidence files, custody forms, analyst notes"],
          ["Escrow","Condition status, approvals, release transactions if digital assets are used","Escrow agreement, funds held by the licensed holder or trust account, KYC"],
          ["DAO governance","Proposals, votes, treasury transactions, contract identifiers","Articles, operating agreement, member identities where required"],
          ["Reporting","—","Certifications, court filings, bar and tax records"]
        ]
      },
      {
        type: "subheading",
        text: "Why privileged data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Client confidences and privileged material must be protected under Model Rule 1.6 and applicable privacy laws, and a public ledger cannot be edited or erased. Only salted hashes and proofs go on-chain. A permissioned ledger reduces exposure but does not remove it, because every node operator holds a copy."
      },
      {
        type: "subheading",
        text: "What a hash proves and what it does not"
      },
      {
        type: "paragraph",
        text: "A matching hash proves that the document in hand is identical to the one fingerprinted, and the ledger shows it was fingerprinted by a certain time. It does not prove who wrote or signed the document, whether a signer consented, whether the content is true, or that no other version exists. Vermont's statute says the same: its presumption covers the record's date and authenticity, not the truth or validity of what it says."
      },
      {
        type: "heading",
        text: "Standards and Systems Integration"
      },
      {
        type: "paragraph",
        text: "A blockchain record that lawyers cannot reach from their own tools will not be used. We connect to the systems legal teams already run: document management systems such as iManage and NetDocuments, e-signature platforms, contract lifecycle management tools, practice management and trust accounting software, e-discovery platforms and evidence management systems. Hashing uses SHA-256; trusted timestamps can be paired with RFC 3161 timestamp authorities; proofs are exported in open formats so they can be checked without us. Ledger choice depends on the parties: a public chain such as Ethereum or Bitcoin for independent anchoring, or a permissioned ledger such as Hyperledger Fabric where several firms or a court operate the nodes. Keys sit in hardware security modules or multi-party computation wallets with policy controls."
      },
      {
        type: "heading",
        text: "Choosing a Platform for a Legal Project"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: e-signature audit trails, RFC 3161 timestamps and DMS version history","Records checked only by the firm and its clients","Usually the simplest. We cost it beside every blockchain option"],
          ["Hash anchoring on a public chain","Independent proof of existence and integrity that any party can verify","Metadata exposure; salting; who pays and holds the anchoring key"],
          ["Permissioned ledger operated by several firms, a court or an industry group","Shared evidence, escrow or registry records among known parties","Governance, node operators, who can read, long-term hosting"],
          ["Smart contracts on a public chain","DAO governance, digital asset escrow, royalty splits","Contract audits, upgrade rules, key control, entity and securities law"],
          ["Hybrid: permissioned records anchored to a public chain","Privacy among parties plus public, independent timestamps","Two systems to run and certify"]
        ]
      },
      {
        type: "paragraph",
        text: "For a broader view, read our guide to [public versus private blockchains for enterprise](/comparison/public-vs-private-blockchain-enterprise). Who controls keys, funds and confidential data matters more than the chain."
      },
      {
        type: "heading",
        text: "US Regulatory and Legal Requirements"
      },
      {
        type: "paragraph",
        text: "This section summarises rules that shape legal blockchain projects as of 4 December 2026. It is not legal advice; your counsel decides how they apply."
      },
      {
        type: "subheading",
        text: "E-signatures, electronic records and smart contracts"
      },
      {
        type: "paragraph",
        text: "The federal ESIGN Act says a signature, contract or record in interstate commerce cannot be denied legal effect solely because it is electronic ([15 U.S.C. §7001](https://www.law.cornell.edu/uscode/text/15/7001)). It excludes wills and testamentary trusts, family law matters, most of the Uniform Commercial Code, court orders and filings, and certain consumer notices such as foreclosure and eviction notices ([15 U.S.C. §7003](https://www.law.cornell.edu/uscode/text/15/7003)). The Uniform Electronic Transactions Act is adopted in 49 states and the District of Columbia; New York uses its own Electronic Signatures and Records Act. Arizona ([A.R.S. §44-7061](https://www.azleg.gov/ars/44/07061.htm)), Tennessee and Illinois have statutes saying blockchain signatures, records or smart contract terms cannot be denied effect for that reason alone."
      },
      {
        type: "subheading",
        text: "Evidence and authentication"
      },
      {
        type: "paragraph",
        text: "Federal Rules of Evidence 902(13) and 902(14) took effect on 1 December 2017. They let records generated by an electronic process, and data copied from a device or file, be self-authenticated by a qualified person's certification, with notice to the other side; 902(14) contemplates hash values. Vermont's statute, amended most recently with effect from 6 June 2024, makes a blockchain record with a qualified person's declaration self-authenticating. Illinois bars excluding evidence solely because a blockchain was used. A proposed Federal Rule of Evidence 707 on machine-generated evidence was not advanced by the advisory committee in May 2026. Hearsay and relevance rules still apply to what a record says."
      },
      {
        type: "subheading",
        text: "Client funds, escrow licensing and trust accounts"
      },
      {
        type: "paragraph",
        text: "Escrow holders are licensed in many states; California's Escrow Law covers internet escrow and limits the attorney exemption. A platform that holds and transmits customer funds may also need money transmitter licences. Lawyers holding client property follow Model Rule 1.15 as adopted in their state. We found no ABA formal opinion on lawyers holding crypto as of December 2026; state opinions range from \"never in a trust account\" (North Carolina) and \"convert immediately\" (Nebraska) to \"allowed with safeguards outside the IOLTA account\" (Ohio, Virginia, Maryland, District of Columbia)."
      },
      {
        type: "subheading",
        text: "Confidentiality and technology competence"
      },
      {
        type: "paragraph",
        text: "Model Rule 1.6(c) requires reasonable efforts to prevent unauthorized disclosure of client information, and comment 8 to Model Rule 1.1, adopted by the ABA in 2012 and by about 40 states, expects lawyers to understand the benefits and risks of relevant technology. In practice this means documenting what goes on-chain, who runs the nodes, where keys sit, and how a request to delete data is handled."
      },
      {
        type: "subheading",
        text: "DAO entity law and liability"
      },
      {
        type: "paragraph",
        text: "Wyoming's DAO LLC law took effect on 1 July 2021 and was amended in 2022 and 2023: the articles must state how far management is algorithmic and identify the smart contracts used, and the operating agreement may itself be a smart contract. Wyoming's Decentralized Unincorporated Nonprofit Association (DUNA) Act took effect on 1 July 2024 for nonprofit associations of at least 100 members ([SF0050](https://www.wyoleg.gov/2024/Enroll/SF0050.pdf)); a 2026 amendment, effective 1 July 2026, converts a DUNA that falls below 100 members into an ordinary association. Utah's DAO Act took effect on 1 January 2024, Tennessee's DAO LLC law in April 2022 and Vermont's blockchain-based LLC law in July 2018. The Ooki DAO case ended in a default judgment, and the bZx and Lido rulings were at the pleading stage, but together they show the risk of operating without an entity."
      },
      {
        type: "subheading",
        text: "Digital assets as property and collateral"
      },
      {
        type: "paragraph",
        text: "UCC Article 12 and related 2022 amendments, enacted in more than 30 states including New York (effective 3 June 2026), define control of controllable electronic records and how security interests in them are perfected. Federal securities treatment of tokens remains unsettled: the SEC chair outlined a non-binding token taxonomy in November 2025, and the CLARITY Act market-structure bill failed a Senate cloture vote on 15 September 2026 and is not law. Projects that issue or govern tokens need securities counsel."
      },
      {
        type: "heading",
        text: "The BRIEF Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver legal blockchain projects in five stages. Each ends with a document your team and outside counsel can review, and each can end with a written recommendation not to continue."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Brief the matter and rules","Map documents, parties, funds, keys and confidential data; identify evidence, ethics, escrow and entity rules with your counsel","Matter and Rules Map","1–3 weeks"],
          ["2. Review fit and architecture","Compare blockchain options with e-signature audit trails, timestamp authorities and existing systems; choose ledger, key model and integrations; cost each option","Fit and Architecture Assessment, with a no-build option","2–4 weeks"],
          ["3. Implement","Hashing and anchoring service, smart contracts, DMS and e-signature integration, proof storage and verification tools","Tested release, verification guide and control mapping","6–24 weeks"],
          ["4. Evaluate in a pilot","Independent smart contract and security review; one practice group, matter type or product line; counsel and records team sign-off","Review report and pilot results","6–12 weeks"],
          ["5. Follow through","Key rotation, monitoring, certification support for litigation, updates as statutes and bar opinions change","Operations Runbook and certification template","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Timelines assume the first two stages are complete. Skipping them usually costs about twice their length in rework. Counsel review often sets the launch date, so your lawyers join at stage 1."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Fit and architecture assessment","$15,000–$30,000","2–4 weeks"],
          ["Document attestation added to an existing DMS, e-signature or legal tech product","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Single smart contract (for example escrow release logic, an attestation registry or a governance module), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["DAO governance contracts and membership registry matched to the entity's articles","$25,000; $60,000–$100,000 for mid-range builds","10–16 weeks"],
          ["Shared evidence, escrow or registry ledger among several parties (pilot)","$80,000; $150,000–$200,000 for mid-range builds","12–24 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: ledger fees, node hosting, key management, security reviews, outside counsel and escrow or custody providers. See the [smart contract development cost guide](/cost/smart-contract-development-cost) and the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "Number of documents, matters and parties",
          "Public, permissioned or hybrid ledger, and who runs the nodes",
          "Integrations: DMS, e-signature, practice management, trust accounting, e-discovery",
          "Key management and escrow holder arrangements",
          "Review depth: smart contract audit, penetration testing, counsel and records review"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "Records that only the firm and its clients ever check: e-signature audit trails and DMS version history are enough.",
          "Anything that must be deleted or amended on request: keep it off any ledger.",
          "Escrow where no licensed holder or trust account will take responsibility for the funds.",
          "Projects that expect a timestamp to prove authorship, consent or truth.",
          "DAOs without counsel or a chosen legal entity.",
          "Teams without a plan for key custody and recovery."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Legal Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A platform demo","A matter and rules map, with a no-build option"],
          ["Claims about records","\"Tamper-proof\", \"unhackable\"","What a hash proves and what it does not, stated plainly"],
          ["Client data","Stored \"on the blockchain\"","Salted hashes on-chain; documents stay in your DMS"],
          ["Escrow","\"The smart contract is the escrow agent\"","Logic controlled by a licensed holder or your firm, with trust-account opinions mapped"],
          ["DAO structures","Governance tokens first","Contracts built to match the entity's articles and operating agreement"],
          ["Evidence","Assumed admissible","Certification process designed for FRE 902(13)/(14) and state statutes"],
          ["Sources","Undated statistics","Sourced, dated facts; illustrative case studies labelled as such"],
          ["Where we are not the right choice","Rarely stated","We do not give legal advice, act as escrow agent or hold client funds; we work with counsel and licensed providers who do"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Legal Teams"
      },
      {
        type: "list",
        items: [
          "[Smart contract development](/service/smart-contract-development) for escrow, attestation and governance contracts.",
          "[Smart contract audit process](/process/smart-contract-audit-process) for independent review before launch.",
          "[DAO governance design](/process/dao-governance-design) and [DAO governance consultants](/service/hire-dao-governance-consultant) for governance models.",
          "[Asset tokenization legal structure](/process/asset-tokenization-legal-structure) for tokenized securities.",
          "[Blockchain legal glossary](/templates/blockchain-legal-glossary) for terms used in agreements.",
          "[Blockchain development for government](/industries/blockchain-development-government) for courts and public records.",
          "[Blockchain development for real estate](/industries/blockchain-development-real-estate) for deeds and closings.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does legal blockchain development cost?",
        answer: "It depends on scope. A fit and architecture assessment starts from $15,000–$30,000. Adding document attestation to an existing document management, e-signature or legal tech product starts from about $15,000, a single reviewed smart contract from $8,000, DAO governance contracts matched to an entity from about $25,000, and a shared evidence, escrow or registry ledger pilot from $80,000. Ledger, hosting, key management and counsel costs are running costs on top."
      },
      {
        question: "How long does a legal blockchain project take?",
        answer: "An assessment takes 2–4 weeks. Attestation integrations typically take 6–12 weeks, single smart contracts 4–10 weeks and multi-party ledger pilots 12–24 weeks, followed by a pilot with one practice group or product line. Counsel review and escrow or custody arrangements often take longer than the build, so we start them in the first stage."
      },
      {
        question: "Can a smart contract replace a lawyer-drafted agreement?",
        answer: "Not for most commercial agreements. A smart contract can execute defined steps, such as releasing a payment when approvals are recorded, but the agreement must still define what the conditions mean, what happens if the code fails or the parties disagree, and which law governs. The usual pattern is a lawyer-drafted contract that refers to the smart contract for specific steps. Electronic signatures and records are already binding under ESIGN and state UETA laws, and Arizona, Tennessee and Illinois also recognise smart contract terms."
      },
      {
        question: "How does smart contract escrow work for a law firm?",
        answer: "The escrow agreement stays the governing document and a licensed escrow holder or the firm's trust account holds the funds. A smart contract or shared ledger records the release conditions, such as signatures, approvals and deliverables, so every party can see the status. When conditions are met, the holder releases funds through bank rails or, where lawful, from a multi-signature digital asset wallet. We do not design escrow where code alone holds client money."
      },
      {
        question: "Can lawyers hold cryptocurrency for clients in a trust account?",
        answer: "It depends on the state. North Carolina says virtual currency cannot be deposited in a trust account, Nebraska requires immediate conversion to dollars, and Ohio, Virginia, Maryland and the District of Columbia allow crypto to be held as client property with safeguards, outside the IOLTA account. We found no ABA formal opinion on the question as of December 2026. Check your state bar's guidance with counsel before designing custody."
      },
      {
        question: "Does a blockchain timestamp prove a document is authentic?",
        answer: "It proves that a document identical to the one you hold existed by the time it was anchored and has not changed since. It does not prove who created or signed it, whether a signer consented, or whether the content is true. Vermont's blockchain evidence statute draws the same line. Pair anchoring with e-signature audit trails and identity checks when authorship matters."
      },
      {
        question: "Is blockchain evidence admissible in US courts?",
        answer: "Blockchain records are evidence like any other electronic record: they must be authenticated, relevant and not excluded as hearsay. Federal Rules of Evidence 902(13) and 902(14), in force since 1 December 2017, allow certification of electronic records and hash-verified copies, and Vermont, Arizona, Tennessee and Illinois have statutes recognising blockchain records. A court decides admissibility in each case."
      },
      {
        question: "What is a DAO LLC and which states allow one?",
        answer: "A DAO LLC is a limited liability company whose governance runs partly or wholly through smart contracts. Wyoming has allowed them since July 2021, Tennessee since April 2022 and Utah since January 2024, and Vermont has allowed blockchain-based LLCs since 2018. Wyoming requires the articles to identify the smart contracts used and state how far management is algorithmic."
      },
      {
        question: "What is the difference between a Wyoming DAO LLC and a DUNA?",
        answer: "A DAO LLC is a limited liability company, for profit or not, that can have few members and distribute profits. A DUNA, available in Wyoming since July 2024, is a nonprofit association with at least 100 members that cannot distribute profits; members are not liable for its debts merely because they are members. Uniswap's governance adopted a DUNA in September 2025. Counsel should choose the structure; we build contracts that match it."
      },
      {
        question: "Can blockchain replace copyright or patent registration?",
        answer: "No. An anchored timestamp is evidence that a file existed by a certain date, which can help in a dispute about who created something first. It is not copyright registration with the US Copyright Office, a patent or trademark filing with the USPTO, or proof of authorship. Use it alongside registration, not instead of it."
      },
      {
        question: "Do client documents have to go on the blockchain?",
        answer: "No, and they should not. Only salted hashes and proofs go on-chain; documents stay in the firm's document management system. Public ledgers cannot be edited or erased, and confidentiality duties under Model Rule 1.6 require reasonable efforts to prevent disclosure, so we also keep anchoring wallets separate from client and matter names."
      },
      {
        question: "Should a legal project use a public or permissioned blockchain?",
        answer: "Use a public chain when you need anyone, including an opposing party, to verify a timestamp independently, and put only hashes on it. Use a permissioned ledger when several known parties, such as firms, a court or an industry group, share records they do not want public. Many legal systems combine the two: permissioned records anchored to a public chain."
      }
    ],
    cta: {
      title: "Discuss Your Legal Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we map your documents, parties, funds, keys and confidential data and the rules that apply, with your counsel, 2) we compare blockchain options with the e-signature audit trails and timestamp services you already have, 3) you receive a fixed-scope proposal or a written recommendation not to build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Legal Project Assessment"
    }
  },
  {
    id: 18,
    slug: "blockchain-for-small-business",
    title: "Blockchain for Small Business — Stablecoin Payments Through Processors, Payouts Abroad, Loyalty Rewards, Milestone Escrow and What Is Worth Building",
    excerpt: "Blockchain for small business: when to accept crypto or stablecoins through a processor, loyalty rewards, milestone escrow, and what is worth building.",
    category: "Industry",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "22 min read",
    image: "/assets/small-business.svg",
    hero: {
      badge: "SMALL BUSINESS",
      title: "Blockchain for Small Business: Payments, Loyalty and Invoices",
      description: "We help owner-run US businesses decide what blockchain is worth using, and build it when it is: stablecoin and crypto payments through mainstream processors, payouts to overseas contractors and suppliers, loyalty rewards, milestone payments, product records and small-farm traceability. Processor options, fees, refunds and tax records are compared before any build is quoted."
    },
    credibility: [
      "Building blockchain systems since 2014",
      "Processor options compared before any build",
      "Fees, refunds and tax records mapped",
      "Independent review before go-live"
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Blockchain for small business means using stablecoin and crypto payment processors, simple smart contracts and shared records where they solve a specific problem, such as card fees, cross-border payments, slow invoices or proving a product's history, at a cost a small business can recover."
      },
      {
        type: "heading",
        text: "What Blockchain for Small Business Covers"
      },
      {
        type: "paragraph",
        text: "This page is for owners and managers of the 36.2 million US small businesses counted by the SBA's Office of Advocacy in 2026, and for the people who advise them ([SBA Advocacy](https://advocacy.sba.gov/2026/02/03/frequently-asked-questions-about-small-business-2026/)). The common question is simple: is any of this worth our time and money, and if so, which part?"
      },
      {
        type: "paragraph",
        text: "The live version of this page described three uses: crypto payment acceptance, NFT customer loyalty and smart contract invoice payments, plus two FAQs. All stay and are rewritten below, with corrections. Crypto acceptance was priced as a $15,000–$40,000 build; today a small business can switch it on through Stripe, PayPal, Shopify or Coinbase without building anything. The claimed processing cost \"under 0.5%\" was too low for those processors, and \"no chargebacks\" left out that refunds and consumer-protection duties remain. We found no evidence that NFT loyalty keeps customers better than points, and the best-known brand programs have closed. And a smart contract cannot end 30–60 day payment terms on its own: it can only release money a client has already put in escrow."
      },
      {
        type: "paragraph",
        text: "Brand-scale loyalty, product authentication and store checkout are covered on our page on [blockchain development for retail](/industries/blockchain-development-retail), farm and food traceability on our page on [blockchain development for agriculture](/industries/blockchain-development-agriculture), and stablecoin payouts in depth on our page on [blockchain development for fintech](/industries/blockchain-development-fintech). Our [small business blockchain services](/service/blockchain-for-small-business) page lists engagement options. This page helps you decide."
      },
      {
        type: "paragraph",
        text: "Clickmasters has built blockchain systems since 2014 across 1,000+ projects. On a small business project the first deliverable is not a smart contract. It is a short fit and cost review: which customers or partners actually want to pay or be paid this way, which processor already offers it, what it costs per month, and the one or two places a small build might pay for itself."
      },
      {
        type: "heading",
        text: "Buy, Configure or Build: The Decision First"
      },
      {
        type: "table",
        headers: ["Need","Start with (buy)","Configure","Build only when"],
        rows: [
          ["Accept crypto or stablecoin payments","A processor you may already use: Stripe, PayPal, Shopify Payments or Coinbase Business","Automatic conversion to dollars, refund policy, accounting export","Crypto volume is meaningful and you need features processors lack, such as your own wallets for a marketplace"],
          ["Pay overseas contractors or suppliers","Stablecoin payouts through a payment provider","Approval rules, payee records, tax forms","You pay many people abroad and run your own treasury, through a licensed partner"],
          ["Loyalty rewards","The points program in your point-of-sale or ecommerce platform","Tiers, rewards, email or phone sign-in","Rewards must work across partner businesses or be checked outside your own systems"],
          ["Milestone payments and invoices","Deposits, invoicing tools, instant bank payments (FedNow, RTP)","Milestone schedule in the contract","Repeat milestone work with clients who agree to pre-fund payments in stablecoin"],
          ["Product authenticity","A tag-and-authentication service","Tags, scan page","Your products are resold and buyers need to check their history"],
          ["Farm or food traceability","Traceability software or well-kept lot records","Lot codes, buyer exports","Several buyers require shared lot records they can check"]
        ]
      },
      {
        type: "paragraph",
        text: "In our experience most small businesses stop at the first two columns. That is a good outcome."
      },
      {
        type: "heading",
        text: "The Small Business Problems Blockchain Can Help With"
      },
      {
        type: "table",
        headers: ["Problem","What the evidence shows","Where blockchain can help"],
        rows: [
          ["Card processing fees","Stripe charges 2.9% + 30¢ for US online card payments; Square's free plan charges 2.6% + 15¢ in person and 3.3% + 30¢ online ([Stripe](https://stripe.com/pricing), [Square](https://squareup.com/us/en/pricing))","Stablecoin payments through a processor cost about 0.8%–1.5% today, for the customers who choose to pay that way"],
          ["Late-paying clients","In QuickBooks' 2026 survey of 1,305 US owners, 59% had invoices more than 30 days overdue, and the average amount owed was $17.7K ([QuickBooks](https://quickbooks.intuit.com/r/small-business-data/small-business-late-payments-report-2026/))","Milestone escrow, where a client funds each stage up front and release follows sign-off"],
          ["Paying people abroad","The World Bank put the global average cost of sending $200 at 6.49% in early 2025 ([World Bank](https://remittanceprices.worldbank.org/sites/default/files/rpw_main_report_and_annex_q125_1_0.pdf))","Stablecoin payouts to contractors and suppliers, often arriving within minutes"],
          ["Proving a product or document","Counterfeits and disputes turn on records each side controls","A record of a product's or document's fingerprint that a buyer can check independently"]
        ]
      },
      {
        type: "paragraph",
        text: "Demand is the limit. In 2025, 10% of US adults used crypto, but only 2% used it to buy something or make a payment, and the most common reason was that the recipient preferred it ([Federal Reserve](https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-banking.htm)). Small cross-border and business-to-business payments are where stablecoins most often help a small business today."
      },
      {
        type: "heading",
        text: "What Happened to Small Business Blockchain Programs"
      },
      {
        type: "paragraph",
        text: "The table lists named, public programs and their status as of December 2026. It shows which patterns lasted. It is not an endorsement of any company or product, and fees change: check the provider's page before you sign up."
      },
      {
        type: "table",
        headers: ["Program","What it does","Status (December 2026)"],
        rows: [
          ["Stripe stablecoin payments","Accepts USDC and other stablecoins, settles to your Stripe balance in dollars; 1.5% per payment, with a 0.8% promotional rate shown until 1 January 2027 ([Stripe](https://docs.stripe.com/payments/stablecoin-payments))","Operating for US businesses; refunds in stablecoin; $10,000 per-transaction limit"],
          ["PayPal Pay with Crypto","Lets US merchants accept crypto, settled in dollars; launched July 2025; 0.99% until 31 July 2027, then 1.5% ([PayPal](https://www.paypal.com/us/campaign/pay-with-crypto))","Operating; PayPal Seller Protection does not apply to these payments"],
          ["Shopify USDC on Base","USDC checkout with Coinbase and Stripe, announced June 2025; charged at the standard Shopify Payments rate, with a rebate of up to 0.5% in the US ([Shopify](https://www.shopify.com/news/stablecoins-on-shopify))","Operating; paid out in dollars by default"],
          ["Coinbase Commerce","Crypto checkout for merchants, listed at 1%","Folded into Coinbase Business; US transition deadline 31 March 2026 ([Coinbase](https://www.coinbase.com/business/payments))"],
          ["Starbucks Odyssey","NFT \"stamps\" added to Starbucks Rewards","Closed on 31 March 2024 ([Restaurant Dive](https://www.restaurantdive.com/news/starbucks-shutters-nft-beta-test/710544/))"],
          ["Nike RTFKT","NFT sneakers and digital wearables","Wound down by the end of January 2025 ([The Block](https://www.theblock.co/news/business/2024-12-02-nike-owned-nft-wearables-startup-rtfkt-is-winding-down-329097))"]
        ]
      },
      {
        type: "paragraph",
        text: "The pattern: crypto and stablecoin payments moved into processors small businesses already use, which settle in dollars and handle the blockchain side. Loyalty programs built around tradable NFTs closed, even at the largest brands. The lesson for a small business is to use what processors offer and to keep rewards simple."
      },
      {
        type: "heading",
        text: "Three Failure Modes in Small Business Blockchain Projects"
      },
      {
        type: "subheading",
        text: "1. Building what a processor already sells"
      },
      {
        type: "paragraph",
        text: "A custom payment gateway or wallet costs tens of thousands of dollars, plus security reviews, hosting and key management every month. Stripe, PayPal, Shopify and Coinbase now offer stablecoin or crypto checkout for about 1%–1.5% per payment. Unless you have meaningful crypto volume or a need they do not cover, a build costs more than it saves. Prevention: test with a processor for a few months and measure how many customers use it."
      },
      {
        type: "subheading",
        text: "2. Rewards marketed as assets"
      },
      {
        type: "paragraph",
        text: "A loyalty token sold on its resale value attracts speculators, not regulars. It can also raise securities, fraud and unclaimed-property questions, and it leaves customers holding something when the program ends. Starbucks closed Odyssey after 18 months, and Nike's RTFKT wound down. Prevention: rewards customers redeem in your business, sign-in by email or phone with no wallet to set up, no promise of resale value or cash redemption, and a written plan for ending the program."
      },
      {
        type: "subheading",
        text: "3. Treating \"no chargebacks\" as a benefit"
      },
      {
        type: "paragraph",
        text: "A stablecoin payment cannot be pulled back through a card network. The FTC warns that crypto payments do not come with the legal protections cards have ([FTC](https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams)), so customers rely on you for refunds, and consumer-protection laws still apply. PayPal Seller Protection does not cover crypto payments, and Stripe refunds go back in stablecoin. If you hold crypto yourself, a lost key or a payment-redirection scam can mean a loss no one can reverse: the FBI's IC3 recorded $11.4 billion in crypto-related losses and $3.05 billion in business email compromise in 2025 ([IC3](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)). Prevention: a written refund policy, automatic conversion to dollars, and verbal confirmation of any change to payment details."
      },
      {
        type: "heading",
        text: "Use Cases for Small Businesses"
      },
      {
        type: "subheading",
        text: "Accepting crypto and stablecoin payments"
      },
      {
        type: "paragraph",
        text: "Switch on stablecoin or crypto checkout in your processor, convert to dollars automatically, and treat it as one more payment method, not a replacement for cards. It suits online stores with international customers, high-ticket sales to customers who ask to pay this way, and businesses whose customers already hold stablecoins. Our guides on [how to accept crypto payments](/howto/how-to-accept-crypto-payments) and the [best crypto payment gateways](/listicles/best-crypto-payment-gateways) compare options. A [custom crypto payment gateway](/service/crypto-payment-gateway-development) makes sense only at volume."
      },
      {
        type: "subheading",
        text: "Paying overseas contractors and suppliers"
      },
      {
        type: "paragraph",
        text: "Pay freelancers, agencies and suppliers abroad in a regulated dollar stablecoin through a payout provider, with the recipient converting locally. Total cost depends on the provider's fees and the recipient's off-ramp, not just the network fee, so compare it with your current transfer route for each country."
      },
      {
        type: "subheading",
        text: "Milestone payments and B2B invoices"
      },
      {
        type: "paragraph",
        text: "For project work, the client funds each milestone into a smart contract escrow at the start, and the funds release when the milestone is signed off, or after a set review period. This stops \"the check is in the mail\", but only with clients who agree to pre-fund in stablecoin, and it needs a written agreement on what counts as delivered and how disputes are settled. For most clients, deposits, clear terms and instant bank payments through FedNow or RTP do the same job without a blockchain."
      },
      {
        type: "subheading",
        text: "Loyalty rewards"
      },
      {
        type: "paragraph",
        text: "Keep points in your point-of-sale or ecommerce platform unless rewards need to work across several businesses, such as a neighbourhood or partner program, or be checked outside your own systems. If you use tokens, create wallets behind an email or phone sign-in so customers never see one. Our guide on [how to build a blockchain loyalty program](/howto/how-to-build-blockchain-loyalty-program) and the [illustrative NFT loyalty case study](/case-studies/case-study-nft-loyalty-program-retail) (labelled illustrative on its page) show the design."
      },
      {
        type: "subheading",
        text: "Product and document records"
      },
      {
        type: "paragraph",
        text: "Makers and premium small brands can give each item a tag that links to a record of when and where it was made and who has owned it, so resale buyers can check it. Any business can record a fingerprint (hash) of a contract, design or delivery note to show it existed on a date and has not changed since. Brand-scale authentication is covered on our retail page, and legal-grade document records on our page on [blockchain development for legal services](/industries/blockchain-development-legal)."
      },
      {
        type: "subheading",
        text: "Small-farm and specialty food traceability"
      },
      {
        type: "paragraph",
        text: "Record lot codes, harvest dates and handoffs so that buyers and customers can trace a product through a QR code. The FDA's Food Traceability Rule will not be enforced before 20 July 2028, and very small farms are exempt, but buyers may ask for traceability records sooner. A shared ledger helps only when several buyers need the same records."
      },
      {
        type: "heading",
        text: "How Accepting Stablecoin Payments Works, Step by Step"
      },
      {
        type: "paragraph",
        text: "This is the flow we set up for a small online or in-person business using a processor."
      },
      {
        type: "list",
        items: [
          "Step 1: Decide: check whether customers ask to pay this way, and estimate the share of sales it might take.",
          "Step 2: Switch on: enable stablecoin or crypto payments in your processor and choose automatic conversion to dollars.",
          "Step 3: Check out: the customer pays from their wallet; the price is fixed in dollars for a short window.",
          "Step 4: Confirm: the processor confirms the payment on the network and screens the paying wallet.",
          "Step 5: Settle: dollars reach your processor balance and then your bank on the processor's payout schedule.",
          "Step 6: Refund if needed: refunds are issued by you, in stablecoin, under your posted refund policy.",
          "Step 7: Record: each payment is booked as income at its dollar value, using the processor's export in your accounting software."
        ]
      },
      {
        type: "paragraph",
        text: "The weak points are steps 1 and 7: few customers may use it, and records must be complete for tax. Network speed is rarely the issue."
      },
      {
        type: "heading",
        text: "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"
      },
      {
        type: "table",
        headers: ["Area","On-chain","Off-chain"],
        rows: [
          ["Payments","Stablecoin transfers, transaction IDs","Orders, invoices, customer details, refunds policy"],
          ["Payouts","Transfers to recipients' wallets or payout partners","Contractor agreements, tax forms, approvals"],
          ["Loyalty","Reward tokens and redemptions, if tokens are used","Customer accounts, contact details, program terms"],
          ["Milestone escrow","Escrowed funds, release and refund rules","Contract, delivery evidence, dispute process"],
          ["Product records","Item identifiers and record fingerprints","Photos, certificates, customer names"],
          ["Accounting","—","Books, dollar values at receipt, tax filings"]
        ]
      },
      {
        type: "subheading",
        text: "Why keys are the main risk"
      },
      {
        type: "paragraph",
        text: "If a processor holds the crypto and converts it to dollars, you never manage a private key. If you hold crypto yourself, whoever has the key controls the money, and a lost or stolen key cannot be recovered by a bank. We recommend processor custody for most small businesses, and multi-signature or managed wallets with written recovery steps for the rest."
      },
      {
        type: "subheading",
        text: "Why customer data stays off-chain"
      },
      {
        type: "paragraph",
        text: "Public blockchains are public. Customer names, emails, addresses and purchase histories stay in your store, point-of-sale and accounting systems; only payments, tokens and fingerprints go on-chain."
      },
      {
        type: "heading",
        text: "Choosing an Approach for a Small Business"
      },
      {
        type: "table",
        headers: ["Option","Suits","Watch for"],
        rows: [
          ["No blockchain: cards, ACH, FedNow or RTP, built-in points","Most businesses and most customers","Usually the simplest. We cost it beside every other option"],
          ["Processor with crypto or stablecoin checkout","Online stores and businesses whose customers ask to pay this way","Fees (about 0.8%–1.5%), refund handling, payout timing, tax records"],
          ["Stablecoin payout provider","Businesses paying contractors or suppliers abroad","Provider and off-ramp fees by country, recipient tax forms"],
          ["Hosted loyalty or token tool","Partner or multi-location reward programs","Data ownership, exit terms, no resale promises"],
          ["Small custom smart contract on a low-fee network (for example Base, Polygon or Solana)","Milestone escrow, shared reward or product records","Security review, key management, who maintains it"],
          ["Custom payment gateway","Businesses with meaningful crypto volume or marketplace needs","Build, audit and running costs; compliance"]
        ]
      },
      {
        type: "paragraph",
        text: "For what stablecoins are and how they differ from central bank digital currencies, see [CBDC vs stablecoin](/comparison/cbdc-vs-stablecoin)."
      },
      {
        type: "heading",
        text: "US Regulatory and Compliance Requirements"
      },
      {
        type: "paragraph",
        text: "This section summarises rules that affect small businesses as of 4 December 2026. It is not legal or tax advice; ask your accountant or attorney how they apply to you."
      },
      {
        type: "subheading",
        text: "Accepting crypto and money transmission"
      },
      {
        type: "paragraph",
        text: "FinCEN's guidance says a business that accepts virtual currency as payment for its own goods or services is not a money services business for that activity ([FinCEN, 2019](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models)). Exchanging crypto for others, sending money on others' behalf or holding customers' crypto is different and can require registration and state licences. Using a processor keeps you on the simple side."
      },
      {
        type: "subheading",
        text: "Taxes and records"
      },
      {
        type: "paragraph",
        text: "The IRS treats digital assets as property, not currency. Crypto or stablecoins received for goods or services are business income at their fair market value in dollars when received, and converting them later can create a gain or loss ([IRS](https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets)). Brokers report digital asset sales on Form 1099-DA for transactions from 1 January 2025. The Form 1099-K threshold for payment platforms is back to more than $20,000 and more than 200 transactions ([IRS](https://www.irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000)). Reporting digital asset receipts over $10,000 on Form 8300 is deferred until the IRS issues final regulations."
      },
      {
        type: "subheading",
        text: "Refunds and consumer protection"
      },
      {
        type: "paragraph",
        text: "Crypto payments lack the chargeback rights cards give consumers, so a clear refund policy matters more, and federal and state consumer-protection laws on deceptive practices still apply. Do not describe stablecoins as insured or risk-free."
      },
      {
        type: "subheading",
        text: "Stablecoins and the GENIUS Act"
      },
      {
        type: "paragraph",
        text: "The GENIUS Act, signed on 18 July 2025, takes effect on 18 January 2027. It regulates the companies that issue payment stablecoins: reserves, redemption and supervision. Payment stablecoins are not FDIC-insured and may not be marketed as insured. A business that simply accepts stablecoins through a processor takes on no new licence under the Act, but should use stablecoins from permitted issuers. Read our [summary of US stablecoin legislation](/news/us-stablecoin-legislation)."
      },
      {
        type: "subheading",
        text: "Loyalty rewards"
      },
      {
        type: "paragraph",
        text: "Rewards redeemed for goods and services in your business are the safest design. Avoid promising resale value, profits or cash redemption, which can raise securities and money transmission questions, and ask counsel how your state treats unused rewards and gift-card-like balances."
      },
      {
        type: "subheading",
        text: "Food traceability"
      },
      {
        type: "paragraph",
        text: "The FDA will not enforce the Food Traceability Rule (FSMA 204) before 20 July 2028. Farms with produce sales of $25,000 or less a year are exempt, and smaller retail food establishments have partial exemptions ([FDA](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods)). The rule requires records, not a blockchain."
      },
      {
        type: "heading",
        text: "The START Delivery Method"
      },
      {
        type: "paragraph",
        text: "We deliver small business projects in five stages. Each ends with a short document you can act on, and each can end with a recommendation to stop, often in favour of a processor setting."
      },
      {
        type: "table",
        headers: ["Stage","What happens","Output","Typical length"],
        rows: [
          ["1. Size up","Which customers, partners or payees want this; current fees and payment delays; tax and refund needs","Fit and Cost Review, with a no-build option","1–2 weeks"],
          ["2. Test off the shelf","Switch on a processor or hosted tool for a limited period and measure use","Test results and running costs","4–12 weeks (your team, with our checklist)"],
          ["3. Architect","Only if the test shows a gap: design the smallest contract or integration that fills it","Architecture and fixed quote","1–2 weeks"],
          ["4. Release","Build, independent smart contract review, launch to a few customers or partners","Tested release and review report","4–12 weeks"],
          ["5. Track","Monitor use, fees and keys; update for tax and rule changes","Monthly summary","Ongoing"]
        ]
      },
      {
        type: "paragraph",
        text: "Stage 2 decides most projects. If a processor or hosted tool does the job, we stop there and you pay nothing more."
      },
      {
        type: "heading",
        text: "Cost and Timeline Ranges"
      },
      {
        type: "paragraph",
        text: "All figures are starting points in USD, depending on scope. They are not quotes."
      },
      {
        type: "table",
        headers: ["Project type","Starting from","Typical timeline"],
        rows: [
          ["Stablecoin or crypto checkout through a processor","No build cost; processor fees of about 0.8%–1.5% per payment","1–2 weeks to set up"],
          ["Fit and cost review","$3,000–$8,000","1–2 weeks"],
          ["Single smart contract (for example milestone escrow, reward tokens or a product record registry), including review","$8,000; $25,000–$60,000 for mid-range builds","4–10 weeks"],
          ["Wallets, stablecoin payouts or token rewards added to an existing app or store","$15,000; $30,000–$60,000 for mid-range builds","6–12 weeks"],
          ["Custom crypto payment gateway (only with meaningful crypto volume)","$15,000; $40,000–$80,000 for mid-range builds","10–14 weeks"]
        ]
      },
      {
        type: "paragraph",
        text: "Running costs are separate: processor fees, network fees, hosting and monitoring, key management, security reviews and accounting time. See the [smart contract development cost guide](/cost/smart-contract-development-cost) and the [Web3 development cost guide](/cost/web3-development-cost) for the line items behind these ranges."
      },
      {
        type: "list",
        items: [
          "How many customers, partners or payees will use it",
          "Processor or hosted tool versus custom contract",
          "Integrations: store, point of sale, accounting, payout provider",
          "Key custody and recovery",
          "Review depth: smart contract audit and penetration testing"
        ]
      },
      {
        type: "heading",
        text: "When Blockchain Is Not the Right Fit"
      },
      {
        type: "list",
        items: [
          "Your customers have not asked to pay in crypto or stablecoins: test demand with a processor first, or skip it.",
          "Domestic payments that cards, ACH or instant bank payments already handle well.",
          "Loyalty programs where points in your current system work.",
          "Clients who will not pre-fund milestones: use deposits and clear terms instead.",
          "Anyone hoping a token will raise money or gain value: that is a securities question, not a small business project.",
          "Teams with no one to look after keys, refunds and records."
        ]
      },
      {
        type: "heading",
        text: "Clickmasters Compared With a Typical Blockchain Vendor"
      },
      {
        type: "table",
        headers: ["Question","Typical vendor","Clickmasters"],
        rows: [
          ["Where the project starts","A custom build quote","A fit and cost review that often ends with a processor setting"],
          ["Fees","\"Under 0.5%\" or \"no fees\"","Dated processor rates compared with your card costs"],
          ["Chargebacks","\"No chargebacks\" as a benefit","Refund policy and consumer-protection duties explained"],
          ["Loyalty","NFTs with resale value","Rewards customers redeem with you, no wallet to set up"],
          ["Invoices","\"Ends payment terms\"","Milestone escrow only where clients agree to pre-fund"],
          ["Taxes","Not mentioned","Income at dollar value, 1099 rules, records from day one"],
          ["Sources","Undated statistics","Sourced, dated facts; illustrative case studies labelled as such"],
          ["Where we are not the right choice","Rarely stated","When a processor already does the job, we tell you and stop"]
        ]
      },
      {
        type: "heading",
        text: "Related Services for Small Businesses"
      },
      {
        type: "list",
        items: [
          "[How to accept crypto payments](/howto/how-to-accept-crypto-payments) for step-by-step setup.",
          "[Crypto payment gateway development](/service/crypto-payment-gateway-development) for businesses that outgrow processors.",
          "[Smart contract development](/service/smart-contract-development) for milestone escrow and reward contracts.",
          "[Smart contract audit process](/process/smart-contract-audit-process) for review before launch.",
          "[Blockchain development for retail](/industries/blockchain-development-retail) for brand-scale loyalty and authentication.",
          "[Blockchain development for agriculture](/industries/blockchain-development-agriculture) for farm and food traceability.",
          "[Blockchain development for fintech](/industries/blockchain-development-fintech) for stablecoin payouts in depth.",
          "[All industries we serve](/industries)."
        ]
      }
    ],
    faqs: [
      {
        question: "How much does blockchain cost for a small business?",
        answer: "Often nothing to build: stablecoin and crypto checkout through Stripe, PayPal, Shopify or Coinbase costs about 0.8%–1.5% per payment. A fit and cost review starts from $3,000–$8,000, a single reviewed smart contract such as milestone escrow from $8,000, adding wallets, payouts or reward tokens to an existing app from $15,000, and a custom payment gateway from $15,000. Running costs such as fees, hosting and security reviews are extra."
      },
      {
        question: "Is blockchain worth it for a small business?",
        answer: "Sometimes, for specific jobs. Stablecoin payouts to people abroad and stablecoin checkout for customers who ask for it can be worth switching on through a processor. Custom builds are worth it only where processors fall short, such as milestone escrow with clients who agree to pre-fund, or product records buyers need to check. Only 2% of US adults used crypto to pay for something in 2025, so test demand first."
      },
      {
        question: "Do I need a custom build, or can I use Shopify, Stripe or PayPal?",
        answer: "Most small businesses can use their processor. Shopify offers USDC checkout, Stripe offers stablecoin payments settled in dollars, PayPal offers Pay with Crypto, and Coinbase Business offers crypto checkout. Build only when you need something they do not offer, such as your own wallets for a marketplace, shared rewards across partner businesses or escrow logic."
      },
      {
        question: "Are crypto payment fees lower than card fees?",
        answer: "Somewhat, today. Stripe charges 2.9% + 30¢ for online cards and 1.5% for stablecoin payments, with a 0.8% promotional rate shown until 1 January 2027; PayPal charges 0.99% for crypto payments until 31 July 2027, then 1.5%; Shopify charges its standard rate with a rebate of up to 0.5% in the US. The saving applies only to the customers who pay that way, and promotional rates end."
      },
      {
        question: "Can customers charge back a crypto payment?",
        answer: "Not through a card network. A stablecoin payment is final once confirmed, which protects you from card chargeback fraud, but customers rely on you for refunds and consumer-protection laws still apply. Processors issue refunds in stablecoin, and PayPal Seller Protection does not cover crypto payments. Post a clear refund policy before you switch it on."
      },
      {
        question: "How are crypto payments taxed for a small business?",
        answer: "The IRS treats digital assets as property. Crypto or stablecoins you receive for goods or services are business income at their dollar value when received, and converting them later can create a gain or loss. Using a processor that converts to dollars at once keeps records simple. Keep the processor's transaction exports for your accountant."
      },
      {
        question: "Does the GENIUS Act affect a small business accepting stablecoins?",
        answer: "Only indirectly. The Act, which takes effect on 18 January 2027, regulates stablecoin issuers, requiring full reserves and redemption rights. A business that accepts stablecoins through a processor takes on no new licence, but should accept only stablecoins from permitted issuers and should not describe them as insured: payment stablecoins are not FDIC-insured."
      },
      {
        question: "Does accepting crypto payments require special licences for a small business?",
        answer: "Generally no. FinCEN's guidance says a business accepting virtual currency as payment for its own goods or services is not a money services business for that activity. Exchanging crypto for others, sending money on others' behalf or holding customers' crypto is different and can require federal registration and state licences. We check where your plan falls in the first stage."
      },
      {
        question: "Can we use blockchain for our loyalty program if our customers are not crypto users?",
        answer: "Yes. Customers sign in with an email or phone number and a wallet is created for them behind the scenes, so they never need to know a token is involved. Keep rewards redeemable in your business, avoid promising resale value, and first check whether the points program in your current system already does the job."
      },
      {
        question: "Can smart contracts fix late-paying clients?",
        answer: "Only for clients who agree to pre-fund work. With milestone escrow, the client deposits each milestone's payment in a smart contract at the start, and it is released on sign-off or after a set review period. A smart contract cannot make a client pay an invoice they have not funded. For most clients, deposits, clear terms and instant bank payments work without a blockchain."
      },
      {
        question: "Can a small farm use blockchain for traceability?",
        answer: "Yes, but it is rarely required. The FDA will not enforce its Food Traceability Rule before 20 July 2028, and farms with produce sales of $25,000 or less are exempt. Lot codes and good records meet the rule; a shared ledger helps when several buyers ask for the same records or you sell a premium story customers want to check."
      },
      {
        question: "How long does a small business blockchain project take?",
        answer: "Switching on a processor takes 1–2 weeks. A fit and cost review takes 1–2 weeks, a test with an off-the-shelf tool 4–12 weeks, and a small custom contract or integration 4–12 weeks including review. Most projects end after the test, with a processor setting instead of a build."
      }
    ],
    cta: {
      title: "Discuss Your Small Business Blockchain Project",
      description: "Book a 30-minute call with a solution architect, with a mutual NDA signed before the call. Then: 1) we look at who wants to pay or be paid this way, your current fees and payment delays, and your refund and tax needs, 2) we compare processor and hosted options with a small custom build, including monthly running costs, 3) you receive a fixed-scope proposal or a written recommendation to use a processor and not build.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Request a Small Business Fit Review"
    }
  },
];

export default industries;
