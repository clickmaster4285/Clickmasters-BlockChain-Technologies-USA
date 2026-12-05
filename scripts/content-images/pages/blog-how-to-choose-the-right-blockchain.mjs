import { C, frame, box, arrow, text, pill, rect, numCircle, stack, decisionChain, } from "../lib.mjs";

// Blog post: /blogs/how-to-choose-the-right-blockchain
// Images are written to public/images/blogs/how-to-choose-the-right-blockchain/ (nested dir).
const K = "Guide · How to Choose the Right Blockchain";

/** Row of 5 weight dots (filled = weight). */
function dots(cx, cy, n, col = C.amber) {
  let s = "";
  for (let i = 0; i < 5; i++) {
    const x = cx - 2 * 26 + i * 26;
    s += `<circle cx="${x}" cy="${cy}" r="9" fill="${i < n ? col : "none"}" stroke="${col}" stroke-opacity="${i < n ? 1 : 0.45}" stroke-width="2"/>`;
  }
  return s;
}

export default {
  slug: "blogs/how-to-choose-the-right-blockchain",
  contentDir: "blog-how-to-choose-the-right-blockchain-seo",
  images: [
    // 1 ─ Hero: the method in four steps
    {
      file: "how-to-choose-the-right-blockchain-hero.webp",
      placement: "Hero",
      alt: "How to choose the right blockchain for your business in 2026: confirm you need a shared record, pick a network model from public layer 1, Ethereum layer 2, appchain or permissioned ledger, score two or three platforms on nine criteria, then test the riskiest assumption",
      svg: () => {
        let body = "";
        body += text(80, 220, "How to choose the", { size: 52, weight: 700 });
        body += text(80, 284, "right blockchain", { size: 52, weight: 700, fill: C.amber });
        body += text(80, 340, "for your business in 2026", { size: 30, weight: 600 });
        body += text(80, 400, "Start with who must trust the record, then the\nnetwork model, then the platform. Score on dated\nevidence and test before you commit.", {
          size: 21,
          fill: C.muted,
          lh: 31,
        });
        ["Need-it test", "Network model", "Nine criteria", "Scoring worksheet"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 530 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += text(80, 700, "Platform profiles current to December 2026.", { size: 18, fill: C.text });
        // Funnel (right)
        const x = 860,
          w = 660;
        body += box(x, 170, w, 100, { kicker: "STEP 1", title: "Do several parties need one shared record?", titleSize: 21 });
        body += arrow(x + w / 2, 273, x + w / 2, 307);
        body += rect(x, 310, w, 190, { r: 18, stroke: C.amber, sw: 2, fill: "#1f2033", filter: "glow" });
        body += text(x + w / 2, 346, "STEP 2 · PICK THE NETWORK MODEL", { size: 13, weight: 700, fill: C.amber, anchor: "middle", ls: 2 });
        [
          ["Public layer 1", C.amber],
          ["Ethereum layer 2", C.blue],
          ["Appchain", C.green],
          ["Permissioned ledger", C.muted],
        ].forEach(([l, col], i) => {
          body += pill(x + 30 + (i % 2) * 310, 372 + Math.floor(i / 2) * 58, l, { size: 16, w: 290, color: col, fill: "rgba(255,255,255,0.03)" });
        });
        body += arrow(x + w / 2, 503, x + w / 2, 537);
        body += box(x, 540, w, 100, { kicker: "STEP 3", title: "Score 2–3 platforms on nine criteria", titleSize: 21 });
        body += arrow(x + w / 2, 643, x + w / 2, 677);
        body += box(x, 680, w, 100, { kicker: "STEP 4", title: "Test the riskiest assumption on a testnet", titleSize: 21 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Need-it decision tree
    {
      file: "do-you-need-a-blockchain-decision-tree.webp",
      placement: 'H2 "Step Zero: Do You Need a Blockchain at All?"',
      alt: "Decision tree for whether a business needs a blockchain: several writers to one record, no party all trust to run it, outsiders must verify history, assets or rights move between parties, sensitive data can stay off-chain; a no at the early checks points to a conventional database or an existing trusted register",
      svg: () => {
        let body = decisionChain(
          [
            { q: "Several writers to one shared record?", out: "Use a database", outSub: "One owner can run one system" },
            { q: "No party they all trust to run it?", out: "Join the trusted register", outSub: "Cheaper than a new network" },
            { q: "Outsiders must verify the history?", out: "Database with audit logs", outSub: "Signed logs may be enough" },
            { q: "Assets or rights move between parties?", out: "A shared database may do", outSub: "Revisit if assets come later" },
            { q: "Can personal data stay off-chain?", out: "Redesign the data first", outSub: "Hashes or references only" },
          ],
          { kicker: "RESULT", title: "Worth a closer look", sub: "Pick a network model, then score two or three platforms" },
          { y: 200, qh: 170, oy: 520, oh: 190 },
        );
        body += text(80, 790, "Simplified. In the guide, three or more yes answers, including the first, justify a closer look; fewer usually point to a database.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1250,
        });
        return frame({ kicker: K, title: "Do you need a blockchain at all?", body });
      },
    },
    // 3 ─ Four network models
    {
      file: "blockchain-network-models-compared.webp",
      placement: 'H2 "Public, Layer 2, Appchain or Permissioned: Pick the Network Model First"',
      alt: "Four blockchain network models compared: public layer 1 such as Ethereum or Solana, Ethereum layer 2 such as Base or Arbitrum, appchain built with the Cosmos SDK or as an Avalanche L1, and permissioned ledger such as Hyperledger Fabric, Besu or Corda, showing who validates, who can read, who controls fees and rules, and the main risk of each",
      svg: () => {
        const models = [
          ["PUBLIC LAYER 1", "Ethereum · Solana · BNB Chain", C.amber, ["Validators the protocol admits", "Anyone", "Market fees; community sets rules", "Public data; fees and upgrades outside your control"]],
          ["ETHEREUM LAYER 2", "Base · Arbitrum", C.blue, ["A sequencer orders; Ethereum settles", "Anyone", "Low fees; rollup's upgrade keys", "Withdrawal delays; split liquidity"]],
          ["APPCHAIN", "Cosmos SDK · Avalanche L1", C.green, ["Validators you recruit", "Public or restricted", "You set fees, ordering, rules", "You fund security and upgrades for life"]],
          ["PERMISSIONED", "Fabric · Besu · Corda", C.muted, ["Known member organizations", "Members only", "No public fees; shared costs", "Consortium governance and onboarding"]],
        ];
        const labels = ["WHO VALIDATES", "WHO CAN READ", "FEES AND CONTROL", "MAIN RISK"];
        const cw = 340,
          gx = 26;
        let body = "";
        models.forEach(([k, ex, col, rows], i) => {
          const x = 80 + i * (cw + gx),
            y = 180;
          body += rect(x, y, cw, 610, { r: 18, stroke: col, sw: 2, fill: C.card });
          body += text(x + 26, y + 48, k, { size: 15, weight: 700, fill: col, ls: 2 });
          body += text(x + 26, y + 86, ex, { size: 18, weight: 600, maxWidth: cw - 52 });
          body += `<line x1="${x + 26}" y1="${y + 112}" x2="${x + cw - 26}" y2="${y + 112}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          rows.forEach((r, j) => {
            const ry = y + 150 + j * 115;
            body += text(x + 26, ry, labels[j], { size: 12, weight: 700, fill: C.muted, ls: 1.5 });
            body += text(x + 26, ry + 30, r, { size: 18, maxWidth: cw - 52, lh: 25, fill: j === 3 ? C.text : C.text });
          });
        });
        body += text(80, 830, "Pick the model before the platform: it decides who runs the network, who sees the data and who can change the rules.", { size: 17, fill: C.muted, maxWidth: 1250 });
        return frame({ kicker: K, title: "Four network models, compared", body });
      },
    },
    // 4 ─ Scoring worksheet
    {
      file: "blockchain-selection-scoring-matrix.webp",
      placement: 'H2 "A Blockchain Selection Scoring Matrix You Can Use"',
      alt: "Blockchain selection scoring worksheet: apply pass-or-fail gates first, weight the nine criteria from 1 to 5, score each shortlisted platform from 1 to 5 with a dated source, multiply and total, then test whether changing the heaviest weights changes the winner; example weights for a supplier consortium and a consumer payments app",
      svg: () => {
        let body = "";
        // Left: three passes
        const steps = [
          ["Gates first", "Drop any platform that fails a must-have, such as private member data."],
          ["Weight 1–5", "Set weights before looking at platforms."],
          ["Score with dates", "Score 1–5, note source and date, multiply and total. Then nudge the top weights."],
        ];
        steps.forEach(([t, s], i) => {
          const y = 190 + i * 190;
          body += rect(80, y, 460, 170, { r: 16 });
          body += numCircle(130, y + 50, i + 1, { r: 22 });
          body += text(172, y + 58, t, { size: 24, weight: 700 });
          body += text(108, y + 104, s, { size: 17, fill: C.muted, maxWidth: 410, lh: 24 });
        });
        // Right: weights table
        const x0 = 580,
          c1 = 1110,
          c2 = 1330,
          top = 190,
          rh = 58;
        body += rect(x0, top, 940, 44 + 9 * rh + 12, { r: 16, fill: C.card });
        body += text(x0 + 24, top + 30, "CRITERION", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        body += text(c1 + 60, top + 30, "SUPPLIER CONSORTIUM", { size: 12, weight: 700, fill: C.amber, ls: 1, anchor: "middle" });
        body += text(c2 + 90, top + 30, "PAYMENTS APP", { size: 12, weight: 700, fill: C.blue, ls: 1, anchor: "middle" });
        const rows = [
          ["1. Trust model", 5, 4],
          ["2. Access and privacy", "GATE", 3],
          ["3. Throughput, finality, fees", 2, 5],
          ["4. Security, decentralization", 3, 4],
          ["5. Ecosystem and talent", 3, 4],
          ["6. Interoperability", 4, 3],
          ["7. Compliance", 5, 5],
          ["8. Total cost of ownership", 4, 3],
          ["9. Exit risk", 3, 3],
        ];
        rows.forEach(([n, a, b], i) => {
          const y = top + 44 + i * rh;
          if (i % 2 === 0) body += `<rect x="${x0 + 8}" y="${y + 4}" width="924" height="${rh - 8}" rx="8" fill="rgba(255,255,255,0.03)"/>`;
          body += text(x0 + 24, y + 37, n, { size: 19, weight: 600 });
          body += a === "GATE" ? pill(c1 + 60, y + 14, "GATE", { size: 13, w: 120, anchor: "middle" }) : dots(c1 + 60, y + 30, a);
          body += dots(c2 + 90, y + 30, b, C.blue);
        });
        body += text(80, 800, "Example weights are illustrations, not recommendations. Score = weight × platform score (1–5), summed across criteria.", { size: 17, fill: C.muted, maxWidth: 1260 });
        return frame({ kicker: K, title: "A blockchain selection scoring worksheet", body });
      },
    },
    // 5 ─ Platform profiles table
    {
      file: "blockchain-platform-profiles-2026.webp",
      placement: 'H2 "Blockchain Platform Profiles for 2026"',
      alt: "Blockchain platform profiles as of December 2026: Ethereum 12-second slots and about 13 to 15 minutes to economic finality; Arbitrum One sub-second sequencer confirmation and about 6.4-day withdrawals; Base 200 ms blocks; Solana Alpenglow designed for about 150 ms finality; Polygon PoS 2 to 5 second finality; BNB Chain about 0.65 second finality; Avalanche sub-second finality; Cosmos SDK one-block finality; Hyperledger Fabric, Besu with QBFT and Corda as permissioned options; sources ETHBEAT, DefiLlama and official documentation",
      svg: () => {
        const rows = [
          ["Ethereum", "Public L1, proof of stake", "12 s slots · finality ~13–15 min", "~23 TPS, 30-day average", C.amber],
          ["Arbitrum One", "Ethereum L2, rollup, Stage 1", "<1 s confirm · ~6.4-day withdrawals", "BoLD fraud proofs", C.blue],
          ["Base", "Ethereum L2, Stage 1", "200 ms blocks since 5 Nov 2026", "Largest L2 by value secured", C.blue],
          ["Solana", "Public L1, proof of stake", "Alpenglow: ~150 ms finality target", "Rust; separate from EVM", C.amber],
          ["Polygon PoS", "EVM PoS chain, not a rollup", "~2–5 s milestone finality", "zkEVM shut July 2026", C.amber],
          ["BNB Chain", "EVM L1, staked authority", "0.45 s blocks · ~0.65 s finality", "21 validators per epoch", C.amber],
          ["Avalanche", "C-Chain plus Avalanche L1s", "Sub-second finality (docs)", "L1s run own validators", C.green],
          ["Cosmos SDK", "Appchain framework", "One-block finality (CometBFT)", "You run the validators", C.green],
          ["Hyperledger Fabric", "Permissioned, LF Decentralized Trust", "Final on commit · BFT ordering", "2.5 is the LTS line", C.muted],
          ["Besu", "Private Ethereum network", "QBFT consensus (recommended)", "Same tools as Ethereum", C.muted],
          ["Corda", "Permissioned, regulated finance", "Finality through notaries", "Solana notary, Aug 2026", C.muted],
        ];
        const cols = [80, 380, 790, 1200],
          top = 172,
          rh = 50;
        let body = rect(70, top, 1460, 42 + rows.length * rh + 10, { r: 16, fill: C.card });
        ["PLATFORM", "TYPE", "SPEED AND FINALITY", "WORTH KNOWING"].forEach((h, i) => {
          body += text(cols[i] + 22, top + 28, h, { size: 13, weight: 700, fill: C.amber, ls: 2 });
        });
        rows.forEach(([p, t, f, n, col], i) => {
          const y = top + 42 + i * rh;
          if (i % 2 === 0) body += `<rect x="78" y="${y + 3}" width="1444" height="${rh - 6}" rx="8" fill="rgba(255,255,255,0.03)"/>`;
          body += `<rect x="${cols[0] + 10}" y="${y + 14}" width="5" height="${rh - 28}" rx="2" fill="${col}"/>`;
          body += text(cols[0] + 26, y + 32, p, { size: 19, weight: 700 });
          body += text(cols[1] + 22, y + 32, t, { size: 17, fill: C.muted });
          body += text(cols[2] + 22, y + 32, f, { size: 17 });
          body += text(cols[3] + 22, y + 32, n, { size: 17, fill: C.muted });
        });
        body += text(80, 802, "Dated snapshots, not guarantees; the order is not a ranking. Sources: ETHBEAT, DefiLlama and official docs (checked 2 Dec 2026);", { size: 15, fill: C.muted });
        body += text(80, 826, "Solana Compass (Alpenglow, 21 Oct 2026); The Block (Base Denim, 5 Nov 2026); Besu docs (3 Dec 2026).", { size: 15, fill: C.muted });
        return frame({ kicker: K, title: "Blockchain platform profiles, December 2026", body });
      },
    },
    // 6 ─ Use cases → network models
    {
      file: "blockchain-use-cases-to-platform-types.webp",
      placement: 'H2 "Matching Business Use Cases to Platform Types"',
      alt: "Business use cases matched to blockchain platform types: supply-chain traceability and credentials to permissioned ledgers, interbank settlement to permissioned ledgers or permissioned tokens, stablecoin payments, loyalty and DeFi to public layer 1s and Ethereum layer 2s, tokenized funds to public chains with transfer rules, order books and games to appchains or high-throughput chains",
      svg: () => {
        const models = [
          ["PUBLIC", "LAYER 1", C.amber],
          ["ETHEREUM", "LAYER 2", C.blue],
          ["APPCHAIN", "", C.green],
          ["PERMISSIONED", "LEDGER", C.muted],
        ];
        // [use case, usual model index, alternative model indexes]
        const uses = [
          ["Stablecoin payments and payouts", 1, [0]],
          ["DeFi products", 0, [1]],
          ["Tokenized funds and real-world assets", 0, [1]],
          ["Loyalty, ticketing, collectibles", 1, [0]],
          ["Games", 1, [2]],
          ["Order books, high-frequency matching", 2, [0]],
          ["Interbank and institutional settlement", 3, [0]],
          ["Supply-chain traceability", 3, []],
          ["Credentials and records with personal data", 3, []],
        ];
        const cx = [860, 1070, 1280, 1460],
          top = 175,
          rh = 62;
        let body = rect(70, top, 1460, 78 + uses.length * rh + 10, { r: 16, fill: C.card });
        body += text(96, top + 48, "USE CASE", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        models.forEach(([a, b, col], i) => {
          body += text(cx[i], top + (b ? 36 : 48), a, { size: 13, weight: 700, fill: col, anchor: "middle", ls: 1.5 });
          if (b) body += text(cx[i], top + 58, b, { size: 13, weight: 700, fill: col, anchor: "middle", ls: 1.5 });
        });
        uses.forEach(([u, p, alts], i) => {
          const y = top + 78 + i * rh;
          if (i % 2 === 0) body += `<rect x="78" y="${y + 4}" width="1444" height="${rh - 8}" rx="8" fill="rgba(255,255,255,0.03)"/>`;
          body += text(96, y + 39, u, { size: 20, weight: 600 });
          models.forEach(([, , col], m) => {
            const yy = y + rh / 2;
            if (m === p) body += `<circle cx="${cx[m]}" cy="${yy}" r="14" fill="${col}"/>`;
            else if (alts.includes(m)) body += `<circle cx="${cx[m]}" cy="${yy}" r="12" fill="none" stroke="${col}" stroke-width="3"/>`;
            else body += `<circle cx="${cx[m]}" cy="${yy}" r="3" fill="${C.dim}"/>`;
          });
        });
        const ly = top + 78 + uses.length * rh + 52;
        body += `<circle cx="92" cy="${ly - 6}" r="10" fill="${C.amber}"/>`;
        body += text(112, ly, "Usual model", { size: 17, fill: C.text });
        body += `<circle cx="262" cy="${ly - 6}" r="9" fill="none" stroke="${C.amber}" stroke-width="3"/>`;
        body += text(282, ly, "Common alternative. A starting shortlist only; run the scoring worksheet on it.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Business use cases mapped to network models", body });
      },
    },
    // 7 ─ Selection process in three phases
    {
      file: "blockchain-selection-process-steps.webp",
      placement: 'H2 "A Step-by-Step Blockchain Selection Process"',
      alt: "Seven-step blockchain selection process across three phases: discovery and feasibility in 1 to 3 weeks to map parties, run the need-it test and set gates; architecture and threat model in 2 to 8 weeks to choose the network model, score a shortlist and decide data, keys and exit; an optional 3 to 6 week proof of concept to test the riskiest assumption",
      svg: () => {
        const phases = [
          ["PHASE 1 · 1–3 WEEKS", "Discovery and feasibility", ["Map parties, assets and data", "Run the five-question test", "Set the gates"], "Go or no-go, plus hard requirements", false],
          ["PHASE 2 · 2–8 WEEKS", "Architecture and threat model", ["Choose the network model", "Shortlist and score 2–3 platforms", "Decide data, keys and exit plan"], "A dated, sourced decision record", true],
          ["PHASE 3 · 3–6 WEEKS · OPTIONAL", "Proof of concept", ["Test the riskiest assumption on a testnet"], "Results that confirm or overturn the choice", false],
        ];
        const pw = 460,
          gx = 30;
        let body = "";
        let n = 1;
        phases.forEach(([k, t, steps, out, acc], i) => {
          const x = 80 + i * (pw + gx),
            y = 180;
          body += rect(x, y, pw, 580, { r: 18, stroke: acc ? C.amber : C.stroke, sw: acc ? 2 : 1.5, fill: acc ? "#1f2033" : C.card, filter: acc ? "glow" : undefined });
          body += text(x + 28, y + 46, k, { size: 13, weight: 700, fill: C.amber, ls: 1.5 });
          body += text(x + 28, y + 88, t, { size: 25, weight: 700, maxWidth: pw - 56 });
          steps.forEach((s, j) => {
            const sy = y + 160 + j * 92;
            body += numCircle(x + 52, sy, n++, { r: 20 });
            body += text(x + 88, sy + 7, s, { size: 19, maxWidth: pw - 116, lh: 25, vcenter: true });
          });
          body += `<line x1="${x + 28}" y1="${y + 460}" x2="${x + pw - 28}" y2="${y + 460}" stroke="${C.stroke}" stroke-width="1.5"/>`;
          body += text(x + 28, y + 496, "OUTPUT", { size: 12, weight: 700, fill: C.muted, ls: 2 });
          body += text(x + 28, y + 528, out, { size: 18, weight: 600, maxWidth: pw - 56, lh: 24 });
          if (i < 2) body += arrow(x + pw + 3, y + 290, x + pw + gx - 3, y + 290);
        });
        body += text(80, 810, "Phase names and lengths as published on the Clickmasters blockchain development process page, December 2026.", { size: 16, fill: C.muted });
        return frame({ kicker: K, title: "Choosing a blockchain in seven steps", body });
      },
    },
    // 8 ─ OG
    {
      file: "og-how-to-choose-the-right-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to choose the right blockchain for your business in 2026: need-it test, network models, nine criteria, scoring worksheet and platform profiles",
      svg: () => {
        let body = text(80, 190, "How to Choose the", { size: 50, weight: 700 });
        body += text(80, 252, "Right Blockchain", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 304, "for your business in 2026", { size: 24, fill: C.muted });
        ["Need-it test", "Nine criteria", "Scoring", "Platforms"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 230, 360 + Math.floor(i / 2) * 56, l, { size: 15, w: 210 });
        });
        body += stack(
          [
            { title: "Public layer 1", titleSize: 18 },
            { title: "Ethereum layer 2", titleSize: 18 },
            { title: "Appchain", titleSize: 18 },
            { title: "Permissioned ledger", titleSize: 18 },
          ],
          { x: 660, y: 140, w: 460, h: 70, gap: 22, arrows: false },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
