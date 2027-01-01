import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Service page: /services/defi-impermanent-loss-deep-dive
// Images are written to public/images/defi-impermanent-loss-deep-dive/. Diagrams only.
const K = "Impermanent Loss";

const heading = (y, size = 54) =>
  text(80, y, "Impermanent loss", { size, weight: 700 }) +
  text(80, y + 68, "formula and modelling", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "defi-impermanent-loss-deep-dive",
  contentDir: "defi-impermanent-loss-deep-dive-seo",
  images: [
    {
      file: "impermanent-loss-pool-vs-holding-hero.webp",
      placement: "Hero",
      alt: "Impermanent loss shown as a comparison: a 10,000 dollar deposit of ETH and USDC is worth 15,000 dollars held in a wallet after ETH doubles and 14,142 dollars in a standard pool, a gap of 858 dollars or 5.7 percent",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Pool value compared with holding", {
          size: 23,
          fill: C.muted,
        });
        ["Formula", "Tables", "Models"].forEach((l, i) => {
          body += pill(80 + i * 200, 530, l, { size: 15, w: 180 });
        });
        body += card(
          900,
          160,
          600,
          130,
          "Held in a wallet: $15,000",
          "$10,000 of ETH and USDC after ETH doubles",
        );
        body += card(
          900,
          370,
          600,
          130,
          "Held in the pool: $14,142",
          "The pool sold ETH as the price rose",
        );
        body += card(
          900,
          580,
          600,
          130,
          "Gap: $858, or 5.7%",
          "The impermanent loss, before fees",
          true,
        );
        body += arrow(1200, 290, 1200, 358);
        body += arrow(1200, 500, 1200, 568);
        return frame({ kicker: K, body });
      },
    },
    {
      file: "impermanent-loss-by-price-change.webp",
      placement: 'H2 "The Impermanent Loss Formula"',
      alt: "Impermanent loss by price change for a standard 50/50 pool and an 80/20 pool: 1.5 times the price gives 2.0 and 1.2 percent, 2 times gives 5.7 and 3.3 percent, 3 times gives 13.4 and 7.4 percent, 5 times gives 25.5 and 13.7 percent; a fall to half gives 5.7 and 4.3 percent",
      svg: () => {
        const rows = [
          ["Price ×1.5", "50/50 pool: 2.0%", "80/20 pool: 1.2%"],
          ["Price ×2", "50/50 pool: 5.7%", "80/20 pool: 3.3%"],
          ["Price ×3", "50/50 pool: 13.4%", "80/20 pool: 7.4%"],
          ["Price ×5", "50/50 pool: 25.5%", "80/20 pool: 13.7%"],
        ];
        let body = "";
        rows.forEach(([t, a, b], i) => {
          body += card(80 + i * 365, 250, 345, 210, t, `${a}\n${b}`, i === 1);
        });
        body += card(
          80,
          570,
          1440,
          130,
          "Direction does not matter in a 50/50 pool",
          "A fall to half the price gives the same 5.7% as a doubling",
        );
        return frame({
          kicker: K,
          title: "Impermanent loss by price change",
          body,
        });
      },
    },
    {
      file: "impermanent-loss-concentrated-liquidity-multiplier.webp",
      placement: 'H2 "Impermanent Loss in Concentrated Liquidity"',
      alt: "How a price range multiplies impermanent loss compared with a full-range pool: a range from one quarter to four times the entry price gives 2.0 times the loss, half to double gives 3.4 times, a range of 1.5 either way gives 5.4 times, 1.25 either way gives 9.5 times and 1.1 either way gives about 21 times; fee income per dollar rises by the same multiple while the price stays in range",
      svg: () => {
        const rows = [
          ["÷4 to ×4", "2.0 times"],
          ["÷2 to ×2", "3.4 times"],
          ["÷1.5 to ×1.5", "5.4 times"],
          ["÷1.25 to ×1.25", "9.5 times"],
          ["÷1.1 to ×1.1", "About 21 times"],
        ];
        let body = "";
        rows.forEach(([t, s], i) => {
          body += card(80 + i * 292, 250, 272, 210, t, s, i === 1);
        });
        body += card(
          80,
          570,
          1440,
          130,
          "A range magnifies both sides",
          "Fees per dollar rise by the same multiple while the price stays in range",
        );
        return frame({
          kicker: K,
          title: "Loss multiple by range width",
          body,
        });
      },
    },
    {
      file: "og-defi-impermanent-loss-deep-dive.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Impermanent loss: formula, examples and loss modelling for DeFi teams",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Pool value compared with holding", {
          size: 23,
          fill: C.muted,
        });
        ["Formula and tables", "Concentrated ranges", "Loss models"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Service",
          body,
        });
      },
    },
  ],
};
