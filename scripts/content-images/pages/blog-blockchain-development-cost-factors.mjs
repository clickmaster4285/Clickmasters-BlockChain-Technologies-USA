import { C, frame, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/blockchain-development-cost-factors
// Images are written to public/images/blogs/blockchain-development-cost-factors/ (nested dir).
// Every Clickmasters price is copied from the live cost guides (see file 05 §4).
const K = "Guide · Blockchain Cost Factors";

/** Horizontal range bar on a shared $ scale. */
function rangeBar(x, y, w, lo, hi, max, col, o = {}) {
  const x1 = x + (lo / max) * w;
  const x2 = x + (hi / max) * w;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${o.h ?? 26}" rx="${(o.h ?? 26) / 2}" fill="rgba(255,255,255,0.04)"/>`;
  s += `<rect x="${x1.toFixed(1)}" y="${y}" width="${(x2 - x1).toFixed(1)}" height="${o.h ?? 26}" rx="${(o.h ?? 26) / 2}" fill="${col}" opacity="${o.op ?? 0.9}"/>`;
  return s;
}

export default {
  slug: "blogs/blockchain-development-cost-factors",
  contentDir: "blog-blockchain-development-cost-factors-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-cost-factors-hero.webp",
      placement: "Hero",
      alt: "Blockchain development cost factors: on-chain logic, chain choice, audit scope, integrations and compliance drive the build; illustrative budgets from about $28,000 for an audited contract, $60,000 for a focused dApp and $155,000 for an enterprise pilot with SAP; running costs of 15 to 25 percent of the build each year",
      svg: () => {
        let body = "";
        body += text(80, 220, "Blockchain development", { size: 52, weight: 700 });
        body += text(80, 284, "cost: what drives it", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 344, "Factors, pricing models, budgets and running costs", { size: 26, weight: 600 });
        body += text(80, 404, "Scope decides the price far more than the chain.\nEvery figure is a published range, not a quote.", {
          size: 21,
          fill: C.muted,
          lh: 31,
        });
        ["On-chain logic", "Chain choice", "Audit scope", "Integrations", "Compliance", "Running costs"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        // Budget cards
        const cards = [
          ["Audited contract", "$28K–$68K", "4–8 weeks", C.green],
          ["Focused dApp (web)", "$60K–$135K", "10–16 weeks", C.blue],
          ["Enterprise pilot + SAP", "$155K–$330K", "22–38 weeks", C.amber],
        ];
        cards.forEach(([h, v, t, col], i) => {
          const y = 170 + i * 190;
          body += rect(820, y, 700, 160, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(856, y + 52, h.toUpperCase(), { size: 16, weight: 700, fill: col, ls: 2 });
          body += text(856, y + 118, v, { size: 48, weight: 700 });
          body += text(1490, y + 118, t, { size: 20, fill: C.muted, anchor: "end" });
        });
        body += text(820, 780, "Illustrative build budgets · plus 15–25% of build per year to run", { size: 17, fill: C.muted });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Budget stack
    {
      file: "where-a-blockchain-budget-goes.webp",
      heading: "Where a Blockchain Budget Goes",
      placement: "Under H2 “Where a Blockchain Budget Goes”",
      alt: "The seven layers of a blockchain budget: discovery and architecture, smart contracts, applications such as web, mobile and indexing, integration with ERP, payment and data systems, security testing and independent audit, compliance such as KYC and AML, and launch and operations including monitoring, nodes and upgrades; a quote that skips a layer moves its cost later",
      svg: () => {
        let body = "";
        const layers = [
          ["Discovery and architecture", "Requirements, chain choice, key and security model", "$8K–$20K scoping sprint"],
          ["Smart contracts", "Tokens, escrow, lending logic, access control", "Most security-sensitive code"],
          ["Applications", "Web and mobile apps, admin panel, indexing", "Often the largest line"],
          ["Integration", "ERP, payments, identity, oracles", "SAP +$40K–$100K"],
          ["Security", "Tests, fuzzing, independent audit, re-audit", "Audit $5K–$150K+"],
          ["Compliance", "KYC, AML, data protection, legal review", "KYC +$20K–$50K"],
          ["Launch and operations", "Deployment, monitoring, nodes, upgrades", "15–25% of build per year"],
        ];
        layers.forEach(([h, s, v], i) => {
          const y = 190 + i * 92;
          const inset = i * 14;
          body += rect(80 + inset, y, 1440 - inset * 2, 78, { r: 14, fill: C.card, stroke: i === 6 ? C.amber : C.stroke });
          body += numCircle(130 + inset, y + 39, i + 1, { r: 20 });
          body += text(180 + inset, y + 34, h, { size: 22, weight: 700 });
          body += text(180 + inset, y + 62, s, { size: 16, fill: C.muted });
          body += text(1490 - inset, y + 47, v, { size: 18, weight: 600, fill: C.amber, anchor: "end" });
        });
        body += text(80, 858, "A quote that skips a layer is not cheaper. It moves that cost later.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Where a blockchain budget goes", body });
      },
    },
    // 3 ─ Factors
    {
      file: "blockchain-development-cost-factors.webp",
      heading: "The Factors That Move the Price",
      placement: "Under H2 “The Factors That Move the Price”",
      alt: "Blockchain development cost factors with example add-ons from Clickmasters cost guides: on-chain logic from an ERC-20 with vesting at $20,000 to $40,000 to a lending protocol at $120,000 to $260,000; each extra chain $10,000 to $25,000; audit from $5,000 to $12,000 for a simple contract to $80,000 to $150,000 or more for a large protocol; SAP integration $40,000 to $100,000; mobile apps $60,000 to $140,000; social login $8,000 to $20,000; KYC compliance $20,000 to $50,000",
      svg: () => {
        let body = "";
        const max = 300;
        const rows = [
          ["On-chain logic: ERC-20 with vesting", 20, 40, C.green],
          ["On-chain logic: lending protocol", 120, 260, C.red],
          ["Audit: single simple contract", 5, 12, C.green],
          ["Audit: large protocol (8+ contracts)", 80, 150, C.red],
          ["Integration: SAP", 40, 100, C.amber],
          ["UX: iOS + Android apps", 60, 140, C.amber],
          ["UX: social login wallet", 8, 20, C.blue],
          ["Compliance: KYC integration", 20, 50, C.blue],
          ["Each additional chain (dApp)", 10, 25, C.blue],
        ];
        const x0 = 640,
          w = 820;
        [0, 50, 100, 150, 200, 250, 300].forEach((v) => {
          const x = x0 + (v / max) * w;
          body += `<line x1="${x}" y1="190" x2="${x}" y2="800" stroke="${C.stroke}" stroke-dasharray="4 6"/>`;
          body += text(x, 830, `$${v}K`, { size: 15, fill: C.muted, anchor: "middle" });
        });
        rows.forEach(([l, lo, hi, col], i) => {
          const y = 200 + i * 66;
          body += text(80, y + 20, l, { size: 19, weight: 600 });
          body += rangeBar(x0, y, w, lo, hi, max, col);
          body += text(x0 + (hi / max) * w + 12, y + 19, `$${lo}K–$${hi}K${hi === 150 ? "+" : ""}`, { size: 16, fill: C.text });
        });
        body += text(80, 870, "Ranges from Clickmasters cost guides, December 2026. Indicative, not quotes.", { size: 15, fill: C.muted });
        return frame({ kicker: K, title: "What moves the price: example add-ons", body });
      },
    },
    // 4 ─ Pricing models
    {
      file: "blockchain-development-pricing-models.webp",
      heading: "Pricing Models: Fixed Price, Time and Materials, Milestones or a Dedicated Team",
      placement: "Under H2 “Pricing Models…”",
      alt: "Four blockchain development pricing models compared: fixed price, where the vendor carries scope risk and which suits a written specification; time and materials, where the client carries the risk and which suits discovery and research; milestone-based, where risk is shared phase by phase and which suits most production builds; and dedicated team, where the client carries the risk and which suits long programmes; recommended pattern is discovery first, then fixed milestones with the audit as its own milestone",
      svg: () => {
        let body = "";
        const cols = [
          ["FIXED PRICE", C.green, "Vendor (within scope)", "Written spec after discovery", "Thin spec → change requests"],
          ["TIME & MATERIALS", C.blue, "You", "Discovery, research, prototypes", "No cap → set a ceiling"],
          ["MILESTONES", C.amber, "Shared, phase by phase", "Most production builds", "Vague acceptance criteria"],
          ["DEDICATED TEAM", C.muted, "You", "Long programmes, roadmaps", "Paying for idle capacity"],
        ];
        const w = 345,
          gx = 20;
        cols.forEach(([h, col, risk, best, watch], i) => {
          const x = 80 + i * (w + gx),
            y = 180;
          body += rect(x, y, w, 520, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + w / 2, y + 50, h, { size: 18, weight: 700, fill: col, anchor: "middle", ls: 1.5 });
          [
            ["Scope risk sits with", risk],
            ["Best for", best],
            ["Watch for", watch],
          ].forEach(([k, v], j) => {
            const ry = y + 110 + j * 135;
            body += text(x + 26, ry, k.toUpperCase(), { size: 13, weight: 700, fill: C.muted, ls: 1.5 });
            body += text(x + 26, ry + 38, v, { size: 21, weight: 600, maxWidth: w - 52, lh: 28 });
          });
        });
        body += rect(80, 730, 1440, 100, { r: 16, fill: "rgba(245,165,36,0.08)", stroke: C.amber });
        body += text(110, 772, "A pattern that works for most projects", { size: 15, weight: 700, fill: C.amber, ls: 1.5 });
        body += text(110, 808, "Discovery first  →  fixed-price milestones against its spec  →  audit as its own milestone  →  15–20% contingency", { size: 21, weight: 600 });
        return frame({ kicker: K, title: "Pricing models and who carries the risk", body });
      },
    },
    // 5 ─ Sample budgets
    {
      file: "blockchain-sample-budgets.webp",
      heading: "Three Sample Budgets, Line by Line",
      placement: "Under H2 “Three Sample Budgets, Line by Line”",
      alt: "Three illustrative blockchain budgets built from published ranges: an audited escrow contract at $28,000 to $68,000 made of an architecture sprint, contract development and audit; a focused consumer dApp at $60,000 to $135,000 made of the dApp build, audit and social login, or $120,000 to $275,000 with mobile apps; and an enterprise pilot at $155,000 to $330,000 made of a use-case assessment, a focused pilot including audit and SAP integration",
      svg: () => {
        let body = "";
        const budgets = [
          ["Audited escrow contract", "$28K–$68K", [["Architecture sprint", 8, 20], ["Contract development", 12, 30], ["Independent audit", 8, 18]]],
          ["Focused consumer dApp (web)", "$60K–$135K", [["dApp build", 40, 90], ["Audit", 12, 25], ["Social login", 8, 20]]],
          ["Enterprise pilot with SAP", "$155K–$330K", [["Use-case assessment", 15, 30], ["Pilot incl. audit", 100, 200], ["SAP integration", 40, 100]]],
        ];
        const cols = [C.blue, C.green, C.amber];
        budgets.forEach(([h, tot, lines], i) => {
          const y = 185 + i * 220;
          body += rect(80, y, 1440, 200, { r: 18, fill: C.card, stroke: C.stroke });
          body += text(112, y + 50, h, { size: 24, weight: 700 });
          body += text(1488, y + 54, tot, { size: 34, weight: 700, fill: C.amber, anchor: "end" });
          lines.forEach(([l, lo, hi], j) => {
            const x = 112 + j * 460;
            body += rect(x, y + 84, 440, 92, { r: 12, fill: "rgba(255,255,255,0.03)", stroke: cols[j] });
            body += text(x + 22, y + 120, l, { size: 18, weight: 600 });
            body += text(x + 22, y + 156, `$${lo}K–$${hi}K`, { size: 22, weight: 700, fill: cols[j] });
            if (j < 2) body += text(x + 450, y + 138, "+", { size: 26, weight: 700, fill: C.muted, anchor: "middle" });
          });
        });
        body += text(80, 868, "Illustrative sums of ranges from our cost guides. Optional iOS + Android apps add $60K–$140K to the dApp.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Three sample budgets, line by line", body });
      },
    },
    // 6 ─ Three-year view
    {
      file: "blockchain-three-year-cost-of-ownership.webp",
      heading: "Running Costs After Launch: The Three-Year View",
      placement: "Under H2 “Running Costs After Launch…”",
      alt: "Three-year cost of ownership for the sample budgets using maintenance of 15 to 25 percent of the build per year: audited escrow contract build $28,000 to $68,000 plus $12,600 to $51,000 maintenance, about $41,000 to $119,000 in total; focused dApp build $60,000 to $135,000 plus $27,000 to $101,000, about $87,000 to $236,000; enterprise pilot with SAP build $155,000 to $330,000 plus $70,000 to $248,000, about $225,000 to $578,000; gas, data feeds and new features are extra",
      svg: () => {
        let body = "";
        const max = 600;
        const rows = [
          ["Audited escrow contract", [28, 68], [41, 119]],
          ["Focused dApp (web)", [60, 135], [87, 236]],
          ["Enterprise pilot with SAP", [155, 330], [225, 578]],
        ];
        const x0 = 480,
          w = 1000;
        [0, 100, 200, 300, 400, 500, 600].forEach((v) => {
          const x = x0 + (v / max) * w;
          body += `<line x1="${x}" y1="200" x2="${x}" y2="700" stroke="${C.stroke}" stroke-dasharray="4 6"/>`;
          body += text(x, 730, `$${v}K`, { size: 15, fill: C.muted, anchor: "middle" });
        });
        rows.forEach(([l, b, t], i) => {
          const y = 220 + i * 165;
          body += text(80, y + 50, l, { size: 22, weight: 700 });
          body += text(x0 - 30, y + 24, "Build", { size: 15, fill: C.muted, anchor: "end" });
          body += rangeBar(x0, y + 6, w, b[0], b[1], max, C.blue, { h: 24 });
          body += text(x0 + (b[1] / max) * w + 12, y + 24, `$${b[0]}K–$${b[1]}K`, { size: 16 });
          body += text(x0 - 30, y + 74, "3 years", { size: 15, fill: C.muted, anchor: "end" });
          body += rangeBar(x0, y + 56, w, t[0], t[1], max, C.amber, { h: 24 });
          body += text(t[1] > 500 ? x0 + (t[1] / max) * w - 18 : x0 + (t[1] / max) * w + 12, y + 74, `≈$${t[0]}K–$${t[1]}K`, { size: 16, weight: 700, fill: t[1] > 500 ? C.bg1 : C.amber, anchor: t[1] > 500 ? "end" : "start" });
        });
        body += rect(80, 760, 1440, 70, { r: 14, fill: C.card, stroke: C.stroke });
        body += text(110, 803, "Maintenance 15–25% of build per year. Gas, data feeds ($500–$3K/mo), re-audits ($5K–$20K each) and new features are extra.", { size: 19 });
        return frame({ kicker: K, title: "Build cost vs. three-year cost of ownership", body });
      },
    },
    // 7 ─ Safe cuts vs false economies
    {
      file: "lower-blockchain-cost-without-cutting-security.webp",
      heading: "How to Lower Cost Without Cutting Security",
      placement: "Under H2 “How to Lower Cost Without Cutting Security”",
      alt: "Safe ways to lower blockchain development cost: pay for discovery first, build on an established chain or L2, use audited libraries, launch on one chain, start with a web app, arrive at the audit prepared and choose white-label where the product is not the differentiator; false economies: skipping the audit, no monitoring, admin keys on a laptop, changing chain mid-build and adding compliance after launch; more than $3.4 billion was stolen in 2025 according to Chainalysis",
      svg: () => {
        let body = "";
        const safe = ["Pay for discovery first", "Established chain or L2", "Audited libraries (OpenZeppelin)", "Launch on one chain", "Web app first, mobile later", "Arrive at the audit prepared", "White-label where not core"];
        const bad = ["Skipping the independent audit", "No monitoring or incident plan", "Admin keys on a laptop", "Changing chain mid-build", "Compliance added after launch"];
        body += rect(80, 180, 700, 620, { r: 18, stroke: C.green, sw: 2, fill: C.card });
        body += text(112, 232, "SAFE WAYS TO SPEND LESS", { size: 17, weight: 700, fill: C.green, ls: 2 });
        safe.forEach((l, i) => {
          const y = 300 + i * 70;
          body += `<circle cx="124" cy="${y - 7}" r="12" fill="${C.green}" opacity="0.2"/><path d="M118 ${y - 7} l4 5 l8 -10" stroke="${C.green}" stroke-width="3" fill="none"/>`;
          body += text(150, y, l, { size: 22, weight: 600 });
        });
        body += rect(820, 180, 700, 620, { r: 18, stroke: C.red, sw: 2, fill: C.card });
        body += text(852, 232, "FALSE ECONOMIES", { size: 17, weight: 700, fill: C.red, ls: 2 });
        bad.forEach((l, i) => {
          const y = 300 + i * 70;
          body += `<circle cx="864" cy="${y - 7}" r="12" fill="${C.red}" opacity="0.2"/><path d="M858 ${y - 13} l12 12 M870 ${y - 13} l-12 12" stroke="${C.red}" stroke-width="3"/>`;
          body += text(890, y, l, { size: 22, weight: 600 });
        });
        body += text(852, 700, ">$3.4B", { size: 54, weight: 700, fill: C.red });
        body += text(852, 746, "stolen from crypto services, Jan–early Dec 2025 (Chainalysis)", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Lower the cost without cutting security", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-cost-factors.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development cost: factors, pricing models, sample budgets and three-year running costs",
      svg: () => {
        let body = text(80, 190, "Blockchain Development", { size: 50, weight: 700 });
        body += text(80, 252, "Cost Factors", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 304, "Pricing models, budgets, running costs", { size: 24, fill: C.muted });
        ["Factors", "Pricing models", "Sample budgets", "3-year view"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 250, 360 + Math.floor(i / 2) * 56, l, { size: 15, w: 230 });
        });
        [
          ["$28K–$68K", "Audited contract", C.green],
          ["$60K–$135K", "Focused dApp", C.blue],
          ["$155K–$330K", "Enterprise pilot", C.amber],
        ].forEach(([v, l, col], i) => {
          body += rect(700, 140 + i * 120, 420, 96, { r: 14, stroke: col, sw: 2, fill: C.card });
          body += text(730, 140 + i * 120 + 58, v, { size: 30, weight: 700, fill: col });
          body += text(1090, 140 + i * 120 + 58, l, { size: 18, fill: C.muted, anchor: "end" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
