import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Small Business";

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

export default {
  slug: "blockchain-for-small-business",
  contentDir: "blockchain-for-small-business-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-for-small-business-buy-configure-build.webp",
      placement: "Hero",
      alt: "Small business blockchain decisions in four steps: buy a processor setting first, configure it for dollars, refunds and records, test who actually uses it, and build a small contract only where no processor fills the gap",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain for", { size: 44, weight: 700 });
        body += text(80, 314, "small business", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 368, "Stablecoin payments, payouts, loyalty and\nmilestone escrow, starting with the\nprocessor you already use.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Payments", "Payouts abroad", "Loyalty rewards", "Milestone escrow"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Buy", sub: "Stripe, PayPal, Shopify, Coinbase settings", kicker: "STEP 1 · MOST STOP HERE", accent: true },
            { title: "Configure", sub: "Dollars, refunds, records, sign-in", kicker: "STEP 2" },
            { title: "Test", sub: "Measure who actually uses it", kicker: "STEP 3" },
            { title: "Build only the gap", sub: "Escrow, shared rewards, product records", kicker: "STEP 4 · IF NEEDED" },
          ],
          { x: 820, y: 170, w: 700, h: 120, gap: 40, arrows: false },
        );
        for (let i = 0; i < 3; i++) {
          const gy = 170 + (i + 1) * 120 + i * 40;
          body += arrow(1460, gy + 6, 1460, gy + 34, { sw: 2.2 });
        }
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Decision table
    {
      file: "small-business-blockchain-decision-table.webp",
      placement: 'H2 "Buy, Configure or Build: The Decision First"',
      alt: "Buy or build for small businesses: payments, payouts abroad, loyalty, milestone invoices, product records and farm traceability, with the off-the-shelf option to start with and the case where a small build is justified",
      svg: () =>
        frame({
          kicker: K,
          title: "Buy, configure or build",
          subtitle: "Start with what you can switch on. Build only the gap.",
          body: rowsTable(
            [
              ["Payments", "Processor stablecoin or crypto checkout", "Meaningful volume; own wallets"],
              ["Payouts abroad", "Stablecoin payouts via a provider", "Many payees; own treasury"],
              ["Loyalty", "Points in your POS or store", "Rewards shared across businesses"],
              ["Milestone invoices", "Deposits, terms, FedNow or RTP", "Clients agree to pre-fund"],
              ["Product records", "Tag-and-authentication service", "Resold goods buyers must check"],
              ["Farm traceability", "Lot codes and good records", "Several buyers need shared records"],
            ],
            "START WITH (BUY OR CONFIGURE)",
            "BUILD ONLY WHEN",
            0,
          ),
        }),
    },
    // 3 ─ Program status
    {
      file: "small-business-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Small Business Blockchain Programs"',
      alt: "Small business blockchain programs by status in December 2026: Stripe stablecoin payments, PayPal Pay with Crypto and Shopify USDC operating; Coinbase Commerce folded into Coinbase Business; Starbucks Odyssey and Nike RTFKT closed",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Stripe stablecoin payments", "1.5%; 0.8% promo to Jan 2027"],
              ["PayPal Pay with Crypto", "0.99% to Jul 2027, then 1.5%"],
              ["Shopify USDC on Base", "Standard rate, up to 0.5% rebate"],
            ],
          },
          {
            label: "CHANGED OR CLOSED",
            col: C.red,
            items: [
              ["Coinbase Commerce", "Folded into Coinbase Business, 2026"],
              ["Starbucks Odyssey", "NFT loyalty; closed March 2024"],
              ["Nike RTFKT", "NFT wearables; wound down Jan 2025"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Payments in processors", "Settled in dollars for you"],
              ["Simple rewards", "Redeemed in store, no wallet"],
              ["Demand first", "2% of adults paid in crypto, 2025"],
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
        body += text(80, 826, "Status and fees checked 4 December 2026. Fees change; check the provider's page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Small business blockchain programs: what is running", body });
      },
    },
    // 4 ─ Failure modes
    {
      file: "small-business-blockchain-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Small Business Blockchain Projects"',
      alt: "Three failure modes of small business blockchain projects: building what a processor already sells, rewards marketed as assets, and treating no chargebacks as a benefit",
      svg: () => {
        const cards = [
          [
            "Building what a processor sells",
            [
              ["What happens", "Custom gateway for few payments."],
              ["Result", "Build and running costs exceed savings.", C.red],
              ["Prevention", "Test with a processor first.", C.green],
            ],
          ],
          [
            "Rewards marketed as assets",
            [
              ["What happens", "Tokens sold on resale value."],
              ["Result", "Speculators, legal risk, closures.", C.red],
              ["Prevention", "Rewards redeemed with you only.", C.green],
            ],
          ],
          [
            "\"No chargebacks\" as a benefit",
            [
              ["What happens", "No refund policy; self-held keys."],
              ["Result", "Upset customers; losses not reversible.", C.red],
              ["Prevention", "Refund policy; convert to dollars.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in small business blockchain projects", body });
      },
    },
    // 5 ─ Payment flow
    {
      file: "small-business-stablecoin-payment-flow.webp",
      placement: 'H2 "How Accepting Stablecoin Payments Works, Step by Step"',
      alt: "Seven steps of accepting stablecoin payments through a processor: decide whether customers want it; switch it on with conversion to dollars; customer checks out from a wallet; processor confirms and screens; dollars settle to the bank; refunds issued by the business; each payment recorded at its dollar value",
      svg: () =>
        frame({
          kicker: K,
          title: "How accepting stablecoin payments works",
          subtitle: "Through a processor, you never hold a private key.",
          body:
            timeline(
              [
                { kicker: "YOU", title: "Decide", sub: "Do customers ask for it?" },
                { kicker: "PROCESSOR", title: "Switch on", sub: "Auto-convert to dollars" },
                { kicker: "CUSTOMER", title: "Check out", sub: "Pays from a wallet" },
                { kicker: "NETWORK", title: "Confirm", sub: "Payment and wallet screened", accent: true },
                { kicker: "BANK", title: "Settle", sub: "Dollars on payout schedule" },
                { kicker: "YOU", title: "Refund", sub: "Under your posted policy" },
                { kicker: "BOOKS", title: "Record", sub: "Income at dollar value" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "The weak points are the first and last steps: few customers may use it, and records must be complete for tax.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 6 ─ On-chain vs off-chain
    {
      file: "small-business-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Small business blockchain reference architecture: what goes on-chain and what stays off-chain for payments, payouts, loyalty, milestone escrow, product records and accounting",
      svg: () =>
        frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Public chains are public. Customer details and your books stay in your systems.",
          body: rowsTable(
            [
              ["Payments", "Stablecoin transfers, transaction IDs", "Orders, invoices, customer details"],
              ["Payouts", "Transfers to recipients or partners", "Agreements, tax forms, approvals"],
              ["Loyalty", "Reward tokens and redemptions", "Accounts, contacts, program terms"],
              ["Milestone escrow", "Escrowed funds and release rules", "Contract, delivery evidence"],
              ["Product records", "Item IDs and record fingerprints", "Photos, certificates, owners"],
              ["Accounting", "—", "Books, dollar values, tax filings"],
            ],
            "ON-CHAIN · PUBLIC AND PERMANENT",
            "OFF-CHAIN · YOUR SYSTEMS",
            0,
          ),
        }),
    },
    // 7 ─ Rules by date
    {
      file: "small-business-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting small businesses using crypto and stablecoins by date: FinCEN guidance in May 2019, Form 1099-DA broker reporting from January 2025, the GENIUS Act and the restored 1099-K threshold in July 2025, the FedNow limit raised in November 2025, the GENIUS Act effective in January 2027 and FSMA 204 enforcement from July 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules, by date",
          subtitle: "Current to 4 December 2026. Not legal or tax advice; ask your accountant or attorney.",
          body:
            timeline(
              [
                { kicker: "MAY 2019", title: "FinCEN", sub: "Merchants not MSBs" },
                { kicker: "JAN 2025", title: "Form 1099-DA", sub: "Broker reporting starts" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Signed into law" },
                { kicker: "JUL 2025", title: "Form 1099-K", sub: "$20,000 / 200 restored" },
                { kicker: "NOV 2025", title: "FedNow", sub: "Limit raised to $10M" },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect", accent: true },
                { kicker: "JUL 2028", title: "FSMA 204", sub: "Earliest enforcement" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Crypto received is income at its dollar value. Consumer-protection laws apply to refunds. None of these rules requires a blockchain.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ Delivery method
    {
      file: "small-business-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The START Delivery Method"',
      alt: "Five-stage small business blockchain delivery: size up; test off the shelf; architect; release; track",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, and most projects stop after the test",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–2", title: "Size up", sub: "Fit and Cost Review, with a no-build option" },
                { kicker: "4–12 WEEKS", title: "Test off the shelf", sub: "Processor or hosted tool, measured", accent: true },
                { kicker: "1–2 WEEKS", title: "Architect", sub: "Smallest build, fixed quote" },
                { kicker: "4–12 WEEKS", title: "Release", sub: "Build, review, small launch" },
                { kicker: "ONGOING", title: "Track", sub: "Use, fees, keys, rule changes" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "If a processor or hosted tool does the job, the project ends at stage 2.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 9 ─ OG
    {
      file: "og-blockchain-for-small-business.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for small business: stablecoin payments through processors, payouts abroad, loyalty rewards and milestone escrow, and what is worth building",
      svg: () => {
        let body = text(80, 220, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 286, "Small Business", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Payments · Payouts · Loyalty · Escrow", { size: 22, fill: C.muted });
        ["Stores", "Services", "Farms"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Buy", titleSize: 18, accent: true },
            { title: "Configure", titleSize: 18 },
            { title: "Build the gap", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30 },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
