# Research report: crypto exchange custody architecture

## Brief

One blog supporting /services/crypto-exchange-cold-storage, /services/hardware-wallet-integration and /services/crypto-exchange-institutional-features. Defensive architecture only; not a generic hot-vs-cold article.

## Keywords

No volume, difficulty or CPC data: Ubersuggest was not signed in and no other keyword tool was available. Priorities below are editorial judgement from SERP results, not measured data.

- Primary: crypto exchange custody architecture (not targeted by any page on the site; the cold storage service owns "crypto exchange cold storage").
- Secondary: exchange hot warm cold wallet architecture; crypto exchange wallet segregation; exchange withdrawal controls / risk engine; hot wallet replenishment; crypto custody reconciliation; HSM vs MPC vs multisig custody; institutional crypto custody requirements; segregation of customer crypto assets (NYDFS).
- Left to other pages: "multisig vs MPC" (/comparison/multisig-vs-hardware-vs-mpc-wallet), "hardware wallet integration" (service), "institutional crypto exchange" (/blogs/institutional-crypto-exchange-architecture).

## SERP competitors (searches 21 Dec 2026)

- Vendors: Elliptic, Fireblocks buyer's guide, BitMEX, Cobo, Safeheron (exchange wallet infrastructure), Liminal (automated refill), HollaEx (threshold settings), Gate wiki. Product-led; tier percentages differ between vendors and are unsourced.
- Development shops: DappFort (crypto-exchange-custody-architecture post), Nadcab. Generic hot-vs-cold lists with little on withdrawal policy or reconciliation.
- Research and security: Trail of Bits (safer cold storage, 2025), CertiK commentary urging hard dollar caps on hot wallets, WEIS 2016 optimal online-reserve paper, NYDFS 2025 custody guidance and law-firm summaries.
- Gap: few pages treat custody as one operating system (tiers, flows between them, withdrawal decision vs signing, ledger-to-chain reconciliation, separation of duties) or state that each signing technology shifts trust rather than removing it.

## Site audit

- Cold storage service: manual cold withdrawal procedure, ceremony, audits, emergency access. Blog links to it for procedures rather than repeating them.
- Hardware wallet integration (content page): clear signing, derivation paths, exchange use.
- Institutional features: FIX, sub-accounts, margin; already linked to the institutional architecture blog.
- Overlaps avoided: institutional exchange architecture blog (off-exchange settlement), wallet security testing checklist, multisig/MPC comparison, key management process page, seedless wallet blog, payment reconciliation blog.
- No hot-wallet architecture page exists.

## Angle

Custody as an operating system: tier roles and sizing, one-way flows, ownership segregation, signing technologies as trust models, key lifecycle, deposits and sweeps, withdrawal decision separated from signing, replenishment, reconciliation, separation of duties, monitoring and response, continuity, institutional evidence, testing.
