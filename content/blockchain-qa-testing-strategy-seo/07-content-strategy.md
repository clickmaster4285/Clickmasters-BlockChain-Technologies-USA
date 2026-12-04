# 07 — Content Strategy

## 1. Summary

Replace the legacy service template (about 410 visible words, four of five promised layers, one FAQ, a shut-down product, no sources) with a content page that explains and sells blockchain QA and testing as its own engagement. Commercial competitors are generalist QA agencies with little blockchain method; technical results are docs and papers. The page joins the two: an invariant-first method with published prices.

## 2. Positioning

"Tests that catch real bugs, and evidence that they do." Clickmasters writes the rules a system must keep, attacks them with fuzzers, proves the tests work with mutation testing, and rehearses releases on forks, testnets and real wallets. The output stays in the client's repository and feeds the auditor, which supports the "no lock-in" message used on the other rewritten pages.

## 3. Differentiation (from file 02 gaps)

| Gap | How the page fills it |
|---|---|
| No published QA price | Cost table with four engagements |
| No invariant-first service | Invariant and Fuzz Testing H2 with a working example; PROVE method |
| Mutation testing absent | Coverage Is Not the Measure H2; three-number table |
| No formal-verification decision rule | Technique table; FAQ 7 |
| Wallet end-to-end only at Protofire | Two-tier wallet testing H2; wallet matrix |
| Fork hygiene | Pinned blocks, odd tokens, upgrade rehearsals |
| Testnet rehearsal | Testnet paragraph; Sepolia, Hoodi, Glamsterdam |
| Monitoring as continued testing | Deliverables; FAQ 12 |
| Test evidence for auditors | Audit evidence pack |
| AI-assisted testing | AI in Testing H2 with benchmark limits |
| Upgrade testing | Upgrade rehearsals paragraph |
| Non-EVM | Solana and Other Chains H2 |
| Testing vs audit vs bounty | Comparison table with costs |
| Undated, unsourced pages | Every figure dated and linked; "current to 4 December 2026" |

## 4. Outline (as published)

H1 → hero, CTA, trust bullets, At a glance → What Our Blockchain Testing Services Cover → Why Testing Still Matters When Most Losses Are Not Code Bugs (incident table) → Coverage Is Not the Measure → Which Technique Catches Which Bug → Invariant and Fuzz Testing (code) → Forks, Testnets and Release Rehearsals → Frontend and Wallet End-to-End Testing → Solana and Other Chains → Testing, Audits and Bug Bounties → AI in Testing: Useful, With Limits → What You Receive → The PROVE Testing Method → Cost and Timeline Ranges → When We Are Not the Right Fit → Comparison → Related → FAQs (12) → Discuss Your Testing Strategy.

## 5. Keep / change / remove

| Item | Action | Reason |
|---|---|---|
| Layered test model | Kept as a technique table with "catches/misses" | "Layer 1/Layer 2" naming clashed with chain layers |
| Fork testing at a pinned block | Kept, sourced to Foundry | Correct practice |
| Coverage-is-not-enough point | Kept and made the thesis of a section | Backed by Trail of Bits |
| "95% industry standard" | Removed | No source |
| Testnet soak | Kept as testnet rehearsal | Updated testnets |
| Playwright E2E idea | Kept, made concrete (Synpress, wagmi mock) | Was hidden and incomplete |
| Monitoring rules | Kept as a deliverable | Defender reference removed |
| Template timeline and estimate | Replaced | PROVE method and price table |

## 6. Trust and evidence plan

- Primary and specialist sources first: CertiK, TRM, Halborn, Trail of Bits, Dedaub, BlockSec, Foundry, ethereum.org, EF, EIPs, Immunefi, Sherlock.
- Incidents described by cause and the test that targets them; amounts approximate; conflicting figures resolved conservatively (Balancer "more than $100M").
- Honest limits: the page says testing would not have prevented Bybit, Drift or Kelp DAO, and that AI tools fail on real exploits.
- Company claims and prices marked `[CONFIRM]`.
- "We do not audit code we wrote" sets the boundary with audit firms.

## 7. Conversion plan

- Four offers by need: review, audit-readiness sprint, release QA, retainer.
- CTAs: "Book a Free Strategy Call" and "Request a test strategy review".
- "What happens next" ends in a fixed-scope proposal.
- "Not the right fit" routes audits to audit firms and key risks to key management and architecture.
