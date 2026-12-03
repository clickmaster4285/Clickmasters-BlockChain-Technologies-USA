import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Agriculture";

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
  slug: "blockchain-development-agriculture",
  contentDir: "blockchain-development-agriculture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-agriculture-farm-to-buyer-ledger-architecture.webp",
      placement: "Hero",
      alt: "Agriculture blockchain stack: buyers, certifiers, lenders and insurers on top, a shared ledger of lot events, certificates, receipts and payout records, a capture and integration layer for farm apps, scales, packing lines and data feeds, and each party's own systems holding farm detail",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for agriculture", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of lots, certificates,\nreceipts and payouts, with farm\ndata kept in each party's systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Lot traceability", "Certification records", "Trade and receipts", "Index crop insurance"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Buyers, certifiers, lenders, insurers", sub: "Check lots, credentials, receipts, payouts", kicker: "WHO CHECKS THE RECORD" },
            { title: "Shared ledger", sub: "Lot links, signed credentials, document hashes", kicker: "ON-CHAIN · NO FARM DETAIL", accent: true },
            { title: "Capture and integration", sub: "Offline farm apps, scales, packing lines, data feeds", kicker: "INTEGRATION" },
            { title: "Farm, packer and buyer systems", sub: "Yields, field maps, prices, full records", kicker: "MASTER RECORDS · OFF-CHAIN" },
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
      file: "agriculture-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Agriculture Blockchain Programs"',
      alt: "Agriculture blockchain and digital trade programs by status in December 2026: Covantis grain trade platform, USDA electronic warehouse receipts and the USDA rainfall index insurance operating; Etherisc and ACRE Africa crop insurance and AgriDigital's blockchain role unconfirmed",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["Covantis", "Grain and oilseed post-trade platform, live since Feb 2021"],
              ["USDA e-warehouse receipts", "Approved providers; electronic, but not a blockchain"],
              ["USDA rainfall index", "Index insurance on NOAA grid data; no blockchain"],
            ],
          },
          {
            label: "STATUS NOT CONFIRMED",
            col: C.amber,
            items: [
              ["Etherisc and ACRE Africa", "Index crop cover; 17,000+ Kenyan farmers reported in 2021"],
              ["AgriDigital", "Grain software operating; blockchain role unconfirmed"],
              ["Lesson", "Index cover and e-receipts already work without a ledger"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["A buyer or trade group pays", "Merchants or a regulator wanted it fixed"],
              ["Familiar workflows", "Users see documents and payments"],
              ["Payouts are the easy part", "Distribution, data and a licensed insurer take time"],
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
        body += text(80, 826, "Status checked 3 December 2026. Figures are company-reported or press-reported where noted on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Agriculture blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "agriculture-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Agriculture Blockchain Projects"',
      alt: "Three failure modes of agriculture blockchain projects: false field entries recorded permanently, growers asked to enter data with no reason to, and smart contracts that promise payouts or payment terms the rules do not allow",
      svg: () => {
        const cards = [
          [
            "The record is only as true as the entry",
            [
              ["What happens", "A false organic claim or wrong lot code is entered."],
              ["Result", "The ledger keeps the error, permanently.", C.red],
              ["Prevention", "Certifier-signed records, volume checks, scans.", C.green],
            ],
          ],
          [
            "Growers with no reason to take part",
            [
              ["What happens", "Patchy signal, busy crews, wallets nobody wants."],
              ["Result", "Gaps in the record where it starts.", C.red],
              ["Prevention", "Offline capture in existing tools; a clear benefit.", C.green],
            ],
          ],
          [
            "Code that promises what rules don't allow",
            [
              ["What happens", "\"No claims process\" or \"no payment terms\"."],
              ["Result", "Insurance, commodity and payment rules still apply.", C.red],
              ["Prevention", "Write the contract from the policy and the rules.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in agriculture blockchain projects", body });
      },
    },
    // 4 ─ Lot flow
    {
      file: "farm-lot-record-field-to-buyer-flow.webp",
      placement: 'H2 "How a Farm Lot Record Moves from Field to Buyer"',
      alt: "Seven steps of a farm lot record: register farm, plots and certificates; create the harvest lot; sign and record the event; cool and pack with linked lots; check against certification and expected volume; sell and settle; trace or prove for a recall, FDA request, EUDR statement or audit",
      svg: () =>
        frame({
          kicker: K,
          title: "How a farm lot record moves from field to buyer",
          subtitle: "The weak points are harvest and handover, where a bin meets a record.",
          body:
            timeline(
              [
                { kicker: "ONCE", title: "Register", sub: "Farm, plots, certificates" },
                { kicker: "FIELD", title: "Harvest lot", sub: "Lot code on bin, offline capture" },
                { kicker: "SYNC", title: "Sign and record", sub: "Lot code, event, hash on-chain", accent: true },
                { kicker: "COOLER · PACKER", title: "Cool and pack", sub: "Scan label, link packed lots" },
                { kicker: "PLATFORM", title: "Check", sub: "Certificate valid, volume plausible" },
                { kicker: "BUYER", title: "Sell and settle", sub: "Receipt, grade, payment instruction" },
                { kicker: "ON REQUEST", title: "Trace or prove", sub: "Recall, FDA, EUDR, audit" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Detail stays with the farm, packer and buyer. The ledger holds lot links and hashes that each party can check.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "agriculture-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Agriculture blockchain reference architecture: what goes on-chain and what stays off-chain for farm and plot identity, lot events, certifications, trade and storage, insurance and payments",
      svg: () => {
        const rows = [
          ["Farm and plot", "Identifiers, hash of plot geometry", "Owner details, field maps, yield history"],
          ["Lot events", "Lot codes, event times, input-output links", "Full key data elements, scale tickets"],
          ["Certifications", "Signed credential: scope, status, dates", "Audit reports, inspection notes"],
          ["Trade and storage", "Document hashes, grades, receipt status", "Prices, commercial terms, full documents"],
          ["Insurance", "Trigger terms, index readings, amounts", "Policyholder details, premiums, bank data"],
          ["Payments", "Instruction references; stablecoin transfers", "Bank details, invoices, tax entries"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO FARM DETAIL", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · EACH PARTY'S SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 1 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what several parties must check. Yields, maps and prices stay with their owners.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "agriculture-blockchain-us-and-eu-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting agriculture blockchain projects by date: CFTC forward contract exclusion in 2012, USDA organic enforcement rule compliance in March 2024, APHIS electronic eartag rule in November 2024, the GENIUS Act in July 2025, the EU Deforestation Regulation from December 2026 and June 2027, and FSMA 204 compliance from July 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "US and EU rules, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "AUG 2012", title: "CFTC and SEC", sub: "Forward contract exclusion defined" },
                { kicker: "MAR 2024", title: "USDA organic", sub: "Enforcement rule compliance" },
                { kicker: "NOV 2024", title: "APHIS", sub: "Electronic eartags for cattle" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Federal payment stablecoin law" },
                { kicker: "DEC 2026", title: "EUDR", sub: "Large and medium operators", accent: true },
                { kicker: "JUN 2027", title: "EUDR", sub: "Micro and small operators" },
                { kicker: "JUL 2028", title: "FSMA 204", sub: "Food traceability compliance" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "None of these rules requires a blockchain. They set the records, certifications and payment duties a design must meet.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "agriculture-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The FIELD Delivery Method"',
      alt: "Five-stage agriculture blockchain delivery: frame the program; inspect fit and capture; engineer the build; launch a pilot; deliver and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Frame the program", sub: "Farm-to-Buyer Data and Obligations Map" },
                { kicker: "WEEKS 2–7", title: "Inspect fit and capture", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–24 WEEKS", title: "Engineer the build", sub: "Tested release and integration test report", accent: true },
                { kicker: "ONE SEASON", title: "Launch a pilot", sub: "Review report, pilot and adoption results" },
                { kicker: "ONGOING", title: "Deliver and maintain", sub: "Launch Runbook, data quality reports" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Pilots are planned back from harvest.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-agriculture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for agriculture: lot traceability, certification and origin records, trade documents and index crop insurance, with farm data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Agriculture", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Traceability · Trade · Insurance", { size: 22, fill: C.muted });
        ["Growers", "Buyers", "Insurers"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Buyers and certifiers", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "Farm systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
