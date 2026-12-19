const faqHubs = [
  {
    id: 1,
    slug: "defi-development-faq",
    title:
      "DeFi Development FAQ — 20 Questions on Building Production DeFi Protocols",
    excerpt:
      "Economics modeling, flash loan resistance, liquidation cascades, collateralization ratios, and more — answered by engineers who have shipped production DeFi.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "12 min read",
    image: "/assets/defi-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "DeFi Development FAQ — 20 Questions on Building Production DeFi Protocols",
      description:
        "Economics modeling, flash loan resistance, liquidation cascades, collateralization ratios, and more — answered by engineers who have shipped production DeFi.",
    },
    credibility: [
      "20 expert answers",
      "Production-tested patterns",
      "Security-focused guidance",
      "Real-world examples",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "DeFi development needs specialized knowledge beyond general Solidity: economics modeling, awareness of MEV (profit taken by reordering transactions), oracle design and liquidation engine architecture. Minimum budget for a production DeFi protocol: $150,000–$400,000. Never use spot prices as oracles. Always design for flash loan resistance. Run bear market stress tests before launch.",
      },
      {
        type: "heading",
        text: "Q1: What is the minimum budget for a production DeFi protocol?",
      },
      {
        type: "paragraph",
        text: "Economics modeling, smart contracts, an audit and a front end together cost $150,000–$400,000. If your budget is below this, you have cut either the economics modeling (the most common fatal mistake) or the audit (the most dangerous cut).",
      },
      {
        type: "heading",
        text: "Q2: How do we prevent DeFi exploits?",
      },
      {
        type: "paragraph",
        text: "Model the protocol's economics before writing code. Build a thorough test suite with 95%+ coverage and invariant tests (checks that core rules always hold). Run automated analysis tools such as Slither and Mythril. Commission an independent external audit from a recognized DeFi-focused firm. After launch, monitor with Tenderly and run an Immunefi bug bounty.",
      },
      {
        type: "heading",
        text: "Q3: What is flash loan resistance?",
      },
      {
        type: "paragraph",
        text: "It means your protocol never uses a liquidity pool's spot price as an oracle, because a flash loan can move that price within a single block. Use Chainlink Data Feeds for all collateral prices instead; they aggregate prices from many independent node operators and exchanges. You can also cross-check them against an on-chain TWAP. Add a circuit breaker that trips if the oracle price moves more than 15% in 1 hour.",
      },
      {
        type: "heading",
        text: "Q4: What is a liquidation cascade?",
      },
      {
        type: "paragraph",
        text: "When collateral prices fall fast, many positions drop below their required collateral at the same time. The liquidation engine has to process them all before they go underwater (the debt is worth more than the collateral). Three defenses help. A tiered liquidation bonus grows as a position's health factor falls, so liquidators act sooner. A healthy collateralization buffer adds room: a 150% ratio gives 40 percentage points more time than 110%. An oracle circuit breaker pauses new borrowing during extreme price moves.",
      },
      {
        type: "heading",
        text: "Q5: What is the correct collateralization ratio for ETH collateral?",
      },
      {
        type: "paragraph",
        text: "A minimum collateralization ratio (CR) of 130–150% for ETH as collateral in a lending protocol. At a 150% minimum CR, a position stays overcollateralized even after a 33% ETH price drop. That gives the liquidation engine time to act.",
      },
      {
        type: "heading",
        text: "Q6: How do we choose between a fixed and variable interest rate model?",
      },
      {
        type: "paragraph",
        text: "A variable rate tied to pool utilization (the share of deposits currently borrowed) is the DeFi standard. When borrowing demand is high, rates rise and attract more lenders. When utilization is low, rates fall and encourage borrowing. Fixed-rate products such as Notional Finance and Element Finance serve users who want predictable rates, but they need a more complex architecture.",
      },
      {
        type: "heading",
        text: "Q7: What is the purpose of a TWAP oracle?",
      },
      {
        type: "paragraph",
        text: "TWAP stands for Time-Weighted Average Price: the average price over a set period, such as 30 minutes. It resists flash loan manipulation because an attacker must hold the manipulated price for the whole TWAP window. That takes a lot of capital and is expensive, so the attack makes no economic sense.",
      },
      {
        type: "heading",
        text: "Q8: What is a sandwich attack and how do we prevent it?",
      },
      {
        type: "paragraph",
        text: "A front-running attack. A bot spots your pending transaction in the mempool (the queue of unconfirmed transactions). It places one transaction before yours to move the price and one after to profit from the price impact. Prevention: slippage limits on AMM swaps, so a swap reverts if the price impact exceeds the user's tolerance. For MEV protection, submit transactions privately through Flashbots Protect.",
      },
      {
        type: "heading",
        text: "Q9: Should our DeFi protocol be upgradeable?",
      },
      {
        type: "paragraph",
        text: "In the early stages (the first 6–12 months), yes. Being able to patch bugs is worth the trust that an upgrade mechanism requires. As TVL grows and a community forms, move toward immutability or minimal upgrade paths. Put a TimelockController (48+ hours) on every upgrade, and require an on-chain governance vote for any upgrade.",
      },
      {
        type: "heading",
        text: "Q10: What is MEV and does it affect our protocol?",
      },
      {
        type: "paragraph",
        text: "MEV stands for Maximal Extractable Value: the value validators and searchers capture by reordering or inserting transactions within a block. It affects AMMs (sandwich attacks), lending protocols (front-running of liquidations) and arbitrage across pools. To reduce it, use slippage limits, commit-reveal schemes for sensitive operations (users submit a hidden commitment first and reveal it later) and private transaction submission.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Build Your DeFi Protocol?",
      description:
        "Let's build a production-grade DeFi protocol that survives market stress.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our DeFi Services",
    },
  },
  {
    id: 2,
    slug: "nft-development-faq",
    title:
      "NFT Development FAQ — 20 Questions on Building NFT Collections and Platforms",
    excerpt:
      "ERC-721 vs ERC-721A, Merkle allowlists, royalties, IPFS metadata, and more — answered for creators, brands, and technical teams.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "10 min read",
    image: "/assets/nft-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "NFT Development FAQ — 20 Questions on Building NFT Collections and Platforms",
      description:
        "ERC-721 vs ERC-721A, Merkle allowlists, royalties, IPFS metadata, and more — answered for creators, brands, and technical teams.",
    },
    credibility: [
      "Technical depth",
      "Creator-focused answers",
      "Gas optimization insights",
      "Royalty and compliance guidance",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "The total cost to launch an NFT collection ranges from $33,000–$105,000 (smart contract + audit + website + art generation). ERC-721A for batch minting (gas savings on multiple mints). Store metadata on IPFS or Arweave — never your own server. Set royalties at 5–7.5% for standard collections. Use Merkle trees for gas-efficient allowlists.",
      },
      {
        type: "heading",
        text: "Q1: What is the total cost to launch an NFT collection?",
      },
      {
        type: "paragraph",
        text: "Smart contract + audit: $8,000–$30,000. Minting website: $20,000–$45,000. Art generation: $5,000–$30,000. Total: $33,000–$105,000.",
      },
      {
        type: "heading",
        text: "Q2: Should we use ERC-721 or ERC-721A?",
      },
      {
        type: "paragraph",
        text: "ERC-721A for public mint collections where users mint multiple tokens in one transaction. Gas savings: minting 5 tokens in ERC-721A costs approximately the same as 1 in standard ERC-721. ERC-721 for 1/1 pieces and small collections.",
      },
      {
        type: "heading",
        text: "Q3: Do we need Chainlink VRF?",
      },
      {
        type: "paragraph",
        text: "For provably fair trait assignment where rarity must be verifiable: yes. For delayed reveal where traits are assigned by the team and revealed after mint closes: Chainlink VRF is not required, but the reveal process must be transparent.",
      },
      {
        type: "heading",
        text: "Q4: What is a Merkle tree allowlist and why is it gas-efficient?",
      },
      {
        type: "paragraph",
        text: "A Merkle tree compresses thousands of allowlisted addresses into a single 32-byte hash stored on-chain. The allowlist member provides a Merkle proof at mint time — the contract verifies the proof against the stored root. This is dramatically cheaper than storing all allowlisted addresses on-chain (which would cost $200,000+ for 10,000 addresses).",
      },
      {
        type: "heading",
        text: "Q5: Where should we store NFT metadata?",
      },
      {
        type: "paragraph",
        text: "IPFS or Arweave rather than your own server: if your server goes offline, the NFT points to nothing. IPFS is content-addressed, but files stay available only while someone keeps them pinned, so plan for redundant pinning and its ongoing cost. Arweave takes a one-time payment into an endowment designed to fund long-term storage; its permanence rests on the network's economic model, not a legal guarantee. Many projects use both.",
      },
      {
        type: "heading",
        text: "Q6: How do royalties work on secondary market sales?",
      },
      {
        type: "paragraph",
        text: "ERC-2981 (EIP-2981) stores your royalty recipient and rate in the smart contract so marketplaces can read them. It does not force payment: each marketplace decides whether to pay, many major marketplaces now treat creator fees as optional, and a direct wallet-to-wallet transfer pays nothing. Your own marketplace can pay royalties on every sale it settles, and transfer-restricting designs can enforce them on compatible marketplaces at the cost of limiting where tokens can trade.",
      },
      {
        type: "heading",
        text: "Q7: What is a Dutch auction for NFT minting?",
      },
      {
        type: "paragraph",
        text: "Price starts at a high point and decreases on a defined schedule until either the collection sells out or the floor price is reached. Mechanism: allows the market to determine the fair price rather than the team guessing it pre-mint. Prevents gas wars (bidders no longer need to overbid gas to get in at the right time).",
      },
      {
        type: "heading",
        text: "Q8: What is a revealed vs. unrevealed collection?",
      },
      {
        type: "paragraph",
        text: "Unrevealed: all tokens show a placeholder image at mint. After mint closes, the team uploads the actual art and metadata in a 'reveal' event. Revealed at mint: art is visible immediately. Unrevealed is standard for generative collections — it prevents snipers from targeting specific rare traits at mint.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Launch Your NFT Project?",
      description: "Let's build your NFT collection or marketplace.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our NFT Services",
    },
  },
  {
    id: 3,
    slug: "crypto-exchange-development-faq",
    title:
      "Crypto Exchange FAQ — 20 Questions Before Building a Crypto Exchange",
    excerpt:
      "Licensing, matching engines, market makers, KYC/AML, and infrastructure — answered for founders building crypto exchanges in the US and internationally.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "12 min read",
    image: "/assets/exchange-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "Crypto Exchange FAQ — 20 Questions Before Building a Crypto Exchange",
      description:
        "Licensing, matching engines, market makers, KYC/AML, and infrastructure — answered for founders building crypto exchanges in the US and internationally.",
    },
    credibility: [
      "US licensing guidance",
      "Technical architecture",
      "Security and compliance",
      "Market maker dynamics",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "US crypto exchanges need FinCEN MSB registration and state Money Transmitter Licenses (49 states). New York requires additional BitLicense. Timeline: 12–24 months for all state licenses. Cost: $200,000–$500,000+ in legal fees. Matching engines must be built in C++, Rust, or Java for low latency. Minimum liquidity: $5M+ in market maker commitments to have viable trading activity.",
      },
      {
        type: "heading",
        text: "Q1: What licenses does a US crypto exchange need?",
      },
      {
        type: "paragraph",
        text: "Minimum: FinCEN MSB registration (federal). State Money Transmitter Licenses (49 states require separate licenses). New York: BitLicense additionally. Timeline: 12–24 months for all state licenses. Cost: $200,000–$500,000+ in legal fees and license costs.",
      },
      {
        type: "heading",
        text: "Q2: Spot vs derivatives exchange: what is the difference?",
      },
      {
        type: "paragraph",
        text: "Spot exchange: users buy and sell actual crypto assets. Derivatives (futures/options) exchange: users trade contracts that derive value from crypto prices — no actual crypto changes hands. Derivatives face additional CFTC regulation as financial derivatives.",
      },
      {
        type: "heading",
        text: "Q3: Can we launch a crypto exchange in a US state without an MTL?",
      },
      {
        type: "paragraph",
        text: "Not legally for most business models. Some 'non-custodial' P2P models have avoided MTL requirements, but this interpretation is legally contested. Any model where you hold customer funds requires MTL in states where those customers reside.",
      },
      {
        type: "heading",
        text: "Q4: How does a matching engine work?",
      },
      {
        type: "paragraph",
        text: "The matching engine is the core of any exchange. It receives order submissions (limit orders, market orders) and matches buyers and sellers based on price-time priority: highest bid matched first with lowest ask, with ties broken by time of submission. All matching logic runs in-memory for microsecond performance.",
      },
      {
        type: "heading",
        text: "Q5: What is a market maker and why do exchanges need them?",
      },
      {
        type: "paragraph",
        text: "A market maker places continuous buy and sell orders to provide liquidity. Without market makers: users would face high spreads and poor execution. Exchanges typically offer: reduced fees (sometimes negative/rebate fees) to attract market makers who in turn attract traders.",
      },
      {
        type: "heading",
        text: "Q6: What is order book depth?",
      },
      {
        type: "paragraph",
        text: "The quantity of buy and sell orders at each price level. Deep order book: large volumes at each price level, low price impact for large trades. Shallow order book: small volumes, high price impact. Deep order books attract institutional traders.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Build Your Crypto Exchange?",
      description: "Let's build a secure, compliant exchange platform.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Exchange Services",
    },
  },
  {
    id: 4,
    slug: "web3-development-faq-technical",
    title:
      "Blockchain Web3 Development FAQ — 12 Questions from Technical Teams",
    excerpt:
      "msg.sender vs tx.origin, bytes32 vs string, event indexing, proxy selector clashing — deep technical answers for smart contract and dApp developers.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "8 min read",
    image: "/assets/web3-technical-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "Blockchain Web3 Development FAQ — 12 Questions from Technical Teams",
      description:
        "msg.sender vs tx.origin, bytes32 vs string, event indexing, proxy selector clashing — deep technical answers for smart contract and dApp developers.",
    },
    credibility: [
      "Technical depth",
      "EVM internals",
      "Gas optimization",
      "Security patterns",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Key technical distinctions: msg.sender is the immediate caller (could be a contract); tx.origin is the original EOA — never use tx.origin for authentication. bytes32 is fixed-size and cheaper than string; use bytes32 for identifiers and hashes. SafeERC20 handles non-standard ERC-20 tokens correctly. Function selector clashing in proxies requires careful design to avoid security vulnerabilities.",
      },
      {
        type: "heading",
        text: "Q1: What is the difference between msg.sender and tx.origin?",
      },
      {
        type: "paragraph",
        text: "msg.sender is the immediate caller of a function — could be a contract. tx.origin is the original externally owned account (human wallet) that initiated the entire transaction. Never use tx.origin for authentication — it's vulnerable to phishing attacks. Always use msg.sender.",
      },
      {
        type: "heading",
        text: "Q2: Why burn to address(0) instead of calling token.burn()?",
      },
      {
        type: "paragraph",
        text: "Sending to address(0) works for tokens that don't implement a burn function. Tokens with built-in burn functions are preferable as they reduce totalSupply, which affects share pricing calculations in vaults and governance power calculations.",
      },
      {
        type: "heading",
        text: "Q3: What is the purpose of the indexed keyword in events?",
      },
      {
        type: "paragraph",
        text: "Indexed event parameters are stored in the blockchain's bloom filter, enabling efficient filtering in event logs. Non-indexed parameters are in the data field. Maximum 3 indexed parameters per event. Index parameters you'll frequently filter by (addresses, IDs).",
      },
      {
        type: "heading",
        text: "Q4: When should I use bytes32 vs string?",
      },
      {
        type: "paragraph",
        text: "bytes32 is fixed-size, cheaper, and can be used as a mapping key. string is variable-size, more expensive, and cannot be a mapping key. Use bytes32 for: identifiers, hashes, fixed-length codes. Use string for: user-facing content, variable-length text.",
      },
      {
        type: "heading",
        text: "Q5: What is the Checks-Effects-Interactions pattern?",
      },
      {
        type: "paragraph",
        text: "Always verify preconditions (checks) before modifying state (effects) before making external calls (interactions). This prevents reentrancy attacks where the external call re-enters your function before state updates complete.",
      },
      {
        type: "heading",
        text: "Q6: Why use SafeERC20 instead of calling ERC20 directly?",
      },
      {
        type: "paragraph",
        text: "Some ERC-20 tokens don't correctly return bool from transfer/transferFrom. SafeERC20 wraps these calls to handle both compliant and non-compliant tokens safely, reverting if the transfer didn't succeed regardless of whether the token signals this via return value.",
      },
    ],
    faqs: [],
    cta: {
      title: "Need Help with Web3 Development?",
      description: "Get expert technical guidance for your blockchain project.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 5,
    slug: "asset-tokenization-faq",
    title:
      "Asset Tokenization FAQ — 25 Questions About Real-World Asset Tokenization",
    excerpt:
      "Tokenizing real estate, private credit, and other assets — legal structures, costs, investor access, and compliance for US offerings.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "14 min read",
    image: "/assets/tokenization-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "Asset Tokenization FAQ — 25 Questions About Real-World Asset Tokenization",
      description:
        "Tokenizing real estate, private credit, and other assets — legal structures, costs, investor access, and compliance for US offerings.",
    },
    credibility: [
      "Legal and regulatory clarity",
      "Cost breakdowns",
      "Investor access guidance",
      "Real-world examples",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Asset tokenization converts ownership rights in real-world assets into blockchain tokens. Costs: $90,000–$200,000 for a complete real estate tokenization platform. Legal structure requires an LLC SPV, securities compliance, and investor verification. Retail investors can participate via Regulation A (Tier 1 up to $20M, Tier 2 up to $75M in 12 months) or Regulation CF (up to $5M in 12 months), not just accredited investors.",
      },
      {
        type: "heading",
        text: "Q1: What is asset tokenization?",
      },
      {
        type: "paragraph",
        text: "Converting ownership rights in a real-world asset (real estate, bonds, art, commodities) into digital tokens on a blockchain. The tokens usually represent shares, units or notes of a legal entity that holds the asset, and they can be transferred on-chain within the offering's transfer restrictions.",
      },
      {
        type: "heading",
        text: "Q2: Is tokenization the same as creating an NFT?",
      },
      {
        type: "paragraph",
        text: "Related but different. NFTs (typically ERC-721) represent unique, non-divisible assets. Tokenized securities (typically a permissioned token such as ERC-3643, a final Ethereum standard, or an ERC-1400-style partitioned token) often represent fractional, divisible ownership shares. Real estate tokenization usually uses fungible tokens representing equal shares, not unique NFTs.",
      },
      {
        type: "heading",
        text: "Q3: Are tokenized assets legally recognized as ownership?",
      },
      {
        type: "paragraph",
        text: "Only if backed by a proper legal structure. A token without a corresponding legal entity (LLC, trust) holding the underlying asset is just a digital receipt with no enforceable legal claim. Always verify the legal structure before considering any tokenized asset investment.",
      },
      {
        type: "heading",
        text: "Q4: What blockchain is best for asset tokenization?",
      },
      {
        type: "paragraph",
        text: "Ethereum mainnet (most institutional credibility, highest liquidity infrastructure), Polygon (lower cost, good for retail-accessible tokenization), or private/permissioned chains for institutional-only offerings requiring maximum control.",
      },
      {
        type: "heading",
        text: "Q5: How much does it cost to tokenize a real estate property?",
      },
      {
        type: "paragraph",
        text: "Smart contract development: $40,000–$80,000. Legal structuring (LLC formation, securities compliance): $30,000–$80,000. KYC/investor portal integration: $20,000–$40,000. Total: $90,000–$200,000 for a complete tokenization platform (excluding ongoing operational costs).",
      },
      {
        type: "heading",
        text: "Q6: Can retail (non-accredited) investors buy tokenized securities?",
      },
      {
        type: "paragraph",
        text: "Depends on the exemption used. Reg D 506(c): accredited investors only. Reg D 506(b): up to 35 sophisticated non-accredited purchasers, with no general solicitation. Reg A: open to all investors, up to $20M (Tier 1) or $75M (Tier 2) in 12 months; in Tier 2, non-accredited investors can invest no more than 10% of the greater of annual income or net worth. Reg CF (crowdfunding): open to all, up to $5M in 12 months, with investment limits.",
      },
      {
        type: "heading",
        text: "Q7: What is a security token offering (STO)?",
      },
      {
        type: "paragraph",
        text: "A token sale structured under securities law, through registration or an exemption (vs an unregistered ICO). STOs use Reg D, Reg A+, Reg S, or full SEC registration. The token represents a security interest (equity, debt, revenue share) in the underlying asset or entity.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Tokenize Your Assets?",
      description: "Let's build your SEC-compliant tokenization platform.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Tokenization Services",
    },
  },
  {
    id: 6,
    slug: "enterprise-blockchain-faq",
    title: "Enterprise Blockchain FAQ — What Enterprises Actually Need to Know",
    excerpt:
      "Hyperledger Fabric, consortium governance, ERP integration, ROI timelines — answered for enterprise decision-makers evaluating blockchain.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "10 min read",
    image: "/assets/enterprise-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "Enterprise Blockchain FAQ — What Enterprises Actually Need to Know",
      description:
        "Hyperledger Fabric, consortium governance, ERP integration, ROI timelines — answered for enterprise decision-makers evaluating blockchain.",
    },
    credibility: [
      "Enterprise focus",
      "ROI and cost clarity",
      "Integration guidance",
      "Governance design",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Enterprise blockchain is permissioned: only approved participants can join. Hyperledger Fabric is the most widely deployed enterprise framework. Well-scoped implementations typically pay back in 6–24 months. ERP systems connect through an API layer. Consortium governance design matters most, because governance failures are more common than technical ones.",
      },
      {
        type: "heading",
        text: "Q1: What distinguishes enterprise blockchain from public blockchain?",
      },
      {
        type: "paragraph",
        text: "Enterprise blockchain is permissioned: only approved participants can join, transact and validate. Transaction data is visible only to defined groups of participants, and governance follows formal rules. Public blockchain is permissionless: anyone can take part, and transactions are public. Enterprise applications need the permissioned model.",
      },
      {
        type: "heading",
        text: "Q2: What is Hyperledger Fabric?",
      },
      {
        type: "paragraph",
        text: "The most widely deployed enterprise blockchain framework, developed under the Linux Foundation. It supports channels, which keep data separate so different participants see different data. It also supports chaincode (smart contracts written in Go, JavaScript or Java) and formal identity management through its Membership Service Provider.",
      },
      {
        type: "heading",
        text: "Q3: When does enterprise blockchain make sense vs a database?",
      },
      {
        type: "paragraph",
        text: "When several organizations with competing interests need a shared record they all trust, and none of them is acceptable as the sole record keeper. If one organization's database is acceptable to everyone, use a database. If trust depends on having no single custodian, use blockchain.",
      },
      {
        type: "heading",
        text: "Q4: What is a consortium blockchain?",
      },
      {
        type: "paragraph",
        text: "A blockchain network run jointly by several organizations. Each one runs nodes, takes part in governance and has defined rights to see data. It is more decentralized than a private blockchain run by one organization, and more controlled than a public blockchain.",
      },
      {
        type: "heading",
        text: "Q5: How do we get our ERP to talk to a blockchain?",
      },
      {
        type: "paragraph",
        text: "Through API integration. An integration layer sits between your ERP (SAP, Oracle, Dynamics) and the blockchain network. It receives blockchain events by webhook and sends transactions to the blockchain through an API. It also translates between your ERP's data model and the blockchain's data structure.",
      },
      {
        type: "heading",
        text: "Q6: How long does an enterprise blockchain pilot take?",
      },
      {
        type: "paragraph",
        text: "A focused pilot takes 12–16 weeks: one business process, a small group of participants and clear success criteria. A full deployment covering several processes takes 24–40 weeks.",
      },
      {
        type: "heading",
        text: "Q7: What is the ROI case for enterprise blockchain?",
      },
      {
        type: "paragraph",
        text: "Start by documenting what the current process costs: staff time (FTEs) spent on reconciliation, the cost of fixing errors and the working capital tied up by slow settlement. Then model the process with blockchain: fewer staff (1 instead of 6 for reconciliation), near-zero errors and same-day settlement. Finally, calculate the payback period. For well-scoped implementations it is typically 6–24 months.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Deploy Enterprise Blockchain?",
      description: "Let's build your enterprise blockchain solution.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Enterprise Services",
    },
  },
  {
    id: 7,
    slug: "gamefi-development-faq",
    title: "GameFi FAQ — How Blockchain Games Work and What They Cost to Build",
    excerpt:
      "Play-to-earn economics, death spirals, scholarships, tokenomics — answered for game developers and investors building blockchain games.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "8 min read",
    image: "/assets/gamefi-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "GameFi FAQ — How Blockchain Games Work and What They Cost to Build",
      description:
        "Play-to-earn economics, death spirals, scholarships, tokenomics — answered for game developers and investors building blockchain games.",
    },
    credibility: [
      "Tokenomics expertise",
      "Game economy design",
      "Cost breakdowns",
      "Platform selection",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "GameFi combines gaming with DeFi — players earn tokens with real value. P2E economics require emission caps tied to player count, competitive burn mechanisms, and pre-launch quantitative modeling to prevent death spirals. Smart contracts only: $60,000–$170,000. Full browser-based GameFi: $110,000–$260,000. Full mobile GameFi: $310,000–$620,000.",
      },
      {
        type: "heading",
        text: "Q1: What is GameFi?",
      },
      {
        type: "paragraph",
        text: "The intersection of gaming and decentralized finance — games where players earn tokens with real value, own in-game assets as NFTs, and participate in player-owned economies.",
      },
      {
        type: "heading",
        text: "Q2: What is play-to-earn (P2E)?",
      },
      {
        type: "paragraph",
        text: "A game model where players earn cryptocurrency or NFTs by playing. The earned tokens have real market value and can be traded. Axie Infinity was the first major P2E game; its economic model eventually failed due to broken tokenomics. Well-designed P2E economies (with emission caps, competitive sinks, and bear market modeling) can be sustainable.",
      },
      {
        type: "heading",
        text: "Q3: What is a scholarship in GameFi?",
      },
      {
        type: "paragraph",
        text: "A lending arrangement where an NFT owner (scholar manager) lends their NFTs to a player (scholar) who cannot afford to buy them. The scholar earns in-game tokens; the scholarship manager takes a percentage cut. Common in Axie Infinity and similar games.",
      },
      {
        type: "heading",
        text: "Q4: What is a GameFi death spiral?",
      },
      {
        type: "paragraph",
        text: "When token emission (tokens created by player rewards) exceeds demand (players buying tokens to participate), token price falls. Falling token price reduces player earning value, driving players to exit. Exiting players dump tokens, further reducing price. The cycle is self-reinforcing and often results in 95%+ token price decline. Prevented by: emission caps tied to player count, competitive burn mechanisms, and pre-launch quantitative tokenomics modeling.",
      },
      {
        type: "heading",
        text: "Q5: What blockchain should a GameFi game use?",
      },
      {
        type: "paragraph",
        text: "Polygon for mobile and browser games (low gas, Ethereum compatibility, large existing gaming ecosystem). Immutable zkEVM for NFT-heavy games (Immutable X was sunset on 11 February 2026 and remaining assets moved to Immutable zkEVM in March 2026). Solana for high-throughput games requiring sub-second transaction confirmation.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Build Your GameFi Project?",
      description: "Let's build sustainable GameFi tokenomics and gameplay.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our GameFi Services",
    },
  },
  {
    id: 8,
    slug: "crypto-payment-gateway-faq",
    title:
      "Crypto Payment Gateway FAQ — How Crypto Payments Work for Businesses",
    excerpt:
      "Accepting crypto payments, volatility risk, chargebacks, taxes, and compliance — answered for businesses adding crypto payments.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/payment-gateway-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "Crypto Payment Gateway FAQ — How Crypto Payments Work for Businesses",
      description:
        "Accepting crypto payments, volatility risk, chargebacks, taxes, and compliance — answered for businesses adding crypto payments.",
    },
    credibility: [
      "Business-focused",
      "Cost clarity",
      "Tax guidance",
      "Compliance overview",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "USDC is the best cryptocurrency for business acceptance — no volatility risk. Auto-conversion to USD eliminates price exposure. Crypto transactions are irreversible — zero chargeback fraud risk. Per-transaction cost: 0.3–0.5% vs 2.9%+ for cards. Businesses accepting crypto for goods/services generally do not need FinCEN registration (not acting as a money transmitter).",
      },
      {
        type: "heading",
        text: "Q1: What cryptocurrencies should a business accept?",
      },
      {
        type: "paragraph",
        text: "USDC (dollar-pegged stablecoin — no volatility risk) and Bitcoin for maximum reach. Add Ethereum for crypto-native customers. For international reach: USDT. Prioritize stablecoins if your treasury cannot absorb cryptocurrency price volatility.",
      },
      {
        type: "heading",
        text: "Q2: How do we eliminate volatility risk when accepting crypto?",
      },
      {
        type: "paragraph",
        text: "Configure auto-conversion to USD on receipt. The payment processor converts received crypto to stablecoins or fiat immediately. Your treasury exposure to crypto price volatility is zero if conversion happens in the same transaction.",
      },
      {
        type: "heading",
        text: "Q3: How do crypto payment chargebacks work?",
      },
      {
        type: "paragraph",
        text: "They do not. Cryptocurrency transactions are irreversible. There is no charge-back mechanism — funds sent on-chain cannot be returned by anyone except the recipient. This is both the primary advantage (zero chargeback fraud) and the primary operational challenge (customer refunds must be initiated as outbound transactions).",
      },
      {
        type: "heading",
        text: "Q4: What is the per-transaction cost of accepting crypto vs cards?",
      },
      {
        type: "paragraph",
        text: "Stripe: 2.9% + $0.30 per transaction. Custom crypto gateway: 0.3–0.5% (conversion spread) with near-zero gas on L2 or stablecoin chains. For high average-order-value businesses, the fee saving is significant.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Accept Crypto Payments?",
      description: "Let's build your crypto payment gateway.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Payment Solutions",
    },
  },
  {
    id: 9,
    slug: "blockchain-faq-general",
    title:
      "General Blockchain FAQ — 20 Foundational Questions, Answered Without Jargon",
    excerpt:
      "What is blockchain? How does it work? What's the difference between public and private? The basics explained clearly for business leaders.",
    category: "FAQ",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "10 min read",
    image: "/assets/blockchain-basics-faq.webp",
    hero: {
      badge: "FAQ",
      title:
        "General Blockchain FAQ — 20 Foundational Questions, Answered Without Jargon",
      description:
        "What is blockchain? How does it work? What's the difference between public and private? The basics explained clearly for business leaders.",
    },
    credibility: [
      "Plain English",
      "Business-friendly",
      "Comprehensive coverage",
      "No jargon",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "A blockchain is a shared database across many computers where records are linked in a chain — making history tamper-evident. No single party controls it. Once recorded, data cannot be altered without network consensus. Blockchain is slower and more expensive than a regular database, but provides multi-party trust that a single database cannot.",
      },
      {
        type: "heading",
        text: "Q1: What is a blockchain?",
      },
      {
        type: "paragraph",
        text: "A database that is shared across many computers (nodes), where each record is linked to the previous one in a chain — making the history tamper-evident. No single party controls it. Once a record is added, it cannot be altered without every node in the network detecting the change.",
      },
      {
        type: "heading",
        text: "Q2: How is blockchain different from a regular database?",
      },
      {
        type: "paragraph",
        text: "A regular database is controlled by one entity — who can modify any record. A blockchain is controlled by a distributed network — no single entity can modify a committed record without consensus from the rest. The trade-off: blockchain is slower and more expensive; the gain is multi-party trust.",
      },
      {
        type: "heading",
        text: "Q3: What is a node?",
      },
      {
        type: "paragraph",
        text: "A computer that participates in a blockchain network — storing a copy of the ledger and validating transactions. Public blockchains (Ethereum, Bitcoin) have tens of thousands of nodes. Private enterprise blockchains have a defined set of nodes, one per participating organization.",
      },
      {
        type: "heading",
        text: "Q4: What is a block?",
      },
      {
        type: "paragraph",
        text: "A batch of transactions grouped together and added to the blockchain. Each block contains: a list of transactions, the hash of the previous block (the 'chain' link), a timestamp, and a nonce (proof of work) or validator signature (proof of stake).",
      },
      {
        type: "heading",
        text: "Q5: What is a hash?",
      },
      {
        type: "paragraph",
        text: "A fixed-length string produced by running data through a cryptographic function (SHA-256 for Bitcoin, Keccak-256 for Ethereum). The same input always produces the same output. Any change to the input produces a completely different output. This property makes hashes useful for detecting tampering: if a record changes, its hash changes, breaking the chain link to the next block.",
      },
    ],
    faqs: [],
    cta: {
      title: "Ready to Start Your Blockchain Project?",
      description:
        "Let's explore whether blockchain is right for your business.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Services",
    },
  },
  {
    id: 13,
    slug: "blockchain-deployment-automation",
    title:
      "Blockchain Deployment Automation — Hardhat Ignition and Foundry Scripts",
    excerpt:
      "Production deployments use automated, reproducible scripts — never manual Remix deploys. Foundry scripts, multi-chain deployment, and verification checklist.",
    category: "Tools",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "10 min read",
    image: "/assets/deployment-automation.webp",
    hero: {
      badge: "TOOL",
      title:
        "Blockchain Deployment Automation — Hardhat Ignition and Foundry Scripts",
      description:
        "Production deployments use automated, reproducible scripts — never manual Remix deploys. Foundry scripts, multi-chain deployment, and verification checklist.",
    },
    credibility: [
      "Foundry scripts",
      "Hardhat Ignition",
      "Multi-chain deployment",
      "Verification checklist",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Professional blockchain deployments use automated, repeatable scripts, never manual Remix deploys. Foundry scripts are written in Solidity and configured through environment variables. Hardhat Ignition uses JavaScript/TypeScript and handles deployments where many contracts depend on each other. After deployment, always verify initialization, the proxy's implementation address and multisig ownership. Run test transactions before announcing the production deployment.",
      },
      {
        type: "heading",
        text: "Foundry Deployment Script",
      },
      {
        type: "code",
        text: '// script/Deploy.s.sol\n// Run: forge script script/Deploy.s.sol --rpc-url $RPC_URL --broadcast --verify\n\ncontract DeployScript is Script {\n    \n    function run() external {\n        uint256 deployerKey = vm.envUint("DEPLOYER_PRIVATE_KEY");\n        address deployer = vm.addr(deployerKey);\n        \n        console.log("Deploying from:", deployer);\n        console.log("Chain ID:", block.chainid);\n        \n        vm.startBroadcast(deployerKey);\n        \n        TokenVault vault = new TokenVault();\n        console.log("TokenVault deployed:", address(vault));\n        \n        bytes memory initData = abi.encodeWithSelector(\n            TokenVault.initialize.selector,\n            deployer,\n            address(usdc),\n            500\n        );\n        \n        ERC1967Proxy proxy = new ERC1967Proxy(address(vault), initData);\n        console.log("Proxy deployed:", address(proxy));\n        \n        TokenVault(address(proxy)).setKeeper(keeper);\n        console.log("Keeper set:", keeper);\n        \n        vm.stopBroadcast();\n        _writeDeployment(block.chainid, address(proxy), address(vault));\n    }\n}',
      },
      {
        type: "heading",
        text: "Multi-Chain Deployment Script",
      },
      {
        type: "code",
        text: '#!/bin/bash\n# deploy-all.sh: Deploy to multiple chains in sequence\n\nset -e\n\nCHAINS=("arbitrum" "optimism" "base" "polygon")\nCHAIN_IDS=(42161 10 8453 137)\n\nfor i in "${!CHAINS[@]}"; do\n  CHAIN="${CHAINS[$i]}"\n  echo "Deploying to $CHAIN..."\n  \n  forge script script/Deploy.s.sol \\\n    --rpc-url $(eval echo \\$${CHAIN^^}_RPC_URL) \\\n    --broadcast \\\n    --verify \\\n    --etherscan-api-key $(eval echo \\$${CHAIN^^}_ETHERSCAN_KEY)\n  \n  echo "Deployed to $CHAIN successfully"\ndone',
      },
    ],
    faqs: [
      {
        question:
          "Should we use Foundry scripts or Hardhat Ignition for production?",
        answer:
          "Both are production-ready. Foundry scripts suit teams that already test with Foundry, since everything stays in one toolchain. Hardhat Ignition suits teams with existing Hardhat codebases, deployments where many contracts depend on each other, or a preference for JavaScript/TypeScript tooling. Whichever you choose, the most important property is idempotency: running the script twice should not deploy everything twice.",
      },
    ],
    cta: {
      title: "Ready to Deploy Your Smart Contracts?",
      description: "Let's automate your deployment process.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Download the Deployment Scripts",
    },
  },
  {
    id: 14,
    slug: "blockchain-api-comparison",
    title:
      "Blockchain API Integration Guide — Alchemy, Infura, QuickNode Comparison",
    excerpt:
      "Your dApp needs a reliable blockchain RPC provider. Here is the 2025 comparison across the three major providers.",
    category: "Tools",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "8 min read",
    image: "/assets/api-comparison.webp",
    hero: {
      badge: "TOOL",
      title:
        "Blockchain API Integration Guide — Alchemy, Infura, QuickNode Comparison",
      description:
        "Your dApp needs a reliable blockchain RPC provider. Here is the 2025 comparison across the three major providers.",
    },
    credibility: [
      "Provider comparison",
      "Cost optimization",
      "Multi-provider failover",
      "Production configuration",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Top RPC providers in 2025: Alchemy (best NFT APIs, enhanced APIs), Infura (Ethereum foundation relationships), QuickNode (widest chain coverage, 60+ chains). Free tiers (checked December 2026): Alchemy 30M CU/month, Infura 3M credits/day, QuickNode a one-month free trial with 10M API credits. Production configuration: use fallback transport with multiple providers for resilience. Optimize costs with caching, Multicall3 batching, and webhooks instead of polling.",
      },
      {
        type: "heading",
        text: "Provider Comparison",
      },
      {
        type: "table",
        headers: ["Factor", "Alchemy", "Infura", "QuickNode"],
        rows: [
          ["Free tier (Dec 2026)", "30M CU/month", "3M credits/day", "10M API credits (1-month trial)"],
          ["Chains (EVM)", "30+", "20+", "60+"],
          ["Solana support", "Yes", "Limited", "Yes"],
          ["Enhanced APIs", "Best (NFT, Token, Trace)", "Limited", "Good"],
          ["Webhooks", "Yes (Notify)", "Yes", "Yes"],
          [
            "Uptime SLA",
            "See current plan terms",
            "See current plan terms",
            "99.9% (Build+)",
          ],
          ["Entry paid plan (Dec 2026)", "Pay as you go: $0.50 per 1M CU (first 300M CU), then $0.45", "Developer: $50/month", "Build: $49/month"],
        ],
      },
      {
        type: "heading",
        text: "Production Configuration",
      },
      {
        type: "code",
        text: "// Multi-provider failover for production resilience\nimport { createPublicClient, http, fallback } from 'viem';\nimport { arbitrum } from 'viem/chains';\n\nconst alchemyUrl = `https://arb-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_KEY}`;\nconst infuraUrl = `https://arbitrum-mainnet.infura.io/v3/${process.env.INFURA_KEY}`;\nconst quicknodeUrl = `https://your-endpoint.arbitrum-mainnet.quiknode.pro/${process.env.QN_KEY}`;\n\nconst client = createPublicClient({\n  chain: arbitrum,\n  transport: fallback([\n    http(alchemyUrl),     // Primary\n    http(infuraUrl),      // Fallback 1\n    http(quicknodeUrl),   // Fallback 2\n  ])\n});",
      },
      {
        type: "heading",
        text: "Cost Optimization Tips",
      },
      {
        type: "list",
        items: [
          "Cache aggressively: Token balances, contract ABIs, token metadata, ENS resolutions.",
          "Batch with Multicall3: Replace 10 individual `balanceOf` calls with one Multicall3 request.",
          "Use webhooks instead of polling: Set up Alchemy Notify to webhook your server on relevant events.",
          "Right-size your plan: Check your actual CU/request usage before upgrading.",
        ],
      },
    ],
    faqs: [],
    cta: {
      title: "Need Help with RPC Integration?",
      description: "Let's optimize your blockchain API integration.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Web3 Services",
    },
  },
  {
    id: 15,
    slug: "blockchain-glossary-defi-protocol-architecture",
    title:
      "Blockchain Glossary: DeFi Protocol Architecture Terms",
    excerpt:
      "Abstract Account, Clone Factory, Dead Shares, Flash Accounting, Hook, Reentrancy Guard, and more — deep technical glossary for protocol engineers.",
    category: "Glossary",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "10 min read",
    image: "/assets/defi-architecture-glossary.webp",
    hero: {
      badge: "GLOSSARY",
      title:
        "Blockchain Glossary: DeFi Protocol Architecture Terms",
      description:
        "Abstract Account, Clone Factory, Dead Shares, Flash Accounting, Hook, Reentrancy Guard, and more — deep technical glossary for protocol engineers.",
    },
    credibility: [
      "Senior engineer level",
      "EVM internals",
      "DeFi patterns",
      "Security concepts",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "DeFi protocol architecture terms for senior engineers: Abstract Account (programmable transaction validation under EIP-7702/ERC-4337), Clone Factory (cheap contract copies via EIP-1167 minimal proxies), Dead Shares (protection against ERC-4626 inflation attacks), Flash Accounting (token transfers settled at the end of a transaction), Hook (custom logic at set points in a Uniswap V4 pool's lifecycle), Reentrancy Guard (a lock that blocks reentrant calls) and Timelock (a delay on governance actions).",
      },
      {
        type: "heading",
        text: "Abstract Account:",
      },
      {
        type: "paragraph",
        text: "An account whose rules for approving transactions are set by code, instead of requiring an ECDSA signature from one specific key. EIP-7702 and ERC-4337 bring this model to the EVM. For example, an account can require two signers before it acts.",
      },
      {
        type: "heading",
        text: "Clone Factory:",
      },
      {
        type: "paragraph",
        text: "A pattern for deploying many identical copies of a contract cheaply, using EIP-1167 minimal proxies. Each clone is a tiny contract that forwards every call, by delegatecall, to one shared implementation.",
      },
      {
        type: "heading",
        text: "Dead Shares / Seed Deposit:",
      },
      {
        type: "paragraph",
        text: "A small number of vault shares minted at launch to the zero address or another dead address, where no one can use them. They keep the initial exchange rate near 1:1. This blocks ERC-4626 inflation attacks, in which an attacker inflates the share price so later deposits round down to zero shares.",
      },
      {
        type: "heading",
        text: "Flash Accounting:",
      },
      {
        type: "paragraph",
        text: "A pattern, used in Uniswap V4 hooks, that delays token transfers until the end of a transaction and then checks the final balances. This allows complex multi-step operations with a single token transfer.",
      },
      {
        type: "heading",
        text: "Hook (Uniswap V4):",
      },
      {
        type: "paragraph",
        text: "A contract attached to a liquidity pool that runs custom logic at set points in a swap's lifecycle: before or after a swap, and before or after liquidity is added or removed.",
      },
      {
        type: "heading",
        text: "Reentrancy Guard:",
      },
      {
        type: "paragraph",
        text: "A lock, built from a state variable or OpenZeppelin's ReentrancyGuard modifier, that stops a contract function from being called again before it finishes running.",
      },
      {
        type: "heading",
        text: "Timelock:",
      },
      {
        type: "paragraph",
        text: "A governance mechanism that delays sensitive operations, such as parameter changes or upgrades, by a fixed period. The delay gives users advance warning, so they can exit if they disagree.",
      },
    ],
    faqs: [],
    cta: {
      title: "Need More Technical Blockchain Terms?",
      description: "Get expert guidance on DeFi protocol architecture.",
      primaryText: "Book a Free Strategy Call",
      secondaryText: "Explore Our Technical Resources",
    },
  },
  {
    id: 16,
    slug: "blockchain-development-consulting-enterprise",
    title: "What Does Enterprise Blockchain Consulting Include?",
    excerpt:
      "Enterprise blockchain consulting helps your team evaluate whether blockchain fits a business process, compare platform options, and plan the next step before committing to development.",
    category: "Services",
    author: "ClickMasters Team",
    date: "2025-06-23",
    readTime: "6 min read",
    image: "/assets/enterprise-consulting.webp",
    hero: {
      badge: "Enterprise consulting guide",
      title: "What Does Enterprise Blockchain Consulting Include?",
      description:
        "Enterprise blockchain consulting helps your team evaluate whether blockchain fits a business process, compare platform options, and plan the next step before committing to development. This guide explains the decisions, deliverables, and questions to discuss with an adviser.",
    },
    credibility: [
      "Feasibility recommendation",
      "Platform decision matrix",
      "Build/buy comparison",
      "Vendor evaluation",
    ],
    content: [
      {
        type: "featuredAnswer",
        text: "Enterprise blockchain consulting is advisory work that happens before any development commitment. It covers a feasibility recommendation, a platform decision matrix, a build/buy comparison, vendor evaluation, and an executive decision brief. Cost and duration depend on scope and are agreed after an initial requirements discussion.",
      },
    ],
    faqs: [],
    cta: {
      title: "Discuss Your Blockchain Decision",
      description:
        "Tell us what you are evaluating, what is uncertain, and any existing systems or vendors involved.",
      primaryText: "Discuss Your Blockchain Use Case",
      secondaryText: "Explore Blockchain Consulting Services",
    },
  },
];

export default faqHubs;
