import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Gaming";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

export default {
  slug: "blockchain-development-gaming",
  contentDir: "blockchain-development-gaming-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-gaming-player-owned-item-architecture.webp",
      placement: "Hero",
      alt: "Blockchain game stack: players and marketplaces on top, a chain recording item ownership and trades, a game backend with wallets and payment partners, and game servers keeping gameplay and player data",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for gaming", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Player-owned items and rewards on a\nchain, with gameplay, matchmaking and\nplayer data kept on your own servers.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["NFT in-game assets", "Player marketplaces", "Reward economies", "Wallets without friction"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 260, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 240 });
        });
        body += stack(
          [
            { title: "Players and marketplaces", sub: "Own, trade and rent items under your rules", kicker: "WHO USES THE RECORD" },
            { title: "Chain", sub: "Item ownership, transfers, supply caps, marketplace fees", kicker: "ON-CHAIN · NO PLAYER DATA", accent: true },
            { title: "Game backend", sub: "Minting service, embedded wallets, gas sponsorship, payment partner", kicker: "INTEGRATION" },
            { title: "Your game servers", sub: "Gameplay, anti-cheat, matchmaking, accounts and age data", kicker: "OFF-CHAIN · YOUR SYSTEMS" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Running vs reduced vs closed
    {
      file: "blockchain-games-running-scaled-back-shut-down.webp",
      placement: 'H2 "Where Blockchain Games Run Today, and What Shut Down"',
      alt: "Blockchain games by status in December 2026: Gods Unchained, MapleStory N and Axie Infinity running; Guild of Guardians in maintenance and Ubisoft Quartz ended; Champions Tactics, Pirate Nation and other 2025 web3 games shut down",
      svg: () => {
        const cols = [
          {
            label: "RUNNING",
            col: C.green,
            items: [
              ["Gods Unchained", "NFT card game; moved to Immutable zkEVM in 2025"],
              ["MapleStory N", "Nexon game on Henesys, an Avalanche L1, since May 2025"],
              ["Axie Infinity", "Running with a reset economy; SLP farming removed January 2026"],
            ],
          },
          {
            label: "SCALED BACK OR ENDED",
            col: C.amber,
            items: [
              ["Guild of Guardians", "Mobile RPG launched May 2024; maintenance mode from June 2026"],
              ["Ubisoft Quartz", "Cosmetic NFTs in Ghost Recon Breakpoint; no new items after April 2022"],
            ],
          },
          {
            label: "SHUT DOWN",
            col: C.red,
            items: [
              ["Champions Tactics", "Ubisoft NFT tactics game; closure announced for 30 October 2026"],
              ["2025 closures", "Ember Sword, Nyan Heroes, Tokyo Beast, Pirate Nation and its two chains"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          const n = c.items.length;
          const bh = n === 3 ? 165 : 220;
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * (bh + 18), 460, bh, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Pattern: games that last make ownership optional and stay playable without a wallet; most closures ran out of funding first.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What is running, what scaled back, what shut down", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "blockchain-game-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Blockchain Game Projects"',
      alt: "Three failure modes of blockchain game projects: rewards that pay out more than the game earns, bridges and keys as the weak point, and a game that players, stores or regulators reject",
      svg: () => {
        const cards = [
          [
            "Rewards outrun revenue",
            [
              ["What happens", "Token issuance grows faster than sinks and new buyers; price and players fall together."],
              ["Example", "Axie cut SLP rewards in 2022 and removed SLP farming in 2026.", C.red],
              ["Prevention", "Model and stress-test the economy before writing contracts.", C.green],
            ],
          ],
          [
            "Bridges and keys",
            [
              ["What happens", "A bridge or signing setup is the single point that attackers target."],
              ["Example", "Ronin bridge, March 2022: five of nine keys used, over $600 million taken.", C.red],
              ["Prevention", "Standard bridges, independent key holders, withdrawal limits, monitoring.", C.green],
            ],
          ],
          [
            "Rejected by players or stores",
            [
              ["What happens", "Players object, stores refuse the build, or regulators see a security or gambling."],
              ["Example", "Two NFT plans for traditional games were cancelled within about a day.", C.red],
              ["Prevention", "Test with players; map store and legal rules in the first weeks.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 235, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in blockchain game projects", body });
      },
    },
    // 4 ─ Item flow
    {
      file: "blockchain-game-item-earn-trade-cash-out-flow.webp",
      placement: 'H2 "How an Owned Item Moves, Step by Step"',
      alt: "Seven steps of a player-owned game item: earned in game and validated by the server, minted to the player's wallet, metadata stored off-chain, listed on the studio marketplace, paid for through a licensed partner, cashed out through that partner, and read by the game at sign-in",
      svg: () =>
        frame({
          kicker: K,
          title: "How an owned item moves",
          subtitle: "The chain records ownership and trades. Gameplay stays on your servers; money moves through licensed partners.",
          body: timeline(
            [
              { kicker: "GAME SERVER", title: "Item earned", sub: "Result validated as it is today" },
              { kicker: "MINT", title: "Sent to wallet", sub: "Embedded wallet; studio pays the fee" },
              { kicker: "METADATA", title: "Art and stats", sub: "Stored off-chain with a content hash" },
              { kicker: "MARKETPLACE", title: "Listed and sold", sub: "Contract applies listing rules and fees", accent: true },
              { kicker: "PAYMENT", title: "Buyer pays", sub: "Licensed partner, identity and sanctions checks" },
              { kicker: "CASH-OUT", title: "Optional", sub: "Through the licensed partner, not the studio" },
              { kicker: "SIGN-IN", title: "Game reads owner", sub: "Store builds without blockchain hide it" },
            ],
            { y: 330, cardH: 190 },
          ) + text(80, 640, "Paid random drops of resellable items can meet the test for gambling. Use fixed-content packs or disclosed odds.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "blockchain-game-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Blockchain game reference architecture: what goes on-chain and what stays off-chain for items, progress, economy, trading, players and compliance",
      svg: () => {
        const rows = [
          ["Items", "Token ID, owner, item type, supply caps, rental expiry", "Art, 3D models, animations, stat tables"],
          ["Progress", "Periodic commitments of attributes or season results", "Match state, physics, moves, matchmaking"],
          ["Economy", "Token supply, emission and burn rules, fees", "Soft currency balances, pricing tests, analytics"],
          ["Trading", "Listings, sales, royalty declarations", "Fraud and bot detection, player support"],
          ["Players", "Wallet addresses", "Accounts, emails, age data, payment details, chat"],
          ["Compliance", "Address allowlists or blocklists where required", "Identity checks, screening detail, tax records"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PLAYER DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The chain holds what players must verify without trusting you. Gameplay and player data stay in your stack.",
          body,
        });
      },
    },
    // 6 ─ Store and regulation dates
    {
      file: "blockchain-game-store-and-us-regulation-dates.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Store and US rules for blockchain games by date: Steam blockchain ban 2021, FTC Epic Games settlement 2022, Google Play blockchain policy 2023, FTC Genshin Impact order 2025, amended COPPA Rule in effect 2025, SEC and CFTC digital collectibles interpretation 2026, COPPA compliance deadline 2026",
      svg: () =>
        frame({
          kicker: K,
          title: "Store and US rules for blockchain games, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "OCT 2021", title: "Steam", sub: "No games that issue or exchange crypto or NFTs" },
              { kicker: "DEC 2022", title: "FTC and Epic Games", sub: "$275M COPPA penalty, $245M refunds" },
              { kicker: "JUL 2023", title: "Google Play", sub: "Blockchain content policy: declare, disclose, no NFT loot boxes" },
              { kicker: "JAN 2025", title: "FTC Genshin order", sub: "Loot box consent for under-16s, odds disclosed" },
              { kicker: "JUN 2025", title: "COPPA Rule amended", sub: "Separate consent for third-party sharing" },
              { kicker: "MAR 2026", title: "SEC and CFTC", sub: "In-game items as digital collectibles", accent: true },
              { kicker: "APR 2026", title: "COPPA deadline", sub: "Compliance with the amended rule required" },
            ],
            { y: 330, cardH: 190 },
          ) + text(80, 640, "Marketing still matters: a collectible sold with promises of profit can be part of an investment contract.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "blockchain-game-five-stage-delivery-method.webp",
      placement: 'H2 "The LEVEL Delivery Method"',
      alt: "Five-stage blockchain game delivery: loop, legal and platform map; economy model and fit decision; wallet and chain architecture; engineering and engine integration; launch review and live operations",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Loop, legal and platforms", sub: "Platform and Obligations Register" },
              { kicker: "WEEKS 2–6", title: "Economy and fit", sub: "Economy Model and Fit Assessment, with a no-go option" },
              { kicker: "WEEKS 4–8", title: "Wallets and chain", sub: "Solution Architecture and Key Management Plan" },
              { kicker: "WEEKS 8–24", title: "Engineering and engine", sub: "Tested release, integration report, economy simulation", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Launch and live ops", sub: "Audit Report, Launch Runbook, economy dashboard" },
            ],
            { y: 320, cardH: 185 },
          ) + text(80, 620, "Each stage can end with a written decision not to continue. Launch starts capped, with monitoring and a pause control.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-gaming.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for gaming: NFT in-game assets, player marketplaces and reward economies with gameplay and player data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Gaming", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "NFT assets · Marketplaces · Economies", { size: 22, fill: C.muted });
        ["Studios", "Publishers", "Platforms"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Players and markets", titleSize: 18 },
            { title: "Chain: no player data", titleSize: 18, accent: true },
            { title: "Your game servers", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
