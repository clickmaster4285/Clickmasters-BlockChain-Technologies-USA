import { C, frame, text, pill, rect, numCircle, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-vs-traditional-software-development
// Images are written to public/images/blogs/blockchain-vs-traditional-software-development/.
const K = "Guide · Blockchain vs Traditional Development";

export default {
  slug: "blogs/blockchain-vs-traditional-software-development",
  contentDir: "blog-blockchain-vs-traditional-software-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-vs-traditional-software-development-hero.webp",
      placement: "Hero",
      alt: "Blockchain vs traditional software development: traditional software runs on servers one company owns and can patch any time; blockchain software runs on a shared network, its code is public and hard to change once deployed, so security, testing and release are more demanding",
      svg: () => {
        let body = "";
        body += text(80, 220, "Blockchain vs.", { size: 54, weight: 700 });
        body += text(80, 286, "traditional software", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 346, "Key differences across the development lifecycle", { size: 25, weight: 600 });
        body += text(80, 404, "Same engineering fundamentals. Very different\nrules for the code that runs on-chain.", { size: 21, fill: C.muted, lh: 31 });
        ["Upgrades", "Security", "Testing", "Deployment", "Privacy", "Skills"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        const cols = [
          ["TRADITIONAL", C.blue, ["Your servers", "Patch any time", "Private code", "Rollback possible", "Delete records"]],
          ["BLOCKCHAIN", C.amber, ["Shared network", "Immutable by default", "Public code", "No rollback", "Permanent records"]],
        ];
        cols.forEach(([h, col, rows], i) => {
          const x = 820 + i * 360,
            y = 170,
            w = 340;
          body += rect(x, y, w, 610, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + w / 2, y + 52, h, { size: 18, weight: 700, fill: col, anchor: "middle", ls: 2 });
          rows.forEach((r, j) => {
            const ry = y + 90 + j * 102;
            body += rect(x + 18, ry, w - 36, 82, { r: 12, fill: "rgba(255,255,255,0.03)", stroke: C.stroke });
            body += text(x + w / 2, ry + 41, r, { size: 21, weight: 600, anchor: "middle", vcenter: true });
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ At a glance
    {
      file: "blockchain-vs-traditional-software-comparison.webp",
      heading: "Blockchain vs Traditional Software Development at a Glance",
      placement: "Under H2 “…at a Glance”",
      alt: "Side-by-side comparison of traditional and blockchain software development: who runs it, fixing bugs, release, code visibility, security model, testing, cost of running code, data and privacy, and languages; traditional software is owned, patchable, private and server-billed, blockchain software is shared, immutable by default, public, fee-per-transaction and needs audits",
      svg: () => {
        let body = "";
        const rows = [
          ["Who runs it", "Your servers or cloud", "Independent nodes, no single owner"],
          ["Fixing a bug", "Patch and redeploy", "Upgrade pattern or new contract"],
          ["Release", "Continuous, with rollback", "Permanent, no rollback"],
          ["Code visibility", "Private by default", "Public and verifiable"],
          ["Security model", "Protect the perimeter", "Attackers read the code"],
          ["Testing", "Unit, integration, E2E", "+ fuzzing, invariants, audit"],
          ["Running cost", "Server bills", "Gas fee per state change"],
          ["Personal data", "Edit or delete on request", "Keep it off-chain"],
          ["Languages", "Java, Python, JS, C#", "Solidity, Rust, Move"],
        ];
        const x0 = 80,
          c1 = 380,
          c2 = 940,
          y0 = 180;
        body += text(c1 + 20, y0 + 10, "TRADITIONAL", { size: 16, weight: 700, fill: C.blue, ls: 2 });
        body += text(c2 + 20, y0 + 10, "BLOCKCHAIN (ON-CHAIN PART)", { size: 16, weight: 700, fill: C.amber, ls: 2 });
        rows.forEach(([a, b, c], i) => {
          const y = y0 + 36 + i * 70;
          body += rect(x0, y, 1440, 60, { r: 10, fill: i % 2 ? "rgba(255,255,255,0.02)" : C.card, stroke: C.stroke });
          body += text(x0 + 24, y + 38, a, { size: 19, weight: 700 });
          body += text(c1 + 20, y + 38, b, { size: 19, fill: C.text });
          body += text(c2 + 20, y + 38, c, { size: 19, weight: 600, fill: C.amber });
        });
        return frame({ kicker: K, title: "Blockchain vs traditional software at a glance", body });
      },
    },
    // 3 ─ Upgrade patterns
    {
      file: "smart-contract-proxy-upgrade-pattern.webp",
      heading: "Code You Cannot Simply Patch",
      placement: "Under H2 “Code You Cannot Simply Patch”",
      alt: "How a smart contract proxy upgrade works: users call a proxy contract that holds the data and forwards calls to logic contract version 1; an upgrade, approved by a multi-signature admin behind a time delay, points the proxy to version 2 while the data stays in place; Transparent proxies keep upgrade logic in the proxy, UUPS proxies keep it in the implementation, diamonds split the system into modules",
      svg: () => {
        let body = "";
        const box = (x, y, w, h, t, s, col) => {
          let o = rect(x, y, w, h, { r: 16, stroke: col, sw: 2, fill: C.card });
          o += text(x + w / 2, y + h / 2 - 8, t, { size: 24, weight: 700, anchor: "middle" });
          o += text(x + w / 2, y + h / 2 + 26, s, { size: 16, fill: C.muted, anchor: "middle" });
          return o;
        };
        body += box(80, 330, 260, 130, "Users", "call one address", C.blue);
        body += box(500, 300, 340, 190, "Proxy contract", "holds data and balances", C.amber);
        body += box(1060, 200, 400, 130, "Logic v1", "retired after upgrade", C.stroke);
        body += box(1060, 460, 400, 130, "Logic v2", "new rules, same data", C.green);
        body += arrow(340, 395, 500, 395);
        body += `<line x1="840" y1="360" x2="1060" y2="265" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="8 8"/>`;
        body += arrow(840, 430, 1060, 525);
        body += text(900, 290, "before", { size: 15, fill: C.muted, anchor: "middle" });
        body += text(930, 525, "after upgrade", { size: 15, fill: C.green, anchor: "middle" });
        body += rect(500, 560, 340, 110, { r: 14, stroke: C.red, sw: 2, fill: C.card });
        body += text(670, 605, "Upgrade key", { size: 20, weight: 700, anchor: "middle" });
        body += text(670, 640, "multisig + time delay", { size: 16, fill: C.muted, anchor: "middle" });
        body += arrow(670, 560, 670, 490);
        const pats = [
          ["Transparent", "upgrade logic in the proxy"],
          ["UUPS", "upgrade logic in the implementation"],
          ["Diamond (ERC-2535)", "modules upgraded separately"],
        ];
        pats.forEach(([h, s], i) => {
          const x = 80 + i * 485;
          body += rect(x, 720, 465, 100, { r: 14, fill: "rgba(255,255,255,0.03)", stroke: C.stroke });
          body += text(x + 24, 760, h, { size: 20, weight: 700, fill: C.amber });
          body += text(x + 24, 794, s, { size: 17, fill: C.muted });
        });
        return frame({ kicker: K, title: "How a proxy upgrade works", body });
      },
    },
    // 4 ─ Loss vectors
    {
      file: "web3-losses-by-attack-vector-h1-2026.webp",
      heading: "Security: Public Code, Real Money",
      placement: "Under H2 “Security: Public Code, Real Money”",
      alt: "Web3 losses by attack vector in the first half of 2026 according to CertiK: wallet compromise 444.5 million dollars in 33 incidents, phishing 366.3 million dollars in 63 incidents, code vulnerabilities 151.6 million dollars in 204 incidents; code bugs were the most frequent incident type but keys and people caused the largest losses; total 1.32 billion dollars across 344 incidents",
      svg: () => {
        let body = "";
        const rows = [
          ["Wallet compromise", 444.5, 33, C.red],
          ["Phishing", 366.3, 63, C.amber],
          ["Code vulnerabilities", 151.6, 204, C.blue],
        ];
        const x0 = 460,
          w = 1000,
          max = 500;
        rows.forEach(([l, v, n, col], i) => {
          const y = 230 + i * 150;
          body += text(80, y + 34, l, { size: 24, weight: 700 });
          body += text(80, y + 68, `${n} incidents`, { size: 18, fill: C.muted });
          body += `<rect x="${x0}" y="${y}" width="${w}" height="56" rx="14" fill="rgba(255,255,255,0.04)"/>`;
          body += `<rect x="${x0}" y="${y}" width="${((v / max) * w).toFixed(1)}" height="56" rx="14" fill="${col}" opacity="0.9"/>`;
          body += text(x0 + (v / max) * w + 16, y + 38, `$${v}M`, { size: 24, weight: 700 });
        });
        body += rect(80, 690, 1440, 120, { r: 16, fill: C.card, stroke: C.stroke });
        body += text(112, 738, "Code bugs were the most frequent incident type (204 of 344), but keys and people caused the largest losses.", { size: 20, weight: 600 });
        body += text(112, 778, "Source: CertiK Hack3d H1 2026 report, 6 July 2026. Total $1.32B lost across 344 incidents.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Losses by attack vector, first half of 2026", body });
      },
    },
    // 5 ─ Testing ladder
    {
      file: "smart-contract-testing-ladder.webp",
      heading: "Testing Goes Further",
      placement: "Under H2 “Testing Goes Further”",
      alt: "Smart contract testing ladder compared with traditional testing: unit and integration tests are shared with traditional software; blockchain projects add fuzzing with tools such as Echidna or Foundry, invariant testing, fork testing against a copy of the live chain, formal verification for high-value logic with tools such as Certora, and an independent audit followed by fixes and a re-audit",
      svg: () => {
        let body = "";
        const steps = [
          ["Unit and integration tests", "Same as traditional software", C.blue],
          ["Fuzzing", "Thousands of random inputs and call sequences", C.green],
          ["Invariant testing", "Properties that must always hold", C.green],
          ["Fork testing", "Against a copy of the live chain", C.green],
          ["Formal verification", "Mathematical proof for high-value logic", C.amber],
          ["Independent audit + re-audit", "A firm that did not write the code", C.amber],
        ];
        steps.forEach(([h, s, col], i) => {
          const x = 80 + i * 70,
            y = 190 + i * 102,
            w = 1440 - i * 140;
          body += rect(x, y, w, 86, { r: 14, fill: C.card, stroke: col, sw: 1.5 });
          body += numCircle(x + 50, y + 43, i + 1, { r: 20 });
          body += text(x + 96, y + 38, h, { size: 22, weight: 700 });
          body += text(x + 96, y + 66, s, { size: 16, fill: C.muted });
        });
        body += text(80, 840, "Blue: shared with traditional projects · Green and amber: added for smart contracts", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "How far smart contract testing goes", body });
      },
    },
    // 6 ─ Data and limits
    {
      file: "blockchain-data-privacy-performance-limits.webp",
      heading: "Data, Privacy and Performance",
      placement: "Under H2 “Data, Privacy and Performance”",
      alt: "Data, privacy and performance constraints of blockchain software: keep personal data in ordinary off-chain storage and put only non-identifying proofs or references on-chain, as the EDPB guidelines adopted on 7 July 2026 advise; Ethereum produces a block every 12 seconds with finality in about 15 minutes, caps contract code at 24,576 bytes and had a block gas limit of about 60 million on 5 December 2026",
      svg: () => {
        let body = "";
        body += rect(80, 190, 700, 560, { r: 18, stroke: C.blue, sw: 2, fill: C.card });
        body += text(112, 240, "OFF-CHAIN (ORDINARY STORAGE)", { size: 16, weight: 700, fill: C.blue, ls: 2 });
        ["Names, emails, documents", "Anything that may be deleted", "Large files and media", "Business data that changes often"].forEach((l, i) => {
          body += text(112, 310 + i * 60, "• " + l, { size: 22 });
        });
        body += rect(112, 560, 636, 160, { r: 14, fill: "rgba(96,165,250,0.08)", stroke: C.stroke });
        body += text(136, 604, "EDPB, 7 July 2026:", { size: 17, weight: 700, fill: C.blue });
        body += text(136, 640, "“it is not advisable to store personal\ndata on the blockchain”", { size: 20, italic: true, lh: 30 });
        body += arrow(780, 470, 860, 470);
        body += text(820, 450, "proof", { size: 14, fill: C.muted, anchor: "middle" });
        body += rect(860, 190, 660, 560, { r: 18, stroke: C.amber, sw: 2, fill: C.card });
        body += text(892, 240, "ON-CHAIN (ETHEREUM LIMITS)", { size: 16, weight: 700, fill: C.amber, ls: 2 });
        [
          ["12 s", "per block"],
          ["≈15 min", "to finality"],
          ["24,576 B", "max contract code (EIP-170)"],
          ["≈60M", "block gas limit, 5 Dec 2026"],
        ].forEach(([v, l], i) => {
          const y = 320 + i * 105;
          body += text(892, y, v, { size: 40, weight: 700, fill: C.amber });
          body += text(1120, y - 6, l, { size: 20, fill: C.text });
        });
        body += text(80, 820, "Every on-chain state change also pays a gas fee.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "What stays off-chain, and the limits on-chain", body });
      },
    },
    // 7 ─ When traditional is better
    {
      file: "when-traditional-software-is-better.webp",
      heading: "When Traditional Software Is the Better Choice",
      placement: "Under H2 “When Traditional Software Is the Better Choice”",
      alt: "When to choose traditional software or blockchain: traditional software when one organisation controls the data, records must be edited or deleted, very low latency or high throughput is needed, logic changes often, or no one else needs to verify records; blockchain when several organisations that do not fully trust each other share records or assets, no neutral party can run the system, or public verifiability is part of the value",
      svg: () => {
        let body = "";
        const cols = [
          ["CHOOSE TRADITIONAL SOFTWARE WHEN…", C.blue, ["One organisation controls the data", "Records must be edited or deleted", "You need very low latency at low cost", "The logic changes often", "No one else needs to verify records"]],
          ["CONSIDER BLOCKCHAIN WHEN…", C.amber, ["Several parties share a record", "They do not fully trust each other", "No neutral party can run the system", "Assets must move between parties", "Public verifiability is part of the value"]],
        ];
        cols.forEach(([h, col, rows], i) => {
          const x = 80 + i * 740;
          body += rect(x, 190, 700, 600, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + 32, 244, h, { size: 17, weight: 700, fill: col, ls: 1.5 });
          rows.forEach((r, j) => {
            const y = 320 + j * 90;
            body += `<circle cx="${x + 44}" cy="${y - 7}" r="7" fill="${col}"/>`;
            body += text(x + 68, y, r, { size: 23, weight: 600 });
          });
        });
        return frame({ kicker: K, title: "Traditional software or blockchain?", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-blockchain-vs-traditional-software-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain vs traditional software development: key differences in upgrades, security, testing, deployment, privacy and skills",
      svg: () => {
        let body = text(80, 190, "Blockchain vs.", { size: 52, weight: 700 });
        body += text(80, 254, "Traditional Software", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 306, "Key development differences", { size: 24, fill: C.muted });
        ["Upgrades", "Security", "Testing", "Privacy"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 230, 360 + Math.floor(i / 2) * 56, l, { size: 15, w: 210 });
        });
        [
          ["Patch any time", "Immutable by default"],
          ["Private code", "Public code"],
          ["Server bills", "Gas per transaction"],
        ].forEach(([a, b], i) => {
          const y = 150 + i * 110;
          body += rect(640, y, 230, 86, { r: 14, stroke: C.blue, sw: 2, fill: C.card });
          body += text(755, y + 50, a, { size: 18, weight: 700, anchor: "middle" });
          body += rect(890, y, 240, 86, { r: 14, stroke: C.amber, sw: 2, fill: C.card });
          body += text(1010, y + 50, b, { size: 18, weight: 700, fill: C.amber, anchor: "middle" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
