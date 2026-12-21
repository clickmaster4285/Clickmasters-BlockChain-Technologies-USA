import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/cross-chain-yield-aggregator-architecture
// Images are written to public/images/blogs/cross-chain-yield-aggregator-architecture/.
// Diagrams only: no protocol or bridge logos. Figures are the article's illustrative
// worked example (content/blog-cross-chain-yield-aggregator-architecture-seo/code/net-yield.mjs.txt).
const K = "Guide · Cross-Chain Yield Aggregator Architecture";
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };
const RED = { fill: "rgba(248,113,113,0.12)", color: C.red };
const MUTED = C.muted;

export default {
  slug: "blogs/cross-chain-yield-aggregator-architecture",
  contentDir: "blog-cross-chain-yield-aggregator-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "cross-chain-yield-aggregator-architecture-hero.webp",
      placement: "Hero",
      alt: "Cross-chain yield aggregator: a hub vault on the home chain holds the ledger and share price, a router proposes moves, a policy layer checks caps and pauses, and capital travels through bridge routes to spoke strategies on two other chains, which report their value back to the hub",
      svg: () => {
        let body = "";
        body += text(80, 200, "Cross-chain yield", { size: 52, weight: 700 });
        body += text(80, 264, "aggregator architecture", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Net yield, liquidity routing and bridge risk", {
          size: 23,
          fill: C.muted,
        });
        [
          "Net yield, not headline APY",
          "Liquidity routing",
          "Capital in transit",
          "Failure handling",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The router proposes. The policy layer permits. The hub keeps the books.",
          { size: 19, fill: C.muted },
        );
        body += box(1010, 130, 300, 76, {
          title: "Router + policy",
          titleSize: 20,
        });
        body += arrow(1160, 208, 1160, 262);
        body += box(940, 268, 440, 120, {
          kicker: "HUB VAULT · HOME CHAIN",
          title: "Ledger and share price",
          titleSize: 22,
          accent: true,
        });
        [
          [860, "Spoke strategy", "Chain B"],
          [1230, "Spoke strategy", "Chain C"],
        ].forEach(([x, t, s]) => {
          body += box(x, 590, 300, 100, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 16,
          });
          body += arrow(1160, 390, x + 110, 584, {
            label: "bridge route",
            lsize: 14,
            lx: x < 1000 ? -95 : 105,
          });
          body += arrow(x + 190, 586, 1160 + (x < 1000 ? -40 : 40), 394, {
            color: C.green,
            dash: "7 6",
          });
        });
        body += text(1160, 740, "Spokes report value back to the hub", {
          size: 16,
          fill: C.green,
          anchor: "middle",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Hub-and-spoke reference architecture
    {
      file: "hub-and-spoke-yield-architecture.webp",
      placement:
        "The Reference Architecture: Hub Ledger, Spoke Strategies, Off-Chain Router",
      alt: "Hub-and-spoke cross-chain yield architecture: the off-chain router proposes a move, the on-chain policy layer checks protocol, bridge and chain caps, the hub vault sends capital through a bridge route to a spoke strategy, the spoke deposits through protocol adapters, and the spoke reports its total value back to the hub, which updates the share price",
      svg: () => {
        let body = "";
        // Off-chain column
        body += rect(80, 200, 330, 560, {
          fill: "rgba(96,165,250,0.06)",
          stroke: C.blue,
          dash: "6 6",
        });
        body += text(100, 232, "OFF-CHAIN", {
          size: 13,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += box(110, 260, 270, 150, {
          title: "Router",
          sub: "Rates, rate models, depth, costs on every chain",
          titleSize: 21,
          subSize: 15,
        });
        body += box(110, 450, 270, 130, {
          title: "Keepers",
          sub: "Execute approved moves, retry steps",
          titleSize: 21,
          subSize: 15,
        });
        body += box(110, 620, 270, 110, {
          title: "Monitoring",
          sub: "Positions, transit, dependency health",
          titleSize: 19,
          subSize: 14,
        });
        // Home chain
        body += box(500, 230, 420, 130, {
          kicker: "POLICY LAYER",
          title: "Caps per protocol, bridge and chain; pauses",
          titleSize: 19,
        });
        body += box(500, 430, 420, 200, {
          kicker: "HUB VAULT · ERC-4626 / ERC-7540",
          title: "Ledger: idle, in transit, deployed, last report",
          sub: "Share price computed here only",
          titleSize: 20,
          subSize: 16,
          accent: true,
        });
        body += arrow(380, 335, 494, 295, {
          label: "propose",
          lsize: 14,
          ly: -22,
        });
        body += arrow(710, 362, 710, 424, {
          label: "permit",
          lsize: 14,
          lx: 40,
          ly: 4,
        });
        body += path([
          [380, 515],
          [494, 515],
        ]);
        // Spokes
        [
          [200, "Chain B"],
          [500, "Chain C"],
        ].forEach(([y, chain]) => {
          body += box(1180, y, 340, 210, {
            kicker: `SPOKE STRATEGY · ${chain.toUpperCase()}`,
            title: "Receive, deploy, report",
            titleSize: 20,
            top: true,
          });
          ["Adapter → lending pool", "Adapter → AMM pool"].forEach((l, i) => {
            body += pill(1200, y + 110 + i * 44, l, {
              size: 14,
              w: 300,
              fill: "rgba(96,165,250,0.12)",
              color: C.blue,
            });
          });
          const yc = y + 80;
          body += arrow(922, 500, 1174, yc, {
            label: "bridge route",
            lsize: 14,
            ly: -14,
          });
          body += arrow(1174, yc + 70, 922, 590, {
            color: C.green,
            dash: "7 6",
          });
        });
        body += text(1050, 790, "Dashed: value reports back to the hub", {
          size: 16,
          fill: C.green,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "Hub ledger, spoke strategies, off-chain router",
          body,
        });
      },
    },
    // 3 ─ Advertised vs net yield
    {
      file: "advertised-vs-net-yield.webp",
      placement: "H3 What the example shows",
      alt: "Advertised versus net yield for a 7.9% pool against a 4.6% pool: at $250,000 the net rate is 6.37% but the move loses $337 over 30 days after $700 of round-trip costs; at $2 million the deposit lowers the rate to 5.37% net and gains $566; at $6 million the rate falls to 3.81% net, below the 4.6% alternative, and loses $4,596",
      svg: () => {
        let body = "";
        const X0 = 380;
        const PX = 110; // px per percentage point, 8% = 880px
        const rows = [
          ["Advertised", "chain B, any size", 7.9, null, {}],
          [
            "$250,000",
            "net after costs and risk",
            6.37,
            "−$337 in 30 days",
            RED,
          ],
          [
            "$2,000,000",
            "net after costs and risk",
            5.37,
            "+$566 in 30 days",
            GREEN,
          ],
          [
            "$6,000,000",
            "net after costs and risk",
            3.81,
            "−$4,596 in 30 days",
            RED,
          ],
        ];
        rows.forEach(([label, sub, v, res, col], i) => {
          const y = 230 + i * 130;
          body += text(80, y + 36, label, { size: 24, weight: 700 });
          body += text(80, y + 64, sub, { size: 15, fill: MUTED });
          const w = v * PX;
          body += rect(X0, y + 8, w, 64, {
            fill: i === 0 ? "rgba(148,163,184,0.18)" : C.amberDim,
            stroke: i === 0 ? MUTED : C.amber,
            r: 10,
          });
          body += text(X0 + w + 16, y + 50, `${v.toFixed(2)}%`, {
            size: 22,
            weight: 700,
            fill: i === 0 ? MUTED : C.text,
          });
          if (res)
            body += pill(1340, y + 22, res, { size: 15, w: 220, ...col });
        });
        const xa = X0 + 4.6 * PX;
        body += `<line x1="${xa}" y1="210" x2="${xa}" y2="740" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="8 7"/>`;
        body += text(xa, 770, "Chain A: 4.6%, already deployed", {
          size: 17,
          fill: C.blue,
          anchor: "middle",
          weight: 600,
        });
        body += text(
          80,
          830,
          "Illustrative inputs. Round trip $700; incentives sold at a 20% haircut; 0.75%/yr risk charge.",
          { size: 17, fill: MUTED },
        );
        return frame({
          kicker: K,
          title: "Advertised 7.9% versus what each position earns",
          body,
        });
      },
    },
    // 4 ─ Rebalance states and failure branches
    {
      file: "rebalance-failure-states.webp",
      placement: "When a Bridge or Destination Protocol Fails",
      alt: "The states of one cross-chain rebalance: withdrawn on the source, in transit, received on the spoke, deployed and reported; failures branch off each state: a delayed message stays in transit and uses the route's recovery path, a reverted deposit holds funds idle on the spoke, an exploited protocol triggers emergency withdrawal and a mark-down, and a missing report applies the staleness rule",
      svg: () => {
        let body = "";
        const states = [
          "Withdrawn on source",
          "In transit",
          "Received on spoke",
          "Deployed",
          "Reported to hub",
        ];
        const W = 250;
        const GAP = 47;
        const Y = 220;
        states.forEach((s, i) => {
          const x = 80 + i * (W + GAP);
          body += box(x, Y, W, 96, {
            title: s,
            titleSize: 19,
            accent: i === 4,
          });
          if (i < 4) body += arrow(x + W + 2, Y + 48, x + W + GAP - 4, Y + 48);
        });
        const fails = [
          [
            1,
            "Message delayed",
            "Keep in-transit state, use the route's recovery path, stop sends on that route",
          ],
          [
            2,
            "Deposit reverts",
            "Hold idle on the spoke; retry within limits or return to the hub",
          ],
          [
            3,
            "Protocol exploited",
            "Emergency withdraw through the adapter; mark down by policy",
          ],
          [
            4,
            "Report missing",
            "Reject it, apply the staleness rule, pause deposits if it persists",
          ],
        ];
        fails.forEach(([i, t, s]) => {
          const x = 80 + i * (W + GAP);
          body += arrow(x + W / 2, Y + 98, x + W / 2, 444, { color: C.red });
          body += box(x - 10, 450, W + 20, 160, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            stroke: C.red,
            top: true,
          });
        });
        body += rect(80, 680, 1440, 80, {
          fill: "rgba(52,211,153,0.08)",
          stroke: C.green,
        });
        body += text(
          800,
          729,
          "Every state: stop new outbound capital, keep withdrawals open, multi-signer recovery.",
          { size: 20, weight: 600, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "One rebalance, five states, a response for each failure",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-cross-chain-yield-aggregator-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Cross-chain yield aggregator architecture: net yield, liquidity routing and bridge risk",
      svg: () => {
        let body = text(80, 200, "Cross-chain yield", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "aggregator architecture", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Net yield, liquidity routing and bridge risk", {
          size: 22,
          fill: C.muted,
        });
        ["Net yield", "Capital in transit", "Bridge risk"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
