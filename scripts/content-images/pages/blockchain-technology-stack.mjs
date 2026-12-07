import { C, frame, box, text, pill, rect, timeline } from "../lib.mjs";

const K = "Our Blockchain Technology Stack";

export default {
  slug: "blockchain-technology-stack",
  contentDir: "blockchain-technology-stack-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-technology-stack-hub.webp",
      placement: "Hero",
      alt: "The ClickMasters blockchain technology stack in four layers: networks such as Ethereum, layer-2s, Solana and permissioned ledgers; smart contracts in Solidity, Vyper and Rust with OpenZeppelin, Hardhat and Foundry; applications with React, Next.js, Ethers.js and Node.js; infrastructure on AWS with Docker, CI/CD, PostgreSQL and Redis",
      svg: () => {
        let body = "";
        body += text(80, 236, "Established tools,", { size: 50, weight: 700 });
        body += text(80, 296, "chosen per project", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Standard, well-audited building blocks,\npicked for your users, fees, partners\nand rules, with no lock-in.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "No lock-in"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const layers = [
          ["Infrastructure", "AWS · Docker · CI/CD · PostgreSQL · Redis"],
          ["Application + integration", "React · Next.js · Ethers.js · Node.js · IPFS"],
          ["Smart contracts", "Solidity · Vyper · Rust · OpenZeppelin · Hardhat · Foundry"],
          ["Networks", "Ethereum · layer-2s · Polygon · Solana · Cosmos · permissioned"],
        ];
        layers.forEach(([t, s], i) => {
          body += box(700, 170 + i * 128, 840, 108, { title: t, sub: s, titleSize: 22, subSize: 17, accent: i === 2, align: "left", pad: 28 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Stack at a glance
    {
      file: "clickmasters-blockchain-stack-four-layers.webp",
      heading: "Our Stack at a Glance",
      placement: 'H2 "Our Stack at a Glance"',
      alt: "Our blockchain stack at a glance in four layers with the reason for each: blockchain networks chosen by users, fees, partners and privacy rules; smart contract tools chosen for widely used languages, strong test tools and audited libraries; application tools familiar to most product teams; infrastructure for repeatable builds and standard operations",
      svg: () => {
        let body = "";
        const cols = [
          ["NETWORKS", ["Ethereum + EVM chains", "Arbitrum, Optimism, Base", "Polygon, Avalanche", "Solana, Cosmos", "Permissioned ledgers"], "Why: users, fees, partners, privacy"],
          ["SMART CONTRACTS", ["Solidity, Vyper", "Rust (Go if needed)", "Hardhat, Foundry", "OpenZeppelin"], "Why: audited, testable, common"],
          ["APPLICATIONS", ["React, Next.js", "Ethers.js, Web3 libs", "Node.js REST + GraphQL", "IPFS storage"], "Why: your team can maintain it"],
          ["INFRASTRUCTURE", ["AWS", "Docker, GitHub Actions", "PostgreSQL, Redis"], "Why: repeatable, standard ops"],
        ];
        cols.forEach(([k, items, why], i) => {
          const x = 80 + i * 365;
          body += rect(x, 190, 340, 580, { r: 18, stroke: i === 1 ? C.amber : C.stroke });
          body += text(x + 24, 240, k, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          items.forEach((it, j) => {
            body += rect(x + 24, 270 + j * 80, 292, 62, { r: 10 });
            body += text(x + 42, 308 + j * 80, it, { size: 17 });
          });
          body += text(x + 24, 740, why, { size: 15, fill: C.green, maxWidth: 300 });
        });
        return frame({ kicker: K, title: "Four layers, each chosen for a reason", body });
      },
    },
    // 3 ─ How we choose
    {
      file: "how-we-choose-blockchain-technology.webp",
      heading: "How We Choose Technology for a Project",
      placement: 'H2 "How We Choose Technology for a Project"',
      alt: "Six questions that decide a blockchain project's technology: who the users are and which wallets they have; what each key action costs in fees; who else must join or integrate; what privacy and regulation require; how mature the tooling is; and who maintains the system after launch",
      svg: () => {
        let body = "";
        const q = [
          ["Users + wallets", "Who are the users, and which wallets do they have?"],
          ["Fees", "What will each key action cost?"],
          ["Partners", "Who else must join or integrate?"],
          ["Privacy + rules", "What must stay private or regulated?"],
          ["Tool maturity", "How many audits, examples, engineers?"],
          ["Maintenance", "Who works on it after launch?"],
        ];
        q.forEach(([t, s], i) => {
          const x = 80 + (i % 3) * 490;
          const y = 200 + Math.floor(i / 3) * 290;
          body += box(x, y, 460, 250, { title: t, sub: s, titleSize: 28, subSize: 19, accent: i === 0, kicker: `QUESTION ${i + 1}` });
        });
        return frame({ kicker: K, title: "Six questions decide the stack", body });
      },
    },
    // 4 ─ Keeping current
    {
      file: "keeping-the-blockchain-stack-current.webp",
      heading: "Keeping the Stack Current",
      placement: 'H2 "Keeping the Stack Current"',
      alt: "A blockchain stack keeps changing after launch: Ethereum's Pectra upgrade on 7 May 2025 added smart-account features through EIP-7702; OpenZeppelin closed Defender sign-ups on 30 June 2025; Fusaka activated on 3 December 2025; Defender's planned shutdown was 1 July 2026; each change needs review, testing and sometimes migration",
      svg: () =>
        frame({
          kicker: K,
          title: "The stack keeps changing after launch",
          subtitle: "Sources: Ethereum Foundation; OpenZeppelin",
          body:
            timeline(
              [
                { title: "7 May 2025", sub: "Pectra: smart-account\nfeatures via EIP-7702", accent: true },
                { title: "30 Jun 2025", sub: "Defender closes\nnew sign-ups" },
                { title: "3 Dec 2025", sub: "Fusaka activates\non mainnet" },
                { title: "1 Jul 2026", sub: "Defender planned\nshutdown" },
              ],
              { y: 340, cardH: 130 },
            ) + text(80, 680, "Each change means review, testing and sometimes migration, as part of post-launch support.", { size: 18, fill: C.muted }),
        }),
    },
    // 5 ─ OG
    {
      file: "og-blockchain-technology-stack.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Our blockchain technology stack: what we build with and why",
      svg: () => {
        let body = text(80, 220, "Our Blockchain", { size: 54, weight: 700 });
        body += text(80, 286, "Technology Stack", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "What we build with, and why", { size: 22, fill: C.muted });
        ["Ethereum + L2s", "Solana", "Solidity + Rust", "Foundry", "OpenZeppelin"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
