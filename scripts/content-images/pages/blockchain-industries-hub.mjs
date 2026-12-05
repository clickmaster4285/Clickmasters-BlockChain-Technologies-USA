import { C, frame, box, text, pill, rect, timeline } from "../lib.mjs";

const K = "Blockchain Solutions by Industry";

const STATUS = [
  ["Live at scale", C.green, "#16241f", ["Financial services", "FinTech", "Retail & e-commerce", "Small business"]],
  ["Live in niches", C.amber, "#2a2218", ["Supply chain", "Insurance", "Energy", "Government", "Logistics", "Education", "Agriculture"]],
  ["Early or mixed", C.blue, "#16203a", ["Real estate", "Healthcare", "Gaming", "Media", "Legal", "HR", "PropTech"]],
];

function statusColumns(top, colH, chipH = 52) {
  let body = "";
  STATUS.forEach(([label, col, fill, items], i) => {
    const x = 80 + i * 490;
    body += rect(x, top, 460, colH, { r: 18, stroke: col, fill });
    body += text(x + 30, top + 52, label.toUpperCase(), { size: 16, weight: 700, fill: col, ls: 2 });
    body += text(x + 30, top + 84, `${items.length} industries`, { size: 17, fill: C.muted });
    items.forEach((it, j) => {
      body += box(x + 30, top + 110 + j * (chipH + 10), 400, chipH, { title: it, titleSize: 19, align: "left", pad: 20 });
    });
  });
  return body;
}

export default {
  slug: "blockchain-industries-hub",
  contentDir: "blockchain-industries-hub-seo",
  outDir: "blockchain-industries-hub",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-solutions-by-industry-hub.webp",
      placement: "Hero",
      alt: "Blockchain solutions by industry: 18 industries grouped by how far blockchain has reached production in December 2026; live at scale in financial services, fintech, retail and small-business payments; live in niches in supply chain, insurance, energy, government, logistics, education and agriculture; early or mixed in real estate, healthcare, gaming, media, legal, HR and proptech",
      svg: () => {
        let body = "";
        body += text(80, 236, "Blockchain", { size: 50, weight: 700 });
        body += text(80, 296, "by industry", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "18 industries compared by what is\nactually live, the rules that apply\nand what a first project costs.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "18 guides"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        STATUS.forEach(([label, col, fill, items], i) => {
          const y = 150 + i * 230;
          body += rect(660, y, 860, 206, { r: 18, stroke: col, fill });
          body += text(690, y + 44, label.toUpperCase(), { size: 15, weight: 700, fill: col, ls: 2 });
          items.forEach((it, j) => {
            const cx = 690 + (j % 4) * 205;
            const cy = y + 70 + Math.floor(j / 4) * 60;
            body += pill(cx, cy, it, { size: 13, w: 190, color: col, fill: "rgba(255,255,255,0.03)", ls: 0.3 });
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Find your industry: maturity map
    {
      file: "blockchain-maturity-by-industry-2026.webp",
      heading: "Find Your Industry",
      placement: 'H2 "Find Your Industry"',
      alt: "Blockchain maturity by industry in December 2026: live at scale in financial services, fintech, retail and e-commerce, and small business; live in niches in supply chain, insurance, energy, government, logistics, education and agriculture; early or mixed in real estate, healthcare, gaming, media, legal, HR and proptech",
      svg: () => frame({ kicker: K, title: "Where blockchain is live, by industry (Dec 2026)", body: statusColumns(190, 650) }),
    },
    // 3 ─ What separates
    {
      file: "blockchain-industry-projects-that-last-vs-close.webp",
      heading: "What Separates Live Systems From Failed Pilots",
      placement: 'H2 "What Separates Live Systems From Failed Pilots"',
      alt: "What separates industry blockchain projects that last from those that close: projects that last attach to an existing cost, answer a rule or buyer requirement, keep personal data off-chain, start with a few committed participants and integrate with existing systems; projects that close promise unbudgeted value, depend on voluntary participation by competitors, put sensitive data on-chain, launch as large consortia first and run as separate silos; examples State Farm and USAA subrogation since 2021 versus TradeLens closed 2022 and B3i insolvent 2022",
      svg: () => {
        const rows = [
          ["Attach to a cost the industry already pays", "Promise value nobody has budgeted for"],
          ["Answer a rule or buyer requirement", "Depend on competitors joining voluntarily"],
          ["Keep personal data off-chain", "Put sensitive data on a shared ledger"],
          ["Start with a few committed participants", "Launch as a big consortium first"],
          ["Integrate with existing systems", "Run as a separate silo"],
        ];
        let body = "";
        body += pill(80, 190, "PROJECTS THAT LAST", { size: 15, w: 700, color: C.green, fill: "rgba(52,211,153,0.08)", ls: 2 });
        body += pill(820, 190, "PROJECTS THAT CLOSE", { size: 15, w: 700, color: C.red, fill: "rgba(248,113,113,0.08)", ls: 2 });
        rows.forEach(([a, b], i) => {
          const y = 250 + i * 92;
          body += box(80, y, 700, 78, { title: a, titleSize: 20, align: "left", pad: 24, stroke: "rgba(52,211,153,0.45)" });
          body += box(820, y, 700, 78, { title: b, titleSize: 20, align: "left", pad: 24, stroke: "rgba(248,113,113,0.45)" });
        });
        body += text(80, 760, "e.g. State Farm + USAA subrogation, live since Jan 2021", { size: 18, fill: C.green });
        body += text(820, 760, "e.g. TradeLens (closed, Nov 2022) · B3i (insolvent, Jul 2022)", { size: 18, fill: C.red });
        return frame({ kicker: K, title: "What separates live systems from failed pilots", body });
      },
    },
    // 4 ─ Rules timeline
    {
      file: "industry-blockchain-rules-timeline-2025-2027.webp",
      heading: "Rules and Deadlines That Shape Industry Projects",
      placement: 'H2 "Rules and Deadlines That Shape Industry Projects"',
      alt: "Rules and deadlines that shape industry blockchain projects: US GENIUS Act signed 18 July 2025; EU MiCA transition for crypto-asset service providers ended 1 July 2026; EU Digital Product Passport registry live 20 July 2026; EU battery passport mandatory 18 February 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "Rules and deadlines that shape industry projects",
          body: timeline(
            [
              { kicker: "18 JUL 2025", title: "US GENIUS Act", sub: "Payment stablecoins: 100% reserves. Finance, fintech, retail" },
              { kicker: "1 JUL 2026", title: "EU MiCA", sub: "Provider transition ends. Fintech, finance" },
              { kicker: "20 JUL 2026", title: "EU DPP registry", sub: "Product passport registry live. Supply chain, retail" },
              { kicker: "18 FEB 2027", title: "Battery passport", sub: "Mandatory for EV, LMT, home and industrial batteries", accent: true },
            ],
            { y: 400, cardH: 170 },
          ),
        }),
    },
    // 5 ─ Network type
    {
      file: "public-private-hybrid-blockchain-by-industry.webp",
      heading: "Public, Private or Hybrid: Which Fits Your Industry",
      placement: 'H2 "Public, Private or Hybrid: Which Fits Your Industry"',
      alt: "Which blockchain network type fits each industry: public chains or layer 2 for open participation, payments and tradable assets such as fintech payouts, retail checkout, gaming assets and tokenized funds; permissioned networks for known companies sharing sensitive records such as supply chain, insurance claims, healthcare consent and logistics documents; hybrid for private data with public proof, such as real estate tokens and product passports",
      svg: () => {
        const cols = [
          ["Public chain / L2", "Open participation, payments, tradable assets", ["FinTech payouts", "Retail checkout", "Gaming assets", "Tokenized funds"], C.blue],
          ["Permissioned", "Known companies sharing sensitive records", ["Supply chain", "Insurance claims", "Healthcare consent", "Logistics documents"], C.amber],
          ["Hybrid", "Private data, public proof or settlement", ["Real estate tokens", "Product passports", "Trade finance", "Credentials"], C.green],
        ];
        let body = "";
        cols.forEach(([t, sub, items, col], i) => {
          const x = 80 + i * 490;
          body += rect(x, 200, 460, 600, { r: 18, stroke: col });
          body += text(x + 30, 258, t, { size: 28, weight: 700, fill: col });
          body += text(x + 30, 300, sub, { size: 18, fill: C.muted, maxWidth: 400, lh: 25 });
          items.forEach((it, j) => {
            body += box(x + 30, 390 + j * 96, 400, 76, { title: it, titleSize: 20, align: "left", pad: 22 });
          });
        });
        return frame({ kicker: K, title: "Public, private or hybrid: which fits your industry", body });
      },
    },
    // 6 ─ Cost ladder
    {
      file: "industry-blockchain-project-cost-ladder.webp",
      heading: "What Industry Projects Cost",
      placement: 'H2 "What Industry Projects Cost"',
      alt: "Industry blockchain project costs: use-case assessment $15,000 to $30,000 in 2 to 4 weeks; focused pilot development from $80,000 in 12 to 20 weeks; focused pilot including audit $100,000 to $200,000 in 12 to 18 weeks; full process implementation including audit $185,000 to $345,000 in 18 to 28 weeks; consortium network $430,000 to $840,000 or more in 36 to 52 weeks",
      svg: () => {
        const steps = [
          ["Use-case assessment", "$15K–$30K", "2–4 wks", 0.04],
          ["Focused pilot (development)", "From $80K", "12–20 wks", 0.1],
          ["Focused pilot incl. audit", "$100K–$200K", "12–18 wks", 0.24],
          ["Full process implementation", "$185K–$345K", "18–28 wks", 0.41],
          ["Consortium network", "$430K–$840K+", "36–52 wks", 1],
        ];
        let body = "";
        const x0 = 640, maxW = 640;
        steps.forEach(([label, cost, time, f], i) => {
          const y = 210 + i * 120;
          body += text(80, y + 42, label, { size: 22, weight: 600 });
          body += rect(x0, y + 8, maxW, 56, { r: 10, fill: "rgba(255,255,255,0.04)", stroke: C.stroke });
          const w = Math.max(24, f * maxW);
          body += `<rect x="${x0}" y="${y + 8}" width="${w}" height="56" rx="10" fill="${i === 0 ? C.green : C.amber}" opacity="0.85"/>`;
          body += text(x0 + maxW + 30, y + 36, cost, { size: 22, weight: 700 });
          body += text(x0 + maxW + 30, y + 64, time, { size: 17, fill: C.muted });
        });
        body += text(80, 840, "Integration is often the largest single item: SAP +$40K–$100K, banking core +$50K–$120K (enterprise cost guide).", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "What industry projects cost", body });
      },
    },
    // 7 ─ OG
    {
      file: "og-blockchain-solutions-by-industry.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain solutions by industry: 18 industries compared by what is live, the rules and first-project costs",
      svg: () => {
        let body = text(80, 220, "Blockchain Solutions", { size: 52, weight: 700 });
        body += text(80, 284, "by Industry", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 340, "18 industries · what is live · rules · costs", { size: 22, fill: C.muted });
        ["Finance", "Supply chain", "Healthcare", "Real estate", "Retail", "Energy"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 190, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 175 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
