# 01 Page Audit

## Target service page

- **URL:** /services/crypto-tax-reporting-integration
- **Source:** content/crypto-tax-reporting-integration-seo/11-page-content.md (about 4,500 words)
- **Title:** Crypto Tax Reporting Integration for 1099-DA | Clickmasters
- **Meta:** "Crypto tax reporting integration for US brokers, exchanges and DeFi apps: Form 1099-DA files, wallet-by-wallet cost basis, lot tracking and reconciliation."
- **H1:** Crypto Tax Reporting Integration: Form 1099-DA, Cost Basis and Reconciliation
- **H2s:** What Changed: Form 1099-DA From 2025 to 2027; Who Has to Report; What a Form 1099-DA Record Needs; Cost Basis Wallet by Wallet (H3 lot book); The Tax Data Pipeline We Build; Reconciliation and Corrections; DeFi Protocols and Wallet Apps: Exports Instead of Forms; Backup Withholding, TINs and State Filing; Mistakes We Correct; Who Does What; How We Build It; Cost; Related; FAQ (10); Plan Your Tax Reporting Build
- **Intent:** commercial, for US brokers, exchanges, payment processors and DeFi/wallet apps
- **Terms the page uses:** tax data pipeline, lot engine, review queues, reconciliation, corrections, adviser-defined classification, full-year replays, "Plan Your Tax Reporting Build"

## What the page covers only briefly

- Bridging appears in one bullet ("contract interactions that do not look like transfers: swaps, deposits into pools, claims, liquidations, bridging and fees paid in another asset").
- "Transfers between the customer's own accounts" and "forks and migrations" appear as classification types and test items, without explaining how two legs on two chains are linked, what evidence is strong, how fees and decimals are handled, or what happens when a bridge fails.

That gap is the article's subject.

## Related pages checked

| Page from brief | Status | Used |
|---|---|---|
| /services/crypto-exchange-development | 200 | Linked in "Where ClickMasters Fits" |
| /services/crypto-payment-gateway-development | 200 | Not linked: payments angle is covered by /blogs/crypto-payment-reconciliation |
| /services/defi-development | **404 on the live site** | Real page is /services/defi-development-company; linked |
| /services/blockchain-qa-testing-strategy | 200 | Linked from the test matrix |
| /services/blockchain-oracle-integration | **404 on the live site** | Real page is /process/blockchain-oracle-integration; not linked, as the article does not cover pricing |

## URL decision

The brief proposed /blog/cross-chain-crypto-transfer-reconciliation. The site's blog route is /blogs/<slug>, so the article is at **/blogs/cross-chain-crypto-transfer-reconciliation**. The slug was checked as unused.
