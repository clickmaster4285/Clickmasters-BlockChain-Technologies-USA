import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "GameFi Development Company";

export default {
  slug: "gamefi-development-company",
  contentDir: "gamefi-development-company-seo",
  images: [
    // 1 ─ Hero
    {
      file: "gamefi-development-company-hub.webp",
      placement: "Hero",
      alt: "GameFi development company services: fit check and economy model, item and currency contracts, embedded player wallets with sponsored gas, a game server bridge with capped reward vouchers, marketplace and store-ready builds, audited before launch; gameplay stays on the studio's servers",
      svg: () => {
        let body = "";
        body += text(80, 236, "Build the game.", { size: 48, weight: 700 });
        body += text(80, 296, "Add ownership after.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Economy model, item contracts, hidden\nwallets and a capped server bridge.\nGameplay stays on your servers.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Fit check + economy", "Faucets, sinks, revenue, caps"],
          ["Item contracts", "ERC-1155 / 721, crafting, rentals"],
          ["Player wallets", "Embedded, 4337, 7702, gas paid"],
          ["Server bridge", "Single-use vouchers, mint budgets"],
          ["Marketplace", "Trades, rentals, royalty data"],
          ["Store builds + audit", "Steam, iOS, Play; frozen commit"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 0 });
        });
        body += text(680, 690, "No token price, player or earnings promises. A server-side\ninventory is sometimes the better answer, and we say so.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Reference stack
    {
      file: "gamefi-reference-stack-on-off-chain.webp",
      heading: "Reference Stack: What Runs Where",
      placement: 'H2 "Reference Stack: What Runs Where"',
      alt: "GameFi reference stack: the game client and game server stay off-chain and keep gameplay, matchmaking, anti-cheat and player data; a backend layer with the server bridge, signing keys in an HSM, the indexer and monitoring connects them to the chain; on-chain contracts hold items, currency, marketplace and reward claims with mint budgets, a pause role and a timelocked multisig; the embedded wallet with sponsored gas sits between the player and the contracts",
      svg: () => {
        let body = "";
        // off-chain column
        body += rect(80, 200, 440, 500, { r: 16, stroke: C.blue, fill: "rgba(96,165,250,0.05)" });
        body += text(110, 240, "OFF-CHAIN — YOUR SERVERS", { size: 14, weight: 700, fill: C.blue, ls: 2 });
        body += box(110, 265, 380, 120, { title: "Game client", sub: "Unity · Unreal · web\ninventory, prices, confirmations", titleSize: 22, subSize: 15 });
        body += box(110, 405, 380, 140, { title: "Game server", sub: "Gameplay, matchmaking, anti-cheat,\nplayer and child data — source of truth", titleSize: 22, subSize: 15 });
        body += text(110, 590, "Never on-chain:", { size: 16, weight: 700, fill: C.red });
        body += text(110, 620, "personal data · child data ·\nstats that designers rebalance live", { size: 15, fill: C.muted, lh: 22 });
        // bridge column
        body += rect(580, 200, 440, 500, { r: 16, stroke: C.amber, fill: "#1f2033", filter: "glow" });
        body += text(610, 240, "BACKEND WE BUILD", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        [
          ["Server bridge", "signs single-use reward vouchers"],
          ["Signing keys", "HSM or MPC, rotated, budgeted"],
          ["Indexer", "mirrors inventory into game DB"],
          ["Monitoring", "spend vs budget, outflows, pause"],
        ].forEach(([t, s], i) => {
          const y = 270 + i * 105;
          body += box(610, y, 380, 90, { title: t, sub: s, titleSize: 20, subSize: 15, align: "left" });
        });
        // on-chain column
        body += rect(1080, 200, 440, 500, { r: 16, stroke: C.green, fill: "rgba(52,211,153,0.05)" });
        body += text(1110, 240, "ON-CHAIN — CONTRACTS", { size: 14, weight: 700, fill: C.green, ls: 2 });
        [
          ["Items", "ERC-1155 / ERC-721, rentals"],
          ["Currency", "only if the model justifies it"],
          ["Reward claims", "per-epoch mint budget"],
          ["Admin", "multisig + timelock + pause"],
        ].forEach(([t, s], i) => {
          const y = 270 + i * 105;
          body += box(1110, y, 380, 90, { title: t, sub: s, titleSize: 20, subSize: 15, align: "left" });
        });
        body += arrow(522, 450, 576, 450, { both: true, sw: 2 });
        body += arrow(1022, 450, 1076, 450, { both: true, sw: 2 });
        // wallet band
        body += rect(80, 725, 1440, 70, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 768, "PLAYER WALLET", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(300, 768, "Embedded at sign-up · ERC-4337 smart account · sponsored gas with per-player caps · session keys", { size: 18 });
        return frame({ kicker: K, title: "What runs where in a GameFi build", subtitle: "Gameplay stays on your servers. The chain records ownership. The backend connects them, with limits.", body });
      },
    },
    // 3 ─ Wallet flow
    {
      file: "gamefi-embedded-wallet-sponsored-gas-flow.webp",
      heading: "Player Wallets: Embedded Wallets, ERC-4337 and EIP-7702",
      placement: 'H2 "Player Wallets: Embedded Wallets, ERC-4337 and EIP-7702"',
      alt: "How a player claims an item without buying gas: the player signs in with email or a social login; the wallet provider creates an embedded wallet and an ERC-4337 smart account; the game server signs a single-use reward voucher; the client submits it with a session key; a paymaster sponsors the gas within a per-player daily cap; the reward contract checks the voucher and the epoch mint budget and mints the item; the indexer updates the game inventory. Players who bring their own wallet can use EIP-7702 for the same flow",
      svg: () => {
        let body = "";
        const steps = [
          ["Sign in", "Email or social\nlogin; no seed\nphrase"],
          ["Wallet created", "Embedded wallet +\nERC-4337 smart\naccount"],
          ["Voucher", "Game server signs\na single-use claim\nwith deadline"],
          ["Gas sponsored", "Paymaster pays,\ncapped per player\nper day"],
          ["Mint checked", "Contract checks\nsignature + epoch\nmint budget"],
          ["Inventory", "Indexer updates\nthe game database\nin seconds"],
        ];
        const w = 220, gap = 24, y = 250;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 8, i + 1, { r: 22 });
          body += box(x, y + 30, w, 190, { title: t, sub: s, titleSize: 21, subSize: 16, accent: i === 4 });
          if (i < steps.length - 1) body += arrow(x + w + 2, y + 125, x + w + gap - 2, y + 125, { sw: 2 });
        });
        body += rect(80, 540, 700, 170, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 578, "BRING YOUR OWN WALLET", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(110, 616, "EIP-7702 (Pectra, 7 May 2025) lets an existing wallet\ndelegate to audited smart-account code and keep its\naddress. Request delegation only to code you name.", { size: 17, fill: C.muted, lh: 25 });
        body += rect(820, 540, 700, 170, { r: 14, stroke: "rgba(248,113,113,0.55)", fill: "#1d1a2a" });
        body += text(850, 578, "LIMITS THAT STOP ABUSE", { size: 14, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 616, "Per-player gas caps · no sponsorship for bot-paced\nactions · vouchers expire · a stolen server key can\nmint one epoch's budget at most, then pause.", { size: 17, fill: C.muted, lh: 25 });
        body += text(80, 760, "Cash-out to money goes through a licensed partner. The studio never holds player funds or keys.", { size: 16, fill: C.dim });
        return frame({ kicker: K, title: "A reward claim with no wallet setup and no gas", subtitle: "Embedded wallet, smart account, sponsored gas and a capped reward contract", body });
      },
    },
    // 4 ─ 2025–2026 changes
    {
      file: "gamefi-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "GameFi changes in 2025 and 2026: FTC Genshin Impact loot box order on 17 January 2025; SEC staff statement on meme coins on 27 February 2025; Epic v. Apple order on US purchase links on 30 April 2025; EIP-7702 live with Pectra on 7 May 2025; amended COPPA Rule effective 23 June 2025; Immutable X closed on 11 February 2026; SEC and CFTC interpretation treating in-game items as digital collectibles effective 23 March 2026; Ronin becomes an Ethereum layer 2 in May 2026; Supreme Court takes Apple v. Epic on 30 June 2026; YGG Play and Proof of Play close in July and August 2026; Regulation Crypto Assets proposed on 18 August 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["17 Jan 2025", "FTC Genshin order", "Loot boxes: odds, under-16 consent"],
          ["27 Feb 2025", "SEC meme coin view", "Staff: collectible-like, not securities"],
          ["30 Apr 2025", "Epic v. Apple", "US iOS links to web purchases"],
          ["7 May 2025", "EIP-7702 live", "Existing wallets get gas sponsorship"],
          ["23 Jun 2025", "COPPA amended", "Compliance due 22 Apr 2026"],
          ["11 Feb 2026", "Immutable X closes", "Assets move to Immutable zkEVM"],
          ["23 Mar 2026", "SEC/CFTC release", "In-game items: digital collectibles"],
          ["May 2026", "Ronin becomes L2", "OP Stack on Ethereum, RON gas"],
          ["Jul–Aug 2026", "Studios close", "YGG Play, Proof of Play"],
          ["18 Aug 2026", "Reg Crypto Assets", "Proposed; not adopted"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 250;
          const hi = i === 3 || i === 6;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 160, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        body += text(80, 728, "Next: Supreme Court argument in Apple v. Epic on 11 January 2027. Steam still bars games that issue or exchange crypto or NFTs.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: FTC, SEC, CFTC, Supreme Court docket, Ethereum EIPs, Immutable, Ronin", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-gamefi-development-company.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "GameFi development company: game economies, item contracts, embedded player wallets and store-ready builds, audited before launch",
      svg: () => {
        let body = text(80, 220, "GameFi Development", { size: 54, weight: 700 });
        body += text(80, 286, "Company", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Economies, item contracts and wallets players never notice", { size: 22, fill: C.muted });
        ["Economy model", "Item contracts", "Embedded wallets", "Capped rewards", "Audited launch"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
