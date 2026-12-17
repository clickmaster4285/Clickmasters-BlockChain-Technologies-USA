# 08 — Recommended Page Draft

## Metadata

- **Title:** Carbon Credit Tokenization: 30-Second Transfers | Clickmasters (62 chars)
- **Meta description:** How a carbon registry issued ERC-1155 credit tokens on Polygon with on-chain retirement: transfers cut from 5–15 days to 30 seconds, zero double counting. (154 chars)
- **URL:** /case-studies/case-study-carbon-credit-tokenization (unchanged)
- **H1:** Carbon Credit Tokenization: A Registry on Polygon With 30-Second Transfers and No Double Counting Since Launch

## Items for the company to confirm

1. The client issues credits on its own registry; which standards/methodologies; whether any credits originate on Verra or Gold Standard.
2. Token model: one ID per project vintage, 1 token = 1 tCO₂e, verification-report hash in metadata; issuer-only minting; KYC holders.
3. Retirement burns tokens and records beneficiary, purpose and date.
4. Cause of the 3 prior double-counting incidents.
5. "+8% / +$0.80 per tonne" premium: method, and that it is not copied from the luxury-goods study (same figure).
6. Reporting period for "since launch".
7. Cost scope (contracts, registry integration, buyer portal, independent contract review).

## Page body

# Carbon Credit Tokenization: A Registry on Polygon With 30-Second Transfers and No Double Counting Since Launch

**A carbon credit verification and registry company had three problems its buyers kept raising: credits took 5–15 business days to transfer, buyers could not easily check what they were buying, and in the prior year the same credits had been sold more than once on three occasions.** We built a token layer for the client's own registry on Polygon: each verified batch of credits is issued as an ERC-1155 token, transfers settle in about 30 seconds, and retirement burns the token and records who retired it and why. Since launch there have been no double-counting incidents, and two in three new corporate buyers chose the blockchain registry.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-since-launch)

- Credits issued at source by the registry, not bridged from another program
- 1 token = 1 tonne of CO₂e, one token ID per project vintage
- 22 weeks and $125,000 from design to launch

> - **What it is:** a case study of a voluntary carbon credit registry that issues, transfers and retires credits as tokens on Polygon.
> - **Who it is for:** registry operators, project developers and corporate buyers weighing tokenized carbon credits, and anyone checking how tokenization fits with Verra, Gold Standard and ICVCM rules.
> - **Key lesson:** tokenization fixes double counting only when the token is the registry's own record and retirement destroys it. A token that copies a credit held somewhere else creates a second record, not a better one.

---

## The Client and the Problem

The client is a carbon credit verification and registry company in the Pacific Northwest. It verifies projects and keeps the registry where their credits are issued, transferred and retired. Its buyers are mostly companies buying credits for voluntary climate claims.

The registry ran on a conventional database with transfers handled by instruction and manual review. Three problems followed:

1. **Double counting.** In the year before the project there were three incidents where the same credits were sold to more than one buyer.
2. **Opacity.** Buyers could not check a credit's project, vintage and verification report without asking the registry, which took 2–4 hours of work per project for each buyer's due diligence.
3. **Slow settlement.** A transfer took 5–15 business days, so buyers paid for credits long before they held them.

## Where Tokenization Stands With the Major Standards

Before designing anything, we looked at how the large standards treat tokens, because buyers ask about it and the answer shaped the design.

| Date | Body | Position |
|---|---|---|
| November 2021 | Verra | Tokens not licensed or authorized by Verra are not recognized as representing Verra credits; account holders need Verra's written consent to create related instruments ([Verra statement](https://verra.org/statement-on-crypto/)) |
| May 2022 | Verra | Prohibited creating tokens from retired credits, because retirement is meant to use up a credit's climate benefit; said it would explore "immobilizing" live credits in its registry so they could back tokens ([Verra announcement](https://verra.org/verra-bans-greenwashing-cryptos-using-retired-credits/)) |
| Aug–Nov 2022 | Verra | Public consultation on third-party crypto instruments and tokens, including the immobilization model ([consultation](https://verra.org/documents/verras-approach-to-third-party-crypto-instruments-and-tokens)) |
| September 2022 | Gold Standard | Tokens of its credits need express written consent; consulted on conditions for granting it, including low-carbon blockchains and KYC checks ([Gold Standard](https://www.goldstandard.org/news/gold-standard-announces-proposals-allow-creation-digital-tokens-carbon-credits)) |
| 2023–2024 | ICVCM | Core Carbon Principles include "Tracking" through a registry and "No double-counting"; the first approved methodologies were announced in 2024 ([ICVCM](https://icvcm.org/core-carbon-principles/), [MSCI](https://www.msci.com/research-and-insights/blog-post/the-first-core-carbon-principles-qualifying-projects-the-vcm-steps-on-the-gas)) |

The common thread is that a token is only trusted if the issuing registry controls it. The 2021–2022 wave of "bridged" tokens copied credits from another registry, often by retiring them first, which is exactly what Verra banned. This client was the registry, so the token could be the credit record itself rather than a copy of it.

## The Design: ERC-1155 Credits With On-Chain Retirement

| Component | Choice |
|---|---|
| Chain | Polygon PoS (low fees, proof-of-stake) |
| Token standard | [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155), one contract holding many token types |
| Token ID | One per project vintage; 1 token = 1 tonne of CO₂e |
| Metadata | Project ID, methodology, vintage, verifier and a hash of the verification report |
| Issuance | Only the registry's issuer role can mint, after verification is complete |
| Holders | Verified (KYC) accounts only |
| Retirement | Burns the tokens and emits a record with beneficiary, purpose and date |

ERC-1155 fits carbon credits well. Credits in the same project vintage are interchangeable, so they share a token ID and can be held in any quantity, while each vintage keeps its own ID and metadata. One contract handles the whole registry.

### How on-chain retirement stops double counting

In the old registry, a credit's status lived in database rows that staff updated by hand, and the three incidents happened when a sale was recorded twice before a transfer was finished. On the ledger, a token sits in exactly one account at a time. Selling it moves it; it cannot be in two buyers' accounts at once. Retiring it burns it, so it can never be sold or retired again, and the retirement record shows the beneficiary for anyone to check.

This prevents double selling and double retirement inside the registry. It does not, on its own, prevent the same emission reduction being issued by another program, which is why the registry still checks projects against other registries at verification.

### What buyers see

A buyer's due diligence used to mean emails and document requests. Now the buyer looks up the token ID and sees the project, vintage, verifier and the hash of the verification report, then checks the report against the hash. That check takes about 30 seconds.

## Results Since Launch

| Metric | Traditional registry | Blockchain registry | Change |
|---|---|---|---|
| Credit transfer time | 5–15 business days | 30 seconds | Days to seconds |
| Double-counting incidents | 3 in the prior year | 0 since launch | −3 |
| Buyer audit preparation per project | 2–4 hours | 30 seconds | −99% |
| New corporate buyers preferring the blockchain registry | — | 67% | Two in three |
| Average credit price premium | — | +$0.80 per tonne | +8% |

Figures as reported by the client. The premium is the client's comparison of average prices for credits sold through the blockchain registry against its traditional channel; it has not been separated from other factors such as project type or buyer mix.

**Development cost:** $125,000 for smart contracts, registry integration, buyer portal and an independent contract review. **Timeline:** 22 weeks.

## What Other Registries and Buyers Can Take From This

1. **Tokenize at the source.** A token issued by the registry is the record. A token copied from another registry is a second record that can drift from the first.
2. **Make retirement final.** Burn on retirement and record the beneficiary; never allow tokens built on retired credits.
3. **Check the standard's rules.** Verra and Gold Standard credits need the program's consent before they are tokenized.
4. **Put the evidence where buyers look.** A hash of the verification report on the token lets buyers check quality themselves.
5. **Be clear about the limit.** A ledger stops double selling in one registry; it does not judge project quality or stop double issuance elsewhere.

## Related Pages

- [Asset tokenization platform](/services/asset-tokenization-platform): how we build issuance, transfer and redemption for real-world assets.
- [Blockchain development for energy](/industries/blockchain-development-energy): carbon, renewable certificates and grid data.
- [Blockchain development for agriculture](/industries/blockchain-development-agriculture): farm practice records behind soil-carbon claims.
- [Government procurement case study](/case-studies/case-study-blockchain-government-procurement): a tamper-evident record shared with auditors.
- [Example engagements](/example-engagements): typical scope and budget for a tokenization project.
- [All case studies](/case-studies)

## Frequently Asked Questions

### How does tokenization prevent double counting of carbon credits?

Each credit exists as a token that can sit in only one account at a time, and retirement burns it. A credit cannot be sold to two buyers or retired twice. This works when the token is the registry's own record; it does not stop the same reduction being issued by another program.

### Can Verra or Gold Standard credits be tokenized?

Only with the program's consent. Verra said in November 2021 that tokens it has not authorized are not recognized as its credits, and in May 2022 it banned tokens created from retired credits. Gold Standard requires express written consent. This client issued its own credits, so its tokens were the registry record.

### Why ERC-1155 instead of ERC-20 or NFTs?

Credits in one project vintage are interchangeable, like ERC-20 tokens, but each vintage has its own project data, like an NFT. ERC-1155 holds both in one contract: one token ID per vintage, any quantity per holder.

### What happens when a credit is retired?

The holder calls retirement on the contract. The tokens are burned and a public record shows the quantity, project vintage, beneficiary, purpose and date, so the claim can be checked by anyone.

### Why Polygon?

Low and predictable fees for frequent small transfers, a proof-of-stake chain that avoids the energy concerns standards bodies raised about token platforms, and full compatibility with Ethereum tools and wallets.

### What did it cost and how long did it take?

$125,000 over 22 weeks. See [example engagements](/example-engagements) for typical budgets and the [asset tokenization platform](/services/asset-tokenization-platform) page for the build process.

## Discuss Your Project

Running a registry, issuing credits or buying them at scale? Tell us where your credits are issued today and we will tell you what tokenization could fix and what the standards would require.

**[Book a Free Strategy Call](/contact)** · [Explore asset tokenization](/services/asset-tokenization-platform)
