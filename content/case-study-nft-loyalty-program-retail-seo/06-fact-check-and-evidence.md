# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| 14 locations; $4,800/month points platform; 12% redemption | From the study. "(industry average)" removed: no source given |
| ERC-1155 on Polygon PoS; Bronze (1 visit, free), Silver (10 visits, 10% off, transferable), Gold (50 visits, 20% off + monthly event, cap 500, transferable) | Consistent |
| Magic login with Google or Apple; non-custodial wallet | From the study; Magic describes its embedded wallets as non-custodial with social logins (source below) |
| 78% | Source uses three wordings ("wallet adoption", "78% completion rate on first visit", "78% of new loyalty signups"). Page uses "78% of new loyalty signups set up their wallet on the first visit" — company to confirm |
| Repeat visits 1,840 → 8,096 (+340%) | Arithmetic checks (8,096 / 1,840 = 4.40). Note: "340%" also appears in other studies on the site — flagged for the company to confirm it is not a template figure |
| Redemption 12% → 89% (+642%) | Arithmetic checks (89 / 12 = 7.42) |
| Platform cost $4,800 → $420 (-91%) | Checks (-91.25%) |
| Average check $34 → $47 (+38%) | Checks |
| 847 token-to-friend transfers; 22% of new customers in month 3 from gifting | From the study. "847" also appears in the DeFi lending (liquidations) and luxury goods (counterfeits) studies — flag repetition |
| $28,000 build; $420/month; payback 6.3 months | From the study. $28,000 ÷ ($4,800 − $420) = 6.4 months; stated 6.3 kept as the client figure — company to confirm |
| White-label $18,000–$25,000, 6–8 weeks | From the study FAQ (company price; confirm still current) |
| Build timeline | **Not stated** in the source; no `**Timeline:**` line on the page. Company to supply if wanted in the sidebar |

## 2. Process detail added (company to confirm)

1. POS API links each check to the loyalty account; backend issues the next tier token when a visit threshold is crossed; the till reads the tier to apply the discount.
2. Whether a Bronze token is transferable, and whether a higher tier replaces or adds to the lower one.
3. Who pays minting gas (assumed the restaurant, within the $420/month).
4. That a gifted token's benefits leave the giver (follows from token-gated benefits).

## 3. Public facts

| Claim | Status | Source (HTTP) |
|---|---|---|
| ERC-1155 manages several token types in one contract | Supported | [EIP-1155](https://eips.ethereum.org/EIPS/eip-1155) (200) |
| Magic offers non-custodial embedded wallets and social logins | Supported | [Magic docs](https://magic.link/docs/home/welcome) (200) |
| Starbucks closed its Odyssey beta on March 31, 2024; NFTs were "stamps" | Supported | [Engadget](https://www.engadget.com/it-took-starbucks-a-little-too-long-to-realize-coffee-nfts-arent-it-170132305.html) (200); TechCrunch and The Block also report it (403 to scripted requests, confirmed by search) |

Not used: CoinDesk claim that Polygon Labs paid Starbucks $4M (single video source, unverified); reasons for the Odyssey closure (Starbucks did not give one).
