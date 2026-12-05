import { C, frame, text, pill, rect, numCircle, arrow } from "../lib.mjs";

// Blog post: /blogs/how-to-build-a-blockchain-application
// Images are written to public/images/blogs/how-to-build-a-blockchain-application/.
const K = "Guide · Build a Blockchain Application";

function card(x, y, w, h, title, sub, col, o = {}) {
  let s = rect(x, y, w, h, { r: 16, stroke: col, sw: 2, fill: C.card });
  s += text(x + w / 2, y + h / 2 - (sub ? 10 : -6), title, { size: o.size ?? 22, weight: 700, anchor: "middle" });
  if (sub) s += text(x + w / 2, y + h / 2 + 22, sub, { size: o.sub ?? 15, fill: C.muted, anchor: "middle" });
  return s;
}

export default {
  slug: "blogs/how-to-build-a-blockchain-application",
  contentDir: "blog-how-to-build-a-blockchain-application-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-to-build-a-blockchain-application-hero.webp",
      placement: "Hero",
      alt: "How to build a blockchain application from scratch in ten steps, following one stablecoin escrow app: validate, choose a chain, design, write contracts, build the indexer, build the front end and wallet flow, test, audit, deploy and operate",
      svg: () => {
        let body = "";
        body += text(80, 220, "How to build a", { size: 54, weight: 700 });
        body += text(80, 286, "blockchain application", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 346, "From scratch, in 10 steps, with one worked example", { size: 25, weight: 600 });
        body += text(80, 404, "A stablecoin escrow app, from idea to mainnet.\nCurrent tools, tested code, real timelines.", { size: 21, fill: C.muted, lh: 31 });
        ["Validate", "Chain", "Design", "Contracts", "Indexer", "Front end", "Test", "Audit", "Deploy", "Operate"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 490 + Math.floor(i / 2) * 50, `${String(i + 1).padStart(2, "0")}  ${l}`, { size: 14, w: 270 });
        });
        // escrow mini diagram
        body += card(840, 200, 220, 110, "Buyer", "deposits USDC", C.blue);
        body += card(1270, 200, 220, 110, "Seller", "gets paid", C.green);
        body += card(1010, 430, 300, 140, "Escrow contract", "rules no one can change", C.amber);
        body += card(1050, 660, 220, 100, "Arbiter", "settles disputes", C.muted, { size: 20 });
        body += arrow(950, 310, 1080, 430);
        body += arrow(1240, 430, 1370, 310);
        body += arrow(1160, 660, 1160, 570);
        body += text(960, 390, "deposit", { size: 15, fill: C.muted, anchor: "end" });
        body += text(1360, 390, "release", { size: 15, fill: C.muted });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Escrow flow
    {
      file: "stablecoin-escrow-app-flow.webp",
      heading: "The Worked Example: A Stablecoin Escrow App",
      placement: "Under H2 “The Worked Example…”",
      alt: "How the worked example escrow app works: the buyer creates the escrow and deposits a stablecoin, the contract holds it in the Funded state, then either the buyer or the arbiter releases it to the seller, or the arbiter or the passing of the deadline refunds the buyer; nobody can change the rules once it is funded",
      svg: () => {
        let body = "";
        const st = [
          ["Awaiting deposit", "escrow created by buyer", C.muted],
          ["Funded", "stablecoin locked in contract", C.amber],
        ];
        body += card(80, 340, 300, 130, st[0][0], st[0][1], st[0][2]);
        body += card(560, 340, 300, 130, st[1][0], st[1][1], st[1][2]);
        body += card(1100, 210, 400, 130, "Released → seller", "buyer confirms, or arbiter rules for seller", C.green, { sub: 14 });
        body += card(1100, 470, 400, 130, "Refunded → buyer", "arbiter rules for buyer, or deadline passes", C.red, { sub: 14 });
        body += arrow(380, 405, 560, 405);
        body += text(470, 385, "deposit()", { size: 16, fill: C.amber, anchor: "middle", mono: true });
        body += arrow(860, 380, 1100, 280);
        body += text(950, 290, "release()", { size: 16, fill: C.green, anchor: "middle", mono: true });
        body += arrow(860, 430, 1100, 530, { color: C.red });
        body += text(960, 545, "refund()", { size: 16, fill: C.red, anchor: "middle", mono: true });
        const roles = [
          ["Buyer", "creates, deposits, releases"],
          ["Seller", "receives payment"],
          ["Arbiter", "decides disputes"],
          ["Deadline", "unlocks refund if nothing happens"],
        ];
        roles.forEach(([h, s], i) => {
          const x = 80 + i * 365;
          body += rect(x, 680, 345, 110, { r: 14, fill: "rgba(255,255,255,0.03)", stroke: C.stroke });
          body += text(x + 24, 722, h, { size: 20, weight: 700, fill: C.amber });
          body += text(x + 24, 758, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, title: "The worked example: a stablecoin escrow", body });
      },
    },
    // 3 ─ Architecture
    {
      file: "blockchain-application-architecture-on-chain-off-chain.webp",
      heading: "Step 3: Design the Architecture",
      placement: "Under H2 “Step 3: Design the Architecture”",
      alt: "Architecture of the escrow application: on-chain, the escrow smart contract holds the rules and funds and emits events; off-chain, an indexer reads those events into a database, a back end stores deal descriptions, messages and personal data, and a web app connects users through wallets and RPC providers; an optional oracle brings outside facts such as delivery confirmations on-chain",
      svg: () => {
        let body = "";
        body += rect(80, 180, 1440, 210, { r: 18, stroke: C.amber, sw: 2, fill: "rgba(245,165,36,0.05)" });
        body += text(112, 220, "ON-CHAIN · public, permanent, costs gas", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += card(520, 245, 380, 120, "Escrow contract", "rules + funds · emits events", C.amber);
        body += card(1060, 245, 360, 120, "Oracle (optional)", "delivery or price data", C.muted, { size: 20 });
        body += arrow(1060, 305, 900, 305);
        body += rect(80, 470, 1440, 340, { r: 18, stroke: C.blue, sw: 2, fill: "rgba(96,165,250,0.04)" });
        body += text(112, 510, "OFF-CHAIN · private, editable, fast", { size: 15, weight: 700, fill: C.blue, ls: 2 });
        body += card(120, 560, 300, 120, "Web app", "React · viem · wagmi", C.blue);
        body += card(490, 560, 300, 120, "Wallet", "browser, mobile or embedded", C.blue, { size: 20 });
        body += card(860, 560, 300, 120, "Indexer", "events → database", C.blue);
        body += card(1200, 560, 280, 120, "Back end", "deals, files, personal data", C.blue, { size: 20, sub: 14 });
        body += arrow(640, 560, 680, 365);
        body += text(640, 440, "signed transactions", { size: 14, fill: C.muted, anchor: "end" });
        body += arrow(780, 365, 960, 560, { color: C.muted });
        body += text(930, 430, "events via RPC", { size: 14, fill: C.muted });
        body += arrow(420, 620, 490, 620, { color: C.muted });
        body += arrow(1010, 680, 1010, 740, { color: C.muted });
        body += text(1010, 770, "dashboards load instantly", { size: 15, fill: C.muted, anchor: "middle" });
        body += text(270, 740, "Personal data never goes on-chain.", { size: 16, fill: C.text, anchor: "middle" });
        return frame({ kicker: K, title: "What goes on-chain, and what stays off-chain", body });
      },
    },
    // 4 ─ Wallet flow
    {
      file: "blockchain-app-wallet-deposit-flow.webp",
      heading: "Step 6: Build the Front End and Wallet Flow",
      placement: "Under H2 “Step 6…”",
      alt: "Escrow deposit flow with a standard wallet compared with a smart account: a standard wallet needs two signatures, first approving the escrow to spend the stablecoin, then depositing, with the user paying gas each time; a smart account using ERC-4337 or EIP-7702 can batch both actions into one confirmation and let the app sponsor the gas",
      svg: () => {
        let body = "";
        body += text(80, 220, "STANDARD WALLET", { size: 16, weight: 700, fill: C.muted, ls: 2 });
        const a = ["Connect wallet", "Sign 1: approve USDC", "Sign 2: deposit()", "Confirmed"];
        a.forEach((t, i) => {
          const x = 80 + i * 370;
          body += card(x, 250, 320, 110, t, i === 1 || i === 2 ? "user pays gas" : "", i === 3 ? C.green : C.stroke, { size: 20 });
          if (i < 3) body += arrow(x + 320, 305, x + 370, 305, { color: C.muted });
        });
        body += text(80, 470, "SMART ACCOUNT (ERC-4337 OR EIP-7702)", { size: 16, weight: 700, fill: C.amber, ls: 2 });
        const b = ["Sign in with email", "One confirmation: approve + deposit", "Confirmed"];
        b.forEach((t, i) => {
          const x = 80 + i * 500;
          body += card(x, 500, 440, 110, t, i === 1 ? "batched · app can sponsor gas" : "", i === 2 ? C.green : C.amber, { size: 20 });
          if (i < 2) body += arrow(x + 440, 555, x + 500, 555);
        });
        body += rect(80, 680, 1440, 110, { r: 14, fill: C.card, stroke: C.stroke });
        body += text(112, 728, "Show every state: waiting for signature · pending · confirmed · failed, with a reason.", { size: 21, weight: 600 });
        body += text(112, 764, "EIP-7702 went live with Ethereum's Pectra upgrade on 7 May 2025.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The deposit flow users actually see", body });
      },
    },
    // 5 ─ Testing
    {
      file: "blockchain-app-testing-path.webp",
      heading: "Step 7: Test Thoroughly on Your Machine and a Testnet",
      placement: "Under H2 “Step 7…”",
      alt: "Testing path for a blockchain application: unit tests, fuzz tests with hundreds of random inputs, invariant tests, static analysis in continuous integration, deployment to a testnet such as Sepolia, Base Sepolia or Arbitrum Sepolia, and user testing; Goerli and Holesky are deprecated and Hoodi is for validator testing",
      svg: () => {
        let body = "";
        const steps = [
          ["Unit tests", "every function and revert"],
          ["Fuzz tests", "256+ random inputs per test"],
          ["Invariant tests", "rules that always hold"],
          ["Static analysis", "in CI on every commit"],
          ["Testnet", "full app, real wallets"],
          ["User tests", "approve + deposit flow"],
        ];
        steps.forEach(([h, s], i) => {
          const x = 80 + (i % 3) * 485,
            y = 190 + Math.floor(i / 3) * 190;
          body += rect(x, y, 455, 160, { r: 16, fill: C.card, stroke: i < 4 ? C.green : C.blue, sw: 1.5 });
          body += numCircle(x + 50, y + 55, i + 1, { r: 20 });
          body += text(x + 92, y + 64, h, { size: 24, weight: 700 });
          body += text(x + 40, y + 120, s, { size: 18, fill: C.muted });
        });
        body += rect(80, 590, 700, 200, { r: 16, stroke: C.green, sw: 2, fill: C.card });
        body += text(112, 636, "USE FOR APPS", { size: 15, weight: 700, fill: C.green, ls: 2 });
        ["Sepolia", "Base Sepolia", "Arbitrum Sepolia"].forEach((t, i) => (body += pill(112 + i * 210, 670, t, { size: 15, w: 190, color: C.green, fill: "rgba(52,211,153,0.12)" })));
        body += text(112, 760, "ethereum.org: Sepolia is the recommended default for apps", { size: 16, fill: C.muted });
        body += rect(820, 590, 700, 200, { r: 16, stroke: C.red, sw: 2, fill: C.card });
        body += text(852, 636, "DO NOT USE FOR APPS", { size: 15, weight: 700, fill: C.red, ls: 2 });
        ["Goerli", "Holesky", "Hoodi*"].forEach((t, i) => (body += pill(852 + i * 210, 670, t, { size: 15, w: 190, color: C.red, fill: "rgba(248,113,113,0.12)" })));
        body += text(852, 760, "Goerli and Holesky deprecated · *Hoodi is for validators", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "How to test before real money is involved", body });
      },
    },
    // 6 ─ Ten steps
    {
      file: "ten-steps-to-build-a-blockchain-application.webp",
      heading: "The Ten Steps at a Glance",
      placement: "Under H2 “The Ten Steps at a Glance”",
      alt: "Ten steps to build a blockchain application with the output of each: validate the idea for a one-page brief, choose the chain for a decision record, design the architecture and threat model, write the contracts, build the indexer and API, build the web app and wallet flow, test on a testnet, get an independent audit, deploy verified contracts, and operate with monitoring and a runbook; discovery takes 2 to 4 weeks and a focused dApp 10 to 16 weeks",
      svg: () => {
        let body = "";
        const s = [
          ["Validate", "one-page brief"],
          ["Choose chain", "decision record"],
          ["Architecture", "roles, threat model"],
          ["Contracts", "code + spec"],
          ["Indexer", "schema + API"],
          ["Front end", "web app on testnet"],
          ["Test", "passing suite"],
          ["Audit", "report + fixes"],
          ["Deploy", "verified contracts"],
          ["Operate", "alerts + runbook"],
        ];
        s.forEach(([h, o], i) => {
          const row = Math.floor(i / 5),
            col = i % 5;
          const x = 80 + col * 292,
            y = 200 + row * 300;
          const c = i < 3 ? C.blue : i < 7 ? C.amber : C.green;
          body += rect(x, y, 268, 230, { r: 16, fill: C.card, stroke: c, sw: 1.5 });
          body += numCircle(x + 50, y + 54, i + 1, { r: 22 });
          body += text(x + 26, y + 140, h, { size: 24, weight: 700 });
          body += text(x + 26, y + 178, o, { size: 17, fill: C.muted });
        });
        body += pill(80, 820, "Discovery: 2–4 weeks", { size: 15, w: 260, color: C.blue, fill: "rgba(96,165,250,0.12)" });
        body += pill(370, 820, "Focused dApp: 10–16 weeks", { size: 15, w: 300 });
        body += pill(700, 820, "Operate: ongoing", { size: 15, w: 230, color: C.green, fill: "rgba(52,211,153,0.12)" });
        return frame({ kicker: K, title: "Ten steps, each with an output", body });
      },
    },
    // 7 ─ Tool stack
    {
      file: "blockchain-application-tool-stack-2026.webp",
      heading: "Recommended Tool Stack in 2026",
      placement: "Under H2 “Recommended Tool Stack in 2026”",
      alt: "Recommended blockchain application tool stack in December 2026: Foundry or Hardhat 3 for contracts, OpenZeppelin Contracts 5.x, React or Next.js with viem and wagmi, ERC-4337 and embedded wallets, The Graph, Ponder or Goldsky for indexing, two RPC providers, Sepolia testnets, Etherscan API V2 and Sourcify for verification, Safe for keys and Chainlink for oracles; retired: Truffle, Ganache, Goerli, Holesky, The Graph hosted service and OpenZeppelin escrow utilities",
      svg: () => {
        let body = "";
        const rows = [
          ["Contracts", "Foundry · Hardhat 3 · Remix"],
          ["Libraries", "OpenZeppelin Contracts 5.x · Wizard"],
          ["Front end", "React / Next.js · viem · wagmi"],
          ["Wallets", "Browser + mobile · embedded · ERC-4337"],
          ["Indexing", "The Graph · Ponder · Goldsky"],
          ["Testnets", "Sepolia · Base Sepolia · Arbitrum Sepolia"],
          ["Verify + keys", "Etherscan API V2 · Sourcify · Safe"],
          ["Oracles", "Chainlink Data Feeds · Automation"],
        ];
        rows.forEach(([a, b], i) => {
          const y = 180 + i * 76;
          body += rect(80, y, 1000, 64, { r: 12, fill: i % 2 ? "rgba(255,255,255,0.02)" : C.card, stroke: C.stroke });
          body += text(108, y + 41, a, { size: 20, weight: 700, fill: C.amber });
          body += text(330, y + 41, b, { size: 20 });
        });
        body += rect(1120, 180, 400, 596, { r: 16, stroke: C.red, sw: 2, fill: C.card });
        body += text(1150, 226, "RETIRED · CHECK DATES", { size: 15, weight: 700, fill: C.red, ls: 2 });
        ["Truffle (2023)", "Ganache (2023)", "Goerli testnet", "Holesky testnet", "Graph hosted service", "OZ utils/escrow (5.0)"].forEach((t, i) => {
          body += text(1150, 300 + i * 74, "✕  " + t, { size: 21, weight: 600 });
        });
        return frame({ kicker: K, title: "Tool stack, December 2026", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-how-to-build-a-blockchain-application.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to build a blockchain application from scratch: ten steps with one escrow app, current tools and tested code",
      svg: () => {
        let body = text(80, 190, "How to Build a", { size: 52, weight: 700 });
        body += text(80, 254, "Blockchain Application", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 306, "10 steps · one escrow app · tested code", { size: 24, fill: C.muted });
        ["Contracts", "Indexer", "Wallets", "Audit"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 230, 360 + Math.floor(i / 2) * 56, l, { size: 15, w: 210 });
        });
        body += card(760, 150, 180, 90, "Buyer", "", C.blue, { size: 20 });
        body += card(980, 150, 180, 90, "Seller", "", C.green, { size: 20 });
        body += card(800, 330, 320, 110, "Escrow", "rules + funds", C.amber);
        body += arrow(850, 240, 900, 330);
        body += arrow(1020, 330, 1070, 240);
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
