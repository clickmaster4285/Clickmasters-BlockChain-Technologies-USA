import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/how-to-scope-a-defi-protocol-mvp
// Images are written to public/images/blogs/how-to-scope-a-defi-protocol-mvp/.
const K = "Guide · Scoping a DeFi Protocol MVP";

export default {
  slug: "blogs/how-to-scope-a-defi-protocol-mvp",
  contentDir: "blog-how-to-scope-a-defi-protocol-mvp-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-scope-a-defi-protocol-mvp-hero.webp",
      placement: "Hero",
      alt: "How to scope a DeFi protocol MVP: define the financial function, choose the simplest mechanism among an AMM, lending market or yield vault, list its dependencies such as oracles, liquidity, keepers and external protocols, set the security and testing scope, then cut everything the first users do not need",
      svg: () => {
        let body = "";
        body += text(80, 210, "How to scope a", { size: 50, weight: 700 });
        body += text(80, 272, "DeFi protocol MVP", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 330, "AMM, lending market or yield vault?", {
          size: 22,
          fill: C.muted,
        });
        ["AMM", "Lending", "Vault", "Checklist"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          640,
          "Dependencies decide difficulty,\nnot the feature list.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const steps = [
          [
            "Define the financial function",
            "What users do, who takes the risk",
          ],
          ["Choose the simplest mechanism", "AMM · lending · vault · staking"],
          ["List the dependencies", "Oracles, liquidity, keepers, protocols"],
          ["Set the security scope", "Tests, simulation, independent audit"],
          ["Cut to the first release", "One mechanism, few assets, caps"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 4 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Model comparison
    {
      file: "defi-mvp-protocol-model-comparison.webp",
      placement: 'H2 "Comparing Protocol Complexity and Infrastructure Needs"',
      alt: "Qualitative comparison of DeFi MVP models: a constant-product AMM needs no oracle for the pool but high launch liquidity; an isolated lending market depends heavily on oracles and liquidators; an ERC-4626 yield vault inherits the risk of every strategy's protocol and needs harvest keepers; single-asset staking is simplest technically but has emission risk; perpetuals need low-latency oracles, fast liquidations and an insurance fund",
      svg: () => {
        let body = "";
        const cols = ["Oracle", "Launch liquidity", "Keepers", "External risk"];
        const rows = [
          ["Constant-product AMM", [0, 3, 0, 1]],
          ["Isolated lending market", [3, 2, 3, 2]],
          ["ERC-4626 yield vault", [2, 1, 2, 3]],
          ["Single-asset staking", [0, 1, 0, 1]],
          ["Perpetuals", [3, 3, 3, 2]],
        ];
        const labels = ["None", "Low", "Medium", "High"];
        cols.forEach((c, j) => {
          body += text(640 + j * 230, 190, c, {
            size: 17,
            weight: 700,
            fill: C.amber,
            anchor: "middle",
          });
        });
        rows.forEach(([name, vals], i) => {
          const y = 230 + i * 106;
          body += rect(80, y, 1440, 86, { r: 12, fill: C.card });
          body += text(110, y + 52, name, { size: 21, weight: 700 });
          vals.forEach((v, j) => {
            const cx = 640 + j * 230;
            const fill = [C.muted, C.green, C.amber, C.red][v];
            body += rect(cx - 90, y + 24, 180, 38, {
              r: 19,
              fill: "none",
              stroke: fill,
              sw: 2,
            });
            body += text(cx, y + 50, labels[v], {
              size: 16,
              weight: 700,
              fill,
              anchor: "middle",
            });
          });
        });
        body += text(
          80,
          810,
          "Qualitative guide only: actual effort depends on your design, chain and how much audited code you reuse.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What each DeFi model depends on",
          body,
        });
      },
    },
    // 3 ─ In vs later
    {
      file: "defi-mvp-first-release-scope.webp",
      placement: 'H2 "Decide What Belongs in the First Release"',
      alt: "What belongs in a DeFi MVP and what usually waits: in the first release one mechanism, two to five well-understood assets, one chain, conservative caps, oracles with staleness and deviation checks, multisig with timelock and pause guardian, monitoring and a bug bounty; later a second mechanism, long-tail collateral, multi-chain deployment, on-chain token governance and emission-funded incentive programmes",
      svg: () => {
        let body = "";
        const now = [
          "One mechanism",
          "2–5 well-understood assets",
          "One chain",
          "Conservative caps",
          "Oracles with checks",
          "Multisig, timelock, pause",
          "Monitoring and bounty",
        ];
        const later = [
          "A second mechanism",
          "Long-tail collateral",
          "Multi-chain and bridges",
          "High caps",
          "Custom oracle networks",
          "On-chain token governance",
          "Emission-funded incentives",
        ];
        body += box(80, 160, 680, 80, {
          kicker: "IN THE MVP",
          title: "Needed for users or for safety",
          titleSize: 19,
          accent: true,
        });
        body += box(840, 160, 680, 80, {
          kicker: "USUALLY LATER",
          title: "Added once there is a track record",
          titleSize: 19,
        });
        now.forEach((t, i) => {
          body += rect(80, 262 + i * 74, 680, 60, { r: 10, fill: C.card });
          body += text(110, 300 + i * 74, "✓  " + t, {
            size: 19,
            fill: C.green,
            weight: 600,
          });
        });
        later.forEach((t, i) => {
          body += rect(840, 262 + i * 74, 680, 60, { r: 10, fill: C.card });
          body += text(870, 300 + i * 74, "→  " + t, {
            size: 19,
            fill: C.muted,
            weight: 600,
          });
        });
        return frame({
          kicker: K,
          title: "What ships first, and what waits",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-how-to-scope-a-defi-protocol-mvp.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to scope a DeFi protocol MVP: AMM, lending market or yield vault",
      svg: () => {
        let body = text(80, 200, "How to scope a", { size: 54, weight: 700 });
        body += text(80, 266, "DeFi protocol MVP", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "AMM, lending market or yield vault?", {
          size: 22,
          fill: C.muted,
        });
        ["AMM", "Lending", "Vault", "Checklist"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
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
