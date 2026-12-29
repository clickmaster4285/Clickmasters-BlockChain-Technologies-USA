import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/decentralized-prediction-market-development
// Images are written to public/images/blogs/decentralized-prediction-market-development/.
// Diagrams only. States and payouts match the tested example contract.
const K = "Guide · Prediction Market Development";

const heading = (y, size = 54) =>
  text(80, y, "Decentralized prediction", { size, weight: 700 }) +
  text(80, y + 68, "market development", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/decentralized-prediction-market-development",
  contentDir: "blog-decentralized-prediction-market-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "decentralized-prediction-market-development-hero.webp",
      placement: "Hero",
      alt: "Decentralized prediction market platform in five layers: market rules, positions and collateral, trading, resolution, and data and interface",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "From a question to a correct payout", {
          size: 23,
          fill: C.muted,
        });
        ["Contracts", "Liquidity", "Oracles", "Disputes"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Data and interface", "Prices, status and rules"],
          ["Trading", "Order book, pool or both"],
          ["Positions and collateral", "Every pair fully backed"],
          ["Resolution", "Propose, dispute, decide"],
          ["Market rules", "Question, source, exceptions"],
        ].forEach(([t, s], i) => {
          body += card(900, 140 + i * 118, 600, 98, t, s, i === 2);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Collateral flow
    {
      file: "prediction-market-collateral-flow.webp",
      placement:
        'H2 "Smart Contracts: Collateral, Positions and Market States"',
      alt: "How prediction market collateral moves: one dollar is split into a YES and a NO token, the tokens trade in a pool or order book, and after the result the winning token redeems for one dollar while the losing token pays nothing; a full pair can be merged back at any time before the result",
      svg: () => {
        let body = "";
        body += card(
          80,
          340,
          300,
          150,
          "$1 collateral",
          "Locked in the contract",
          true,
        );
        body += card(
          560,
          210,
          300,
          140,
          "1 YES token",
          "Pays $1 if it happens",
        );
        body += card(
          560,
          480,
          300,
          140,
          "1 NO token",
          "Pays $1 if it does not",
        );
        body += arrow(380, 385, 548, 290);
        body += arrow(380, 445, 548, 540);
        body += cap(464, 422, "split");
        body += card(
          1130,
          210,
          370,
          140,
          "Result is YES",
          "YES redeems for $1",
        );
        body += card(1130, 480, 370, 140, "Losing side", "NO redeems for $0");
        body += arrow(860, 280, 1118, 280);
        body += arrow(860, 550, 1118, 550);
        body += cap(989, 262, "trade, then redeem");
        body += cap(989, 532, "trade, then redeem");
        body += text(
          80,
          720,
          "Before the result, 1 YES + 1 NO can always be merged back into $1.",
          { size: 22, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One dollar in, one dollar out",
          body,
        });
      },
    },
    // 3 ─ Resolution paths
    {
      file: "prediction-market-resolution-paths.webp",
      placement: 'H2 "Oracle Integration and Outcome Resolution"',
      alt: "Prediction market resolution paths: after closing, an undisputed proposal is finalized, a disputed proposal goes to a ruling, and a market with no result is voided after a deadline at 50 cents for each side; all paths lead to redemption",
      svg: () => {
        let body = "";
        body += card(80, 390, 290, 140, "Market closed", "Awaiting a result");
        body += card(500, 210, 290, 130, "Result proposed", "With a bond");
        body += card(500, 580, 290, 130, "No result", "Deadline passes");
        body += card(860, 390, 290, 140, "Disputed", "Vote or ruling");
        body += card(1220, 390, 290, 140, "Resolved", "Holders redeem", true);
        body += arrow(300, 390, 490, 290);
        body += arrow(300, 530, 490, 630);
        body += arrow(790, 250, 1300, 380);
        body += cap(1110, 280, "no challenge in time");
        body += arrow(700, 340, 850, 430);
        body += cap(730, 420, "challenge");
        body += arrow(1150, 460, 1208, 460);
        body += arrow(790, 645, 1300, 540);
        body += cap(1080, 640, "void at 50 cents each");
        return frame({
          kicker: K,
          title: "Three ways a market can end",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-decentralized-prediction-market-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Decentralized prediction market development: architecture, oracles and liquidity",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Architecture, oracles and liquidity", {
          size: 23,
          fill: C.muted,
        });
        ["Outcome tokens", "Liquidity", "Resolution"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
