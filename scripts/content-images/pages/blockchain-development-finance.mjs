import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Financial Services";

/** Card with numbered badge and labelled text sections, stacked top-down. */
function sectionCard(x, y, w, h, n, title, sections) {
  let s = rect(x, y, w, h, { r: 18 });
  s += numCircle(x + 46, y + 46, n, { r: 22 });
  s += text(x + 84, y + 54, title, { size: 24, weight: 700, maxWidth: w - 110, lh: 30 });
  let cy = y + 140;
  for (const [label, body, col] of sections) {
    s += text(x + 28, cy, label.toUpperCase(), { size: 14, weight: 700, fill: col ?? C.amber, ls: 2 });
    const t = text(x + 28, cy + 32, body, { size: 19, fill: C.text, maxWidth: w - 56, lh: 27 });
    s += t;
    cy += 32 + (t.match(/<tspan/g) || []).length * 27 + 34;
  }
  return s;
}

export default {
  slug: "blockchain-development-finance",
  contentDir: "blockchain-development-finance-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-financial-services-architecture.webp",
      placement: "Hero",
      alt: "Financial services blockchain stack: core banking and treasury, integration layer, ledger and smart contracts, compliance controls, counterparties",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for financial services", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Ledger, smart contracts and compliance controls\nbuilt together and connected to the systems\nbanks and asset managers already run.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Tokenized funds", "Deposit tokens", "Intraday repo", "DvP settlement"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 250, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 230 });
        });
        body += stack(
          [
            { title: "Counterparties and investors", sub: "Banks, funds, custodians, verified holders", kicker: "PARTICIPANTS" },
            { title: "Compliance controls", sub: "Eligibility, sanctions screening, Travel Rule data, freeze roles", kicker: "CONTROLS", accent: true },
            { title: "Ledger and smart contracts", sub: "Token balances, transfer rules, atomic settlement", kicker: "ON-CHAIN" },
            { title: "Integration layer", sub: "Event indexers, APIs, ISO 20022 message mapping", kicker: "INTEGRATION" },
            { title: "Core banking, treasury and custody", sub: "General ledger, order management, HSM or MPC keys", kicker: "EXISTING SYSTEMS" },
          ],
          { x: 820, y: 150, w: 700, h: 110, gap: 30, arrows: false },
        );
        for (let i = 0; i < 4; i++) {
          const gy = 150 + (i + 1) * 110 + i * 30;
          body += arrow(1460, gy + 4, 1460, gy + 26, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Production vs pilot vs closed
    {
      file: "financial-blockchain-deployments-production-pilot-closed.webp",
      placement: 'H2 "Where Banks and Asset Managers Use Blockchain in Production"',
      alt: "Financial blockchain deployments grouped as production, pilot and closed, from Kinexys and repo ledgers to shut-down trade finance networks",
      svg: () => {
        const cols = [
          {
            label: "IN PRODUCTION",
            col: C.green,
            items: [
              ["J.P. Morgan Kinexys", "Deposit-token payments and intraday liquidity for institutional clients"],
              ["Broadridge DLR", "Repo transactions recorded and settled on a shared ledger"],
              ["Tokenized US Treasury funds", "Fund shares issued and transferred as tokens to verified holders"],
            ],
          },
          {
            label: "PILOTS AND TESTS",
            col: C.amber,
            items: [
              ["DTC tokenized entitlements", "Three-year pilot under SEC staff no-action relief (Dec 2025)"],
              ["BIS Project Agorá", "Tokenized reserves and deposits; real-value test in 2026"],
              ["Swift shared ledger", "24/7 cross-border bank payments; announced Sept 2025"],
            ],
          },
          {
            label: "CLOSED",
            col: C.red,
            items: [
              ["we.trade", "Bank-owned trade finance network; closed in 2022"],
              ["Marco Polo", "Trade finance on Corda; insolvency in 2023"],
              ["Contour", "Letters of credit network; stopped operating Nov 2023"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 205, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 268 + j * 168, 460, 150, {
              title: t,
              sub,
              align: "left",
              titleSize: 21,
              subSize: 16,
              pad: 24,
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 808, "Pattern: production volume sits in wholesale cash, repo and fund shares shared by a small group of large participants.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What has reached production, and what closed", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "financial-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes That Sink Financial Blockchain Projects"',
      alt: "Three failure modes of financial blockchain projects: unfunded consortia, copying legacy systems onto a ledger, and late compliance",
      svg: () => {
        const cards = [
          [
            "A consortium no one pays for",
            [
              ["What happens", "Members build a shared network, but none has a business case strong enough to fund it, and users never join at scale."],
              ["Example", "we.trade (2022), Marco Polo (2023) and Contour (2023) all closed.", C.red],
              ["Prevention", "A fit assessment naming who joins, who pays and the break-even volume, before build.", C.green],
            ],
          ],
          [
            "Copying a legacy system onto a ledger",
            [
              ["What happens", "Every feature of a central system is rebuilt on a distributed one, adding coordination cost without removing work."],
              ["Example", "ASX cancelled its CHESS replacement in 2022 with an A$245–255 million write-off.", C.red],
              ["Prevention", "Put on the ledger only the step it removes: a reconciliation, an intermediary or a delay.", C.green],
            ],
          ],
          [
            "Compliance added after the contracts",
            [
              ["What happens", "Transfer restrictions, sanctions screening, Travel Rule data and freeze controls arrive late."],
              ["Cost", "A redeploy, a second audit, and often a holder migration to a new contract.", C.red],
              ["Prevention", "Map regulatory obligations before any contract code is written.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 215, 460, 590, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes that sink financial blockchain projects", body });
      },
    },
    // 4 ─ On-chain vs off-chain
    {
      file: "financial-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Reference architecture for financial blockchain: what goes on-chain and what stays off-chain for assets, identity, rules, keys, integration and monitoring",
      svg: () => {
        const rows = [
          ["Asset and cash", "Token balances, ownership and pledge status, settlement events", "Fund accounting, general ledger, core banking balances"],
          ["Identity", "Allow-list status or a credential reference", "KYC files, investor evidence, sanctions results"],
          ["Business rules", "Transfer restrictions, settlement conditions, distributions", "Pricing, NAV calculation, credit decisions"],
          ["Keys and custody", "Signatures and multi-party approval policies", "Key material in HSM or MPC custody, approval workflows"],
          ["Integration", "An event for every state change", "Core banking, order management, treasury, ERP, reporting"],
          ["Monitoring", "Complete, ordered event history", "Transaction monitoring, SAR workflow, regulatory reports"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · SHARED FACTS", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · PRIVATE DATA AND SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds only the facts several parties must agree on. Personal data never goes on an immutable ledger.",
          body,
        });
      },
    },
    // 5 ─ Platform choice
    {
      file: "permissioned-vs-public-blockchain-for-banks.webp",
      placement: 'H2 "Choosing a Platform: Permissioned, Public or Hybrid"',
      alt: "Permissioned, hybrid and public blockchain options for banks compared by examples, good fit and watch-outs",
      svg: () => {
        const cols = [
          {
            k: "PERMISSIONED",
            t: "Known institutions only",
            secs: [
              ["Examples", "Hyperledger Fabric, Besu in permissioned mode, Canton Network (Daml)"],
              ["Good fit", "Reconciliation, repo and internal ledgers where terms must stay private", C.green],
              ["Watch-outs", "Someone must run and pay for nodes; consortium governance is required", C.red],
            ],
          },
          {
            k: "HYBRID",
            t: "Private workflow, public reach",
            secs: [
              ["Examples", "Permissioned ledger for processing, public chain for distribution or settlement"],
              ["Good fit", "Private operations with broad distribution of the asset", C.green],
              ["Watch-outs", "Bridging, data synchronisation and controls between the two layers", C.red],
            ],
          },
          {
            k: "PUBLIC",
            t: "Broad distribution",
            secs: [
              ["Examples", "Ethereum mainnet and layer 2 networks such as Arbitrum or Base"],
              ["Good fit", "Assets that need custody support and wide distribution, such as tokenized Treasury funds", C.green],
              ["Watch-outs", "Public visibility, variable fees, sequencer and bridge risk; permissioned token logic needed", C.red],
            ],
          },
        ];
        let body = arrow(300, 205, 1300, 205, { both: true, sw: 2.2, color: C.muted });
        body += text(80, 211, "More privacy", { size: 16, fill: C.muted });
        body += text(1520, 211, "More reach", { size: 16, fill: C.muted, anchor: "end" });
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          let s = rect(x, 245, 460, 575, { r: 18, stroke: i === 1 ? C.amber : C.stroke, sw: i === 1 ? 2 : 1.5, filter: i === 1 ? "glow" : undefined });
          s += text(x + 28, 287, c.k, { size: 14, weight: 700, fill: C.amber, ls: 2.5 });
          s += text(x + 28, 325, c.t, { size: 24, weight: 700 });
          let cy = 380;
          for (const [label, b, col] of c.secs) {
            s += text(x + 28, cy, label.toUpperCase(), { size: 13, weight: 700, fill: col ?? C.muted, ls: 2 });
            const t = text(x + 28, cy + 30, b, { size: 19, maxWidth: 404, lh: 27 });
            s += t;
            cy += 30 + (t.match(/<tspan/g) || []).length * 27 + 34;
          }
          body += s;
        });
        return frame({ kicker: K, title: "Permissioned, hybrid or public: choosing a platform", body });
      },
    },
    // 6 ─ Compliance controls
    {
      file: "us-financial-blockchain-compliance-controls.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "US obligations mapped to blockchain build controls: securities transfer restrictions, freeze roles, Travel Rule, sanctions, records and custody",
      svg: () => {
        const rows = [
          ["Transfer restrictions", "SEC Regulation D, Rule 144", "Allow-listed transfers, lock-up timers, forced transfer by an authorized agent"],
          ["Freeze, block and reject", "GENIUS Act; proposed FinCEN/OFAC rule", "Contract-level freeze and burn roles under multi-party approval"],
          ["Travel Rule records", "31 CFR 1010.410(f)", "Originator and beneficiary data exchanged off-chain, linked to each transfer"],
          ["Sanctions screening", "OFAC regulations", "Address screening before each transaction, monitoring after it"],
          ["Books and records", "Bank and broker-dealer rules", "Event indexing mapped to the general ledger, with retention rules"],
          ["Custody controls", "OCC Interpretive Letters 1183, 1184", "HSM or MPC custody, dual control, documented key ceremonies"],
        ];
        let body = "";
        body += text(80, 205, "OBLIGATION AND SOURCE", { size: 13, weight: 700, fill: C.muted, ls: 2 });
        body += text(820, 205, "WHAT IT CHANGES IN THE BUILD", { size: 13, weight: 700, fill: C.amber, ls: 2 });
        rows.forEach(([o, src, build], i) => {
          const y = 226 + i * 96;
          body += box(80, y, 640, 82, { title: o, sub: src, align: "left", titleSize: 20, subSize: 15.5, pad: 22 });
          body += arrow(728, y + 41, 812, y + 41, { sw: 2.2 });
          body += box(820, y, 700, 82, { sub: build, subSize: 17, align: "left", pad: 22, accent: i === 1 });
        });
        body += text(80, 840, "Summary current to 3 December 2026. Not legal advice; confirm with your counsel.", { size: 15, fill: C.dim, italic: true });
        return frame({ kicker: K, title: "US obligations that shape the contract design", body });
      },
    },
    // 7 ─ Delivery method
    {
      file: "financial-blockchain-six-stage-delivery-method.webp",
      placement: 'H2 "The LEDGER Delivery Method"',
      alt: "Six-stage financial blockchain delivery: regulatory map, economics and fit, design, governance, engineering and integration, audit and run",
      svg: () =>
        frame({
          kicker: K,
          title: "Six stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Legal and regulatory map", sub: "Regulatory Requirements Register" },
              { kicker: "WEEKS 2–4", title: "Economics and fit", sub: "Business Case and Fit Assessment, with a no-go option" },
              { kicker: "WEEKS 4–8", title: "Design: ledger, contracts, controls", sub: "Solution Architecture and Control Design" },
              { kicker: "WEEKS 6–9", title: "Governance and operating model", sub: "Network Governance Rulebook" },
              { kicker: "WEEKS 8–20", title: "Engineering and integration", sub: "Tested release and Integration Test Report", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Review, audit and run", sub: "Audit Report, Remediation Log, Production Runbook" },
            ],
            { y: 330, cardH: 260 },
          ),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-financial-services.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for financial services: tokenization, settlement and compliance for banks and asset managers",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Financial Services", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Tokenization · Settlement · Compliance", { size: 22, fill: C.muted });
        ["Banks", "Asset managers", "Capital markets"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Compliance controls", titleSize: 18, accent: true },
            { title: "Ledger and contracts", titleSize: 18 },
            { title: "Core banking integration", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
