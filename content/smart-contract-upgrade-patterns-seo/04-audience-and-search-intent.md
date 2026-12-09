# 04 — Audience and Search Intent

## Segments

| Segment | What they search | What they need from the page |
|---|---|---|
| Protocol / Solidity engineer | "UUPS vs transparent proxy", "ERC-7201", "_disableInitializers", "OpenZeppelin upgrades validate" | Current OZ 5.x names, compiled sketches, the validator workflow, the 4.x → 5.x pitfalls |
| CTO / technical founder | "smart contract upgrade patterns", "should my contract be upgradeable" | A decision order in plain language, the governance and trust cost, what to decide before code |
| Team running proxies already | "how to upgrade proxy safely", "storage collision", "reinitializer" | Release steps, storage rules, initialisation after upgrades and rollbacks |
| Reviewer / auditor-prep | "uninitialized proxy", "proxy admin", "timelock executor address(0)" | Incident table, freeze/self-destruct correction, governance settings explained |
| DAO / community lead | "upgrade timelock", "exit window" | Why the delay matters, announcements, emergency pause vs fast upgrade |

## Intent

Mostly informational with a commercial tail (people choosing a pattern are usually about to build or upgrade). The page answers the decision and safety questions first, then shows roles, process and cost.

## Objections to answer

- "OpenZeppelin already documents this." → the page adds the decision order, governance design, incidents, and the mistakes from 4.x-era code the docs do not list in one place.
- "Upgradeable means the team can rug us." → multisig + timelock + announcement + exit window; or stay immutable; link to the comparison page.
- "Can we lock it down later?" → yes, by removing the upgrade right (not self-destruct).
- "How much?" → labelled starting points and the cost guide's proxy overhead estimate.
