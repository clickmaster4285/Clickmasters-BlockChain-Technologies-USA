import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for FinTech";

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
  slug: "blockchain-development-fintech",
  contentDir: "blockchain-development-fintech-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-fintech-stablecoin-payments-architecture.webp",
      placement: "Hero",
      alt: "FinTech blockchain stack: customers and businesses on top; the fintech's product ledger reconciled to partner bank accounts and stablecoin wallets; licensed partners for issuance, ramps, custody and crypto trading; and compliance tooling for screening, Travel Rule and monitoring",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for fintech", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 368, "Stablecoin payments, payouts and crypto\nfeatures through licensed partners, with\nevery dollar reconciled to the bank.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Stablecoin payouts", "Crypto features", "Crypto-backed loans", "Compliance tooling"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Customers and businesses", sub: "Pay, get paid, hold, borrow", kicker: "WHO USES THE PRODUCT" },
            { title: "Product ledger", sub: "Reconciled to bank and wallet balances", kicker: "ONE RECONCILIATION MODEL", accent: true },
            { title: "Licensed partners", sub: "Issuers, ramps, custody, crypto trading", kicker: "LICENCES AND CUSTODY" },
            { title: "Compliance tooling", sub: "Screening, Travel Rule, monitoring, cases", kicker: "INSIDE YOUR AML PROGRAM" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { both: true, sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Program status
    {
      file: "fintech-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to FinTech Blockchain Programs"',
      alt: "FinTech blockchain programs by status in December 2026: Stripe and Bridge, Western Union USDPT and Coinbase crypto-backed loans operating; Aave Arc, Compound Treasury, Celsius, Voyager, BlockFi and Synapse empty, closed or bankrupt",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Stripe and Bridge", "Stablecoin accounts and payouts, 2025"],
              ["Western Union USDPT", "Bank-issued stablecoin, May 2026"],
              ["Coinbase and Morpho", "Crypto-backed loans, $1bn+ originated"],
            ],
          },
          {
            label: "EMPTY, CLOSED OR BANKRUPT",
            col: C.red,
            items: [
              ["Aave Arc, Compound Treasury", "DeFi yield for institutions; gone"],
              ["Celsius, Voyager, BlockFi", "Crypto lenders, bankrupt 2022"],
              ["Synapse", "BaaS ledger gap, bankrupt 2024"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Licensed players", "Payment firms, card networks, banks"],
              ["Know where money sits", "Partner banks, issuers, custody"],
              ["No yield on customer funds", "Payments, not speculation"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * 183, 460, 165, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 24,
              stroke: c.col === C.red ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Status checked 3 December 2026. Volumes are company-reported.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "FinTech blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "fintech-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in FinTech Blockchain Projects"',
      alt: "Three failure modes of fintech blockchain projects: putting customer money where it does not belong, writing compliance into code instead of a program, and a ledger that does not match the partner bank",
      svg: () => {
        const cards = [
          [
            "Customer money where it does not belong",
            [
              ["What happens", "Deposits chased into DeFi yield."],
              ["Result", "Losses, broken bank agreements.", C.red],
              ["Prevention", "Funds where they are legally held.", C.green],
            ],
          ],
          [
            "Compliance in code, not a program",
            [
              ["What happens", "Screening coded; program skipped."],
              ["Result", "BSA, Travel Rule, OFAC failures.", C.red],
              ["Prevention", "Tooling inside your AML program.", C.green],
            ],
          ],
          [
            "A ledger that does not match the bank",
            [
              ["What happens", "Product, wallet, bank records diverge."],
              ["Result", "A Synapse-style shortfall.", C.red],
              ["Prevention", "One reconciliation model, daily.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in fintech blockchain projects", body });
      },
    },
    // 4 ─ Payout flow
    {
      file: "cross-border-stablecoin-payout-flow.webp",
      placement: 'H2 "How a Cross-Border Stablecoin Payout Works, Step by Step"',
      alt: "Seven steps of a cross-border stablecoin payout: onboard and screen sender and recipient; fund in dollars at the partner bank; convert to a regulated stablecoin; screen and send with Travel Rule data; off-ramp in the destination country; pay out locally; reconcile and report",
      svg: () =>
        frame({
          kicker: K,
          title: "How a cross-border stablecoin payout works",
          subtitle: "The weak points are the off-ramp partner and reconciling three ledgers.",
          body:
            timeline(
              [
                { kicker: "PLATFORM", title: "Onboard", sub: "KYC and sanctions screening" },
                { kicker: "PARTNER BANK", title: "Fund", sub: "Dollars into platform account" },
                { kicker: "ISSUER", title: "Convert", sub: "Regulated stablecoin" },
                { kicker: "NETWORK", title: "Send", sub: "Screened; Travel Rule data", accent: true },
                { kicker: "DESTINATION", title: "Off-ramp", sub: "Licensed local partner" },
                { kicker: "RECIPIENT", title: "Pay out", sub: "Local rails or wallet" },
                { kicker: "FINANCE", title: "Reconcile", sub: "Bank, wallet, product ledger" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Network speed is rarely the bottleneck. Licences, off-ramps and reconciliation decide cost and reliability.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "fintech-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "FinTech blockchain reference architecture: what goes on-chain and what stays off-chain for customers, payments, balances, lending, compliance and reporting",
      svg: () => {
        const rows = [
          ["Customers", "Screened addresses, allowlist status", "Identity, KYC files, risk scores"],
          ["Payments", "Stablecoin transfers, transaction hashes", "Instructions, bank transfers, Travel Rule"],
          ["Balances", "Platform and custodian wallet balances", "Customer sub-ledger, bank balances"],
          ["Lending", "Collateral and liquidation logic if used", "Agreements, disclosures, credit decisions"],
          ["Compliance", "Sanctioned-address blocks, freezes", "Alerts, SARs, case files"],
          ["Reporting", "—", "Regulatory, tax and bank reports"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · PUBLIC BY DEFAULT", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · FINTECH AND PARTNER SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 2 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Public chains are public. Customer data, SARs and the product ledger stay off-chain.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "fintech-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting fintech blockchain projects by date: FinCEN virtual currency guidance in May 2019, the CFPB open banking rule in October 2024, regulators' crypto letters in March and April 2025, the GENIUS Act in July 2025, California DFAL licensing in July 2026, the OCC final stablecoin rule in October 2026 and the GENIUS Act effective in January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "MAY 2019", title: "FinCEN", sub: "Virtual currency guidance" },
                { kicker: "OCT 2024", title: "CFPB 1033", sub: "Open banking rule" },
                { kicker: "MAR–APR 2025", title: "OCC, FDIC, Fed", sub: "Crypto letters withdrawn" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Signed into law" },
                { kicker: "JUL 2026", title: "California DFAL", sub: "Licensing mandatory" },
                { kicker: "OCT 2026", title: "OCC rule", sub: "Stablecoin final rule", accent: true },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "BSA, Travel Rule, OFAC and state money transmission laws apply throughout. None of these rules requires a blockchain.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "fintech-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The RAILS Delivery Method"',
      alt: "Five-stage fintech blockchain delivery: review money flows and licences; assess fit and partners; integrate and build; launch a limited pilot; scale and supervise",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Review money flows", sub: "Money Flow and Licence Map" },
                { kicker: "WEEKS 2–7", title: "Assess fit and partners", sub: "Partner and Architecture Assessment, with a no-build option" },
                { kicker: "8–24 WEEKS", title: "Integrate and build", sub: "Release, reconciliation and control reports", accent: true },
                { kicker: "8–12 WEEKS", title: "Limited pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Scale and supervise", sub: "Runbook, monthly reconciliation" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Licensing and partner bank review run in parallel.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-fintech.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for fintech: stablecoin payments and payouts, crypto features through licensed partners, crypto-backed lending and compliance, reconciled to partner banks",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for FinTech", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Stablecoins · Payouts · Compliance", { size: 22, fill: C.muted });
        ["Payments", "Neobanks", "Lenders"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Customers", titleSize: 18 },
            { title: "Product ledger", titleSize: 18, accent: true },
            { title: "Banks and partners", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
