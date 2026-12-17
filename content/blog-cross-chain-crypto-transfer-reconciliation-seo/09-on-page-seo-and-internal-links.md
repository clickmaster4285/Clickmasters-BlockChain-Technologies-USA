# 09 On-Page SEO and Internal Links

## Metadata

| Field | Value | Length |
|---|---|---|
| URL | /blogs/cross-chain-crypto-transfer-reconciliation | |
| Title tag | Cross-Chain Crypto Transfer Reconciliation \| Clickmasters | 57 characters |
| Meta description | How crypto tax systems match bridge transfers across chains: protocol message IDs, token mapping, fees, failed bridges, cost-basis provenance and tests. | 152 characters |
| H1 | How to Reconcile Cross-Chain Crypto Transfers for Tax Reporting: Bridge Matching, Fees and Cost Basis | 101 characters (under the 110-character BlogPosting headline limit) |
| Breadcrumb | Home › Blog › Cross-Chain Transfer Reconciliation | |
| OG image | og-cross-chain-transfer-reconciliation.webp (1200×630) | |
| In-body image | cross-chain-matching-flow.webp under "How Cross-Chain Crypto Transfer Matching Works" | |

## Schema

From the existing templates, with no global change: BlogPosting, BreadcrumbList, Organization, WebSite, and FAQPage (BlogPost.tsx emits it whenever a visible FAQ exists). Google shows FAQ rich results only for well-known government and health sites, so no rich result is expected. The markup is valid because it mirrors the visible FAQ. Removing it would be a template-wide change, which the brief rules out, so it was left.

## Internal links

| Target | Anchor | Section |
|---|---|---|
| /services/crypto-tax-reporting-integration | "crypto tax reporting integration" | Why it matters |
| /services/crypto-tax-reporting-integration | "cost-basis tracking and reconciliation" | Preserving cost basis |
| /services/crypto-tax-reporting-integration | "crypto tax reporting integrations" | Where ClickMasters Fits |
| /services/crypto-tax-reporting-integration | "Plan your tax reporting build" | CTA (the service page's own CTA wording) |
| /blogs/blockchain-indexer-testing | "testing blockchain indexers" | Collecting data |
| /services/blockchain-qa-testing-strategy | "blockchain QA and testing strategy" | After the test matrix |
| /services/crypto-exchange-development | "crypto exchange development" | Where ClickMasters Fits |
| /services/defi-development-company | "DeFi development" | Where ClickMasters Fits |

Not linked: /services/defi-development and /services/blockchain-oracle-integration (both 404 on the live site); /services/crypto-payment-gateway-development and /process/blockchain-oracle-integration (no natural fit).

## Inbound links (recommendations, not done)

1. Service page, "The Tax Data Pipeline We Build" bullet that mentions bridging: link "bridging" to this article.
2. Service page "Related" list: "[Cross-chain transfer reconciliation](/blogs/cross-chain-crypto-transfer-reconciliation) for matching bridge transfers and keeping cost basis".
3. /blogs/crypto-payment-reconciliation, "Many networks, one symbol" bullet: a sentence pointing here for tax lots.
