import { C, frame, box, text, pill, arrow, rect, path } from "../lib.mjs";

// Blog post: /blogs/gamefi-tokenomics-economy-model
// Images are written to public/images/blogs/gamefi-tokenomics-economy-model/.
// Figures come from the article's hypothetical economy model (run 22 Dec 2026). None is data from a real game.
const K = "Guide · GameFi Tokenomics";

// Unspent tokens per active player, months 1-24, base case (from economy-model.mjs --monthly).
const SERIES = [
  {
    name: "B: fixed monthly pool",
    color: C.red,
    v: [
      610, 454, 410, 395, 392, 395, 493, 603, 719, 839, 959, 1077, 1193, 1305,
      1415, 1522, 1627, 1731, 1833, 1934, 2035, 2134, 2234, 2333,
    ],
  },
  {
    name: "A: per-action reward",
    color: C.amber,
    v: [
      430, 283, 250, 246, 255, 270, 340, 410, 477, 538, 595, 646, 692, 735, 774,
      811, 846, 880, 913, 945, 976, 1007, 1038, 1069,
    ],
  },
  {
    name: "C: sink-linked budget",
    color: C.green,
    v: [
      430, 283, 244, 231, 228, 228, 288, 343, 392, 430, 458, 475, 481, 484, 484,
      482, 479, 474, 469, 463, 457, 450, 444, 437,
    ],
  },
];

export default {
  slug: "blogs/gamefi-tokenomics-economy-model",
  contentDir: "blog-gamefi-tokenomics-economy-model-seo",
  images: [
    // 1 ─ Hero
    {
      file: "gamefi-tokenomics-economy-model-hero.webp",
      placement: "Hero",
      alt: "GameFi tokenomics: a game economy where player rewards flow out of a reward reserve and token sinks such as crafting, repairs and entry fees burn or recycle tokens, with the reward budget linked to sink spending",
      svg: () => {
        let body = "";
        body += text(80, 200, "GameFi tokenomics", { size: 56, weight: 700 });
        body += text(80, 268, "a worked economy model", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Model it, stress-test it, enforce it in contracts.",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Three reward designs",
          "Four stress tests",
          "Token sinks",
          "Tested contract",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(80, 560, "All figures are from a hypothetical game.", {
          size: 19,
          fill: C.muted,
        });
        // Economy loop
        body += box(1030, 120, 400, 90, {
          title: "Reward reserve",
          sub: "Fixed supply, no minting",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        body += box(1030, 330, 400, 90, {
          title: "Players",
          sub: "Earn rewards through play",
          titleSize: 22,
          subSize: 15,
        });
        body += box(1030, 540, 400, 110, {
          title: "Token sinks",
          sub: "Crafting, repairs, entry fees, cosmetics",
          titleSize: 22,
          subSize: 15,
        });
        body += arrow(1230, 211, 1230, 328, {
          label: "Budgeted rewards",
          lx: 110,
        });
        body += arrow(1230, 421, 1230, 538, { label: "Spending", lx: 70 });
        body += path(
          [
            [1030, 595],
            [960, 595],
            [960, 165],
            [1028, 165],
          ],
          { color: C.green },
        );
        body += text(945, 380, "50% recycled", {
          size: 15,
          fill: C.green,
          anchor: "end",
        });
        body += text(945, 404, "sets next budget", {
          size: 15,
          fill: C.muted,
          anchor: "end",
        });
        body += arrow(1432, 595, 1500, 595, { color: C.red });
        body += text(1465, 680, "50% burned", {
          size: 15,
          fill: C.red,
          anchor: "middle",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Unspent supply per player, line chart
    {
      file: "unspent-supply-per-player-three-designs.webp",
      placement: "Base-Case Results for the Three Designs",
      alt: "Hypothetical GameFi economy model: unspent tokens per active player over 24 months for three reward designs, rising to 2,333 with a fixed monthly pool, 1,069 with a per-action reward and 437 with a sink-linked budget",
      svg: () => {
        let body = "";
        const x0 = 150;
        const x1 = 1180;
        const y0 = 760;
        const y1 = 230;
        const maxV = 2500;
        const X = (m) => x0 + ((m - 1) / 23) * (x1 - x0);
        const Y = (v) => y0 - (v / maxV) * (y0 - y1);
        for (let v = 0; v <= maxV; v += 500) {
          body += `<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="${C.stroke}" stroke-width="1"/>`;
          body += text(x0 - 16, Y(v) + 6, v.toLocaleString("en-US"), {
            size: 15,
            fill: C.muted,
            anchor: "end",
          });
        }
        [1, 6, 12, 18, 24].forEach((m) => {
          body += text(X(m), y0 + 32, `Month ${m}`, {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          });
        });
        body += `<line x1="${X(6.5)}" y1="${y1 - 10}" x2="${X(6.5)}" y2="${y0}" stroke="${C.dim}" stroke-width="1.5" stroke-dasharray="6 6"/>`;
        body += text(X(6.5) + 10, y1 + 8, "Paid acquisition ends", {
          size: 14,
          fill: C.muted,
        });
        for (const s of SERIES) {
          const pts = s.v
            .map((v, i) => `${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`)
            .join(" ");
          body += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="4" stroke-linejoin="round"/>`;
          const last = s.v[s.v.length - 1];
          body += `<circle cx="${X(24)}" cy="${Y(last)}" r="7" fill="${s.color}"/>`;
        }
        // Legend with end values
        SERIES.forEach((s, i) => {
          const y = 300 + i * 130;
          body += rect(1240, y, 290, 104, { fill: C.card });
          body += `<rect x="1240" y="${y}" width="8" height="104" rx="4" fill="${s.color}"/>`;
          body += text(1266, y + 36, s.name, { size: 17, weight: 600 });
          body += text(1266, y + 80, s.v[23].toLocaleString("en-US"), {
            size: 32,
            weight: 700,
            fill: s.color,
          });
          body += text(1380, y + 80, "at month 24", {
            size: 15,
            fill: C.muted,
          });
        });
        return frame({
          kicker: K,
          title: "Unspent tokens per active player",
          subtitle:
            "Same hypothetical players and sinks, three reward designs, base case",
          body,
        });
      },
    },
    // 3 ─ Bot farm stress test
    {
      file: "bot-farm-share-of-rewards.webp",
      placement: "Stress Test Results: Acquisition, Bots and Content Droughts",
      alt: "GameFi stress test with a bot farm of 20% of players: bots take 34.9% of rewards with a per-action reward, 32.8% with a fixed pool and 9.1% with a sink-linked budget, per-account cap and forfeitable lock",
      svg: () => {
        let body = "";
        const rows = [
          ["A: per-action reward", 34.9, "Bots add new supply", C.amber],
          [
            "B: fixed monthly pool",
            32.8,
            "Bots dilute genuine players' share",
            C.red,
          ],
          [
            "C: sink-linked budget",
            9.1,
            "Per-account cap and 30-day forfeitable lock",
            C.green,
          ],
        ];
        const bx = 520;
        const bw = 900;
        rows.forEach(([name, v, note, col], i) => {
          const y = 260 + i * 170;
          body += text(80, y + 44, name, { size: 22, weight: 600 });
          body += text(80, y + 80, note, {
            size: 16,
            fill: C.muted,
            maxWidth: 400,
          });
          body += rect(bx, y, bw, 70, { fill: C.card2 });
          body += rect(bx, y, Math.max(24, (v / 40) * bw), 70, {
            fill: col,
            stroke: col,
          });
          body += text(bx + Math.max(24, (v / 40) * bw) + 18, y + 46, `${v}%`, {
            size: 28,
            weight: 700,
            fill: col,
          });
        });
        body += text(
          80,
          800,
          "Bots: 20% of genuine players from month 4, 3x activity, no spending; 60% flagged within 30 days.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Share of 24 months of rewards taken by bots",
          subtitle: "Hypothetical bot-farm stress test",
          body,
        });
      },
    },
    // 4 ─ Reward contract flow
    {
      file: "gamefi-reward-contract-flow.webp",
      placement: "How Smart Contracts Enforce the Economy",
      alt: "GameFi reward contract flow: the game server signs an activity voucher, the reward controller checks the claim window, signature, account cap and epoch budget, locks the reward for 30 days, then releases it or the anti-fraud team forfeits it, while sink spending is burned or recycled and sets the next budget",
      svg: () => {
        let body = "";
        body += box(80, 220, 300, 130, {
          title: "Game server",
          sub: "Signs an EIP-712 voucher: player, epoch, amount",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(382, 285, 478, 285, { label: "claim()", ly: -14 });
        body += box(480, 190, 440, 330, {
          title: "Reward controller checks",
          titleSize: 21,
          top: true,
          accent: true,
        });
        [
          "Epoch finished, inside claim window",
          "Voucher signed by the server key",
          "One claim per player per epoch",
          "Under the per-account cap",
          "Under the epoch budget",
        ].forEach((l, i) => {
          body += text(510, 270 + i * 48, `✓  ${l}`, {
            size: 16,
            fill: C.text,
          });
        });
        body += arrow(922, 355, 1018, 355);
        body += box(1020, 290, 240, 130, {
          title: "Locked 30 days",
          sub: "Pending reward",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(1262, 320, 1358, 250, { color: C.green });
        body += box(1360, 190, 180, 110, {
          title: "release()",
          sub: "To the player",
          titleSize: 19,
          subSize: 14,
        });
        body += arrow(1262, 390, 1358, 460, { color: C.red });
        body += box(1360, 410, 180, 130, {
          title: "forfeit()",
          sub: "Anti-fraud; stays in reserve",
          titleSize: 19,
          subSize: 14,
        });
        // Sinks loop
        body += box(480, 620, 440, 140, {
          title: "spend(): token sinks",
          sub: "50% burned, 50% back to the reserve; recorded per epoch",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(700, 618, 700, 522, {
          label: "Sets the next epoch's budget",
          lx: 150,
          lfill: C.amber,
        });
        body += box(1020, 620, 520, 140, {
          title: "Parameter changes",
          sub: "Economy multisig, 2-day delay, at most 20% per change; pauser cannot unpause",
          titleSize: 21,
          subSize: 15,
        });
        return frame({
          kicker: K,
          title: "How the reward contract enforces the model",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-gamefi-tokenomics-economy-model.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "GameFi tokenomics: a worked economy model, stress tests and the reward contracts that enforce it",
      svg: () => {
        let body = text(80, 200, "GameFi tokenomics", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "a worked economy model", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Reward designs, stress tests and the contracts that enforce them",
          { size: 22, fill: C.muted },
        );
        ["Emission budgets", "Token sinks", "Tested contract"].forEach(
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
