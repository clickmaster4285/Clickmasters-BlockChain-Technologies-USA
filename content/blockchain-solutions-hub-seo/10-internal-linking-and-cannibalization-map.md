# 10 — Internal Linking and Cannibalization Map

**Verification:** every destination below returned **HTTP 200** on 2 Dec 2026, checked with curl. All 59 unique URLs in the file 08 draft were rechecked after drafting. Non-existent paths on this site return 404, so a 200 means the page exists.

**Proposed new pages are labelled "PROPOSED — not existing".**

---

## 1. Outbound links from `/solution`

### 1.1 By business need

| Hub section | Destination URL | Anchor text | Placement | Intent owned by destination | Overlap / concern |
|---|---|---|---|---|---|
| Decide whether blockchain fits | /services/blockchain-consulting | Blockchain consulting | Card link row; stage section; closing CTA | blockchain consulting services | None |
| | /comparison/blockchain-vs-traditional-database | Blockchain vs traditional database | Card; stage; limitations section | blockchain vs database | **Three near-duplicate pages** (/comparison/…-comprehensive, /services/blockchain-vs-traditional-database); link only this one |
| | /howto/how-to-write-blockchain-business-case | How to write a blockchain business case | Card; stage | blockchain business case | — |
| | /services/blockchain-consulting-banks | blockchain consulting for banks | Card; industry list | blockchain consulting for banks | Keep banking intent here |
| Automate agreements | /services/smart-contract-development | Smart contract development | Card | smart contract development | — |
| | /services/smart-contract-design-patterns | Smart contract design patterns | Card | design patterns (technical) | — |
| | /services/smart-contract-upgrade-patterns | Smart contract upgrade patterns | Card; stage | upgrade patterns | **Duplicate** at /calculators/smart-contract-upgrade-patterns |
| Share trusted records | /services/enterprise-blockchain-solutions | Enterprise blockchain solutions | Card | enterprise blockchain solutions | Overlaps industry pages; don't use "blockchain solutions" alone as anchor |
| | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Card | Fabric setup | Several Fabric vs Ethereum comparison duplicates exist (not linked) |
| | /services/enterprise-blockchain-governance | Enterprise blockchain governance | Card | consortium governance | — |
| Tokenize assets | /services/asset-tokenization-platform | Asset tokenization platforms | Card | asset tokenization platform | Many tokenization variants (REIT, crowdfunding, multi-tranche, ESOP); hub links only 4 |
| | /services/real-estate-tokenization-platform | Real estate tokenization platform | Card | real estate tokenization | Overlaps /industries/blockchain-development-real-estate and /services/blockchain-development-real-estate |
| | /services/private-credit-tokenization | Private credit tokenization | Card | private credit tokenization | — |
| | /services/commodity-tokenization | Commodity tokenization | Card | commodity tokenization | — |
| Hold, send, accept | /services/crypto-wallet-development | Crypto wallet development | Card | crypto wallet development | — |
| | /services/crypto-payment-gateway-development | Crypto payment gateways | Card | crypto payment gateway | — |
| | /services/social-recovery-wallet | Social recovery wallets | Card | social recovery wallet | — |
| | /services/hardware-wallet-integration | Hardware wallet integration | Card | hardware wallet integration | Possible overlap with /services/hardware-wallet-dapp-integration |
| DeFi | /services/defi-development-company | DeFi development | Card | DeFi development | — |
| | /services/defi-mev-protection | MEV protection architecture | Card | MEV protection | — |
| | /services/defi-stablecoin-mechanisms | Stablecoin mechanisms | Card | stablecoin mechanisms | **Duplicate** /services/defi-stablecoin-mechanics |
| | /process/defi-protocol-security | DeFi protocol security | Card | DeFi security guide | — |
| Exchanges | /services/crypto-exchange-development | Crypto exchange development | Card | crypto exchange development | — |
| | /services/crypto-exchange-kyc-aml | Exchange KYC/AML pipelines | Card | exchange KYC/AML | Overlaps /services/crypto-exchange-aml-compliance (listed on /services as "CEX Compliance Engine") |
| | /services/crypto-exchange-cold-storage | Exchange cold storage | Card | exchange custody | — |
| | /services/crypto-exchange-regulatory-strategy | Exchange regulatory strategy | Card | exchange licensing strategy | — |
| Web3 / NFT / games | /services/web3-development-company | Web3 development | Card | Web3 development | — |
| | /services/nft-development-company | NFT development | Card | NFT development | Also NFT marketplace pages (not linked) |
| | /services/gamefi-development-company | GameFi development | Card | GameFi development | Overlaps /industries/blockchain-development-gaming |
| | /services/blockchain-gaming-economy-design | Gaming economy design | Card | game economy design | Overlaps /services/sustainable-play-to-earn-design |
| | /services/web3-mobile-app-development | Web3 mobile apps | Card | Web3 mobile apps | — |
| Test, secure, launch | /services/blockchain-qa-testing-strategy | Blockchain QA testing | Card; stage | blockchain QA testing | — |
| | /process/smart-contract-audit-process | Smart contract audit process | Card; stage | audit process guide | Being rewritten in the companion project; audit how-tos overlap |
| | /tools/smart-contract-security-checklist | Pre-launch security checklist | Card; stage | security checklist | — |
| | /howto/how-to-set-up-blockchain-monitoring | Blockchain monitoring | Card; stage | monitoring how-to | — |
| | /services/blockchain-disaster-recovery-planning | Disaster recovery planning | Card; stage | disaster recovery | — |
| | **PROPOSED — not existing:** a blockchain security audit service page | — | Security card | blockchain security audit services | Only if the client confirms the offering |
| Custom | /services/blockchain-development-services | custom blockchain development services | After cards; stage | blockchain development services | The /services directory also targets this term (owner to differentiate) |

### 1.2 By industry

| Industry | Destination URL | Anchor | Owned intent | Duplicate to consolidate |
|---|---|---|---|---|
| Financial services | /industries/blockchain-development-finance | Financial services | blockchain for financial services | /services/blockchain-development-finance |
| FinTech | /industries/blockchain-development-fintech | FinTech | blockchain for fintech | — |
| Supply chain | /industries/blockchain-development-supply-chain | Supply chain | blockchain for supply chain | /services/blockchain-development-supply-chain |
| Logistics | /industries/blockchain-development-logistics | Logistics | blockchain for logistics | — |
| Healthcare | /industries/blockchain-development-healthcare | Healthcare | blockchain for healthcare | /services/blockchain-development-healthcare |
| Real estate | /industries/blockchain-development-real-estate | Real estate | blockchain for real estate | /services/blockchain-development-real-estate (+ /industries/blockchain-development-proptech) |
| Insurance | /industries/blockchain-development-insurance | Insurance | blockchain for insurance | /services/blockchain-insurance-solutions, /services/blockchain-development-insurance |
| Energy | /industries/blockchain-development-energy | Energy | blockchain for energy | /services/blockchain-energy-solutions, /services/blockchain-development-energy |
| Gaming | /industries/blockchain-development-gaming | Gaming | blockchain for gaming | GameFi service page |
| Media | /industries/blockchain-development-media | Media | blockchain for media | /services/blockchain-development-media |
| Government | /industries/blockchain-development-government | Government | blockchain for government | /services/blockchain-government-solutions, /services/blockchain-development-government |
| Small business | /industries/blockchain-for-small-business | Small business | blockchain for small business | /services/blockchain-for-small-business |
| All | /industries | See all industry guides | industry guide directory | /industries title overlaps the hub |

### 1.3 By stage and other links

| Section | Destination | Anchor | Owned intent |
|---|---|---|---|
| Still deciding | /comparison/public-vs-private-vs-consortium-blockchain | Public, private and consortium blockchains | network-type comparison (duplicates exist: /comparison/public-vs-private-blockchain, …-enterprise) |
| Planning | /process/blockchain-architecture-design | Blockchain architecture design | architecture |
| Planning | /howto/how-to-write-blockchain-technical-specification | Technical specification guide | specification |
| Planning | /resources/enterprise-blockchain-vendor-evaluation | Vendor evaluation framework | vendor evaluation (overlaps /tools/blockchain-vendor-comparison) |
| Ready to build | /services/blockchain-development-startups | Blockchain development for startups | startups |
| Ready to build | /hire | Hire blockchain developers | hiring hub |
| Closing | /contact | Talk to our team | conversion |
| Closing | /services | Browse all services | service directory |
| Closing | /technologies | technologies we work with | platform guides |

## 2. Anchor rules

- Never use "blockchain solutions" as an anchor to any page other than `/solution`.
- Use "blockchain consulting for banks" only for the banks page.
- Use each destination's primary term. Avoid repeating identical exact-match anchors from several pages.
- Don't link to case studies from the hub until their verified/illustrative status is resolved.

## 3. Inbound links to `/solution` (recommended)

| Source page | Suggested anchor | Placement | Rationale |
|---|---|---|---|
| Homepage | explore blockchain solutions by use case | After the services section | Top-level discovery |
| /services | browse solutions by business need | Above "All services by category" | Lets directory visitors switch to need-based browsing |
| /industries | find solutions by business need | Intro | Cross-routes the two hubs |
| /services/blockchain-consulting | blockchain solutions | "When you may not need consulting" or related guides | Consulting → options |
| /services/blockchain-development-services | solutions by use case | Overview | Development → options |
| /comparison/blockchain-vs-traditional-database | blockchain solutions by use case | Conclusion | After deciding "yes" |
| /technologies | solutions by business need | Intro | Platform → problem |

## 4. Cannibalization summary and owner actions

| Conflict | Pages | Recommended action |
|---|---|---|
| "Blockchain solutions" head term | /solution vs /industries ("Blockchain Solutions by Industry") | Retitle /industries (e.g., "Blockchain for Industries — Industry Guides") |
| Industry duplicates | /industries/blockchain-development-* vs /services/blockchain-development-* (and *-solutions variants), all self-canonical | Choose one tree; 301 or canonicalise the other; merge unique content; reconcile conflicting figures |
| "Blockchain development services" | /services (directory) vs /services/blockchain-development-services | Retitle the directory, e.g., "Blockchain & Web3 Services Directory" |
| Database comparison | 3 URLs | One canonical |
| Network-type comparisons | 3 URLs | One canonical |
| Upgrade patterns | /services vs /calculators | One canonical |
| Stablecoin mechanisms vs mechanics | 2 URLs | Consolidate |
| Exchange KYC/AML vs AML compliance | 2 URLs | Differentiate |
| Hardware wallet integration vs dApp integration | 2 URLs | Differentiate |
| Vendor evaluation resource vs tool | 2 URLs | Differentiate (framework vs scoring tool) |
