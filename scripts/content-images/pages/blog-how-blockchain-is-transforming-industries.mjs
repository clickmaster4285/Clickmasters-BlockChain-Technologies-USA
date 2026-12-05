import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/how-blockchain-is-transforming-industries
// Images are written to public/images/blogs/how-blockchain-is-transforming-industries/ (nested dir).
const K = "Guide · Blockchain Across Industries";

/** A column card with a coloured header and a list of rows. */
function column(x, y, w, h, head, sub, col, rows, o = {}) {
  let s = rect(x, y, w, h, { r: 18, stroke: col, sw: 2, fill: C.card });
  s += text(x + 26, y + 46, head, { size: 15, weight: 700, fill: col, ls: 2 });
  s += text(x + 26, y + 76, sub, { size: 16, fill: C.muted });
  s += `<line x1="${x + 26}" y1="${y + 96}" x2="${x + w - 26}" y2="${y + 96}" stroke="${C.stroke}" stroke-width="1.5"/>`;
  const rh = o.rh ?? 52;
  rows.forEach(([a, b], i) => {
    const ry = y + 130 + i * rh;
    s += `<circle cx="${x + 34}" cy="${ry - 6}" r="5" fill="${col}"/>`;
    s += text(x + 52, ry, a, { size: o.size ?? 18, weight: 600 });
    if (b) s += text(x + w - 26, ry, b, { size: 15, fill: C.muted, anchor: "end" });
  });
  return s;
}

export default {
  slug: "blogs/how-blockchain-is-transforming-industries",
  contentDir: "blog-how-blockchain-is-transforming-industries-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-blockchain-is-transforming-industries-hero.webp",
      placement: "Hero",
      alt: "How blockchain is transforming industries in 2026: in production for stablecoin settlement, tokenized Treasury funds, bank payment networks and diamond provenance; still pilots for patient records, land titles and energy trading; shut down for TradeLens, B3i and Contour",
      svg: () => {
        let body = "";
        body += text(80, 220, "How blockchain is", { size: 52, weight: 700 });
        body += text(80, 284, "transforming industries", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 340, "17 sectors, as of December 2026", { size: 30, weight: 600 });
        body += text(80, 400, "Where it works in production, where it is still\na pilot, and which well-funded networks shut down.\nNamed, dated examples only.", {
          size: 21,
          fill: C.muted,
          lh: 31,
        });
        ["Shared records", "Programmable money", "Provenance", "Automation"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 530 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += text(80, 700, "Integration with existing systems decides adoption.", { size: 18, fill: C.text });
        const cols = [
          ["IN PRODUCTION", C.green, ["Stablecoin settlement", "Tokenized Treasury funds", "Bank payment networks", "Diamond provenance"]],
          ["STILL PILOTS", C.amber, ["Patient records", "Land and deed titles", "P2P energy trading", "Government services"]],
          ["SHUT DOWN", C.red, ["TradeLens (2023)", "B3i (2022)", "Contour (2023)", "Most web3 games"]],
        ];
        cols.forEach(([h, col, rows], i) => {
          const x = 800 + i * 245,
            y = 170,
            w = 225;
          body += rect(x, y, w, 600, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + w / 2, y + 48, h, { size: 14, weight: 700, fill: col, anchor: "middle", ls: 1.5 });
          rows.forEach((r, j) => {
            const ry = y + 90 + j * 125;
            body += rect(x + 16, ry, w - 32, 100, { r: 12, fill: "rgba(255,255,255,0.03)", stroke: C.stroke });
            body += text(x + w / 2, ry + 50, r, { size: 18, weight: 600, anchor: "middle", maxWidth: w - 56, vcenter: true, lh: 24 });
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Four changes
    {
      file: "what-changes-when-an-industry-adopts-blockchain.webp",
      placement: 'H2 "What Actually Changes When an Industry Adopts Blockchain"',
      alt: "Four things that change when an industry adopts blockchain: one shared record replaces reconciled private databases, programmable money and assets settle at any hour with rules attached, provenance gives products and documents a tamper-evident history, and smart contracts automate agreements between companies; integration with existing ERP, payment and registry systems decides whether any of it is used",
      svg: () => {
        const cards = [
          ["01 · SHARED RECORD", "One ledger, many writers", "Members stop reconciling separate databases. No single member can quietly edit history.", "Bank networks, supplier consortia"],
          ["02 · PROGRAMMABLE ASSETS", "Money and assets with rules", "Stablecoins, fund shares and titles settle at any hour, with holder rules built in.", "Stablecoin settlement, tokenized funds"],
          ["03 · PROVENANCE", "A history from the source", "A product or document gets a tamper-evident trail. Usually only a hash goes on-chain.", "Diamonds, drugs, diplomas"],
          ["04 · AUTOMATION", "Agreements that run as code", "Pay on delivery, pay a claim when an index triggers, split royalties automatically.", "Parametric cover, royalty splits"],
        ];
        const cw = 340,
          gx = 26;
        let body = "";
        cards.forEach(([k, t, d, ex], i) => {
          const x = 80 + i * (cw + gx),
            y = 180;
          body += rect(x, y, cw, 470, { r: 18, fill: C.card });
          body += text(x + 26, y + 48, k, { size: 14, weight: 700, fill: C.amber, ls: 1.5 });
          body += text(x + 26, y + 96, t, { size: 24, weight: 700, maxWidth: cw - 52, lh: 30 });
          body += text(x + 26, y + 175, d, { size: 18, fill: C.muted, maxWidth: cw - 52, lh: 26 });
          body += `<line x1="${x + 26}" y1="${y + 370}" x2="${x + cw - 26}" y2="${y + 370}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(x + 26, y + 400, "WHERE IT SHOWS UP", { size: 12, weight: 700, fill: C.muted, ls: 1.5 });
          body += text(x + 26, y + 432, ex, { size: 17, weight: 600, maxWidth: cw - 52, lh: 23 });
          body += arrow(x + cw / 2, y + 474, x + cw / 2, 696);
        });
        body += box(80, 700, 1440, 96, {
          accent: true,
          title: "Integration with existing systems decides adoption",
          sub: "ERP, banking cores, registries and payment processors must read and write the ledger, or nobody uses it.",
          titleSize: 22,
          subSize: 16,
        });
        return frame({ kicker: K, title: "What changes when an industry adopts blockchain", body });
      },
    },
    // 3 ─ Maturity map
    {
      file: "blockchain-industry-maturity-map-2026.webp",
      placement: 'H2 "Where Blockchain Is Working, Where It Is Still a Pilot, and Where It Failed"',
      alt: "Blockchain maturity map as of December 2026: in production for stablecoin settlement, tokenized Treasury funds, bank payment networks, diamond provenance, electronic bills of lading, drug verification, commodity post-trade and energy certificates; pilots or early for land titles, patient records, peer-to-peer energy, central bank cross-border payments, government services and lease records; shut down or faded for TradeLens, B3i, Contour, Marco Polo, we.trade, Starbucks Odyssey and most web3 games",
      svg: () => {
        const w = 460,
          gx = 30,
          y = 175,
          h = 610;
        let body = "";
        body += column(80, y, w, h, "IN PRODUCTION", "Live at meaningful scale", C.green, [
          ["Stablecoin settlement", "FinTech"],
          ["Tokenized Treasury funds", "Finance"],
          ["Bank payment networks", "Finance"],
          ["Diamond provenance", "Supply chain"],
          ["Electronic bills of lading", "Logistics"],
          ["Drug product verification", "Pharma"],
          ["Commodity post-trade", "Agriculture"],
          ["Energy certificate trading", "Energy"],
          ["Digital diplomas", "Education"],
        ]);
        body += column(80 + w + gx, y, w, h, "PILOT OR EARLY", "Tests, contracts, small programs", C.amber, [
          ["Deed and land records", "Real estate"],
          ["Patient record exchange", "Healthcare"],
          ["Peer-to-peer energy", "Energy"],
          ["Central bank cross-border", "Finance"],
          ["Public records, procurement", "Government"],
          ["Lease and deposit records", "PropTech"],
          ["Portable work credentials", "HR"],
          ["Royalties and ticket access", "Media"],
          ["DAO legal wrappers", "Legal"],
        ]);
        body += column(80 + 2 * (w + gx), y, w, h, "SHUT DOWN OR FADED", "Named closures, with dates", C.red, [
          ["TradeLens", "2022–23"],
          ["B3i", "Jul 2022"],
          ["we.trade", "2022"],
          ["Marco Polo", "2023"],
          ["Contour", "Nov 2023"],
          ["Starbucks Odyssey", "Mar 2024"],
          ["75.5% of web3 games", "to Nov 2023"],
          ["RealT rent payouts", "suspended 2026"],
        ]);
        body += text(80, 820, "Editorial judgement on public evidence at 5 December 2026. Sources are linked in the guide.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Where blockchain works, where it is a pilot, where it failed", body });
      },
    },
    // 4 ─ Verified figures
    {
      file: "blockchain-deployment-figures-2026.webp",
      placement: 'H2 "Blockchain in Different Industries, Sector by Sector"',
      alt: "Verified blockchain deployment figures with dates: Kinexys more than 4 trillion dollars processed since inception (J.P. Morgan, 2025 data); 14.31 billion dollars in tokenized Treasury products (RWA.xyz, 5 December 2026); 73.9 billion dollars of USDC in circulation (Circle, 30 September 2026); Visa USDC settlement 3.5 billion dollar annualized run rate (Visa, 30 November 2025); more than 5 million diamonds on Tracr (GIA, 29 May 2026); 51.1 percent of eBL survey respondents use electronic bills of lading (ICC, 21 October 2026); Project Agorá test settled in about 80 seconds (BIS, July 2026); 75.5 percent of web3 games failed (CoinGecko, November 2023)",
      svg: () => {
        const tiles = [
          [">$4tn", "Processed on Kinexys since inception", "J.P. Morgan · 2025 data", C.green],
          ["$14.31bn", "Tokenized US Treasury products, 123 assets", "RWA.xyz · 5 Dec 2026", C.green],
          ["$73.9bn", "USDC in circulation", "Circle · 30 Sep 2026", C.green],
          ["$3.5bn", "Visa USDC settlement, annualized run rate", "Visa · 30 Nov 2025", C.green],
          ["5m+", "Rough diamonds registered on Tracr", "GIA · 29 May 2026", C.green],
          ["51.1%", "Survey respondents using eBLs in some form", "ICC / FIT Alliance · 21 Oct 2026", C.green],
          ["~80 s", "Average settlement in the Agorá test", "BIS · July 2026 (test)", C.amber],
          ["75.5%", "Web3 games launched 2018–23 that failed", "CoinGecko · Nov 2023", C.red],
        ];
        const tw = 345,
          th = 270,
          gx = 20,
          gy = 24;
        let body = "";
        tiles.forEach(([n, l, src, col], i) => {
          const x = 80 + (i % 4) * (tw + gx),
            y = 175 + Math.floor(i / 4) * (th + gy);
          body += rect(x, y, tw, th, { r: 16, fill: C.card });
          body += `<rect x="${x}" y="${y + 20}" width="5" height="${th - 40}" rx="2" fill="${col}"/>`;
          body += text(x + 30, y + 80, n, { size: 50, weight: 700, fill: col === C.green ? C.text : col });
          body += text(x + 30, y + 136, l, { size: 19, maxWidth: tw - 56, lh: 26 });
          body += text(x + 30, y + th - 28, src, { size: 15, fill: C.muted });
        });
        body += text(80, 790, "Figures as published by each source on the date shown; tokenized and stablecoin totals change daily. Agorá was a real-value test, not a live service.", { size: 16, fill: C.muted, maxWidth: 1300 });
        return frame({ kicker: K, title: "Verified deployment figures, with dates", body });
      },
    },
    // 5 ─ Cross-industry matrix
    {
      file: "blockchain-use-cases-across-industries-matrix.webp",
      placement: 'H2 "Blockchain Use Cases Across Industries: Comparison Table"',
      alt: "Matrix of blockchain use cases across 17 industries: financial services and fintech centre on payments and tokenized assets; supply chain, logistics, healthcare, agriculture, retail and education on provenance and shared records; insurance and media on automation; real estate on tokenized assets and shared records; maturity from production in finance, fintech, logistics and retail to pilots in real estate, government and proptech",
      svg: () => {
        const cols = ["SHARED\nRECORD", "PAYMENTS,\nSTABLECOINS", "TOKENIZED\nASSETS", "PROVENANCE", "AUTOMATION"];
        // [industry, main col indexes, secondary col indexes, maturity, colour]
        const rows = [
          ["Financial services", [1, 2], [0], "Production", C.green],
          ["FinTech", [1], [4], "Production", C.green],
          ["Insurance", [4], [2], "Pilot", C.amber],
          ["Healthcare", [3], [0], "Mixed", C.blue],
          ["Supply chain", [3], [0], "Production", C.green],
          ["Logistics", [0], [3], "Production", C.green],
          ["Real estate", [2], [0], "Pilot", C.amber],
          ["PropTech", [0], [1], "Early", C.amber],
          ["Energy", [3], [2], "Mixed", C.blue],
          ["Agriculture", [0], [3], "Mixed", C.blue],
          ["Retail", [1], [3], "Production", C.green],
          ["Gaming", [2], [1], "Niche", C.red],
          ["Media", [4], [2], "Early", C.amber],
          ["Education", [3], [], "Production", C.green],
          ["Government", [0], [1], "Pilot", C.amber],
          ["HR", [1], [3], "Early", C.amber],
          ["Legal", [3], [4], "Early", C.amber],
        ];
        const cx = [640, 810, 980, 1150, 1310],
          top = 160,
          hh = 60,
          rh = 34;
        let body = rect(70, top, 1460, hh + rows.length * rh + 14, { r: 16, fill: C.card });
        body += text(96, top + 40, "INDUSTRY", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        cols.forEach((c, i) => {
          const parts = c.split("\n");
          parts.forEach((p, j) => {
            body += text(cx[i], top + (parts.length === 1 ? 40 : 30 + j * 18), p, { size: 12, weight: 700, fill: C.amber, anchor: "middle", ls: 1 });
          });
        });
        body += text(1450, top + 40, "MATURITY", { size: 13, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        rows.forEach(([n, main, sec, m, col], i) => {
          const y = top + hh + i * rh;
          if (i % 2 === 0) body += `<rect x="78" y="${y + 2}" width="1444" height="${rh - 4}" rx="6" fill="rgba(255,255,255,0.03)"/>`;
          body += text(96, y + 24, n, { size: 18, weight: 600 });
          cols.forEach((_, k) => {
            const yy = y + rh / 2;
            if (main.includes(k)) body += `<circle cx="${cx[k]}" cy="${yy}" r="10" fill="${C.amber}"/>`;
            else if (sec.includes(k)) body += `<circle cx="${cx[k]}" cy="${yy}" r="8.5" fill="none" stroke="${C.amber}" stroke-width="2.5"/>`;
            else body += `<circle cx="${cx[k]}" cy="${yy}" r="2.5" fill="${C.dim}"/>`;
          });
          body += text(1450, y + 24, m, { size: 16, weight: 700, fill: col, anchor: "middle" });
        });
        const ly = top + hh + rows.length * rh + 44;
        body += `<circle cx="92" cy="${ly - 6}" r="9" fill="${C.amber}"/>`;
        body += text(110, ly, "Main use case", { size: 16 });
        body += `<circle cx="252" cy="${ly - 6}" r="8" fill="none" stroke="${C.amber}" stroke-width="2.5"/>`;
        body += text(270, ly, "Secondary use case. Maturity as of 5 December 2026; editorial judgement on public evidence.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Blockchain use cases across 17 industries", body, titleSize: 38 });
      },
    },
    // 6 ─ Integration build
    {
      file: "industry-blockchain-integration-architecture.webp",
      placement: 'H2 "What It Takes to Build Blockchain for Your Industry"',
      alt: "How an industry blockchain build connects to existing systems: ERP such as SAP or Oracle, banking cores, registries, clinical or certificate systems and payment processors exchange data through an integration layer of APIs, middleware, event listeners and oracles with a permissioned or public ledger running smart contracts; integration add-ons from the enterprise cost guide include SAP 40,000 to 100,000 dollars over 8 to 16 extra weeks and banking core 50,000 to 120,000 dollars over 10 to 18 extra weeks",
      svg: () => {
        let body = "";
        const sys = ["ERP (SAP, Oracle, Dynamics)", "Banking core", "Land, energy or certificate registry", "Clinical or product systems", "Payment processor, custodian"];
        body += text(80, 190, "EXISTING SYSTEMS", { size: 14, weight: 700, fill: C.muted, ls: 2 });
        sys.forEach((s, i) => {
          body += box(80, 210 + i * 88, 420, 72, { title: s, titleSize: 19, align: "left", pad: 22 });
        });
        // integration layer
        body += text(600, 190, "INTEGRATION LAYER", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += rect(600, 210, 400, 424, { r: 18, stroke: C.amber, sw: 2, fill: "#1f2033", filter: "glow" });
        ["APIs and middleware", "Event listeners and indexers", "Oracles for outside data", "Identity and key management"].forEach((l, i) => {
          body += pill(800, 256 + i * 100, l, { size: 16, w: 340, anchor: "middle" });
        });
        // ledger
        body += text(1100, 190, "LEDGER", { size: 14, weight: 700, fill: C.green, ls: 2 });
        body += rect(1100, 210, 420, 424, { r: 18, stroke: C.green, sw: 2, fill: C.card });
        body += text(1130, 262, "Permissioned or public network", { size: 21, weight: 700, maxWidth: 360 });
        ["Shared records and hashes", "Smart contracts with business rules", "Tokens or stablecoins, if any", "Audit trail all parties can check"].forEach((l, i) => {
          body += `<circle cx="1140" cy="${338 + i * 70 - 6}" r="5" fill="${C.green}"/>`;
          body += text(1158, 338 + i * 70, l, { size: 18, maxWidth: 340 });
        });
        body += arrow(504, 422, 596, 422, { both: true });
        body += arrow(1004, 422, 1096, 422, { both: true });
        // cost strip
        const costs = [
          ["SAP S/4HANA", "+$40k–$100k", "+8–16 wks"],
          ["Oracle Fusion", "+$35k–$90k", "+6–14 wks"],
          ["Dynamics 365", "+$30k–$75k", "+6–12 wks"],
          ["Custom / legacy", "+$25k–$80k", "+4–12 wks"],
          ["Banking core", "+$50k–$120k", "+10–18 wks"],
        ];
        body += text(80, 690, "INTEGRATION ADD-ONS (ENTERPRISE COST GUIDE)", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        costs.forEach(([a, b, c], i) => {
          const x = 80 + i * 292;
          body += rect(x, 706, 272, 104, { r: 14, fill: C.card });
          body += text(x + 20, 740, a, { size: 17, weight: 700 });
          body += text(x + 20, 772, b, { size: 19, weight: 600, fill: C.amber });
          body += text(x + 20, 798, c, { size: 15, fill: C.muted });
        });
        return frame({ kicker: K, title: "How an industry build connects to existing systems", body });
      },
    },
    // 7 ─ Mistakes
    {
      file: "industry-blockchain-mistakes.webp",
      placement: 'H2 "Common Mistakes When Bringing Blockchain Into an Industry"',
      alt: "Seven mistakes when bringing blockchain into an industry: starting with technology instead of the trust problem, a network owned by one competitor as with TradeLens, no integration budget, personal data on-chain, treating tokens as the product as with Starbucks Odyssey and RealT, assuming a pilot proves demand as with B3i, and ignoring regulation in each market",
      svg: () => {
        const items = [
          ["Technology before the trust problem", "One owner? A database is cheaper."],
          ["A network run by one competitor", "TradeLens: rivals would not join."],
          ["No integration budget", "Systems that cannot write leave it empty."],
          ["Personal data on-chain", "It cannot be reliably erased later."],
          ["Tokens as the product", "Odyssey, RealT and most web3 games."],
          ["Pilot taken as proof of demand", "B3i closed for lack of volume."],
          ["Regulation ignored by market", "US and EU rules changed in 2025–26."],
        ];
        let body = "";
        const cw = 345,
          gx = 20;
        items.forEach(([t, s], i) => {
          const row = i < 4 ? 0 : 1;
          const col = row === 0 ? i : i - 4;
          const x = (row === 0 ? 80 : 80 + (cw + gx) / 2) + col * (cw + gx);
          const y = 190 + row * 300;
          body += rect(x, y, cw, 270, { r: 16, fill: C.card, stroke: "rgba(248,113,113,0.45)" });
          body += numCircle(x + 50, y + 56, i + 1, { r: 22 });
          body += text(x + 26, y + 136, t, { size: 22, weight: 700, maxWidth: cw - 52, lh: 28 });
          body += text(x + 26, y + 205, s, { size: 17, fill: C.muted, maxWidth: cw - 52, lh: 24 });
        });
        body += text(80, 820, "Named examples are described in the guide with dates and sources.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Seven mistakes when bringing blockchain into an industry", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-how-blockchain-is-transforming-industries.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How blockchain is transforming industries in 2026: what is in production, what is still a pilot and what failed across 17 sectors",
      svg: () => {
        let body = text(80, 190, "How Blockchain Is", { size: 50, weight: 700 });
        body += text(80, 252, "Transforming Industries", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 304, "17 sectors, December 2026", { size: 24, fill: C.muted });
        ["Production", "Pilots", "Failures", "Costs"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 230, 360 + Math.floor(i / 2) * 56, l, { size: 15, w: 210 });
        });
        [
          ["In production", C.green],
          ["Still pilots", C.amber],
          ["Shut down", C.red],
        ].forEach(([l, col], i) => {
          body += rect(720, 150 + i * 110, 400, 86, { r: 14, stroke: col, sw: 2, fill: C.card });
          body += text(920, 150 + i * 110 + 52, l, { size: 24, weight: 700, fill: col, anchor: "middle" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
