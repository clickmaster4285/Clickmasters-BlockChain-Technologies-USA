# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/resources.js`, `data/listicles.js`, `data/faqs.js`, `data/glossary.js`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), and `config/content-redirects.json`. Also read `content/blockchain-nonprofit-grant-management-seo/03` and `05` (the split was reserved there) and `content/blockchain-political-campaign-finance-seo/05`.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/...nonprofit...` | Does not exist (no nonprofit or charity entry in `data/industries.js`; only passing mentions) | No industry twin; not a 301 candidate |
| `/hire/...`, `/process/...`, `/howto/...`, `/cost/...`, `/faqs/...`, `/glossary/...` | No donor, donation or charity pages (the only "donation" hits are DeFi "donation attacks") | None |
| `config/content-redirects.json` | No nonprofit, donor or charity keys | None |
| `/services/blockchain-nonprofit-grant-management` (written today) | Same sector, different job; its 05 reserved donor engagement, fundraising, donor-facing transparency, impact NFTs, crypto donations incl. Form 8283 and appraisals, and donor privacy for this page | **Split honoured.** This page drops the legacy "Donation and Grant Tracking" and "milestone-based grants" content and links to the grant page with "blockchain grant management" (key points, Related) and "restricted funds tracking" (impact section) |
| `/comparison/blockchain-nonprofit-solutions` ("Blockchain for Nonprofit Transparency"; donation tracking contract, GiveDirectly/UNICEF/Giving Block, one FAQ on appreciated crypto) | Overlaps on "crypto donations" and "donation transparency" | Different head keyword and intent (overview article vs a build service). This page does not use "blockchain for nonprofits" as a head term and links to it as the overview. It owns the crypto donation paperwork and donor engagement build |
| `/services/blockchain-political-campaign-finance` | Crypto contributions, but to campaigns and PACs under election law | Different intent; its package already links here for charities. This page links back once in "what this page is not" and Related |
| `/howto/how-to-accept-crypto-payments`, `/services/crypto-payment-gateway-development` | Accepting crypto as payment | Commerce, not gifts (no receipts, no Form 8283). Linked as building blocks |
| `/howto/how-to-build-blockchain-loyalty-program` | Points and rewards | Linked from the badge section as the CRM-points alternative |
| `/services/nft-development-company` | Token contracts | Linked for contract work; "NFT" kept out of title and H1 |

## The split with the grant management page

| Topic | Owner |
|---|---|
| Crypto donations: acceptance setups, screening, receipts, Form 8283 signing, Form 8282, Schedule M, 2026 deduction changes, hold or sell, ASU 2023-08 | **This page** |
| Donor-facing impact updates and dashboards | **This page** |
| Giving badges / impact tokens | **This page** |
| Donor privacy | **This page** |
| Grantmaking, tranche releases, restricted funds tracking from award to release, funder reports, grant audit trail, Uniform Guidance, Schedule I | Grant management page |
| Restricted *donor* gifts | Mentioned here in one paragraph, linked to the grant page for the tracking itself |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain for nonprofit donor engagement, accept crypto donations nonprofit, crypto donation receipt, crypto donation Form 8283 / appraisal / Form 8282, impact NFTs for donors, giving badges, donor privacy blockchain | **This page** |
| blockchain grant management, restricted funds tracking, grant tranches, grant audit trail | `/services/blockchain-nonprofit-grant-management` |
| blockchain for nonprofits, donation transparency | `/comparison/blockchain-nonprofit-solutions` |
| crypto campaign contributions | `/services/blockchain-political-campaign-finance` |
| accept crypto payments; crypto payment gateway | How-to and gateway service pages |

## Inbound links

Before: `/services/blockchain-nonprofit-grant-management` (key points and Related, "blockchain for nonprofit donor engagement") and `/services/blockchain-political-campaign-finance` (key points and Related) already link here, plus the `/services` listing card.

Recommended (not applied, to avoid editing other pages without review):

1. `/comparison/blockchain-nonprofit-solutions`: its FAQ on donating appreciated crypto could link "crypto donations" here with the anchor "accept crypto donations", and note the $5,000 appraisal rule.
2. `/howto/how-to-accept-crypto-payments`: one line for charities: "Accepting crypto donations follows different IRS rules; see [nonprofit donor engagement](/services/blockchain-nonprofit-donor-engagement)".

## Duplicate entries

`data/services.ts` has one `blockchain-nonprofit-donor-engagement` entry (checked). It is shadowed by the content page once registered; the file is not edited. `config/title-overrides.ts` keeps its older entry; the new `title-overrides-2026.ts` entry takes precedence.
