import { C, frame, box, text, pill, arrow, rect } from "../lib.mjs";

// Blog post: /blogs/tokenized-fund-distribution-waterfall
// Images are written to public/images/blogs/tokenized-fund-distribution-waterfall/.
// Diagrams only: no fund, administrator or platform logos. Figures match the
// fictional worked example in the article (computed by the package code).
const K = "Guide · Tokenized Fund Distribution Waterfalls";

const tiers = [
  ["1 · Return of capital", "LPs: 100% of contributions"],
  ["2 · Preferred return", "LPs: e.g. 8% hurdle"],
  ["3 · GP catch-up", "GP until it holds its share"],
  ["4 · Carry split", "e.g. 80% LPs / 20% GP"],
];

export default {
  slug: "blogs/tokenized-fund-distribution-waterfall",
  contentDir: "blog-tokenized-fund-distribution-waterfall-seo",
  images: [
    // 1 ─ Hero
    {
      file: "tokenized-fund-distribution-waterfall-hero.webp",
      placement: "Hero",
      alt: "Distribution waterfall for a tokenized private fund: exit proceeds pass through return of capital, preferred return, GP catch-up and the carried interest split; the LP share is approved by two people and paid to token holders on the record date",
      svg: () => {
        let body = "";
        body += text(80, 200, "Tokenized fund", { size: 52, weight: 700 });
        body += text(80, 264, "distribution waterfalls", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Carry, catch-up, clawback and record dates", {
          size: 23,
          fill: C.muted,
        });
        [
          "Whole-fund vs deal-by-deal",
          "Clawback reserves",
          "Record-date payouts",
          "Tested to the cent",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The administrator calculates. The contract pays what was approved.",
          { size: 19, fill: C.muted },
        );
        body += box(900, 130, 560, 70, {
          title: "Exit proceeds",
          titleSize: 21,
          accent: true,
        });
        tiers.forEach(([t, s], i) => {
          const y = 240 + i * 100;
          body += arrow(1180, y - 36, 1180, y - 4);
          body += box(900, y, 560, 70, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += arrow(1180, 614, 1180, 646);
        body += box(900, 650, 560, 80, {
          title: "Token holders on the record date",
          sub: "Approved file · claimed once · never above the deposit",
          titleSize: 19,
          subSize: 14,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Worked example comparison
    {
      file: "whole-fund-vs-deal-by-deal-carry.webp",
      placement: 'H3 "A worked example"',
      alt: "Worked example of the same three exits under two waterfalls: under the whole-fund waterfall the GP receives no carry until year 5 and ends with $17.00 million, 20% of the $85 million profit; under the deal-by-deal waterfall the GP receives $9.33 million in year 2, nothing on the loss in year 4 and ends with $20.67 million, 24.31% of profit, so a $3.67 million clawback is owed",
      svg: () => {
        let body = "";
        const cols = [
          ["Year 2", "A sells for $80M"],
          ["Year 4", "B sells for $15M (loss)"],
          ["Year 5", "C sells for $90M"],
        ];
        cols.forEach(([y, s], i) => {
          const x = 430 + i * 370;
          body += text(x + 160, 220, y, {
            size: 20,
            weight: 700,
            anchor: "middle",
          });
          body += text(x + 160, 248, s, {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          });
        });
        const rows = [
          ["Whole fund", "European", ["$0", "$0", "$17.00M"], C.green],
          ["Deal by deal", "American", ["$9.33M", "$9.33M", "$20.67M"], C.red],
        ];
        rows.forEach(([t, s, vals, col], r) => {
          const y = 290 + r * 170;
          body += box(80, y, 300, 130, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 15,
            align: "left",
          });
          vals.forEach((v, i) => {
            const x = 430 + i * 370;
            body += box(x, y, 320, 130, {
              kicker: "GP CARRY TO DATE",
              title: v,
              titleSize: 30,
              stroke: i === 2 ? col : undefined,
            });
          });
        });
        body += rect(80, 650, 1440, 140, {
          r: 16,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 690, "CLAWBACK OWED AT THE END", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        body += text(
          110,
          730,
          "$20.67M − $17.00M = $3.67M · deal-by-deal carry is 24.31% of the $85M profit",
          { size: 19, fill: C.text },
        );
        body += text(
          110,
          764,
          "Same exits · 8% preferred return · 100% catch-up · 80/20 split · fictional figures",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Same exits, two waterfalls",
          body,
        });
      },
    },
    // 3 ─ Tokenized fund flow
    {
      file: "tokenized-fund-distribution-flow.webp",
      placement: 'H2 "Where the Waterfall Runs in a Tokenized Fund"',
      alt: "Distribution flow in a tokenized feeder structure: the main fund's administrator runs the waterfall under the LPA and an independent shadow calculation checks it; the feeder receives its LP share and deducts feeder costs; a record-date snapshot produces an allocation file whose hash is published; the administrator proposes the round, a second person approves and funds it, and token holders claim once; the GP's carry goes to escrow where the LPA requires a holdback",
      svg: () => {
        let body = "";
        const steps = [
          ["Main fund waterfall", "Administrator, under the LPA"],
          ["Feeder (one LP)", "Receives LP share, deducts costs"],
          ["Record-date snapshot", "Token balances, largest remainder"],
          ["Allocation file", "Hash published with the round"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 365;
          body += box(x, 220, 320, 120, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            accent: i === 0,
          });
          if (i < 3) body += arrow(x + 324, 280, x + 361, 280);
        });
        body += box(80, 400, 320, 90, {
          title: "Shadow calculation",
          sub: "Must agree before approval",
          titleSize: 18,
          subSize: 14,
        });
        body += arrow(240, 396, 240, 344, { dash: "6 6" });
        body += box(80, 540, 320, 90, {
          title: "GP carry escrow",
          sub: "Holdback where the LPA requires",
          titleSize: 18,
          subSize: 14,
        });
        const pay = [
          ["Propose", "Administrator posts root"],
          ["Approve and fund", "Second person, exact total"],
          ["Claim once", "Paid to record-date holder"],
        ];
        pay.forEach(([t, s], i) => {
          const x = 445 + i * 365;
          body += box(x, 460, 320, 120, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            accent: i === 1,
          });
          if (i < 2) body += arrow(x + 324, 520, x + 361, 520);
        });
        body += arrow(1335, 344, 1335, 380);
        body += text(1335, 412, "on-chain", {
          size: 14,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += arrow(1335, 424, 1335, 456);
        body += rect(80, 680, 1440, 110, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 720, "DIRECT LP INTERESTS ARE HARDER", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          756,
          "Side letters mean LPs are not identical: a class per set of terms, or a per-LP waterfall that must match the administrator",
          { size: 16, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "Where the waterfall runs in a tokenized fund",
          body,
        });
      },
    },
    // 4 ─ Record date timeline
    {
      file: "record-date-token-transfers.webp",
      placement: 'H2 "Record Dates, Cutoffs and Transfers Between Them"',
      alt: "Record-date timeline for a tokenized fund distribution: transfers are allowed, then paused for a short window around the record date, the snapshot fixes who is paid, the payment date follows, and a token sold after the snapshot leaves this distribution with the seller while the buyer takes over the capital account for future allocations",
      svg: () => {
        let body = "";
        body += rect(80, 330, 1440, 6, { r: 3, fill: C.stroke, sw: 0 });
        const marks = [
          [140, "Transfers allowed", "Register reconciled", C.muted],
          [520, "Freeze window", "Transfers paused", C.amber],
          [820, "Record date", "Snapshot fixes payees", C.amber],
          [1160, "Payment date", "Round approved, funded", C.green],
          [1440, "Claims", "Paid once per holder", C.green],
        ];
        marks.forEach(([x, t, s, col]) => {
          body += `<circle cx="${x}" cy="333" r="12" fill="${col}"/>`;
          body += text(x, 290, t, {
            size: 19,
            weight: 700,
            anchor: "middle",
          });
          body += text(x, 380, s, {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          });
        });
        body += rect(470, 318, 400, 30, {
          r: 8,
          fill: "rgba(245,166,35,0.12)",
          stroke: C.amber,
          sw: 1.5,
          dash: "6 5",
        });
        body += box(80, 460, 690, 150, {
          kicker: "TOKEN SOLD AFTER THE SNAPSHOT",
          title: "Seller is paid this distribution",
          sub: "The allocation file names the record-date holder, not the current one",
          titleSize: 22,
          subSize: 15,
          align: "left",
        });
        body += box(830, 460, 690, 150, {
          kicker: "THE BUYER",
          title: "Takes over the capital account",
          sub: "Future allocations follow the interest; registers must reconcile",
          titleSize: 22,
          subSize: 15,
          align: "left",
        });
        body += text(
          80,
          690,
          "Write the rule in the fund and transfer documents before the first distribution. The official register wins a disagreement.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Record dates and token transfers",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-tokenized-fund-distribution-waterfall.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Tokenized fund distribution waterfalls: carry, catch-up, clawback and record dates",
      svg: () => {
        let body = text(80, 200, "Tokenized fund", { size: 54, weight: 700 });
        body += text(80, 266, "distribution waterfalls", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Carry, catch-up, clawback and record dates", {
          size: 22,
          fill: C.muted,
        });
        ["Whole fund vs deal", "Clawback", "Record dates"].forEach((l, i) => {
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
