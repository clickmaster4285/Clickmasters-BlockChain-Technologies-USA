# 06 — Fact-check and evidence

Checked 15 December 2026. Token amounts and USD values are "as reported at the time". Full research notes are appended below.

| Claim | Source | Status |
|---|---|---|
| Ronin 2022: 5 of 9 validator keys (4 Sky Mavis + Axie DAO allowlist not revoked); 173,600 ETH + 25.5M USDC; unnoticed six days; FBI attributed to Lazarus | The Block (postmortem coverage), Blockworks (FBI) | Verified. Fake job offer = reported by The Block from sources, not confirmed by Sky Mavis; article says so |
| Ronin Aug 2024: only newer initializer run, min vote weight 0; ~3,996 ETH + ~$2M USDC; bot front-ran and returned; limits capped loss; paused ~40 min | The Block, Halborn | Verified |
| PlayDapp Feb 2024: ~1.79B PLA minted in two waves (~$290M nominal); reported key compromise; no full root cause; migration to multisig token without mint | Elliptic | Verified; cause labelled "reported" |
| Gala May 2024: 5B GALA minted, ~600M sold for ~$21M, rest frozen via blocklist; dormant minter account; CEO "internal controls" | Rekt, Cointelegraph | Verified; "compromised admin" not claimed |
| GAMEE Jan 2024: 600M GMEE from reserves; "unauthorized GitLab access" to Polygon deployer | The Block, Halborn | Verified |
| Munchables Mar 2024: ~17,413 ETH; developer with upgrade control wrote fake storage balance; returned next day | Halborn | Verified; North Korea link (ZachXBT allegation) not used |
| TreasureDAO Mar 2022: buyItem price × quantity, quantity 0 accepted for ERC-721; 100+ NFTs, most returned | Rekt | Verified |
| Super Sushi Samurai Mar 2024: self-transfer doubled balance; 1,310 WETH; returned minus bounty | Rekt, The Block | Verified |
| Meebits May 2021: predictable IDs + known rarity; minter cancelled until rare; 200 ETH sale | OpenZeppelin Forum | Verified |
| Hamster Kombat Sep 2024: ~2.3M accounts disqualified as bots/multi-accounts | Decrypt | Verified |
| OWASP SC Top 10 2026: access control first, proxy/upgradeability in list; insecure randomness in 2025 edition | scs.owasp.org, owasp.org | Verified |
| NIST IR 8472 (Mar 2024) lists metadata/asset delinking concerns | NIST | Verified |
| EIP-712 does not include replay protection | eips.ethereum.org | Verified |
| EIP-7702 live since Pectra, May 2025; ERC-4337 | eips.ethereum.org | Verified (4337 status not stated in article) |
| FBI PSA: North Korean actors target crypto staff with fake job offers / coding tests | ic3.gov PSA240903 | Verified |

**Not used:** Zealynx and other unsourced loss statistics; Harmony Horizon and Lympo (not core game incidents / causes unknown); Beosin and Xangle (could not load).
**Company claims:** none new. The article mentions the capped voucher sketch already on the service page and offers an architecture/threat-model review as a CTA. No prices, client results, guarantees or statistics.

---

# GameFi / blockchain game security: incident fact-check (researched 15 Dec 2026)

Legend: V = vulnerability (root cause), E = exploit (how it was used), M = mitigation / response.
USD figures are "as reported at the time" and differ between outlets because each used a different token price. Lead with token amounts and give USD as "about".

---

## 1. Ronin bridge (Axie Infinity / Sky Mavis), March 2022

- **Date:** Keys were used on **23 March 2022**. The breach was publicly disclosed on **29 March 2022**, after a user reported being unable to withdraw 5,000 ETH. So it went undetected for 6 days, which matches the brief. The postmortem says Sky Mavis lacked a tracking system for large bridge outflows.
- **Amount:** **173,600 ETH + 25.5M USDC**, drained in two transactions. Reported as about $600M to $625M; $620M and $625M are the most common figures.
- **V:** Ronin needed 5 of 9 validator signatures. Sky Mavis ran 4 of the 9. In Nov 2021 the Axie DAO had allowlisted Sky Mavis to sign on its behalf (a "gas-free" RPC arrangement). That was discontinued in Dec 2021 but the **allowlist was never revoked**. Result: control of Sky Mavis infrastructure meant control of 5 of 9 keys.
- **E:** The 27 Apr 2022 postmortem says "one employee was compromised" by **spear-phishing** and no longer works at Sky Mavis. The attacker moved into Sky Mavis IT systems, took 4 Sky Mavis validator keys, and got the Axie DAO validator signature through the stale allowlist. It then forged withdrawals.
  - The **fake LinkedIn job offer / booby-trapped PDF** detail comes from The Block (6 Jul 2022), citing anonymous sources. **Sky Mavis did not confirm it.** Phrase it as "reportedly".
- **Attribution:** The FBI attributed the theft to **Lazarus Group / APT38 (DPRK)** on **14 April 2022**. The same day, Treasury OFAC added the attacker's ETH address to its Lazarus sanctions listing.
- **M:** The bridge was paused. The validator set was expanded: 11 validators initially, with a plan for 21 within 3 months and 100+ eventually. Withdrawals temporarily required 8 of 9 signatures. Sky Mavis engaged CrowdStrike and Polaris Infosec, adopted a "zero-trust organization" goal, and raised **$150M (led by Binance)** to reimburse users. The bridge reopened in **late June 2022** after 3 audits, with individual users fully refunded; a ~56,000 ETH hole was left in the Axie DAO treasury. In **Sept 2022 (AxieCon)** Chainalysis said law enforcement had seized **~$30M (~10%)**, the first seizure from Lazarus.
- **URLs:**
  - Postmortem (official): https://roninchain.com/blog/posts/back-to-building-ronin-security-breach-6513cc78a5edc1001b03c364 . It is indexed by search, but returned 404 to my automated fetch (possibly a JS-rendered page). Check it in a browser before linking.
  - Official alert: https://roninchain.com/blog/posts/community-alert-ronin-validators-6513cc78a5edc1001b03c366 . Same caveat.
  - The Block on the postmortem: https://www.theblock.co/news/regulation/2022-04-27-sky-mavis-plans-to-become-a-zero-trust-organization-after-600-million-ronin-hack-143821
  - Fake job offer (anonymous sources): https://www.theblock.co/post/156038/how-a-fake-job-offer-took-down-the-worlds-most-popular-crypto-game
  - Original report: https://www.theblock.co/post/139761/axie-infinitys-ethereum-sidechain-ronin-hit-by-600-million-exploit
  - FBI attribution: https://blockworks.co/news/fbi-says-north-korea-behind-625m-ronin-hack
  - $30M seizure: https://therecord.media/more-than-30-million-seized-from-north-korean-hackers-involved-in-axie-crypto-theft/

## 2. Ronin bridge, August 2024

- **Date:** **6 August 2024.** The first transaction was at about 09:37 UTC. The bridge was paused at about 10:15 UTC, roughly 40 minutes later.
- **Amount:** **~3,996 ETH (~$9.8M) + ~$2M USDC = ~$11.8M to $12M.** These were the per-transaction withdrawal limits for each asset, and Ronin said the limits "effectively prevented further damage".
- **V:** A governance-approved bridge upgrade introduced two initializers (v3 and v4), but **only initializeV4 was called**. initializeV3 should have set `_totalOperatorWeight`, so the minimum vote weight (`minimumVoteWeight`) stayed at **zero**. Ronin's own wording was that the upgrade made the bridge "misinterpret the required bridge operators vote threshold". The deployment-script finding came from Verichains.
- **E:** An MEV bot front-ran the withdrawal and pulled out the maximum single-transaction amounts without valid operator signatures.
- **M:** The bridge was paused. The operators returned all of the ETH and USDC the same day. Ronin paid a **$500K bug bounty** and committed to "intensive audits" before an operator vote to reopen. Note: a single full Ronin postmortem was not located. Cite The Block and Halborn.
- **URLs:** https://www.theblock.co/post/309707/ronin-bridge-pauses ; https://www.halborn.com/blog/post/explained-the-ronin-network-hack-august-2024 ; https://cointelegraph.com/news/ronin-bridge-hack-upgrade-script-verichains

## 3. PlayDapp, February 2024

- **Dates/amounts:** On **9 Feb 2024** an unauthorized wallet minted **200M PLA** (~$36.5M per Elliptic; ~$31–32M per PeckShield-based reports). On **12 Feb 2024** it minted another **1.59B PLA** (~$253.9M). The total was **~1.79B PLA, ~$290M** "market value". The pre-breach circulating supply was ~577M, so the USD headline is notional: the attacker could never have sold that much at market price.
- **V:** A **private key compromise** (PeckShield; Elliptic says "believed"). Secondary post-mortems (Nefture, ImmuneBytes) say the deployer/admin key was compromised and used to **add a new minter**. PlayDapp has not published an official technical root cause. Mark that as "reported".
- **E:** Unauthorized minting, followed by laundering through exchanges.
- **M:** PlayDapp offered a $1M on-chain "white hat" bounty with a 13 Feb deadline, which was not taken. It **paused the PLA contract**, took a snapshot, and migrated 1:1 to a new token, **PDA**. PDA has multisig, separated pause/burn authority and **no mint authority**. Funds were not recovered. The snapshot was planned for 26 Feb 2024, a date from secondary reporting.
- **URLs:** https://www.elliptic.co/insights/crypto-gaming-platform-playdapp-suffers-290-million-breach/ ; https://www.theblock.co/post/277334/crypto-gaming-platform-playdapp-loses-290-million-worth-of-tokens-in-two-exploits-elliptic ; migration: https://chaincatcher.com/en/article/2114533

## 4. Gala Games, May 2024

- **Date:** **20 May 2024.** Rekt's piece is dated 21 May.
- **Amount:** **5B GALA minted** (~$200M to $240M notional; Rekt says $216M). **~592–600M GALA were sold for ~5,913 ETH (~$21–23M).**
- **V:** Per Hacken (cited by Rekt), an access-control failure: control of a **dormant MINTER account** that had been unused for 180 days. CEO Eric Schiermeyer: "We messed up our internal controls." The exact way the key was compromised was **never officially disclosed**. Community claims about a contractor's VPN slip are unverified.
- **E:** The attacker minted from the minter address and sold on a DEX (0x) in batches.
- **M:** Gala used the **blocklist** feature it had added in its V2 contract about a year earlier to freeze the attacker's address. Gala says it "identified and secured" the incident within 45 minutes. Rekt reports about 2h16m between the start of selling and the blocklisting. Gala described the outcome as "unauthorized sale of 600M GALA and effective burn of 4.4B". **~5,913 ETH was returned** the next day, and Gala planned to buy and burn GALA with it. Gala said it was working with the FBI and DOJ and believed it had identified the culprit. **No arrest has been reported.** Gala stated the GALA ETH contract "remains secure and protected by a multi-signature wallet".
- **URLs:** https://rekt.news/gala-games-rekt ; https://www.coindesk.com/business/2024/05/20/gaming-token-gala-drops-amid-suspect-200m-transfer/ ; https://www.theblock.co/news/web3/2024-05-21-gala-games-exploiter-returns-21-million-taken-from-the-200-million-exploit-295723 ; https://cointelegraph.com/news/gala-games-internal-controls-compromise-messed-up-ceo

## 5. Munchables (Blast), March 2024

- **Date:** **26 March 2024**; funds were returned 27 March.
- **Amount:** **~17,413 ETH (~$62.5M).** Outlets give between $62M and $63M.
- **V:** An insider. The lock contract was an **upgradeable proxy** whose deployer/upgrade key was held by a developer the project had hired. Before swapping in a "clean-looking" implementation, the developer **manually wrote storage slots** to credit their own address with a huge balance (Halborn says 1M ETH). Because the proxy keeps its storage, the poisoned state survived the upgrade.
- **E:** The developer waited for deposits to build up, then withdrew ~17,413 ETH against the fake balance.
- **M:** The developer handed over the private keys and returned the funds "without conditions" (Halborn: keys to $60.5M; most outlets: the full amount). The funds were secured in a multisig controlled by Blast core contributors and refunds followed.
- **DPRK link: ALLEGED.** ZachXBT said 4 "developers" the team hired were likely one person and possibly North Korean ("Werewolves0943"). **There is no official or government attribution.** Write "allegedly" or "according to on-chain investigator ZachXBT".
- **URLs:** https://halborn.com/blog/post/explained-the-munchables-hack-march-2024 ; https://www.theblock.co/post/284927/munchables-recovers-62-million-taken-in-security-breach ; https://www.certik.com/blog/blast-chains-usd97-million-battle-are-north-korean-hackers-rusty

## 6. TreasureDAO marketplace (Arbitrum), March 2022

- **Date:** Exploited on **2–3 March 2022** (users noticed listings selling for 0 MAGIC on 2 March).
- **Amount:** **More than 100 NFTs** (PeckShield). DappRadar gives **153**: 112 Smol Brains and 41 Legions. The Block counted 17 Smol Brains from one address, listed at 426,511 MAGIC (~$1.4M).
- **V:** `buyItem` in the marketplace handled ERC-721 and ERC-1155 in the same path. It computed `totalPrice = pricePerItem * _quantity` and **never required `_quantity > 0`**. For ERC-721 the transfer ignores quantity. The brief is correct: quantity 0 → price 0 while the NFT still transferred. The team said the bug came from a previous fix.
- **E:** The attacker called buyItem with quantity 0 and received listed ERC-721s for free.
- **M:** The marketplace was paused, users were told to delist, and the contract was fixed. **114 of 153 NFTs were returned**; the co-founder said Treasure would cover the costs. Rekt's suggested fix was `require(_quantity > 0)`.
- **URLs:** https://rekt.news/treasure-dao-rekt ; https://www.theblock.co/news/web3/2022-03-02-treasure-marketplace-tells-users-to-delist-nfts-after-exploit-136143 ; https://dappradar.com/blog/treasauredao-marketplace-suffers-exploit-153-nfts-stolen ; SlowMist: https://slowmist.medium.com/analysis-of-the-treasuredao-zero-fee-exploit-73791f4b9c14 (403 to the fetcher)

## 7. Meebits (Larva Labs), May 2021

- **Date:** ~**7–8 May 2021**, shortly after launch on 3 May 2021.
- **Correction to the brief:** this was **not** a revert-based exploit of on-chain randomness. The token ID came from keccak256(nonce, msg.sender, block.difficulty, block.timestamp), so it was predictable. The **rarity metadata for unminted IDs was publicly available** (Larva Labs called it a leak of unminted IDs). The attacker used the mint path (a CryptoPunk holder's free claim) and **simulated or monitored pending mints, cancelling or replacing transactions** (same nonce, higher gas) whenever the ID was not rare. Some write-ups call it "rerolling". One commentator estimated it burned about $20K an hour in gas.
- **Outcome:** The attacker got **Meebit #16647 (rare "Visitor")** and sold it for **200 ETH (~$765K)**. Some reports say 299 ETH; 200 ETH is the more widely cited figure.
- **M:** Larva Labs paused minting/trading and said the contract itself was safe. The lesson for the article: do not derive randomness from block data, and do not publish rarity before reveal. Use commit-reveal or VRF.
- **URLs:** https://forum.openzeppelin.com/t/understanding-the-meebits-exploit/8281 ; https://cointelegraph.com/news/85-million-meebits-nft-project-exploited-attacker-nabs-700-000-collectible ; https://cryptoslate.com/ultra-rare-meebit-nft-minted-via-exploit-sells-for-765000/

## 8. Harmony Horizon bridge, June 2022 (+ DeFi Kingdoms)

- **Date:** **23 June 2022**, in 11 transactions. **Amount:** ~$100M (ETH, BNB, USDT, USDC, DAI, WBTC).
- **V:** The Ethereum-side bridge was controlled by a **2-of-5 multisig**, per Polygon CISO Mudit Gupta, CertiK and Harmony. Harmony said the keys were "doubly encrypted via passphrase and KMS". **How the keys were compromised was never publicly established.**
- **E:** With 2 compromised keys the attacker called confirmTransaction directly and drained the bridge.
- **M:** The bridge was halted and the multisig was raised to 4-of-5. Harmony offered a $1M bounty (later raised in proposals). The FBI attributed the theft to **Lazarus/APT38** on **23 Jan 2023**, noting ~$60M+ laundered through RAILGUN.
- **DeFi Kingdoms (a game):** Its Serendale realm ran on Harmony, and assets bridged via Horizon lost their backing. DFK announced in **Aug 2022** that it would leave Harmony, citing the bridge hack among its reasons. Serendale moved to **Klaytn** and Crystalvale stayed on DFK Chain (an Avalanche subnet). I found no reliable source with figures for depegs or player losses, so present this only as "the hack contributed to DFK leaving Harmony".
- **URLs:** https://www.theblock.co/post/154029/harmonys-100-million-hacker-took-control-of-its-multi-signature-wallet-analysts-say ; Harmony's own post: https://medium.com/harmony-one/harmonys-horizon-bridge-hack-1e8d283b6d66 (403 to the fetcher) ; FBI: https://www.theblock.co/post/204928/fbi-confirms-lazarus-group-and-apt38-were-responsible-for-100-million-bridge-hack ; DFK: https://www.theblock.co/post/164497/defi-kingdoms-to-leave-harmony-for-metaverse-focused-blockchain

## 9. Lympo (Animoca Brands subsidiary), January 2022

- **Date:** **10 January 2022**, ~12:32 UTC (14:32 UTC+2).
- **Amount:** **~165.2M LMT (~$18.7M)**. Ten project wallets / the operational **hot wallet** were compromised. LMT fell ~92%.
- **V:** Hot-wallet key compromise. **The root cause was not disclosed.**
- **E:** The attacker swapped the LMT to ETH on Uniswap/SushiSwap and moved it out.
- **M:** Most reserves were in cold storage and unaffected. LMT liquidity was pulled from pools and users were told not to trade. Animoca said it would assist with a recovery plan. **Funds were not recovered.**
- **Correction:** Lympo is a sports NFT / move-to-earn platform. Call it a "sports NFT platform", not strictly a game.
- **URLs:** official: https://medium.com/lympo-official/lympo-statement-to-the-community-914d6b453b1f (403 to the fetcher; seen in search) ; https://cointelegraph.com/news/animoca-brands-lympo-nft-platform-hacked-for-18-7-million

## 10. Other verified game incidents, 2023–2026

**a) GAMEE (Animoca-backed), 22/23 January 2024.** 600M GMEE stolen (~$15M at the time; some outlets ~$7M) from the team's token reserves on Polygon. Gamee's disclosure said the Polygon deployer address was compromised through **"unauthorized GitLab access"**. The brief's "GitHub" is wrong; it was GitLab. The tokens were swapped to ETH and MATIC. **M:** the Polygon–Ethereum bridge was frozen, trading and deposits halted, contract ownership moved to a new secure address, and community assets were not affected. No detailed technical postmortem exists.
URLs: https://www.theblock.co/post/273911/animoca-backed-gamee-confirms-major-exploit-of-token-contracts ; https://www.halborn.com/blog/post/explained-the-gamee-token-hack-january-2024

**b) Super Sushi Samurai (Telegram game on Blast), 21 March 2024.** **V:** a token-contract logic bug. Transferring your entire balance to your own address **doubled** it. **E:** the attacker minted by self-transfer and sold into the LP for **1,310 WETH (~$4.6M)**; the token fell more than 99%. **M:** the attacker said it was a "white hat rescue". Funds were returned minus a 5% bounty, and the team topped up the LP. The team committed to re-audit before relaunch. The return is reported by Rekt, Unchained and Web3IsGoingGreat; The Block's first-day piece predates it.
URLs: https://www.theblock.co/post/284007/telegram-game-super-sushi-samurais-lp-wallets-drained-for-4-6-million-as-bug-let-users-double-their-own-funds ; https://rekt.news/sss-rekt

**c) Hamster Kombat bot / multi-account purge, September 2024.** This is not a hack; it is the best-documented case of **bot or Sybil farming**. Before the **26 Sept 2024** airdrop, the team disqualified **~2.3M accounts** for "cheating" (bots or multi-accounting). One example was 400+ accounts linked to a single Binance address. About **6.8B HMSTR** was confiscated: half to be burned and half redistributed. 131M users qualified, and the purge drew a large backlash.
URLs: https://decrypt.co/250940/why-hamster-kombat-purged-millions-players-telegram-airdrop ; https://cointelegraph.com/news/hamster-kombat-airdrop-131-million-users-qualified

---

## Mitigation / reference sources (checked Dec 2026)

| Source | URL | Claim it supports |
|---|---|---|
| NIST IR 8472, *Non-Fungible Token Security* (Mell & Yaga, final Mar 2024) | https://csrc.nist.gov/pubs/ir/8472/final ; PDF https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8472.pdf ; news https://csrc.nist.gov/news/2024/nist-ir-8472-is-now-available | Defines 11 properties of a secure NFT implementation and 27 potential security concerns. Says all can be addressed through a systematic security approach. (The /final path follows NIST's convention; the news and PDF URLs were confirmed.) |
| OWASP Smart Contract Top 10 **2026** (latest) | https://scs.owasp.org/sctop10/ | 2026 list: SC01 Access Control, SC02 Business Logic, SC03 Price Oracle Manipulation, SC04 Flash-Loan-Facilitated, SC05 Lack of Input Validation, SC06 Unchecked External Calls, SC07 Arithmetic (Rounding/Precision), SC08 Reentrancy, SC09 Integer Over/Underflow, **SC10 Proxy & Upgradeability**. Note that owasp.org/www-project-smart-contract-top-10/ still shows the 2025 list, where SC09 is Insecure Randomness. Cite 2025 SC09 if you need a "randomness" item, because 2026 dropped it from the top 10. |
| OpenZeppelin Access Control (5.x) | https://docs.openzeppelin.com/contracts/5.x/access-control | Roles (bytes32), DEFAULT_ADMIN_ROLE, AccessManager with execution delays. TimelockController applies a minimum delay to scheduled admin operations so users can review and exit. |
| OpenZeppelin Pausable | https://docs.openzeppelin.com/contracts/5.x/api/utils#Pausable | "A common emergency response mechanism that can pause functionality while a remediation is pending" (whenNotPaused/whenPaused modifiers). |
| OpenZeppelin TimelockController | https://docs.openzeppelin.com/contracts/5.x/api/governance#TimelockController | A minimum delay on queued operations; getMinDelay/updateDelay. |
| Chainlink VRF (v2.5 is current) | https://docs.chain.link/vrf ; security: https://docs.chain.link/vrf/v2-5/security (404 to the fetcher, but listed in search; the v2 page https://docs.chain.link/vrf/v2/security is live) | VRF returns randomness with a cryptographic proof verified on-chain. The security pages warn that validators can reorder requests and could rewrite history (reorgs), so wait for enough confirmations and do not allow re-requesting or cancelling. Chainlink's docs do not contain a crisp "blockhash is unsafe" sentence. For that point cite OWASP SC09:2025 Insecure Randomness or the Meebits analysis. |
| EIP-712 (Final) | https://eips.ethereum.org/EIPS/eip-712 | Typed structured data hashing and signing; the domain separator separates apps. **Caution: EIP-712 itself says "It does not include replay protection"**, so apps must add nonces/deadlines/chainId. |
| ERC-4337 | https://eips.ethereum.org/EIPS/eip-4337 (also ercs.ethereum.org/ERCS/erc-4337) | Account abstraction via an alt mempool/EntryPoint. The eips.ethereum.org header now shows **Final** (moved to Final around mid-2026 per Etherspot and ZeroDev). Re-check the header before publishing. |
| EIP-7702 (Final) | https://eips.ethereum.org/EIPS/eip-7702 | EOAs set delegated contract code (batching, sponsorship, permissions). **Live on mainnet since Pectra, 7 May 2025** (https://blog.ethereum.org/2025/04/23/pectra-mainnet). |
| Safe smart account docs | https://docs.safe.global/advanced/smart-account-overview | Owners plus a "threshold number of accounts required to confirm a transaction"; modules and guards are security-critical. |
| FBI PSA I-090324-PSA (3 Sep 2024) | https://www.ic3.gov/PSA/2024/PSA240903 | DPRK targets DeFi and crypto employees with tailored social engineering such as fake job offers and "pre-employment tests" that run code. Mitigations: verify identity out of band, keep keys off internet devices, test code in a VM, MFA plus multi-party approval for fund movements, application allowlisting. |
| FBI PSA I-051624-PSA (16 May 2024) | https://www.ic3.gov/PSA/2024/PSA240516 | North Korean IT workers obtain remote jobs through US facilitators (generic, not crypto-specific). |
| FBI PSA I-012325-PSA (23 Jan 2025) | https://www.ic3.gov/PSA/2025/PSA250123 | DPRK IT workers extort employers with stolen code and data and use AI/face-swap in interviews. |
| FBI PSA I-101326-PSA (13 Oct 2026, newest) | https://www.ic3.gov/PSA/2026/PSA261013 | Expanded use of facilitators; no single indicator reliably identifies DPRK IT workers. |
| Chainalysis, "2025 Crypto Theft Reaches $3.4 Billion" (18 Dec 2025) | https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/ | DPRK stole at least $2.02B in 2025 (51% more than 2024; $6.75B cumulative). DPRK accounted for 76% of service compromises. "Expanded reliance on IT worker infiltration at exchanges, custodians, and web3 firms", plus fake-recruiter "technical screens". |
| Chainalysis, DPRK IT worker laundering | https://www.chainalysis.com/blog/dprk-it-workers-north-korea-crypto-laundering-networks/ | IT workers are paid in stablecoins and use OTC off-ramps. |
| Immunefi | https://immunefi.com/ ; milestone: https://www.theblock.co/post/301025/web3-immunefi-ethical-hacker-payouts | Web3 bug bounty platform. It passed **$100M in whitehat payouts (June 2024**, 3,000+ paid reports); the site now claims $110M+ (self-reported, undated). The largest bounty was $10M (Wormhole). |

## Corrections to the brief
1. Ronin 2022: social engineering is confirmed only as "spear-phishing of one employee". The LinkedIn/PDF job offer is reported, not confirmed by Sky Mavis.
2. Ronin 2024: the cause was a missing initializer call, which left the vote threshold at 0. It was white hats / an MEV bot, and the $500K bounty was paid.
3. Gala: "compromised admin" is unconfirmed. Officially it was an "internal controls" failure involving a dormant minter account. ~600M were sold and 4.4B were effectively frozen/burned.
4. Munchables: the North Korea link is alleged by ZachXBT only.
5. Meebits: predictable randomness plus leaked rarity metadata, exploited by cancelling or replacing non-rare mints, not a contract revert. The Meebits contract itself was not broken.
6. Harmony: the key-compromise method is unknown. DFK impact is limited to "it contributed to leaving Harmony".
7. Lympo: sports NFT platform; root cause undisclosed.
8. GAMEE: GitLab, not GitHub.
