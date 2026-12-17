# 08 — Recommended Page Draft

## Metadata

- **Title:** Real Estate Tokenization Case Study: 340 Investors | Clickmasters (65 chars)
- **Meta description:** How a developer tokenized a $5M mixed-use property under SEC Rule 506(c): 340 investors at a $1,000 minimum, fully subscribed in 22 days, USDC payouts. (151 chars)
- **URL:** /case-studies/case-study-real-estate-tokenization (unchanged)
- **H1:** Real Estate Tokenization: $5M Property, 340 Investors, Fully Subscribed in 22 Days

## Items for the company to confirm

1. Basis of the $12,600 quarterly distribution cost for 340 holders (340 × $15–$30 per wire = $5,100–$10,200). Page labels it the developer's estimate.
2. Which chain the units were issued on (not stated in the source; page names none).
3. Build timeline in weeks, if available (source gives cost only).
4. Client goal wording ("recapitalize the property with outside equity").
5. Allowlist after verification, units issued after payment cleared, on-chain holder list matching the LLC register (§ Technical Implementation).
6. Testing invariants and test-network rehearsal (§ Testing and launch).
7. Removal of the "Investor #7" testimonial and of the old Reg A FAQ figures (135 million households; $80,000–$200,000, 3–6 months).

## Page body

# Real Estate Tokenization: $5M Property, 340 Investors, Fully Subscribed in 22 Days

**A commercial real estate developer needed to raise $5 million of equity for a mixed-use property. A traditional raise meant 8 to 15 institutional investors at $250,000 or more each and a 60 to 90 day close. We tokenized the property's holding LLC into 5,000 units of $1,000 under SEC Rule 506(c).** The offering was fully subscribed by 340 investors in 22 days, and quarterly distributions now reach every holder in USDC in about 4 minutes for roughly $12 in network fees.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-traditional-raise-vs-tokenized-offering)

- $5M mixed-use property, $310,000 annual net operating income (6.2% cap rate)
- Delaware LLC holding the property, 5,000 membership units at $1,000 each
- $148,000 development cost; accredited investors verified through Parallel Markets

> - **What it is:** a case study of a $5 million real estate tokenization, from legal structure and investor verification to quarterly on-chain distributions.
> - **Who it is for:** developers and sponsors who want to raise property equity from many smaller investors instead of a few institutions.
> - **Key lesson:** the gains came from a lower minimum and automated payouts. The investor rules did not change: every buyer was a verified accredited investor.

---

## The Client and the Goal

The client is a commercial real estate developer that had already acquired a $5 million mixed-use property. We do not name the firm. The property produced $310,000 of annual net operating income, a 6.2% cap rate.

The developer wanted to recapitalize the property with outside equity and had two goals:

1. **Reach more investors** than a handful of institutions, at a minimum of $1,000.
2. **Cut the time and cost** of closing the raise and of paying investors every quarter.

## The Problem With a Traditional Raise

The developer's plan B was a conventional private raise. Its own estimate of what that would look like:

| Step | Traditional raise |
|---|---|
| Investors | 8–15 institutional investors |
| Minimum check | $250,000–$500,000 |
| Time to close | 60–90 days |
| Quarterly distributions | ACH or wire, about 3 business days |
| Cost per payment | $15–$30 per wire |
| Annual distribution processing | $12,000–$25,000 |

A short investor list also concentrates control: with 8 to 15 holders, one large investor leaving can stall the raise.

## Legal Structure: Delaware LLC and Rule 506(c)

| Layer | What we set up |
|---|---|
| Holding entity | A Delaware LLC special purpose vehicle (SPV) that owns the property |
| Units | 5,000 membership units, 100% of the LLC's equity |
| Price | $1,000 per unit; $5 million at full subscription |
| Offering exemption | SEC Regulation D, Rule 506(c) |
| Investors | Accredited investors only, each verified before purchase |
| Verification | Parallel Markets KYC and accreditation |

Rule 506(c) lets the issuer advertise the offering, which is what made a public campaign to hundreds of investors possible. In exchange, every purchaser must be accredited and the issuer must take reasonable steps to verify it, and a Form D notice is due within 15 days of the first sale ([SEC: Rule 506(c)](https://www.sec.gov/resources-small-businesses/exempt-offerings/general-solicitation-rule-506c)). The accreditation tests for individuals are set out in [17 CFR 230.501](https://www.ecfr.gov/current/title-17/section-230.501) and summarized by the [SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors).

## Technical Implementation

### Unit tokens and transfer rules

Each token represents one membership unit. The token contract only allows transfers between wallets that have passed KYC and accreditation, because Rule 506(c) buyers hold restricted securities. The contract's holder list matches the LLC's membership register.

### Investor verification and subscription

Investors completed identity and accreditation checks through Parallel Markets, signed the subscription documents and paid for their units. A wallet was added to the allowlist only after verification, and units were issued only after payment cleared.

### Quarterly USDC distributions

Each quarter the property's net income for distribution is deposited into a distribution contract, which divides it by unit balance and sends USDC to all 340 holders. The run takes about 4 minutes and costs about $12 in network fees.

### Testing and launch

We tested the contracts against the rules the offering depends on: unverified wallets cannot hold units, supply never exceeds 5,000, and each distribution pays out exactly the amount deposited. A full distribution was rehearsed on a test network before the offering opened.

## Results: Traditional Raise vs Tokenized Offering

| Metric | Traditional | Tokenized | Improvement |
|---|---|---|---|
| Minimum investment | $250,000 | $1,000 | 250× lower |
| Investor count | 8–15 | 340 | 23–43× more |
| Time to fully subscribed | 60–90 days | 22 days | 63–76% faster |
| Quarterly distribution time | 3 business days | 4 minutes | 1,080× faster |
| Distribution cost (340 holders) | $12,600 | $12 | 99.9% lower |

"Traditional" is the developer's estimate for a conventional raise; "Tokenized" is the result of this offering. The $12,600 is the developer's estimate of paying 340 holders by bank transfer each quarter; the $12 is the network fee actually paid.

**Development cost:** $148,000.

## What Did Not Change

Tokenization changed the ticket size, the speed and the cost of payouts. Three things stayed the same:

- **Who could invest.** Only verified accredited investors, as under any Rule 506(c) offering.
- **The legal wrapper.** Investors own LLC membership units; the token is how ownership is recorded and moved.
- **Liquidity.** Units are restricted securities. Holders cannot sell them freely on a public exchange.

## What Other Developers Can Take From This

1. **Lead with the minimum.** Cutting the ticket from $250,000 to $1,000 is what turned 8–15 investors into 340.
2. **Use the advertising rule, and budget for verification.** Rule 506(c) permits public marketing, but every buyer must be verified.
3. **Automate distributions before launch.** Paying 340 holders by wire every quarter is a cost line; paying them from a contract is a $12 transaction.
4. **Keep the on-chain register and the LLC register identical.** Investors and auditors will check both.
5. **Pick the exemption for the investors you want.** To include non-accredited investors, plan for Regulation A from the start.

## Related Pages

- [Asset tokenization platform](/services/asset-tokenization-platform): how we build security token platforms.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure): SPVs, exemptions and transfer rules.
- [How to tokenize real estate](/howto/how-to-tokenize-real-estate): the steps from property to token.
- [Tokenized real estate fund case study](/case-studies/case-study-tokenized-real-estate-fund): a 12-unit multifamily property, 182 investors.
- [Smart contract escrow case study](/case-studies/case-study-smart-contract-escrow-real-estate): commercial closings in 47 hours.
- [Blockchain for real estate](/industries/blockchain-development-real-estate)
- [All case studies](/case-studies)

## Frequently Asked Questions

### Can non-accredited investors take part in real estate tokenization?

Not under Regulation D Rule 506(c), which this offering used: every buyer must be a verified accredited investor. Regulation A Tier 2 allows offerings of up to $75 million in 12 months to the general public, but it requires SEC qualification, and non-accredited investors are limited to 10% of the greater of their annual income or net worth unless the securities are listed on an exchange ([SEC: Regulation A](https://www.sec.gov/resources-small-businesses/small-business-compliance-guides/regulation-guidance-issuers)).

### How was the offering fully subscribed in 22 days?

The $1,000 minimum opened the deal to far more accredited investors than a $250,000 minimum, Rule 506(c) allowed the developer to market it publicly, and online verification let investors subscribe without paper documents passing back and forth.

### What do investors actually own?

Membership units in the Delaware LLC that owns the property. Each token is one unit, and 5,000 units make up 100% of the LLC's equity.

### How much do quarterly distributions cost on-chain?

About $12 in network fees to pay all 340 holders, compared with the developer's estimate of $12,600 to pay them by bank transfer. The payout completes in about 4 minutes.

### Can investors resell their units?

Only within the limits for restricted securities. Units can move only to verified wallets, and any resale must meet the LLC agreement and an available securities exemption.

### What did the tokenization cost?

$148,000 in development. See [example engagements](/example-engagements) for typical tokenization scopes and budgets.

## Discuss Your Project

Raising equity for a property? Tell us the asset, the raise size and the investors you want to reach, and we will outline the structure, exemption and build plan.

**[Book a Free Strategy Call](/contact)** · [Explore asset tokenization](/services/asset-tokenization-platform)
