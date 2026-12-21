# Fact check and evidence: Tokenized Private Credit Platform Design

Checked 21 December 2026. Quotes were matched against fetched source text.

## Claims and sources

| Claim in article | Source | Status |
|---|---|---|
| Maple: "Pool Delegates are trusted actors"; the withdrawal queue gives the Pool Delegate and an operational admin "discretion over redemptions" | Maple docs, list of assumptions | Quoted verbatim |
| Maple: nothing on-chain reserves pool cash for lenders already waiting in the queue | Same page, strategy section item 9 ("Nothing on-chain reserves Pool cash for Lenders already in the withdrawal queue") | Paraphrased |
| Maple's WithdrawalManager processes requests "in the order they were made" | Maple docs, smart contract architecture | Quoted verbatim |
| ERC-3643 is a final standard using "an automated onchain validator system leveraging onchain identities for eligibility checks" | eips.ethereum.org/EIPS/eip-3643 (status Final) | Quoted verbatim |
| ERC-7540 adds "asynchronous deposit and redemption flows" to ERC-4626 | eips.ethereum.org/EIPS/eip-7540 (status Final) | Quoted verbatim |
| Rule 506(c): "the issuer shall take reasonable steps to verify that purchasers" are accredited investors | 17 CFR 230.506(c)(2)(ii) | Quoted verbatim (lower-cased first word) |
| Tokenized notes remain securities; state lending licences may apply | Summarised from the P2P lending service page, which cites the SEC staff statement and state law; linked rather than restated | Consistent with that page |
| Worked loan example ($500,000, 12%, $5,000 interest, $9,000 and $3,000 payments) | Arithmetic: 500,000 × 12% ÷ 12 = 5,000; 9,000 − 5,000 = 4,000 principal; 3,000 < 5,000 so 2,000 arrears | Fictional, labelled illustrative |

## Deliberately not claimed

- No market size, yield, default rate or growth figures (competitor figures such as "$1.7 trillion" were unsourced or vendor-sourced).
- No named clients, deployments or results; no claim that tokenization creates liquidity.
- No statement that a particular exemption or licence applies; counsel decides.
- Centrifuge is not described, because the multi-tranche page already covers it.
- S&P Global report not cited (fetch returned 403; quotes unverified).

## Issues found on related pages (not edited)

- /services/private-credit-tokenization (legacy entry in data/services.ts): "the fastest-growing part of alternative assets ($1.7T AUM)" has no source. Its FAQ answer "Yes. Debt instruments are securities" is stated without qualification; notes are commonly securities, but this is a legal conclusion that depends on the instrument. Its Solidity snippets compute NAV in a loop over all loans on-chain, which conflicts with the off-chain calculation approach on the multi-tranche page.

## Consistency with other pages

- Off-chain waterfall calculation with on-chain distribution and two-party approval: matches the multi-tranche page.
- "We are an engineering firm, not a lender, servicer, transfer agent, broker-dealer or law firm": matches the multi-tranche page's wording.
- Credit data off public chains: matches the P2P lending page.
