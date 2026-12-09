# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Search" = confirmed from search result text and the source named; "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| SEC/CFTC interpretive release 33-11412, 17 March 2026, sets crypto asset categories; digital collectibles are not securities; fractionalized collectibles may be; a non-security can still be sold as part of an investment contract | https://www.sec.gov/files/rules/interp/2026/33-11412.pdf ; Paul Weiss and Dentons client memos; SEC Chair remarks 17 March 2026 | **Read in the PDF (68 pages):** p.1 "DATES: Effective Date: March 23, 2026"; p.19 "the offer and sale of a digital collectible that either is fractionalized … could constitute the offer or sale of a security". Announced 17 March 2026 (SEC Chair remarks). Page gives both dates |
| Release names "Fan Tokens" among digital collectible examples, with a footnote pointing to Socios.com | Federal Register text of 33-11412 as summarised in search results; TokenPost | **Read in the PDF, p.17:** examples "include CryptoPunks, Chromie Squiggles, Fan Tokens, WIF, and VCOIN"; fn 57: "See https://www.socios.com/fan-tokens. Fan Tokens have hybrid characteristics and could be classified as digital tools." |
| Socios.com announced first US college fan tokens (LSU, Maryland, Michigan State, Penn State, Texas A&M), 21 July 2026, launch planned before end of 2026 | https://www.chiliz.com/socios-com-to-launch-historic-first-ever-u-s-fan-tokens-with-five-major-university-programs/ ; Playfly release | Search (issuer source). Page says "announced … planned", not launched |
| Socios.com and Securitize announced tokenized team equity product, September 2026, separate from fan tokens | https://www.chiliz.com/chiliz-group-securitize-partner-on-chain-sports-equity-infrastructure/ | Search (issuer source) |
| Dapper Labs NBA Top Shot securities class action settled for $4M, final approval October 2024, no admission | Bloomberg Law, 29 Oct 2024; The Block, June 2024 | Search |
| NFL ALL DAY: no new Moments from 13 May 2026, marketplace open, new NFL licensing agreement, successor product | https://decrypt.co/367926/nfl-all-day-stops-issuing-nfts-dapper-labs-future-plans-league | Search |
| Sorare announced move from StarkEx to Solana, October 2025 | https://thedefiant.io/news/nfts-and-web3/sorare-migrates-to-solana-from-starkex ; Cointelegraph | Search. Completion date unclear, so the page says "announced" |
| FIFA Collect: 100,000+ fans got access via Right to Buy; right to buy, not guaranteed entry | https://collect.fifa.com/blog/how-fifa-collect-redefined-world-cup-access-via-right-to-buy/ and bundle pages | Search (FIFA's own claim; attributed as "FIFA says") |
| FTC Rule on Unfair or Deceptive Fees, 16 CFR Part 464, effective 12 May 2025, covers live-event tickets incl. resellers; total price more prominent | FTC FAQ; Federal Register 10 Jan 2025 | Search |
| Executive Order 14254, 31 March 2025, directs FTC to rigorously enforce the BOTS Act | whitehouse.gov; Federal Register 3 April 2025 | Search |
| Amended COPPA Rule effective 23 June 2025, compliance 22 April 2026 (with listed exceptions) | Federal Register 22 April 2025 (2025-05904) | Search |
| MLB Authentication: authenticator witnesses item, tamper-evident hologram with unique number, searchable database | https://www.mlb.com/official-information/authentication | Search |
| Socios.com on Chiliz Chain; Top Shot on Flow | Wikipedia (Chiliz); Top Shot settlement coverage | Search |
| ERC-2981 royalty payment is voluntary for marketplaces | EIP-2981 text ("payment is voluntary") | Known standard text; consistent with `/process/nft-royalty-mechanics` |
| ERC20Votes requires delegation before balance counts as votes | OpenZeppelin Contracts 5.x `Votes` | Compiled against 5.4.0; behaviour from library docs |
| FanPoll sketch compiles | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside repo | **Compiled: 0 errors, 0 warnings.** Not tested or audited; labelled on the page |
| Cost starting points: single audited minting contract $14,000–$32,000; custom NFT marketplace $90,000–$250,000 | `data/costs.ts` (`nft-development-cost`), rendered at `/cost/nft-development-cost` | Copied from our own cost guide |

## Hedged statements (no single source, kept general)

- State ticket resale laws "differ by state; some limit how far an issuer can restrict transfer". No state is named.
- Paying for a chance at a prize "can be treated as gambling"; counsel review recommended. No state named.
- Schools "also need to consider NCAA, conference and state rules". No specific rule cited.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "proven models from Socios, NBA Top Shot, and major league NFT programs" | Unsupported; Top Shot settled a securities suit, NFL ALL DAY paused |
| "NBA Top Shot … $1B+ cumulative sales" | Unsourced; peak-market figure |
| "NFL All Day … MLB and NHL collectible programs exist" | Out of date (NFL ALL DAY paused May 2026); MLB/NHL programs not checked |
| "anti-scalping royalty mechanics" | Royalties do not stop scalping; ERC-2981 is voluntary |
| `SportsFanToken`, `SportsMemorabiliaAuth` contracts | Did not compile; double voting; overwritten options; personal data on-chain |

## Not used

Live Nation / Ticketmaster litigation (status changes often; not needed), Ticketmaster SafeTix specifics (we describe rotating codes generically), OPEN Ticketing Ecosystem (formerly GET Protocol; vendor), UEFA blockchain ticketing (2019–2020 sources only).
