import { C, frame, box, text, pill, rect } from "../lib.mjs";

const K = "Blockchain Development Benefits";

export default {
  slug: "blockchain-development-benefits",
  contentDir: "blockchain-development-benefits-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-benefits-hub.webp",
      placement: "Hero",
      alt: "Six blockchain development benefits of a specialist team, each with a measurable business result: security built in, fewer audit findings; faster time to production, earlier launch; lower long-term cost, no rewrites; multi-chain flexibility, no lock-in; compliance-aware engineering, requirements met; support after launch, fewer incidents",
      svg: () => {
        let body = "";
        body += text(80, 236, "Benefits you", { size: 50, weight: 700 });
        body += text(80, 296, "can measure", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "What a specialist blockchain team\nchanges for your business, and how\nto check it was delivered.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "6 benefits, 6 measures"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const b = [
          ["Security built in", "Fewer audit findings"],
          ["Faster to production", "Earlier launch"],
          ["Lower long-term cost", "No rewrites"],
          ["Multi-chain flexibility", "No lock-in"],
          ["Compliance-aware", "Requirements met"],
          ["Support after launch", "Fewer incidents"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 170 + Math.floor(i / 2) * 150;
          body += box(x, y, 390, 124, { title: t, sub: s, titleSize: 22, subSize: 17, accent: i === 0 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Six benefits with measures
    {
      file: "six-benefits-of-specialist-blockchain-development.webp",
      heading: "Six Benefits of Specialist Blockchain Development",
      placement: 'H2 "Six Benefits of Specialist Blockchain Development"',
      alt: "Six benefits of specialist blockchain development with how to measure each: security built in, measured by audit findings and re-audit passes; faster time to production, by milestones against plan; lower long-term cost, by gas per key action and design-caused change requests; multi-chain flexibility, by effort to add or move a network; compliance-aware engineering, by requirements traced to design; support after launch, by incidents, time to detect and recovery time",
      svg: () => {
        let body = "";
        const rows = [
          ["Security built in from day one", "Audit findings; re-audit passes"],
          ["Faster time to production", "Milestones against plan"],
          ["Lower long-term cost", "Gas per key action; design-caused changes"],
          ["Multi-chain flexibility", "Effort to add or move a network"],
          ["Compliance-aware engineering", "Requirements traced to design"],
          ["Support after launch", "Incidents; time to detect; recovery"],
        ];
        body += text(120, 200, "BENEFIT", { size: 13, weight: 700, fill: C.muted, ls: 2 });
        body += text(860, 200, "HOW TO MEASURE IT", { size: 13, weight: 700, fill: C.green, ls: 2 });
        rows.forEach(([a, b], i) => {
          const y = 220 + i * 92;
          body += rect(80, y, 1440, 76, { r: 12, stroke: i === 0 ? C.amber : C.stroke });
          body += text(120, y + 48, a, { size: 22, weight: 700 });
          body += text(860, y + 48, b, { size: 20, fill: C.green });
        });
        return frame({ kicker: K, title: "Six benefits, six measures", body });
      },
    },
    // 3 ─ Cost of getting it wrong
    {
      file: "cost-of-getting-blockchain-development-wrong.webp",
      heading: "What the Benefits Are Worth: the Cost of Getting It Wrong",
      placement: 'H2 "What the Benefits Are Worth: the Cost of Getting It Wrong"',
      alt: "What blockchain development benefits avoid: $1.32 billion lost across 344 incidents in H1 2026 according to CertiK; $5,000 to $20,000 per extra re-audit pass according to Sherlock; 93.9% of long-running bug bounty programmes paid a critical bug according to Immunefi; 76% of corporates rate ERP, treasury and banking connectivity very important or critical according to EY-Parthenon",
      svg: () => {
        let body = "";
        const items = [
          ["$1.32B", "Security added late", "lost across 344 incidents, H1 2026 (CertiK)", C.red],
          ["$5K–$20K", "Untested code at audit", "per extra re-audit pass (Sherlock, Nov 2026)", C.amber],
          ["93.9%", "No plan for live bugs", "of 5+ year bounty programmes paid a critical (Immunefi)", C.amber],
          ["76%", "Integration left for later", "of corporates rate ERP/treasury links critical (EY)", C.amber],
        ];
        items.forEach(([big, t, s, col], i) => {
          const x = 80 + (i % 2) * 730;
          const y = 200 + Math.floor(i / 2) * 280;
          body += rect(x, y, 700, 250, { r: 18, stroke: i === 0 ? C.amber : C.stroke });
          body += text(x + 36, y + 90, big, { size: 46, weight: 700, fill: col });
          body += text(x + 36, y + 150, t, { size: 26, weight: 700 });
          body += text(x + 36, y + 196, s, { size: 18, fill: C.muted, maxWidth: 630, lh: 25 });
        });
        return frame({ kicker: K, title: "What the benefits avoid", body });
      },
    },
    // 4 ─ By business type
    {
      file: "blockchain-benefits-by-business-type.webp",
      heading: "Benefits by Business Type",
      placement: 'H2 "Benefits by Business Type"',
      alt: "Which blockchain development benefits matter most by business type: startups, faster time to production and lower long-term cost; enterprises, compliance, integration and support; banks, fintechs and payments firms, compliance and security; DeFi and Web3 teams, security and support after launch",
      svg: () => {
        let body = "";
        const t = [
          ["Startup", ["Faster to production", "Lower long-term cost"], "Limited runway"],
          ["Enterprise", ["Compliance-aware", "Integration + support"], "Long service life"],
          ["Bank / fintech", ["Compliance", "Security"], "Regulators watching"],
          ["DeFi / Web3", ["Security", "Support after launch"], "Code holds funds"],
        ];
        t.forEach(([name, items, why], i) => {
          const x = 80 + i * 365;
          body += rect(x, 200, 340, 380, { r: 18, stroke: i === 3 ? C.amber : C.stroke });
          body += text(x + 26, 262, name, { size: 28, weight: 700 });
          body += text(x + 26, 300, "MATTERS MOST", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          items.forEach((it, j) => {
            body += rect(x + 26, 330 + j * 90, 288, 70, { r: 10 });
            body += text(x + 44, 373 + j * 90, it, { size: 18 });
          });
          body += text(x + 26, 540, "Why: " + why, { size: 17, fill: C.green });
        });
        return frame({ kicker: K, title: "Same benefits, different priorities", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-benefits.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development benefits: what a specialist team changes for your business",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 52, weight: 700 });
        body += text(80, 286, "Benefits", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "What a specialist team changes for your business", { size: 22, fill: C.muted });
        ["Security", "Speed", "Lower cost", "No lock-in", "Support"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
