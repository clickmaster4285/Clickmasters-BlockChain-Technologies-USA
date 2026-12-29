import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/how-to-build-a-liquidation-bot
// Images are written to public/images/blogs/how-to-build-a-liquidation-bot/.
// Diagrams only. Amounts match the tested example contract.
const K = "Guide · DeFi Liquidation Bots";

const heading = (y, size = 54) =>
  text(80, y, "How to build", { size, weight: 700 }) +
  text(80, y + 68, "a liquidation bot", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/how-to-build-a-liquidation-bot",
  contentDir: "blog-how-to-build-a-liquidation-bot-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-build-a-liquidation-bot-hero.webp",
      placement: "Hero",
      alt: "DeFi liquidation bot pipeline in seven stages: discover, track, detect, size, simulate, execute and reconcile",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Rules, sizing and safe execution", {
          size: 23,
          fill: C.muted,
        });
        ["Health factor", "Sizing", "Flash loans", "Testing"].forEach(
          (l, i) => {
            body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
          },
        );
        [
          ["1. Discover", "Every open loan"],
          ["2. Track", "Balances and health"],
          ["3. Detect", "Newly eligible loans"],
          ["4. Size", "How much to repay"],
          ["5. Simulate", "On the newest state"],
          ["6. Execute", "One transaction"],
          ["7. Reconcile", "What really happened"],
        ].forEach(([t, s], i) => {
          body += card(900, 110 + i * 94, 600, 80, t, s, i === 3);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Atomic flow
    {
      file: "flash-loan-liquidation-flow.webp",
      placement: 'H2 "Flash Loan Liquidation in One Transaction"',
      alt: "Flash loan liquidation in one transaction: borrow the debt asset, repay the borrower's debt, receive collateral, sell it, return the flash loan with its fee, then check the profit; a good result is sent to the owner and a poor one cancels every step",
      svg: () => {
        let body = "";
        const row = [
          ["1. Borrow", "Flash loan"],
          ["2. Repay debt", "Lending protocol"],
          ["3. Get collateral", "With the bonus"],
        ];
        const row2 = [
          ["4. Sell collateral", "Exchange pool"],
          ["5. Return loan", "Plus the fee"],
          ["6. Check profit", "Against a minimum"],
        ];
        row.forEach(([t, s], i) => {
          body += card(80 + i * 380, 210, 300, 140, t, s);
          if (i < 2) body += arrow(380 + i * 380, 280, 448 + i * 380, 280);
        });
        body += arrow(990, 350, 260, 448);
        row2.forEach(([t, s], i) => {
          body += card(80 + i * 380, 460, 300, 140, t, s, i === 2);
          if (i < 2) body += arrow(380 + i * 380, 530, 448 + i * 380, 530);
        });
        body += card(1240, 340, 290, 130, "Enough", "Profit goes to owner");
        body += card(1240, 610, 290, 130, "Too little", "Every step undone");
        body += arrow(1140, 500, 1230, 420);
        body += arrow(1140, 570, 1230, 660);
        return frame({
          kicker: K,
          title: "All six steps succeed, or none do",
          body,
        });
      },
    },
    // 3 ─ Where the bonus goes
    {
      file: "liquidation-bonus-breakdown.webp",
      placement: 'H2 "Where the Bonus Goes"',
      alt: "What happens to a 4,000 dollar liquidation bonus on an 80,000 dollar repayment: 400 to the protocol, 40 flash loan fee, 251 exchange fee and 689 price movement, leaving 2,620 dollars before gas and bidding",
      svg: () => {
        let body = "";
        const rows = [
          ["Bonus, 5%", 4000, 0, C.amber, "$4,000"],
          ["Protocol's share", 400, 3600, C.red, "-$400"],
          ["Flash loan fee", 40, 3560, C.red, "-$40"],
          ["Exchange fee", 251, 3309, C.red, "-$251"],
          ["Price movement", 689, 2620, C.red, "-$689"],
          ["Left before gas and bids", 2620, 0, C.green, "$2,620"],
        ];
        const x0 = 480;
        const scale = 900 / 4000;
        rows.forEach(([label, value, start, fill, amount], i) => {
          const y = 210 + i * 92;
          const x = x0 + start * scale;
          const w = Math.max(6, value * scale);
          body += text(440, y + 36, label, { size: 22, anchor: "end" });
          body += `<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${fill}"/>`;
          body += text(x + w + 16, y + 36, amount, { size: 22, weight: 700 });
        });
        return frame({
          kicker: K,
          title: "Where a $4,000 liquidation bonus goes",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-how-to-build-a-liquidation-bot.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to build a liquidation bot for DeFi lending: rules, sizing and safe execution",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Rules, sizing and safe execution", {
          size: 23,
          fill: C.muted,
        });
        ["Health factor", "Repayment size", "Testing"].forEach((l, i) => {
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
