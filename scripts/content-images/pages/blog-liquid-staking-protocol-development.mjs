import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/liquid-staking-protocol-development
// Images are written to public/images/blogs/liquid-staking-protocol-development/.
// Diagrams only. Amounts match the tested example contract.
const K = "Guide · Liquid Staking Protocol Development";

const heading = (y, size = 54) =>
  text(80, y, "Liquid staking protocol", { size, weight: 700 }) +
  text(80, y + 68, "development", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/liquid-staking-protocol-development",
  contentDir: "blog-liquid-staking-protocol-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "liquid-staking-protocol-development-hero.webp",
      placement: "Hero",
      alt: "Liquid staking protocol architecture in six parts: governance, deposit pool, token and share ledger, operator registry, accounting oracle and withdrawal queue",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "From deposit to validator, and back again", {
          size: 23,
          fill: C.muted,
        });
        ["Validators", "Accounting", "Redemption", "Security"].forEach(
          (l, i) => {
            body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
          },
        );
        [
          ["Governance", "Fees, limits and upgrades"],
          ["Deposit pool", "Takes ETH, keeps a buffer"],
          ["Token and share ledger", "Who owns what share"],
          ["Operator registry", "Keys and limits"],
          ["Accounting oracle", "Reports validator balances"],
          ["Withdrawal queue", "Prices and pays exits"],
        ].forEach(([t, s], i) => {
          body += card(900, 120 + i * 108, 600, 92, t, s, i === 4);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ ETH flow
    {
      file: "liquid-staking-eth-flow.webp",
      placement: 'H2 "Liquid Staking Architecture: Six Parts"',
      alt: "How ETH moves through a liquid staking protocol: holders deposit into the pool and receive tokens, the pool sends ETH to validators, exits and rewards return to the pool, an oracle reports validator balances, and the withdrawal queue pays holders from the buffer",
      svg: () => {
        let body = "";
        body += card(80, 230, 300, 150, "Holder", "Deposits, gets tokens");
        body += card(
          640,
          230,
          320,
          150,
          "Pool and buffer",
          "Token, shares, cash",
          true,
        );
        body += card(1210, 230, 300, 150, "Validators", "Run by operators");
        body += card(640, 560, 320, 150, "Withdrawal queue", "Prices and pays");
        body += card(1210, 560, 300, 150, "Oracle", "Reads validator balances");
        body += arrow(380, 305, 628, 305);
        body += cap(504, 287, "ETH in");
        body += arrow(960, 275, 1198, 275);
        body += cap(1079, 257, "stake");
        body += arrow(1210, 340, 972, 340);
        body += cap(1091, 368, "exits, rewards");
        body += arrow(1360, 380, 1360, 548);
        body += cap(1430, 470, "balances");
        body += arrow(1210, 600, 970, 390);
        body += cap(1140, 480, "report");
        body += arrow(800, 380, 800, 548);
        body += cap(740, 470, "ETH");
        body += arrow(640, 635, 300, 392);
        body += cap(420, 560, "ETH out, later");
        return frame({
          kicker: K,
          title: "Where the ETH goes, and who sets the rate",
          body,
        });
      },
    },
    // 3 ─ Loss pricing
    {
      file: "liquid-staking-redemption-pricing.webp",
      placement: 'H2 "Pricing a Redemption Fairly"',
      alt: "Two ways to price a redemption when validators have lost 80 of 1,000 ETH: at the last reported rate the early leaver takes 100 ETH and everyone else holds 820, while pricing by the next report gives the leaver 92 ETH and everyone else 828, so all lose 8 percent",
      svg: () => {
        let body = "";
        body += card(
          80,
          380,
          340,
          170,
          "80 of 1,000 ETH lost",
          "Not yet reported. A 10% holder leaves.",
        );
        body += card(
          620,
          220,
          360,
          150,
          "Last reported rate",
          "Paid immediately",
        );
        body += card(
          620,
          560,
          360,
          150,
          "Next report's rate",
          "Paid after the report",
          true,
        );
        body += arrow(420, 425, 608, 305);
        body += arrow(420, 505, 608, 625);
        body += card(
          1130,
          220,
          390,
          150,
          "Leaver: 100 ETH",
          "Everyone else: 820, down 8.9%",
        );
        body += card(
          1130,
          560,
          390,
          150,
          "Leaver: 92 ETH",
          "Everyone else: 828, down 8.0%",
          true,
        );
        body += arrow(980, 295, 1118, 295);
        body += arrow(980, 635, 1118, 635);
        return frame({
          kicker: K,
          title: "Who pays when a loss is not reported yet",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-liquid-staking-protocol-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Liquid staking protocol development: architecture, validators and redemption",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Architecture, validators and redemption", {
          size: 23,
          fill: C.muted,
        });
        ["Validators", "Accounting", "Exit queue"].forEach((l, i) => {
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
