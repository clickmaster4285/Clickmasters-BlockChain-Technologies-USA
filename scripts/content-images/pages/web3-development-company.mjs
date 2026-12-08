import {
  C,
  frame,
  box,
  arrow,
  text,
  timeline,
  pill,
  rect,
  path,
  numCircle,
  stack,
  linesOf,
} from "../lib.mjs";

const K = "Web3 Development Company";

/** Two-or-three column comparison table with a label column. */
function table({ y0, cols, rows, widths, rowH, gap = 10, cellSize = 17, headAccent = [] }) {
  let s = "";
  const x0 = 80;
  const xs = [];
  let acc = x0;
  widths.forEach((w) => {
    xs.push(acc);
    acc += w;
  });
  cols.forEach((c, i) => {
    if (!c) return;
    s += box(xs[i] + 6, y0, widths[i] - 12, 62, {
      title: c,
      titleSize: 21,
      accent: headAccent.includes(i),
    });
  });
  rows.forEach((r, ri) => {
    const y = y0 + 78 + ri * (rowH + gap);
    s += rect(x0, y, 1440, rowH, {
      fill: ri % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
      stroke: "transparent",
      r: 12,
    });
    r.forEach((cell, ci) => {
      s += text(xs[ci] + 24, y + rowH / 2, cell, {
        size: ci === 0 ? 18.5 : cellSize,
        weight: ci === 0 ? 600 : 400,
        maxWidth: widths[ci] - 44,
        vcenter: true,
        lh: (ci === 0 ? 18.5 : cellSize) * 1.3,
        fill: ci === 0 ? C.text : ci === cols.length - 1 && headAccent.includes(ci) ? C.text : C.muted,
      });
    });
  });
  return s;
}

/** Bulleted list with coloured dots. */
function bullets(x, y, items, o = {}) {
  let s = "";
  let cy = y;
  const size = o.size ?? 17;
  const lh = size * 1.32;
  items.forEach((it) => {
    s += `<circle cx="${x + 6}" cy="${cy - size * 0.33}" r="5" fill="${o.color ?? C.amber}"/>`;
    s += text(x + 24, cy, it, { size, maxWidth: o.maxWidth ?? 360, lh, fill: o.fill ?? C.text });
    const lines = linesOf(it, o.maxWidth ?? 360, size);
    cy += lines * lh + (o.gap ?? 18);
  });
  return s;
}

export default {
  slug: "web3-development-company",
  contentDir: "web3-development-company-seo",
  images: [
    // 1. HERO
    {
      file: "web3-development-company-hero.webp",
      placement: "Hero",
      alt: "Layers of a Web3 application, from user interface and wallet to smart contracts and the blockchain network",
      svg: () => {
        let body = "";
        body += text(80, 262, "Products people", { size: 44, weight: 700 });
        body += text(80, 316, "actually use", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 366, "Smart contracts, the app on top of them, the", { size: 19, fill: C.muted });
        body += text(80, 393, "wallet experience and the infrastructure", { size: 19, fill: C.muted });
        body += text(80, 420, "that keeps it running after launch.", { size: 19, fill: C.muted });
        [
          ["Architecture & chain selection", "What belongs on-chain, and what doesn't"],
          ["Smart contracts & full-stack dApps", "Solidity, Rust, React / Next.js, indexing"],
          ["Wallets & post-launch operations", "Wallet integration, monitoring, upgrades"],
        ].forEach(([t, d], i) => {
          const y = 480 + i * 104;
          body += numCircle(104, y + 30, i + 1, { r: 20 });
          body += text(140, y + 26, t, { size: 21, weight: 600 });
          body += text(140, y + 53, d, { size: 16.5, fill: C.muted });
        });
        // dApp layer stack
        body += text(690, 214, "A DECENTRALIZED APPLICATION, LAYER BY LAYER", {
          size: 14,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += stack(
          [
            { title: "User interface", sub: "React or Next.js web app, or mobile app", tag: "INTERFACE" },
            { title: "Wallet", sub: "The user signs and approves every transaction", tag: "WALLET", accent: true },
            { title: "Smart contracts", sub: "Ownership, balances, permissions, settlement", tag: "CONTRACTS" },
            { title: "Blockchain network", sub: "Ethereum, Layer 2s, Solana or an app-chain", tag: "CHAIN" },
          ],
          { x: 690, y: 238, w: 600, h: 116, gap: 34 },
        );
        // off-chain side rail
        body += rect(1320, 238, 200, 566, {
          fill: "rgba(96,165,250,0.06)",
          stroke: C.blue,
          dash: "7 6",
          r: 16,
        });
        body += text(1420, 276, "OFF-CHAIN", { size: 14, weight: 700, fill: C.blue, anchor: "middle", ls: 2 });
        ["Indexer", "Backend & APIs", "Storage", "Monitoring"].forEach((l, i) => {
          body += box(1338, 300 + i * 124, 164, 96, { title: l, titleSize: 18, pad: 10 });
        });
        return frame({
          kicker: K,
          title: "Full-stack Web3 products, built end to end",
          body,
        });
      },
    },
    // 2. WEB2 VS WEB3
    {
      file: "web2-vs-web3-application-comparison.webp",
      placement: '"Web2 vs Web3: What Actually Changes"',
      alt: "Table comparing Web2 and Web3 apps on source of truth, identity, asset custody, rule changes, fees, data and interoperability",
      svg: () => {
        const rows = [
          ["Source of truth", "Your database. You can edit any record.", "A smart contract. Its rules apply to everyone, including you."],
          ["User identity", "Email/password or social login you manage", "A wallet address the user controls, optionally with email or passkey login"],
          ["Who holds assets", "The platform, on the user's behalf", "The user (non-custodial), or a custodian you choose deliberately"],
          ["Changing the rules", "Deploy new code whenever you like", "Only through an upgrade path designed in advance, or new contracts"],
          ["Cost of a write", "Effectively free", "Each transaction pays a network fee (gas)"],
          ["Data visibility", "Private by default", "Public by default. Sensitive data stays off-chain."],
          ["Interoperability", "Only through APIs you choose to expose", "Any app can read and build on your contracts"],
        ];
        const body = table({
          y0: 180,
          cols: ["", "Traditional (Web2) app", "Web3 app"],
          widths: [330, 520, 590],
          rows,
          rowH: 80,
          gap: 8,
          headAccent: [2],
        });
        return frame({
          kicker: K,
          title: "Web2 vs Web3: what actually changes",
          body,
        });
      },
    },
    // 3. SERVICES OVERVIEW
    {
      file: "web3-development-services-overview.webp",
      placement: '"Web3 Development Services"',
      alt: "Grid of 12 Web3 development services, from custom dApp builds and smart contracts to wallets, DeFi, NFTs, DAOs and consulting",
      svg: () => {
        const svc = [
          ["Custom Web3 product development", "End-to-end build, from discovery through mainnet launch"],
          ["Full-stack dApp development", "Frontend, typed clients, indexing layer and backend"],
          ["Smart contract development", "Solidity for EVM networks, Rust where Solana fits"],
          ["Web3 frontend development", "Multi-wallet, clear signing, honest transaction progress"],
          ["Web3 backend & APIs", "SIWE sessions, indexed-data APIs, event listeners, relayers"],
          ["Web3 wallet integration", "Browser, WalletConnect mobile and embedded wallets"],
          ["DeFi development", "Lending, exchange, staking and yield products"],
          ["NFT platform development", "Minting and marketplaces on ERC-721 and ERC-1155"],
          ["DAO & governance systems", "Proposals, voting, timelocks and treasury execution"],
          ["Tokenization & token integration", "Utility, rewards, stablecoin payments, regulated assets"],
          ["Blockchain for existing products", "Crypto payments, credentials or wallet login, no rebuild"],
          ["Web3 consulting & architecture", "Use-case validation, chain comparison, cost modelling"],
        ];
        let body = "";
        const w = 345,
          h = 190,
          gx = 20,
          gy = 20;
        svc.forEach(([t, d], i) => {
          const x = 80 + (i % 4) * (w + gx),
            y = 190 + Math.floor(i / 4) * (h + gy);
          body += box(x, y, w, h, {
            kicker: String(i + 1).padStart(2, "0"),
            title: t,
            sub: d,
            align: "left",
            top: true,
            pad: 24,
            titleSize: 20.5,
            subSize: 16,
            accent: i === 1,
          });
        });
        return frame({
          kicker: K,
          title: "Web3 development services, layer by layer",
          body,
        });
      },
    },
    // 4. FULL-STACK ARCHITECTURE
    {
      file: "full-stack-web3-application-architecture.webp",
      placement: '"How a Full-Stack Web3 Application Fits Together"',
      alt: "Full-stack Web3 architecture: frontend, wallet, RPC, smart contracts, indexer, backend, storage, oracles and monitoring",
      svg: () => {
        let body = "";
        const bw = 248,
          bh = 124,
          xs = [80, 378, 676, 974, 1272],
          y1 = 196,
          y2 = 430;
        body += box(xs[0], y1, bw, bh, { title: "User", sub: "Clicks “Deposit”", titleSize: 21, subSize: 15.5 });
        body += box(xs[1], y1, bw, bh, {
          kicker: "LAYER 1",
          title: "Frontend",
          sub: "React / Next.js, viem, wagmi",
          titleSize: 21,
          subSize: 15.5,
        });
        body += box(xs[2], y1, bw, bh, {
          kicker: "LAYER 2",
          title: "Wallet layer",
          sub: "EIP-6963, WalletConnect, embedded",
          titleSize: 21,
          subSize: 15.5,
        });
        body += box(xs[3], y1, bw, bh, {
          kicker: "LAYER 4",
          title: "RPC / node access",
          sub: "Managed provider + fallback",
          titleSize: 21,
          subSize: 15.5,
        });
        body += box(xs[4], y1, bw, bh, {
          kicker: "LAYER 3",
          title: "Smart contracts",
          sub: "On the chosen network",
          titleSize: 21,
          subSize: 15.5,
          accent: true,
        });
        for (let i = 0; i < 4; i++) body += arrow(xs[i] + bw + 3, y1 + bh / 2, xs[i + 1] - 4, y1 + bh / 2);
        // return path
        body += box(xs[4], y2, bw, bh, {
          kicker: "LAYER 5",
          title: "Indexer",
          sub: "The Graph, Ponder; handles reorgs",
          titleSize: 21,
          subSize: 15.5,
        });
        body += box(xs[3], y2, bw, bh, {
          kicker: "LAYER 6",
          title: "Backend & APIs",
          sub: "Sessions, notifications, private data",
          titleSize: 21,
          subSize: 15.5,
        });
        body += arrow(xs[4] + bw / 2, y1 + bh + 3, xs[4] + bw / 2, y2 - 4, {
          label: "contract events",
          lx: 76,
          ly: 6,
        });
        body += arrow(xs[4] - 3, y2 + bh / 2, xs[3] + bw + 4, y2 + bh / 2);
        body += path(
          [
            [xs[3] - 3, y2 + bh / 2],
            [xs[1] + bw / 2, y2 + bh / 2],
            [xs[1] + bw / 2, y1 + bh + 4],
          ],
          {},
        );
        body += text((xs[1] + bw / 2 + xs[3]) / 2 + 20, y2 + bh / 2 - 14, "queryable data & confirmations back to the UI", {
          size: 15.5,
          fill: C.muted,
          anchor: "middle",
          weight: 500,
        });
        // supporting layers
        body += `<line x1="80" y1="612" x2="1520" y2="612" stroke="${C.stroke}" stroke-width="1.5" stroke-dasharray="4 6"/>`;
        body += pill(80, 596, "SUPPORTING LAYERS", { size: 13, ls: 1.5, fill: C.bg2 });
        const sup = [
          ["LAYER 7", "Decentralized storage", "IPFS (pinned) or Arweave. Only the content hash goes on-chain."],
          ["LAYER 8", "Oracles", "Prices and verifiable randomness. Oracle choice is a security decision."],
          ["LAYER 9", "Monitoring & operations", "Alerts, RPC health checks, runbook, multisig over privileged functions."],
        ];
        sup.forEach(([k, t, d], i) => {
          body += box(80 + i * 490, 652, 460, 150, {
            kicker: k,
            title: t,
            sub: d,
            align: "left",
            pad: 24,
            titleSize: 21,
            subSize: 16,
          });
        });
        return frame({
          kicker: K,
          title: "How a full-stack Web3 application fits together",
          body,
        });
      },
    },
    // 5. TRANSACTION LIFECYCLE
    {
      file: "web3-transaction-lifecycle.webp",
      placement: '"Smart Contract Interaction and Transaction States"',
      alt: "Web3 transaction lifecycle: simulate, request signature, pending, confirmed, with a failed or rejected branch",
      svg: () => {
        let body = "";
        const steps = [
          ["Simulate", "Estimate gas and catch errors before signing. On L2s, include the data fee paid to Ethereum."],
          ["Request a signature", "Plain-language summary of what the user approves, including token allowances."],
          ["Pending", "Show the tx hash with a block-explorer link. Handle sped-up or cancelled replacements."],
          ["Confirmed", "Wait for enough confirmations for the value involved before treating it as final."],
        ];
        const w = 320,
          g = 53,
          y = 200,
          h = 250;
        steps.forEach(([t, d], i) => {
          const x = 80 + i * (w + g);
          body += box(x, y, w, h, {
            kicker: `STATE ${i + 1}`,
            title: t,
            sub: d,
            top: true,
            pad: 24,
            titleSize: 23,
            subSize: 16.5,
            accent: i === 3,
            stroke: i === 3 ? C.green : undefined,
          });
          if (i < 3) body += arrow(x + w + 3, y + h / 2, x + w + g - 4, y + h / 2, { color: i === 2 ? C.green : C.amberSoft });
        });
        // failed branch
        const fx = 453,
          fw = 746,
          fy = 580;
        body += box(fx, fy, fw, 150, {
          kicker: "STATE 5",
          title: "Failed or rejected",
          sub: "Explain what happened and what the user can do next.",
          titleSize: 23,
          subSize: 16.5,
          stroke: "rgba(248,113,113,0.7)",
          fill: "#1d1a2a",
        });
        body += arrow(613, y + h + 3, 613, fy - 4, { color: C.red, label: "User rejects", lfill: C.red, lx: 64, ly: 4 });
        body += arrow(986, y + h + 3, 986, fy - 4, { color: C.red, label: "Transaction fails", lfill: C.red, lx: 82, ly: 4 });
        // contract-side notes
        body += box(80, 580, 333, 150, {
          title: "Clear contract events",
          sub: "For every state change, so indexer, backend and UI stay in sync",
          titleSize: 19,
          subSize: 15.5,
          dash: "6 5",
        });
        body += box(1239, 580, 281, 150, {
          title: "Verified source",
          sub: "Published on the block explorer after deployment",
          titleSize: 19,
          subSize: 15.5,
          dash: "6 5",
        });
        body += text(800, 792, "A transaction isn't a single moment. The interface reflects every stage.", {
          size: 18,
          fill: C.muted,
          anchor: "middle",
          italic: true,
        });
        return frame({
          kicker: K,
          title: "The Web3 transaction lifecycle",
          body,
        });
      },
    },
    // 6. CHOOSING A NETWORK
    {
      file: "choosing-a-blockchain-network.webp",
      placement: '"Choosing a Blockchain Network"',
      alt: "Matrix matching Web3 priorities to networks: Ethereum, Arbitrum, OP Mainnet, Base, Polygon PoS, BNB Chain, Solana, app-chains",
      svg: () => {
        const rows = [
          ["Maximum security and DeFi composability", "Ethereum mainnet", "Deepest liquidity and tooling. Highest fees."],
          ["Low fees inside the Ethereum ecosystem", "Arbitrum, OP Mainnet, Base (Ethereum L2s)", "EVM-compatible: same Solidity code and wallets, at a fraction of mainnet cost"],
          ["Consumer apps with a large user base", "Base, Polygon PoS, BNB Chain", "Low fees and broad wallet support"],
          ["Very high throughput and low latency", "Solana", "Parallel execution, low fees. Non-EVM: Rust, different wallets and tooling"],
          ["A dedicated chain for one application", "Avalanche L1s, Arbitrum chains, Cosmos SDK app-chains", "Control over fees, throughput and governance, for more infrastructure"],
        ];
        let body = table({
          y0: 180,
          cols: ["If your priority is…", "Networks to evaluate", "Why"],
          widths: [430, 450, 560],
          rows,
          rowH: 84,
          gap: 8,
          headAccent: [1],
        });
        body += text(80, 794, "We also weigh:", { size: 16, weight: 700, fill: C.amber });
        ["EVM or not", "Fees & predictability", "Finality & latency", "Ecosystem fit", "Maturity", "Exit cost"].forEach((f, i, a) => {
          const xs = [218, 336, 534, 712, 862, 976];
          body += pill(xs[i], 774, f, { size: 13.5 });
          void a;
        });
        return frame({
          kicker: K,
          title: "Choosing a blockchain network",
          body,
        });
      },
    },
    // 7. PROCESS
    {
      file: "web3-development-process.webp",
      placement: '"Our Web3 Development Process"',
      alt: "Eight-step Web3 development process from discovery and chain selection to deployment and monitoring",
      svg: () => {
        const steps = [
          ["Discovery & requirements", "Requirements summary, open questions and risks"],
          ["Feasibility & chain selection", "Chain recommendation and a go/no-go view"],
          ["Architecture & UX design", "Architecture doc, threat model, UX flows, scope and estimate"],
          ["Contract & app development", "Short iterations, tests with the code, testnet builds"],
          ["Integration", "Wallets, oracles, storage, payments and your existing systems"],
          ["Testing & security review", "Fuzz and invariant tests, testnet rehearsal, audit prep"],
          ["Deployment", "Scripted mainnet deploy, multisig admin, staged rollout"],
          ["Monitoring & maintenance", "Alerts, incident runbook, upgrades and new features"],
        ].map(([title, sub], i) => ({ title, sub, accent: i === 2 }));
        let body = timeline(steps, { y: 500, alternate: true, top: true });
        body += text(800, 800, "Expensive-to-reverse decisions come first, before anything is deployed where it can't be changed.", {
          size: 18,
          fill: C.muted,
          anchor: "middle",
          italic: true,
        });
        return frame({
          kicker: K,
          title: "Our eight-step Web3 development process",
          body,
        });
      },
    },
    // 8. SECURITY
    {
      file: "web3-security-and-quality-assurance-layers.webp",
      placement: '"Web3 Security and Quality Assurance"',
      alt: "Seven Web3 security layers: secure design, vulnerability testing, test depth, audits, wallet safety, infrastructure, monitoring",
      svg: () => {
        const items = [
          ["Secure design", "Minimal on-chain logic, audited OpenZeppelin components, least-privilege access, deliberate upgradeability"],
          ["Known vulnerability classes", "Reentrancy, access control, rounding, oracle manipulation, signature replay, MEV, proxy storage collisions"],
          ["Testing depth", "Unit, fuzz, invariant, mainnet-fork and end-to-end tests through the real UI"],
          ["Code review & audits", "Peer review of every contract change; independent audit for value-bearing contracts"],
          ["Wallet & transaction safety", "Clear signing prompts, exact token allowances, simulation, chain ID checks"],
          ["Off-chain & infrastructure", "No keys in code, rate-limited APIs, pinned dependencies, protected DNS and hosting"],
          ["Monitoring after launch", "Alerts on unusual activity, multisig-held pause, practiced incident response"],
        ];
        let body = "";
        const w = 345,
          h = 290,
          gx = 20,
          gy = 22;
        items.forEach(([t, d], i) => {
          const x = 80 + (i % 4) * (w + gx),
            y = 186 + Math.floor(i / 4) * (h + gy);
          body += box(x, y, w, h, {
            kicker: `LAYER ${String(i + 1).padStart(2, "0")}`,
            title: t,
            sub: d,
            align: "left",
            top: true,
            pad: 26,
            titleSize: 22,
            subSize: 17,
          });
        });
        const x = 80 + 3 * (w + gx),
          y = 186 + h + gy;
        body += box(x, y, w, h, {
          kicker: "THE GOAL",
          title: "Find problems early, limit damage, respond fast",
          sub: "No process can guarantee software is free of vulnerabilities.",
          align: "left",
          top: true,
          pad: 26,
          titleSize: 22,
          subSize: 17,
          accent: true,
        });
        return frame({
          kicker: K,
          title: "Web3 security at every stage",
          body,
        });
      },
    },
    // 9. FIT CHECK
    {
      file: "is-web3-right-fit-for-your-product.webp",
      placement: '"Is Web3 the Right Fit for Your Product?"',
      alt: "When Web3 fits, when a conventional architecture is better, and the hybrid design with a small on-chain core",
      svg: () => {
        let body = "";
        const col = (x, w, head, headCol, sub, items, dot, acc) => {
          let s = rect(x, 186, w, 616, {
            fill: acc ? "#1d2034" : "rgba(21,31,54,0.6)",
            stroke: acc ? C.amber : headCol,
            sw: acc ? 2 : 1.5,
            r: 20,
          });
          s += text(x + 32, 238, head, { size: 27, weight: 700, fill: headCol });
          s += text(x + 32, 270, sub, { size: 16.5, fill: C.muted });
          s += `<line x1="${x + 32}" y1="296" x2="${x + w - 32}" y2="296" stroke="${C.stroke}"/>`;
          s += bullets(x + 32, 344, items, { color: dot, maxWidth: w - 90, size: 18, gap: 26 });
          return s;
        };
        body += col(
          80,
          460,
          "Web3 fits",
          C.green,
          "Usually a good fit when…",
          [
            "Several organizations or users rely on the same record without trusting one operator",
            "Users should own and freely move assets, credentials or items",
            "Settlement should be automatic, transparent and always on",
            "Other developers should be able to build on your product",
          ],
          C.green,
        );
        body += col(
          570,
          460,
          "Hybrid",
          C.amber,
          "Often what we recommend",
          [
            "A conventional application with a small on-chain core",
            "The chain handles only ownership or settlement",
            "Private and editable data stays off-chain",
            "Often the cheapest and safest design",
          ],
          C.amber,
          true,
        );
        body += col(
          1060,
          460,
          "Conventional",
          C.red,
          "Often better when…",
          [
            "One company controls all the data and nobody verifies it independently",
            "The data is private or regulated and can't be public",
            "You need to edit or delete records freely",
            "Users would gain nothing from holding a wallet",
          ],
          C.red,
        );
        return frame({
          kicker: K,
          title: "Is Web3 the right fit for your product?",
          body,
        });
      },
    },
    // 10. OG
    {
      file: "og-web3-development-company.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "ClickMasters Web3 development company: full-stack dApps from smart contracts to wallets and infrastructure",
      svg: () => {
        let body = text(80, 236, "Web3 Development", { size: 56, weight: 700 });
        body += text(80, 304, "Company", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 360, "Full-stack dApps · Smart contracts", { size: 22, fill: C.muted });
        body += text(80, 392, "Wallets · Indexing · Post-launch support", { size: 22, fill: C.muted });
        ["Contracts", "dApps", "Wallets"].forEach(
          (l, i) =>
            (body += box(80 + i * 170, 440, 154, 60, { title: l, titleSize: 19, accent: i === 1 })),
        );
        body += stack(
          [
            { title: "User interface" },
            { title: "Wallet", accent: true },
            { title: "Smart contracts" },
            { title: "Blockchain network" },
          ],
          { x: 700, y: 120, w: 420, h: 82, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
