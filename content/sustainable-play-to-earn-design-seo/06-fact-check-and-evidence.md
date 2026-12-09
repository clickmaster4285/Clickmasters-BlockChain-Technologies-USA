# 06 — Fact-Check and Evidence

All checks 9 December 2026. "PDF read" = text extracted with pypdf (`python -I`) from the downloaded PDF and read; "Page read" = page fetched and read; "Search" = confirmed from search result text and the sources named. Link status from `curl` on 9 December 2026: Axie blog, both Decrypt articles, Apple, Steamworks and Google Play returned 200; SEC, The Block, CoinGecko and NY Senate returned 403 to `curl` (bot blocking) and the FTC page 404 to `curl`, but all five were read through the web fetcher the same day.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| February 2022: Sky Mavis said the decline was "primarily due to SLP token inflation"; SLP removed from single-player adventure mode; daily quest rewards cut; focus on arena battles; about four times as much SLP created each day as burned through breeding | Decrypt, Andrew Hayward, 5 February 2022 (announcement 3 February) https://decrypt.co/92190/axie-infinity-making-big-changes-to-fix-its-ailing-play-to-earn-nft-economy | Page read. Other outlets (Cointelegraph, FXStreet, Spin.ph) report the same changes with differing percentages; no percentage is used |
| Ronin: 23 March 2022; five of nine validator keys (four Sky Mavis, one Axie DAO); 173,600 ETH and 25.5 million USDC; more than $600 million; discovered 29 March after a user could not withdraw 5k ETH | The Block, 29 March 2022 (updated 13 June 2022) https://www.theblock.co/post/139761/… | Page read. The Block says "25.5 million worth of the stablecoin USDC"; the page says "25.5 million USDC", consistent with Sky Mavis's post and the sibling gaming page |
| STEPN: GST utility token, GMT governance token; GST peaked around $8 in late April 2022 and traded around $0.18, "a 97% drop from its April 28 high"; STEPN adjusting the GST required for each sneaker mint | Decrypt guest analysis by Bill Xing (Bybit), 26 June 2022 https://decrypt.co/103827/… | Page read. Labelled "Decrypt analysis" on the page because it is a guest piece |
| CoinGecko: 2,127 of 2,817 web3 games launched 2018–2023 failed (75.5%); failed = 14-day moving average of active users down 99% or more from peak; data from Footprint Analytics as of 27 November 2023 | CoinGecko, published 29 November 2023 (page updated 30 April 2026) https://www.coingecko.com/research/publications/how-many-gamefi-dead | Page read. Dated 29 November 2023 on this page (sibling pages say "December 2023"; see file 10 §6) |
| Jeff Zirlin (Sky Mavis co-founder): moving "away from play-to-earn to something that's more play-and-own" | The Block, Frank Chaparro, 28 September 2022 https://www.theblock.co/post/173137/… | Page read. The article does not use "play-and-earn"; the page attributes "play-and-earn" only to "others" (used by Forkast on Axie: Origin, Mistplay, a 2024 Cointelegraph interview — search) |
| Axie, 19 January 2026: "SLP farming was accelerating so fast that waiting even one more month would have jeopardized the next phase of the economy"; bAXS "an app-token version of AXS", "account-bound and non-tradable", "backed 1:1 by AXS"; selling incurs a fee paid to the Treasury, lower with a higher Axie Score | Axie Infinity blog "Lunacian Lounge Episode 2 Recap", 19 January 2026 https://blog.axieinfinity.com/p/lunacian-lounge-episode-2-recap | Page read (quotes confirmed verbatim). The post does not name which game mode lost SLP farming or the exact date; the page says only "had removed SLP farming". bAXS is described as "announced" (rollout status not verified) |
| SEC/CFTC Release 33-11412 (34-105020), "Application of the Federal Securities Laws to Certain Types of Crypto Assets and Certain Transactions Involving Crypto Assets"; dated 17 March 2026; effective 23 March 2026; 91 FR 13714 | https://www.sec.gov/files/rules/interp/2026/33-11412.pdf | **PDF read** (68 pages) |
| Digital collectibles may "represent or convey rights to … in-game items"; are not themselves securities; examples include "video game 'skins'" and rewards earned by active users; "a non-security crypto asset can be offered and sold subject to an investment contract, which is a security"; fractionalized collectibles could be securities | Same PDF, section on digital collectibles and the five categories | **PDF read** |
| Apple 3.1.1: apps may let users view their own NFTs "provided that NFT ownership does not unlock features or functionality within the app"; 3.1.5(v): "Cryptocurrency apps may not offer currency for completing tasks, such as downloading other apps, encouraging other users to download, posting to social networks, etc." | https://developer.apple.com/app-store/review/guidelines/ | Page read (no "last updated" date on the page) |
| Google Play: declaration via the Financial features declaration form; label tokenized assets; "You may not promote or glamorize any potential earning from playing or trading activities"; "anything of monetary value should not be accepted in exchange for a chance to obtain an NFT of unknown value"; purchased NFTs should be consumed or used in the game | https://support.google.com/googleplay/android-developer/answer/13607354 | Page read (undated) |
| Steam does not accept "Applications built on blockchain technology that issue or allow exchange of cryptocurrencies or NFTs" (item 13) | https://partner.steamgames.com/doc/gettingstarted/onboarding | Page read |
| FTC, 17 January 2025: $20 million penalty (Genshin Impact developer); no loot box sales to under-16s without a parent's affirmative express consent; disclose loot box odds and exchange rates for multi-tiered virtual currency; direct purchase option with real money | https://www.ftc.gov/news-events/news/press-releases/2025/01/genshin-impact-game-developer-… | Page read |
| New York S5935A: bans operating, conducting or promoting online sweepstakes games that use a dual-currency system and simulate casino-style gaming; excludes games that award no cash prizes or equivalents; signed 5 December 2025 (Chapter 605); effective immediately | https://www.nysenate.gov/legislation/bills/2025/S5935/amendment/A | Page read. The page says "casino-style" so it does not overstate the scope |
| California AB 831: signed 11 October 2025, effective 1 January 2026 (Chapter 623, Statutes of 2025); bans dual-currency online sweepstakes | Search: CalMatters Digital Democracy bill page, Covers.com (12 October 2025), CDC Gaming, Frankfurt Kurnit advertising law blog | **Search** (several consistent sources; no link on the page) |
| State gambling laws generally turn on prize, chance and consideration | General legal principle, stated generally ("generally look at") | Not sourced to a single statute; your counsel decides (stated on the page) |
| Cost starting points: tokenomics design only $15,000–$40,000; P2E mechanic added to existing game $85,000–$190,000 (total incl. audit) | `data/costs.ts` (`gamefi-development-cost`, section 1 table) | Copied from the site's cost guide; labelled as starting points |
| Illustrative example ($100,000 × 20% = $20,000; $2 or $0.50 per player) | Arithmetic | Labelled "illustrative, not data" on the page and in the image |

## Legacy claims removed

| Legacy claim | Page | Why removed |
|---|---|---|
| "if player count drops 90%, you have a farm"; "Sustainable P2E games retain 70%+ of players even when reward rates decrease" | P2E | No source; the test is kept without thresholds |
| Axie "generating hundreds of millions in revenue"; players "sold 100% of their SLP rewards daily" | P2E FAQ | No source; replaced by the Decrypt/Sky Mavis account |
| "corporate wellness contracts" as a P2E revenue source | P2E | Off-topic |
| Python reward-pool model (50% of profit) | P2E | Runs, but arbitrary share and counts entry fees as revenue; replaced by a labelled worked example |
| "Axie Infinity required $300–$1,000 in NFTs at peak" | Gaming economy | No source |
| Player mix 60–70% / 20–30% / 5–10% / 5% | Gaming economy | No source; can exceed 100% |
| "US players are the largest market by ARPU"; "NFT sales to verified non-securities purchasers" | Gaming economy FAQ | No source; not a legal category |
| "Achievement permanence … even if the game shuts down" (unqualified) | Gaming economy | Qualified: only if metadata stays reachable |

## Checked and not used

| Claim | Why not used |
|---|---|
| SLP supply growth "near 300% in 2021"; ">90% of P2E tokens lose >99% of peak value" | Vendor blogs without sources |
| STEPN monthly users 8 million (May) → 4.8 million (June) 2022; GST supply figures | Single secondary sources; not needed |
| STEPN China GPS block (26–27 May 2022) and GST one-day drop (10%–40% depending on outlet) | Inconsistent figures |
| Axie DAU fell 45% to 1.48 million by late March 2022 (Bloomberg) | Paywalled; already used on the industry page |
| OFAC attribution of the Ronin attack to Lazarus (14 April 2022) | Already on the industry page; not needed for the design argument |

## Sketches and code

No code on the page. The legacy Python was run once in the scratch folder (outside the repo) to record what it did.
