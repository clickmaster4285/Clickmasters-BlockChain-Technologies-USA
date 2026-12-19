<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research and checks in 01–07, 10)
SEO title: GameFi Tokenomics Case Study: Illustrative Bear-Market Design | ClickMasters
Meta description: Illustrative scenario: a dual-token model with compulsory sinks and activity-gated emission, designed to keep a mobile RPG's game token out of a death spiral.
URL: /case-studies/case-study-gamefi-tokenomics-bear-market
Breadcrumb: Home › Case Studies › GameFi Tokenomics
Primary keyword: GameFi tokenomics case study
Items marked [CONFIRM] are stripped from the published page by scripts/content-pages/build.mjs; resolve them before relying on the claim.
-->

# GameFi Tokenomics: Illustrative Game Token Design for a Bear Market

**This is an illustrative scenario, not a past client project. It shows how we would add play-to-earn to an established mobile RPG without repeating the collapses seen in other games.** The design is a dual-token economy where earning slows when players leave and spending stays compulsory for competitive play. Before launch, the economy is stress-tested against a 70% price fall to check that selling and buying shrink together.

**[Book a Free Strategy Call](/contact)** · [See what to measure](#what-to-measure)

- Two tokens: GUILD for governance (100M hard cap) and LOOT for in-game utility
- Compulsory LOOT sinks: tournament entry, equipment repair and crafting
- Cost depends on scope ([our cost guides](/cost))

> - **What it is:** an illustrative walkthrough of tokenomics for a live mobile game, from the dual-token model and sinks to a bear-market stress test.
> - **Who it is for:** game studios adding blockchain rewards, and anyone designing a token economy that has to survive a falling market.
> - **Key lesson:** a game token fails when selling outpaces spending. Tie emission to activity and make spending part of competitive play, so buying and selling fall together when players leave.

---

## The Scenario and the Goal

In this scenario, a studio already runs a successful mobile RPG with about 50,000 monthly active players, a strong App Store rating and good retention. The studio wants to add play-to-earn rewards, but has watched Axie Infinity's economy collapse and wants to avoid the same outcome.

The mandate is specific: design tokenomics that survive a 70% fall in the token price without triggering a death spiral.

### What a death spiral looks like

In a play-to-earn death spiral, a falling price cuts what players earn, so players leave, so demand for the token falls, so the price falls further. Axie Infinity is the best-known case. Its reward token, SLP, had no supply cap, and in early 2022 about [250 million SLP were being produced each day while only about 50 million were used for breeding](https://reason.com/2022/02/01/the-biggest-nft-video-games-economy-is-collapsing-because-nft-games-dont-work/). Players sold the rest, and the price fell from a mid-2021 high above $0.40 to around $0.01 by January 2022.

The wider market has been no kinder. A [ChainPlay survey of more than 3,200 GameFi projects](https://crypto.news/study-93-of-gamefi-tokens-plummet-95-from-all-time-highs/), reported in December 2024, found that 93% had failed and that their tokens had fallen an average of 95% from their all-time highs.

## The Tokenomics Design

The economy is split into two tokens with different jobs:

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

The sink prices are tuned so that a meaningful share of LOOT emission is spent back into the game rather than sold.

## The Bear-Market Stress Test

The model assumes a LOOT price fall from $0.05 to $0.015, a 70% drop, and asks what happens next.

| Step in the model | What the design is built to do |
|---|---|
| Player earnings | Fall in dollar terms with the price |
| Player exits | Players whose earnings drop below what they consider worth their time leave; the model assumes 35% of players exit |
| Emission | Activity-gated, so emission falls in line with the player base |
| Sinks | Stay in place: tournament entry and repair are still required for competitive play |
| Net effect | Selling pressure is designed to fall at least as fast as demand, so the price can find a floor instead of spiraling |

The key is that both sides of the market shrink together. When players leave, they stop earning, so less LOOT is emitted and sold. The players who stay still pay to enter tournaments and repair gear, so demand does not collapse with them.

## What to Measure

No live results are claimed for this illustrative scenario. These are the metrics we would track after launch.

| Metric | How to measure it | Why it matters |
|---|---|---|
| LOOT price versus launch | Market price against the launch reference, alongside a GameFi peer index | Shows whether the economy holds up relative to the sector |
| Sink-to-emission ratio | LOOT burned or spent in sinks divided by LOOT emitted, per week | The core health signal: if it falls, selling outpaces spending |
| Monthly active players | Unique players per month from game analytics | Tests the assumption that tokens add to an existing player base |
| Tournament participation | Share of active players entering at least one tournament | Confirms the main sink is part of normal play |
| Player exits after price moves | Churn rate in the weeks after a large price fall | Checks the stress-test exit assumption against real behavior |
| Bot and farming signals | Accounts with abnormal play patterns or reward claims | Protects GUILD distribution and emission accuracy |

Cost depends on the depth of the tokenomics modeling, the contracts and the game integration. See [our cost guides](/cost) and [example engagements](/example-engagements).

## What Other Game Studios Can Take From This

1. **Start with a game people already play.** In this scenario the economy is added to a game with an existing, engaged player base, not used to attract one.
2. **Separate governance from rewards.** The token players earn daily should not be the one that controls the game.
3. **Gate emission on activity.** If emission falls when players leave, supply does not pile up in a downturn.
4. **Make sinks part of play.** Tournament entry and repairs are spent because players want to compete, not because a menu asks them to.
5. **Stress-test before launch.** Model a 70% price fall and decide in advance what happens to earnings, exits and emission.

## Related Pages

- [Blockchain development for gaming](/industries/blockchain-development-gaming): how we build game economies and in-game assets.
- [Token launch and DAO governance case study](/case-studies/case-study-token-launch-dao-governance): a governance token stress-tested for investor sell pressure.
- [Token economics simulator](/calculators/token-economics-simulator): model emission, sinks and supply.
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

LOOT is emitted in proportion to active play. If fewer people play, fewer tokens are created. In the stress test, a 35% player exit means roughly that much less emission, so supply does not keep growing while demand falls.

### How does the stress test work?

It models a 70% price fall (from $0.05 to $0.015), estimates how player earnings drop and how many players leave, then checks whether emission and sink demand fall together. If selling would outpace spending, the sink prices or emission curve are adjusted before launch.

### What does a GameFi tokenomics project like this cost?

It depends on scope: tokenomics modeling, smart contracts and integration with the existing game. See [our cost guides](/cost) and [example engagements](/example-engagements) for typical budgets.

## Discuss Your Project

Adding tokens to a game, or worried an existing economy will not survive a downturn? Send us your earn and spend loops, and we will tell you where we expect it to break.

**[Book a Free Strategy Call](/contact)** · [Explore blockchain for gaming](/industries/blockchain-development-gaming)
