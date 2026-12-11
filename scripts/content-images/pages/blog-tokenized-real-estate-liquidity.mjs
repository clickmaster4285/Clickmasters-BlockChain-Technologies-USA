import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/tokenized-real-estate-liquidity
// Images are written to public/images/blogs/tokenized-real-estate-liquidity/ (nested dir).
const K = "Guide · Tokenized Real Estate Liquidity";

export default {
  slug: "blogs/tokenized-real-estate-liquidity",
  contentDir: "blog-tokenized-real-estate-liquidity-seo",
  images: [
    // 1 ─ Hero
    {
      file: "tokenized-real-estate-liquidity-hero.webp",
      placement: "Hero",
      alt: "Tokenized real estate liquidity: property tokens are easier to transfer but rarely trade; research on RealT tokens found ownership changed hands about once a year, and most investors exit through a property sale or refinancing, a sponsor buyback, a transfer to an eligible investor, a broker-dealer or an alternative trading system",
      svg: () => {
        let body = "";
        body += text(80, 210, "Tokenized real estate", { size: 50, weight: 700 });
        body += text(80, 272, "liquidity", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 328, "Why property tokens rarely trade, and how to design the exits", { size: 22, fill: C.muted, maxWidth: 680, lh: 30 });
        ["Resale rules", "Eligible buyers", "Buyback windows", "ATS venues"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 420 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 640, "Evidence from Swinkels (2023), arXiv 2508.11651\nand BIS Working Paper 1311.", { size: 18, lh: 27, fill: C.muted });
        const x = 860;
        body += rect(x, 170, 620, 250, { r: 20, stroke: C.amber, sw: 2, fill: "#1a1f33", filter: "glow" });
        body += text(x + 310, 225, "RealT TOKENS, 2019–2021", { size: 14, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        body += text(x + 310, 300, "≈ once a year", { size: 54, weight: 700, anchor: "middle" });
        body += text(x + 310, 350, "how often ownership changed hands", { size: 20, fill: C.muted, anchor: "middle" });
        body += text(x + 310, 386, "254 owners per property, on average", { size: 18, fill: C.muted, anchor: "middle" });
        body += box(x, 470, 300, 110, { kicker: "MOST COMMON EXIT", title: "Property sale or refinancing", titleSize: 18, accent: true });
        body += box(x + 320, 470, 300, 110, { kicker: "OFTEN THE LIQUIDITY", title: "Sponsor buyback windows", titleSize: 18 });
        body += box(x, 600, 620, 100, { kicker: "TOKENIZATION DOES", title: "make transfers easier to record. It does not create buyers.", titleSize: 18 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Exit routes
    {
      file: "tokenized-real-estate-exit-routes.webp",
      placement: 'H2 "The Five Exit Routes, in the Order Investors Actually Use Them"',
      alt: "Five exit routes for tokenized real estate: property sale or refinancing, sponsor buyback windows, transfers between eligible investors, broker-dealer matching and ATS trading, with who must be involved in each",
      svg: () => {
        let body = "";
        const rows = [
          ["Property sale or refinancing", "Final distribution, then every token is redeemed and burned", "Sponsor · accountant", C.green],
          ["Sponsor buyback window", "Set dates, a cap, a dated valuation, pro-rata fills", "Sponsor · counsel", C.green],
          ["Transfer to an eligible investor", "After the holding period; both sides pass the compliance checks", "Issuer or transfer agent", C.blue],
          ["Broker-dealer matching", "A registered broker-dealer introduces buyer and seller", "SEC-registered, FINRA member", C.blue],
          ["ATS trading", "Token admitted to an alternative trading system", "Broker-dealer running the ATS", C.amber],
        ];
        rows.forEach(([t, sub, who, col], i) => {
          const y = 180 + i * 124;
          body += numCircle(112, y + 50, i + 1);
          body += rect(160, y, 900, 104, { r: 14, fill: C.card, stroke: col, sw: 2 });
          body += text(190, y + 42, t, { size: 24, weight: 700, fill: col });
          body += text(190, y + 78, sub, { size: 18, fill: C.muted });
          body += rect(1090, y, 430, 104, { r: 14, fill: C.card });
          body += text(1120, y + 36, "WHO MUST BE INVOLVED", { size: 12, weight: 700, fill: C.muted, ls: 2 });
          body += text(1120, y + 74, who, { size: 19 });
        });
        body += text(80, 836, "Ordered by how often investors use them. Most exit through route 1, so design it first.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Five exit routes for a property token", body });
      },
    },
    // 3 ─ Buyback window
    {
      file: "real-estate-token-buyback-window.webp",
      placement: 'H3 "A worked example (illustrative numbers)"',
      alt: "Buyback window for a tokenized property: 10,000 tokens, a dated valuation of $500 a token, a 2% discount, a cap of 250 tokens per quarter funded from a $125,000 reserve, and 400 tokens requested, so each request is filled at 62.5 per cent",
      svg: () => {
        let body = "";
        const steps = [
          ["VALUATION", "$500 / token", "Appraisal dated 30 Sep"],
          ["PRICE", "$490 / token", "2% discount for costs"],
          ["CAP", "250 tokens", "2.5% of 10,000 per quarter"],
          ["RESERVE", "$125,000", "Full cap costs $122,500"],
        ];
        steps.forEach(([k, v, s], i) => {
          const x = 80 + i * 370;
          body += rect(x, 190, 340, 180, { r: 16, fill: C.card });
          body += text(x + 30, 232, k, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, 290, v, { size: 34, weight: 700 });
          body += text(x + 30, 336, s, { size: 18, fill: C.muted });
          if (i < 3) body += arrow(x + 344, 280, x + 366, 280);
        });
        body += rect(80, 430, 690, 300, { r: 16, fill: C.card, stroke: C.blue, sw: 2 });
        body += text(110, 476, "REQUESTS THIS WINDOW", { size: 14, weight: 700, fill: C.blue, ls: 2 });
        body += text(110, 540, "400 tokens requested", { size: 30, weight: 700 });
        body += text(110, 590, "250 ÷ 400 = 62.5% fill for every request", { size: 22 });
        body += text(110, 640, "Investor asking to sell 40 tokens: 25 bought at $490", { size: 19, fill: C.muted });
        body += text(110, 674, "($12,250); 15 stay with the investor", { size: 19, fill: C.muted });
        body += rect(830, 430, 690, 300, { r: 16, fill: C.card, stroke: C.green, sw: 2 });
        body += text(860, 476, "THE PLATFORM RECORDS", { size: 14, weight: 700, fill: C.green, ls: 2 });
        ["Who asked, how many, and when", "Which valuation and date set the price", "How the cap and fill were calculated", "Tokens burned or moved to treasury", "Register and distribution records updated"].forEach((l, i) => {
          body += text(860, 524 + i * 40, "•  " + l, { size: 19 });
        });
        body += text(80, 836, "Illustrative numbers, not a recommendation. Counsel and your accountant set the cap, discount and terms.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "A capped, funded buyback window", body });
      },
    },
    // 4 ─ Transfer checks
    {
      file: "property-token-transfer-checks.webp",
      placement: 'H2 "Platform Controls That Make Transfers Possible"',
      alt: "Transfer checks for a property token: lock-up date for that purchase, buyer identity and eligibility, jurisdiction and holder-count limits, right of first refusal, then the token moves and the holder register, distribution records and tax data update",
      svg: () => {
        let body = "";
        const checks = [
          ["LOCK-UP", "Has this purchase's holding period ended?"],
          ["ELIGIBILITY", "Is the buyer verified and still eligible?"],
          ["LIMITS", "Jurisdiction allowed? Holder count under the cap?"],
          ["APPROVALS", "Right of first refusal or sponsor consent done?"],
        ];
        checks.forEach(([k, t], i) => {
          const x = 80 + i * 370;
          body += box(x, 200, 340, 170, { kicker: k, title: t, titleSize: 19 });
          if (i < 3) body += arrow(x + 344, 285, x + 366, 285);
        });
        body += arrow(800, 376, 800, 446, { label: "all pass", lx: 50, ly: 0 });
        body += rect(480, 450, 640, 90, { r: 18, stroke: C.amber, sw: 2, fill: "#1a1f33", filter: "glow" });
        body += text(800, 506, "Token moves to the buyer's wallet", { size: 24, weight: 700, anchor: "middle" });
        const after = [
          ["HOLDER REGISTER", "Reconciled with the chain"],
          ["DISTRIBUTIONS", "Next record date uses the new holder"],
          ["TAX DATA", "Ownership dates for each holder"],
        ];
        after.forEach(([k, t], i) => {
          const x = 80 + i * 490;
          body += box(x, 610, 460, 120, { kicker: k, title: t, titleSize: 19, accent: i === 0 });
        });
        body += text(80, 836, "Any check fails: the transfer reverts, and the platform shows the investor why.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "What must pass before a property token moves", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-tokenized-real-estate-liquidity.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Tokenized real estate liquidity: why property tokens rarely trade and how to design buybacks, transfers and exits",
      svg: () => {
        let body = text(80, 200, "Tokenized real estate", { size: 54, weight: 700 });
        body += text(80, 266, "liquidity", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 322, "Why property tokens rarely trade, and how to design the exits", { size: 22, fill: C.muted });
        ["Evidence", "Resale rules", "Buybacks", "ATS venues"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
