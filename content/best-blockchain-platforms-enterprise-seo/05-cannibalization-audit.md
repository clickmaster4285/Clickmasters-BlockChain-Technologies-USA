# 05 · Cannibalization Audit

Checked 11 December 2026: `data/*.js|ts`, registered content pages, `config/content-redirects.json`, live status of every candidate (all 200, self-canonical).

| Page | Its keyword | Risk | Handling |
|---|---|---|---|
| /services/enterprise-blockchain-solutions | enterprise blockchain solutions / development | **High** (old listicle repeated "enterprise blockchain service" ~15x) | Phrase removed; one contextual link to the service page from the "who builds it" passage |
| /comparison/ethereum-vs-hyperledger, /ethereum-vs-hyperledger-fabric-enterprise, /hyperledger-fabric-vs-ethereum | Ethereum vs Hyperledger | Medium | No head-to-head section on Ethereum vs Fabric; one link to /comparison/ethereum-vs-hyperledger. (Three near-duplicate comparison pages exist: flagged in file 10 §6, not changed here) |
| /comparison/hyperledger-vs-corda | Hyperledger vs Corda | Medium | Matrix only; link out for the deep comparison |
| /comparison/public-vs-private-blockchain-enterprise, /public-vs-private-vs-consortium-blockchain | public vs private | Medium | One FAQ defines private vs permissioned in 3 sentences and links out |
| /blogs/how-to-choose-the-right-blockchain | how to choose a blockchain | Medium | That post covers all chain types and a scoring worksheet; this page is enterprise-only and links to it for the worksheet |
| /listicles/best-blockchain-for-finance | best blockchain for finance | Low–medium | Banking row in the industry table links to it |
| /listicles/best-blockchain-use-cases-enterprise | enterprise use cases | Low | Linked from the industry section intro |
| /resources/enterprise-blockchain-vendor-evaluation | vendor evaluation | Medium (old supplement had a vendor-question section) | Vendor section shortened to a type table + link out |
| /cost/enterprise-blockchain-cost | enterprise blockchain cost | Medium | Cost H2 copies two labelled rows and links out; no new figures |
| /hire/hire-hyperledger-developer, /technologies/hyperledger-development, /howto/how-to-set-up-hyperledger-fabric, /services/hyperledger-fabric-network-setup | Hyperledger hire / development / setup | Low | Linked from the Fabric profile, not targeted |
| /process/enterprise-blockchain-governance | governance process | Low | Linked from the governance criterion |

## Fabric vs Besu

No page on the site owns "Hyperledger Fabric vs Hyperledger Besu" (14 mentions of Besu in `data/comparisons.js`, none as a head term). This page takes it as a secondary target with its own H2. If a dedicated comparison page is created later, this H2 should shrink to a summary and link to it.

## Decision

Keep the URL, rebuild in place. No redirect needed. The supplement for this path is no longer rendered (the content page replaces the listicle template); its useful material is merged into the new body.
