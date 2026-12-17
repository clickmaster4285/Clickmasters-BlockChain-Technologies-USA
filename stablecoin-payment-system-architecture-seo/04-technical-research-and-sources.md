# 04 — Technical Research and Sources

**Date:** 17 December 2026. Sources were fetched with curl, stripped to text and matched against the claims. All cited URLs returned 200 on this date.

## Verified findings

| # | Claim (as used in 06) | Publisher | URL | Status |
|---|---|---|---|---|
| 1 | Stablecoins grouped into fiat-backed, crypto-collateralized and algorithmic | Federal Reserve | https://www.federalreserve.gov/econres/notes/feds-notes/primary-and-secondary-markets-for-stablecoins-20240223.html | Matched |
| 2 | Primary market (issuance/redemption with eligible participants) vs secondary market; DAI as crypto-collateralized | same | same | Matched |
| 3 | 10 Mar 2023: Circle unable to wire out $3.3B of USDC reserves (of ~$40B) at SVB; USDC de-pegged on secondary markets | same | same | Matched |
| 4 | Terra: the largest algorithmic stablecoin, collapsed in May 2022 | same | same | Matched |
| 5 | USDC "backed 100% by cash and cash-equivalent assets so that it's always redeemable 1:1"; monthly attestations | Circle | https://developers.circle.com/stablecoins/what-is-usdc | Matched. The article attributes this to Circle ("Circle says") |
| 6 | USDC contract has blacklist; implements `transferWithAuthorization`, `receiveWithAuthorization`, `permit` | Circle (GitHub) | https://github.com/circlefin/stablecoin-evm (FiatTokenV2.sol) | Matched in source |
| 7 | EIP-2612 status Final; EIP-3009 status Draft | Ethereum EIPs | https://eips.ethereum.org/EIPS/eip-2612 · /eip-3009 | Matched |
| 8 | Safe: smart account; EOAs controlled by a single key; ownership and spending rules enforced by contract | Safe | https://docs.safe.global/home/what-is-safe | Matched |
| 9 | Stripe: USDC on Tempo, Ethereum, Solana, Polygon, Base; USDP; USDG; settles in Stripe balance in local currency; refunds returned as stablecoins to original wallet; no disputes; $10,000 per-transaction customer limit | Stripe | https://docs.stripe.com/crypto/stablecoin-payments | Matched |
| 10 | Shopify USDC checkout; Visa US USDC settlement | Shopify; Visa | URLs in 06 | 200; facts carried from the gateway research (verified 3–12 Dec 2026) |
| 11 | Ethereum finality ≈ two epochs (~13 min) | ethereum.org | https://ethereum.org/developers/docs/consensus-mechanisms/pos/ | Matched (slots/epochs) |
| 12 | Polygon PoS ~5-second finality (2025) | Polygon | https://www.polygon.technology/blog/polygon-5-second-fast-finality-upgrade | 200; carried from gateway research |
| 13 | Tron solidified block: 19 of 27 Super Representatives | TRON | https://developers.tron.network/docs/super-representatives | 200; carried from gateway research |
| 14 | Base 200 ms blocks; final when batch finalized on Ethereum | Base | https://docs.base.org/base-chain/flashblocks/overview | 200; carried from gateway research |
| 15 | FinCEN: users vs money transmitters; crypto payment processors generally not eligible for the payment processor exemption | FinCEN | https://www.fincen.gov/system/files/2019-05/FinCEN%20Guidance%20CVC%20FINAL%20508.pdf | 200; carried from gateway research (quoted there) |
| 16 | GENIUS Act enacted; OCC final rule effective 18 Jan 2027 | govinfo; OCC | URLs in 06 | 200; OCC bulletin verified this session |
| 17 | OFAC published sanctions compliance guidance for the virtual currency industry (15 Oct 2021) | OFAC | https://ofac.treasury.gov/recent-actions/20211015 | Matched. **Wording corrected:** an earlier draft overstated what this page says |
| 18 | IRS: digital assets are property; payment received is income at FMV; Form 1099-DA broker reporting | IRS | URLs in 06 | 200; carried from gateway research |
| 19 | MiCA covers issuers of asset-referenced and e-money tokens, plus CASPs | ESMA | https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica | Matched |

## Consulted but not cited

| Source | Reason |
|---|---|
| Circle blog on SVB | Fetched text was the blog index, not the post. The Fed note covers the event instead |
| Tether transparency | Reserve statement read; not needed, because USDC is the fiat-backed example |
| SEC Terraform press release (2023-32) | 403 to automated requests; the Fed note covers Terra |
| Mastercard June 2026 release; California DFPI | 403 to automated requests; not used in the article |
| Solana confirmation docs | 429 (rate-limited) today. Solana is mentioned only as a Stripe-supported network, with no finality claim |

## Not verified, so not used

- Fee figures per network (they change constantly).
- Adoption or volume statistics.
- Coinbase Commerce or BitPay product status as of today.

## Design facts applied

- A stablecoin transfer to a unique address needs no custom contract. Contracts are optional and add audit scope.
- "Paid" must be defined per network and amount. A reorganization plan is required.
- Holding stablecoins is not having dollars in a bank account. Conversion and payout are separate steps with their own counterparties.
- Match tokens by contract address, never by symbol.
- Idempotency is keyed on transaction hash plus log index.
