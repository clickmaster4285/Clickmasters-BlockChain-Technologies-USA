import { C, frame, box, text, pill, rect, stack, timeline } from "../lib.mjs";

const K = "Blockchain QA and Testing";

/** Three-column comparison rows: label | left | right. */
function rowsTable(rows, leftLabel, rightLabel, accentRow = -1) {
  let body = "";
  body += pill(360, 192, leftLabel, { size: 14, w: 560, ls: 2 });
  body += pill(960, 192, rightLabel, { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
  rows.forEach(([layer, l, r], i) => {
    const y = 246 + i * 92;
    body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
    body += box(360, y, 560, 80, { sub: l, subSize: 17, align: "left", pad: 22, accent: i === accentRow });
    body += box(960, y, 560, 80, { sub: r, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
  });
  return body;
}

/** Column board: labelled columns of cards. */
function board(cols, top = 200, cardH = 165) {
  let body = "";
  cols.forEach((c, i) => {
    const x = 80 + i * 490;
    body += pill(x, top, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
    c.items.forEach(([t, sub], j) => {
      body += box(x, top + 58 + j * (cardH + 18), 460, cardH, {
        title: t,
        sub,
        align: "left",
        titleSize: 22,
        subSize: 18,
        pad: 24,
        stroke: c.col === C.red ? C.stroke : c.col,
        accent: c.accent && j === 0,
      });
    });
  });
  return body;
}

export default {
  slug: "blockchain-qa-testing-strategy",
  contentDir: "blockchain-qa-testing-strategy-seo",
  images: [
    {
      file: "blockchain-qa-testing-strategy-test-layers.webp",
      placement: "Hero",
      alt: "Blockchain QA and testing services: static analysis and unit tests, fuzz and invariant testing, mutation testing, mainnet fork and testnet rehearsals, wallet end-to-end tests and production monitoring, delivered as a CI suite and an audit evidence pack",
      svg: () => {
        let body = "";
        body += text(80, 250, "Blockchain testing", { size: 44, weight: 700 });
        body += text(80, 304, "that catches real bugs", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 358, "Invariants, fuzzing and mutation testing for\ncontracts; forks, testnets and real wallets\nfor everything around them.", { size: 20, fill: C.muted, lh: 29 });
        ["Property list", "Invariant campaigns", "Mutation score", "Fork rehearsals", "Wallet E2E", "Audit evidence"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 480 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Production monitoring", sub: "Invariants become alerts", kicker: "AFTER LAUNCH" },
            { title: "Wallet end-to-end", sub: "Mocked wallets per commit, real wallets per release", kicker: "USERS" },
            { title: "Forks and testnets", sub: "Pinned mainnet forks, upgrade and testnet rehearsals", kicker: "REAL CONDITIONS" },
            { title: "Fuzz and invariant testing", sub: "Random call sequences against system rules", kicker: "CONTRACTS", accent: true },
            { title: "Static analysis and unit tests", sub: "Known patterns and expected cases", kicker: "BASELINE" },
          ],
          { x: 820, y: 170, w: 700, h: 108, gap: 18, arrows: false },
        );
        return frame({ kicker: K, body });
      },
    },
    {
      file: "blockchain-code-bug-exploits-2023-2026-timeline.webp",
      placement: 'H2 "Why Testing Still Matters When Most Losses Are Not Code Bugs"',
      alt: "Code-bug exploits 2023–2026 and the tests that target them: Euler about $197 million in March 2023 (solvency invariant); Cetus about $223 million in May 2025 (overflow-check fuzzing); Resupply about $9.8 million in June 2025 (empty-vault scenario); Balancer v2 more than $100 million in November 2025 (rounding invariants); Truebit about $26 million in January 2026 (legacy contract); Secret Network and Axelar about $4.7 million in June 2026 (checks commented out)",
      svg: () =>
        frame({
          kicker: K,
          title: "Code bugs that tests are built to catch",
          subtitle: "CertiK H1 2026: code bugs were the most frequent cause, 204 of 344 incidents.",
          body:
            timeline(
              [
                { kicker: "MAR 2023", title: "Euler", sub: "~$197M · solvency check" },
                { kicker: "MAY 2025", title: "Cetus", sub: "~$223M · overflow check", accent: true },
                { kicker: "JUN 2025", title: "Resupply", sub: "~$9.8M · empty vault" },
                { kicker: "NOV 2025", title: "Balancer v2", sub: ">$100M · rounding" },
                { kicker: "JAN 2026", title: "Truebit", sub: "~$26M · legacy code" },
                { kicker: "JUN 2026", title: "Secret/Axelar", sub: "~$4.7M · checks removed" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 720, "Sources: BlockSec, Dedaub, Halborn, Trail of Bits, CertiK. Amounts are reported estimates.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    {
      file: "smart-contract-coverage-vs-mutation-testing.webp",
      placement: 'H2 "Coverage Is Not the Measure"',
      alt: "Coverage is not the measure: branch coverage shows which paths tests reach; mutation score shows the share of injected bugs the suite catches; invariant campaigns show how many call sequences ran without breaking a property; Trail of Bits found unit-test coverage had no effect on the number or severity of security flaws",
      svg: () => {
        let body = rowsTable(
          [
            ["Branch coverage", "Which paths the tests reach", "High; every gap explained"],
            ["Mutation score", "Share of injected bugs the suite catches", "Surviving mutants killed or explained", ],
            ["Invariant campaign", "Call sequences run without breaking a rule", "Agreed run budget, rerun in CI"],
          ],
          "WHAT IT TELLS YOU",
          "OUR TARGET",
          1,
        );
        body += box(80, 560, 1440, 170, {
          title: "\"Even test suites that achieve 100% code coverage can miss critical vulnerabilities.\"",
          sub: "Trail of Bits, 2025. A mutation tool flips a comparison or deletes a line; if the tests still pass, a real bug there would pass too.",
          align: "left",
          titleSize: 24,
          subSize: 19,
          pad: 30,
          accent: true,
        });
        return frame({ kicker: K, title: "Three numbers instead of one", body });
      },
    },
    {
      file: "blockchain-testing-techniques-catches-misses.webp",
      placement: 'H2 "Which Technique Catches Which Bug"',
      alt: "Which testing technique catches which bug: static analysis finds known patterns but misses logic errors; unit tests check expected cases; fuzz tests find edge inputs; invariant tests find call sequences that break system rules; symbolic execution and formal verification prove properties within bounds; fork tests check assumptions about real tokens, oracles and pools",
      svg: () =>
        frame({
          kicker: K,
          title: "Which technique catches which bug",
          body: rowsTable(
            [
              ["Static analysis", "Known patterns (Slither, Aderyn)", "Logic and economic errors"],
              ["Unit tests", "Cases someone thought of", "Cases nobody thought of"],
              ["Fuzz tests", "Edge inputs: zero, max, rounding", "Bugs needing call sequences"],
              ["Invariant tests", "Call sequences that break a rule", "Rules nobody wrote down"],
              ["Symbolic / formal", "Proof for all inputs in bounds", "Properties outside the spec"],
              ["Fork tests", "Real tokens, oracles, pools", "Future changes to them"],
            ],
            "CATCHES",
            "MISSES",
            3,
          ),
        }),
    },
    {
      file: "smart-contract-invariant-testing-workflow.webp",
      placement: 'H2 "Invariant and Fuzz Testing"',
      alt: "Invariant testing workflow: write invariants from the specification and threat model; build handlers for deposits, withdrawals, donations and flash loans; run fuzz campaigns with set budgets; shrink a failure to the shortest call sequence; fix it and keep the sequence as a regression test; turn the invariant into a production monitor",
      svg: () =>
        frame({
          kicker: K,
          title: "From a written rule to a production alert",
          subtitle: "Foundry's defaults are 256 runs; value-holding code needs agreed budgets.",
          body: timeline(
            [
              { kicker: "WRITE", title: "Invariants", sub: "From spec and threats", accent: true },
              { kicker: "BUILD", title: "Handlers", sub: "Donations, flash loans" },
              { kicker: "RUN", title: "Campaigns", sub: "Foundry, Echidna, Medusa" },
              { kicker: "SHRINK", title: "Failure", sub: "Shortest call sequence" },
              { kicker: "KEEP", title: "Regression", sub: "Replayed in CI" },
              { kicker: "WATCH", title: "Monitor", sub: "Same rule on mainnet" },
            ],
            { y: 420, cardH: 170 },
          ),
        }),
    },
    {
      file: "blockchain-test-environments-local-fork-testnet.webp",
      placement: 'H2 "Forks, Testnets and Release Rehearsals"',
      alt: "Test environments: a local chain for unit, fuzz and invariant tests on every commit; a mainnet fork pinned to a block for real tokens, oracles, pools and upgrade rehearsals; public testnets (Sepolia for applications, Hoodi for validators) for deployment scripts, keepers and timing over days",
      svg: () => {
        let body = board([
          { label: "LOCAL CHAIN", col: C.blue, items: [["Every commit", "Unit, fuzz, invariant on Anvil"], ["Fast and repeatable", "viem test client sets exact states"]] },
          { label: "MAINNET FORK", col: C.amber, accent: true, items: [["Pinned block", "Reproducible: --fork-block-number"], ["Real integrations", "Odd tokens, oracles, upgrade path"]] },
          { label: "PUBLIC TESTNET", col: C.green, items: [["Sepolia for apps", "Hoodi for validators and staking"], ["Days, not minutes", "Scripts, keepers, admin actions"]] },
        ], 210, 180);
        body += text(80, 730, "Since Pectra, delegated accounts break tx.origin checks. Since Fusaka, one transaction is capped at 16,777,216 gas.", { size: 18, fill: C.muted, maxWidth: 1440 });
        return frame({ kicker: K, title: "Three environments, three kinds of bug", body });
      },
    },
    {
      file: "dapp-wallet-end-to-end-testing-tiers.webp",
      placement: 'H2 "Frontend and Wallet End-to-End Testing"',
      alt: "dApp and wallet end-to-end testing in two tiers: every commit runs against a local chain with the wagmi mock connector forcing rejected connections, failed signatures and wrong networks; every release candidate runs Playwright with Synpress and real browser wallets; every flow checks that the screen, the signed transaction and the chain agree",
      svg: () => {
        let body = board([
          { label: "EVERY COMMIT", col: C.blue, items: [["Local chain + mock wallet", "wagmi mock connector"], ["Forced failures", "Rejected, failed, wrong network"]] },
          { label: "EVERY RELEASE", col: C.amber, accent: true, items: [["Real browser wallets", "Playwright with Synpress"], ["Wallet matrix", "Built from your analytics"]] },
          { label: "EVERY FLOW", col: C.green, items: [["Screen = signed = chain", "Amounts and addresses match"], ["Smart accounts, multisigs", "WalletConnect and mobile"]] },
        ], 210, 180);
        body += text(80, 760, "Users approve what the screen shows, so the screen is part of what we test.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "Frontend and wallet end-to-end tests", body });
      },
    },
    {
      file: "blockchain-testing-vs-audit-vs-bug-bounty.webp",
      placement: 'H2 "Testing, Audits and Bug Bounties"',
      alt: "Testing, audits and bug bounties compared: testing runs on every change by the build team and finds regressions and broken invariants; an independent audit reviews one frozen commit, with most DeFi audits costing $25,000–$100,000; a bug bounty runs from launch, with a median critical payout of $20,000 on Immunefi",
      svg: () => {
        let body = board([
          { label: "TESTING", col: C.amber, accent: true, items: [["Every change", "Build team and QA engineers"], ["Finds", "Regressions, broken invariants, wallet failures"]] },
          { label: "INDEPENDENT AUDIT", col: C.blue, items: [["One frozen commit", "Outside security reviewers"], ["Most DeFi audits", "$25,000–$100,000 (Sherlock)"]] },
          { label: "BUG BOUNTY", col: C.green, items: [["From launch", "Outside researchers, live code"], ["Critical payouts", "Median $20,000 (Immunefi)"]] },
        ], 210, 180);
        body += text(80, 760, "Good testing makes the audit faster and more useful. It does not replace it.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "Testing, audits and bug bounties", body });
      },
    },
    {
      file: "blockchain-qa-deliverables-evidence-pack.webp",
      placement: 'H2 "What You Receive"',
      alt: "Testing deliverables: a property list, a test suite in your repository, CI gates with gas snapshots, storage-layout checks and a mutation threshold, a fuzz campaign report, a mutation report, an audit evidence pack, release reports and monitoring rules",
      svg: () => {
        let body = board([
          { label: "TESTS", col: C.amber, accent: true, items: [["Property list", "Every invariant and its source"], ["Suite in your repo", "Unit, fuzz, invariant, fork, E2E"]] },
          { label: "EVIDENCE", col: C.blue, items: [["Campaign and mutation reports", "Runs, failures, surviving mutants"], ["Audit evidence pack", "Scope, known issues, results"]] },
          { label: "OPERATIONS", col: C.green, items: [["CI gates", "Gas, storage layout, mutation"], ["Release reports and monitors", "Go/no-go; production alerts"]] },
        ], 210, 180);
        body += text(80, 760, "Everything stays in your repository and runs without us.", { size: 19, fill: C.text, maxWidth: 1440 });
        return frame({ kicker: K, title: "What you receive", body });
      },
    },
    {
      file: "blockchain-qa-prove-testing-method.webp",
      placement: 'H2 "The PROVE Testing Method"',
      alt: "Five-stage testing method: profile the code and existing tests; rank risks and write properties; operate fuzz, invariant and symbolic campaigns; verify on forks, testnets and real wallets; hand over evidence, CI gates and monitoring rules",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages from baseline to evidence",
          body: timeline(
            [
              { kicker: "2–4 DAYS", title: "Profile", sub: "Baseline, test debt" },
              { kicker: "2–5 DAYS", title: "Rank and write", sub: "Properties, test plan" },
              { kicker: "1–3 WEEKS", title: "Operate campaigns", sub: "Fuzz, invariant, symbolic", accent: true },
              { kicker: "3–7 DAYS", title: "Verify", sub: "Forks, testnet, wallets" },
              { kicker: "2–3 DAYS", title: "Evidence", sub: "CI gates, audit pack" },
            ],
            { y: 420, cardH: 170 },
          ),
        }),
    },
    {
      file: "og-blockchain-qa-testing-strategy.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain QA and testing services: invariant and fuzz testing, mutation scores, forks, testnets and wallet end-to-end tests",
      svg: () => {
        let body = text(80, 220, "Blockchain QA", { size: 54, weight: 700 });
        body += text(80, 286, "and Testing", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Invariants · Fuzzing · Forks · Wallets", { size: 22, fill: C.muted });
        ["Fuzz", "Mutate", "Rehearse"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 1 });
        });
        body += stack(
          [
            { title: "Wallet end-to-end", titleSize: 18 },
            { title: "Invariant campaigns", titleSize: 18, accent: true },
            { title: "Static and unit", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
