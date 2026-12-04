import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

const K = "Case study · DeFi protocol launch on Arbitrum";

export default {
  slug: "case-studies",
  contentDir: "case-study-defi-protocol-launch-arbitrum-seo",
  images: [
    {
      file: "arb-vault-erc4626-architecture.webp",
      placement: 'H2 "The Architecture"',
      alt: "Architecture of an ERC-4626 yield vault on Arbitrum: depositors and yield aggregators use the standard vault interface, which allocates to pluggable Aave, Compound and Morpho strategies; Chainlink Automation keepers trigger harvests, and upgrades pass through a 3-of-5 Safe multisig and a 48-hour timelock",
      svg: () => {
        let body = "";
        body += box(80, 220, 360, 130, { title: "Depositors", sub: "Deposit once, receive vault shares", titleSize: 24, subSize: 17 });
        body += box(80, 390, 360, 130, { title: "Yield aggregators", sub: "List any ERC-4626 vault without custom work", titleSize: 24, subSize: 17 });
        body += box(560, 270, 440, 200, { kicker: "ERC-4626", title: "Vault", sub: "Deposits, withdrawals and share accounting", titleSize: 30, subSize: 18, accent: true });
        body += arrow(446, 285, 552, 330);
        body += arrow(446, 455, 552, 410);
        const strat = [["Aave strategy", "Pausable market"], ["Compound strategy", "Pausable market"], ["Morpho strategy", "Own circuit breaker"]];
        strat.forEach(([t, s], i) => {
          const y = 200 + i * 125;
          body += box(1120, y, 400, 105, { title: t, sub: s, titleSize: 22, subSize: 16, stroke: i === 2 ? C.amber : undefined });
          body += path([[1006, 370], [1060, 370], [1060, y + 52], [1112, y + 52]]);
        });
        body += box(560, 600, 440, 120, { title: "Chainlink Automation keepers", sub: "Trigger harvest and compound", titleSize: 21, subSize: 16 });
        body += arrow(780, 594, 780, 478, { color: C.muted });
        body += box(1120, 600, 400, 120, { title: "3-of-5 Safe + 48h timelock", sub: "Every upgrade visible two days ahead", titleSize: 21, subSize: 16 });
        body += path([[1114, 660], [1060, 660], [1060, 560], [940, 560], [940, 478]], { color: C.muted, dash: "6 6" });
        body += text(80, 640, "UUPS upgradeable proxy", { size: 18, fill: C.muted });
        body += text(80, 672, "Emergency pause: 1-hour timelock", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One vault interface, three yield sources", body });
      },
    },
    {
      file: "arb-vault-morpho-circuit-breaker.webp",
      placement: 'H3 "Morpho strategy circuit breaker"',
      alt: "Morpho strategy circuit breaker: Aave and Compound markets can pause themselves, Morpho Blue markets cannot, so the strategy checks the Morpho market oracle on its own and, if the check fails, stops new allocation to Morpho while Aave and Compound keep earning",
      svg: () => {
        let body = pill(80, 200, "AAVE AND COMPOUND", { size: 15, w: 640, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        body += pill(880, 200, "MORPHO BLUE", { size: 15, w: 640, ls: 2, color: C.amber });
        body += box(80, 260, 640, 150, { title: "Market can be paused", sub: "Protocol governance can stop deposits and withdrawals in an emergency", align: "left", titleSize: 24, subSize: 18, pad: 28 });
        body += box(80, 440, 640, 150, { title: "Strategy keeps running", sub: "Funds stay allocated while the oracle is healthy", align: "left", titleSize: 24, subSize: 18, pad: 28, stroke: C.green });
        body += box(880, 260, 640, 150, { title: "Permissionless, immutable, no pause", sub: "Market parameters and oracle are fixed at creation", align: "left", titleSize: 24, subSize: 18, pad: 28, stroke: C.red });
        body += box(880, 440, 640, 150, { title: "Strategy checks the oracle itself", sub: "Independent health check inside the Morpho strategy", align: "left", titleSize: 24, subSize: 18, pad: 28, accent: true });
        body += box(880, 640, 640, 130, { title: "Check fails: stop allocating to Morpho", sub: "Aave and Compound strategies keep earning", align: "left", titleSize: 22, subSize: 18, pad: 28, stroke: C.amber });
        body += arrow(1200, 416, 1200, 434);
        body += arrow(1200, 596, 1200, 634, { color: C.red });
        return frame({ kicker: K, title: "A circuit breaker for a market that cannot pause", body });
      },
    },
    {
      file: "arb-vault-tvl-growth-90-days.webp",
      placement: 'H2 "What Drove TVL Growth"',
      alt: "Vault TVL in the first 90 days: $2.1 million at day 30, $7.4 million at day 60 including $3.2 million from a yield aggregator listing in week 6, and $15.2 million at day 90, with depositors growing from 189 to 412 to 862",
      svg: () => {
        let body = "";
        const base = 760, scale = 30; // px per $1M
        const bars = [["Day 30", 2.1, "189 depositors"], ["Day 60", 7.4, "412 depositors"], ["Day 90", 15.2, "862 depositors"]];
        body += `<line x1="140" y1="${base}" x2="1460" y2="${base}" stroke="${C.stroke}" stroke-width="2"/>`;
        bars.forEach(([lbl, v, d], i) => {
          const x = 300 + i * 400, w = 220, h = v * scale;
          if (i === 1) {
            const agg = 3.2 * scale;
            body += `<rect x="${x}" y="${base - h}" width="${w}" height="${h - agg}" rx="6" fill="${C.card2}" stroke="${C.stroke}"/>`;
            body += `<rect x="${x}" y="${base - agg}" width="${w}" height="${agg}" rx="6" fill="${C.amberDim}" stroke="${C.amber}" stroke-width="2"/>`;
            body += text(x + w / 2, base - agg / 2 + 7, "$3.2M", { size: 22, weight: 700, anchor: "middle", fill: C.amber });
          } else {
            body += `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" rx="6" fill="${C.card2}" stroke="${i === 2 ? C.amber : C.stroke}" stroke-width="2"/>`;
          }
          body += text(x + w / 2, base - h - 18, `$${v}M`, { size: 32, weight: 700, anchor: "middle" });
          body += text(x + w / 2, base + 40, lbl, { size: 22, weight: 700, anchor: "middle", fill: C.amber });
          body += text(x + w / 2, base + 72, d, { size: 18, anchor: "middle", fill: C.muted });
        });
        body += box(140, 210, 400, 210, { kicker: "WEEK 6", title: "Aggregator listing", sub: "ERC-4626 compliance let a yield aggregator list the vault ($3.2M of $7.4M at day 60)", titleSize: 22, subSize: 16, accent: true });
        body += arrow(470, 426, 692, 705);
        return frame({ kicker: K, title: "TVL in the first 90 days", body });
      },
    },
  ],
};
