# 06 — Fact-Check and Evidence

**Checked:** 5 December 2026. "Opened" = the source page was read on 5 December 2026. "Re-used" = verified on 4–5 December 2026 for `content/blockchain-engineering-seo/06` or `content/web3-digital-assets-seo/06`, wording unchanged. "Search" = confirmed only through search results.

## 1. Company claims on the page

| # | Claim | Verdict |
|---|---|---|
| 1 | Building blockchain systems since 2022; 1,000+ projects | **Approved by the user** |
| 2 | "We do not audit our own code for launch"; an independent firm audits | Site policy, published on the engineering pillar and /process; consistent with /process/smart-contract-audit-process ("An independent audit should be carried out by a party that did not write the code") |
| 3 | Code, repositories and admin keys owned by the client; "You own every document, test and configuration we produce" | Site policy on the engineering, startups and architecture pages ("Handoff: documents any team or auditor can use") |
| 4 | Four engagement steps (requirements discussion → scope and terms → assessment → findings review) | Published on /services/blockchain-consulting ("How an engagement works"); no durations added |
| 5 | 30-minute call with a solution architect | Same CTA as both live sibling pillars and the architecture page |
| 6 | "We design custody; we do not act as a custodian"; "We are not a CCSS auditor"; no legal advice; no SOC 2 reports | Negative scope statements (limit, not promise) |
| 7 | Every price | Copied from site pages (file 05 §3) |

**Removed from the earlier draft:** mutual NDA (rejected), "We never audit code we wrote" (re-worded to approved phrase), invented four-stage model with durations, `[CONFIRM]` sentences on auditor partners, opsec pricing and out-of-hours incident support, post-launch SLA price. No certifications, team size, clients, guarantees, audit counts or response-time SLAs appear.

## 2. Claims on the page

| # | Claim (as written) | Source | Date | Status | Conf. |
|---|---|---|---|---|---|
| 1 | H1 2026: $1.316B lost, 344 incidents; code vulnerabilities 204 incidents, $151.6M; wallet compromise $444.5M, 33 incidents; phishing $366.3M, 63 incidents | [CertiK Hack3d H1 2026](https://www.certik.com/blog/certik-hack3d-h1-2026-report) ($1,315,676,432; $444,531,691/33; $366,312,027/63; $151,591,472/204) | 6 Jul 2026 | Opened | High |
| 2 | "Wallet compromise and phishing together cost more than five times as much as code vulnerabilities" (FAQ) | Derived: ($444.5M + $366.3M) / $151.6M = 5.35 | — | Calculated | High |
| 3 | TRM: infrastructure/operational attacks ~15% of incidents, ~76% of value stolen (H1 2026) | [TRM Labs](https://www.trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) ("approximately 76% of all funds stolen, despite representing only about 15% of incidents"; 207 hacks, $972M) | 1 Jul 2026 (metadata) | Opened | High |
| 4 | Q3 2026: $1.28B across 255 incidents | [CertiK dashboard](https://www.certik.com/certik-report/dashboard) ("Data last updated Dec 4, 2026"; Q3 $1.28B, 255 incidents) | 4 Dec 2026 | Opened | High (live data; supersedes Cointelegraph's $1.26B/247) |
| 5 | Largest Q3 loss ~$387.5M from Bitget, "which Bitget said began with a flaw in a third-party security product" | [Cointelegraph](https://cointelegraph.com/news/bitget-hack-q3-industry-losses-1-26-billion) | 1 Oct 2026 | Re-used (web3 06 #7) | Med (secondary; cause attributed to Bitget) |
| 6 | 29 Oct 2026, ~$6.3B from Binance hot wallets across ~10 chains; Binance linked it to a DevOps engineer's compromised laptop; no evidence of leaked private key; Binance will cover losses; TRM Labs and Chainalysis attribute to TraderTraitor (North Korea) | [BleepingComputer](https://bleepingcomputer.com/news/security/binance-links-63-billion-crypto-theft-to-compromised-devops-laptop) (TRM "approximately USD 6.36 billion", "ten blockchains"; "Binance will cover all losses from the SAFU fund and the company's funds"; Chainalysis confirmed "with a high degree of confidence") | 30 Oct 2026 | Opened | High for the facts as reported; Binance has not attributed it itself (page says TRM and Chainalysis attributed) |
| 7 | October 2026 losses $3.72B after frozen and returned funds; 96 incidents (diagram) | CertiK dashboard (October adjusted $3.72B, 96 incidents) | 4 Dec 2026 | Opened | High (live data) |
| 8 | Drift, April 2026, ~$280M; approvals signed in advance | [The Block](https://www.theblock.co/post/396183/drift-280m-exploit-zachxbt-circle) (durable nonces; multisig approvals obtained in advance "likely through social engineering or transaction misrepresentation"; Drift ruled out a contract flaw) | 2 Apr 2026 | Opened | High. TRM gives ~$285M; page says "about $280 million" with The Block link |
| 9 | Kelp DAO, April 2026, ~$290M; bridge trusted one verifier | [LayerZero](https://layerzero.network/blog/kelpdao-incident-statement) ("On April 18, 2026, KelpDAO was exploited for approximately $290M"; "1-of-1 DVN setup"; RPC poisoning) | Apr 2026 | Opened | High (vendor statement; TRM says ~$292M) |
| 10 | "None of these were contract bugs" | Binance (service container access), Bitget (third-party product), Drift ("ruled out a smart contract flaw"), Kelp (LayerZero: protocol had no vulnerability; configuration + RPC) | — | Derived from rows 5–9 | Med–High |
| 11 | Immunefi: 93.9% of programs running 5+ years paid ≥1 critical; median critical payout $20,000; study of 593 programs Jan 2021–Feb 2026 | [Immunefi](https://immunefi.com/blog/research/nearly-every-long-running-bug-bounty-program-on-immunefi-has-found-a-critical-bug/) | 20 Apr 2026 | Opened | High |
| 12 | TimelockController "gives time for users of the controlled contract to exit before a potentially dangerous maintenance operation is applied" | [OpenZeppelin docs](https://docs.openzeppelin.com/contracts/5.x/api/governance) | living | Re-used (engineering 06 #2) | High |
| 13 | FinCEN 2019: hosted wallet providers are money transmitters; software-only suppliers that never accept or transmit value generally are not | [FinCEN FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models) | 9 May 2019 | Re-used (web3 06 #11) | High |
| 14 | CCSS v9.0 released December 2024; covers key generation, storage, use, compromise | [C4](https://cryptoconsortium.org/standards-2/); release notes "CCSS Updated to Version 9.0" (17 Dec 2024); Business Wire 18 Dec 2024 | Dec 2024 | Search | High |
| 15 | Defender: new sign-ups closed 30 Jun 2025; shutdown planned 1 Jul 2026 | [OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) | 2025 | Re-used (engineering 06 #13) | High |
| 16 | SEAL 911 "24/7 cryptocurrency incident response for the crypto ecosystem"; Safe Harbor "legal protection for whitehat rescues during active exploits" | [Security Alliance](https://securityalliance.org/) (site shows "Legal protection…", capitalized) | living | Opened | High |
| 17 | NYDFS 23 NYCRR 500: notice no later than 72 hours after determining a cybersecurity incident occurred | [NYDFS submissions/notifications](https://www.dfs.ny.gov/cybersecurity/submissions-notifications); [23 NYCRR 500.17 (Cornell LII)](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-500.17) | living; 2nd amendment Nov 2023 | Search | High. Diagram's "Nov 2023 amended" refers to the second amendment (effective 1 Nov 2023, law-firm alerts Nov 2023) |
| 18 | GENIUS Act signed 18 Jul 2025, takes effect 18 Jan 2027 | [Gibson Dunn](https://www.gibsondunn.com/the-genius-act-occ-finalizes-its-payment-stablecoin-framework/) | 9 Nov 2026 | Re-used (web3 06 #16) | High |
| 19 | MiCA transitional period ended 1 Jul 2026; unauthorized providers must stop onboarding EU clients and wind down | [ESMA public statement](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf) | 23 Jun 2026 | Re-used (web3 06 #20) | High |
| 20 | DORA applies from 17 Jan 2025 and covers crypto-asset service providers | [European Commission](https://finance.ec.europa.eu/news/digital-finance-2024-12-19_en) ("DORA from 17 January 2025"); covered-entity list incl. CASPs (law-firm summaries) | 19 Dec 2024 | Search | High |
| 21 | Only a licensed CPA firm can issue a SOC 2 report | AICPA attestation standards (SOC 2 is an AICPA attestation by CPAs) | — | General knowledge | High |
| 22 | Child-page summaries (audit stages; consulting deliverables "feasibility brief", "risk register"; solutions hub "when a conventional database would serve you better"; technologies hub platforms; hire models) | Child pages' own copy (`data/content-pages/*.json`) | 5 Dec 2026 | Internal | — |

## 3. Considered and not used

- **CertiK "record $9.2 billion" by end of October 2026** (ForkLog, PrimeXBT, RootData): gross figure before ~$3B frozen/returned; secondary sources; not shown on the dashboard. Replaced with the dashboard's adjusted October figure. Year-to-date sum of the dashboard's monthly adjusted figures (~$6.18B) is our own arithmetic, not a CertiK total, so not used.
- **Binance mechanism details** (EIP-7702 sweeper contract per TRM; multi-stage campaign; internal AI tool): reported by secondary sources only.
- **Bybit, Feb 2025** (~$1.5B, Safe{Wallet} developer machine; BleepingComputer, Mar 2025): accurate, but already the lead example on the architecture child; dropped to avoid duplication.
- Chainalysis 2025 total (>$3.4B): used on siblings; not needed here.
- Sherlock audit pricing reference: market context only (file 02 §4); the page uses site cost guides.
- DORA initial-notification timing (4 h / 24 h): from one law-firm summary; not used.
- Competitor statistics (ScienceSoft "70+ countries", awards): about competitors.

## 4. Claims to avoid

"Guaranteed secure", "audit-proof", "certified compliant", "24/7 incident response" (no such offer), "we audit every contract we deploy", named audit partners, any response-time SLA, "zero critical findings".
