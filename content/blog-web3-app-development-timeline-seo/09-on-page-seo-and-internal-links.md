# 09 — On-page SEO and internal links

## On-page
- One H1; primary keyword in H1, title, first sentence, URL slug and first FAQ.
- Meta description 154 characters.
- Canonical, robots, OG/Twitter, Article + Breadcrumb + FAQ JSON-LD come from the content-page template (`schema` default for registered blog content pages) — verified on the built page (see 10-quality-review.md).
- Images: 4 on-page diagrams + 1 OG image, descriptive alt text, explicit width/height, hero eager, others lazy.

## Internal links (all return 200 on a local production build)
| Anchor | Target |
|---|---|
| Web3 development services · Web3 development company · See our Web3 development services | /services/web3-development-company |
| blockchain development process | /process |
| blockchain project planning | /services/blockchain-project-planning |
| smart contract development | /services/smart-contract-development |
| smart contract audit process | /process/smart-contract-audit-process |
| how to choose the right blockchain | /blogs/how-to-choose-the-right-blockchain |
| KYC and identity verification | /services/crypto-exchange-kyc-aml |
| Web3 mobile app development | /services/web3-mobile-app-development |
| Web3 development cost | /cost/web3-development-cost |
| blockchain development cost factors | /blogs/blockchain-development-cost-factors |
| DApp development | /services/dapp-development |
| Crypto wallet development | /services/crypto-wallet-development |
| DeFi development company | /services/defi-development-company |
| how to scope a DeFi protocol MVP | /blogs/how-to-scope-a-defi-protocol-mvp |
| Blockchain testing and QA | /services/blockchain-qa-testing-strategy |
| Post-launch support | /services/blockchain-post-launch-support |
| Discuss Your Web3 Project (CTA) | /contact |

Blog card on /blogs (data/blogs.ts) shows a services rail linking to the Web3 development company, smart contract development and Web3 mobile app development pages.

## Inbound links
Not added to existing pages (brief: don't modify unrelated pages). Recommended later: a link from the service page's "How long does Web3 application development take?" FAQ to this article.
