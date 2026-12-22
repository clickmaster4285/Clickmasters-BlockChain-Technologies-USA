# 00 — Research Report: Blockchain Data Sharing for Data Marketplaces

Post: `/blogs/blockchain-data-sharing-marketplace` · researched 22 December 2026 · ClickMasters Blockchain Team

## 1. Brief

Write one new blog article on how blockchain infrastructure supports data marketplaces. It covers:

- controlled data access;
- transparent exchange records;
- enterprise data monetisation;
- architecture, integrity and access, and privacy and scalability;
- a labelled 9-step hypothetical;
- security and business risks.

It must link three existing services:

- `/services/blockchain-data-marketplace-platform`
- `/services/enterprise-blockchain-solutions`
- `/services/blockchain-engineering`

## 2. Existing-content overlap check (done first)

| Page | Owns | Decision |
|---|---|---|
| `/services/blockchain-data-marketplace-platform` (≈6,000 words) | **"blockchain data marketplace"**, "decentralized data marketplace", data marketplace platform development, data licensing on blockchain, compute-to-data, datatokens, data monetization platform; 6-part architecture; Solidity licence contract; pricing models, previews, escrow and disputes; access models; GDPR, US privacy, EU Data Act and DGA; protocols; "when a blockchain is the wrong tool"; mistakes | The brief's suggested primary keyword is **owned** by this page. Do not target it, and do not repeat the contract, pricing table, access-model table or legal sections. Link with anchors `#pricing-previews-and-disputes` and `#personal-data-gdpr-and-us-privacy-laws` |
| `/services/enterprise-blockchain-solutions` | "enterprise blockchain solutions", platforms, ERP and identity integration | Link from the enterprise integration section |
| `/services/blockchain-engineering` | "blockchain engineering services" | Link from the risks section and Related |
| `/services/healthcare-data-exchange-blockchain` | Health data sharing | Link only |
| `/comparison/blockchain-vs-traditional-database`, Fabric governance blog, admin keys blog | Their own topics | Link only |

What this post adds that no existing page has:

- marketplace models compared, including data spaces (EDC/DSP, IDSA, Gaia-X) and centralised platforms;
- the December 2026 Ocean empirical study;
- a role matrix;
- a function-by-function on-chain/off-chain table with reasons;
- catalog standards (DCAT 3, schema.org Dataset, Croissant 1.1);
- the three-layer licence model with a valid ODRL offer;
- manifests, versions and PROV-O provenance;
- enterprise identity (OIDC, SCIM, ABAC, zero trust, token exchange);
- a tested access gateway with revocation at delivery and RFC 9162 Merkle anchoring;
- revocation limits by delivery mode;
- off-chain payment confirmation and revenue shares;
- a governance and dispute flow;
- the worked example and a risk table.

## 3. Keyword evidence (no volumes, CPC or KD available; none claimed)

**Google Trends, US, 19 Dec 2021 – 26 Dec 2026** (relative interest, last-52-week average):

- **Set 1:** data marketplace 39.6 · enterprise data marketplace 1.1 · data marketplace architecture 0.4 · blockchain data marketplace 0.0 · decentralized data marketplace 0.0.
- **Set 2:** data marketplace 39.6 · data monetization 9.7 · data provenance 6.8 · data exchange platform 4.6 · data sharing platform 2.7.
- **Set 3:** **blockchain access control 21.7 · blockchain data sharing 10.3** · blockchain data marketplace 2.0 · data provenance blockchain 1.8 · blockchain data monetization 0.0.

**Autocomplete (Google / DuckDuckGo / YouTube) and Ethereum Stack Exchange question totals:**

- **"blockchain data sharing":** Google suggests "blockchain based data sharing", "blockchain for secure data sharing", "blockchain based secure data sharing system" and "blockchain data exchange". Ethereum SE has 43 questions.
- **"blockchain based data sharing" / "data sharing blockchain":** suggestions include "secure data sharing using blockchain" (a candidate from the brief) and "secure file sharing using blockchain".
- **"blockchain access control":** suggestions include "blockchain based access control" and "blockchain based decentralized access control for ipfs". Ethereum SE has 24 questions.
- **"blockchain data marketplace":** Google returns only crypto *market data* queries ("crypto market data api"), so the head term is ambiguous. There are no DuckDuckGo or YouTube suggestions.
- **"data marketplace":** suggestions are vendor names (Collibra, Databricks, Informatica, Denodo, Opendatasoft), so the intent is enterprise vendor research.
- **"data marketplace architecture":** DuckDuckGo suggests "metadata architecture for data marketplace". That supports the catalog section.
- **No suggestions:** "blockchain data monetization", "web3 data marketplace", "data licensing blockchain" and "data marketplace smart contract" return none, so they are treated as subtopics.

**Selection:**

- **Primary: blockchain data sharing.** It has the highest measured interest of the blockchain-specific candidates that are not ambiguous and not owned by another page. "Blockchain access control" is higher, but most of its intent is smart-contract permissions, and it is a secondary on the Fabric governance blog.
- **Secondary:** blockchain-based secure data sharing; secure data sharing using blockchain; blockchain for data sharing; blockchain-based access control; data marketplace architecture; enterprise data marketplace architecture; data provenance blockchain; data access permission management; how to build a data marketplace.
- **Not targeted:** blockchain data marketplace, decentralized data marketplace and data marketplace development (all on the service page, which this post supports with exact anchors).

## 4. SERP and competitor review

The SERP research agent fetched 15 pages; the full notes are in the session scratchpad. WebSearch gives result sets, not rank positions.

| Query | What surfaced |
|---|---|
| blockchain data sharing / blockchain based secure data sharing | Academic papers and standards: [arXiv 2303.06546](https://arxiv.org/abs/2303.06546), ITU-T Y.4560, PMC papers, patents. No agency pages. Informational or research intent |
| blockchain data marketplace / decentralized data marketplace | Papers ([arXiv 1811.11462](https://arxiv.org/abs/1811.11462), [arXiv 2612.03030](https://arxiv.org/abs/2612.03030)), Nokia, [analyticsindiamag (2020)](https://analyticsindiamag.com/ai-features/a-look-at-blockchain-powered-decentralized-data-marketplaces), Medium. Weak agency competition |
| data marketplace architecture / how to build a data marketplace | Enterprise data vendors ([IBM](https://www.ibm.com/think/insights/data-marketplace-advantages), [Informatica](https://www.informatica.com/blogs/6-steps-to-implementing-a-data-marketplace-in-your-organization.html), AWS, Databricks, Immuta, McKinsey). No blockchain |
| Agency pages | [Chainscore guide](https://www.chainscorelabs.com/guides/adoption-strategies-and-market-penetration/business-privacy-systems/setting-up-a-secure-data-marketplace-with-blockchain-privacy), [Chainscore EVM service](https://www.chainscorelabs.com/services/enterprise-blockchain/enterprise-data-marketplace-development/evm-based-data-marketplace-development), [ScienceSoft](https://www.scnsoft.com/blockchain/decentralized-marketplace), [LowCode Agency](https://www.lowcode.agency/blog/blockchain-web3-marketplace-development) |

Also reviewed:

- **Platform documentation:** [AWS Data Exchange](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html), [Databricks Delta Sharing](https://docs.databricks.com/aws/en/delta-sharing/), [Ocean datatokens](https://docs.oceanprotocol.com/developers/contracts/datatokens), [Ocean compute-to-data](https://docs.oceanprotocol.com/developers/compute-to-data) and [EDC adopters](https://eclipse-edc.github.io/documentation/for-adopters/).
- **Research:** [SEDIMARK (PMC12266505)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12266505/) and the arXiv 2612.03030 abstract (fetched directly).

**Gaps filled:**

1. Separating the legal licence, the machine-readable policy (ODRL) and the on-chain record.
2. Revocation limits by delivery mode.
3. Catalog standards (no agency page uses DCAT, schema.org Dataset or Croissant).
4. Enterprise identity rather than wallets only.
5. The bridge from an on-chain entitlement to an off-chain gateway to a short-lived credential.
6. Provenance beyond "hash on chain": manifests, versions, PROV-O and Merkle-anchored logs.
7. Data spaces as an alternative or complement.
8. Ocean empirical evidence (December 2026).
9. Off-chain payment confirmation and reconciliation.
10. A practical dispute flow.
11. An end-to-end worked example with a diagram.
12. The AWS Data Exchange wind-down.

**Claims contrasted, without naming competitors in the article:**

- "blockchain encrypts data";
- "immutable therefore secure";
- "NFT = ownership";
- "guaranteed correctness".

## 5. Code

- `code/access-gateway.mjs.txt` holds the module and `code/access-gateway.test.mjs.txt` the tests.
- 9/9 `node:test` passing on Node 24.21, with no dependencies.
- The Merkle function reproduces all 8 root hashes in transparency-dev/merkle `testonly/constants.go` (RFC 6962/9162 hashing). That file was fetched and compared.
- The article's code block is byte-identical to the tested file.
- The ODRL offer in the article parses as JSON, and every term used (`Offer`, `assigner`, `elapsedTime`, `purpose`, `isA`, `lteq`, `compensate`, `payAmount`, `unit`, `distribute`) exists in the W3C ODRL vocabulary page (fetched).
