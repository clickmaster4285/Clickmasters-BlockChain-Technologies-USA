# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`, `data/content-pages/paths.json`), and `config/content-redirects.json`. Searched for "campaign finance", "campaign contribution", "political", "FEC", "voting", "e-voting", "election", "donation", "crypto donation" and "accept crypto".

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/blockchain-development-government` (redirect target for government service pages) | Public agencies and the companies that build for them: records integrity, procurement, benefits, mobile ID, **election custody and audit records for election offices**. Says plainly it does not build internet or blockchain voting. No campaign finance, contribution, FEC or PAC content | Different audience (agencies vs campaigns, PACs and their vendors) and different head keyword. Not a 301 candidate. This page links to it for election records and does not target "blockchain for government" or voting |
| Blockchain voting / e-voting comparison or service pages | None exist. The only voting content is inside the government page and passing mentions in `data/comparisons.js` (government overview, "voting" in a list) and DAO governance voting elsewhere | No twin |
| Crypto donation pages | `/services/blockchain-nonprofit-donor-engagement` (charities; legacy entry, package not yet written); `/comparison/blockchain-nonprofit-solutions` (nonprofit donation transparency) | Charitable donations follow tax rules (Form 8283, appraisals); political contributions follow election law. Different intent; linked once for charities |
| `/howto/how-to-accept-crypto-payments` | Accepting crypto as a business (processors, gateways, confirmations, refunds) | Different intent (commerce, not contributions); linked from the key points |
| `/services/crypto-payment-gateway-development`, `/services/crypto-exchange-kyc-aml`, `/services/crypto-exchange-aml-compliance` | Building blocks (gateway, KYC, screening) | Linked as building blocks; their keywords not used |
| `/hire/...`, `/process/...`, `/cost/...` | No campaign or political pages | None |
| `config/content-redirects.json` | No political, campaign or voting keys | None |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain campaign finance, crypto campaign contributions, cryptocurrency political contributions, FEC crypto reporting, campaign contribution aggregation, contributor identification | **This page** |
| blockchain for government, election records, blockchain voting | `/industries/blockchain-development-government` |
| crypto donations to charities, donor engagement | `/services/blockchain-nonprofit-donor-engagement` |
| accept crypto payments (business) | `/howto/how-to-accept-crypto-payments` |
| crypto payment gateway, crypto KYC, crypto AML | Their service pages |
| crypto tax reporting | `/services/crypto-tax-reporting-integration` |

## Inbound links

Before: no live page links to `/services/blockchain-political-campaign-finance` except the `/services` listing card.

Recommended (not applied, to avoid editing other pages without review):

1. `/industries/blockchain-development-government`: in its "what this page covers" paragraph, add "Campaign committees and PACs: see [blockchain campaign finance](/services/blockchain-political-campaign-finance)", since readers looking for elections may mean campaigns.
2. `/howto/how-to-accept-crypto-payments`: one line noting that political committees follow election law, linking here with "crypto campaign contributions".
3. `/services/blockchain-nonprofit-donor-engagement`: when its package is written, a "not for political contributions" pointer here.

## Duplicate entries

`data/services.ts` has one `blockchain-political-campaign-finance` entry (checked). It is shadowed by the content page once registered; the file is not edited.
