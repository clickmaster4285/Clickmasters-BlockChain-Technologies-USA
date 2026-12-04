import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

const K = "Case study · DeFi yield aggregator";

export default {
  slug: "case-studies",
  contentDir: "case-study-defi-yield-aggregator-seo",
  images: [
    {
      file: "yield-agg-vault-strategies-keepers.webp",
      placement: 'H2 "How the Aggregator Works"',
      alt: "Yield aggregator architecture on Arbitrum: a USDC vault issues shares to depositors and allocates to four strategy contracts (Aave USDC, Compound USDC, Curve 2pool (USDC/USDT), Convex FRAX); a keeper network harvests every four hours, sells rewards for USDC and reinvests",
      svg: () => {
        let body = "";
        body += box(80, 330, 300, 150, { title: "Depositors", sub: "USDC in, vault shares out", titleSize: 26, subSize: 18 });
        body += box(500, 300, 380, 210, { kicker: "LAYER 1", title: "USDC vault", sub: "Issues shares; share price rises as yield is added", titleSize: 30, subSize: 18, accent: true });
        body += arrow(386, 405, 492, 405, { both: true });
        const s = ["Aave USDC", "Compound USDC", "Curve 2pool (USDC/USDT)", "Convex FRAX"];
        body += text(1010, 215, "LAYER 2 · STRATEGY CONTRACTS", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        s.forEach((t, i) => {
          const y = 236 + i * 98;
          body += box(1010, y, 510, 80, { title: t, titleSize: 24 });
          body += path([[886, 405], [950, 405], [950, y + 40], [1002, y + 40]]);
        });
        body += box(500, 660, 1020, 130, { kicker: "LAYER 3 · KEEPER NETWORK", title: "Harvest every 4 hours", sub: "Claim rewards → sell for USDC → record reinvestment in the vault", titleSize: 24, subSize: 18 });
        body += arrow(690, 654, 690, 518, { color: C.muted });
        body += arrow(1265, 654, 1265, 616, { color: C.muted });
        return frame({ kicker: K, title: "Vault, strategies and keepers", body });
      },
    },
    {
      file: "yield-agg-harvest-double-count.webp",
      placement: 'H2 "The Critical Audit Finding"',
      alt: "The critical audit finding: the harvest function claimed rewards from Curve and Convex, sold them for USDC and only then recorded the reinvestment; because harvest could be re-entered during the swap before step 3, one reward event was added to the share price several times and a well-timed attacker could withdraw more than their share",
      svg: () => {
        let body = pill(80, 200, "HARVEST() BEFORE THE FIX", { size: 15, w: 1440, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        const steps = [["1 · Claim", "Rewards from Curve and Convex"], ["2 · Sell", "Rewards swapped for USDC"], ["3 · Record", "Reinvestment added to share price"]];
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 270, 440, 140, { title: t, sub: s, titleSize: 26, subSize: 18, stroke: i === 2 ? C.amber : undefined });
          if (i < 2) body += arrow(80 + i * 500 + 446, 340, 80 + (i + 1) * 500 - 6, 340);
        });
        body += box(330, 500, 940, 120, { title: "Gap: harvest() re-entered before step 3 is recorded", sub: "Nested calls during the reward swap", titleSize: 24, subSize: 18, stroke: C.red });
        body += path([[800, 416], [800, 494]], { color: C.red });
        body += box(80, 690, 680, 110, { title: "One reward counted several times", sub: "Share price inflated", titleSize: 22, subSize: 17, stroke: C.red, align: "left", pad: 28 });
        body += box(840, 690, 680, 110, { title: "Attacker deposits before, withdraws after", sub: "Other depositors pay the difference", titleSize: 22, subSize: 17, stroke: C.red, align: "left", pad: 28 });
        body += arrow(600, 626, 420, 684, { color: C.red });
        body += arrow(1000, 626, 1180, 684, { color: C.red });
        return frame({ kicker: K, title: "How one reward could be counted twice", body });
      },
    },
    {
      file: "yield-agg-harvest-fix.webp",
      placement: 'H2 "The Fix"',
      alt: "The fix for the harvest race condition: a re-entrancy guard so harvest cannot be re-entered before it records its result, and a minimum interval of one block between harvests, so each reward event is counted once; implemented in four hours and re-audited before launch",
      svg: () => {
        let body = "";
        body += box(80, 220, 700, 220, { kicker: "CHANGE 1", title: "Re-entrancy guard (mutex)", sub: "harvest() cannot be entered again until the current call has claimed, sold and recorded", titleSize: 28, subSize: 19, align: "left", pad: 32, accent: true });
        body += box(820, 220, 700, 220, { kicker: "CHANGE 2", title: "Minimum interval: 1 block", sub: "Second line of defense: one harvest per block", titleSize: 28, subSize: 19, align: "left", pad: 32, accent: true });
        body += arrow(430, 446, 760, 540, { color: C.green });
        body += arrow(1170, 446, 840, 540, { color: C.green });
        body += box(400, 550, 800, 120, { title: "Each reward event is counted once", sub: "Share price moves once per harvest", titleSize: 26, subSize: 18, stroke: C.green });
        const t = [["4 hours", "to implement"], ["Re-audited", "confirmed clean"], ["Regression test", "re-entering harvest must fail"]];
        t.forEach(([a, b], i) => {
          body += box(80 + i * 490, 720, 460, 100, { title: a, sub: b, titleSize: 22, subSize: 16 });
        });
        return frame({ kicker: K, title: "The fix: guard the harvest, limit its frequency", body });
      },
    },
  ],
};
