import { C, frame, box, arrow, text, pill, rect } from "../lib.mjs";

// Blog post: /blogs/concentrated-liquidity-strategy-backtesting
// Numbers come from content/blog-concentrated-liquidity-strategy-backtesting-seo/code/backtest.py.txt
// (illustrative model, run 17 Dec 2026).
const K = "Guide · Concentrated Liquidity Backtesting";

export default {
  slug: "blogs/concentrated-liquidity-strategy-backtesting",
  contentDir: "blog-concentrated-liquidity-strategy-backtesting-seo",
  images: [
    // 1 ─ Hero
    {
      file: "concentrated-liquidity-backtesting-hero.webp",
      placement: "Hero",
      alt: "How to backtest concentrated liquidity strategies: a headline APR of 147% becomes $10,153 of fees in 30 days on $100,000, measured against a hold benchmark with impermanent loss and against a rebalancing benchmark with loss-versus-rebalancing, after gas and swap costs",
      svg: () => {
        let body = "";
        body += text(80, 210, "How to backtest", { size: 50, weight: 700 });
        body += text(80, 272, "concentrated liquidity strategies", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 328, "Fees, impermanent loss, LVR and rebalancing costs", { size: 22, fill: C.muted });
        ["Event replay", "Two benchmarks", "Every cost", "Stress & out-of-sample"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 620, "Illustrative model, published method.\nNo market data, no client results.", { size: 18, lh: 27, fill: C.muted });
        const x0 = 860;
        body += rect(x0, 170, 660, 560, { r: 20, fill: C.card });
        body += text(x0 + 30, 216, "SAME POSITION, 30 DAYS, $100,000", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        const rows = [
          ["Headline APR", "147%", C.muted],
          ["Fees earned", "$10,153", C.text],
          ["Impermanent loss (vs hold)", "−$5,076", C.red],
          ["LVR (vs rebalancing)", "−$6,307", C.red],
          ["Beat holding by", "$5,077", C.green],
          ["Beat rebalancing by", "$3,846", C.green],
        ];
        rows.forEach(([l, v, col], i) => {
          const y = 270 + i * 72;
          body += text(x0 + 30, y, l, { size: 21, fill: C.muted });
          body += text(x0 + 630, y, v, { size: 26, weight: 700, fill: col, anchor: "end" });
          if (i < rows.length - 1) body += rect(x0 + 30, y + 26, 600, 1, { r: 0, fill: C.stroke, stroke: C.stroke, sw: 0 });
        });
        body += text(x0 + 30, 706, "Subtract both IL and LVR and a profitable position shows a loss.", { size: 15, fill: C.muted });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "concentrated-liquidity-backtesting-architecture.webp",
      placement: 'H2 "Designing a Backtesting Framework"',
      alt: "Concentrated liquidity backtesting architecture in seven stages: historical blockchain data (swaps, liquidity events, fee changes, gas, external prices) feeds pool-state reconstruction, then strategy simulation using only past data, position management with exact token amounts, fee calculation per swap after the protocol fee, cost calculation for gas, swap fees, slippage and failed transactions, and performance evaluation against hold and rebalancing benchmarks; reconstruction is checked against on-chain state",
      svg: () => {
        let body = "";
        const steps = [
          ["1 · DATA", "Historical chain data", "Swaps, liquidity events, fee changes, gas, prices"],
          ["2 · POOL", "Pool-state reconstruction", "Price, tick, active liquidity at every event"],
          ["3 · STRATEGY", "Strategy simulation", "Sees past data only; returns an action"],
          ["4 · POSITIONS", "Position management", "Mint, burn, collect, swap: exact amounts"],
          ["5 · FEES", "Fee calculation", "Per swap, your share, after protocol fee"],
          ["6 · COSTS", "Cost calculation", "Gas, swap fee, slippage, keepers, reverts"],
          ["7 · RESULTS", "Performance evaluation", "Net P&L vs hold and vs rebalancing; IL, LVR, time in range"],
        ];
        const ww = 320, h = 170, gx = 56;
        const xOf = (col) => 80 + col * (ww + gx);
        steps.forEach(([k, t, s], i) => {
          const row = i < 4 ? 0 : 1;
          const col = row === 0 ? i : 3 - (i - 4);
          const x = xOf(col);
          const y = 190 + row * 290;
          body += box(x, y, ww, h, { kicker: k, title: t, sub: s, titleSize: 21, subSize: 15, accent: i === 6 });
          if (row === 0 && i < 3) body += arrow(x + ww + 4, y + h / 2, x + ww + gx - 4, y + h / 2);
          if (row === 1 && i < 6) body += arrow(x - 4, y + h / 2, x - gx + 4, y + h / 2);
        });
        const x4 = xOf(3) + ww / 2;
        body += arrow(x4, 190 + h + 4, x4, 480 - 4);
        body += rect(80, 720, 1440, 90, { r: 14, fill: C.card, stroke: C.stroke });
        body += text(110, 760, "Check stage 2 against on-chain state at sample blocks. Reconcile stages 4–5 against a real position's events.", { size: 19 });
        body += text(110, 792, "The strategy in stage 3 must never see a future price, including through a full-period volatility estimate.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A backtester in seven separable stages", body });
      },
    },
    // 3 ─ Two benchmarks
    {
      file: "concentrated-liquidity-backtesting-two-benchmarks.webp",
      placement: 'H2 "A Worked Example: Gross Fees Versus Net LP Performance"',
      alt: "The same $12,474 net P&L explained two ways for an illustrative ETH/USDC ±10% position over 30 days: against holding, hold P&L $7,398 plus fees $10,153 minus impermanent loss $5,076; against rebalancing, rebalancing P&L $8,628 plus fees $10,153 minus LVR $6,307; subtracting both losses gives a wrong −$1,230",
      svg: () => {
        let body = "";
        const col = (x, head, rows, total, stroke) => {
          let s = rect(x, 190, 440, 520, { r: 18, fill: C.card, stroke, sw: 2 });
          s += text(x + 30, 236, head, { size: 14, weight: 700, fill: stroke, ls: 2 });
          rows.forEach(([l, v, c], i) => {
            const y = 300 + i * 80;
            s += text(x + 30, y, l, { size: 20, fill: C.muted });
            s += text(x + 410, y, v, { size: 28, weight: 700, fill: c, anchor: "end" });
          });
          s += rect(x + 30, 540, 380, 2, { r: 0, fill: C.stroke, stroke: C.stroke, sw: 0 });
          s += text(x + 30, 600, total[0], { size: 20, weight: 700 });
          s += text(x + 410, 600, total[1], { size: 34, weight: 700, fill: total[2], anchor: "end" });
          s += text(x + 30, 660, total[3], { size: 16, fill: C.muted, maxWidth: 380 });
          return s;
        };
        body += col(80, "AGAINST HOLDING", [["Hold P&L", "$7,398", C.text], ["+ Fees", "$10,153", C.green], ["− Impermanent loss", "$5,076", C.red]], ["Net P&L", "$12,474", C.text, "Beat holding by $5,077"], C.green);
        body += col(580, "AGAINST REBALANCING", [["Rebalancing P&L", "$8,628", C.text], ["+ Fees", "$10,153", C.green], ["− LVR", "$6,307", C.red]], ["Net P&L", "$12,474", C.text, "Beat rebalancing by $3,846"], C.blue);
        body += col(1080, "WRONG: BOTH LOSSES", [["Fees", "$10,153", C.green], ["− Impermanent loss", "$5,076", C.red], ["− LVR", "$6,307", C.red]], ["Result", "−$1,230", C.red, "Counts one cost twice: a profitable position shows a loss"], C.red);
        body += text(80, 790, "Illustrative: ETH/USDC, $100,000 at $3,000, ±10% fixed range, 30 days at 5-minute steps, 60% volatility, ETH ended +15.6%.", { size: 17, fill: C.muted });
        body += text(80, 826, "Fees are after a 25% protocol share (v3 0.05% tier). Without it the same report would show $13,537.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "One result, two correct benchmarks", body });
      },
    },
    // 4 ─ Overfitting
    {
      file: "concentrated-liquidity-backtesting-overfitting.webp",
      placement: 'H2 "Backtest Limitations and Overfitting"',
      alt: "Overfitting a concentrated liquidity range width in an illustrative model: tuned on calm paths with 45% volatility, a ±2% re-centring range earned $31,335 mean edge versus rebalancing while ±30% earned $2,659; on turbulent test paths with 90% volatility and unchanged fees, ±2% lost $17,351 and ±30% lost $1,660, so the width that won training lost most in testing",
      svg: () => {
        let body = "";
        const data = [["±2%", 31335, -17351], ["±3%", 22577, -13186], ["±5%", 14393, -8719], ["±10%", 7606, -4716], ["±20%", 3931, -2457], ["±30%", 2659, -1660]];
        const zero = 800, scale = 620 / 31335; // px per dollar
        body += text(zero - 20, 196, "← LOSS ON TEST (σ 90%)", { size: 14, weight: 700, fill: C.red, ls: 2, anchor: "end" });
        body += text(zero + 20, 196, "GAIN ON TRAINING (σ 45%) →", { size: 14, weight: 700, fill: C.green, ls: 2 });
        data.forEach(([w, tr, te], i) => {
          const y = 230 + i * 88;
          body += text(80, y + 44, w, { size: 26, weight: 700 });
          const lt = tr * scale, ln = -te * scale;
          body += rect(zero, y + 6, lt, 30, { r: 6, fill: C.green, stroke: C.green });
          body += text(zero + lt + 12, y + 30, `$${tr.toLocaleString("en-US")}`, { size: 17, fill: C.muted });
          body += rect(zero - ln, y + 42, ln, 30, { r: 6, fill: C.red, stroke: C.red });
          body += text(zero - ln - 12, y + 66, `−$${(-te).toLocaleString("en-US")}`, { size: 17, fill: C.muted, anchor: "end" });
        });
        body += rect(zero - 1, 210, 2, 540, { r: 0, fill: C.muted, stroke: C.muted, sw: 0 });
        body += text(80, 800, "Mean edge versus rebalancing (fees − LVR − costs), 60 paths each, re-centring strategy, fee yield unchanged between regimes.", { size: 17, fill: C.muted });
        body += text(80, 832, "Illustrative model. The lesson is the reversal, not the dollar amounts: test parameters on a later, different regime.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The width that won training lost most in testing", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-concentrated-liquidity-strategy-backtesting.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to backtest concentrated liquidity strategies: fees, impermanent loss, LVR and rebalancing costs, with a reproducible method",
      svg: () => {
        let body = text(80, 200, "How to backtest", { size: 54, weight: 700 });
        body += text(80, 266, "concentrated liquidity", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 322, "Fees, impermanent loss, LVR and rebalancing costs", { size: 22, fill: C.muted });
        ["Event replay", "Two benchmarks", "Every cost", "Out-of-sample"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
