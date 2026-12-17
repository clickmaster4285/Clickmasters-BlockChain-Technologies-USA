# 08 — Recommended Page Draft

## Metadata

- **Title:** NFT Loyalty Case Study: 340% More Repeat Visits | Clickmasters (61 chars)
- **Meta description:** How a 14-location restaurant group replaced a $4,800/month points platform with NFT loyalty tokens on Polygon: 340% more repeat visits, 6.3-month payback. (154 chars)
- **URL:** /case-studies/case-study-nft-loyalty-program-retail (unchanged)
- **H1:** NFT Loyalty Program for a 14-Location Restaurant Group: 340% More Repeat Visits in 90 Days

## Items for the company to confirm

1. "78% of new loyalty signups set up their wallet on the first visit" (source uses three wordings).
2. POS flow as described (check linked to loyalty account; backend issues the next tier; till reads the tier).
3. Bronze transferability; whether higher tiers replace lower ones; who pays minting gas.
4. Payback: stated 6.3 months; $28,000 ÷ $4,380 monthly saving = 6.4 months.
5. "340%" and "847" also appear in other studies; confirm they are this client's figures.
6. White-label price ($18,000–$25,000, 6–8 weeks) is still current.
7. Build timeline (not in source).

## Page body

# NFT Loyalty Program for a 14-Location Restaurant Group: 340% More Repeat Visits in 90 Days

**A regional restaurant group with 14 locations was paying $4,800 a month for a points platform that only 12% of members ever redeemed. We replaced it with three loyalty tokens on Polygon that customers claim with a Google or Apple login and can give to friends.** Within 90 days, monthly repeat visits rose from 1,840 to 8,096, the redemption rate reached 89%, and the monthly platform bill fell to $420. The $28,000 build paid for itself in 6.3 months.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-at-90-days)

- ERC-1155 contract on Polygon PoS with Bronze, Silver and Gold tiers
- No seed phrase: 78% of new loyalty signups set up their wallet on the first visit
- 847 tokens given to friends in 90 days; gifting drove 22% of new customers in month 3

> - **What it is:** a case study of a restaurant loyalty program rebuilt as transferable NFT tiers, from token design and wallet onboarding to POS integration and the first 90 days of results.
> - **Who it is for:** restaurant, retail and hospitality operators paying for a points platform, and teams weighing whether NFT loyalty is worth building.
> - **Key lesson:** the token only worked because customers never had to think about crypto. They saw "your loyalty token" and a discount at the till, not a wallet.

---

## The Client and the Problem

The client runs 14 restaurants in one region. Its loyalty program ran on a third-party points platform that cost $4,800 a month. The numbers were poor:

- **12% redemption rate.** Most points expired unused, so the program cost money without changing behavior.
- **No transferability.** A customer could not give points to a friend, share them with family or sell them. The value was locked to one account and then lost.
- **No growth effect.** Points rewarded existing customers but did nothing to bring in new ones.

The group wanted a program that customers would actually use, that could spread by word of mouth, and that cost less to run than the subscription it replaced.

## What We Built

The system has four parts: a token contract, a login that hides the wallet, an integration with the restaurants' point-of-sale (POS) system, and an admin dashboard for the marketing team.

### The token tiers

We used a single [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) contract on Polygon PoS. ERC-1155 lets one contract manage several token types, so all three tiers live in one place and cost little to mint.

| Tier | Earned after | Benefit | Supply |
|---|---|---|---|
| Bronze "Guest" | First visit | Entry tier, free to claim | Open |
| Silver "Regular" | 10 visits | 10% menu discount; transferable | Open |
| Gold "VIP" | 50 visits | 20% discount plus a monthly members-only event; transferable | Capped at 500 |

The Gold cap matters. With only 500 tokens, VIP status stays scarce, and a Gold token is worth something to the person who receives it.

### Onboarding without a seed phrase

Customers sign in with the Google or Apple account they already have. [Magic](https://magic.link/docs/home/welcome) creates a non-custodial wallet in the background, so the customer controls the token without handling keys or a seed phrase. The app never says "Ethereum wallet". It says "Your loyalty token".

That choice decided adoption. 78% of new loyalty signups completed setup on their first visit.

### POS integration and visit counting

A POS API links each check to the customer's loyalty account. When a visit count crosses a tier threshold, the backend issues the next token, and the till reads the customer's tier to apply the discount. Staff do not need to know anything about blockchain.

### Gifting

Silver and Gold tokens can be sent to anyone. If a regular gives a Gold token to a friend, the friend gets the VIP benefits from their first visit. In month 3, these gifts brought in 22% of the group's new loyalty customers.

## Why Not Just Copy a Big-Brand NFT Program?

Large brands have tried NFT loyalty with mixed results. Starbucks closed its Odyssey beta, which offered collectible NFT "stamps" alongside its rewards program, on March 31, 2024 ([Engadget](https://www.engadget.com/it-took-starbucks-a-little-too-long-to-realize-coffee-nfts-arent-it-170132305.html)). This project took a narrower route:

1. **Benefits customers use every week.** Each token is a discount or an event invitation, not a collectible.
2. **No crypto vocabulary.** A social login and plain labels instead of wallets and marketplaces.
3. **Transfers with a purpose.** Gifting a token brings a new customer through the door, which a points balance never did.

## Results at 90 Days

| Metric | Before | After | Change |
|---|---|---|---|
| Monthly repeat visits | 1,840 | 8,096 | +340% |
| Redemption rate | 12% | 89% (tokens actively used) | +642% |
| Monthly platform cost | $4,800 | $420 (infrastructure) | -91% |
| Average check (loyalty customers) | $34 | $47 | +38% |
| Token-to-friend transfers | 0 | 847 | — |
| Wallet setup on first visit | N/A | 78% of new loyalty signups | — |

Figures as reported by the client 90 days after launch, compared with the last period on the old points platform.

**Development cost:** $28,000 for the smart contract, Magic login integration, POS API and admin dashboard. Monthly infrastructure is $420 for a Polygon node and API hosting. **Payback:** 6.3 months.

## What Other Operators Can Take From This

1. **Hide the wallet.** Social login and plain language did more for adoption than any feature.
2. **Tie every token to a benefit at the till.** Discounts and events get used; collectibles often do not.
3. **Make the top tier scarce.** A capped Gold tier gives gifts real value.
4. **Let customers recruit for you.** Transferable tokens turned regulars into an acquisition channel.
5. **Compare against your current bill.** At $420 a month to run, the program had to beat a $4,800 subscription, not a blank sheet.

## Related Pages

- [How to build a blockchain loyalty program](/howto/how-to-build-blockchain-loyalty-program): token design step by step.
- [NFT development company](/services/nft-development-company): how we build NFT systems.
- [Blockchain development for retail](/industries/blockchain-development-retail): loyalty, authentication and checkout.
- [ERC-20 vs ERC-721 vs ERC-1155](/comparison/erc20-vs-erc721-vs-erc1155): which token standard fits.
- [NFT ticketing for a music festival](/case-studies/case-study-nft-ticketing-music-festival): resale caps and royalties on ERC-1155.
- [Luxury goods authentication](/case-studies/case-study-luxury-goods-authentication-blockchain): NFC chips and NFT passports.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is an NFT loyalty program?

A loyalty program where each status level is a token the customer holds in their own wallet instead of a points balance in a vendor's database. Here, Bronze, Silver and Gold tokens on Polygon unlocked discounts and events, and Silver and Gold could be given to friends.

### Do customers need a crypto wallet or seed phrase?

No. Customers sign in with Google or Apple, and Magic creates a non-custodial wallet in the background. They see "your loyalty token", never a seed phrase. 78% of new signups finished setup on their first visit.

### Why ERC-1155 on Polygon?

ERC-1155 holds all three tiers in one contract, which keeps minting and management simple. Polygon PoS keeps transaction fees low enough to issue tokens for every first visit, and the whole system runs on $420 a month of infrastructure.

### What did it cost and how fast did it pay back?

$28,000 to build, covering the contract, login integration, POS API and admin dashboard. Running costs fell from $4,800 to $420 a month, and the client reports payback in 6.3 months.

### What happens when a customer gives a token away?

The token, and the benefits that come with it, move to the recipient. A friend who receives a Gold token gets the 20% discount and event access. In month 3, gifted tokens accounted for 22% of new loyalty customers.

### Can any restaurant implement this?

Yes. A white-label version of this system, with the pre-built contract and POS API, is available for $18,000–$25,000 including custom tiers, branding and POS integration. It typically takes 6–8 weeks. See [example engagements](/example-engagements) for other budgets.

## Discuss Your Project

Paying for a points platform that customers ignore? Tell us your locations, POS system and current redemption rate, and we will tell you whether tokenized tiers would pay back for you.

**[Book a Free Strategy Call](/contact)** · [Explore NFT development](/services/nft-development-company)
