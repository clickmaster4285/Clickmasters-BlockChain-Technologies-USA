import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/on-chain-options-protocol-design
// Images are written to public/images/blogs/on-chain-options-protocol-design/.
// Diagrams only: no protocol logos. Figures match the worked examples in the
// article (ETH at $3,000, 7-day $3,200 call at 60% implied volatility).
const K = "Guide · On-Chain Options Protocol Design";

export default {
  slug: "blogs/on-chain-options-protocol-design",
  contentDir: "blog-on-chain-options-protocol-design-seo",
  images: [
    // 1 ─ Hero
    {
      file: "on-chain-options-protocol-design-hero.webp",
      alt: "On-chain options protocol design in five decisions: exercise style, where pricing runs, how writers are collateralised, how the expiry price is fixed, and who can pause or upgrade what, around a series that moves from open to expired, price pending, final and settled",
      placement: "Hero",
      svg: () => {
        let body = "";
        body += text(80, 200, "On-chain options", { size: 52, weight: 700 });
        body += text(80, 264, "protocol design", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Exercise, pricing, collateral and settlement", {
          size: 23,
          fill: C.muted,
        });
        [
          "Exercise style",
          "Pricing and oracles",
          "Collateral models",
          "Expiry settlement",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Most failures happen at expiry, not at trade time.",
          { size: 19, fill: C.muted },
        );
        const steps = [
          ["Open", "Trading, margin checked"],
          ["Expired", "No new positions"],
          ["Price pending", "First oracle round after expiry"],
          ["Dispute window", "Price can be corrected once"],
          ["Settled", "Holders and writers paid once"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 110 + i * 132;
          if (i) body += arrow(1180, y - 46, 1180, y - 4);
          body += box(900, y, 560, 86, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 3,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Components
    {
      file: "options-protocol-components.webp",
      placement: 'H2 "The Components of an On-Chain Options Protocol"',
      alt: "Components of an on-chain options protocol: traders and liquidity providers reach a trading layer that is an order book, a request-for-quote system or a pool; it creates positions in a series registry of underlying, strike, expiry and type; a margin engine and a collateral vault hold writers' assets; a pricing module reads spot and implied volatility; an expiry oracle fixes the settlement price; a settlement module pays holders and returns collateral; an admin layer of timelock, guardian and pauser controls parameters and upgrades",
      svg: () => {
        let body = "";
        const label = (y, t) =>
          (body += text(80, y, t, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          }));
        label(196, "WHO TRADES");
        [
          ["Buyers and writers", "Open and close positions"],
          ["Liquidity providers", "Fund a pool or vault"],
          ["Keepers", "Set expiry price, liquidate"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 490, 212, 450, 78, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += arrow(800, 296, 800, 328);
        label(352, "CONTRACTS");
        [
          ["Trading layer", "Order book, RFQ or pool"],
          ["Series registry", "Underlying, strike, expiry, type"],
          ["Margin engine", "Collateral rules, liquidation"],
          ["Collateral vault", "Holds writers' assets"],
          ["Pricing module", "Spot, implied volatility"],
          ["Expiry oracle", "One price per expiry"],
          ["Settlement", "Pay once, return the rest"],
          ["Position tokens", "ERC-20 or ERC-1155"],
        ].forEach(([t, s], i) => {
          const x = 80 + (i % 4) * 365;
          const y = 368 + Math.floor(i / 4) * 100;
          body += box(x, y, 335, 82, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
            accent: i === 2 || i === 5,
          });
        });
        body += arrow(800, 572, 800, 604);
        label(628, "CONTROLS");
        [
          ["Timelock", "Parameter and upgrade delay"],
          ["Guardian", "Pause new risk only"],
          ["Disputer", "Correct an expiry price once"],
          ["Monitoring", "Oracle, solvency, utilisation"],
        ].forEach(([t, s], i) => {
          body += box(80 + i * 365, 644, 335, 82, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        return frame({
          kicker: K,
          title: "Components and boundaries",
          body,
        });
      },
    },
    // 3 ─ Settlement pipeline
    {
      file: "options-expiry-settlement-pipeline.webp",
      placement: 'H2 "Expiry and Settlement: Fixing One Price"',
      alt: "Expiry settlement pipeline for cash-settled European options: at expiry trading stops; a keeper submits the first oracle round published at or after expiry, and the contract checks the previous round is from before expiry; the price then sits in a dispute window in which a designated disputer can correct it once; after the window the price is final and holders redeem their payoff while writers withdraw the remaining collateral, each exactly once; margin checks may use a fallback price, settlement never does",
      svg: () => {
        let body = "";
        const steps = [
          ["Expiry", "Trading stops; no new positions"],
          ["Submit price", "First round at or after expiry"],
          ["Dispute window", "Disputer may correct once"],
          ["Final price", "Read by settlement only now"],
          ["Settle", "Holders redeem, writers withdraw"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 292;
          if (i) body += arrow(x - 28, 300, x - 4, 300);
          body += box(x, 250, 260, 100, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 2,
          });
        });
        body += text(80, 430, "CHECKS ON THE SUBMITTED ROUND", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ["updatedAt ≥ expiry", "Not a price from before expiry"],
          [
            "Previous round < expiry",
            "The first price after it, not a later one",
          ],
          ["updatedAt ≤ expiry + max delay", "Not a price from hours later"],
          ["answer > 0, set once", "No zero price, no overwrite"],
        ].forEach(([t, s], i) => {
          body += box(
            80 + (i % 2) * 730,
            450 + Math.floor(i / 2) * 100,
            700,
            82,
            {
              title: t,
              sub: s,
              titleSize: 18,
              subSize: 14,
              align: "left",
            },
          );
        });
        body += text(
          80,
          720,
          "Margin and liquidations may fall back to another price source when a feed is stale.",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          752,
          "Settlement never does: it waits for a final expiry price, however long that takes.",
          { size: 18, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "Fixing one settlement price",
          body,
        });
      },
    },
    // 4 ─ Collateral spectrum
    {
      file: "options-collateral-models.webp",
      placement:
        'H2 "Collateral and Margin: From Fully Backed to Portfolio Margin"',
      alt: "Collateral models for option writers from safest to most capital-efficient: fully collateralised, where a put locks its strike and a call locks one unit of the underlying; spreads, where the width plus the long option backs the short; partial collateral, where a formula with a price shock and time to expiry sets the margin and undercollateralised writers are liquidated; and portfolio margin, where an account's whole book is stress-tested together and a backstop covers shortfalls",
      svg: () => {
        let body = "";
        const cols = [
          [
            "FULLY COLLATERALISED",
            "Put: strike · Call: 1 underlying",
            "No liquidations; capital-heavy",
          ],
          [
            "SPREADS",
            "Width + the long option",
            "Defined risk; still no liquidations",
          ],
          [
            "PARTIAL COLLATERAL",
            "Formula: shock, time, volatility",
            "Liquidations needed; keepers, auctions",
          ],
          [
            "PORTFOLIO MARGIN",
            "Whole account stress-tested",
            "Most efficient; needs a backstop",
          ],
        ];
        cols.forEach(([k, t, s], i) => {
          const x = 80 + i * 365;
          body += box(x, 250, 335, 230, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            accent: i === 2,
          });
        });
        body += arrow(120, 540, 1480, 540);
        body += text(120, 580, "Safer, simpler, more capital locked", {
          size: 17,
          fill: C.muted,
        });
        body += text(1480, 580, "More capital-efficient, more failure modes", {
          size: 17,
          fill: C.muted,
          anchor: "end",
        });
        body += text(
          80,
          690,
          "Every step to the right adds an oracle dependency during the option's life,",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          722,
          "a liquidation path, and a question about who absorbs bad debt.",
          { size: 18, fill: C.text },
        );
        return frame({
          kicker: K,
          title: "Collateral models for option writers",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-on-chain-options-protocol-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "On-chain options protocol design: exercise, pricing, collateral and settlement",
      svg: () => {
        let body = text(80, 200, "On-chain options", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "protocol design", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Exercise, pricing, collateral and settlement", {
          size: 22,
          fill: C.muted,
        });
        ["Pricing", "Collateral", "Settlement"].forEach((l, i) => {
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
