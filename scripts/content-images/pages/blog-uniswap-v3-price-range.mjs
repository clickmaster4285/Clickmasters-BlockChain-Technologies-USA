import { C, frame, box, arrow, text, pill, rect } from "../lib.mjs";

// Blog post: /blogs/uniswap-v3-price-range
// Images are written to public/images/blogs/uniswap-v3-price-range/ (nested dir).
const K = "Guide · Uniswap v3 Price Range";

// Numbers below come from content/blog-uniswap-v3-price-range-seo/06 (computed 11 Dec 2026).
const ROWS = [
  // width, capital efficiency, days in range at 60% vol, rebalances/yr, swap-fee cost/yr
  ["±25%", "8.3x", 65, "~6", "0.14%"],
  ["±10%", "20.4x", 10.2, "~36", "0.9%"],
  ["±5%", "40.5x", 2.5, "~144", "3.6%"],
  ["±1%", "200.5x", 0.1, "~3,600", "~90%"],
];

export default {
  slug: "blogs/uniswap-v3-price-range",
  contentDir: "blog-uniswap-v3-price-range-seo",
  images: [
    // 1 ─ Hero
    {
      file: "uniswap-v3-price-range-hero.webp",
      placement: "Hero",
      alt: "How to choose a Uniswap v3 price range: a narrower range raises capital efficiency and fee share while in range, but loss-versus-rebalancing rises by the same factor, the price leaves the range sooner and rebalancing costs grow, so the width is chosen where extra fees stop covering extra costs",
      svg: () => {
        let body = "";
        body += text(80, 210, "How to choose a", { size: 50, weight: 700 });
        body += text(80, 272, "Uniswap v3 price range", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 328, "Width, volatility, time in range and rebalancing costs", { size: 22, fill: C.muted });
        ["Capital efficiency", "Time in range", "Fees vs LVR", "Rebalancing cost"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 620, "Worked numbers and tick code.\nNo universal best range: a method.", { size: 18, lh: 27, fill: C.muted });
        // price axis with three ranges
        const x0 = 860, x1 = 1480, cx = (x0 + x1) / 2;
        body += rect(x0, 180, 620, 520, { r: 20, fill: C.card });
        body += text(x0 + 30, 226, "SAME PRICE, THREE RANGES", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        const bands = [
          ["±25%", 260, "8x depth · lasts longest", C.green],
          ["±10%", 110, "20x depth", C.blue],
          ["±1%", 14, "200x depth · leaves first", C.amber],
        ];
        bands.forEach(([l, half, s, col], i) => {
          const y = 300 + i * 120;
          body += rect(cx - half, y, half * 2, 46, { r: 10, fill: col, stroke: col });
          body += text(x0 + 30, y + 80, `${l}  ${s}`, { size: 18, fill: C.muted });
        });
        body += rect(cx - 1, 270, 2, 360, { fill: "#ffffff", stroke: "#ffffff" });
        body += text(cx, 660, "current price", { size: 15, fill: C.muted, anchor: "middle" });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Time in range
    {
      file: "uniswap-v3-time-in-range-by-width.webp",
      placement: 'H2 "Step 2: Estimate How Long the Price Stays in Range"',
      alt: "Expected time in range for a pair with 60% annual volatility: a ±25% range lasts about 65 days, ±10% about 10 days, ±5% about 2.5 days and ±1% about 2.4 hours, while capital efficiency rises from 8.3x to 200.5x; halving the width cuts the expected time in range to about a quarter",
      svg: () => {
        let body = "";
        body += text(80, 196, "E[time in range] ≈ half-width² ÷ σ²", { size: 26, weight: 700 });
        body += text(80, 232, "Illustrative pair: 60% annual volatility, no drift", { size: 18, fill: C.muted });
        const maxW = 900;
        ROWS.forEach(([w, ce, days], i) => {
          const y = 290 + i * 120;
          const len = Math.max(8, (Math.sqrt(days) / Math.sqrt(65)) * maxW);
          body += text(80, y + 40, w, { size: 26, weight: 700 });
          body += rect(220, y + 8, len, 48, { r: 8, fill: C.blue, stroke: C.blue });
          const label = days >= 1 ? `≈ ${days} days` : "≈ 2.4 hours";
          body += text(240 + len, y + 42, label, { size: 22, weight: 700 });
          body += rect(1260, y, 260, 64, { r: 12, fill: C.card });
          body += text(1290, y + 40, `${ce} depth`, { size: 20, fill: C.amber });
        });
        body += text(80, 836, "Bar length uses a square-root scale. Monte Carlo check: ±5% 2.6 days, ±10% 10.3 days. Trends and jumps usually shorten time in range.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Narrower ranges leave sooner: time in range by width", body });
      },
    },
    // 3 ─ Fees vs LVR
    {
      file: "uniswap-v3-fees-vs-lvr-scaling.webp",
      placement: 'H2 "Step 3: Check That the Pool\'s Fees Beat LVR"',
      alt: "Inside a Uniswap v3 range, fees per dollar and loss-versus-rebalancing per dollar are both multiplied by the range's capital efficiency, so narrowing does not change their ratio; the first test is whether the pool's full-range-equivalent fee yield beats sigma squared over eight, which is 4.5% a year at 60% volatility",
      svg: () => {
        let body = "";
        body += box(80, 200, 440, 170, { kicker: "FULL RANGE", title: "Fee yield f  vs  LVR σ²/8", titleSize: 24 });
        body += arrow(524, 285, 616, 285, { label: "× CE", lx: 0, ly: -16 });
        body += box(620, 200, 440, 170, { kicker: "IN RANGE, PER DOLLAR", title: "Fees × CE  vs  LVR × CE", titleSize: 24, accent: true });
        body += rect(1100, 200, 420, 170, { r: 16, fill: C.card });
        body += text(1130, 246, "SO", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(1130, 290, "Narrowing scales both.", { size: 22, weight: 700 });
        body += text(1130, 330, "The ratio stays the same.", { size: 20, fill: C.muted });
        body += rect(80, 440, 700, 280, { r: 16, fill: C.card, stroke: C.green, sw: 2 });
        body += text(110, 488, "FEES BEAT LVR (f > σ²/8)", { size: 14, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 540, "Concentration helps,", { size: 24, weight: 700 });
        body += text(110, 580, "until rebalancing costs catch up", { size: 22 });
        body += text(110, 640, "Choose width with Step 5", { size: 19, fill: C.muted });
        body += rect(820, 440, 700, 280, { r: 16, fill: C.card, stroke: C.red, sw: 2 });
        body += text(850, 488, "FEES BELOW LVR (f < σ²/8)", { size: 14, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 540, "Every narrower range", { size: 24, weight: 700 });
        body += text(850, 580, "loses faster", { size: 22 });
        body += text(850, 640, "Change the terms or do not provide", { size: 19, fill: C.muted });
        body += text(80, 836, "σ²/8 = 4.5% a year at 60% volatility, about 1.1% at 30% (Milionis et al., base model with no arbitrage fees or gas).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Concentration multiplies fees and LVR alike", body });
      },
    },
    // 4 ─ Rebalancing cost
    {
      file: "uniswap-v3-rebalancing-cost-by-width.webp",
      placement: 'H2 "Step 4: Add the Cost of Moving the Range"',
      alt: "Rebalancing cost by range width for a pair with 60% annual volatility in a 0.05% pool, counting only the swap fee on half the position: ±25% about 6 rebalances and 0.14% a year, ±10% about 36 and 0.9%, ±5% about 144 and 3.6%, ±1% about 3,600 and about 90% of the position a year, before price impact, gas and MEV",
      svg: () => {
        let body = "";
        const cols = [80, 400, 760, 1120];
        ["RANGE", "REBALANCES A YEAR", "SWAP FEES A YEAR", "DEPTH PER DOLLAR"].forEach((h, i) => {
          body += text(cols[i] + 20, 200, h, { size: 14, weight: 700, fill: C.amber, ls: 2 });
        });
        ROWS.forEach(([w, ce, , n, cost], i) => {
          const y = 230 + i * 120;
          const hot = i === 3;
          body += rect(80, y, 1440, 96, { r: 14, fill: C.card, stroke: hot ? C.red : C.card, sw: 2 });
          body += text(cols[0] + 20, y + 60, w, { size: 28, weight: 700 });
          body += text(cols[1] + 20, y + 60, n, { size: 28, weight: 700 });
          body += text(cols[2] + 20, y + 60, cost, { size: 28, weight: 700, fill: hot ? C.red : C.text });
          body += text(cols[3] + 20, y + 60, ce, { size: 24, fill: C.muted });
        });
        body += text(80, 790, "Cost grows roughly with 1 ÷ width². Price impact, gas and MEV come on top.", { size: 20 });
        body += text(80, 836, "Illustrative: 60% annual volatility, 0.05% pool, swapping half the position per rebalance (0.025% of value).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "What it costs to keep a range centred", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-uniswap-v3-price-range.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to choose a Uniswap v3 price range: capital efficiency, time in range, fees versus LVR and rebalancing costs, with worked numbers",
      svg: () => {
        let body = text(80, 200, "How to choose a", { size: 54, weight: 700 });
        body += text(80, 266, "Uniswap v3 price range", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 322, "Width, volatility, time in range and rebalancing costs", { size: 22, fill: C.muted });
        ["Capital efficiency", "Time in range", "Fees vs LVR", "Ticks"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
