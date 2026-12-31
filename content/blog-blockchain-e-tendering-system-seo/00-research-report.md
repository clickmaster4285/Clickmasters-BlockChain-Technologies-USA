# Research report: Blockchain e-tendering system (30 December 2026)

## Overlap check
| Page | What it owns | Decision |
|---|---|---|
| /industries/blockchain-development-government | "Blockchain public procurement", procurement audit trails, US procurement law, seven-step audit trail | Strong overlap with the proposed title and keywords. Keeps them. Links here |
| /case-studies/case-study-blockchain-government-procurement | Illustrative scenario: hash and timestamp of bids shared with oversight bodies | Keeps "government procurement case study". Links here |
| /services/blockchain-government-solutions | Former procurement service page | Already redirected to the government page because of cannibalization |
| /blogs/blockchain-grant-milestone-verification | Milestones after award | Linked, not repeated |

**Change of topic:** a general "blockchain public procurement" article would have repeated two live pages and a third that was merged away. The article was narrowed to the design of the tender itself: how bids stay sealed, who holds the opening key, late, copied and missing bids, evaluation and complaints. No existing page answers these. **Intent:** informational and commercial investigation, for people designing or buying a tender platform. The proposed URL returned 404 under both /blog/ and /blogs/; the slug was changed so that it does not target the government page's keyword.

## Keywords
**No search volume, CPC or difficulty was available.** Measured instead:

- **Autocomplete** (Google US, UK, India; DuckDuckGo). Suggestions exist for "blockchain based e tendering system", "smart tender management system using blockchain", "blockchain bidding system", "electronic bid submission", "bid opening process", "tender evaluation system", "sealed bid". None from Google for "blockchain government procurement", "smart contracts in public procurement" or "blockchain procurement audit trail".
- **Google Trends**, five years, worldwide, relative only. Group 1: blockchain procurement 11.7, blockchain in procurement 4.5, blockchain tender 4.0, blockchain public procurement 1.2, blockchain e-procurement 0.0. Group 2: e-procurement 6.1, procurement audit 5.8, sealed bid 1.4, e-tendering 0.6, blockchain procurement 0.5. Groups cannot be compared.

| Keyword | Role | Section |
|---|---|---|
| blockchain e-tendering system | Primary | Title, H1, opening, definition |
| e-tendering platform | Secondary | Architecture |
| electronic bid submission, bid opening process | Secondary | Bid Submission and Opening Process |
| sealed bid | Secondary | Fingerprint, Encryption or Split Key |
| tender evaluation system | Secondary | Evaluation |
| supplier verification | Secondary | Supplier Verification |
| smart contract tender rules | Secondary | Architecture, Evaluation |
| How does a blockchain-based e-tendering system work? Are bids stored on the blockchain? Can smart contracts choose the winning bid? Does blockchain prevent bid rigging? | Long-tail | Common Questions |

**Semantic:** commit and reveal, threshold cryptography, salt, timestamp, standstill, debarment, conflict of interest, OCDS, private data collection.

**Excluded:** blockchain public procurement, blockchain government procurement, procurement audit trail (owned by existing pages); crypto tender, tendermint (different meaning); names of Indian state tender portals (navigational).

## Competitors reviewed
| Page | Explains well | Misses |
|---|---|---|
| WEF Colombia report and article (2020) https://www3.weforum.org/docs/WEF_Blockchain_Government_Transparency_Report.pdf | Real trial, vendor anonymity, chain trade-offs | Written in 2020; vendors reveal their own keys, no split key |
| arXiv 1805.05844, open tendering https://arxiv.org/pdf/1805.05844 | Smart contract flow for open tenders | Prototype; no evaluation governance or complaints |
| IJRASET tender allocation (2026) https://www.ijraset.com/research-paper/blockchain-based-tender-allocation-system | System components | Student-level prototype, no legal rules |
| Chainscore Labs, consortium tenders https://chainscorelabs.com/use-cases/charity-and-aid-transparency/charity-consortium-governance/decentralized-tender-process-for-consortium-purchases | Clear buyer problem, pilot section | Claims 25% savings and that corruption is eliminated, without evidence |
| Nadcab, government smart contracts https://www.nadcab.com/blog/smart-contracts-in-government-use-cases | Broad list of uses | One short procurement section; "50% fewer contested awards" without a source |
| Spendflo, blockchain in procurement https://www.spendflo.com/blog/blockchain-in-procurement-future-supply-chains | Private-sector buying overview | No sealed bids or tender law |
| Auctra https://auctra.monzim.com/ | Simple tender flow | Product page; no key custody or confidentiality detail |

**Our additions:** tested split-key opening, a late-bid case, a copied-bid case, the rule that every bid must be explained, a scoring example where weights change the winner, and a clear statement that collusion passes every technical check.

## Internal link map
| Source section | Destination | Anchor | Relevance |
|---|---|---|---|
| Definition; Related | /industries/blockchain-development-government | blockchain development for government | Wider public-sector topic |
| Architecture | /services/hyperledger-fabric-network-setup | Hyperledger Fabric network setup | Private data and node setup |
| Supplier verification | /blogs/how-decentralized-identity-works | decentralized identity | Credential checks |
| Complaints; Related | /blogs/blockchain-grant-milestone-verification | milestone verification | Work after award |
| Wrong choice | /blogs/does-my-business-need-blockchain | blockchain feasibility checklist | Deciding on need |
| Governance | /blogs/permissioned-blockchain-governance-hyperledger-fabric | Hyperledger Fabric governance | Membership and voting |
| Roadmap | /blogs/enterprise-blockchain-integration | enterprise blockchain integration | Finance and registry connections |
| How we could help | /services/smart-contract-development | smart contract development | Tender rules |
| How we could help | /case-studies/case-study-blockchain-government-procurement | illustrative procurement scenario | Shared oversight |
| Related; final call | /services/enterprise-blockchain-solutions | enterprise blockchain solutions | Main service |

Not linked: blockchain-development-services, project-planning, quality-outcomes and post-launch-support. All are live, but none explains tendering better than the pages above.
