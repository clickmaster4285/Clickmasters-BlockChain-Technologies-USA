# Fact check and evidence: cross-chain bridge security page

Checked 31 December 2026. "Read" means the full page was fetched and read in this session.

| Claim on the page | Source | How checked | Confidence |
|---|---|---|---|
| 117 bridge incidents since 2021, about $3.7 billion; yearly counts and totals (2021: 12 / $656M; 2022: 14 / $1,906M; 2023: 7 / $301M; 2024: 7 / $37M; 2025: 11 / $38M; 2026: 66 / $797M) | https://api.llama.fi/hacks (the data behind defillama.com/hacks) | Downloaded and summed entries with `bridgeHack: true` | Medium: DefiLlama's classification; gross amounts before recoveries |
| Kelp DAO: 18 April 2026, 116,500 rsETH, about $292 million | LayerZero Labs incident report (20 May 2026); CoinDesk | Read | High |
| Kelp DAO mechanism: developer socially engineered on 6 March; internal RPC nodes poisoned; outside provider knocked out so the verifier read two compromised nodes | LayerZero Labs incident report; Halborn | Read | High |
| No signing key was stolen | Halborn ("didn't attempt to compromise the verifier") | Read | Medium-High: the LayerZero report does not say it in those words |
| Paused 46 minutes later; two further attempts of 40,000 rsETH each reverted | CoinDesk, 18–19 April 2026 | Read | High |
| LayerZero admitted a mistake; its verifier no longer serves single-verifier setups; owners advised to pin settings | layerzero.network/blog/an-overdue-apology (8 May 2026) | Read | High |
| Liquid Network: 6 September 2026, about 3,996 BTC (about $320 million) released for unbacked L-BTC; keys not compromised; 3,400 BTC returned 7 September | crypto.news (8 Sep 2026); Crypto Briefing via TradingView | Read | Medium: press only. No Blockstream statement could be read; the page says so |
| AFX Trade: 22 July 2026, $24.15 million USDC, five of seven validator keys | Halborn | Read | Medium-High. A press account (Cryptonomist) describes payloads pushed to validators and no key theft; the page follows Halborn |
| Verus-Ethereum bridge: about $11.6 million (May) and about $7.5 million (July); amounts not matched across chains | DefiLlama entries | Dataset descriptions only | Medium |
| Across: 17 July 2026, about $4.5 million of the relayer's own capital; origin chain disabled | DefiLlama entry | Dataset description only | Medium |
| Ronin 2022: 173,600 ETH and 25.5 million USDC, about $624 million; five of nine; four Sky Mavis validators plus Axie DAO via a November 2021 allowlist; unnoticed six days | Halborn (30 Mar 2022) | Read. Sky Mavis's own post now returns 404 | High |
| Wormhole 2022: 120,000 wETH, about $326 million; deprecated function, fake system account | Halborn | Read | High |
| Nomad 2022: over $190 million; June upgrade; empty root trusted; many copied transactions (1,175 withdrawals) | Halborn | Read | High |
| Harmony 2022: about $100 million; two of five keys | Halborn | Read | High |
| The four total about $1.24 billion | Sum of the above | Arithmetic | High |
| Ronin 2024: about $12 million, vote threshold left at zero by a skipped initializer; capped by the per-transaction limit; returned | Halborn (8 Aug 2024) | Read | High |
| 31 bridge attacks studied, grouped into permission, logic, event and front-end issues | arXiv 2312.12573 (Zhang et al., Dec 2023) | Intro read verbatim. Per-category counts were not verified and are not used | High |
| LayerZero: fewer than two effective verifiers lets one compromise forge a message; set both sides of every pathway; replace test values | LayerZero production DVN configuration docs | Read | High |
| CCIP: buckets with capacity and refill rate; inbound 5–10% above outbound | Chainlink docs (updated 9 June 2025) | Read | High |
| Wormhole: 13 of 19 Guardians; Governor delays suspicious transfers; Global Accountant protects the supply total | Wormhole security docs (updated 28 Oct 2026) | Read | High |
| CCTP: Fast attestations in seconds before finality; Standard waits for hard finality | Circle developer docs | Read | High |
| SEAL incident management framework exists | frameworks.securityalliance.org | Overview page read | High |

## Left out because it could not be verified

- ERC-7281 (per-bridge mint limits): the EIP pages returned 404.
- ApeChain, December 2026: the main report returned 403; only search snippets and the DefiLlama entry were available.
- Aave bad-debt figures and recovery totals for Kelp DAO: one source only, and still changing.
- The Lazarus/TraderTraitor attribution: reported by LayerZero citing Mandiant and CrowdStrike, but not needed on a service page.
- Any price or timeline for the review: the site has no published figure for this service, and competitor figures disagree with each other.

## Company claims

Only approved claims are used: building since 2022, 1,000+ projects, free strategy call, the client keeps the code and keys. The audit wording follows the 17 December 2026 decision: ClickMasters reviews other teams' code, and an independent audit is recommended for code it writes. No bridge client or completed bridge review is claimed.

## Difference from the DeFi service page

/services/defi-development-company says bridges lost about $703 million in 2026. That figure used DefiLlama's "Bridge & Cross-Chain" classification on 4 December. This page uses the `bridgeHack` flag on 31 December ($797 million). The same classification today gives about $705 million, so the two pages agree; they measure different things.
