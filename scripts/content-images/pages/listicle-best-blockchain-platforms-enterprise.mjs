import { C, frame, arrow, text, pill, rect } from "../lib.mjs";

// Listicle: /listicles/best-blockchain-platforms-enterprise
// Images are written to public/images/listicles/best-blockchain-platforms-enterprise/ (nested dir).
const K = "Listicle · Best Enterprise Blockchain Platforms";

const PLATFORMS = [
  ["Hyperledger Fabric", "Framework", C.green],
  ["Besu", "Ethereum client", C.blue],
  ["R3 Corda", "Platform, R3", C.amber],
  ["Canton Network", "Network + protocol", C.amber],
  ["Ethereum layer 2s", "Public networks", C.blue],
];

export default {
  slug: "listicles/best-blockchain-platforms-enterprise",
  contentDir: "best-blockchain-platforms-enterprise-seo",
  images: [
    // 1 ─ Hero
    {
      file: "best-enterprise-blockchain-platforms-hero.webp",
      placement: "Hero",
      alt: "Best enterprise blockchain platforms in 2026, compared: Hyperledger Fabric, a permissioned framework; Besu, an Ethereum client for private networks; R3 Corda, a permissioned platform; the Canton Network, a privacy-focused network; and Ethereum layer 2s, public networks; compared on privacy, consensus, languages, governance and operations, checked 11 December 2026",
      svg: () => {
        let body = "";
        body += text(80, 220, "Best enterprise", { size: 54, weight: 700 });
        body += text(80, 286, "blockchain platforms", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "in 2026, compared", { size: 32, weight: 600 });
        body += text(80, 404, "Five options that are not the same kind of\nthing: pick by who must see each transaction,\nthen by skills, governance and running cost.", {
          size: 21,
          fill: C.muted,
          lh: 31,
        });
        ["Privacy", "Consensus", "Languages", "Governance", "Operations", "Cost"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 200, 530 + Math.floor(i / 3) * 56, l, { size: 15, w: 185 });
        });
        body += text(80, 720, "Sources checked 11 December 2026. No benchmarks claimed.", { size: 17, fill: C.text });
        const x = 860,
          w = 660;
        PLATFORMS.forEach(([n, t, col], i) => {
          const y = 160 + i * 128;
          body += rect(x, y, w, 108, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + 32, y + 48, n, { size: 26, weight: 700 });
          body += text(x + 32, y + 82, t, { size: 17, fill: col, weight: 600 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Shortlist: best for / look elsewhere
    {
      file: "enterprise-blockchain-platforms-shortlist-2026.webp",
      placement: 'H2 "The Shortlist at a Glance"',
      alt: "Enterprise blockchain platform shortlist for 2026: Hyperledger Fabric is best for consortiums that partition data by channel; Besu for private networks that want Ethereum tooling; R3 Corda for bilateral financial agreements; the Canton Network for institutional tokenization with sub-transaction privacy; Ethereum layer 2s for assets that must reach public wallets and liquidity; with when to look elsewhere for each",
      svg: () => {
        const rows = [
          ["Hyperledger Fabric", "Consortiums that split data by channel", "You need EVM tools or public tokens", C.green],
          ["Besu", "Private networks with Ethereum tooling", "Members must hide data from each other", C.blue],
          ["R3 Corda", "Bilateral financial agreements", "Many parties share one state", C.amber],
          ["Canton Network", "Institutional tokenization with privacy", "You need Solidity or no network token", C.amber],
          ["Ethereum layer 2s", "Assets that need public wallets", "Data must be private by default", C.blue],
        ];
        const top = 175,
          rh = 118;
        let body = "";
        body += text(420, top + 10, "BEST FOR", { size: 13, weight: 700, fill: C.green, ls: 2 });
        body += text(980, top + 10, "LOOK ELSEWHERE WHEN", { size: 13, weight: 700, fill: C.red, ls: 2 });
        rows.forEach(([n, good, bad, col], i) => {
          const y = top + 30 + i * rh;
          body += rect(80, y, 1440, rh - 16, { r: 16, fill: C.card });
          body += `<rect x="80" y="${y}" width="8" height="${rh - 16}" rx="4" fill="${col}"/>`;
          body += text(112, y + 60, n, { size: 24, weight: 700, maxWidth: 290 });
          body += text(420, y + 60, good, { size: 20, maxWidth: 520 });
          body += text(980, y + 60, bad, { size: 20, fill: C.muted, maxWidth: 520 });
        });
        body += text(80, 822, "Editorial judgment from official documentation, checked 11 December 2026. If one party controls the data, a database may do.", { size: 16, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "The shortlist at a glance", body });
      },
    },
    // 3 ─ Privacy models (comparison matrix)
    {
      file: "enterprise-blockchain-privacy-models-compared.webp",
      placement: 'H2 "Enterprise Blockchain Platforms Comparison Matrix"',
      alt: "How enterprise blockchain platforms keep data private, checked 11 December 2026: Hyperledger Fabric uses channels and private data collections; Besu uses network-level permissioning and every member sees the network's transactions since Tessera was removed; R3 Corda sends each transaction only to its parties; Canton gives sub-transaction privacy so each party sees only its part; Ethereum layer 2s are public by default with access rules in contracts such as ERC-3643",
      svg: () => {
        const cols = [
          ["FABRIC", "Channels + private data collections", "Groups of members see their own data", "Raft or SmartBFT", "Go · Java · Node.js", C.green],
          ["BESU", "Network-level permissioning", "All members see all transactions", "QBFT recommended", "Solidity · Vyper", C.blue],
          ["CORDA", "Point to point", "Only the parties receive a transaction", "Notaries", "Kotlin · Java", C.amber],
          ["CANTON", "Sub-transaction privacy", "Each party sees only its part", "2/3 BFT synchronizer", "Daml", C.amber],
          ["ETHEREUM L2", "Public by default", "Rules in contracts, data off-chain", "Sequencer + Ethereum", "Solidity · Vyper", C.blue],
        ];
        const labels = ["PRIVACY MODEL", "WHAT MEMBERS SEE", "CONSENSUS / ORDERING", "CONTRACT LANGUAGES"];
        const cw = 272,
          gx = 20;
        let body = "";
        cols.forEach(([k, a, b, c, d, col], i) => {
          const x = 80 + i * (cw + gx),
            y = 175;
          body += rect(x, y, cw, 620, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + 22, y + 48, k, { size: 17, weight: 700, fill: col, ls: 2 });
          body += `<line x1="${x + 22}" y1="${y + 72}" x2="${x + cw - 22}" y2="${y + 72}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          [a, b, c, d].forEach((v, j) => {
            const ry = y + 110 + j * 128;
            body += text(x + 22, ry, labels[j], { size: 11, weight: 700, fill: C.muted, ls: 1.2 });
            body += text(x + 22, ry + 30, v, { size: 18, maxWidth: cw - 44, lh: 25 });
          });
        });
        body += text(80, 832, "Sources: official documentation and release notes, checked 11 December 2026.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Privacy, consensus and languages compared", body });
      },
    },
    // 4 ─ Industry map
    {
      file: "enterprise-blockchain-platform-by-industry.webp",
      placement: 'H2 "Which Platform for Which Industry"',
      alt: "Which enterprise blockchain platform for which industry: banking and financial services start with Canton or Corda; supply chain and logistics with Hyperledger Fabric; healthcare with Fabric and no patient data on-chain; insurance with Corda; digital asset tokenization with Canton, Besu or an Ethereum layer 2 depending on custody; identity and document verification with Fabric or Besu, storing only hashes and revocation status",
      svg: () => {
        const rows = [
          ["Banking and financial services", "Canton · Corda", "Atomic settlement, counterparty privacy"],
          ["Supply chain and logistics", "Fabric", "Channels per trading group; documents off-chain"],
          ["Healthcare", "Fabric", "Consent and audit records only, no patient data"],
          ["Insurance", "Corda", "Policies and claims between a few parties"],
          ["Digital asset tokenization", "Canton · Besu · Ethereum L2", "Decided by who holds the tokens"],
          ["Identity and documents", "Fabric · Besu", "Hashes and revocation status on-chain"],
        ];
        const top = 175,
          rh = 100;
        let body = "";
        rows.forEach(([ind, plat, note], i) => {
          const y = top + i * rh;
          body += rect(80, y, 520, rh - 18, { r: 16, fill: C.card });
          body += text(108, y + 50, ind, { size: 21, weight: 700, maxWidth: 470 });
          body += arrow(606, y + 41, 660, y + 41);
          body += rect(666, y, 380, rh - 18, { r: 16, stroke: C.amber, sw: 2, fill: "#1f2033" });
          body += text(856, y + 50, plat, { size: 20, weight: 700, fill: C.amber, anchor: "middle", maxWidth: 350 });
          body += text(1080, y + 50, note, { size: 18, fill: C.muted, maxWidth: 440 });
        });
        body += text(80, 818, "A starting point, not a rule: participants and data decide. Editorial judgment, December 2026.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Which platform for which industry", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-best-blockchain-platforms-enterprise.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Best enterprise blockchain platforms in 2026 compared: Hyperledger Fabric, Besu, R3 Corda, Canton Network and Ethereum layer 2s",
      svg: () => {
        let body = text(80, 190, "Best Enterprise", { size: 52, weight: 700 });
        body += text(80, 254, "Blockchain Platforms", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 306, "2026, compared on privacy, consensus and cost", { size: 22, fill: C.muted });
        ["Sourced", "Dated", "Fit guide"].forEach((l, i) => {
          body += pill(80 + i * 170, 370, l, { size: 15, w: 155 });
        });
        PLATFORMS.forEach(([n, , col], i) => {
          const y = 120 + i * 82;
          body += rect(760, y, 360, 64, { r: 14, stroke: col, sw: 2, fill: C.card });
          body += text(940, y + 41, n, { size: 21, weight: 700, anchor: "middle" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Listicle", body });
      },
    },
  ],
};
