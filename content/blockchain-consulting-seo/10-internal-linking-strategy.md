# 10 — Internal Linking Strategy

**Verification:** every URL below returned **HTTP 200** on 2 Dec 2026 (curl, with the `<title>` captured). Earlier testing on this site showed that missing paths return 404, so a 200 means the page exists. Pages marked "title only" were not read in full.

## 1. Principles

1. The target page owns **blockchain consulting services**. Comparison, process and resource pages carry the depth. Development pages own implementation. The banks page owns banking consulting.
2. Place links in context, in the section where the reader needs them.
3. Vary the anchors. Never use "blockchain consulting for banks" except for the link to the banks page. Never use "blockchain development services" as an anchor to the target page.
4. Where several near-duplicate pages exist, link to one canonical candidate.

## 2. Outbound links from the target page (placed in file 08)

| # | Destination URL | Anchor text | Placement / context | Rationale |
|---|---|---|---|---|
| 1 | https://clickmastersblockchaintechnologies.com/services/blockchain-consulting-banks | blockchain consulting for banks | "Who this is for" routing note | Sends banking intent to the right page; prevents cannibalization |
| 2 | https://clickmastersblockchaintechnologies.com/comparison/blockchain-vs-traditional-database | when a conventional database is the better choice | Feasibility H3 | Depth on the most common feasibility question. Chosen as the canonical over the `-comprehensive` and `/services/` duplicates |
| 3 | https://clickmastersblockchaintechnologies.com/comparison/public-vs-private-vs-consortium-blockchain | public, private and consortium networks compared | Platform H3 | Covers all three network types (title only) |
| 4 | https://clickmastersblockchaintechnologies.com/comparison/hyperledger-fabric-vs-ethereum | Hyperledger Fabric vs Ethereum | Platform H3 | A common enterprise comparison. Note: the H1 says "2025" and some figures are dated, so refresh that page |
| 5 | https://clickmastersblockchaintechnologies.com/process/blockchain-architecture-design | blockchain architecture design decisions | Architecture H3 | Depth on architecture |
| 6 | https://clickmastersblockchaintechnologies.com/resources/enterprise-blockchain-vendor-evaluation | vendor evaluation framework | Vendor H3 | Scoring criteria live there |
| 7 | https://clickmastersblockchaintechnologies.com/process/smart-contract-audit-process | smart contract audit process | Security & audit planning H3 | Connects consulting to audit readiness (the page is being rewritten in the companion project) |
| 8 | https://clickmastersblockchaintechnologies.com/howto/how-to-write-blockchain-business-case | business case | PoC/planning H3 | Next step after feasibility |
| 9 | https://clickmastersblockchaintechnologies.com/howto/how-to-write-blockchain-technical-specification | technical specification | PoC/planning H3 | Handoff to implementation |
| 10 | https://clickmastersblockchaintechnologies.com/services/blockchain-development-services | blockchain development services | "Consulting is separate from development" | Routes implementation intent |
| 11 | https://clickmastersblockchaintechnologies.com/services/enterprise-blockchain-solutions | enterprise blockchain solutions | Same | Routes enterprise implementation intent |
| 12 | https://clickmastersblockchaintechnologies.com/contact | Request a consulting discussion | CTAs (header) | Conversion |

**Related guides block:** repeats links 2, 6, 8 and 5 with their titles, which is acceptable as navigation.

## 3. Optional outbound links

| Destination | Anchor | Placement | Note |
|---|---|---|---|
| https://clickmastersblockchaintechnologies.com/industries/blockchain-development-supply-chain | supply chain blockchain projects | After the sample assessment | That page contains unsourced statistics and case figures. Link only after it has been reviewed |
| https://clickmastersblockchaintechnologies.com/tools/blockchain-vendor-comparison | vendor comparison tool | Vendor H3 | Overlaps the resource page; choose one |
| https://clickmastersblockchaintechnologies.com/tools/blockchain-scope-document-template | project scope template | Roadmap | A duplicate exists under /calculators/; consolidate it first |
| https://clickmastersblockchaintechnologies.com/comparison/ethereum-vs-solana | Ethereum vs Solana | Platform H3 | For public-chain product teams; its figures are dated |

## 4. Inbound links to add (pointing to the target page)

| Source URL | Suggested anchor | Placement | Rationale |
|---|---|---|---|
| /comparison/blockchain-vs-traditional-database | independent feasibility assessment | Conclusion / "Need a quick expert recommendation?" box | Natural next step |
| /comparison/public-vs-private-vs-consortium-blockchain | help choosing a network type | Conclusion | Same |
| /comparison/hyperledger-fabric-vs-ethereum | platform selection consulting | Conclusion | Same |
| /resources/enterprise-blockchain-vendor-evaluation | have your vendor proposals reviewed | CTA box | Same |
| /howto/how-to-write-blockchain-business-case | blockchain consulting services | Intro or CTA | Same |
| /services/blockchain-development-services | assess feasibility before you build | Discovery section | Routes undecided visitors to consulting |
| /services/enterprise-blockchain-solutions | consortium and platform consulting | Platform section | Same |
| /services/complete-blockchain-services-overview | blockchain consulting | Consulting tab | Hub link |
| /services/blockchain-consulting-banks | general blockchain consulting | "Not a bank?" note | Two-way routing |
| /faqs/blockchain-development-consulting-enterprise | see the full consulting service | Short answer | Consolidation (see §5) |
| /process/blockchain-architecture-design | architecture planning as part of consulting | Intro | Topical cluster |

## 5. Cannibalization actions (site-owner decisions)

| Pages | Issue | Recommendation |
|---|---|---|
| /faqs/blockchain-development-consulting-enterprise | Repeats the target page's sample assessment and form; uses different deliverable names | Reduce it to a concise FAQ answer that links to the target, or 301 it to the target. At minimum, remove the duplicated sample and align the deliverable names |
| /services/complete-blockchain-services-overview | Title "Blockchain Consulting and Development Services Overview" competes for consulting terms; thin; carries the unverified "1,000+ projects since 2022" | Retitle it as a services hub (e.g., "Blockchain Services Overview") and link to the target for consulting |
| Three blockchain-vs-database pages | Near-duplicates with conflicting throughput figures | Keep one canonical (recommended: /comparison/blockchain-vs-traditional-database); 301 or canonicalise the others; align figures |
| Three public/private comparison pages, four Fabric/Ethereum pages, two Ethereum/Solana pages | Duplicates | Consolidate each set |
| /tools/ vs /calculators/ scope template | Duplicate slug | Canonicalise |
| /services/blockchain-consulting-banks vs /services/enterprise-blockchain-banking | Possible overlap (the latter returned no extractable body text) | Review |

## 6. Anchors to avoid

- Exact-match "blockchain consulting services" from more than a few pages; vary the wording.
- "Blockchain consulting for banks" pointing to the target.
- Generic anchors such as "click here" or "learn more".
