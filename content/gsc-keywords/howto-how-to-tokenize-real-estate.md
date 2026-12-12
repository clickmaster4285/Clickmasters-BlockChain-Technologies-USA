---
path: /howto/how-to-tokenize-real-estate
keywords: how to tokenize real estate legally
title: How to Tokenize Real Estate Legally in the US
description: How to tokenize real estate legally in the US: SPV formation, Reg D, Reg A+ and Reg CF exemptions, KYC and AML, transfer restrictions, and lawful resale.
label: The legal side in depth
---

## How to tokenize real estate legally: the short answer

If you want to know how to tokenize real estate legally in the US, start from one fact: a token that gives investors a share of a property's income or sale proceeds is almost always a security. The SEC applies the same rules whether the interest is recorded on paper, in a database or on a blockchain. So the legal work is not about the token. It is about the offering.

In practice, how to tokenize real estate legally comes down to four decisions made with securities counsel before any smart contract is written:

1. **Who owns the property.** A special purpose vehicle (usually a Delaware LLC) holds title, and the tokens represent membership interests in that LLC, not the deed itself.
2. **Which exemption you raise under.** Regulation D, Regulation A+ or Regulation Crowdfunding, each with its own investor limits and filing duties.
3. **Who can hold and transfer the tokens.** Identity checks, accreditation checks and transfer restrictions enforced in the token contract.
4. **How investors can resell.** Holding periods, and whether a registered broker-dealer or alternative trading system (ATS) handles secondary trades.

## Choosing an exemption

Most sponsors who ask how to tokenize real estate legally end up using one of these:

| Exemption | Who can invest | Raise limit | Key duties |
|---|---|---|---|
| Reg D 506(b) | Accredited investors, plus up to 35 sophisticated non-accredited investors | No limit | No general solicitation; Form D notice filing |
| Reg D 506(c) | Accredited investors only | No limit | Public marketing allowed; must take reasonable steps to verify accreditation |
| Reg A+ Tier 2 | Anyone, with investment limits for non-accredited investors | Up to $75 million in 12 months | SEC-qualified offering circular, audited financials, ongoing reports |
| Reg CF | Anyone, with investment limits | Up to $5 million in 12 months | Must run through a registered funding portal or broker-dealer |

Reg D is the fastest route and the most common for a single property. Reg A+ suits sponsors who want retail investors and can carry the cost of SEC qualification. Offers to investors outside the US usually also rely on Regulation S and need advice in each investor's country.

## Compliance built into the token

Doing this legally also means building the rules into the technology, because a token can move in seconds and a securities violation cannot be undone. A compliant setup usually includes:

- **Permissioned tokens.** Standards such as ERC-3643 check an on-chain identity registry before every transfer, so tokens can only move between verified, eligible wallets.
- **KYC, AML and sanctions screening** at onboarding and again before transfers, with records kept for regulators.
- **Holding-period locks.** Reg D securities are restricted, and resale is generally limited for at least a year; the contract can block transfers until the lock expires.
- **A transfer agent or record keeper** whose books reconcile with the chain, plus a documented process for lost keys, court orders and estates.
- **Tax reporting** for distributions, which are usually paid in USDC or by bank transfer and reported on the investor's K-1 from the LLC.

## Mistakes that make a tokenization illegal

Teams that skip the question of how to tokenize real estate legally tend to make the same errors: selling tokens to the public without an exemption, advertising a 506(b) offering on social media, letting tokens trade on an unregistered exchange, promising returns the offering documents do not support, or ignoring state notice filings. Each can trigger rescission rights for investors and enforcement action against the sponsor.

A legal structure also does not fix a weak deal. If the property would not attract investors in a conventional private placement, a token will not change that.

## FAQ

### How do you tokenize real estate legally in the US?

Form an SPV to hold the property, issue tokens that represent interests in the SPV under an SEC exemption such as Reg D, Reg A+ or Reg CF, verify every investor through KYC and accreditation checks, and enforce transfer restrictions in the token contract. That sequence is how to tokenize real estate legally for most US projects; counsel confirms the details for your deal.

### Is real estate tokenization legal?

Yes, when the tokens are offered under a valid registration or exemption and the issuer follows securities, AML and tax rules. The technology is legal; an unregistered public sale is not.

### Do I need a lawyer to tokenize a property?

Yes. Budget for securities counsel to choose the exemption, draft the private placement memorandum and operating agreement, and handle filings. We build the technology alongside your counsel; we do not give legal advice.

### Can tokenized real estate be traded after the sale?

Only within the law. Restricted securities have holding periods, and secondary trading normally runs through a registered broker-dealer or ATS that supports the token. The token contract should block any transfer those rules do not allow.
