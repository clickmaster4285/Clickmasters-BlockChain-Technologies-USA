# 08 — Recommended Page Draft

## Metadata

- **Title:** Tokenized Real Estate Fund: $2M From 182 Investors | Clickmasters (65 chars)
- **Meta description:** How a Texas fund manager tokenized a $2.4M Austin multifamily property under SEC Rule 506(c): $2M raised from 182 accredited investors at a $1,000 minimum. (155 chars)
- **URL:** /case-studies/case-study-tokenized-real-estate-fund (unchanged)
- **H1:** Tokenized Real Estate Fund: $2M Raised From 182 Investors at a $1,000 Minimum

## Items for the company to confirm

1. Investor count: 182 (results table) vs 180 (old title). Page uses 182.
2. Previous minimum: summary says $250,000, comparison says $25,000 (25×). Page uses $25,000.
3. How the $400,000 between the $2M raise and the $2.4M appraised value was funded (sponsor equity, debt or other).
4. Wording of the client brief and that the manager had raised capital the traditional way before (§ The Client and the Goal).
5. Investor flow, allowlist on every transfer, reconciliation with transfer agent records (§ Technical Implementation).
6. Testing invariants and test-network rehearsal (§ Testing and launch).
7. Scope wording of the $85,000 development cost.

## Page body

# Tokenized Real Estate Fund: $2M Raised From 182 Investors at a $1,000 Minimum

**A Texas real estate fund manager wanted to raise equity for a 12-unit apartment building in Austin without the $25,000-plus minimums of a typical syndication. We tokenized the property's LLC membership interests as 2,000 security tokens of $1,000 each under SEC Rule 506(c).** The offering raised $2 million from 182 verified accredited investors, and monthly rent now reaches every holder in USDC within 4 minutes of the property manager's deposit.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-after-the-first-year)

- ERC-1400 security token on Polygon PoS, with Securitize as transfer agent
- 18 weeks from kickoff to close; $85,000 development plus $35,000 legal
- 6.8% actual first-year yield, first distribution 31 days after close

> - **What it is:** a case study of a single-property tokenized real estate fund: legal structure, token design, investor onboarding, rent distributions and first-year results.
> - **Who it is for:** real estate sponsors and fund managers who want smaller tickets and more investors without giving up securities compliance.
> - **Key lesson:** tokenization lowers the minimum ticket and the cost of paying investors. It does not change who may invest: a Rule 506(c) offering is still open only to verified accredited investors.

---

## The Client and the Goal

The client is a commercial real estate fund manager based in Texas. We do not name the firm. The asset was a 12-unit multifamily property in Austin, appraised at $2.4 million.

The manager had raised capital the traditional way before and saw two limits: high minimum checks kept the investor list short, and paying distributions by wire took days of staff time every month. The brief was to:

1. **Lower the minimum investment** to $1,000 so more investors could take part.
2. **Stay inside securities law,** with a structure the fund's counsel could defend.
3. **Pay rent monthly** without a manual wire run.

## Why the Raise Needed a Different Structure

A conventional syndication for a deal this size runs on a long private placement memorandum, signatures by email, and wires in and out. The client's own comparison:

| Item | Traditional syndication | This fund |
|---|---|---|
| Minimum investment | $25,000 | $1,000 |
| Investor documents | 47-page PPM by email and DocuSign | Online KYC and accreditation through Parallel Markets |
| Distribution processing | 5 business days (wire transfers) | 4 minutes (USDC) |
| Investors typically reached | 40–80 | 182 |

With a $25,000 minimum and a $2 million raise, the manager would need about 80 checks at the minimum, or fewer, larger ones. Lowering the ticket was the only way to widen the list, and that meant the cost of onboarding and paying each investor had to fall too.

## The Structure: One Property, One LLC, 2,000 Tokens

| Layer | What we set up |
|---|---|
| Property owner | A Delaware LLC that holds title to the Austin property |
| Security | LLC membership interests, divided into 2,000 tokens at $1,000 face value |
| Offering exemption | SEC Regulation D, Rule 506(c) |
| Investor eligibility | Accredited investors only, each verified before purchase |
| Token standard | ERC-1400 on Polygon PoS |
| Transfer agent | Securitize, integrated with our ERC-1400 contract |
| KYC and accreditation | Parallel Markets |

Rule 506(c) lets an issuer advertise an offering publicly, provided every purchaser is an accredited investor and the issuer takes "reasonable steps" to verify that status ([SEC: general solicitation, Rule 506(c)](https://www.sec.gov/resources-small-businesses/exempt-offerings/general-solicitation-rule-506c)). For individuals, accredited usually means net worth over $1 million excluding the primary residence, or income over $200,000 ($300,000 with a spouse or partner) in each of the past two years ([SEC: accredited investors](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/accredited-investors)). Buyers receive restricted securities, so the token had to enforce transfer limits from day one.

The $2 million is the equity raised from investors through the token sale. The $2.4 million is the property's appraised value. They are different numbers and both appear in the offering materials.

## Technical Implementation

### Token contract and transfer rules

We used ERC-1400, a security token standard proposal that adds transfer restrictions, document references and forced transfers for court orders or lost keys ([ERC-1400 specification](https://github.com/SecurityTokenStandard/EIP-Spec)). Every transfer checks an allowlist of verified investors. A wallet that has not passed KYC and accreditation cannot receive tokens, which keeps the restricted securities inside the eligible group. The transfer agent's records and the on-chain balances are reconciled, so the cap table has one source of truth.

### Investor onboarding and accreditation

Investors signed up online, completed identity checks and accreditation verification through Parallel Markets, signed the subscription documents and funded their purchase. Of the investors who started onboarding, 91% completed it. Verification is the step most likely to lose people, because it asks for financial documents or a letter from a CPA, attorney or broker-dealer.

### Monthly rent distributions

Each month the property manager deposits net rent into the distribution contract. The contract splits it by token balance and sends USDC to every holder. The whole run completes within 4 minutes of the deposit, against about 5 business days for a wire run. Polygon PoS keeps the transaction fees for a monthly payout to every holder low.

### Testing and launch

Contracts were tested against the rules the fund must always keep: only allowlisted wallets can hold tokens, total supply never exceeds 2,000, and each distribution pays out exactly what was deposited. The transfer agent integration and a full distribution run were rehearsed on a test network before the offering opened.

## Results After the First Year

| Metric | Result |
|---|---|
| Investors onboarded | 182 |
| Capital raised | $2,000,000 |
| Average investment | $10,989 |
| Minimum investment | $1,000 |
| KYC completion rate | 91% of those who started |
| Time to first distribution | 31 days after close |
| Distribution processing time | 4 minutes |
| First-year yield (actual) | 6.8% |

Figures as reported by the client after the first year of operation.

**Development cost:** $85,000 for the token contract, distribution contract and integrations, plus $35,000 in legal fees. **Timeline:** 18 weeks.

The average check was $10,989, nearly 11 times the minimum: the $1,000 floor let investors in, and some investors chose much larger amounts. Compared with the 40–80 investors a traditional syndication typically reaches, the fund reached 182, about 2 to 4 times as many, while the minimum ticket was 25 times lower.

## What Other Fund Managers Can Take From This

1. **A lower minimum does not open the deal to everyone.** Under Rule 506(c), every buyer must still be a verified accredited investor. To accept non-accredited investors you need a different exemption, such as Regulation A.
2. **Budget for legal work.** In this project legal fees were 29% of the total cost. The structure has to be right before the code is written.
3. **Plan for verification drop-off.** 9% of investors who started onboarding did not finish. Make the verification step as short as the law allows.
4. **Automate distributions early.** With 182 holders, a monthly wire run means 182 payments every month. A distribution contract does it in one transaction run.
5. **Keep a transfer agent.** On-chain balances are convenient; a registered transfer agent keeps the official record that regulators and auditors expect.

## Related Pages

- [Asset tokenization platform](/services/asset-tokenization-platform): how we build security token platforms.
- [Asset tokenization legal structure](/process/asset-tokenization-legal-structure): SPVs, exemptions and transfer rules.
- [How to tokenize real estate](/howto/how-to-tokenize-real-estate): the steps from property to token.
- [Real estate tokenization case study](/case-studies/case-study-real-estate-tokenization): a $5M mixed-use property, 340 investors in 22 days.
- [Smart contract escrow case study](/case-studies/case-study-smart-contract-escrow-real-estate): commercial closings in 47 hours.
- [Blockchain for real estate](/industries/blockchain-development-real-estate)
- [All case studies](/case-studies)

## Frequently Asked Questions

### Can non-accredited investors buy tokens in a Rule 506(c) real estate offering?

No. Rule 506(c) allows public advertising, but every purchaser must be an accredited investor and the issuer must take reasonable steps to verify that status. A $1,000 minimum does not change this. Offerings open to non-accredited investors use other exemptions, such as Regulation A.

### What is the difference between the $2 million raised and the $2.4 million property value?

The $2 million is the investor equity sold as 2,000 tokens at $1,000 each. The $2.4 million is the appraised value of the Austin property the LLC owns. Capital raised and property value are separate figures.

### Why use ERC-1400 instead of a standard ERC-20 token?

ERC-1400 adds transfer restrictions, links to legal documents and controlled transfers for lost keys or court orders. Restricted securities need those controls; a plain ERC-20 token can be sent to anyone.

### How do monthly rent distributions work?

The property manager deposits net rent into a distribution contract. The contract divides it by each holder's token balance and pays USDC to every wallet. In this fund the run takes about 4 minutes, compared with about 5 business days for wire transfers.

### Can investors sell their tokens?

Not freely. Rule 506(c) buyers hold restricted securities. Tokens can only move to wallets that have passed KYC and accreditation checks, and any resale must meet the operating agreement and an available securities exemption.

### What did the tokenized fund cost and how long did it take?

$85,000 for development and $35,000 for legal work, over 18 weeks. See [example engagements](/example-engagements) for typical tokenization budgets.

## Discuss Your Project

Planning to tokenize a property or a fund? Tell us the asset, the raise and the investors you want to reach, and we will outline the structure and build plan.

**[Book a Free Strategy Call](/contact)** · [Explore asset tokenization](/services/asset-tokenization-platform)
