import { C, frame, box, text, pill, rect, decisionChain, timeline } from "../lib.mjs";

const K = "Blockchain for Businesses";

const TYPES = [
  ["Startups", "Testnet MVP first", "$40K–$90K · 8–14 wks"],
  ["Enterprises", "Assessment, then pilot", "Pilot $100K–$200K · 12–18 wks"],
  ["Financial institutions", "Regulatory map, tokenization", "Assessment $15K–$30K · 2–4 wks"],
  ["FinTech companies", "Stablecoin rails, gateway", "Gateway from $15K · 10–14 wks"],
  ["DeFi & Web3 startups", "One audited protocol", "$90K–$290K · 16–28 wks"],
  ["Small businesses", "Processor checkout", "No build cost · ~0.8%–1.5% fee"],
];

export default {
  slug: "blockchain-development-for-businesses",
  contentDir: "blockchain-development-for-businesses-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-for-businesses-hub.webp",
      placement: "Hero",
      alt: "Blockchain development for businesses by type: startups, enterprises, financial institutions, fintech companies, DeFi and Web3 startups and small businesses, each with a different starting point, from a free processor checkout to an audited protocol",
      svg: () => {
        let body = "";
        body += text(80, 236, "Blockchain for", { size: 50, weight: 700 });
        body += text(80, 296, "every business type", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "The type of business decides the network,\ncompliance, keys, integration and budget,\nmore than the technology does.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Since 2014", "1,000+ projects", "Six guides"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        TYPES.forEach(([t, sub], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          body += box(700 + col * 420, 170 + row * 150, 390, 124, {
            title: t,
            sub,
            align: "left",
            titleSize: 22,
            subSize: 17,
            pad: 24,
            accent: i === 0,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Find your business type
    {
      file: "blockchain-by-business-type-starting-points.webp",
      heading: "Find Your Business Type",
      placement: 'H2 "Find Your Business Type"',
      alt: "Typical first blockchain project and starting budget by business type: startups build a testnet MVP for $40,000 to $90,000 in 8 to 14 weeks; enterprises start with an assessment and a pilot of $100,000 to $200,000 in 12 to 18 weeks; financial institutions start with a $15,000 to $30,000 regulatory assessment; fintechs add a payment gateway from $15,000; DeFi teams build one audited protocol for $90,000 to $290,000; small businesses accept stablecoins through a processor with no build cost",
      svg: () => {
        let body = "";
        TYPES.forEach(([t, first, cost], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 80 + col * 490;
          const y = 200 + row * 310;
          body += rect(x, y, 460, 280, { r: 18, stroke: i === 5 ? "rgba(52,211,153,0.55)" : C.stroke });
          body += text(x + 30, y + 58, t, { size: 26, weight: 700 });
          body += text(x + 30, y + 110, "FIRST STEP", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, y + 142, first, { size: 20, fill: C.text });
          body += text(x + 30, y + 196, "TYPICAL START", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, y + 228, cost, { size: 20, fill: C.muted, maxWidth: 400 });
        });
        return frame({ kicker: K, title: "Where each type of business starts", body });
      },
    },
    // 3 ─ What changes
    {
      file: "blockchain-decisions-by-business-type.webp",
      heading: "What Changes With the Type of Business",
      placement: 'H2 "What Changes With the Type of Business"',
      alt: "How blockchain decisions change by business type: startups and DeFi teams use public chains with multisig keys and light integration; enterprises and financial institutions use permissioned networks with HSM or MPC keys and heavy ERP or core-banking integration; fintechs use public chains through licensed partners with medium integration; small businesses rely on their payment processor with minimal integration",
      svg: () => {
        const cols = ["Startup / DeFi", "Enterprise / bank", "FinTech", "Small business"];
        const rows = [
          ["Network", ["Public / L2", "Permissioned", "Public via partners", "Processor's choice"]],
          ["Compliance", ["Light–medium", "Heavy", "Heavy", "Handled by processor"]],
          ["Keys", ["Multisig + timelock", "HSM or MPC", "Custodian / embedded", "Processor holds"]],
          ["Integration", ["Light", "Heavy", "Medium", "Minimal"]],
          ["Who decides", ["Founders", "Steering group", "Product + compliance", "Owner"]],
        ];
        const heat = { Light: 1, "Light–medium": 1, Minimal: 0, Medium: 2, Heavy: 3 };
        let body = "";
        const lx = 80, lw = 240, cx0 = 340, cw = 285, gap = 12, top = 200, rh = 104;
        cols.forEach((c, j) => {
          body += pill(cx0 + j * (cw + gap), top, c, { size: 15, w: cw, ls: 1 });
        });
        rows.forEach(([label, vals], i) => {
          const y = top + 56 + i * (rh + gap);
          body += box(lx, y, lw, rh, { title: label, titleSize: 21, align: "left", pad: 22 });
          vals.forEach((v, j) => {
            const h = heat[v];
            const stroke = h === 3 ? C.amber : h === 2 ? "rgba(245,158,11,0.55)" : C.stroke;
            const fill = h === 3 ? "#2a2218" : h === 2 ? "#221f22" : C.card;
            body += box(cx0 + j * (cw + gap), y, cw, rh, { title: v, titleSize: 19, fill, stroke, pad: 16 });
          });
        });
        return frame({ kicker: K, title: "What changes with the type of business", body });
      },
    },
    // 4 ─ Need a blockchain?
    {
      file: "does-your-business-need-a-blockchain.webp",
      heading: "Does Your Business Need a Blockchain?",
      placement: 'H2 "Does Your Business Need a Blockchain?"',
      alt: "Three checks for whether a business needs a blockchain: several parties that do not fully trust each other share a record or move value; no neutral party can run the system cheaply; shared or public verifiability adds value; if any answer is no, use a database or an existing processor instead",
      svg: () =>
        frame({
          kicker: K,
          title: "Does your business need a blockchain?",
          body: decisionChain(
            [
              { q: "Several parties who don't fully trust each other share a record or move value?", out: "Use a database", outSub: "One owner, trusted users: cheaper and faster" },
              { q: "No neutral party can run it at a reasonable cost?", out: "Use the trusted operator", outSub: "e.g. a payment processor or bank" },
              { q: "Shared or public verifiability adds value?", out: "Keep it off-chain", outSub: "Internal workflows rarely benefit" },
            ],
            { title: "Blockchain is a fit", sub: "Choose the path for your business type", kicker: "ALL YES" },
          ),
        }),
    },
    // 5 ─ Regulation timeline
    {
      file: "business-blockchain-regulation-timeline-2025-2026.webp",
      heading: "The Regulatory Picture in 2026",
      placement: 'H2 "The Regulatory Picture in 2026"',
      alt: "Business blockchain milestones 2025 to 2026: June 2025 Shopify merchants in 34 countries can accept USDC through Stripe; 18 July 2025 the US GENIUS Act is signed, requiring 100 percent liquid reserves for payment stablecoins; 1 July 2026 the EU MiCA transition period for crypto service providers ends; October 2026 EY finds corporate stablecoin use doubled to 18 percent",
      svg: () =>
        frame({
          kicker: K,
          title: "Rules and milestones businesses plan around",
          body: timeline(
            [
              { kicker: "JUN 2025", title: "Stripe + Shopify", sub: "USDC checkout for merchants in 34 countries" },
              { kicker: "18 JUL 2025", title: "US GENIUS Act", sub: "100% liquid reserves, monthly disclosure", accent: true },
              { kicker: "1 JUL 2026", title: "EU MiCA", sub: "Transition ends; unauthorised providers stop serving EU clients" },
              { kicker: "OCT 2026", title: "EY survey", sub: "Corporate stablecoin use in production doubles to 18%" },
            ],
            { y: 400, cardH: 200 },
          ),
        }),
    },
    // 6 ─ Adoption bars
    {
      file: "business-blockchain-adoption-ey-2026.webp",
      heading: "Adoption Is Moving From Pilots to Production",
      placement: 'H2 "Adoption Is Moving From Pilots to Production"',
      alt: "EY-Parthenon survey of 521 executives, July to August 2026: corporate stablecoin use in production rose from 9 percent in 2025 to 18 percent; 76 percent of corporates rate ERP, treasury and banking connectivity as very important or critical; 63 percent are likely to adopt blockchain payments from their current bank or payments provider; only 9 percent of financial institutions plan to build stablecoin services entirely in-house",
      svg: () => {
        const bars = [
          ["Corporates using stablecoins in production, 2025", 9, C.muted],
          ["Corporates using stablecoins in production, 2026", 18, C.amber],
          ["Corporates: ERP / treasury / bank connectivity critical", 76, C.blue],
          ["Corporates likely to adopt via their current bank or provider", 63, C.blue],
          ["FIs offering or planning stablecoin services: build fully in-house", 9, C.green],
        ];
        let body = "";
        const x0 = 760, maxW = 700, top = 220, rh = 112;
        bars.forEach(([label, v, col], i) => {
          const y = top + i * rh;
          body += text(80, y + 34, label, { size: 20, fill: C.text, maxWidth: 640, lh: 26 });
          body += rect(x0, y + 6, maxW, 52, { r: 10, fill: "rgba(255,255,255,0.04)", stroke: C.stroke });
          const w = Math.max(14, (v / 100) * maxW);
          body += `<rect x="${x0}" y="${y + 6}" width="${w}" height="52" rx="10" fill="${col}" opacity="0.85"/>`;
          body += text(x0 + w + 16, y + 42, `${v}%`, { size: 24, weight: 700, fill: C.text });
        });
        body += text(80, 800, "Source: EY-Parthenon, blockchain-based payments survey, 521 executives, July–August 2026 (published October 2026).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Adoption is moving from pilots to production", body });
      },
    },
    // 7 ─ OG
    {
      file: "og-blockchain-development-for-businesses.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for businesses: startups, enterprises, financial institutions, fintechs, DeFi teams and small businesses",
      svg: () => {
        let body = text(80, 220, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 286, "Businesses", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Find the right starting point by business type", { size: 22, fill: C.muted });
        ["Startups", "Enterprise", "Banks", "FinTech", "DeFi", "Small business"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 190, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 175 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
