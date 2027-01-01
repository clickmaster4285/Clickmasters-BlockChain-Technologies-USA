<!--
PAGE METADATA (for implementation — not visible copy)
Page type: service page (/services/defi-bridge-security-advanced). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md.
Primary keyword: cross-chain bridge security. Secondary: bridge security review, cross-chain bridge security audit, DeFi bridge security, blockchain bridge security, bridge hacks 2026, bridge rate limits, DVN configuration.
Not targeted (owned elsewhere): cross-chain bridge architecture, how bridges work (/process/cross-chain-bridge-architecture); how to implement a cross-chain bridge (/howto/how-to-implement-cross-chain-bridge); bridge risk scoring for yield vaults (/blogs/cross-chain-yield-aggregator-architecture); smart contract audit process (/process/smart-contract-audit-process).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, free strategy call). Audit wording per the 17 Dec 2026 decision: we review other teams' code; an independent audit is recommended for code we write and is priced by the audit firm. No bridge clients named, no price published (none exists on the site for this service).
Incident facts checked 31 December 2026.
-->

# Cross-Chain Bridge Security: Reviews for DeFi Bridges and Integrations

**Cross-chain bridge security depends on more than contract code. In 2026 the largest bridge losses came from verifier settings, server infrastructure and signing keys, in systems whose contracts worked as written. We review bridges and bridge integrations built by other teams, and we build the limits, monitoring and pause controls that keep one failure from draining everything.**

**[Book a Free Strategy Call](/contact)** · [See what a review covers](#review-scope)

- Building blockchain systems since 2022
- 1,000+ projects delivered
- You keep the code, the keys and every finding

> - **Who this is for:** DeFi teams that run a bridge, issue a token on several chains, or accept bridged assets as collateral.
> - **The short version:** most teams should use an established bridge and spend their effort on configuring it. The settings are yours to get right, and the 2026 incidents show what happens when they are left at a default.
> - **What to expect from us:** a written list of what can go wrong, how much each failure could cost, and the fixes in order of importance.

---

## Cross-Chain Bridge Security in 2026: What the Numbers Show

Bridge losses fell sharply after 2022 and then returned. [DefiLlama's hacks dataset](https://defillama.com/hacks), read on 31 December 2026, flags 117 bridge incidents since 2021 with about $3.7 billion taken before any recoveries.

| Year | Bridge incidents | Amount taken |
|---|---|---|
| 2021 | 12 | about $656 million |
| 2022 | 14 | about $1.9 billion |
| 2023 | 7 | about $301 million |
| 2024 | 7 | about $37 million |
| 2025 | 11 | about $38 million |
| 2026 | 66 | about $797 million |

Two incidents make up most of the 2026 figure: Kelp DAO in April and the Liquid Network in September. The count also rose because many small bridges were hit, and because trackers now record small incidents more completely. These figures are DefiLlama's classification, and other trackers count differently.

## What the 2026 Bridge Hacks Had in Common

| Incident | Loss | What failed | What would have limited it |
|---|---|---|---|
| **Kelp DAO**, 18 April | 116,500 rsETH, about $292 million | One verifier approved a message for a transfer that never happened | A second independent verifier and an outflow limit |
| **Liquid Network**, 6 September | about 3,996 BTC, about $320 million, of which 3,400 BTC was returned | A software bug let unbacked L-BTC be created, and the peg paid it out | A supply check before release and a limit on large peg-outs |
| **AFX Trade**, 22 July | $24.15 million in USDC | Five of seven validator keys were taken | Keys on separate systems and a delay on large withdrawals |
| **Verus-Ethereum bridge**, May and July | about $11.6 million, then about $7.5 million | Forged payloads were accepted without matching amounts across chains | A supply check, and a full fix after the first incident |
| **Across**, 17 July | about $4.5 million of the relayer's own capital | Forged deposits from one origin chain were filled | Per-origin limits, which is how it was stopped |

Sources: [LayerZero Labs' incident report](https://layerzero.network/blog/layerzero-labs-kelpdao-incident-report) and [Halborn](https://halborn.com/blog/post/explained-the-kelp-dao-hack-april-2026) for Kelp DAO, [Halborn](https://www.halborn.com/blog/post/explained-the-afxbridge-hack-july-2026) for AFX, and DefiLlama's entries plus news reports for the others. The Liquid root cause is as reported by the press, not from a statement we could read ourselves.

Three patterns matter more than any single bug:

- **The weak point was below the contracts.** In the Kelp DAO case nobody stole a signing key or broke the protocol. LayerZero Labs reports that an attacker tricked one of its developers on 6 March, reached its internal RPC nodes, and then knocked out an outside provider so the verifier read only the poisoned nodes.
- **A correct bridge can pay out on a wrong balance.** Liquid's keys were not compromised. The peg released real bitcoin for tokens that should never have existed. A bridge inherits every accounting bug of the chain it trusts.
- **Limits decide the size of the loss.** Kelp's contracts were paused 46 minutes after the drain, and [two more attempts of 40,000 rsETH each then failed](https://www.coindesk.com/tech/2026/04/19/2026-s-biggest-crypto-exploit-kelp-dao-hit-for-usd292-million-with-wrapped-ether-stranded-across-20-chains). An outflow limit would have acted in the first minute.

After the incident, LayerZero Labs [said it had made a mistake](https://layerzero.network/blog/an-overdue-apology) by letting its verifier act alone on high-value transfers. Its verifier no longer serves single-verifier setups, and it advises application owners to pin their own settings.

## The 2022 Bridge Hacks, With the Details Right

The four best-known bridge hacks took about $1.24 billion between them. They are often retold with errors, so here is what the post-incident analyses say.

| Incident | Loss | What happened |
|---|---|---|
| **Ronin**, March 2022 | 173,600 ETH and 25.5 million USDC, about $624 million | The bridge needed five of nine validator signatures. The attacker took four Sky Mavis validators and got the fifth through an Axie DAO permission granted in November 2021 and never revoked. [Nobody noticed for six days](https://www.halborn.com/blog/post/explained-the-ronin-hack-march-2022). |
| **Wormhole**, February 2022 | 120,000 wETH, about $326 million | The Solana program used a deprecated function that did not check a system account. A fake account passed [signature verification](https://www.halborn.com/blog/post/explained-the-wormhole-hack-february-2022). |
| **Nomad**, August 2022 | over $190 million | A June upgrade marked the empty root as trusted, so unproven messages passed. [Hundreds of people copied the first transaction](https://www.halborn.com/blog/post/the-nomad-bridge-hack-a-deeper-dive). |
| **Harmony Horizon**, June 2022 | about $100 million | Two of five keys were enough. [Both were decrypted and stolen](https://www.halborn.com/blog/post/explained-the-harmony-horizon-bridge-hack). |

The Ronin case shows why a signer count is a weak measure. Five of nine sounds safe, yet one company controlled enough of the nine. What matters is how many separate organizations, systems and people an attacker must defeat.

Ronin also shows that limits work. When a 2024 upgrade left a vote threshold at zero, the bridge's per-transaction cap [held the loss to about $12 million](https://www.halborn.com/blog/post/explained-the-ronin-network-hack-august-2024), and the funds came back.

## What a Bridge Security Review Covers {#review-scope}

Many bridge audits read only the contracts. An [academic study of 31 bridge attacks](https://arxiv.org/html/2312.12573v1) sorted the causes into permission, logic, event and front-end issues, and only one of those four is purely a contract bug. Our bridge security review covers eight layers, and you can order any of them alone.

| Layer | What we check | Typical finding |
|---|---|---|
| **Message verification** | Origin, destination, nonce and replay checks; proof and signature handling | A message accepted from an unexpected sender or chain |
| **Verifier set** | How many independent parties must agree, and who they are | One verifier, or several run by one company |
| **Infrastructure under the verifiers** | RPC sources, failover rules, build and deploy pipeline | Failover that drops to a single data source |
| **Keys and signers** | Storage, separation, rotation, old permissions | Access granted for a short task and never removed |
| **Upgrades and admin roles** | Who can upgrade, change verifiers or lift limits, and how fast | An upgrade path with no delay and no second approval |
| **Asset accounting** | Whether tokens released can ever exceed tokens locked or burned | No check of total supply across chains |
| **Limits and pause** | Outflow caps, delays on large transfers, who can pause | A pause that needs more signers than can be reached at night |
| **Monitoring and response** | Alerts, on-call duty, a written runbook, a practiced drill | Alerts that reach a chat channel nobody watches |

Relayers, verifier software and server setups are included when you can give us access. Where a part belongs to a third party, we record what you are trusting and what you cannot verify.

## Bridge Integration Security: LayerZero, CCIP, Wormhole and CCTP

Most teams do not run a bridge. They issue a token over one or accept assets that arrived through one. The protocol's own team secures its contracts, and your settings remain your job. These are the settings we check first, each taken from the protocol's current documentation.

| Protocol | Settings that are yours | What the documentation says |
|---|---|---|
| **LayerZero** | Verifiers (DVNs), block confirmations, send and receive libraries for every pathway | Fewer than two effective verifiers means one compromise can forge a message. Set every pathway on both sides, and [replace test values before mainnet](https://docs.layerzero.network/v2/concepts/modular-security/production-dvn-configuration). |
| **Chainlink CCIP** | Rate limits on each token pool, by remote chain and direction | Limits are buckets with a capacity and a refill rate. Inbound limits should sit [5–10% above the matching outbound limit](https://docs.chain.link/ccip/concepts/rate-limit-management/overview). |
| **Wormhole** | Which transfers you accept and how you react to delayed ones | 13 of 19 Guardians must sign. The Governor delays suspicious transfers, and the Global Accountant [blocks transfers that would break the supply total](https://wormhole.com/docs/protocol/security/). |
| **Circle CCTP** | Standard or Fast Transfer, and how you treat each | Fast attestations arrive in seconds, before finality. Standard attestations [wait for hard finality](https://developers.circle.com/cctp). |

For LayerZero applications, we read the live configuration from the chain for every pathway and compare it with what the team believes is set. Differences between the two are common after a new chain is added.

If bridged assets back a loan or a vault, we also check what your protocol does when a bridge pauses or a wrapped token loses its backing. Our guide to [cross-chain yield aggregator architecture](/blogs/cross-chain-yield-aggregator-architecture) covers that scoring in detail.

## Rate Limits, Pauses and Monitoring: Sizing the Worst Case

We do not publish fixed thresholds, because a number that suits one bridge is wrong for the next. We size controls from one question: how much can leave before a person can act?

1. **Measure normal flow.** Take daily and hourly outflow for each asset and route over recent months.
2. **Set the loss you can survive.** Choose an amount the treasury or an insurance fund could replace.
3. **Set the cap between the two.** The hourly cap should pass normal peaks and stay below the survivable loss.
4. **Delay the largest transfers.** A delay on unusual amounts gives monitoring time to work.
5. **Make pausing easy and unpausing hard.** One trusted party should be able to stop outflows. Restarting should need several.
6. **Test it.** Run a drill with a test transfer that should trip the limit, and time the response.

Limits have a cost: a large honest transfer may wait. We write that trade-off into the design so users are told before it happens to them. For response planning, the [SEAL incident management framework](https://frameworks.securityalliance.org/incident-management/overview) is a sound public baseline.

## What You Receive

- **A threat model** listing each party the bridge trusts and what that party could do alone.
- **A configuration inventory** of every pathway: verifiers, confirmations, limits, owners and key holders, read from the chain.
- **Findings with severity,** each with the failure it could cause, a suggested fix and a test that proves the fix.
- **A worst-case loss estimate** per asset and route, before and after the proposed limits.
- **A runbook and one drill** covering pause, communication and recovery steps.
- **A re-check of your fixes,** with the status of each finding recorded.

A review reduces risk and does not remove it. Our conclusions apply to the code version, settings and assumptions we were shown.

## How a Bridge Security Review Runs

| Stage | What happens | You receive |
|---|---|---|
| **1. Scope** | You share repositories, diagrams, deployed addresses and the role list | A fixed scope, price and schedule |
| **2. Map** | We trace every message and asset path and read the live settings | Threat model and configuration inventory |
| **3. Test** | Manual review, fork tests of forged and replayed messages, limit and pause tests | Draft findings, discussed as they appear |
| **4. Report** | Findings ranked, fixes proposed, loss estimates prepared | Written report and a walkthrough call |
| **5. Re-check** | We verify your fixes and run the drill | Final status of each finding |

The schedule depends on how many chains, contracts and off-chain parts are in scope, so we quote it after stage 1.

## Who Audits What

We review bridges and integrations written by other teams. We do not audit our own code.

When we build bridge contracts, limits or monitoring for you, we recommend an independent audit by a separate firm before real value moves. That audit is not included in our fee. The audit firm scopes and prices it, and we prepare the code and documents it needs. Our [smart contract audit process](/process/smart-contract-audit-process) guide explains how to prepare, and [DeFi development cost](/cost/defi-development-cost) shows where audits sit in a full budget.

## Should You Build a Bridge or Use an Existing One?

Use an existing one in most cases. Running a bridge means running verifiers, keys, monitoring and incident response for as long as it holds funds. Established protocols have teams for that work.

Using one does not hand over the risk. Kelp DAO used an established protocol, and the loss came through a setting. Build your own only when no existing protocol meets a firm requirement, such as a chain nobody supports or a rule about who may verify.

If you do build, start with [cross-chain bridge architecture](/process/cross-chain-bridge-architecture) for the trust models, then the guide to [implementing a cross-chain token bridge](/howto/how-to-implement-cross-chain-bridge).

## When We Are Not the Right Fit

- **You want a certificate that a bridge is safe.** No reviewer can honestly give one.
- **You want us to audit code we wrote.** That needs a separate firm.
- **You need funds traced or recovered after a theft.** Contact an incident response group and law enforcement first.
- **You cannot share the settings or the code.** A review of documents alone will miss the real problems.

## Frequently Asked Questions About Cross-Chain Bridge Security

### What is cross-chain bridge security?

It is the set of controls that stop a bridge from releasing assets it should not. It covers how messages are verified, who the verifiers are, how keys are held, who can upgrade the contracts, and what limits and alarms apply when something goes wrong.

### Why do cross-chain bridges get hacked so often?

A bridge holds a large pool of assets and releases them when a small group of verifiers says a deposit happened on another chain. An attacker who can forge that statement, by stealing keys, feeding false data or finding a bug, can take the pool.

### Is a single verifier ever enough?

Not for assets of real value. LayerZero's own documentation warns that fewer than two effective verifiers lets one compromise forge a message, and its team stopped serving single-verifier setups after the Kelp DAO loss.

### How is a bridge security review different from a smart contract audit?

A contract audit reads the code. A bridge review also covers the verifier set, the servers and data sources under it, the keys, the live settings on each chain, the limits and the response plan. Most 2026 losses began in those parts.

### We use an existing bridge. Do we still need a review?

Yes, a smaller one. The protocol secures its own contracts. You choose the verifiers, confirmations, limits and owners for your application, and you decide what happens when the bridge pauses.

### How much does a bridge security review cost?

We quote after scoping, because cost follows the number of chains, contracts and off-chain parts. A settings review of one integration is a small project. A full review of a custom bridge with its own verifiers is a large one.

### Can rate limits stop a bridge hack?

They do not stop the attack. They cap what it takes. Limits turned the 2024 Ronin incident into a loss of about $12 million that was returned, on a bridge that had lost about $624 million two years earlier.

## Related Services and Guides

- [Cross-chain bridge architecture](/process/cross-chain-bridge-architecture): trust models and how bridges verify messages.
- [Cross-chain yield aggregator architecture](/blogs/cross-chain-yield-aggregator-architecture): bridge risk scoring for vaults.
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance): signers, thresholds and timelocks.
- [Multisig vs hardware vs MPC wallets](/comparison/multisig-vs-hardware-vs-mpc-wallet): choosing how verifier and admin keys are held.
- [DeFi development company](/services/defi-development-company): protocols built with these controls from the start.
- [Blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning): runbooks and recovery drills.
- [DeFi yield aggregator case study](/case-studies/case-study-defi-yield-aggregator): an illustrative case of a vault bug caught before launch.

## Plan Your Bridge Security Review

Tell us which bridge or protocol you use, which chains and assets are involved, and how much value crosses in a normal week. On a free call we will tell you which layers to review first and what you can check yourself today.

**[Book a Free Strategy Call](/contact)**
