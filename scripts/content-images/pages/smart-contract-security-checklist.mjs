import { C, frame, box, text, pill, rect } from "../lib.mjs";

const K = "Smart Contract Security Checklist";

const SECTIONS = [
  ["Access control + keys", 8],
  ["Business logic", 6],
  ["Oracles + prices", 5],
  ["Flash loans + accounting", 4],
  ["Inputs + signatures", 6],
  ["External calls", 6],
  ["Arithmetic + rounding", 5],
  ["Upgradeability", 5],
  ["Testing", 7],
  ["Deployment + response", 8],
];

export default {
  slug: "smart-contract-security-checklist",
  contentDir: "smart-contract-security-checklist-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-security-checklist-hub.webp",
      placement: "Hero",
      alt: "Smart contract security checklist with 60 pre-audit checks in 10 sections: access control and keys, business logic, oracles and prices, flash loans and accounting, inputs and signatures, external calls, arithmetic and rounding, upgradeability, testing, and deployment and response; a score of 54 or more means audit-ready",
      svg: () => {
        let body = "";
        body += text(80, 236, "60 checks", { size: 54, weight: 700 });
        body += text(80, 300, "before your audit", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 356, "Fix the avoidable problems first, so\nthe auditor's time goes on the hard ones.", { size: 20, fill: C.muted, lh: 29 });
        ["10 sections", "Mapped to OWASP 2026", "54+ = audit-ready"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 280 });
        });
        SECTIONS.forEach(([t, n], i) => {
          const x = 700 + (i % 2) * 420;
          const y = 150 + Math.floor(i / 2) * 120;
          body += rect(x, y, 400, 100, { r: 14, stroke: i === 0 || i === 7 ? C.amber : C.stroke });
          body += text(x + 24, y + 58, t, { size: 20, weight: 700 });
          body += text(x + 376, y + 58, String(n), { size: 26, weight: 700, fill: C.amber, anchor: "end" });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ OWASP mapping
    {
      file: "security-checklist-owasp-2026-mapping.webp",
      heading: "How the Checklist Maps to the OWASP Smart Contract Top 10: 2026",
      placement: 'H2 "How the Checklist Maps to the OWASP Smart Contract Top 10: 2026"',
      alt: "The 60-point smart contract security checklist mapped to the OWASP Smart Contract Top 10 2026: SC01 access control, checks 1 to 8; SC02 business logic, 9 to 14; SC03 price oracle manipulation, 15 to 19; SC04 flash loan attacks, 20 to 23; SC05 input validation, 24 to 29; SC06 unchecked external calls, 30 to 35; SC07 arithmetic errors, 36 to 39; SC08 reentrancy, 30 to 31; SC09 integer overflow, 36 and 40; SC10 proxy and upgradeability, 41 to 45",
      svg: () => {
        let body = "";
        const rows = [
          ["SC01", "Access control", "1–8"],
          ["SC02", "Business logic", "9–14"],
          ["SC03", "Price oracle manipulation", "15–19"],
          ["SC04", "Flash loan attacks", "20–23"],
          ["SC05", "Lack of input validation", "24–29"],
          ["SC06", "Unchecked external calls", "30–35"],
          ["SC07", "Arithmetic (rounding, precision)", "36–39"],
          ["SC08", "Reentrancy", "30–31"],
          ["SC09", "Integer overflow / underflow", "36, 40"],
          ["SC10", "Proxy + upgradeability", "41–45"],
        ];
        rows.forEach(([id, t, c], i) => {
          const x = 80 + (i % 2) * 730;
          const y = 190 + Math.floor(i / 2) * 106;
          body += rect(x, y, 700, 88, { r: 12, stroke: i === 0 ? C.amber : C.stroke });
          body += text(x + 28, y + 54, id, { size: 20, weight: 700, fill: C.amber });
          body += text(x + 120, y + 54, t, { size: 20, weight: 700 });
          body += text(x + 672, y + 54, c, { size: 20, fill: C.green, anchor: "end" });
        });
        return frame({ kicker: K, title: "Every OWASP 2026 class is covered", subtitle: "Source: OWASP Smart Contract Top 10: 2026", body });
      },
    },
    // 3 ─ Scoring
    {
      file: "security-checklist-scoring.webp",
      heading: "Scoring",
      placement: 'H2 "Scoring"',
      alt: "Smart contract security checklist scoring: 54 to 60 is audit-ready, submit; 48 to 53 has minor gaps, fix then submit; 42 to 47 has moderate gaps, fix failed sections first; below 42 has significant gaps, fix before booking; any failed access control or upgradeability check must be fixed whatever the score",
      svg: () => {
        let body = "";
        const bands = [
          ["54–60", "Audit-ready", "Submit to the auditor", C.green],
          ["48–53", "Minor gaps", "Fix, then submit", C.amber],
          ["42–47", "Moderate gaps", "Fix failed sections first", C.amber],
          ["< 42", "Significant gaps", "Fix before booking", C.red],
        ];
        bands.forEach(([s, t, n, col], i) => {
          const x = 80 + i * 365;
          body += rect(x, 200, 340, 270, { r: 18, stroke: i === 0 ? C.amber : C.stroke });
          body += text(x + 28, 290, s, { size: 48, weight: 700, fill: col });
          body += text(x + 28, 370, t, { size: 26, weight: 700 });
          body += text(x + 28, 420, n, { size: 19, fill: C.muted, maxWidth: 290 });
        });
        body += box(80, 520, 1440, 110, { title: "Override: any failed check in Access control or Upgradeability is fixed first", titleSize: 22, accent: true });
        return frame({ kicker: K, title: "Count the ticks, read the band", body });
      },
    },
    // 4 ─ OG
    {
      file: "og-smart-contract-security-checklist.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract security checklist: 60 checks before your audit",
      svg: () => {
        let body = text(80, 220, "Smart Contract", { size: 54, weight: 700 });
        body += text(80, 286, "Security Checklist", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "60 checks before your audit", { size: 22, fill: C.muted });
        ["Access control", "Oracles", "Signatures", "Upgrades", "Testing"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
