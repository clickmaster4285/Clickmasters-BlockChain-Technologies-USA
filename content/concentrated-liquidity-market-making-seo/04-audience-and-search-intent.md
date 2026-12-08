# 04 — Audience and Search Intent

| Segment | Situation | Question | Answered in |
|---|---|---|---|
| Token issuer / foundation | Holds protocol-owned liquidity on Uniswap or Aero; ranges set by hand | How do we manage ranges safely across venues, and what does it cost us? | "What We Build" (treasury tooling), strategy patterns (launch range, ladder), rebalancing loop |
| DeFi protocol team | Wants to offer LP vaults to users or integrate an automated liquidity manager | How should vault contracts price deposits and limit the strategist? | "Vault and Position-Manager Contract Design", failures table, FAQ 6 |
| DEX team | Building on Uniswap v4 or a CLAMM fork | Can liquidity logic live in a hook, and what goes wrong? | Venue table, 2025–2026 changes (Cork, Bunni), FAQ 7 |
| Fund or treasury quant | Has a strategy idea; needs infrastructure | How do we backtest honestly and execute without being sandwiched? | "Where LP Returns Go" (LVR), "The Rebalancing Loop", "Security, Testing and Monitoring" |
| Operator of an existing vault | Exploit worry, underperforming strategy, departed team | Can someone review and take it over? | "Takeover or rescue", FAQ 10 |
| Counsel / compliance | Checking whether the vendor overclaims or offers trading | Is the vendor a market maker? What does US law say? | "What we are not" box, "US Regulation and Our Role", FAQ 8–9 |

**Intent:** mixed. The head term is half informational (what is it, how does it work) and half commercial (who can build it). The page answers the informational part first and briefly (mechanics and efficiency table), then moves to what a builder delivers. Searchers looking for a firm to trade or "provide liquidity" for their token are told plainly that the company does not do that.

**Answer first:** the opening paragraph defines the practice, lists what is built, who it is for, and states that the client runs the strategy and keeps the keys.
