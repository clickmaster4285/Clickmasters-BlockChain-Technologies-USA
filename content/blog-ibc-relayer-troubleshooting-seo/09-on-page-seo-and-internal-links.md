# 09 — On-Page SEO and Internal Links

| Element | Value |
|---|---|
| Title | IBC Relayer Troubleshooting: Stuck Packets \| Clickmasters (57 characters) |
| Meta description | 150 characters (brief's suggestion; see 07) |
| H1 | One, matches the brief |
| H2s | 18 including FAQ, Conclusion, Sources, Related, CTA |
| FAQ | 6 H3 questions, emitted as FAQPage by the layout |
| Schema | Layout generates Organization, WebSite, BreadcrumbList, BlogPosting and FAQPage; nothing added by hand |
| Canonical | https://clickmastersblockchaintechnologies.com/blogs/ibc-relayer-troubleshooting |
| Images | Hero, 3 in-body diagrams, OG image; descriptive alt text |

## Internal links
| Anchor | Target | Location |
|---|---|---|
| Cosmos IBC integration services | /services/cosmos-sdk-appchain-development | When to Bring in an Engineering Review |
| Cosmos SDK appchain development | /services/cosmos-sdk-appchain-development | Conclusion |
| blockchain QA and testing | /services/blockchain-qa-testing-strategy | Engineering review |
| disaster recovery planning | /services/blockchain-disaster-recovery-planning | Engineering review |
| setting up blockchain monitoring | /howto/how-to-set-up-blockchain-monitoring | Monitoring |
| Cosmos blockchain development | /technologies/cosmos-blockchain-development | Related |
| Cross-chain bridge architecture | /process/cross-chain-bridge-architecture | Related |
| Blockchain QA and testing strategy | /services/blockchain-qa-testing-strategy | Related |
| Discuss Your Project | /contact | CTA |

The brief's third anchor, "Cosmos blockchain infrastructure engineering", was not used. Two links to the service page are enough, and a third exact-intent anchor to the same URL would add little.

**Listing:** `data/blogs.ts` entry, with services linking to the Cosmos service page and QA testing.

**Inbound link from the service page:** not added, because the brief forbids modifying the service page. Recommended for the owner: add a "Related guide" link from the service page's "Relayer operations" H3 or "After Mainnet" section to /blogs/ibc-relayer-troubleshooting.
