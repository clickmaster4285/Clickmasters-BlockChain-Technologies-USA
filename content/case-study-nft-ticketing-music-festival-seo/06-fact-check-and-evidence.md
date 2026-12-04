# 06 — Fact Check and Evidence

## 1. Client figures (from the existing study; company confirms studies are real)

| Claim | Status |
|---|---|
| Mid-size festival, Southeast US, 2,000–3,000 capacity | From the study |
| 40% of GA tickets resold on StubHub at 3–5× face value | From the study (client observation) |
| ERC-1155 on Polygon PoS; GA 2,000, VIP 200, Artist 50 | Consistent |
| Resale cap 2.5× face; 20% royalty to the festival | Consistent |
| Counterfeit disputes 18 (prior year) → 0 | From the results table |
| Secondary revenue $0 → $47,200 | From the results table |
| 312 blocked resale attempts | Source says "over-face-value", which conflicts with a 2.5× cap. Page says "above the cap" — company to confirm |
| VIP sell-through 5 weeks → 11 hours | From the table; cause not isolated (demand, marketing and lineup also matter) |
| Average GA resale price 4.2× → 2.3× | From the table; 4.2× sits inside the 3–5× range stated in the problem |
| $32,000; 10 weeks | From the study |
| "147% ROI" (credential) | Incorrect label: $47,200 ÷ $32,000 = 147.5% of cost recovered; ROI would be about 47.5%. Page says "covered 147% of the build cost" |

## 2. Process detail added (company to confirm)

1. All resales run through the festival's own resale contract (needed for the cap and royalty to be enforced); whether direct wallet-to-wallet transfers were blocked or limited.
2. 20% is deducted from the sale price and the rest (80%) paid to the seller; no other platform fee.
3. Gate scanner checks contract, holder wallet and used status.
4. Whether the contract also implements EIP-2981 for outside marketplaces.

## 3. Public facts

| Claim | Status | Source (HTTP) |
|---|---|---|
| ERC-1155 manages many token types in one contract | Supported | [EIP-1155](https://eips.ethereum.org/EIPS/eip-1155) (200) |
| EIP-2981 royalty payment is voluntary for marketplaces | Supported (text of the EIP) | [EIP-2981](https://eips.ethereum.org/EIPS/eip-2981) (200) |
| OpenSea made creator fees optional for new collections from August 31, 2023 | Supported | [Decrypt](https://decrypt.co/152878) (200); The Block and Cointelegraph also report it (The Block 403 to scripts) |
| BOTS Act of 2016 prohibits circumventing ticket security measures and purchase limits | Supported | [Public Law 114-274, congress.gov](https://www.congress.gov/114/statute/STATUTE-130/STATUTE-130-Pg1401.pdf) (200). FTC BOTS Act pages returned 404 to scripted requests |
| FTC and seven states sued Live Nation/Ticketmaster in September 2025; companies deny wrongdoing | Supported | [NPR, Sept 18, 2025](https://www.npr.org/2025/09/18/g-s1-89496/ftc-live-nation-ticketmaster-lawsuit-ticket-resales) (200). Case status after that date not checked; page states only the filing |
| Some states limit how far organizers can restrict resale | General statement, not cited; no specific state named on the page | — |

Context reviewed, not cited: Miami Business Law Review on bypassing NFT ticket royalties (200).
