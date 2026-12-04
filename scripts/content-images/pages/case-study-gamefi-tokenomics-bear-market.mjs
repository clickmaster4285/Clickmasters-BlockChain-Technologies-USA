import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

const K = "Case study · GameFi tokenomics";

export default {
  slug: "case-studies",
  contentDir: "case-study-gamefi-tokenomics-bear-market-seo",
  images: [
    {
      file: "gamefi-loot-dual-token-sinks.webp",
      placement: 'H2 "The Tokenomics Design"',
      alt: "Dual-token GameFi model: GUILD is the governance token with a 100 million hard cap, earned through tournament achievements with no inflationary emission; LOOT is the utility token earned through daily play with activity-gated emission and spent on compulsory sinks of 30 LOOT for tournament entry, 15 LOOT for equipment repair and 25 LOOT for crafting",
      svg: () => {
        let body = "";
        body += box(80, 210, 600, 260, { title: "GUILD · governance token", sub: "100M hard cap · earned through tournament achievements · no inflationary emission · team vests 3 years, 6-month cliff · 30% community treasury", titleSize: 32, subSize: 18, accent: true });
        body += box(920, 210, 600, 260, { title: "LOOT · utility token", sub: "Soft cap · earned through daily gameplay · activity-gated emission: fewer players, less LOOT created", titleSize: 32, subSize: 18, accent: true });
        body += box(720, 280, 160, 110, { title: "Tournaments", sub: "win GUILD", titleSize: 18, subSize: 15, pad: 10 });
        body += arrow(714, 335, 686, 335);
        body += text(920, 740, "COMPULSORY SINKS: LOOT REMOVED FROM CIRCULATION", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        const sinks = [["Tournament entry", "30 LOOT"], ["Equipment repair", "15 LOOT"], ["Crafting", "25 LOOT"]];
        sinks.forEach(([t, v], i) => {
          const x = 920 + i * 205;
          body += box(x, 545, 190, 150, { title: v, sub: t, titleSize: 28, subSize: 16, pad: 12, stroke: C.red });
          body += arrow(x + 95, 476, x + 95, 538, { color: C.red });
        });
        body += text(920, 784, "Baseline: sinks absorb 32% of LOOT emission", { size: 20, weight: 600, fill: C.text });
        body += text(80, 560, "Why two tokens", { size: 22, weight: 700 });
        body += text(80, 600, "The token players earn and sell every day (LOOT)", { size: 19, fill: C.muted });
        body += text(80, 630, "is not the one that governs the game (GUILD).", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Two tokens, compulsory sinks", body });
      },
    },
    {
      file: "gamefi-loot-death-spiral-vs-sinks.webp",
      placement: 'H3 "What a death spiral looks like"',
      alt: "Death spiral compared with this design: in a typical play-to-earn economy, a falling price cuts earnings, players leave, token demand falls and the price falls further; with activity-gated emission and compulsory sinks, players who leave stop earning and stop paying sinks, so selling and buying fall together",
      svg: () => {
        let body = pill(80, 200, "TYPICAL PLAY-TO-EARN", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 200, "THIS DESIGN", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const loop = [["Price falls", 130, 290], ["Earnings fall", 450, 290], ["Players leave", 450, 560], ["Demand falls", 130, 560]];
        loop.forEach(([t, x, y]) => (body += box(x, y, 260, 110, { title: t, titleSize: 24, stroke: C.red })));
        body += arrow(396, 345, 444, 345, { color: C.red });
        body += arrow(580, 406, 580, 554, { color: C.red });
        body += arrow(444, 615, 396, 615, { color: C.red });
        body += arrow(260, 554, 260, 406, { color: C.red });
        body += text(420, 770, "Emission keeps flowing, so selling outpaces buying", { size: 18, fill: C.muted, anchor: "middle" });
        body += box(840, 290, 680, 110, { title: "Players leave", sub: "Fewer active players", titleSize: 24, subSize: 17 });
        body += box(840, 470, 320, 150, { title: "Emission falls", sub: "Activity-gated: less LOOT earned and sold", titleSize: 22, subSize: 16, stroke: C.green });
        body += box(1200, 470, 320, 150, { title: "Sink demand falls", sub: "Fewer tournament entries and repairs", titleSize: 22, subSize: 16, stroke: C.green });
        body += arrow(1000, 406, 1000, 464, { color: C.green });
        body += arrow(1360, 406, 1360, 464, { color: C.green });
        body += box(840, 660, 680, 110, { title: "Selling and buying fall together", sub: "Players who stay still pay to compete", titleSize: 24, subSize: 17, accent: true });
        body += arrow(1000, 626, 1000, 654, { color: C.green });
        body += arrow(1360, 626, 1360, 654, { color: C.green });
        return frame({ kicker: K, title: "Breaking the death-spiral loop", body });
      },
    },
    {
      file: "gamefi-loot-stress-test-70-percent.webp",
      placement: 'H2 "The Bear-Market Stress Test"',
      alt: "Bear-market stress test: LOOT price falls 70% from $0.05 to $0.015, weekly player earnings fall from $11.85 to $3.55, the model assumes 35% of players exit, activity-gated emission falls 35%, compulsory sinks remain, and the modeled price stabilizes at $0.018",
      svg: () => {
        const steps = [
          ["Price −70%", "$0.05 → $0.015"],
          ["Earnings", "$11.85 → $3.55 a week"],
          ["Players exit", "35% modeled (below ~$2 a week)"],
          ["Emission −35%", "Activity-gated, falls with players"],
          ["Sinks stay", "Tournament and repair still required"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 296;
          body += box(x, 300, 256, 210, { kicker: `STEP ${i + 1}`, title: t, sub: s, titleSize: 24, subSize: 17, pad: 16, stroke: i < 3 ? C.red : C.green });
          if (i < 4) body += arrow(x + 260, 405, x + 292, 405);
        });
        body += path([[1376, 516], [1376, 590], [800, 590], [800, 616]], { color: C.green });
        body += box(480, 622, 640, 140, { kicker: "MODELED RESULT", title: "Price stabilizes at $0.018", sub: "Selling pressure fell faster than demand", titleSize: 28, subSize: 18, accent: true });
        return frame({ kicker: K, title: "Stress test: a 70% price fall", body });
      },
    },
  ],
};
