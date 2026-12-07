import { C, frame, box, text, pill, rect } from "../lib.mjs";

const K = "Blockchain Development Expertise";

export default {
  slug: "blockchain-expertise",
  contentDir: "blockchain-expertise-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-expertise-hub.webp",
      placement: "Hero",
      alt: "Blockchain development expertise shown by hard problems solved: safe contract upgrades, signatures that can't be replayed, fees users will pay, bridges that don't trust a single verifier and tokens that obey transfer rules, across planning, smart contracts, security and Web3 apps",
      svg: () => {
        let body = "";
        body += text(80, 236, "Expertise is the", { size: 50, weight: 700 });
        body += text(80, 296, "hard problems solved", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Not a list of chains: the problems a team\nalready knows how to handle before they\nreach your project.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "4 areas of expertise"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const probs = ["Safe contract upgrades", "No signature replay", "Fees users will pay", "No single-verifier bridges", "Tokens that obey transfer rules", "Keys nobody can steal alone"];
        probs.forEach((p, i) => {
          const x = 760 + (i % 2) * 400;
          const y = 180 + Math.floor(i / 2) * 150;
          body += box(x, y, 370, 120, { title: p, titleSize: 22, accent: i === 0 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Four areas
    {
      file: "four-areas-of-blockchain-expertise.webp",
      heading: "Four Areas of Expertise",
      placement: 'H2 "Four Areas of Expertise"',
      alt: "Four areas of blockchain development expertise: product planning and architecture, deciding what belongs on-chain and modelling running costs; smart contract engineering in Solidity, Vyper, Rust or Go with an explicit permission and upgrade model; security and audit readiness with threat modelling and internal review; Web3 applications and infrastructure with wallets, indexing and monitoring",
      svg: () => {
        let body = "";
        const areas = [
          ["PLANNING + ARCHITECTURE", "On-chain vs off-chain", ["Chain choice", "Running-cost model", "Roadmap and estimate"]],
          ["SMART CONTRACTS", "Permission + upgrade model", ["Solidity, Vyper, Rust, Go", "Fuzz and invariant tests", "Gas-aware, documented"]],
          ["SECURITY + AUDIT READINESS", "Threat model per contract", ["Internal code review", "Audit preparation", "Findings fixed"]],
          ["WEB3 APPS + INFRASTRUCTURE", "Usable and monitored", ["Wallet onboarding", "Indexing, APIs, dashboards", "Monitoring and support"]],
        ];
        areas.forEach(([k, t, items], i) => {
          const x = 80 + i * 365;
          body += rect(x, 190, 340, 520, { r: 18, stroke: i === 0 ? C.amber : C.stroke });
          body += text(x + 24, 240, k, { size: 13, weight: 700, fill: C.amber, ls: 1.5, maxWidth: 300 });
          body += text(x + 24, 300, t, { size: 22, weight: 700, maxWidth: 300, lh: 28 });
          items.forEach((it, j) => {
            body += rect(x + 24, 380 + j * 90, 292, 70, { r: 10 });
            body += text(x + 42, 422 + j * 90, it, { size: 17, maxWidth: 260 });
          });
        });
        return frame({ kicker: K, title: "Four connected areas of expertise", body });
      },
    },
    // 3 ─ Hard problems
    {
      file: "hard-blockchain-problems-we-solve.webp",
      heading: "Hard Problems We Know How to Solve",
      placement: 'H2 "Hard Problems We Know How to Solve"',
      alt: "Hard blockchain problems and how they are handled: upgrading live contracts with ERC-1967 storage slots and timelocks; admin access with multisig and a permission model; signature replay prevented with EIP-712, nonces and chain IDs; gas budgets per action; wallet onboarding with ERC-4337 smart accounts; regulated tokens with ERC-3643 identity-checked transfers; oracle bounds and circuit breakers; cross-chain messaging with multiple verifiers; indexing with reorg handling; keys with multisig or MPC and recovery plans",
      svg: () => {
        let body = "";
        const rows = [
          ["Upgrading live contracts", "ERC-1967 slots, layout checks, timelock"],
          ["Admin and access control", "Multisig admins, written permission model"],
          ["Signature replay", "EIP-712, nonces, chain IDs, expiry"],
          ["Fees users will pay", "Gas budget per key action"],
          ["Wallet onboarding", "ERC-4337 smart accounts"],
          ["Regulated tokens", "ERC-3643 identity-checked transfers"],
          ["Oracles and prices", "Bounds, delays, circuit breakers"],
          ["Cross-chain messaging", "Multiple independent verifiers"],
          ["Indexing and data", "Indexers with reorg handling"],
          ["Keys in operations", "Multisig or MPC, recovery, rotation"],
        ];
        body += text(120, 196, "PROBLEM", { size: 13, weight: 700, fill: C.muted, ls: 2 });
        body += text(820, 196, "HOW WE HANDLE IT", { size: 13, weight: 700, fill: C.green, ls: 2 });
        rows.forEach(([a, b], i) => {
          const y = 212 + i * 62;
          body += rect(80, y, 1440, 52, { r: 10, stroke: i === 1 || i === 7 || i === 9 ? C.amber : C.stroke });
          body += text(120, y + 34, a, { size: 19, weight: 700 });
          body += text(820, y + 34, b, { size: 18, fill: C.green });
        });
        body += text(80, 862, "Amber rows: where most recent losses came from (access, cross-chain verification, keys).", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Hard problems we know how to solve", body });
      },
    },
    // 4 ─ Sectors
    {
      file: "blockchain-sector-expertise.webp",
      heading: "Sector Expertise",
      placement: 'H2 "Sector Expertise"',
      alt: "Blockchain sector expertise and what makes each hard: finance and DeFi, security and liquidation logic; real estate, investor eligibility and transfer restrictions; supply chain and logistics, shared records and ERP integration; healthcare, patient data kept off-chain; gaming and NFTs, gas at scale and royalties; retail, users who have never held a wallet",
      svg: () => {
        let body = "";
        const s = [
          ["Finance + DeFi", "Oracle and liquidation logic"],
          ["Real estate", "Investor eligibility, transfer rules"],
          ["Supply chain", "Many parties, one record; ERP"],
          ["Healthcare", "Patient data off-chain, access-controlled"],
          ["Gaming + NFTs", "Gas at scale; royalties"],
          ["Retail", "Users new to wallets"],
        ];
        s.forEach(([t, sub], i) => {
          const x = 80 + (i % 3) * 490;
          const y = 210 + Math.floor(i / 3) * 290;
          body += box(x, y, 460, 250, { title: t, sub: "Hard part:\n" + sub, titleSize: 28, subSize: 19, accent: i === 0 });
        });
        return frame({ kicker: K, title: "Same engineering, different hard parts", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-expertise.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development expertise: the hard problems we know how to solve",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 52, weight: 700 });
        body += text(80, 286, "Expertise", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Hard problems we know how to solve", { size: 22, fill: C.muted });
        ["Safe upgrades", "Access control", "Gas", "Cross-chain", "Regulated tokens"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
