import { C, frame, box, text, pill, arrow, sequence } from "../lib.mjs";

// Blog post: /blogs/automated-liquidity-management-concentrated-liquidity
// Images are written to public/images/blogs/automated-liquidity-management-concentrated-liquidity/.
// Diagrams only: no protocol logos. Figures in the chart come from the
// article's reference engine (code/table.mjs.txt), not from a live pool.
const K = "Guide · Automated Liquidity Management";

export default {
  slug: "blogs/automated-liquidity-management-concentrated-liquidity",
  contentDir: "blog-automated-liquidity-management-concentrated-liquidity-seo",
  images: [
    // 1 ─ Hero
    {
      file: "automated-liquidity-management-concentrated-liquidity-hero.webp",
      placement: "Hero",
      alt: "Automated liquidity management for concentrated liquidity: a price line drifts towards the edge of a liquidity range; the rebalancer observes the pool, checks guards, decides whether moving pays, plans the swap and executes it privately, and the vault contract enforces limits on the keeper",
      svg: () => {
        let body = "";
        body += text(80, 200, "Automated liquidity", { size: 50, weight: 700 });
        body += text(80, 262, "management", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "When to move a range, how much to swap, how to send it.",
          { size: 22, fill: C.muted },
        );
        ["Observe", "Guard", "Decide", "Plan", "Execute"].forEach((l, i) => {
          body += pill(80 + i * 150, 380, l, { size: 15, w: 136 });
        });
        body += text(
          80,
          486,
          "The vault contract limits what the keeper can do.",
          { size: 19, fill: C.muted },
        );
        body += text(80, 522, "No ALM removes impermanent loss or LVR.", {
          size: 19,
          fill: C.muted,
        });
        // Range band and a price path drifting to its upper edge.
        body += `<rect x="900" y="300" width="620" height="220" rx="10" fill="${C.amberDim}" stroke="${C.amber}" stroke-width="1.5" stroke-dasharray="6 6"/>`;
        body += text(1080, 290, "upper tick", {
          size: 15,
          fill: C.amber,
          anchor: "start",
        });
        body += text(1510, 546, "lower tick", {
          size: 15,
          fill: C.amber,
          anchor: "end",
        });
        body += `<rect x="900" y="300" width="620" height="44" fill="${C.amber}" opacity="0.12"/>`;
        body += text(910, 328, "edge buffer", { size: 14, fill: C.muted });
        body += `<polyline points="900,430 960,410 1010,440 1070,400 1130,415 1190,370 1250,385 1310,340 1370,350 1420,300 1470,270 1520,250" fill="none" stroke="${C.text}" stroke-width="3"/>`;
        body += `<circle cx="1420" cy="300" r="8" fill="${C.red}"/>`;
        body += text(1400, 236, "trigger", {
          size: 16,
          weight: 700,
          fill: C.red,
          anchor: "end",
        });
        body += box(900, 600, 620, 110, {
          kicker: "VAULT CONTRACT",
          title: "Keeper limits: TWAP deviation · width · cooldown",
          titleSize: 19,
          accent: true,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "automated-liquidity-manager-architecture.webp",
      placement: 'H2 "What an Automated Liquidity Manager Does"',
      alt: "Architecture of an automated liquidity manager: off-chain, an observer reads the pool's price, tick and liquidity, a TWAP and an external reference price; the policy decides to rebalance or hold with a reason; the planner computes new ticks, swap size, price limit and minimum amounts; the executor simulates on a fork and sends the transaction privately; on-chain, the vault contract checks keeper limits, then collects, removes, swaps and adds liquidity in the pool; a monitor indexes pool and vault events and raises alerts",
      svg: () => {
        let body = "";
        body += box(60, 190, 1480, 330, {
          kicker: "OFF-CHAIN",
          title: " ",
          titleSize: 10,
          top: true,
          dash: "6 6",
        });
        const steps = [
          [
            "Observer",
            "Price, tick, liquidity · TWAP · reference price · inventory",
          ],
          ["Policy", "Guards → rate limits → triggers → cost gate"],
          ["Planner", "New ticks · swap size · price limit · minimums"],
          ["Executor", "Fork simulation · private route · deadline"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 90 + i * 360;
          body += box(x, 260, 310, 150, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
            accent: i === 1,
          });
          if (i < 3) body += arrow(x + 314, 335, x + 356, 335);
        });
        body += text(
          800,
          470,
          "Every decision is logged: REBALANCE or HOLD with a reason",
          {
            size: 17,
            fill: C.muted,
            anchor: "middle",
          },
        );
        body += arrow(1245, 414, 1245, 584, { label: "rebalance()", lx: 64 });
        body += box(840, 590, 700, 150, {
          kicker: "ON-CHAIN · VAULT",
          title: "Check keeper limits, then collect → remove → swap → add",
          sub: "TWAP deviation · width · centre offset · cooldown · min out",
          titleSize: 20,
          subSize: 15,
          accent: true,
        });
        body += box(840, 766, 700, 64, {
          title: "Concentrated liquidity pool (v3 pool or v4 PoolManager)",
          titleSize: 17,
        });
        body += arrow(1190, 744, 1190, 762, { both: true });
        body += box(60, 590, 700, 150, {
          kicker: "MONITOR",
          title: "Index Swap, Mint, Burn, Collect, ModifyLiquidity",
          sub: "Time in range · idle share · cost per move · HOLD reasons · keeper liveness",
          titleSize: 20,
          subSize: 15,
        });
        body += arrow(836, 798, 764, 720, { color: C.muted, dash: "6 6" });
        body += arrow(240, 586, 240, 414, {
          color: C.muted,
          dash: "6 6",
          label: "alerts",
          lx: 40,
        });
        return frame({
          kicker: K,
          title: "The six parts of an automated liquidity manager",
          body,
        });
      },
    },
    // 3 ─ Worked example chart
    {
      file: "rebalance-swap-price-impact-idle-inventory.webp",
      placement: 'H2 "Worked Example: Price Impact and Idle Inventory"',
      alt: "Bar chart from the article's model: a vault holding 100 ETH re-centres a plus or minus 5% range at a price of 3,000 in a 0.05% pool; if the swap is sized ignoring its own price impact, the share of the vault left idle is 52.93% when the pool's active liquidity is 40,000, 36.58% at 200,000, 5.44% at 2,000,000 and 0.57% at 20,000,000; sizing the swap with impact leaves under one part in a million idle in every case",
      svg: () => {
        let body = "";
        const rows = [
          ["40,000", 52.93, 3.68],
          ["200,000", 36.58, 1.79],
          ["2,000,000", 5.44, 0.27],
          ["20,000,000", 0.57, 0.03],
        ];
        const x0 = 360;
        const maxW = 1000;
        rows.forEach(([l, idle, impact], i) => {
          const y = 240 + i * 140;
          body += text(330, y + 30, `L = ${l}`, {
            size: 22,
            weight: 700,
            anchor: "end",
          });
          body += text(330, y + 62, `sized swap moves price ${impact}%`, {
            size: 14,
            fill: C.muted,
            anchor: "end",
          });
          const w = Math.max(6, (idle / 60) * maxW);
          body += `<rect x="${x0}" y="${y}" width="${w}" height="40" rx="8" fill="${C.red}" opacity="0.85"/>`;
          body += text(x0 + w + 16, y + 28, `${idle}% idle`, {
            size: 20,
            weight: 700,
          });
          body += `<rect x="${x0}" y="${y + 52}" width="6" height="40" rx="3" fill="${C.green}"/>`;
          body += text(x0 + 22, y + 80, "< 0.0001% idle", {
            size: 18,
            weight: 700,
            fill: C.green,
          });
        });
        body += `<rect x="360" y="808" width="18" height="18" rx="4" fill="${C.red}"/>`;
        body += text(388, 823, "Swap sized ignoring its own price impact", {
          size: 17,
          fill: C.muted,
        });
        body += `<rect x="880" y="808" width="18" height="18" rx="4" fill="${C.green}"/>`;
        body += text(908, 823, "Swap sized at the post-swap price", {
          size: 17,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "Share of the vault left out of the new range",
          subtitle:
            "Model output · 100 ETH vault · ±5% range at 3,000 · 0.05% pool · not a live pool",
          body,
        });
      },
    },
    // 4 ─ Execution sequence
    {
      file: "concentrated-liquidity-rebalance-execution-sequence.webp",
      placement: 'H2 "Executing the Rebalance Safely"',
      alt: "Sequence diagram of a protected rebalance: the keeper simulates the exact transaction on a fork, then sends it through a private route; the vault checks the keeper role, cooldown, spot price against the TWAP and the new range limits; it collects fees and removes the old position from the pool, swaps with a price limit and checks the minimum output, adds liquidity to the new range with minimum amounts, checks idle inventory is under tolerance and emits a Rebalanced event that the monitor indexes",
      svg: () => {
        const parts = [
          { id: "k", label: "Keeper", sub: "Plan + fork simulation" },
          { id: "r", label: "Private route", sub: "Not the public mempool" },
          { id: "v", label: "Vault", sub: "Keeper limits", accent: true },
          { id: "p", label: "Pool", sub: "v3 pool / v4 PoolManager" },
          { id: "m", label: "Monitor", sub: "Indexer + alerts" },
        ];
        const msgs = [
          { from: "k", self: true, label: "simulate exact calldata" },
          { from: "k", to: "r", label: "signed tx, short deadline" },
          { from: "r", to: "v", label: "rebalance(lower, upper, …)" },
          { from: "v", self: true, label: "role · cooldown · TWAP · width" },
          { from: "v", to: "p", label: "collect + remove old range" },
          { from: "v", to: "p", label: "swap (sqrtPriceLimitX96)" },
          {
            from: "v",
            self: true,
            label: "amountOut ≥ minOut",
            color: C.green,
          },
          { from: "v", to: "p", label: "add to new range (min amounts)" },
          { from: "v", self: true, label: "idle < tolerance" },
          {
            from: "v",
            to: "m",
            label: "Rebalanced event",
            dash: "6 6",
            color: C.muted,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 180,
          rowH: 56,
          headH: 76,
        });
        body += text(
          80,
          872,
          "Any failed check reverts the whole transaction · the policy decides again after the cooldown",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One rebalance, one atomic transaction",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-automated-liquidity-management-concentrated-liquidity.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Automated liquidity management: how to build a concentrated liquidity rebalancer",
      svg: () => {
        let body = text(80, 200, "Automated liquidity", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "management", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "How to build a concentrated liquidity rebalancer",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["When to move", "How much to swap", "Keeper limits"].forEach(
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
