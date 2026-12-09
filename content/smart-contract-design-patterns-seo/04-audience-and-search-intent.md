# 04 — Audience and Search Intent

## Segments

| Segment | What they search | What they need from the page |
|---|---|---|
| Protocol / Solidity engineer | "solidity design patterns", "checks effects interactions", "ERC-7201" | Current OpenZeppelin 5.x names, compiled sketches, when not to use a pattern |
| Technical founder / CTO | "smart contract design patterns", "should my contract be upgradeable" | Trade-offs in plain language, what to decide before code, who holds which key |
| Reviewer preparing for an audit | "smart contract anti-patterns", "tx.origin", "oracle stale price" | Anti-pattern table, oracle guards, link to the security checklist |
| Team with inherited contracts | "fix upgradeable contract", "uninitialized proxy" | Takeover or rescue, due diligence review |
| Product / DeFi lead | "ERC-4626 vault", "permit2" | What the token patterns do and their known risks |

## Intent

Mostly informational with a commercial tail. A searcher who finds accurate, current, compiled patterns trusts the firm to apply them; the page answers the technical questions first and keeps the commercial path (four ways to work, cost, CTA) visible.

## Objections to answer

- "Isn't this all in the OpenZeppelin docs?" → the page adds when *not* to use each pattern, the incidents behind them, and the design decisions (who holds keys, safe modes) the library cannot make.
- "Will patterns make us safe?" → no; patterns plus tests plus an independent audit of a frozen commit.
- "Upgradeable or not?" → short table and a link to the upgrade-patterns guide.
- "How much?" → labelled starting points from the cost guide.
