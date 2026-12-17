# 09 On-Page SEO and Internal Links

## Metadata

| Field | Value | Length |
|---|---|---|
| URL | /blogs/blockchain-indexer-testing | |
| Title tag | Blockchain Indexer Testing: Reorgs and Replay \| Clickmasters | 60 characters |
| Meta description | How to test blockchain indexers: reorg rollback, duplicate and missing events, replay and backfill, reconciliation, plus a 22-scenario test matrix. | 147 characters |
| H1 | How to Test Blockchain Indexers: Reorgs, Event Replay and On-Chain Data Consistency | 83 characters (under the 110-character BlogPosting headline limit) |
| Breadcrumb | Home › Blog › Blockchain Indexer Testing | |
| Canonical | Self, set by the existing template | |
| OG image | og-blockchain-indexer-testing.webp (1200×630) | |
| Hero alt | Describes the chain → indexer → database → app pipeline and the four test themes | |

## Schema

Emitted by the existing templates (nothing changed globally):

- BlogPosting (components/blog/BlogPost.tsx)
- BreadcrumbList, Organization, WebSite (layout)
- FAQPage (BlogPost.tsx emits it automatically whenever the page has a visible FAQ section)

**FAQPage decision.** The brief says not to add FAQPage automatically and to check eligibility. Google has limited FAQ rich results to well-known, authoritative government and health websites since August 2023, so this page will not get an FAQ rich result. The markup is still valid, because it mirrors the visible FAQ (lib/schema-primitives.ts builds it only from visible Q&A). Removing it would mean changing the shared blog template, which the brief forbids, so it was left as it is. To drop FAQPage from all blogs, that is a separate template change for the owner to decide.

## Internal links (outbound from the article)

| Target | Anchor(s) | Where |
|---|---|---|
| /services/blockchain-qa-testing-strategy | "blockchain QA and testing strategy"; "structured blockchain testing services"; "blockchain testing team"; "Discuss your testing strategy" | Why it matters; forks H3; When to bring in a QA team; CTA |
| /blogs/nft-marketplace-architecture | "NFT marketplace architecture" | Pipeline section (design reference) |
| /services/cosmos-sdk-appchain-development | "Cosmos SDK appchain" | Reorg finality bullet |
| /howto/how-to-set-up-blockchain-monitoring | "monitoring setup guide" | Monitoring section |
| /services/blockchain-disaster-recovery-planning | "blockchain disaster recovery planning" | After the checklist |
| /services/dapp-development | "dApp development" | When to bring in a QA team |

The four anchors to the QA page are all different. Blog card service links: Blockchain QA and Testing, DApp Development.

## Inbound links (recommendations, not done)

Service-page edits were outside this brief, so no inbound links were added. Candidates:

1. /services/blockchain-qa-testing-strategy, in "Related Services and Guides": "[Testing blockchain indexers for reorgs and replay](/blogs/blockchain-indexer-testing)".
2. /blogs/nft-marketplace-architecture, in "Chain Reorganisations and Confirmation Handling": a sentence pointing to the testing guide.
3. /services/blockchain-disaster-recovery-planning, in the row about re-indexing from the chain.
