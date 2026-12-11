import { C, frame, arrow, text, pill, rect, linesOf } from "../lib.mjs";

// Comparison: /comparison/hardhat-vs-foundry
// Images are written to public/images/comparison/hardhat-vs-foundry/ (nested dir).
// Facts checked 11 Dec 2026 against Hardhat 3.25.0 and Foundry 1.10.1 docs (file 06).
const K = "Comparison · Hardhat vs Foundry";
const HH = C.blue;
const FD = C.green;

const twoCol = (x, y, w, h, col, head, sub, rows, size = 20) => {
  let b = rect(x, y, w, h, { r: 18, stroke: col, sw: 2, fill: C.card });
  b += text(x + 30, y + 50, head, { size: 26, weight: 700, fill: col });
  if (sub) b += text(x + 30, y + 84, sub, { size: 17, fill: C.muted });
  b += bullets(x + 38, y + (sub ? 132 : 112), w - 86, col, rows, size);
  return b;
};

// Bulleted list whose spacing follows wrapped line count.
function bullets(cx, y0, maxWidth, col, rows, size = 20) {
  let b = "";
  let y = y0;
  const lh = size * 1.3;
  rows.forEach((r) => {
    b += `<circle cx="${cx}" cy="${y}" r="5" fill="${col}"/>`;
    b += text(cx + 18, y + 7, r, { size, maxWidth, lh });
    y += linesOf(r, maxWidth, size) * lh + size * 1.4;
  });
  return b;
}

export default {
  slug: "comparison/hardhat-vs-foundry",
  contentDir: "hardhat-vs-foundry-seo",
  images: [
    // 1 ─ Hero
    {
      file: "hardhat-vs-foundry-hero.webp",
      placement: "Hero",
      alt: "Hardhat vs Foundry for Solidity development in 2026: Hardhat 3 runs Solidity and TypeScript tests with plugins and Hardhat Ignition deployments; Foundry runs Solidity tests and scripts with forge, cast, anvil and chisel; both include fuzzing, invariant testing, coverage, gas reports and forking; checked 11 December 2026 against Hardhat 3.25.0 and Foundry 1.10.1",
      svg: () => {
        let body = "";
        body += text(80, 220, "Hardhat vs Foundry", { size: 58, weight: 700 });
        body += text(80, 290, "Solidity frameworks, 2026", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 360, "Testing, fuzzing, deployment and team fit,\nchecked against the official documentation.", { size: 23, fill: C.muted, lh: 34 });
        ["Hardhat 3.25.0", "Foundry 1.10.1"].forEach((l, i) => {
          body += pill(80 + i * 230, 450, l, { size: 16, w: 210, color: i ? FD : HH, fill: C.card2 });
        });
        body += text(80, 560, "Both: Solidity tests · fuzzing · invariants\ncoverage · gas reports · forking · verification", { size: 21, fill: C.text, lh: 32 });
        body += text(80, 690, "Last reviewed 11 December 2026.", { size: 18, fill: C.muted });
        body += twoCol(860, 150, 320, 560, HH, "Hardhat 3", "TypeScript framework", ["Solidity + TypeScript tests", "viem or ethers", "Plugin system", "Ignition deployments", "npm dependencies", "Chain types: L1, OP"], 19);
        body += twoCol(1200, 150, 320, 560, FD, "Foundry", "Rust command-line tools", ["Solidity tests", "Solidity scripts", "forge · cast", "anvil · chisel", "git submodules", "One binary set"], 19);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Feature map
    {
      file: "hardhat-vs-foundry-feature-map.webp",
      placement: 'H2 "Hardhat vs Foundry Comparison Table"',
      alt: "Hardhat 3 and Foundry feature map: both have built-in Solidity tests, fuzz testing, invariant testing, mainnet forking, execution traces, gas reports, code coverage and contract verification; only Hardhat 3 has TypeScript tests, a plugin system and Hardhat Ignition declarative deployments; only Foundry has Solidity deployment scripts, the cast command-line tool, the anvil local node and the chisel Solidity REPL",
      svg: () => {
        let body = "";
        body += twoCol(80, 190, 420, 610, HH, "Only Hardhat 3", null, ["TypeScript tests (node:test, Mocha)", "viem and ethers toolboxes", "Plugin system", "Hardhat Ignition: declarative, journaled", "OP Stack chain type in simulation"]);
        const both = ["Solidity tests (.t.sol, setUp, cheatcodes)", "Fuzz testing", "Invariant testing", "Mainnet forking", "Execution traces", "Gas reports", "Code coverage", "Verification: Etherscan, Blockscout, Sourcify"];
        body += rect(560, 190, 480, 610, { r: 18, stroke: C.amber, sw: 2, fill: C.card });
        body += text(590, 240, "Both, built in", { size: 26, weight: 700, fill: C.amber });
        body += bullets(598, 302, 400, C.amber, both);
        body += twoCol(1100, 190, 420, 610, FD, "Only Foundry", null, ["Solidity deployment scripts", "cast: chain calls from the CLI", "anvil: local node", "chisel: Solidity REPL", "foundry-toolchain GitHub Action"]);
        body += text(80, 846, "Hardhat 3.25.0 and Foundry 1.10.1 documentation, checked 11 December 2026.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "What each framework includes", body });
      },
    },
    // 3 ─ Fuzz vs invariant
    {
      file: "solidity-fuzz-vs-invariant-testing.webp",
      placement: 'H2 "Fuzz Testing and Invariant Testing"',
      alt: "Fuzz testing compared with invariant testing for Solidity: a fuzz test calls one function many times with generated inputs and checks the result; an invariant test calls contracts in random sequences through a handler and checks rules such as vault solvency, token supply consistency and access control after every call; both shrink failures to a smaller counterexample and neither proves a contract is secure",
      svg: () => {
        let body = "";
        // Fuzz lane
        body += text(80, 220, "FUZZ TEST", { size: 17, weight: 700, fill: C.blue, ls: 2 });
        body += text(80, 252, "One function, many generated inputs", { size: 22, weight: 700 });
        ["x = 0", "x = 7", "x = 2²⁵⁶−1", "x = …"].forEach((v, i) => {
          body += pill(80 + i * 150, 286, v, { size: 15, w: 135, color: C.blue, fill: C.card2 });
        });
        body += arrow(700, 304, 820, 304, { color: C.blue });
        body += rect(840, 270, 260, 68, { r: 14, stroke: C.blue, sw: 2 });
        body += text(970, 312, "setNumber(x)", { size: 20, weight: 700, anchor: "middle", mono: true });
        body += arrow(1110, 304, 1230, 304, { color: C.blue });
        body += rect(1250, 270, 270, 68, { r: 14, stroke: C.blue, sw: 2 });
        body += text(1385, 312, "number() == x ?", { size: 20, weight: 700, anchor: "middle", mono: true });
        // Invariant lane
        body += text(80, 440, "INVARIANT TEST", { size: 17, weight: 700, fill: C.green, ls: 2 });
        body += text(80, 472, "Random call sequences through a handler, rules checked after every call", { size: 22, weight: 700 });
        ["deposit(3 ETH)", "withdraw(1 ETH)", "deposit(9 ETH)", "withdraw(11 ETH)"].forEach((v, i) => {
          const x = 80 + i * 260;
          body += rect(x, 510, 230, 60, { r: 12, stroke: C.green, sw: 2 });
          body += text(x + 115, 548, v, { size: 18, weight: 700, anchor: "middle", mono: true });
          if (i < 3) body += arrow(x + 232, 540, x + 258, 540, { color: C.green });
        });
        body += rect(1140, 500, 380, 190, { r: 16, stroke: C.amber, sw: 2, fill: C.card2 });
        body += text(1166, 540, "After each call:", { size: 19, weight: 700, fill: C.amber });
        ["vault balance ≥ total deposits", "supply = sum of balances", "only the owner can pause"].forEach((r, i) => {
          body += text(1166, 580 + i * 36, "✓ " + r, { size: 18 });
        });
        body += text(80, 640, "Fails? The runner shrinks the sequence to a\nsmaller counterexample you can replay.", { size: 20, fill: C.muted, lh: 30 });
        body += rect(80, 730, 1440, 70, { r: 14, stroke: C.red, sw: 1.5, fill: C.card });
        body += text(110, 774, "Both find bugs in the properties you write down. Neither proves a contract is secure; value-holding code still needs review and an audit.", { size: 19 });
        return frame({ kicker: K, title: "Fuzz testing vs invariant testing", body });
      },
    },
    // 4 ─ Script vs Ignition
    {
      file: "foundry-script-vs-hardhat-ignition.webp",
      placement: 'H2 "Deployment and Scripting"',
      alt: "Foundry deployment scripts compared with Hardhat Ignition: a forge script is imperative Solidity between vm.startBroadcast and vm.stopBroadcast, simulated then broadcast, saved in the broadcast folder and resumable with --resume; an Ignition module is declarative TypeScript where Ignition plans the order from contract dependencies, journals each step in ignition/deployments and resumes after failures",
      svg: () => {
        let body = "";
        const lane = (y, col, head, steps, note) => {
          body += text(80, y, head, { size: 24, weight: 700, fill: col });
          steps.forEach((s, i) => {
            const x = 80 + i * 365;
            body += rect(x, y + 26, 330, 140, { r: 16, stroke: col, sw: 2 });
            body += text(x + 22, y + 66, s[0], { size: 20, weight: 700 });
            body += text(x + 22, y + 98, s[1], { size: 16, fill: C.muted, maxWidth: 290, lh: 22 });
            if (i < steps.length - 1) body += arrow(x + 332, y + 96, x + 362, y + 96, { color: col });
          });
          body += text(80, y + 206, note, { size: 18, fill: C.muted });
        };
        lane(210, FD, "Foundry: forge script (imperative Solidity)", [
          ["1 · Write run()", "Steps in order between vm.startBroadcast() and vm.stopBroadcast()"],
          ["2 · Simulate", "forge script runs it locally first"],
          ["3 · --broadcast", "Sends the transactions; --verify optional"],
          ["4 · broadcast/", "Run files per chain; --resume continues a partial run"],
        ], "Quick to write; the deployment lives in the contract language.");
        lane(500, HH, "Hardhat Ignition (declarative TypeScript)", [
          ["1 · buildModule()", "Declare contracts, arguments and calls"],
          ["2 · Plan", "Ignition orders steps from dependencies"],
          ["3 · ignition deploy", "Executes and journals each step"],
          ["4 · ignition/deployments/", "Record per deployment; resumes after failures"],
        ], "Worth the setup for many contracts, several networks and shared records.");
        return frame({ kicker: K, title: "Deployment: forge script vs Hardhat Ignition", body });
      },
    },
    // 5 ─ Decision guide
    {
      file: "hardhat-vs-foundry-decision-guide.webp",
      placement: 'H2 "Hardhat vs Foundry: Which Should You Choose?"',
      alt: "Hardhat vs Foundry decision guide: choose Foundry for Solidity-first teams, security-focused protocols and DAO contracts; choose Hardhat 3 for TypeScript-heavy teams, NFT marketplaces, enterprise integrations and products with heavy front-end and backend integration; either works for standard tokens; use both when the project needs Foundry's Solidity testing and Hardhat's TypeScript tests and Ignition deployments",
      svg: () => {
        let body = "";
        const col = (x, c, head, rows) => {
          body += rect(x, 190, 340, 560, { r: 18, stroke: c, sw: 2, fill: C.card });
          body += text(x + 28, 242, head, { size: 25, weight: 700, fill: c });
          rows.forEach((r, i) => {
            body += text(x + 28, 304 + i * 64, r, { size: 20, maxWidth: 290 });
          });
        };
        col(80, FD, "Lean Foundry", ["Solidity-first team", "Security-focused protocol", "DAO governance", "Deep invariant work", "Existing Foundry repo"]);
        col(440, HH, "Lean Hardhat 3", ["TypeScript-heavy team", "NFT marketplace", "Enterprise integration", "Front end + backend tests", "Existing Hardhat repo"]);
        col(800, C.muted, "Either", ["Standard token", "New DeFi protocol: by team language", "Multi-contract deploys: Ignition or forge script"]);
        col(1160, C.amber, "Both", ["Foundry: unit, fuzz, invariant tests", "Hardhat: TypeScript integration tests", "Hardhat: Ignition deployments", "One compiler config for both"]);
        body += text(80, 806, "Starting points, not rules: team skills and existing code can outweigh any row.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Which should you choose?", body });
      },
    },
    // 6 ─ OG
    {
      file: "og-hardhat-vs-foundry.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Hardhat vs Foundry: Solidity framework comparison for 2026, covering testing, fuzzing, deployment and team fit",
      svg: () => {
        let body = text(80, 200, "Hardhat vs Foundry", { size: 56, weight: 700 });
        body += text(80, 266, "Solidity frameworks, 2026", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 320, "Testing, fuzzing, deployment and team fit", { size: 23, fill: C.muted });
        ["Hardhat 3", "Foundry 1.x", "Decision matrix"].forEach((l, i) => {
          body += pill(80 + i * 200, 380, l, { size: 15, w: 185, color: [HH, FD, C.amber][i], fill: C.card2 });
        });
        [["Solidity tests", "both"], ["Fuzz + invariants", "both"], ["TypeScript tests", "Hardhat"], ["Ignition deploys", "Hardhat"], ["cast · anvil · chisel", "Foundry"]].forEach(([n, m], i) => {
          const y = 110 + i * 82;
          const c = m === "both" ? C.amber : m === "Hardhat" ? HH : FD;
          body += rect(760, y, 360, 64, { r: 14, stroke: c, sw: 2, fill: C.card });
          body += text(784, y + 41, n, { size: 20, weight: 700 });
          body += text(1096, y + 41, m, { size: 17, fill: c, anchor: "end" });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Comparison", body });
      },
    },
  ],
};
