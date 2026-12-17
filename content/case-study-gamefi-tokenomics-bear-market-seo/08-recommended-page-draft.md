# 08 — Recommended Page Draft

## Metadata

- **Title:** GameFi Tokenomics Case Study: +34% in a Bear Market | Clickmasters (66 chars)
- **Meta description:** How a dual-token model with compulsory sinks and activity-gated emission kept a mobile RPG's game token 34% above launch at six months, with no death spiral. (157 chars)
- **URL:** /case-studies/case-study-gamefi-tokenomics-bear-market (unchanged)
- **H1:** GameFi Tokenomics: Game Token Up 34% at Six Months, With No Death Spiral

## Items for the company to confirm

1. Source, set and period for the "industry median −91% (comparable GameFi launches)" figure, or remove it (06 §2.1). The page labels it as the client's comparison set.
2. Definition of the 32% sink-emission ratio and whether 892,000 LOOT a month covers all tournament fees (06 §2.3).
3. Exit model: average post-crash earnings ($3.55/week) are above the $2/week exit threshold; confirm the 35% exit is from the earnings distribution (06 §2.4).
4. Project timeline (not in source; sidebar shows cost only).
5. Reasons given for each sink and the bot-farming rationale for GUILD (§ The Tokenomics Design).

## Page body

# GameFi Tokenomics: Game Token Up 34% at Six Months, With No Death Spiral

**A mobile RPG with 50,000 monthly active players asked us to add play-to-earn without repeating the collapse they had watched in other games. We designed a dual-token economy where earning slows when players leave and spending stays compulsory for competitive play.** Before launch we stress-tested it against a 70% price fall. Six months after launch the in-game token traded 34% above its launch price, and monthly active players had grown to 61,200.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-at-6-months)

- Two tokens: GUILD for governance (100M hard cap) and LOOT for in-game utility
- Compulsory LOOT sinks: tournament entry, equipment repair and crafting
- $187,000 for tokenomics, smart contracts and game integration

> - **What it is:** a case study of tokenomics for a live mobile game, from the dual-token model and sinks to a bear-market stress test and six months of results.
> - **Who it is for:** game studios adding blockchain rewards, and anyone designing a token economy that has to survive a falling market.
> - **Key lesson:** a game token fails when selling outpaces spending. Tie emission to activity and make spending part of competitive play, so buying and selling fall together when players leave.

---

## The Client and the Goal

The client already had a successful mobile RPG: 50,000 monthly active players, a 4.2 App Store rating and strong retention. They wanted to add play-to-earn rewards, and they came to us because they had watched Axie Infinity's economy collapse and wanted to avoid the same outcome.

Our mandate was specific: design tokenomics that survive a 70% fall in the token price without triggering a death spiral.

### What a death spiral looks like

In a play-to-earn death spiral, a falling price cuts what players earn, so players leave, so demand for the token falls, so the price falls further. Axie Infinity is the best-known case. Its reward token, SLP, had no supply cap, and in early 2022 about [250 million SLP were being produced each day while only about 50 million were used for breeding](https://reason.com/2022/02/01/the-biggest-nft-video-games-economy-is-collapsing-because-nft-games-dont-work/). Players sold the rest, and the price fell from a mid-2021 high above $0.40 to around $0.01 by January 2022.

The wider market has been no kinder. A [ChainPlay survey of more than 3,200 GameFi projects](https://crypto.news/study-93-of-gamefi-tokens-plummet-95-from-all-time-highs/), reported in December 2024, found that 93% had failed and that their tokens had fallen an average of 95% from their all-time highs.

## The Tokenomics Design

We split the economy into two tokens with different jobs:

| | GUILD | LOOT |
|---|---|---|
| Role | Governance | In-game utility |
| Supply | 100M hard cap | Soft cap, governed by emission and sinks |
| How it is earned | Tournament achievements, not daily play | Daily gameplay |
| Emission | No inflationary emission | Activity-gated: emission scales with active play |
| Allocation notes | Team vests over 3 years with a 6-month cliff; 30% to the community treasury | Earned and spent inside the game |

Keeping governance separate from daily rewards means the token most players earn and sell is not the one that controls the game's future. Earning GUILD through tournament achievements, rather than time spent, also makes it harder to farm with bots.

### Compulsory sinks

A sink is anything that removes tokens from circulation. Most play-to-earn games make spending optional, so players simply sell. Here, LOOT is required for the activities that competitive players care about:

| Sink | LOOT cost | Why players pay |
|---|---|---|
| Tournament entry | 30 LOOT | Tournaments are where GUILD and rankings are won |
| Equipment repair | 15 LOOT | Gear wears out in competitive play |
| Crafting | 25 LOOT | Better items need crafted components |

At baseline, these sinks absorbed 32% of LOOT emission.

## The Bear-Market Stress Test

We modeled a LOOT price fall from $0.05 to $0.015, a 70% drop.

| Step in the model | Result |
|---|---|
| Player earnings | Fell from $11.85 to $3.55 a week |
| Player exits | Players earning below about $2 a week leave; the model assumed 35% of players exit |
| Emission | Activity-gated, so emission fell 35% with the player base |
| Sinks | Stayed in place: tournament entry and repair are still required for competitive play |
| Net effect | Selling pressure fell faster than demand; the modeled price stabilized at $0.018 |

The key is that both sides of the market shrink together. When players leave, they stop earning, so less LOOT is emitted and sold. The players who stay still pay to enter tournaments and repair gear, so demand does not collapse with them.

## Results at 6 Months

| Metric | Value |
|---|---|
| LOOT token price vs launch | +34% |
| Monthly active players | 61,200 (50,000 at launch) |
| Tournament participation rate | 78% of active players |
| LOOT burned monthly from tournament entry fees | 892,000 LOOT |
| Average daily play time | 47 minutes |
| Comparable GameFi launches, median price change (client comparison set) | −91% |

Figures as reported by the client six months after launch. The comparison figure is the median for the comparable GameFi launches the client tracked over the same period.

**Development cost:** $187,000 for tokenomics design, smart contracts and game integration.

## What Other Game Studios Can Take From This

1. **Start with a game people already play.** This economy was added to a game with 50,000 active players and strong retention, not used to attract them.
2. **Separate governance from rewards.** The token players earn daily should not be the one that controls the game.
3. **Gate emission on activity.** If emission falls when players leave, supply does not pile up in a downturn.
4. **Make sinks part of play.** Tournament entry and repairs are spent because players want to compete, not because a menu asks them to.
5. **Stress-test before launch.** Model a 70% price fall and decide in advance what happens to earnings, exits and emission.

## Related Pages

- [Blockchain development for gaming](/industries/blockchain-development-gaming): how we build game economies and in-game assets.
- [Token launch and DAO governance case study](/case-studies/case-study-token-launch-dao-governance): a governance token stress-tested for investor sell pressure.
- [Token economics simulator](/calculators/tools-token-economics-simulator): model emission, sinks and supply.
- [How to launch a token](/howto/how-to-launch-a-token): the steps from tokenomics to launch.
- [Smart contract development](/services/smart-contract-development): token and game contracts.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is a GameFi death spiral?

A loop where a falling token price reduces what players earn, players leave, token demand drops and the price falls further. It happens when the game emits more tokens than players need to spend, so most rewards are sold.

### How do compulsory sinks prevent a death spiral?

When players leave, they stop earning, so selling falls. They also stop entering tournaments, so sink demand falls too. Because emission and spending move together, buy and sell pressure fall together instead of selling outpacing buying.

### Why use two tokens instead of one?

Each token does one job. GUILD (governance, 100M hard cap) is earned through tournament achievements and has no inflationary emission. LOOT (utility) is earned through daily play and spent on tournaments, repairs and crafting. Reward selling hits LOOT, not the governance token.

### What is activity-gated emission?

LOOT is emitted in proportion to active play. If fewer people play, fewer tokens are created. In the stress test, a 35% player exit meant 35% less emission, so supply did not keep growing while demand fell.

### What did the stress test show?

At a 70% price fall (from $0.05 to $0.015), weekly player earnings fell from $11.85 to $3.55 and the model assumed 35% of players would leave. Emission fell with them, the sinks stayed in place, and the modeled price stabilized at $0.018.

### What did the project cost?

$187,000, covering tokenomics design, smart contracts and integration with the existing game. See [example engagements](/example-engagements) for typical budgets.

## Discuss Your Project

Adding tokens to a game, or worried an existing economy will not survive a downturn? Send us your earn and spend loops, and we will tell you where we expect it to break.

**[Book a Free Strategy Call](/contact)** · [Explore blockchain for gaming](/industries/blockchain-development-gaming)
