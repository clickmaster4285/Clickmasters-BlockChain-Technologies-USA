import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Concentrated Liquidity Market Making";

export default {
  slug: "concentrated-liquidity-market-making",
  contentDir: "concentrated-liquidity-market-making-seo",
  images: [
    // 1 ─ Hero
    {
      file: "concentrated-liquidity-market-making-hub.webp",
      placement: "Hero",
      alt: "Concentrated liquidity market making system components: a strategy engine that backtests and simulates range moves; vault or position-manager contracts with safe deposit pricing; a rebalancing keeper with limits enforced on-chain; Uniswap v4 hooks for dynamic fees and range logic; risk monitoring of fees against loss-versus-rebalancing; and treasury tooling for protocol-owned liquidity",
      svg: () => {
        let body = "";
        body += text(80, 236, "Choose the range.", { size: 48, weight: 700 });
        body += text(80, 296, "Measure what it costs.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Strategy engines, LP vaults, keepers\nand v4 hooks for Uniswap and other\nconcentrated-liquidity AMMs.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Strategy engine", "Backtests · simulation · costs"],
          ["Vault contracts", "Shares · safe deposit pricing"],
          ["Rebalancing keeper", "Limits enforced on-chain"],
          ["Uniswap v4 hooks", "Dynamic fees · range logic"],
          ["Risk monitoring", "Fees vs LVR · inventory"],
          ["Treasury tooling", "Protocol-owned liquidity"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 4 });
        });
        body += text(680, 690, "Engineers, not a market maker or investment adviser.\nYou run the strategy and keep the keys. No return figures.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Capital efficiency by range width
    {
      file: "concentrated-liquidity-capital-efficiency.webp",
      heading: "How Concentrated Liquidity Works",
      placement: 'H2 "How Concentrated Liquidity Works"',
      alt: "Capital efficiency of a concentrated liquidity position compared with a full-range position, by range width around the current price: about 4x for plus or minus 50 percent, 8x for 25 percent, 20x for 10 percent, 40x for 5 percent, 200x for 1 percent and about 4,000x for a single 0.10 percent range; the gain applies only while the price is inside the range, and an out-of-range position holds one token and earns no fees",
      svg: () => {
        let body = "";
        const rows = [
          ["±50%", 4.2, "≈ 4x"],
          ["±25%", 8.3, "≈ 8x"],
          ["±10%", 20.4, "≈ 20x"],
          ["±5%", 40.5, "≈ 40x"],
          ["±1%", 200.5, "≈ 200x"],
          ["One 0.10% range", 4002, "≈ 4,000x"],
        ];
        const x0 = 330, maxW = 640, top = 210, rh = 68;
        const lg = (v) => Math.log10(v) / Math.log10(4002);
        rows.forEach(([l, v, lab], i) => {
          const y = top + i * rh;
          const last = i === rows.length - 1;
          body += text(x0 - 24, y + 33, l, { size: 20, weight: 600, anchor: "end", fill: last ? C.amber : C.text });
          const w = Math.max(30, lg(v) * maxW);
          body += rect(x0, y + 8, w, 40, { r: 8, fill: last ? C.amberDim : C.card2, stroke: last ? C.amber : C.stroke });
          body += text(x0 + w + 16, y + 35, lab, { size: 20, weight: 700, fill: last ? C.amber : C.text });
        });
        body += text(x0, top + rows.length * rh + 26, "Log scale. Efficiency = full-range capital ÷ range capital\nfor the same depth at the current price.", { size: 15, fill: C.dim, lh: 22 });
        body += box(1200, 200, 320, 190, { kicker: "ONLY IN RANGE", title: "Out of range", sub: "Position holds one token.\nEarns no fees until the\nprice returns or it moves.", titleSize: 24, subSize: 17, accent: true });
        body += box(1200, 420, 320, 200, { kicker: "OUR DERIVATION", title: "1 − (Pa/Pb)^¼", sub: "of full-range capital, for a\nrange centred on the price\n(v3 whitepaper formulas)", titleSize: 26, subSize: 17 });
        return frame({ kicker: K, title: "Capital efficiency depends on range width", subtitle: "Uniswap's \"4,000x\" is the maximum, for a single 0.10% range (Uniswap, 23 March 2021)", body });
      },
    },
    // 3 ─ 2025–2026 changes
    {
      file: "concentrated-liquidity-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "Concentrated liquidity changes in 2025 and 2026: Uniswap v4 live on 31 January 2025; SEC drops its appeal over the vacated dealer rule in February 2025; Cetus concentrated-liquidity exploit on 22 May 2025; Cork and Bunni Uniswap v4 hook exploits in May and September 2025; SEC Project Crypto on 31 July 2025; Bunni shuts down on 22 October 2025; Uniswap protocol fees executed on 29 December 2025; SEC staff statement on non-custodial interfaces on 13 April 2026; SEC exemptive order for permissioned AMM pools trading tokenized stock on 17 September 2026; Aerodrome and Velodrome merge into Aero on 21 October 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["31 Jan 2025", "Uniswap v4 live", "Hooks, singleton, dynamic fees"],
          ["Feb 2025", "Dealer rule appeal dropped", "Rule vacated Nov 2024"],
          ["22 May 2025", "Cetus exploit", "~$223M; overflow check in math library"],
          ["May + Sep 2025", "Cork and Bunni hooks", "Losses in hook code, not v4 core"],
          ["31 Jul 2025", "SEC Project Crypto", "Policy direction, not a rule"],
          ["22 Oct 2025", "Bunni shuts down", "Audit + monitoring costs cited"],
          ["29 Dec 2025", "Uniswap fee switch", "Protocol fees cut LP share"],
          ["13 Apr 2026", "SEC interface statement", "Non-custodial UIs, conditions"],
          ["17 Sep 2026", "SEC AMM exemptive order", "Permissioned tokenized-stock pools only"],
          ["21 Oct 2026", "Aero merger", "Aerodrome + Velodrome combine"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 260;
          const hi = i === 0 || i === 6;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 160, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: Uniswap, SEC, court records, Trail of Bits, The Block", body });
      },
    },
    // 4 ─ Rebalancing loop
    {
      file: "concentrated-liquidity-rebalancing-loop.webp",
      heading: "The Rebalancing Loop",
      placement: 'H2 "The Rebalancing Loop"',
      alt: "Rebalancing loop for a concentrated liquidity strategy: observe pool price, time-weighted and reference prices, volume, fees and inventory; decide whether the expected gain covers gas, swap fees, price impact and the realized loss; simulate the transaction on a fork; guard against manipulated prices; execute privately with a price limit and minimum output; then reconcile and report against hold and rebalancing benchmarks; the vault contract enforces limits on range width, frequency, price deviation and size so a compromised keeper key cannot drain it",
      svg: () => {
        let body = "";
        const steps = [
          ["Observe", "Pool, TWAP and\nreference price,\nfees, inventory"],
          ["Decide", "Gain vs gas, swap\nfees, impact and\nrealized loss"],
          ["Simulate", "Exact transaction\non a fork of\ncurrent state"],
          ["Guard", "Stop if pool price\nstrays from the\nreference"],
          ["Execute", "Private route,\nprice limit,\nminimum output"],
          ["Reconcile", "Confirm, record\ncosts, compare\nwith benchmarks"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 242;
          const y = 230;
          const a = i === 3;
          body += rect(x, y, 218, 270, { r: 14, stroke: a ? C.amber : C.stroke, fill: a ? "#1f2033" : C.card });
          body += numCircle(x + 36, y + 40, i + 1);
          body += text(x + 20, y + 112, t, { size: 25, weight: 700 });
          body += text(x + 20, y + 158, s, { size: 17, fill: C.muted, lh: 25 });
          if (i < steps.length - 1) body += arrow(x + 219, y + 135, x + 240, y + 135, { color: C.amber });
        });
        body += rect(80, 560, 1440, 150, { r: 14, stroke: C.amber, fill: C.card });
        body += text(110, 605, "Limits live in the contract, not only in the bot", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 645, "Range width, rebalance frequency, price deviation and size are capped on-chain,", { size: 18, fill: C.text });
        body += text(110, 677, "so a compromised keeper key cannot move funds outside them. Do nothing if the gain does not cover the cost.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Rebalance only when the numbers say so", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-concentrated-liquidity-market-making.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Concentrated liquidity market making systems: range strategies, LP vaults, keepers and Uniswap v4 hooks",
      svg: () => {
        let body = text(80, 220, "Concentrated Liquidity", { size: 54, weight: 700 });
        body += text(80, 286, "Market Making Systems", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Range strategies, LP vaults, keepers and v4 hooks", { size: 22, fill: C.muted });
        ["Uniswap v3 / v4", "LP vaults", "Keepers", "LVR monitoring", "Audited"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
