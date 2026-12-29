---
path: /howto/how-to-create-dao
keywords: forming a dao | how to form a dao
title: How to Form a DAO: Legal Wrapper, Token, Governance
description: How to form a DAO in the right order: legal wrapper options (Wyoming, Marshall Islands, Cayman), Governor and Safe setup, Snapshot, timeline and mistakes.
label: Forming a DAO in depth
---

## How to form a DAO: the order of decisions

The steps above describe what a DAO is made of. This section covers how to form a DAO in the order that avoids rework, because the most expensive mistakes we see come from doing the right things in the wrong sequence, usually deploying a token before the legal structure is decided.

1. **Define what the DAO controls.** A treasury, protocol parameters, upgrade rights, grants, or a membership club. Write it down; it drives every later choice.
2. **Choose the legal wrapper** with counsel, before any token exists (see the comparison below).
3. **Design the token and voting model.** Token voting, delegated voting, one-member-one-vote, or a council with token-holder oversight.
4. **Decide what is binding on-chain** and what is off-chain signaling. Not every decision needs a Governor proposal.
5. **Deploy and audit** the token, Governor, timelock and treasury, then rehearse a full proposal on a testnet.
6. **Hand over control in stages.** Start with a guardian multi-sig and a published plan for removing it.

Most guides on forming a DAO start at step 5. In our experience the code is the easy part; steps 1 to 4 decide whether the DAO works.

## Forming a DAO: legal wrapper options compared

Forming a DAO without a legal entity leaves members exposed. US regulators and courts have treated unwrapped DAOs as unincorporated associations or general partnerships, most visibly in the CFTC's case against Ooki DAO, which means members can face personal liability for the DAO's actions. A wrapper gives the DAO a legal person that can sign contracts, pay taxes and hold off-chain assets.

| Wrapper | What it is | Often chosen when |
|---|---|---|
| Wyoming DAO LLC | An LLC whose operating agreement can point to smart contract governance (2021 statute) | US members, for-profit activity, a clear membership |
| Wyoming DUNA | A decentralized unincorporated nonprofit association (2024 statute), aimed at large, open token-holder groups | Many anonymous or changing members, nonprofit purpose |
| Marshall Islands DAO LLC | A DAO-specific LLC under the Marshall Islands' 2022 DAO law, for-profit or nonprofit | Globally distributed members wanting a DAO-native statute |
| Cayman Islands foundation company | An entity with no shareholders, run by directors under rules that can reference token-holder votes | Protocol DAOs with a treasury and token issuer abroad |
| Tennessee or Utah DAO statutes | State laws passed in 2022 (Tennessee) and 2023 (Utah) recognizing DAO entities | Specific US-state fact patterns, on counsel's advice |

Each option has tax, reporting and member-disclosure consequences that change with your facts and with new legislation. Treat the table as a map for the first call with a lawyer who has formed DAO entities before, not as a recommendation. Forming a DAO across several jurisdictions, for example a Cayman foundation plus a US service company, is common for larger protocols and needs coordinated advice.

## The tooling stack for forming a DAO

Once the structure is clear, the technical side of how to form a DAO is mostly assembling proven components rather than writing new ones:

| Layer | Common choices | Notes |
|---|---|---|
| Treasury | Safe (formerly Gnosis Safe) | Multi-sig first; later owned by the timelock |
| On-chain voting | OpenZeppelin Governor + TimelockController | Audited, widely integrated, configurable quorum and delays |
| Off-chain voting | Snapshot | Gasless signaling; can be connected to a Safe for execution through an oracle module (UMA ended oSnap execution in December 2025) |
| Voting front end | Cactus (formerly Tally) or a custom interface | Check that any hosted tool is maintained before you depend on it |
| Full framework | Aragon OSx | Plugin-based DAO framework if you prefer not to assemble parts |

Our default for protocol DAOs is Governor plus timelock plus Safe, with Snapshot for temperature checks. Smaller groups such as investment clubs or grant committees often do well with a Safe and Snapshot alone, and add on-chain voting only when the DAO grows. To see how these parts behave once connected, follow [one proposal from submission to execution](/blogs/dao-governance-platform-architecture).

## Timeline for forming a DAO

| Phase | Typical duration |
|---|---|
| Purpose, scope and legal structure with counsel | 3–6 weeks |
| Token and governance design, specification | 2–4 weeks |
| Contract development and testing | 3–6 weeks |
| Audit and fixes | 3–6 weeks |
| Testnet rehearsal, launch, guardian period | 6–12 months of staged handover |

Legal work and design can overlap, but deployment should wait for the entity. If a token sale or airdrop is involved, add time for securities analysis.

## Mistakes we see when teams work out how to form a DAO

- **Token first, entity later.** Retrofitting a wrapper after distribution is slower and riskier than doing it first.
- **Quorum based on total supply instead of active supply.** Large treasury and team balances that never vote make quorum unreachable.
- **No delegation plan.** If holders do not delegate, voting power stays dormant. Recruit delegates before launch.
- **Admin keys that never go away.** A guardian multi-sig is sensible early on; one with no published sunset undermines the whole point.
- **Everything on-chain.** Binding votes for every operational choice slow the DAO down. Keep on-chain governance for treasury moves and upgrades.

If you want help with how to form a DAO end to end, our team works alongside your legal counsel on structure, token design and contracts; see how we approach [DAO governance design](/process/dao-governance-design). For the background on how governance works day to day, read [how DAOs work](/listicles/how-daos-work), and if a token launch is part of the plan, see [how to launch a token](/howto/how-to-launch-a-token).

## FAQ

### How to form a DAO in the US?

Most US groups choose a Wyoming DAO LLC or, for large open communities, a Wyoming DUNA; Tennessee and Utah also have DAO statutes. Work with counsel to pick the structure, file the entity, and write an operating agreement that references your smart contracts before you deploy a token.

### How much does forming a DAO cost?

The legal entity itself is a small part of the budget. Contracts, audit and interface make up most of it; the cost table above gives the ranges. Ongoing costs include registered agent fees, accounting, and the time of the people who run governance.

### Can I learn how to form a DAO without writing code?

Yes. Frameworks such as Aragon OSx, and a Safe combined with Snapshot, let a group create a working DAO without custom contracts. Custom code becomes necessary when the DAO controls a protocol with its own upgrade and parameter logic.

### Is forming a DAO the same as launching a token?

No. A DAO can govern with membership NFTs, a multi-sig or one-member-one-vote, and many tokens have no DAO behind them. Forming a DAO is about decision rights and legal structure; the token is one possible voting mechanism.
