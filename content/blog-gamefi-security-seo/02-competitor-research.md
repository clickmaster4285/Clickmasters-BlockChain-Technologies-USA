# 02 — Competitor research

Researched 15 December 2026. Full working notes follow this summary.

| # | Page | Date | Strengths | Weaknesses |
|---|---|---|---|---|
| 1 | Binance Academy, "What Are the Common Security Issues in GameFi?" (Salus Security author) | 2022, refreshed Jun 2026 | High authority, clear risk list | Ronin cause oversimplified as "RPC node backdoor"; no post-2022 incidents; overstates formal verification |
| 2 | Halborn, "Security Challenges in Web3 Gaming and GameFi" | May 2023 | Broad | States Ronin was "reentrancy and batchOverflow" (wrong: validator keys); stale stats; sales CTAs |
| 3 | Halborn, "How to Keep Your Web3 Gaming Platform Secure From Hackers" | Sep 2023 | Client-side, leaked keys, cloud exposure | Stale stats, misdated incident |
| 4 | Zealynx, "GameFi Security Checklist" | Feb 2026 | Strongest: 55+ checks | Contracts only; unsourced statistics |
| 5 | Speedrun Ethereum GameFi security guide | undated | Code examples | Code errors, outdated `.transfer()`, overstated VRF claims |
| 6 | NIST IR 8472, Non-Fungible Token Security | Mar 2024 | Authoritative; 27 NFT concerns | Not gaming-specific; selfdestruct concern weakened by EIP-6780 |
| 7 | ChainSafe, in-game key management | Feb 2022 | Never ship keys in the client | Predates ERC-4337 / EIP-7702 |
| 8 | QuillAudits GameFi audit page | current | Scope list | Service page; excludes game server |

Failed: Beosin (maintenance page), Xangle (no GameFi security analysis found), Hacken blog (redirect), Dark Reading (403).

## Gaps the article fills
Off-chain server/API as trust boundary; voucher design with replay protection; roles and upgrades; bots; embedded wallets/session keys; randomness done properly; monitoring and response contrasted with Ronin's six-day detection; testing (fuzz/invariants) and audit scope; lifecycle checklist; accurate incident causes; primary sources only.

---

# GameFi / blockchain game security — SERP + competitor notes (15 Dec 2026)

Method: WebSearch (US index, standard mode) per keyword + WebFetch of pages. Tool limitations:
- The search tool returns result lists only; it does NOT expose People Also Ask boxes, featured snippets or ads. PAA below is INFERRED from FAQ sections on ranking pages, not observed SERP features. Mark: UNVERIFIED as PAA.
- Result order from the tool is an approximation of ranking, not a guaranteed Google position.
- No volume/difficulty data available. Competition judgements are qualitative.

## 1. Keyword SERPs

### "GameFi security"
Top results: Binance Square repost of the Binance Academy article (binance.com/square/post/369364, several locale dupes); Halborn blog "Security challenges in web3 gaming and GameFi" (May 2023); Halborn "How to keep your web3 gaming platform secure from hackers" (Sep 2023); Dark Reading (Manarium bugs, news); Cointelegraph (Hacken 2022 P2E report, news); Wirex Academy "GameFi security issues"; Fairyproof Substack; Hacken blog; LBank Academy (clone of Binance/Salus article); Zealynx "GameFi security checklist" (Feb 2026, two URLs); SDLC Corp (dev agency blog); certik boards; Nominis; Verichains partnership PR.
Content type mix: exchange academies (Binance, LBank, Wirex), audit-vendor blogs (Halborn, Zealynx, Hacken, Fairyproof), news, one dev agency (SDLC Corp).
Intent: informational (some commercial bleed from vendors).
Competition: moderate. Big domain authority (Binance) but the content is a 2022 Salus Security community piece re-dated "Updated Jun 25, 2026". Halborn pieces are 2023 with factual errors. Only Zealynx is fresh (2026). Beatable on depth/freshness; not beatable on DA.

### "GameFi security risks"
Same core set as above + arXiv "SoK: Play-to-Earn Projects" (2211.01000), arXiv Sandbox network analysis, SDLC Corp "challenges and risks in GameFi what players need to know", Chainscore Labs "why economic exploits will sink more games than code bugs", ocnjdaily (spun content), vir.com.vn.
Intent: informational, mixed player-facing vs builder-facing.
Competition: moderate/stale. Heavy overlap with "GameFi security". Mostly 2022-2023 content.

### "blockchain gaming security"
Top: arXiv 1906.05538 "A Security Case Study for Blockchain Games" (2019, EOS-focused); IEEE Access 2024 (DOAJ); Blockworks opinion "If blockchain gaming wants AAA status it needs AAA security"; IBM Think (blockchain improves gaming, positive framing); dev.to / kitemetric (same piece); MEXC news; Halborn; crypto.news opinion "Zero-fraud security…"; BR Softech (agency); techbriefly; Orion InfoSolutions (agency); Cointelegraph innovation-circle; eldorado.io; pixelplex.
Intent: split — "blockchain makes gaming secure" (IBM-type) vs "securing blockchain games". Ambiguous intent.
Competition: weak/fragmented; academic + opinion + agency SEO posts. Agencies (BR Softech, Orion, PixelPlex) are direct competitors in the dev-agency space with thin posts.

### "GameFi smart contract vulnerabilities"
Top: Binance Square 468781 (Salus piece) and 369364; Halborn; arXiv general smart-contract papers (SmartState, DeFi survey); arXiv 1906.05538; Dark Reading; Hacken.
Intent: informational, technical.
Competition: thin — no dedicated, code-level GameFi vulnerability guide ranks except via Binance reposts. Speedrun Ethereum guide ranks for the adjacent "blockchain gaming vulnerabilities". Good secondary/H2 target.

### "blockchain game security audit"
Top: arXiv 1906.05538; Hacken audit report pages (xGame crash monorepo Jun 2025, LitLab Games Mar 2023); Cointelegraph (Hacken report); Luma event (AuditOne); Bernhard Mueller "Building a secure NFT gaming experience: a herdsman's diary" (Wolf Game); CertiK client spotlight ITAM Games; Halborn Pirate Nation audit report.
Related commercial SERPs (from "secure GameFi development"): QuillAudits GameFi audit service page, hacken.io/audits/gamefi, Chainscore Labs service page.
Intent: commercial/navigational (audit reports + audit service pages).
Competition: dominated by audit vendors' own report/service pages. A dev agency blog will struggle here; use as supporting section ("what an audit should cover") not primary.

### "NFT gaming security"
Top: Halborn "Security risks of NFT games"; NIST IR 8472 PDF (final, March 2024, and 2023 ipd draft); BRAC University thesis; arXiv SoK on NFT security (2312.08000); Arkose Labs (fraud vendor); Halborn GameFi; Google Patents; Dark Reading; Paul Hastings (law firm, Axie + F1 Delta Time 2022); SDLC Corp "NFT gaming security"; Norton Rose Fulbright (legal); Security Boulevard 2022; Polito thesis; IEEE Spectrum; Zealynx.
Intent: informational, mixed (fraud, legal, academic).
Competition: moderate; authority docs (NIST, arXiv) but none is a practical builder guide for games.

### "GameFi security best practices"
Top: Binance Square reposts; Halborn x2; Wirex; Zealynx x2; SDLC Corp; LBank; Nominis x2; Hacken; Halborn NFT games; Microsoft "Best Security Practices in Game Development" (old MSDN, classic anti-cheat/client trust guidance — notable: shows Google maps this to general game-dev security too); Fairyproof.
Intent: informational, builder-facing.
Competition: moderate/stale; Zealynx checklist is the strongest modern page. Good secondary keyword; checklist format wins.

### "blockchain gaming vulnerabilities"
Top: arXiv 1906.05538 (+ar5iv); Halborn x2; CoinMarketCap Academy article; Dark Reading; Binance Square; Speedrun Ethereum "Blockchain Game Security: Vulnerability Defense Tutorial"; BRAC thesis; Blockworks; The Block (FairWin 2019); Blaze Infosec (Manarium); crypto.news; cryptopolitan; chaincatcher; Zealynx; Orion; MEXC; IEEE Access; Columbia (Ronin media clip).
Intent: informational/technical.
Competition: moderate; Speedrun Ethereum (BuidlGuidl-affiliated, strong dev audience) has code but several code errors (see below).

### "secure GameFi development"
Top: Halborn x2; Binance Square; Zealynx x2; Outlook India PR; Nominis x2; SDLC Corp; Wirex; hacken.io/audits/gamefi; QuillAudits GameFi audit service; LBank; BR Softech; Chainscore Labs service pages x2; Bitget news; SDLC Corp privacy post; HackQuest "GameFi deployment tutorial"; programminginsider (iGaming).
Intent: mixed informational + commercial (dev agencies and audit firms both present).
Competition: weak-moderate; this is the most "agency-relevant" phrasing and agencies (SDLC Corp, BR Softech, Chainscore) already rank with thin content. Strong fit for a dev-agency article; likely low volume (unverified).

### "GameFi wallet security"
Top: Trezor/Tangem/OneKey/Cypherock product pages (these are for tokens literally named "GameFi.org"/"GameFi X" — SERP polluted by token-name intent); Binance Square; ChainSafe "In-game private key management: risks and considerations" (Feb 2022); Cobo (MPC WaaS for gaming page now redirects to an AI agent wallet post); Halborn; SDLC Corp; arXiv 2307.12874; BR Softech; Wirex; LBank; Zealynx.
Intent: mixed/confused (hardware wallet commerce for the GFAL/GameFi tokens vs player wallet safety).
Competition: messy; poor primary target. Use the topic (embedded wallets, session keys, AA) as a differentiating section, not as the primary keyword.

### Recommendation
- Primary: **"GameFi security"** — clearest head term, informational intent, top pages are stale (2022 Salus piece via Binance, 2023 Halborn with errors) except Zealynx 2026. Builder-oriented depth + fresh incidents can compete on quality even if not on DA.
- Secondaries (H2/H3, title/meta variants): "GameFi security risks", "blockchain game security" / "web3 game security", "GameFi smart contract vulnerabilities", "GameFi security best practices" (checklist), "secure GameFi development" (agency CTA angle), "blockchain game security audit" (one section on audit scope).
- Avoid as primary: "GameFi wallet security" (token-name pollution), "blockchain game security audit" (vendor report pages dominate), "blockchain gaming security" (ambiguous intent).

### Likely questions (INFERRED from competitor FAQs, not observed PAA)
- What are the most common security risks in GameFi?
- How was Axie Infinity / Ronin hacked?
- How can players protect themselves in GameFi?
- Are cross-chain bridges safe for games?
- What does a GameFi security audit cover / how long does it take? (QuillAudits FAQ)
- How do you generate secure randomness for loot/NFT mints?
- Is formal verification needed for game contracts?

## 2. Pages read in full

### A. Binance Academy — "What Are the Common Security Issues in GameFi?"
URL: https://www.binance.com/en/academy/articles/what-are-the-common-security-issues-in-gamefi (academy.binance.com 301s here)
Publisher: Binance Academy Editorial Team; "Updated Jun 25, 2026"; no original date; 8 min; "Advanced".
Origin: the same article exists as a Binance Square / BlockBeats community piece credited to Zhangchi Qin, smart contract auditor at **Salus Security**, written in 2022 (refers to 2022 as current). LBank Academy has a clone. So the "2026" page is a refreshed 2022 piece.
Outline: Key Takeaways; Intro; Why GameFi security matters; On-chain (ERC-20, NFT, bridge, DAO); Off-chain; Ways to improve; FAQ (common risks, Axie hack, player protection, bridge safety); Closing; Further reading.
Covers: minting logic flaws, reentrancy, DeFi Kingdoms "locked token" mint, block.timestamp randomness, re-roll of rarity even with VRF, safeTransferFrom callbacks, bridge accounting mismatch, flash-loan governance, metadata on centralised servers, validator key phishing, packet injection/fake recharges, "front-end interface leaks"; pentest, scanning, bug bounty, multisig, monitoring, pause/stop-loss, comms plan, post-incident analysis.
Accuracy issues:
- Ronin described as "RPC node backdoor" to get "a fraudulent validator signature" — oversimplified. Ronin post-mortem: 5 of 9 validator keys (4 Sky Mavis + Axie DAO via a never-revoked allowlist from Nov 2021 gas-free RPC arrangement); discovered 6 days later (23→29 Mar 2022); FBI attributed to Lazarus.
- Reentrancy framed as the cause of unlimited ERC-20 minting — overgeneralised; real gaming mint incidents (PlayDapp 2024, Gala 2024) were key/role compromises.
- Formal verification "across all possible inputs" — overstated (only against specified properties).
- DeFi Kingdoms incident date/mechanism unverified (I could not confirm "2022 locked token mint" from a primary source). UNVERIFIED.
- "Front-end interface leaks" vague.
Outdated: no incidents after 2022 despite 2026 update; no mention of embedded wallets, AA/session keys, L2/app-chain realities, Dencun-era changes.
Gaps: game server/API authority, signer key design, bots/sybil farming, client trust, upgrade safety, monitoring tooling, checklist.
Vendor bias: low (exchange; CTAs to Binance trading/courses).

### B. Halborn — "Security Challenges in Web3 Gaming and GameFi"
URL: https://www.halborn.com/blog/post/security-challenges-in-web3-gaming-and-gamefi — Rob Behnke, 22 May 2023.
Outline: Importance; On-chain (smart contract, DAO governance, bridge); Off-chain (centralised servers, social engineering); Recommendations.
Accuracy issues (significant):
- States Ronin was "a combination of multiple vulnerabilities, including reentrancy and batchOverflow vulnerabilities" — **wrong**; Ronin 2022 was validator key compromise (5/9 multisig threshold). batchOverflow is a 2018 ERC-20 bug (BEC token), unrelated.
- Justin Sun / Steemit cited as GameFi governance example — it's the 2020 Steem/Hive governance takeover, not GameFi.
- Chainalysis "69% of 2022 stolen funds from 13 bridge hacks" — this matches Chainalysis' Aug 2022 mid-year figure (from memory; UNVERIFIED here); dated.
Gaps: no randomness, no game-logic/economy, no server authority, no key management design, no incident response depth.
Vendor bias: high (Halborn audit CTAs).

### C. Halborn — "How to Keep Your Web3 Gaming Platform Secure From Hackers"
URL: https://www.halborn.com/blog/post/how-to-keep-your-web3-gaming-platform-secure-from-hackers — Rob Behnke, 11 Sep 2023 (date format ambiguous).
Outline: components; social engineering; secure coding/audits; no hardcoded admin keys; multisig; bug bounty; proactive controls & incident response; cloud privacy; final thoughts.
Good: client-side as "most overlooked", Gala Games 2022 proxy-admin key pushed to GitHub (~$4.5M — UNVERIFIED), WonderHero key leak, GoodGamer S3 exposure, Ronin 6-day detection gap, Tales of Elleria Apr 2023 recover() exploit (UNVERIFIED figures), Riot Games social engineering 2023, cloud/CI secret scanning.
Accuracy issues: Poly Network dated "July 2023, ~$10M" — the well-known Poly Network hack was Aug 2021 (~$610M); a smaller July 2023 Poly incident did occur (mint via keeper key) — page conflates/unclear (partially VERIFY). Slope wallet (Aug 2022) attributed loosely; multisig "blocked by the blockchain" wrong framing; obfuscation sold as control; ZK "verifies identity" overstated; stale Immunefi stats; editorial junk.
Vendor bias: high.

### D. Zealynx — "GameFi Security Checklist: 55+ Critical P2E Exploit Checks"
URL: https://www.zealynx.io/research/smart-contracts/gamefi-security-checklist (dup at /blogs/) — Carlos "Bloqarl", 14 Feb 2026, ~20 min.
Outline: TL;DR top 5; intro; how to use; 8 domains (NFT & asset; tokenomics; marketplace; game mechanics; access control; oracle/external data; upgrade/migration; gas/performance); integration checklist (Polygon, marketplaces); conclusion; FAQ; glossary.
Strongest current competitor: checklist format, game-specific checks (asset locking during gameplay, cross-contract state sync, cooldowns, tournament manipulation, signature replay, royalty limits of ERC-2981, storage layout on upgrades).
Issues: stats unsourced ("$47M+ lost to GameFi exploits in 2024", "73% of gaming protocols suffer incidents within 6 months", "18% critical", "MakinaFi $14M") — all UNVERIFIED; MakinaFi as a gaming incident not confirmed. Contract-centric: little on game servers, signer services, bots/anti-cheat, wallet UX (embedded wallets/AA), incident response.
Vendor bias: high (audit quote CTAs, "Founder Security Sprint", Telegram).

### E. Speedrun Ethereum — "Blockchain Game Security: Vulnerability Defense Tutorial"
URL: https://speedrunethereum.com/guides/blockchain-games-vulnerabilities — no author/date.
Outline: stakes; randomness (dice example, VRF); reentrancy; overflow; access control; gas DoS; front-running/commit-reveal; oracle TWAP; case studies; checklist; notable exploits table; framework.
Issues: TWAP code wrong (reads price0CumulativeLast without current-block accumulation / UQ112x112 decoding); "formally verified" function is just comments; batch auction not front-run-proof; commit-reveal doesn't handle non-reveal; `.transfer()` 2300-gas pattern outdated; overflow section is legacy (<0.8); Axie "$45M+ economic design flaws" and Gods Unchained "$500K+ card duplication 2019" unsourced (UNVERIFIED); VRF "neither validators nor oracles can bias" overstated.
Gaps: no off-chain server, keys, bots, wallets, ops.
Vendor bias: low (education; mentions Immunefi/HackenProof).

### F. NIST IR 8472 — "Non-Fungible Token Security"
URL: https://csrc.nist.gov/pubs/ir/8472/final (csrc page timed out from fetcher; PDF read: https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8472.pdf). Peter Mell, Dylan Yaga; March 2024 (approved 2 Feb 2024); 31 pp. Draft (ipd) 2023.
Outline: 1 Intro; 2 Background; 3 Definition, properties, security evaluations (contract-, blockchain-, human-management-provided properties); 4 List of 27 potential security concerns; 5 Token standards (ERC-20/721/1155/2309 etc.); 6 Marketplaces & exchanges; 7 Conclusion; App. A acronyms; App. B fractional token.
Useful for citation: account compromise → all NFTs transferable (#3); no restore mechanism (#5) vs admin restore = confiscation power (#6, #7 via upgradeability); contract coding errors (#8); metadata/off-chain URL tables can delink NFTs (#11-#14); burn/self-destruct (#18-19); chain splits duplicating NFTs (#21-22). Gaming mentioned only in passing (consumable in-game NFT burned).
Outdated: selfdestruct discussion predates/ignores EIP-6780 (Dencun, Mar 2024) which limits SELFDESTRUCT to same-tx-created contracts — so concern #19 is largely moot on Ethereum mainnet now. Not gaming-specific; no randomness/server/bot coverage.
Vendor bias: none (authority source — good outbound citation).

### G. ChainSafe — "In-game Private Key Management: Risks and Considerations"
URL: https://blog.chainsafe.io/in-game-private-key-management-risks-and-considerations/ — Colin Adams, 22 Feb 2022.
Key point: never ship signing keys in the client; anything on the player's machine is attacker-controlled; blockchain complements, not replaces, the game server. Their experimental in-game signing branch is deprecated (per the post's edit note).
Outdated: pre-dates embedded wallets/MPC WaaS, ERC-4337 (Mar 2023), session keys, EIP-7702 (Pectra, May 2025). Gap that our article can fill.

### H. QuillAudits — GameFi Security Audit (service page)
URL: https://quillaudits.com/services/gamefi-security-audit — service page; scope: token security, in-game asset duplication, game logic/RNG, player data privacy; tools named Echidna, Medusa, Foundry, Chimera; stats "1500+ projects", "$3B TVL"; FAQ (what is, components, help implementing, post-audit, duration). Game server explicitly not in scope. Commercial.

### Failed / substituted
- Beosin: beosin.com resources page returned "Website Under Maintenance"; TechFlow repost of Beosin xPet analysis returned 403. Only search-snippet info: Beosin Fren Pet (23 Nov 2023, Base) found centralisation risks, suggested nonReentrant; xPet analysis flagged uninitialised upgradeable contracts/storage collision. UNVERIFIED beyond snippets.
- Xangle: no Xangle GameFi security analysis found in three searches (incl. extended mode). Could not locate or verify; possibly not indexed or retitled. Substituted with Salus/Binance Square original and Speedrun Ethereum + ChainSafe.
- Hacken: wp.hacken.io/?p=12856 redirected to dns.google (broken); used Cointelegraph summary of Hacken Aug 2022 P2E report (31 tokens via CER.live: 0 AAA, 16 D; 5 platform audits vs 14 token-only audits; 2 active bug bounties; none insured) — dated 2022.
- Dark Reading (Manarium) 403; Blaze Infosec URL resolved to homepage. Manarium detail (client-side score tampering to win tournaments without buy-in) only from search snippets — VERIFY before citing.
- Chainalysis/Immunefi: no gaming-specific 2025/2026 report found. General: Chainalysis 2025 theft >$3.4B, Bybit $1.4B ~half (The Block, 18 Dec 2025); Immunefi H1 2026 losses <$1B with record 207 incidents, key compromises/infra failures leading (The Block, Jul 2026). Snippet-level; verify exact numbers before use.

## 3. Verified-ish incident lessons (from multiple news sources in search results)
- Ronin, Mar 2022 (~$600–625M): 5/9 validator keys; 4 Sky Mavis + Axie DAO via stale allowlist; 6-day detection; Lazarus (FBI). Lesson: threshold/validator diversity, revoke temporary permissions, withdrawal monitoring/alerts. Remediation "threshold raised to 8" — single source, UNVERIFIED.
- Ronin bridge, 6 Aug 2024 (~$12M, returned by MEV-bot white hats): upgrade deployment script did not call an initializer → vote threshold effectively 0 (Verichains). Bridge rate limit capped single withdrawal (4,000 ETH + 2M USDC). Lesson: upgrade scripts/initialization tests, rate limits work.
- PlayDapp, 9 & 12 Feb 2024 (~$290M nominal; ~1.79B PLA minted): attacker added a new minter via compromised (deployer) key; contract paused 13 Feb; $1M bounty offer ignored. Lesson: privileged role key custody, timelocked role grants, mint caps, monitoring for RoleGranted events. (Halborn's version differs — note.)
- Gala Games, 20 May 2024 (5B GALA minted, ~$21M sold): compromised key of a minter-role address unused ~6 months; blocklist froze rest within ~45 min (reported); ~5,913 ETH returned. Lesson: dormant privileged keys, rapid freeze capability tradeoff (centralisation).
- Munchables (Blast), Mar 2024 (~$62.5M, all returned): rogue developer (linked by ZachXBT to North Korea) manipulated storage via upgradeable contract before handing over keys. Lesson: insider/hiring risk, upgrade authority, storage-slot review of upgrades.
(Gala Games 2022 GitHub key leak, WonderHero, Tales of Elleria — only from Halborn page; UNVERIFIED.)

## 4. Cross-competitor gaps (opportunities)
1. **Off-chain authority model**: game server/API as the real trust boundary — server-authoritative state, never trust client-reported scores/loot (Manarium pattern), rate-limited reward APIs, replay protection on claim endpoints. Only Halborn touches this; nobody structures it.
2. **Signer/claim-key design**: EIP-712 typed vouchers with nonce + expiry + chainId/contract binding, per-purpose signers, HSM/KMS custody, daily mint caps enforced on-chain, signer rotation. No competitor covers voucher architecture concretely.
3. **Privileged roles & upgrades**: 2024 losses were role/key compromises (PlayDapp, Gala) and upgrade/init mistakes (Ronin Aug 2024, Munchables). Timelocks on RoleGranted/upgrade, multisig with hardware signers, removing dormant roles, initializer tests, storage layout checks. Competitors still lead with reentrancy.
4. **Bots, sybils, farming**: P2E reward farming, multi-accounting, marketplace sniping — mentioned only in passing (Zealynx "Sybil resistance"). Opportunity: proof-of-play signals, cooldowns, staking/attestation gates, device/behavioural checks off-chain.
5. **Embedded wallets / account abstraction / session keys**: nobody covers ERC-4337 smart accounts, session keys scoped to game contracts (spend limits, expiry), EIP-7702, MPC/embedded wallet provider risk, recovery flows. ChainSafe's 2022 piece is pre-AA.
6. **Randomness done right**: VRF + re-roll prevention (lock action until fulfilment, no cancel after request), commit-reveal with non-reveal penalties; competitors either recommend VRF uncritically or give buggy code.
7. **Monitoring & incident response playbook**: Ronin took 6 days to notice; Gala froze within ~45 min. Concrete runbook: on-chain alerts (mints, role changes, bridge outflows), pause/guardian roles, rate limits, comms plan, war room, post-mortem. Competitors list "have a plan" only.
8. **Economic/tokenomics security**: emission caps, sink/faucet modelling, reward inflation — Chainscore/Zealynx touch; no one ties it to security testing (invariant/fuzz tests on supply).
9. **Testing tooling, 2026-current**: Foundry invariant tests, Echidna/Medusa fuzzing, Slither, static analysis in CI, audit scope that includes backend + signers (QuillAudits page explicitly excludes game server).
10. **Checklist by lifecycle stage** (design / build / pre-launch / live ops) with owner roles — Zealynx has checklist by domain but contract-only.
11. **Accuracy as a differentiator**: correct Ronin 2022 cause (Halborn wrong; Binance simplified), note EIP-6780 (NIST selfdestruct concern now limited), avoid unsourced stats.
12. **Player-facing vs builder-facing split**: SERPs mix both; a clear builder guide with a short "what to tell your players" section (approvals revoke, official links, wallet hygiene) covers both intents.

## 5. Notes for writing
- Do not reuse unsourced stats from Zealynx ($47M, 73%) or Halborn.
- Cite: NIST IR 8472, Ronin post-mortem (roninchain.com blog — URL 404'd via fetcher; find current URL), Verichains on Ronin Aug 2024, Elliptic on PlayDapp, Gala statement (news.gala.com), Chainalysis 2025 crypto crime report.
- Competitor domains that are direct dev-agency rivals in SERP: sdlccorp.com, brsoftech.com, orioninfosolutions.com, pixelplex.io, chainscorelabs.com.
