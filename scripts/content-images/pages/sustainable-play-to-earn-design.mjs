import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Sustainable Play-to-Earn Design";

export default {
  slug: "sustainable-play-to-earn-design",
  contentDir: "sustainable-play-to-earn-design-seo",
  images: [
    // 1 ─ Hero
    {
      file: "sustainable-play-to-earn-reward-budget-model.webp",
      placement: "Hero",
      alt: "Sustainable play-to-earn game design for studios and publishers: rewards are paid from a budget funded by game revenue rather than new tokens; four design choices make it hold — a reward budget set as a share of net revenue, sinks players choose to use such as cosmetics, entry fees and seasonal crafting, an earned currency that is account-bound or non-tradeable with tradeable items as the optional top layer, and emission caps enforced by the contract per period and per account; the economy is modelled and stress-tested before any contract is written",
      svg: () => {
        let body = "";
        body += text(80, 236, "Rewards paid from", { size: 48, weight: 700 });
        body += text(80, 300, "what the game earns", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 356, "Reward budgets, sinks, currency models\nand emission caps for game studios\nand publishers.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own model, code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Reward budget", "A share of net\nrevenue, not new\ntokens"],
          ["Sinks players want", "Cosmetics, entry\nfees, seasonal\ncrafting"],
          ["Currency model", "Account-bound\nearnings; items as\nthe optional layer"],
          ["Caps in the contract", "Per period, per\naccount, per\naction"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 650, "Modelled and stress-tested before any contract", { size: 18, fill: C.muted });
        body += text(720, 686, "Facts checked 9 Dec 2026 · not legal or financial advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Faucets, sinks and budget
    {
      file: "play-to-earn-faucets-sinks-reward-budget.webp",
      heading: "Faucets, Sinks and the Reward Budget",
      placement: 'H2 "Faucets, Sinks and the Reward Budget"',
      alt: "Faucets, sinks and the reward budget: game revenue from item sales, season passes, marketplace fees and sponsorships flows in, and a fixed share of net revenue becomes the next period's reward budget; the budget is split by the behaviour the game wants and paid out as capped emission per period and per account through faucets such as match rewards, prizes and events; currency leaves through sinks players choose, such as cosmetics, entry fees, seasonal crafting and marketplace fees; the gap between currency created and spent is measured daily. Illustrative example: $100,000 net revenue with 20% set aside funds a $20,000 budget, $2 average across 10,000 players or $0.50 across 40,000, with nothing minted to make up the difference",
      svg: () => {
        let body = "";
        body += box(80, 220, 330, 200, { title: "Game revenue", sub: "Item sales, season\npasses, marketplace\nfees, sponsorships", titleSize: 23, subSize: 18 });
        body += arrow(415, 320, 515, 320);
        body += rect(520, 200, 420, 240, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(550, 250, "Reward budget", { size: 27, weight: 700, fill: C.amber });
        body += text(550, 292, "A fixed share of net\nrevenue, split by the\nbehaviour you want;\nfalls when revenue falls", { size: 19, fill: C.muted, lh: 27 });
        body += arrow(945, 320, 1045, 320);
        body += box(1050, 220, 470, 200, { title: "Faucets (capped)", sub: "Match rewards, prizes, events;\nmax per period, per account,\nper action", titleSize: 23, subSize: 18, accent: true });
        body += arrow(1285, 425, 1285, 505);
        body += box(1050, 510, 470, 170, { title: "Sinks players choose", sub: "Cosmetics, entry fees,\nseasonal crafting,\nmarketplace fees", titleSize: 23, subSize: 18 });
        body += rect(80, 510, 860, 170, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 552, "Illustrative, not data", { size: 19, weight: 600 });
        body += text(110, 590, "$100,000 net revenue × 20% = $20,000 budget next month", { size: 19, fill: C.muted });
        body += text(110, 624, "10,000 players: $2 average · 40,000 players: $0.50 average", { size: 19, fill: C.muted });
        body += text(110, 658, "Nothing is minted to make up the difference.", { size: 19, fill: C.muted });
        body += text(80, 740, "Measure daily: currency created vs spent, share sold within a week, earnings per hour vs spend.", { size: 19, weight: 600 });
        return frame({ kicker: K, title: "Rewards come from a budget, not from minting", body });
      },
    },
    // 3 ─ Currency models
    {
      file: "play-to-earn-currency-models-risk-ladder.webp",
      heading: "Choosing a Currency Model: No Token, Dual Token or Single Token",
      placement: 'H2 "Choosing a Currency Model: No Token, Dual Token or Single Token"',
      alt: "Four play-to-earn currency models from lowest to highest risk: no token, a soft currency that stays in the game plus tradeable items, which fits most games; an account-bound earned currency that cannot be transferred and is sold only through the game with a fee, the approach Axie announced for bAXS in January 2026; a dual token with a reward or utility token plus a capped governance or premium token, as in SLP and AXS or GST and GMT, where the reward token still inflates unless emission is capped and funded; and a single tradeable token for rewards, purchases and governance, where every reward is sell pressure on the only token",
      svg: () => {
        let body = "";
        const m = [
          ["No token", "Soft currency stays\nin game; tradeable\nitems on top", "Most games"],
          ["Account-bound", "Earned on-chain, not\ntransferable; sold only\nvia the game with a fee", "On-chain rewards\nwithout farm-and-dump"],
          ["Dual token", "Reward token +\ncapped governance\nor premium token", "Reward token still\ninflates unless capped"],
          ["Single token", "One token for rewards,\npurchases and\ngovernance", "Every reward is\nsell pressure"],
        ];
        const w = 340, gap = 26;
        m.forEach(([t, s, n], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 230, w, 230, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 0 });
          body += rect(x, 480, w, 110, { r: 12, stroke: C.stroke, fill: C.bg2 });
          body += text(x + 22, 520, n, { size: 18, fill: C.muted, lh: 26 });
        });
        body += arrow(90, 640, 1500, 640);
        body += text(80, 690, "Lower risk", { size: 18, fill: C.muted });
        body += text(1400, 690, "Higher risk", { size: 18, fill: C.muted });
        body += text(80, 750, "A second token separates governance from rewards; it does not create demand for the reward token.", { size: 19, weight: 600 });
        return frame({ kicker: K, title: "Currency models, from lowest to highest risk", body });
      },
    },
    // 4 ─ Stress tests
    {
      file: "play-to-earn-economy-stress-tests.webp",
      heading: "Stress-Testing the Economy Before Launch",
      placement: 'H2 "Stress-Testing the Economy Before Launch"',
      alt: "Stress-testing a play-to-earn economy before launch: the economy model, with every parameter owned, sourced and dated, is run against seven scenarios — a sharp token or item price fall, new players halving, a large holder or guild exiting, bot farms and multi-accounting, a leaked signing key or contract bug, a season with no new content, and revenue missing the plan; the design is changed until the reward budget still pays, nothing depends on new buyers and no more than one period's budget can leave, and only then do the contracts enforce the agreed caps",
      svg: () => {
        let body = "";
        body += rect(80, 300, 380, 260, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(110, 350, "Economy model", { size: 26, weight: 700, fill: C.amber });
        body += text(110, 395, "Budget, faucets,\nsinks, caps; every\nparameter owned,\nsourced and dated", { size: 19, fill: C.muted, lh: 27 });
        const s = [
          "Price falls sharply",
          "New players halve",
          "Whale or guild exits",
          "Bot farms",
          "Leaked key or bug",
          "Season with no content",
          "Revenue misses plan",
        ];
        s.forEach((l, i) => {
          const y = 190 + i * 74;
          body += numCircle(600, y + 28, i + 1);
          body += box(640, y, 420, 58, { title: l, titleSize: 20 });
          body += arrow(465, 430, 575, y + 28, { dash: "6 5" });
        });
        body += arrow(1065, 430, 1145, 430);
        body += box(1150, 290, 370, 280, { title: "Passes when", sub: "Budget still pays\n\nNothing needs\nnew buyers\n\nOne period's budget\nis the most that\ncan leave", titleSize: 23, subSize: 18, accent: true });
        body += text(80, 760, "Then the contracts enforce the caps your team signed off.", { size: 19, weight: 600 });
        return frame({ kicker: K, title: "Break the model before players do", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-sustainable-play-to-earn-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Sustainable play-to-earn game design: reward budgets, faucets and sinks, currency models, emission caps and stress tests",
      svg: () => {
        let body = text(80, 220, "Sustainable Play-to-Earn", { size: 54, weight: 700 });
        body += text(80, 286, "Game Design", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Rewards paid from revenue, not from new buyers", { size: 22, fill: C.muted });
        ["Reward budget", "Faucets + sinks", "Currency model", "Emission caps", "Stress tests"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
