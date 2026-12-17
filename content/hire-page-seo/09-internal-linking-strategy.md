# 09 — Internal Linking Strategy

**Verification:**
- Every URL below returned **HTTP 200 both on `http://localhost:3000` and in production** on 2 Dec 2026.
- The 21 links in the file 07 draft were rechecked after drafting.
- `/hire/hire-blockchain-consultant` returns **404** in both environments. Don't link it.

**Proposed new pages are labelled "PROPOSED — not existing".**

## 1. Outbound links from `/hire`

| Destination URL | Anchor text | Placement | Intent owned by destination | Concern |
|---|---|---|---|---|
| /hire/hire-smart-contract-developer | Smart contract developers | Roles | hire smart contract developer | Overlaps the Solidity guide (different angle: skills and verification) |
| /hire/hire-solidity-developer | Solidity developers | Roles | hire Solidity developer | **Duplicate** at /services/hire-solidity-developer |
| /hire/hire-defi-developer | DeFi developers | Roles | hire DeFi developer | Overlaps /hire/hire-defi-protocol-developer |
| /hire/hire-defi-protocol-developer | full DeFi protocol teams | Roles | DeFi protocol team | Differentiate (team vs individual) |
| /hire/hire-security-token-developer | Security token developers | Roles | hire security token developer | — |
| /hire/hire-web3-developer | Web3 full-stack developers | Roles | hire Web3 developer | Overlaps /services/hire-web3-full-stack-developer |
| /hire/hire-nft-developer | NFT developers | Roles | hire NFT developer | — |
| /hire/hire-gamefi-developer | GameFi developers | Roles | hire GameFi developer | **Duplicate** at /services/hire-gamefi-developer |
| /hire/hire-solana-developer | Solana developers | Roles | hire Solana developer | — |
| /hire/hire-polkadot-developer | Polkadot developers | Roles | hire Polkadot developer | Guide content dated (see technologies project) |
| /hire/hire-hyperledger-fabric-developer | Hyperledger Fabric developers | Roles | hire Hyperledger Fabric developer | Overlaps /hire/hire-hyperledger-developer and /hire/hire-enterprise-blockchain-developer (three pages) |
| /hire/hire-crypto-exchange-engineering-team | Crypto exchange engineering teams | Roles | exchange team | Overlaps /hire/hire-crypto-exchange-developer |
| /hire/hire-blockchain-developer-startup | Hiring blockchain developers at each startup stage | Roles | startup hiring | Overlaps /services/blockchain-development-startups |
| /hire/hire-smart-contract-auditor | how to choose and verify a smart contract auditor | Roles (security reviews) | hiring an auditor (guide) | Frame as guidance (independence) |
| /process/smart-contract-audit-process | audit process guide | Roles (security reviews) | smart contract audit process | — |
| /hire/hire-blockchain-developer | blockchain developer hiring guide | FAQ (cost) | Recommended: blockchain developer rates and hiring options | Currently competes for the hub term; retitle. Rates need sources |
| /services/blockchain-consulting | consulting discussion | FAQ; final | blockchain consulting services | — |
| /services/blockchain-development-services | blockchain development services | FAQ | blockchain development services | Overlaps the "Fixed-scope project" model (keep the hub summary short) |
| /solution | blockchain solutions by business need | Final | blockchain solutions | — |
| /technologies | blockchain platforms compared | Final | blockchain platforms | — |
| /contact | Discuss your hiring needs | Hero; models; final | contact | Recommend `?type=hire` (file 11) |

The library grid continues to link all 18 guides. Hire guides not named in the Roles section (hire-hyperledger-developer, hire-enterprise-blockchain-developer, hire-crypto-exchange-developer) stay reachable through the grid.

## 2. Inbound links to `/hire` (recommended)

| Source | Anchor | Placement | Rationale |
|---|---|---|---|
| Each of the 18 `/hire/[slug]` guides | hire blockchain developers | Breadcrumb (exists) plus a "Ways to engage" line near the CTA | Hub authority; routes guide readers to the offer |
| /services/blockchain-development-services | dedicated blockchain development team | Engagement or "How we work" section | Visitors who want a team rather than a project |
| /services/complete-blockchain-services-overview | dedicated teams | The sentence "Projects run as fixed-price builds, dedicated teams or advisory retainers" | Natural anchor |
| /services/blockchain-development-startups | hire blockchain developers | Team section | Startup hiring path |
| /technologies guides (e.g., Solana, Polkadot, Fabric) | hire [platform] developers → role guide; "ways to engage" → /hire | Next-steps block | Technology → hiring |
| Homepage | hire blockchain developers | Services or CTA area | Discoverability |
| /contact | (none needed) | — | — |

## 3. Cannibalization actions (owner decisions)

| Conflict | Pages | Recommendation |
|---|---|---|
| Hub term | /hire vs /hire/hire-blockchain-developer | Retitle the guide toward "blockchain developer rates and hiring options"; the hub keeps "hire blockchain developers" |
| Hire pages in /services | /services/hire-solidity-developer, /services/hire-gamefi-developer, /services/hire-web3-full-stack-developer | 301 to the /hire equivalents, or canonicalise |
| /services/hire-dao-governance-consultant | No /hire equivalent | Move to /hire/ or link from the hub only if the role is confirmed |
| Hyperledger | Three guides | Merge into one Fabric/enterprise guide |
| Exchange | Two guides | Merge, or differentiate (individual vs team) |
| DeFi | Two guides | Differentiate (individual vs full protocol team) |
| Startup | /hire/…-startup vs /services/blockchain-development-startups | Hire guide = team composition by stage; service page = project offer |
| Orphan data | `hire-blockchain-consultant` entry (category Consulting) with a 404 route | Remove the entry or publish it intentionally under the right route |

## 4. Anchor rules

- "Hire blockchain developers" points only to `/hire`.
- Role guides get role-specific anchors.
- Don't use "blockchain development services" for `/hire`.
