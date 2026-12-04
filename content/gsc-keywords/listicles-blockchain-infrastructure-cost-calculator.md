---
path: /listicles/blockchain-infrastructure-cost-calculator
keywords: blockchain infrastructure costs
title: Blockchain Infrastructure Costs: Monthly Calculator
description: Blockchain infrastructure costs by component and stage: RPC vs self-hosted nodes, indexing, storage, monitoring, key management, audits and L2 gas.
label: Infrastructure cost breakdown
---

## What blockchain infrastructure costs include

Blockchain infrastructure costs are everything you pay each month to keep a deployed blockchain product running: access to the chain, data indexing, storage, monitoring, key management, gas, and the extra environments you test in. The calculator tables above price three complete deployments. This section breaks the same costs down by component, so you can price a stack that does not match any of the three.

All figures below are typical ranges we see on client projects, not quotes. Vendor pricing changes often, so confirm current plans before you budget. Salaries and one-time development cost are excluded; see our [blockchain development cost guide](/cost/blockchain-development-cost) for those.

## Node access: RPC providers vs self-hosted nodes

Node access is the first line in most blockchain infrastructure costs, and the biggest decision is whether to rent it or run it.

| Option | Typical monthly cost | When it fits |
|---|---|---|
| RPC provider, free tier | $0 | Prototypes, testnets, low-traffic internal tools |
| RPC provider, paid plan | Roughly $50 to $1,000 | Most production dApps; add a second provider as fallback |
| RPC provider, enterprise plan | Custom quote | High request volume, SLAs, dedicated nodes |
| Self-hosted full node (cloud) | Typically a few hundred dollars per node | Data privacy, high read volume, no rate limits |
| Self-hosted archive node | Typically higher; several terabytes of fast storage | Historical state queries, analytics, tracing |

Self-hosting looks cheaper on paper, but the server is the smaller part of the bill. A production setup needs at least two nodes for redundancy, client upgrades before every network fork, disk growth monitoring and someone on call. Unless you have that DevOps capacity already, paid RPC plus a fallback provider is usually the lower total cost.

## Indexing, storage and monitoring

**Indexing.** Any app that shows history (balances over time, past orders, dashboards) needs an indexer. A hosted subgraph or indexer service typically runs from a free tier to a few hundred dollars a month at moderate volume. Self-hosting an indexer adds a database server, often $100 to $500 a month on its own.

**Storage.** On-chain storage is the expensive kind, so files and metadata go off-chain. IPFS pinning services and Arweave are typical for NFT and document data; most projects spend tens of dollars a month here, more for media-heavy apps. Back-end databases and backups are ordinary cloud costs.

**Monitoring.** Transaction monitoring and alerting (Tenderly or similar) ranges from a free tier to several hundred dollars a month, plus standard logging and metrics. This is the line teams cut first and regret first: blockchain infrastructure costs for monitoring are small next to the cost of finding an exploit from a user's tweet.

## Key management: HSM, MPC and multisig

Key management is where blockchain infrastructure costs vary most between project types.

- **Multisig (Safe) for admin keys:** no license cost; you pay gas to deploy and use it, plus hardware wallets for each signer.
- **Cloud HSM:** AWS CloudHSM is priced per HSM per hour, which works out to roughly $1,000 to $1,200 a month per HSM depending on region. Production needs at least two for redundancy.
- **MPC wallet providers:** typically priced on annual contracts that depend on volume and features; get quotes from more than one provider.

A DeFi protocol with Safe-controlled admin roles can run with almost no key-management cost. An exchange, custodian or payment processor holding customer funds cannot, and HSM or MPC is often its single largest monthly line. Our [multisig vs hardware vs MPC wallet comparison](/comparison/multisig-vs-hardware-vs-mpc-wallet) explains which model fits which risk.

## Gas, audits and environments

**L2 gas.** Since the Dencun upgrade (EIP-4844) cut data costs for rollups, a typical L2 transaction costs well under a cent to a few cents. Gas becomes a real budget line only if your app sponsors transactions for users or runs high-frequency operations such as keepers and oracle updates. Model it as transactions per month times average cost, with a buffer for spikes; our guide on [how to calculate blockchain gas costs](/listicles/how-to-calculate-blockchain-gas-costs) walks through the math.

**Audits.** Audits are a one-time cost per release rather than monthly, but treat them as part of blockchain infrastructure costs when you plan the year. A simple token audit typically costs low five figures; a complex DeFi protocol often costs six figures. Each major upgrade needs a new review, and many teams add a bug bounty on top.

**Environments.** Production is not your only environment. Development, staging and a public testnet deployment each need RPC, indexing and monitoring. Staging typically adds 20% to 50% on top of production infrastructure, less if it runs on free tiers.

## Blockchain infrastructure costs by stage

The table below gives typical monthly blockchain infrastructure costs by project stage, excluding salaries, one-time development and audits.

| Stage | What is running | Typical monthly range |
|---|---|---|
| Prototype | Local chain, free RPC tier, free tools | $0 to $100 |
| Testnet beta | Paid RPC starter plan, hosted indexer, basic monitoring | $100 to $500 |
| Mainnet launch (L2 dApp) | Two RPC providers, indexer, monitoring, front-end hosting, gas | $500 to $3,000 |
| Scaling product | Higher RPC tiers or own nodes, multiple environments, on-call tooling | $3,000 to $15,000 |
| Exchange, custody or payments | HSM or MPC, compliance APIs, high-availability cluster | $10,000 and up |

Most teams overspend at the prototype stage, buying paid plans before there is traffic, and underspend at launch, skipping the fallback RPC and monitoring. Matching blockchain infrastructure costs to the stage you are actually in avoids both mistakes.

## How to cut blockchain infrastructure costs without adding risk

1. **Cache reads.** Most RPC volume is repeated reads; a cache or an indexer cuts request counts sharply.
2. **Use free tiers for non-production environments,** but keep staging on the same providers as production so you test the same behavior.
3. **Batch on-chain writes** where the product allows, to reduce gas.
4. **Right-size archive access.** Many apps need archive data only for a few queries; rent it from a provider instead of running an archive node.
5. **Review plans quarterly.** Usage changes after launch, and providers change their pricing.

Do not cut monitoring, the fallback RPC provider or key management to save money. Those are the items that keep an incident small. If you want a review of your current setup, [contact us](/contact) for a cost and architecture check.

## FAQ

### What are typical blockchain infrastructure costs for a startup dApp?

For an L2 dApp at launch, typical blockchain infrastructure costs are about $500 to $3,000 a month, plus gas if you sponsor user transactions. Audits and salaries are separate.

### Is it cheaper to run my own blockchain node?

Usually not for a single app. The server is affordable, but redundancy, upgrades and on-call time make self-hosting more expensive than a paid RPC plan until request volume or privacy needs are high.

### Why do exchanges have such high infrastructure costs?

Because they hold customer keys and must meet compliance requirements. HSM or MPC custody, AML screening and KYC services are large monthly lines that a typical dApp does not have.
