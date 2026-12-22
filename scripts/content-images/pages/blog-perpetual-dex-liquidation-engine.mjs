import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/perpetual-dex-liquidation-engine
// Images are written to public/images/blogs/perpetual-dex-liquidation-engine/.
// Diagrams only: no protocol logos. Figures are the article's illustrative worked
// example (content/blog-perpetual-dex-liquidation-engine-seo/code/risk-engine-example.mjs.txt).
const K = "Guide · Perpetual DEX Liquidation Engine";
const GREEN_FILL = "rgba(52,211,153,0.10)";
const RED_FILL = "rgba(248,113,113,0.10)";

export default {
  slug: "blogs/perpetual-dex-liquidation-engine",
  contentDir: "blog-perpetual-dex-liquidation-engine-seo",
  images: [
    // 1 ─ Hero
    {
      file: "perpetual-dex-liquidation-engine-hero.webp",
      placement: "Hero",
      alt: "Perpetual DEX liquidation engine architecture: an oracle and mark price feed the risk engine, which computes equity and margin for every account; the liquidation engine closes unsafe accounts through the order book or pool, then a backstop, insurance fund and auto-deleveraging; an execution protection layer bounds every order and liquidation before on-chain settlement rechecks it",
      svg: () => {
        let body = "";
        body += text(80, 200, "Perpetual DEX", { size: 54, weight: 700 });
        body += text(80, 266, "liquidation engine", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "Risk engine, margin and MEV protection", {
          size: 23,
          fill: C.muted,
        });
        [
          "Margin and mark price",
          "Partial vs full liquidation",
          "Insurance fund and ADL",
          "MEV-resistant execution",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The risk engine decides. The liquidation engine acts. The contract rechecks.",
          { size: 19, fill: C.muted },
        );
        // Right: vertical stack
        const X = 1000;
        const W = 420;
        body += box(X, 110, W, 80, {
          title: "Oracle + mark price",
          titleSize: 20,
        });
        body += arrow(X + W / 2, 192, X + W / 2, 226);
        body += box(X, 232, W, 96, {
          kicker: "RISK ENGINE",
          title: "Equity vs maintenance",
          titleSize: 21,
          accent: true,
        });
        body += arrow(X + W / 2, 330, X + W / 2, 364);
        body += box(X, 370, W, 96, {
          kicker: "LIQUIDATION ENGINE",
          title: "Book → backstop → fund → ADL",
          titleSize: 20,
        });
        body += arrow(X + W / 2, 468, X + W / 2, 502);
        body += box(X, 508, W, 96, {
          kicker: "EXECUTION PROTECTION",
          title: "Fresh prices, bounds, routing",
          titleSize: 20,
        });
        body += arrow(X + W / 2, 606, X + W / 2, 640);
        body += box(X, 646, W, 80, {
          title: "On-chain settlement rechecks",
          titleSize: 20,
          stroke: C.green,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three systems
    {
      file: "risk-liquidation-execution-systems.webp",
      placement: "Three Systems, One Solvency Guarantee",
      alt: "Three systems of a perpetual DEX: the risk engine turns positions, collateral, open orders, mark price and funding into equity, maintenance requirement and free collateral; the liquidation engine finds accounts below maintenance and closes them; the execution protection layer applies fresh signed prices, slippage bounds, deadlines and private submission; the on-chain settlement contract rechecks margin and price before any change is final",
      svg: () => {
        let body = "";
        // Inputs
        body += rect(80, 200, 300, 560, {
          fill: "rgba(96,165,250,0.06)",
          stroke: C.blue,
          dash: "6 6",
        });
        body += text(100, 232, "INPUTS", {
          size: 13,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        [
          "Positions",
          "Collateral (after haircuts)",
          "Resting orders",
          "Mark price",
          "Funding index",
          "Margin parameters",
        ].forEach((l, i) => {
          body += box(100, 254 + i * 82, 260, 66, {
            title: l,
            titleSize: 17,
          });
        });
        // Three engines
        const cols = [
          [
            440,
            "RISK ENGINE",
            "Equity, maintenance req., free collateral",
            "Accept or reject orders; flag unsafe accounts",
          ],
          [
            800,
            "LIQUIDATION ENGINE",
            "Find accounts below maintenance",
            "Partial or full close, backstop, fund, ADL",
          ],
          [
            1160,
            "EXECUTION PROTECTION",
            "Fresh signed prices, bounds, deadlines",
            "Two-step execution, private submission",
          ],
        ];
        cols.forEach(([x, k, t, s], i) => {
          body += box(x, 260, 320, 230, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: i === 0,
            top: true,
          });
          if (i < 2) body += arrow(x + 322, 375, x + 356, 375);
        });
        body += arrow(382, 375, 436, 375);
        // Settlement
        body += box(440, 580, 1040, 110, {
          kicker: "ON-CHAIN SETTLEMENT",
          title: "Rechecks price freshness and margin; reverts if any step fails",
          titleSize: 21,
          stroke: C.green,
        });
        body += arrow(1320, 492, 1320, 574);
        body += path(
          [
            [960, 578],
            [960, 540],
            [600, 540],
            [600, 494],
          ],
          { color: C.green, dash: "7 6" },
        );
        body += text(780, 530, "events update the risk state", {
          size: 15,
          fill: C.green,
          anchor: "middle",
        });
        body += text(
          960,
          740,
          "Off-chain services find work and build transactions. The on-chain check is final.",
          { size: 18, fill: C.muted, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "Three systems, one solvency guarantee",
          body,
        });
      },
    },
    // 3 ─ Account health chart
    {
      file: "account-health-falling-market.webp",
      placement: "H3 What the example shows",
      alt: "Illustrative account through a falling ETH market: equity falls from $9,000 at $3,000 to $400 at $2,800 while the maintenance requirement stays near $3,200; the account becomes liquidatable at about $2,871, crosses the backstop threshold at about $2,844 and is bankrupt at $2,790; a partial close of 35.4% at $2,868 restores 125% of maintenance, while at $2,800 no partial close is enough",
      svg: () => {
        let body = "";
        const X0 = 170,
          X1 = 1460,
          Y0 = 730,
          Y1 = 210;
        const pMax = 3000,
          pMin = 2780,
          vMax = 10000;
        const px = (p) => X0 + ((pMax - p) / (pMax - pMin)) * (X1 - X0);
        const py = (v) => Y0 - (v / vMax) * (Y0 - Y1);
        // grid + axes
        for (let v = 0; v <= 10000; v += 2000) {
          body += `<line x1="${X0}" y1="${py(v)}" x2="${X1}" y2="${py(v)}" stroke="${C.stroke}" stroke-width="1"/>`;
          body += text(X0 - 14, py(v) + 6, `$${(v / 1000).toFixed(0)}k`, {
            size: 15,
            fill: C.muted,
            anchor: "end",
          });
        }
        [3000, 2950, 2900, 2850, 2800].forEach((p) => {
          body += text(px(p), Y0 + 30, `$${p.toLocaleString("en-US")}`, {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          });
        });
        body += text((X0 + X1) / 2, Y0 + 60, "ETH mark price (falling →)", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
        });
        const pts = (arr) =>
          arr.map(([p, v], i) => `${i ? "L" : "M"}${px(p)},${py(v)}`).join(" ");
        const equity = [
          [3000, 9000],
          [2940, 6400],
          [2890, 4150],
          [2868, 3120],
          [2840, 2000],
          [2800, 400],
        ];
        const maint = [
          [3000, 3375],
          [2940, 3318],
          [2890, 3271],
          [2868, 3251],
          [2840, 3223],
          [2800, 3183],
        ];
        body += `<path d="${pts(maint.map(([p, v]) => [p, (v * 2) / 3]))}" stroke="${C.red}" stroke-width="2" stroke-dasharray="7 6" fill="none"/>`;
        body += `<path d="${pts(maint)}" stroke="${C.amber}" stroke-width="3" fill="none"/>`;
        body += `<path d="${pts(equity)}" stroke="${C.blue}" stroke-width="4" fill="none"/>`;
        equity.forEach(([p, v]) => {
          body += `<circle cx="${px(p)}" cy="${py(v)}" r="6" fill="${C.blue}"/>`;
        });
        // legend
        body += `<line x1="${X1 - 380}" y1="230" x2="${X1 - 340}" y2="230" stroke="${C.blue}" stroke-width="4"/>`;
        body += text(X1 - 330, 236, "Equity", { size: 16 });
        body += `<line x1="${X1 - 240}" y1="230" x2="${X1 - 200}" y2="230" stroke="${C.amber}" stroke-width="3"/>`;
        body += text(X1 - 190, 236, "Maintenance req.", { size: 16 });
        body += `<line x1="${X1 - 380}" y1="262" x2="${X1 - 340}" y2="262" stroke="${C.red}" stroke-width="2" stroke-dasharray="7 6"/>`;
        body += text(X1 - 330, 268, "Backstop threshold (2/3 of maintenance)", {
          size: 16,
        });
        // markers
        [
          [2871.35, "Liquidatable $2,871", C.amber, 330],
          [2843.77, "Backstop $2,844", C.red, 380],
          [2790, "Bankrupt $2,790", C.red, 430],
        ].forEach(([p, l, col, y]) => {
          body += `<line x1="${px(p)}" y1="${Y1}" x2="${px(p)}" y2="${Y0}" stroke="${col}" stroke-width="1.5" stroke-dasharray="4 5"/>`;
          body += text(px(p) - 8, y, l, {
            size: 15,
            fill: col,
            anchor: "end",
            weight: 600,
          });
        });
        // callouts
        body += box(px(2868) - 470, py(3120) + 40, 340, 92, {
          title: "Partial close 35.4% at $2,868",
          sub: "Restores 125% of maintenance; costs $325",
          titleSize: 17,
          subSize: 14,
          stroke: C.green,
        });
        body += box(X1 - 360, 455, 340, 92, {
          title: "At $2,800: 137% needed",
          sub: "No partial close is enough",
          titleSize: 17,
          subSize: 14,
          stroke: C.red,
        });
        return frame({
          kicker: K,
          title: "Illustrative account: the gap between liquidatable and bankrupt is 2.8%",
          titleSize: 36,
          body,
        });
      },
    },
    // 4 ─ Waterfall
    {
      file: "liquidation-waterfall.webp",
      placement: "The Liquidation Waterfall: Insurance Fund and Auto-Deleveraging",
      alt: "Liquidation waterfall: an account below maintenance is first reduced through the order book or pool within a price bound; if it is still unsafe below the backstop threshold, a protocol vault takes the position; if equity ends below zero, the insurance fund covers the shortfall; if the fund cannot, auto-deleveraging closes profitable opposing positions ranked by profit and leverage",
      svg: () => {
        let body = "";
        const stages = [
          [
            "1 · Close via book or pool",
            "Partial or full, within a price bound",
            "Healthy again: trader keeps the rest",
          ],
          [
            "2 · Backstop vault",
            "Below the backstop threshold: vault takes the position",
            "Vault absorbs it: no bad debt",
          ],
          [
            "3 · Insurance fund",
            "Equity below zero: fund covers the shortfall",
            "Fund covers it: loss contained",
          ],
          [
            "4 · Auto-deleveraging",
            "Fund cannot cover: close profitable opposing positions",
            "Ranked by profit and leverage; published",
          ],
        ];
        const X = 120,
          W = 640,
          H = 110,
          GAP = 34;
        stages.forEach(([t, s, ok], i) => {
          const y = 190 + i * (H + GAP);
          body += box(X, y, W, H, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: i === 0,
            stroke: i === 3 ? C.red : undefined,
          });
          if (i < 3) {
            body += arrow(X + W / 2, y + H + 2, X + W / 2, y + H + GAP - 4, {
              color: C.red,
            });
            body += text(X + W / 2 + 14, y + H + GAP / 2 + 6, "not enough", {
              size: 14,
              fill: C.red,
            });
          }
          body += arrow(X + W + 2, y + H / 2, 900, y + H / 2, {
            color: i === 3 ? C.red : C.green,
          });
          body += rect(906, y + 12, 560, H - 24, {
            fill: i === 3 ? RED_FILL : GREEN_FILL,
            stroke: i === 3 ? C.red : C.green,
          });
          body += text(930, y + H / 2 + 7, ok, { size: 19, weight: 600 });
        });
        body += text(
          120,
          790,
          "Each stage branches: resolved (right) or passed down (below). ADL is the last resort.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The liquidation waterfall",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-perpetual-dex-liquidation-engine.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Perpetual DEX liquidation engine architecture: risk engine, margin and MEV protection",
      svg: () => {
        let body = text(80, 200, "Perpetual DEX", { size: 54, weight: 700 });
        body += text(80, 266, "liquidation engine", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Risk engine, margin and MEV protection", {
          size: 22,
          fill: C.muted,
        });
        ["Margin math", "Liquidation waterfall", "MEV defenses"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
