# 04 — Audience and Search Intent

| Segment | Situation | Question | Answered in |
|---|---|---|---|
| Token issuer / foundation (pre-launch) | Whitepaper promises a burn; contracts not written | Which mechanism fits, and what must the contract enforce? | Mechanism table, "Designing a Burn Mechanism", contracts section |
| Live protocol adding value accrual | Has fee revenue; considering a buyback or fee switch | Buyback vs fee burn vs hold; how to avoid being front-run; what does the SEC say? | "How the Largest Burns Work" (Uniswap, Hyperliquid, Aave), "Do Burns Raise the Price?", code sketch, legal section, FAQ 3 and 7 |
| Stablecoin / wrapped-token / bridge issuer | Mints on deposit, burns on redemption | How do redemption and cross-chain burns keep supply and reserves matched? | Redemption paragraph, decision 7, test list |
| Game or app with a token sink | Needs users to burn tokens for items or access | How to burn safely and report it honestly? | Mechanism table (user-initiated, burn-and-mint), reporting decision |
| Operator of an existing burn token | Exploit worry or a reflection/tax token that breaks integrations | Is our burn code safe; can someone fix it? | Failures table, "Takeover or rescue", FAQ 9–10 |
| Counsel / CFO / accountant | Reviewing the mechanism's description and books | What are the SEC, IRS and FASB positions? | Legal, tax and accounting section, FAQ 7–8 |
| Developer | Implementing `burn` | ERC20Burnable vs dead address; Solana burn | Method table, contracts section, FAQ 4 |

**Intent:** mixed. The head term is largely informational (what is it, does it raise price) with a commercial minority (who can design and build it). The page answers the informational part first with evidence (methods, examples, supply data), then moves to design decisions, code, failures, legal points and the build process. Searchers looking for price views or "deflationary tokens to buy" are told plainly that the page gives none.

**Answer first:** the opening paragraph defines the mechanism, lists the types, says who it is for, and states that a burn does not create demand or guarantee price.
