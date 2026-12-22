# 00 — Research Report: GameFi Tokenomics Blog

Target URL: /blogs/gamefi-tokenomics-economy-model
Research date: 22 December 2026
Supports: /services/gamefi-development-company, /services/sustainable-play-to-earn-design, /services/gamefi-smart-contract-suite

## 1. Keyword research

### Sources and limits

- **Ubersuggest:** not available. The claude.ai connector refuses its stored sign-in, so no search volume, CPC or keyword difficulty was measured. **No volume, CPC or difficulty figure appears in this package.**
- **Google Trends:** blocked. The unofficial API returned HTTP 429 three times on 22 December 2026, including after a six-minute wait, so there is no relative-interest comparison for this article.
- **Used instead:**
  - Google autocomplete (US, English).
  - Bing autocomplete; DuckDuckGo mirrors Bing.
  - YouTube autocomplete.
  - Stack Overflow question totals from the Stack Exchange API.
  - Manual SERP review.
  - Scripts: kw.mjs, with results in gamefi-kw.json and gamefi-kw2.json in the session scratchpad.

### Evidence by phrase

"Exact" means the phrase itself, or the phrase followed by more words, appeared in suggestions.

| Phrase | Google | Bing | YouTube | Stack Overflow questions | Reading |
|---|---|---|---|---|---|
| gamefi tokenomics | none | none | none | 0 | No autocomplete signal; SERP has dedicated articles (see §2) |
| sustainable gamefi economy, gamefi economic model, gamefi token emission, gamefi reward distribution, gamefi inflation, dual token gamefi, gamefi smart contract, sustainable blockchain gaming, web3 game tokenomics, play to earn tokenomics | none | none | none | 0–1 | No measurable demand for the brief's long GameFi phrases |
| gamefi development | exact | exact ("gamefi development company") | none | 0 | Owned by /services/gamefi-development-company |
| gamefi t… / gamefi e… | "gamefi tokens", "gamefi token list", "gamefi ecosystem", "gamefi play to earn" | — | "gamefi play to earn" | — | GameFi searches are mostly about tokens and projects to play or buy |
| token sinks / token sink | exact, plus "token sinks meaning", "token sink meaning" | no | none | 97 / 226 | Real definitional demand; the SO count mixes in LLM "attention sink" questions |
| dual token model | exact | exact ("dual token model cryptos") | none | 5 | Real demand |
| tokenomics design | exact, plus "template" | no | exact | 0 | Real demand, not game-specific |
| tokenomics model / tokenomics simulation | exact ("tokenomics model" under "tokenomics m…"); "tokenomics simulation" exact | "tokenomics model" | — | 0 | Real demand |
| game economy simulation | exact, plus "tool" | no | exact | 8 | Real demand from game designers |
| game economy design | "designer", "book", "course", "tool" | exact | exact | 0 | Strong, but mostly Web2 careers and books |
| in game economy | exact, plus "in game economy design" | exact | exact | 84 | Real demand, mostly specific games (GTA 6, CS2, Roblox) |
| token emission schedule | exact | none | none | 0 | Real but narrow |
| play to earn | many: apps, games, 2026, legit | many | many | 349 | Consumer intent (games to play), not design intent |

### Decision

- **Primary keyword: "GameFi tokenomics".**
  - No autocomplete tool confirms it. That is true of every long GameFi phrase in the brief, so autocomplete can't separate them.
  - It is the brief's first candidate. Every target service maps to it, and no page on the site owns it.
  - The head-term SERP has dedicated "GameFi tokenomics" articles: CryptoSlate/Footprint "GameFi Tokenomics 101", BNB Chain, arXiv, Nasdaq and MEXC. That shows it is an established topic with informational intent.
  - The case study's primary is "GameFi tokenomics case study" (scenario intent). This article is the design-and-implementation guide.
- **Secondary keywords** (phrases with measured signal, placed naturally):
  - token sink / token sinks (FAQ "What is a token sink in a game?")
  - dual token model (H2 table, FAQ)
  - tokenomics simulation (FAQ answer)
  - game economy simulation (stress-test H2)
  - token emission schedule (emission H2)
  - tokenomics model (title and H1, "economy model")
  - play-to-earn economy (body)
  - GameFi reward distribution (body)
- **Not targeted:**
  - "sustainable play-to-earn game design", "P2E tokenomics", "P2E death spiral" and "faucets and sinks" belong to /services/sustainable-play-to-earn-design.
  - "GameFi development company" belongs to the service page.
  - "GameFi security" belongs to /blogs/gamefi-security.
  - "Faucets and sinks" also returns plumbing results (kitchen faucets).

### Search intent

The intent is informational with commercial investigation. Readers are founders, product managers, economists and engineers who want to know how to design and verify a GameFi economy before they commit to a build or a vendor. The service pages carry the transactional intent.

## 2. Competitor and SERP review

A subagent read the competitor pages on 22 December 2026. Two pages failed: Cenit Medium (403) and SDLC Corp "understanding P2E models" (410).

| URL | Type | What it covers | What it lacks |
|---|---|---|---|
| https://pixelplex.io/blog/how-to-develop-tokenomics-for-crypto-games/ | Vendor blog (updated 27 Jan 2026) | Token mechanics glossary; five-step process; Decentraland, Sandbox, Alien Worlds examples | No emission schedule, no bots, simulation in one sentence, no numbers; describes game staking as validating blocks |
| https://www.bnbchain.org/en/blog/sustainable-gamefi-to-play-or-to-earn | Chain blog (Dec 2021) | Single vs multi-token; distribution; vesting "rules"; Axie case | Unsourced vesting rules; no emission control, bots, contracts or simulation |
| https://www.bnbchain.org/en/blog/the-past-present-and-future-of-tokenomics-of-web3-games | Chain blog (Oct 2022) | Dual-token comparisons (MKR, LUNA, SLP); issuance-rate formula format | No numbers; no bots, contracts or simulation |
| https://coinmarketcap.com/academy/article/web3-game-tokenomics-extrapolating-the-future-from-the-past | Publication (Jun 2023) | Taxonomy of NFT, single, dual and platform tokenomics; Mir4 daily cap | No emission schedule, bots, contracts or simulation |
| https://dev.to/roberto_mangiafico_5ed1e7/how-to-simulate-a-game-economy-before-launch-4kp6 | Vendor blog | Spreadsheet vs Machinations vs custom code vs engine | No model, no numbers; a product pitch |
| https://www.chainscorelabs.com/services/gamefi-and-metaverse/play-to-earn-economy-design/evm-play-to-earn-tokenomics-architecture | Vendor service page | Claims about vesting, simulation, anti-bot and proxies | No code or parameters; an unexplained "<5% inflation"; inconsistent timelines |
| https://blog.mexc.com/news/gamefi-2-0-why-token-economics-will-decide-the-future-of-blockchain-gaming | Exchange blog (Oct 2025) | Faucets and sinks; Illuvium, Pixels and Treasure cases | No numbers or sources; exchange promotion |
| https://cryptoslate.com/gamefi-tokenomics-101-single-token-blockchain-games/ | Publication (Footprint series) | Single-token taxonomy | Seen in the SERP only, not read in full |
| https://arxiv.org/html/2408.08895v1 | Academic (ServerFi) | Proposes a retention-reward model | Seen in the SERP only |

### Topics competitors repeat

- Faucets and sinks, described qualitatively.
- Single versus dual token.
- Distribution pie charts and vesting.
- Axie as the cautionary tale.

### The gap

None of the seven readable pages gives:

1. A reproducible economy model with stated assumptions and results.
2. Contract code that enforces an emission budget.
3. Bot-resistant reward validation: signed claims, per-account caps, forfeitable locks.
4. KPIs with example thresholds.
5. A worked comparison of reward designs under named stress scenarios.

Our own pages cover the concepts:

- /services/sustainable-play-to-earn-design has a stress-test scenario table and a currency model table.
- The case study has a single illustrative dual-token scenario.
- /blogs/gamefi-security covers the threat surface.

So the article adds what is missing everywhere: numbers from a runnable model and a tested contract, linking back to those pages for the concepts instead of repeating them.

## 3. Facts used and how they were verified

See 06-fact-check-and-evidence.md.

## 4. Original work done for this article

- **economy-model.mjs:** 158 lines, no dependencies. Three reward designs × four scenarios × 24 months, in token units only. The output tables are in the article.
- **RewardController.sol and GameToken.sol:** OpenZeppelin 5.6.1, solc 0.8.28.
- **Tests:**
  - 11 tests: unit, forgery, a fuzz test (1,000 runs) and two invariants (256 runs each); all pass.
  - Two mutants killed: removing the budget check and removing the lock check.
- **Slither 0.11.6:**
  - The first run reported reentrancy-benign and reentrancy-events on `spend()`, fixed by reordering.
  - The final run reported 4 timestamp results, which are expected for 30-day epochs.
- All runs were on 22 December 2026. The code is copied to code/*.txt.
