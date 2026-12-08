import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Real Estate";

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
  slug: "blockchain-development-real-estate",
  contentDir: "blockchain-development-real-estate-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-real-estate-county-record-ledger-architecture.webp",
      placement: "Hero",
      alt: "Real estate blockchain stack: investors, lenders and title parties on top, a shared ledger recording token interests, closing conditions and payouts, an integration layer for KYC, transfer agent, escrow and e-recording, and the recorded deed and title policy as the legal record",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for real estate", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of property interests,\nclosing steps and payouts, with the\nrecorded deed kept as the legal title.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Tokenized offerings", "Deed and title records", "Closing settlement", "Investor payouts"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Investors, lenders, title and escrow", sub: "Check interests, conditions and payments", kicker: "WHO READS THE RECORD" },
            { title: "Shared ledger", sub: "Token interests, closing checkpoints, payouts", kicker: "ON-CHAIN · NO PERSONAL DATA", accent: true },
            { title: "Integration layer", sub: "KYC, transfer agent, escrow bank, e-recording", kicker: "INTEGRATION" },
            { title: "County record and title policy", sub: "Recorded deed, liens, title insurance", kicker: "LEGAL RECORD · OFF-CHAIN" },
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
    // 2 ─ Pilot and deal status
    {
      file: "real-estate-blockchain-pilots-and-tokenized-deals-status.webp",
      placement: 'H2 "What Happened to Real Estate Blockchain Pilots and Tokenized Deals"',
      alt: "Real estate blockchain projects by status in December 2026: Propy title and escrow, Figure on Provenance and Dubai's Prypco Mint operating; Bergen County, Teton County and Aspen Digital as rollouts or limited; Cook County and Sweden not adopted and RealT in liquidation",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Propy", "Title and escrow business; deeds still recorded with the county"],
              ["Figure (Provenance)", "Home equity loan and lien records; Nasdaq listing Sept 2025"],
              ["Dubai Prypco Mint", "Fractional title deed tokens in a sandbox, from May 2025"],
            ],
          },
          {
            label: "ROLLOUT OR LIMITED",
            col: C.amber,
            items: [
              ["Bergen County, NJ", "Deal signed May 2025 for about 370,000 deeds; rollout under way"],
              ["Teton County, WY", "Memorandum signed 2018; later use not confirmed"],
              ["Aspen Digital", "$18M tokens sold 2018; further offering on hold Nov 2024"],
            ],
          },
          {
            label: "STOPPED",
            col: C.red,
            items: [
              ["Cook County, IL", "Pilot 2016–2017; not adopted"],
              ["Lantmäteriet, Sweden", "Testbed to 2018; law required handwritten signatures"],
              ["RealT, Detroit", "City lawsuit July 2025; voluntary liquidation July 2026"],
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
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 826, "Pattern: projects that lasted kept the county record and treated tokens as securities.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "Pilots and tokenized deals: what lasted and what stopped", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "real-estate-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Real Estate Blockchain Projects"',
      alt: "Three failure modes of real estate blockchain projects: a token that is not the title, liquidity the market and the law cannot deliver, and property operations the chain cannot run",
      svg: () => {
        const cards = [
          [
            "A token that is not the title",
            [
              ["What happens", "A token is sold as the deed, but only a recorded deed protects the owner."],
              ["Example", "Every land-record pilot kept the county record.", C.red],
              ["Prevention", "Tokenize entity interests; anchor the recorded deed.", C.green],
            ],
          ],
          [
            "Liquidity that never arrives",
            [
              ["What happens", "Holders expect to sell, but tokens are restricted and buyers are few."],
              ["Example", "Reg D tokens: Rule 144 hold; resale needs a broker-dealer ATS.", C.red],
              ["Prevention", "Plan the exit route and disclose it honestly.", C.green],
            ],
          ],
          [
            "Operations the chain can't run",
            [
              ["What happens", "Rent flows to holders while repairs, taxes and fines go unpaid."],
              ["Example", "Detroit sued RealT over code violations in July 2025.", C.red],
              ["Prevention", "Fund management and reserves before payouts.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 480, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in real estate blockchain projects", body });
      },
    },
    // 4 ─ Offering flow
    {
      file: "tokenized-property-offering-step-by-step.webp",
      placement: 'H2 "How a Tokenized Property Offering Works, Step by Step"',
      alt: "Eight steps of a tokenized property offering: the LLC buys and records the property, counsel picks the exemption, investors are verified, subscriptions are paid, tokens are issued with transfer rules, the transfer agent keeps the holder record, net income is distributed and resales run through an ATS",
      svg: () =>
        frame({
          kicker: K,
          title: "How a tokenized property offering works",
          subtitle: "The recorded deed, offering documents and holder record stay the legal records.",
          body: timeline(
            [
              { kicker: "ENTITY", title: "LLC buys", sub: "Deed recorded, title insured" },
              { kicker: "COUNSEL", title: "Exemption", sub: "Reg D, Reg A or Reg CF" },
              { kicker: "CHECKS", title: "Investors verified", sub: "Identity, sanctions, eligibility" },
              { kicker: "SUBSCRIBE", title: "Pay in", sub: "Bank or payment provider" },
              { kicker: "TOKEN", title: "Issued", sub: "Transfer rules enforced", accent: true },
              { kicker: "RECORD", title: "Holder list", sub: "Issuer or transfer agent" },
              { kicker: "INCOME", title: "Distribute", sub: "After expenses and reserves" },
              { kicker: "RESALE", title: "Via ATS", sub: "After the holding period" },
            ],
            { y: 390, cardH: 190 },
          ) + text(80, 700, "A token without transfer rules can reach ineligible holders and break the offering's exemption.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "real-estate-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Real estate blockchain reference architecture: what goes on-chain and what stays off-chain for ownership interests, deeds and title, closing, distributions, loans and liens, and property operations",
      svg: () => {
        const rows = [
          ["Ownership interests", "Token balances, wallets, transfer-rule status", "Investor identity, accreditation, holder record"],
          ["Deeds and title", "Document hash, recording reference, time", "Recorded deed, title commitment, policies"],
          ["Closing", "Condition checkpoints, signed releases", "Contract, Closing Disclosure, bank wires"],
          ["Distributions", "Amount per token, payment records", "Rent rolls, operating accounts, tax forms"],
          ["Loans and liens", "Lien or loan events, where used", "eNote in MERS eRegistry, borrower data"],
          ["Operations", "Nothing, or report hashes", "Inspections, code compliance, repairs"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PERSONAL DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · LEGAL RECORDS AND YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what several parties must check. Legal records and personal data stay off-chain.",
          body,
        });
      },
    },
    // 6 ─ Regulation dates
    {
      file: "real-estate-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "US rules affecting real estate blockchain projects by date: Wyoming DAO LLC law in 2021, SEC 506(c) verification relief and the GENIUS Act in 2025, the DTC tokenization no-action letter in December 2025, the SEC staff statement on tokenized securities in January 2026, the FinCEN residential real estate rule vacated in March 2026, and ALTA's draft Best Practices 5.0 in July 2026",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules and rulings, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "JUL 2021", title: "Wyoming", sub: "DAO LLC supplement in force" },
              { kicker: "MAR 2025", title: "SEC 506(c)", sub: "Minimum-investment verification relief" },
              { kicker: "JUL 2025", title: "GENIUS Act", sub: "Federal payment stablecoin law" },
              { kicker: "DEC 2025", title: "SEC and DTC", sub: "Tokenization pilot no-action letter" },
              { kicker: "JAN 2026", title: "SEC staff", sub: "Tokenized securities are still securities", accent: true },
              { kicker: "MAR 2026", title: "FinCEN rule", sub: "Residential rule vacated; appeal pending" },
              { kicker: "JUL 2026", title: "ALTA", sub: "Best Practices 5.0 draft" },
            ],
            { y: 390, cardH: 175 },
          ) + text(80, 690, "Deeds are still recorded county by county under state law: about 3,600 recording jurisdictions.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "real-estate-blockchain-four-stage-delivery-method.webp",
      placement: 'H2 "The DEED Delivery Method"',
      alt: "Four-stage real estate blockchain delivery: define the transaction; evaluate fit and structure; engineer; deliver and verify",
      svg: () =>
        frame({
          kicker: K,
          title: "Four stages, each ending with a document your team can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Define the transaction", sub: "Transaction and Obligations Map" },
              { kicker: "WEEKS 2–5", title: "Evaluate fit and structure", sub: "Fit and Structure Assessment, with a no-go option" },
              { kicker: "WEEKS 4–24", title: "Engineer", sub: "Tested release and integration test report", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Deliver and verify", sub: "Review report, parallel run, Launch Runbook" },
            ],
            { y: 380, cardH: 165 },
          ) + text(80, 670, "Each stage can end with a written decision not to continue. Launch follows a parallel run reconciled against transfer agent and closing records.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-real-estate.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for real estate: tokenized offerings, deed and title records and closing settlement, with the recorded deed kept as the legal title",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Real Estate", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Title · Tokenization · Closings", { size: 22, fill: C.muted });
        ["Sponsors", "Title", "Lenders"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Investors and parties", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "County record", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
