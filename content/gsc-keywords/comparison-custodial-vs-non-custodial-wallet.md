---
path: /comparison/custodial-vs-non-custodial-wallet
keywords: custodial vs non-custodial wallets for exchanges | non custodial vs custodial wallet
title: Custodial vs Non-Custodial Wallet: Business Guide
description: Custodial vs non-custodial wallets for businesses and exchanges: liability, hot/warm/cold design, proof of reserves, licensing and a decision table.
label: Wallet custody models in depth
---

## Non custodial vs custodial wallet: who carries the liability

Most comparisons frame the non custodial vs custodial wallet choice around who holds the keys. For a business, the sharper question is who carries the liability when something goes wrong. With a custodial wallet, your company holds customer assets, so a hack, an insider theft or a lost key is your loss to cover, and regulators treat you as a financial intermediary. With a non-custodial wallet, the user holds the keys; your company ships software, and the user bears the risk of losing their seed phrase or signing a malicious transaction.

That liability split decides your insurance needs, your compliance program, your support model and your engineering budget long before it decides the user interface.

## Custodial vs non-custodial wallets for exchanges

Custodial vs non-custodial wallets for exchanges is less a choice than a split by exchange type. A centralized exchange is custodial by nature: it holds deposits, keeps an internal ledger and matches orders off-chain. A decentralized exchange is non-custodial: users trade from their own wallets against smart contracts. What matters for a centralized exchange is how it structures custody internally.

| Wallet tier | Typical share of assets | How it signs | Purpose |
|---|---|---|---|
| Hot | Small share, sized to daily withdrawals | Automated MPC or HSM signing with limits | Instant withdrawals |
| Warm | Buffer to refill the hot wallet | Semi-automated, with human approval | Rebalancing during the day |
| Cold | The large majority | Offline keys or shares, multi-party approval | Long-term reserves |

The exact percentages vary by exchange and asset liquidity, but the principle is constant: the less often a key signs, the further it should be from the internet.

Three further requirements shape custodial vs non-custodial wallets for exchanges:

- **Proof of reserves.** Since the FTX collapse, customers and some regulators expect exchanges to show that on-chain holdings cover customer balances. A credible proof combines on-chain evidence of assets with a Merkle-tree commitment of customer liabilities that each user can check, ideally reviewed by an independent firm. A reserves-only snapshot that ignores liabilities proves little.
- **Licensing.** In the US, custodial exchanges generally register as money services businesses with FinCEN and need state money transmitter licenses, plus a BitLicense to serve New York. In the EU, MiCA requires authorization as a crypto-asset service provider, with segregation of client assets.
- **Segregation and reconciliation.** Customer assets should be kept apart from company funds and reconciled daily against the internal ledger.

Some exchanges now offer both models: a custodial account for fiat trading and a non-custodial wallet in the same app for on-chain use. That hybrid doubles the security surface, so plan for two separate key-management systems.

## Non custodial vs custodial wallet by business type

The right non custodial vs custodial wallet answer depends on what the business does. This is the mapping we use in discovery:

| Business | Usual model | Why |
|---|---|---|
| Centralized exchange or broker | Custodial | Order matching and fiat rails require holding assets |
| Crypto neobank or payment app | Custodial or embedded MPC | Users expect password recovery and support |
| Merchant payment gateway | Custodial settlement, often short-lived | Funds are swept to the merchant or converted to fiat |
| DeFi front end or DEX | Non-custodial | Holding funds would change the regulatory profile |
| NFT marketplace | Non-custodial, with embedded wallets for new users | Collectors expect to own assets |
| Web3 game | Embedded non-custodial wallet | Gamers will not manage seed phrases |
| Company treasury | Self-custody with multisig or MPC | The company is both the user and the custodian |

## What your team runs under each model

The non custodial vs custodial wallet decision also determines what your operations team does every day.

- **Custodial:** key ceremonies, signer rotation, withdrawal approval queues, transaction monitoring, sanctions screening, travel-rule messaging, reserve reconciliation, incident response for hacks, and a customer support desk for account recovery.
- **Non-custodial:** wallet app releases, chain and token integrations, RPC reliability, phishing and malicious-approval warnings, and user education. You cannot recover a lost seed phrase, so support is mostly about prevention.

Custodial operations need around-the-clock staffing from day one. Non-custodial operations are lighter, but a bug in transaction signing or address display can still cost users money, and your reputation with it.

## Choosing a non custodial vs custodial wallet: six questions

1. Must users be able to recover their account without a seed phrase?
2. Do you need fiat deposits and withdrawals inside the product?
3. Can you fund a compliance program and the licenses your jurisdictions require?
4. Would a single breach of your systems put customer assets at risk, and is that acceptable?
5. Do your users already use self-custody wallets?
6. Will investors or partners require insurance or audited custody?

If questions 1 to 3 are mostly "yes", custodial fits. If 4 is "no" and 5 is "yes", non-custodial fits. Mixed answers usually point to an embedded MPC wallet whose custody classification you confirm with counsel.

For exchange builds, see our [crypto exchange cold storage](/service/crypto-exchange-cold-storage) service and [crypto exchange development](/service/crypto-exchange-development). For signing models, read [multisig vs hardware vs MPC wallet](/comparison/multisig-vs-hardware-vs-mpc-wallet). Our [crypto wallet development](/service/crypto-wallet-development) team builds both custodial and self-custody products.

## FAQ

### Which is safer, a non custodial vs custodial wallet?

Neither is safer in every case. A custodial wallet run by a well-secured, regulated firm protects users from their own mistakes but exposes them to the firm's failure. A non-custodial wallet removes the firm's risk but makes the user responsible for keys and signing.

### Are custodial vs non-custodial wallets for exchanges regulated differently?

Yes. Custodial exchanges are usually licensed financial intermediaries with AML, custody and reporting duties. Non-custodial exchanges and wallet software are regulated more lightly in most places, though rules for front ends and token listings are still developing.

### Can one app offer a non custodial vs custodial wallet choice to users?

Yes, and several exchanges do. Keep the two systems separate in code, key management and legal terms, and make it obvious to users which mode they are in.

### Is an MPC wallet a non custodial vs custodial wallet?

It can be either. If the user controls enough key shares to sign without the provider, it is usually treated as non-custodial. If the provider can move funds on its own, it is custodial.

### Does a business wallet need to be custodial?

No. A company holding its own funds in a multisig or MPC wallet is self-custodying. Custody rules apply when you hold assets on behalf of others.
