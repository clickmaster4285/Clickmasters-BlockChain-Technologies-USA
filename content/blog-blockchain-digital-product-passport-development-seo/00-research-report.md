# Research report: Digital Product Passport development (29 December 2026)

## Live-site audit
- robots.txt allows all. The sitemap index lists 21 child sitemaps and 594 URLs. We opened 53 related pages plus the homepage, /blogs, /services and the seven candidate service pages: all returned 200.
- Site path is `/blogs/<slug>`; `/blog` and the proposed `/blog/…` slug return 404. The slug was kept and moved to `/blogs/`.
- No page targets Digital Product Passports. "Product passport" appears 12 times on /industries/blockchain-development-retail, 9 times on the luxury goods case study, and once each on the supply chain and food safety pages.

### Related content inventory

| URL | Title | Topic and likely keyword | Intent | Overlap |
|---|---|---|---|---|
| /industries/blockchain-development-retail | Blockchain Development for Retail | Retail authentication and pilots | Commercial | Medium: one H3 and a scan flow. Kept as commercial owner; links to the new post |
| /industries/blockchain-development-supply-chain | Blockchain Development for Supply Chain | Supply chain traceability | Commercial | Low: one short H3. Links to the new post |
| /case-studies/case-study-luxury-goods-authentication-blockchain | Luxury Authentication: Illustrative Case | NFC and NFT authentication | Commercial | Low: one product type |
| /blogs/pharmaceutical-serialization-blockchain | Pharmaceutical Serialization on Blockchain | Serialization, EPCIS event hashes | Informational | Low: medicines are outside ESPR |
| /blogs/food-provenance-tracking-blockchain | Blockchain-Based Food Traceability System | Lot graphs, commingling | Informational | Low: food is outside ESPR |
| /blogs/how-decentralized-identity-works | How Decentralized Identity Works | DIDs, credentials | Informational | Low: post links to it |
| /blogs/enterprise-blockchain-integration | Enterprise Blockchain Integration: ERP & CRM | ERP sync, queues | Informational | Low: post links to it |
| /blogs/blockchain-data-sharing-marketplace | Blockchain Data Sharing for Marketplaces | Data access and licences | Informational | Low |
| /blogs/agricultural-data-platform-sustainability | Agricultural Data Platform for Sustainability | Farm consent and evidence | Informational | Low |

### Candidate service pages

| Page | Decision |
|---|---|
| enterprise-blockchain-solutions | **Linked:** permissioned networks and ERP |
| blockchain-engineering | **Linked:** contracts, keys and monitoring |
| blockchain-development-services | Not linked: overlaps engineering, less specific |
| food safety, pharmaceutical | Not linked: ESPR excludes food and medicines; the related blogs are linked instead |
| regenerative agriculture, data marketplace | Not linked: would be forced |

## Keyword evidence
Ubersuggest was not available (sign-in needed), so there are **no measured volumes, difficulty or CPC**. Signals: Google and DuckDuckGo autocomplete (presence only), YouTube autocomplete (nearly empty), and Google Trends (US, average of the last 52 weeks, relative index only).

| Keyword | Signal | Intent | Role and section |
|---|---|---|---|
| blockchain digital product passport / digital product passport blockchain | Suggested by Google and DuckDuckGo; Trends 0 | Research, some vendor | **Primary:** title, H1, slug, blockchain section |
| digital product passport | Trends 38.0, the only strong term | Explainer and regulation; EU bodies | Head term, used naturally; not a realistic main target |
| digital product passport development | Google suggests only itself; Trends 0 | Commercial research | H1, partner section |
| digital product passport requirements | Many suggestions; Trends 3.1 | Regulatory | H3 with dates |
| digital product passport architecture | Google suggestion; Trends 0.2 | Technical | H2 |
| digital product passport software, platform, API, data model, QR code | Autocomplete; software 0.7 in Trends | Mixed | Build, integration, data and identifier sections |
| blockchain traceability | Trends 18.2 | Commercial | Left with the supply chain page |
| how to build / software architecture / ERP integration / product lifecycle management variants | No useful suggestions | – | Covered as topics, not targeted |

## Competitors
Google positions were not measured. Pages came from web search for the target terms. Counts were taken from the fetched pages.

| Competitor | Strengths | Weaknesses | Missing | Our opportunity |
|---|---|---|---|---|
| [PixelPlex](https://pixelplex.io/blog/digital-product-passport/) (about 2,100 words) | Clear overview of technologies and challenges | General; no data model | Hashing, versions, registry, backup | Tested data design |
| [Circularise](https://www.circularise.com/blogs/a-sustainable-future-using-blockchain-for-digital-product-passport) (1,100) | Good on confidentiality | Product-led | Identifiers, versions, ERP | Field-level disclosure explained |
| [Zeeve on DEV](https://dev.to/zeeve/blockchain-for-digital-product-passports-which-use-case-hits-billions-first-153l) (1,500) | Readable use cases | No architecture | Access, integration | Engineering depth |
| [DEV developer guide](https://dev.to/julien786534/eu-digital-product-passport-a-developers-implementation-guide-26g9) (900, 6 code blocks) | Working code, mentions permanence | Single file, no roles | ERP, credentials, corrections | Versions, roles, recovery |
| [Venly](https://venly.io/use-cases/digital-product-passport-dpp) (1,300) | Clear on tokens and ownership | Assumes a token per product | Repurposing, off-chain data | Why one permanent token fits poorly |
| [Applied Sciences paper](https://mdpi.com/2076-3417/14/11/4874) (6,200) | Real multi-chain design with identifiers | Academic, 2024 | Registry rules, ERP | Current rules and trade-offs |

Eviden and Crossmint pages did not load as articles, so they were not assessed. None of the six pages mentions an EN 18xxx standard or backup copies.

### Gaps used
1. What a ledger adds once the EU registry issues a sealed, timestamped hash.
2. Batch anchors cannot reveal that a newer version is being hidden (tested).
3. Integrity is not truth, shown with a signed false value (tested).
4. Backups that cannot be verified, key loss and vendor exit.
5. Repurposing needs a new linked passport, not one permanent token.

## Keyword ownership

| Topic | Owner |
|---|---|
| **Blockchain digital product passport; DPP architecture and development** | **New post** |
| Product authentication, passport pilots (commercial) | /industries/blockchain-development-retail |
| Supply chain blockchain, blockchain traceability | /industries/blockchain-development-supply-chain |
| Food traceability; pharmaceutical serialization | Their own blogs and service pages |
| Decentralized identity; enterprise blockchain integration | Their own blogs |

Commercial software and build-or-buy queries belong to /services/digital-product-passport-software, added the same day at the owner's request.

## Internal links

| Source | Destination | Anchor | Placement | Purpose |
|---|---|---|---|---|
| New post | /services/enterprise-blockchain-solutions | enterprise blockchain solutions | ERP section | Permissioned network build |
| New post | /services/digital-product-passport-software | Digital Product Passport software | Budget paragraph | Build-or-buy decision |
| New post | /services/blockchain-engineering | blockchain engineering | Build steps | Contracts and operations |
| New post | /blogs/food-provenance-tracking-blockchain | food provenance architecture | Requirements | Excluded products |
| New post | /blogs/pharmaceutical-serialization-blockchain | pharmaceutical serialization data | Requirements | Excluded products |
| New post | /blogs/permissioned-blockchain-governance-hyperledger-fabric | governance of the permissioned network | Blockchain choice | Shared network rules |
| New post | /blogs/enterprise-blockchain-integration | enterprise blockchain integration | ERP section | Queues and reconciliation |
| New post | /blogs/how-decentralized-identity-works | how decentralized identity works | Credentials | Background |
| New post | /industries/blockchain-development-retail | blockchain development for retail; product passport pilot | QR codes; budget | Tags and pilot pricing |
| /industries/blockchain-development-retail | New post (added) | Digital Product Passport architecture | Passport H3 | Design detail |
| /industries/blockchain-development-supply-chain | New post (added) | how to build a product passport platform | Passport H3 | Design detail |

All verified as 200 on the local production build. The "Related" list repeats some links and adds the supply chain page.
