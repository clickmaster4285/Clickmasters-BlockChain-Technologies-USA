# 02 — Competitor Research

The results for "smart contract security checklist" and "smart contract audit checklist" (reviewed December 2026) are dominated by audit firms' readiness guides, GitHub checklists and vendor blog posts.

| Pattern | How common | Weakness |
|---|---|---|
| Long flat bullet lists | Most | No scoring and no priority; hard to act on |
| Mapped to OWASP | Few; mostly to the 2025 list | Not updated for the 2026 list (business logic #2, proxy & upgradeability new at SC10) |
| EIP-7702 / Pectra effects | Rare | `tx.origin` and "no code = person" assumptions are no longer safe |
| Keys and signing process | Rare | The largest losses in 2026 came from wallet compromises, not code |
| Readiness score | Rare | The reader can't tell if they are ready |
| Honest limits ("not an audit") | Some | — |

## Gaps this page fills

Numbered checks (1–60) that can be referenced in tickets; mapped to OWASP 2026; a score with an override rule; Pectra-era checks; links to the key-management, DeFi security and post-launch pages for what a code checklist can't cover.

Indicative score of a typical checklist post: **55/100** (file 10).
