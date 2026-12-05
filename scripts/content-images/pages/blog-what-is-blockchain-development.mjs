import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline, path as route } from "../lib.mjs";

// Blog post: /blogs/what-is-blockchain-development
// Images are written to public/images/blogs/what-is-blockchain-development/ (nested dir).
const K = "Guide · What Is Blockchain Development";

/** Horizontal bar with label and value, scaled to max. */
function bar(x, y, w, max, value, label, valueLabel, o = {}) {
  const bw = Math.max(6, (value / max) * w);
  let s = text(x, y - 12, label, { size: 19, weight: 600 });
  s += `<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="rgba(255,255,255,0.04)"/>`;
  s += `<rect x="${x}" y="${y}" width="${bw}" height="34" rx="8" fill="${o.col ?? C.amber}" opacity="${o.op ?? 0.85}"/>`;
  s += text(x + bw + 14, y + 24, valueLabel, { size: 19, weight: 700, fill: o.col ?? C.amber });
  return s;
}

export default {
  slug: "blogs/what-is-blockchain-development",
  contentDir: "blog-what-is-blockchain-development-seo",
  images: [
    // 1 ─ Hero: definition + system sketch
    {
      file: "what-is-blockchain-development-hero.webp",
      placement: "Hero",
      alt: "What is blockchain development: designing, building, testing, launching and running software on a blockchain, shown as an app and wallet sending a signed transaction to a network where a smart contract runs, with an oracle bringing outside data in and an indexer feeding results back to the app",
      svg: () => {
        let body = "";
        body += text(80, 230, "What is blockchain", { size: 52, weight: 700 });
        body += text(80, 294, "development?", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 356, "Designing, building, testing, launching and\nrunning software that records data or moves\nvalue on a blockchain.", {
          size: 21,
          fill: C.muted,
          lh: 31,
        });
        ["Smart contracts", "Apps and wallets", "Integrations", "Networks"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += text(80, 680, "A guide to how it works, the types, the stack,\nthe process, the roles and typical costs.", {
          size: 18,
          fill: C.text,
          lh: 27,
        });
        // System sketch (right)
        const x = 860;
        body += box(x, 190, 300, 92, { kicker: "USER", title: "Web or mobile app", titleSize: 20 });
        body += box(x + 360, 190, 300, 92, { kicker: "KEYS", title: "Wallet signs", titleSize: 20 });
        body += arrow(x + 302, 236, x + 356, 236);
        body += arrow(x + 510, 284, x + 510, 356, { label: "signed transaction", lx: 92, ly: 4 });
        // Network block
        body += rect(x, 360, 660, 230, { r: 20, stroke: C.amber, sw: 2, fill: "#1a1f33", filter: "glow" });
        body += text(x + 28, 396, "BLOCKCHAIN NETWORK", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        for (let i = 0; i < 4; i++) {
          const bx = x + 28 + i * 156;
          body += rect(bx, 418, 130, 64, { r: 10, fill: C.card2 });
          body += text(bx + 65, 456, `Block ${i + 1}`, { size: 16, anchor: "middle", fill: C.muted });
          if (i < 3) body += arrow(bx + 132, 450, bx + 154, 450, { sw: 2, color: C.muted });
        }
        body += box(x + 28, 500, 604, 70, { title: "Smart contract runs the rules on every node", titleSize: 19, accent: true });
        // Oracle and indexer
        body += box(x, 650, 300, 92, { kicker: "OUTSIDE DATA", title: "Oracle / integration", titleSize: 19 });
        body += box(x + 360, 650, 300, 92, { kicker: "READS", title: "Indexer → app", titleSize: 19 });
        body += arrow(x + 150, 648, x + 150, 594, { color: C.green });
        body += arrow(x + 510, 594, x + 510, 648, { color: C.blue });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ How it works: six steps
    {
      file: "how-blockchain-development-works.webp",
      placement: 'H2 "How Blockchain Development Works"',
      alt: "How a blockchain application works, step by step, using an escrow payment: 1 the user acts in an app, 2 a wallet signs the transaction, 3 network nodes order it into a block, 4 the smart contract checks the rules and updates records, 5 an oracle supplies outside facts such as a delivery scan, 6 an indexer stores events so the app can show the result",
      svg: () => {
        const steps = [
          ["The user acts", "The app builds the request: release payment for order 1042", "APP"],
          ["A wallet signs", "The private key authorizes it. No signature, no transaction", "KEYS"],
          ["The network orders it", "Nodes put it in a block and agree on order; a fee is paid", "NETWORK"],
          ["The contract runs", "Every node checks the rules and updates balances", "ON-CHAIN"],
          ["An oracle brings facts", "Delivery scans or prices arrive from outside the chain", "INTEGRATION"],
          ["The app shows the result", "An indexer stores events so reads take a fraction of a second", "DATA"],
        ];
        let body = "";
        const cw = 440,
          ch = 250,
          gx = 40,
          gy = 50;
        steps.forEach(([t, sub, k], i) => {
          const col = i % 3,
            row = Math.floor(i / 3);
          const x = 80 + col * (cw + gx),
            y = 200 + row * (ch + gy);
          body += rect(x, y, cw, ch, { r: 18, stroke: i === 3 ? C.amber : C.stroke, sw: i === 3 ? 2 : 1.5, fill: i === 3 ? "#1f2033" : C.card });
          body += numCircle(x + 50, y + 54, i + 1, { r: 22 });
          body += pill(x + cw - 170, y + 38, k, { size: 13, w: 150, ls: 2, color: i === 4 ? C.green : i === 5 ? C.blue : C.amber, fill: "rgba(255,255,255,0.03)" });
          body += text(x + 30, y + 132, t, { size: 26, weight: 700 });
          body += text(x + 30, y + 176, sub, { size: 18, fill: C.muted, maxWidth: cw - 60, lh: 26 });
          if (col < 2) body += arrow(x + cw + 4, y + ch / 2, x + cw + gx - 4, y + ch / 2);
        });
        // Row 1 → row 2 connector (step 3 to step 4)
        body += route([[80 + 2 * (cw + gx) + cw / 2, 452], [80 + 2 * (cw + gx) + cw / 2, 475], [80 + cw / 2, 475], [80 + cw / 2, 496]]);
        body += text(80, 806, "Example: a supplier confirms delivery and payment held in escrow is released. Many incidents start at the joins between steps.", {
          size: 18,
          fill: C.muted,
          maxWidth: 1250,
        });
        return frame({ kicker: K, title: "How a blockchain application works, step by step", body });
      },
    },
    // 3 ─ Six types
    {
      file: "types-of-blockchain-development.webp",
      placement: 'H2 "Types of Blockchain Development"',
      alt: "Six types of blockchain development: smart contract development for on-chain rules, application development for web and mobile apps and wallets, custom chain development for appchains with their own validators, enterprise development for permissioned ledgers linked to ERP, integration development for oracles and system connectors, and digital asset development for tokens, NFTs, stablecoin payments and tokenization",
      svg: () => {
        const types = [
          ["Smart contracts", "Tokens, escrow, lending, vesting, governance", "Solidity · Vyper · Rust · Go"],
          ["Applications", "Web and mobile apps, dApps, wallet sign-in", "React · React Native · Swift · Kotlin"],
          ["Custom chains", "Appchains with their own fees, ordering and validators", "Cosmos SDK · CometBFT · IBC"],
          ["Enterprise networks", "Permissioned ledgers for known organizations, linked to ERP", "Fabric · Besu"],
          ["Integrations", "Oracles, APIs, ERP, KYC and payment connectors", "Chainlink · Pyth · custom oracles"],
          ["Digital assets", "Tokens, NFTs, stablecoin payments, tokenization", "ERC-20 · ERC-721 · ERC-3643"],
        ];
        let body = "";
        const cw = 460,
          ch = 280,
          gx = 30,
          gy = 36;
        types.forEach(([t, sub, tech], i) => {
          const col = i % 3,
            row = Math.floor(i / 3);
          const x = 80 + col * (cw + gx),
            y = 195 + row * (ch + gy);
          body += rect(x, y, cw, ch, { r: 18, stroke: i === 0 ? C.amber : C.stroke, sw: i === 0 ? 2 : 1.5 });
          body += text(x + 30, y + 56, `TYPE ${String(i + 1).padStart(2, "0")}`, { size: 14, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 30, y + 104, t, { size: 30, weight: 700 });
          body += text(x + 30, y + 150, sub, { size: 19, fill: C.muted, maxWidth: cw - 60, lh: 27 });
          body += `<line x1="${x + 30}" y1="${y + ch - 66}" x2="${x + cw - 30}" y2="${y + ch - 66}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(x + 30, y + ch - 30, tech, { size: 16, fill: C.text, mono: true });
        });
        body += text(80, 862, "Most projects combine two or three types: contracts, an app and at least one integration.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Six types of blockchain development", body });
      },
    },
    // 4 ─ Stack
    {
      file: "blockchain-development-stack.webp",
      placement: 'H2 "The Blockchain Development Stack"',
      alt: "The blockchain development stack in eight layers: applications, oracles and integrations, data and indexing, keys and wallets, build and test tools, smart contracts, network and nodes, and operations running alongside all of them, with common tools for each layer",
      svg: () => {
        let body = stack(
          [
            { kicker: "APPLICATIONS", title: "React / Next.js with viem and wagmi · React Native · Swift · Kotlin", tag: "OFF-CHAIN" },
            { kicker: "ORACLES AND INTEGRATIONS", title: "Chainlink · Pyth · custom oracles · ERP, KYC and payment APIs", tag: "OFF → ON" },
            { kicker: "DATA AND INDEXING", title: "Event indexers · subgraphs · PostgreSQL", tag: "OFF-CHAIN" },
            { kicker: "KEYS AND WALLETS", title: "WalletConnect · embedded wallets · ERC-4337 / EIP-7702 · multisig + timelock · MPC", tag: "DECIDE EARLY", accent: true },
            { kicker: "BUILD AND TEST", title: "Foundry · Hardhat · Slither · Sepolia testnet", tag: "TOOLING" },
            { kicker: "SMART CONTRACTS", title: "Solidity · Vyper · Rust (Anchor) · Go chaincode · OpenZeppelin", tag: "ON-CHAIN" },
            { kicker: "NETWORK AND NODES", title: "Ethereum · layer 2s · Solana · Cosmos SDK · Fabric · RPC providers", tag: "ON-CHAIN" },
          ],
          { x: 80, y: 170, w: 1130, h: 82, gap: 12, arrows: false },
        );
        body += rect(1240, 170, 280, 82 * 7 + 12 * 6, { r: 18, stroke: C.blue, fill: "rgba(96,165,250,0.06)" });
        body += text(1380, 230, "OPERATIONS", { size: 14, weight: 700, fill: C.blue, anchor: "middle", ls: 2 });
        body += text(1380, 290, "Runs beside\nevery layer", { size: 24, weight: 700, anchor: "middle", lh: 32 });
        ["Monitoring", "Alerts", "Incident runbooks", "Key rotation", "Governed upgrades", "Network upgrades"].forEach((l, i) => {
          body += pill(1380, 380 + i * 56, l, { size: 14, w: 220, anchor: "middle", color: C.blue, fill: "rgba(96,165,250,0.08)" });
        });
        body += text(80, 862, "Common tool choices in December 2026, not a complete list.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The blockchain development stack", body });
      },
    },
    // 5 ─ Process (same names and lengths as /process)
    {
      file: "blockchain-development-process-six-phases.webp",
      placement: 'H2 "The Blockchain Development Process, Step by Step"',
      alt: "The blockchain development process in six phases: discovery and feasibility in 1 to 3 weeks, architecture and threat model in 2 to 8 weeks, an optional proof of concept in 3 to 6 weeks, build and test in 2 to 6 months, audit and launch in 3 to 10 weeks, then ongoing operation and upgrades, with a written gate at the end of each phase",
      svg: () =>
        frame({
          kicker: K,
          title: "Six phases from idea to a running system",
          body:
            timeline(
              [
                { kicker: "1–3 WEEKS", title: "Discovery and feasibility", sub: "Should this be on a blockchain at all?" },
                { kicker: "2–8 WEEKS", title: "Architecture and threat model", sub: "How will it work, and how could it fail?", accent: true },
                { kicker: "3–6 WEEKS", title: "Proof of concept", sub: "Optional: test the riskiest part" },
                { kicker: "2–6 MONTHS", title: "Build and test", sub: "Sprints, testnet releases, fuzzing" },
                { kicker: "3–10 WEEKS", title: "Audit and launch", sub: "Independent review, staged launch" },
                { kicker: "ONGOING", title: "Operate and evolve", sub: "Monitoring, incidents, upgrades" },
              ],
              { y: 330, cardH: 250 },
            ) +
            text(80, 720, "Each phase ends with a written gate before the next one starts. Lengths are for one product on one chain;", {
              size: 19,
              fill: C.text,
              maxWidth: 1440,
            }) +
            text(80, 752, "consortium networks, custom chains and multi-chain products take longer.", { size: 19, fill: C.text, maxWidth: 1440 }) +
            text(80, 800, "Phases and lengths as published on the Clickmasters blockchain development process page, December 2026.", { size: 16, fill: C.muted }),
        }),
    },
    // 6 ─ Cost and time ladder
    {
      file: "blockchain-development-cost-and-timeline-2026.webp",
      placement: 'H2 "How Much Blockchain Development Costs and How Long It Takes"',
      alt: "Typical blockchain development costs and timelines in December 2026: architecture and scoping sprint $8,000 to $20,000 in 2 to 3 weeks; single smart contract including review $10,000 to $40,000 in 3 to 8 weeks; wallet connection for an existing mobile app $17,000 to $40,000 in 3 to 6 weeks; testnet MVP $40,000 to $90,000 in 8 to 14 weeks; iOS and Android app $60,000 to $140,000 in 10 to 16 weeks; enterprise pilot $100,000 to $200,000 in 12 to 18 weeks; mainnet launch with audit $120,000 to $220,000 in 5 to 7 months",
      svg: () => {
        const rows = [
          ["Architecture and scoping sprint", 8, 20, "2–3 wk"],
          ["Single smart contract, incl. review", 10, 40, "3–8 wk"],
          ["Wallet connection, existing mobile app", 17, 40, "3–6 wk"],
          ["Testnet MVP (contracts, app, indexer)", 40, 90, "8–14 wk"],
          ["iOS + Android app, existing Web3 product", 60, 140, "10–16 wk"],
          ["Enterprise pilot (one process)", 100, 200, "12–18 wk"],
          ["Mainnet launch with independent audit", 120, 220, "5–7 mo"],
        ];
        const x0 = 640,
          x1 = 1230,
          max = 240;
        const xOf = (v) => x0 + (v / max) * (x1 - x0);
        let body = "";
        [0, 50, 100, 150, 200].forEach((v) => {
          body += `<line x1="${xOf(v)}" y1="200" x2="${xOf(v)}" y2="${200 + rows.length * 80}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5"/>`;
          body += text(xOf(v), 190, `$${v}K`, { size: 15, fill: C.muted, anchor: "middle" });
        });
        body += text(1440, 190, "TIME", { size: 14, weight: 700, fill: C.blue, anchor: "middle", ls: 2 });
        rows.forEach(([label, lo, hi, t], i) => {
          const y = 214 + i * 80;
          body += text(80, y + 30, label, { size: 20, weight: 600 });
          body += `<rect x="${xOf(lo)}" y="${y + 8}" width="${xOf(hi) - xOf(lo)}" height="34" rx="10" fill="${C.amber}" opacity="${i === 6 ? 0.95 : 0.75}"/>`;
          body += text(xOf(hi) + 12, y + 32, `$${lo}K–$${hi}K`, { size: 17, weight: 700, fill: C.amber });
          body += pill(1440, y + 8, t, { size: 15, w: 130, anchor: "middle", color: C.blue, fill: "rgba(96,165,250,0.08)" });
        });
        body += text(80, 800, "Starting points for the scope shown, not quotes. From Clickmasters service pages and cost guides, December 2026.", { size: 17, fill: C.muted });
        body += text(80, 830, "Independent audits are paid to the audit firm: most DeFi audits $25K–$100K (Sherlock, 2026). Legal and liquidity extra.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "What blockchain development typically costs", body });
      },
    },
    // 7 ─ Losses by cause
    {
      file: "blockchain-losses-by-cause-h1-2026.webp",
      placement: 'H2 "Security Is Part of Development, Not the Last Step"',
      alt: "Where blockchain losses came from in the first half of 2026 according to CertiK: $1.316 billion lost across 344 incidents, with wallet compromise $444.5 million, phishing $366.3 million and code vulnerabilities $151.6 million, although code flaws were the most frequent cause with 204 incidents; OWASP Smart Contract Top 10 2026 ranks access control first and business logic second",
      svg: () => {
        let body = "";
        body += text(80, 210, "LOSSES BY CAUSE · H1 2026 · CERTIK", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += bar(80, 270, 720, 460, 444.5, "Wallet compromise", "$444.5M");
        body += bar(80, 370, 720, 460, 366.3, "Phishing", "$366.3M");
        body += bar(80, 470, 720, 460, 151.6, "Code vulnerabilities (204 incidents, the most frequent)", "$151.6M", { col: C.blue });
        body += text(80, 580, "Total: $1.316 billion lost across 344 incidents.", { size: 22, weight: 700 });
        body += text(80, 620, "Keys and signing cost more than code. Design custody as carefully as contracts.", { size: 19, fill: C.muted, maxWidth: 820 });
        // OWASP card
        body += rect(1000, 190, 520, 470, { r: 18, stroke: C.stroke });
        body += text(1030, 240, "OWASP SMART CONTRACT TOP 10: 2026", { size: 14, weight: 700, fill: C.amber, ls: 1.5 });
        [
          ["SC01", "Access control"],
          ["SC02", "Business logic"],
          ["SC03", "Price oracle manipulation"],
          ["SC04", "Flash-loan attacks"],
          ["SC08", "Reentrancy"],
          ["SC10", "Proxy and upgradeability"],
        ].forEach(([id, n], i) => {
          const y = 290 + i * 60;
          body += pill(1030, y, id, { size: 14, w: 82 });
          body += text(1132, y + 22, n, { size: 20, weight: i < 2 ? 700 : 400, fill: i < 2 ? C.text : C.muted });
        });
        body += text(80, 760, "Sources: CertiK Hack3d H1 2026 report; OWASP Smart Contract Top 10: 2026 (scs.owasp.org).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Where blockchain projects lose money", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-what-is-blockchain-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "What is blockchain development? A complete guide: how it works, types, stack, process, roles and costs",
      svg: () => {
        let body = text(80, 200, "What Is Blockchain", { size: 54, weight: 700 });
        body += text(80, 266, "Development?", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 322, "A complete guide to building blockchain solutions", { size: 22, fill: C.muted });
        ["How it works", "Types", "Stack", "Process", "Costs"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 200, 380 + Math.floor(i / 3) * 56, l, { size: 15, w: 180 });
        });
        body += stack(
          [
            { title: "Apps and wallets", titleSize: 18 },
            { title: "Smart contracts", titleSize: 18, accent: true },
            { title: "Network", titleSize: 18 },
          ],
          { x: 800, y: 160, w: 320, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
