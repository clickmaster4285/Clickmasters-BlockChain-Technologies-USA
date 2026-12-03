import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Energy";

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
  slug: "blockchain-development-energy",
  contentDir: "blockchain-development-energy-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-energy-registry-ledger-architecture.webp",
      placement: "Hero",
      alt: "Energy attribute stack: buyers, traders and auditors on top, a shared ledger recording ownership, transfers and retirements, an integration layer locking certificates and signing meter data, and the issuing registries and meters as the authoritative record",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for energy", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of who holds an energy\nattribute and when it was used, with the\nissuing registry kept authoritative.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["REC trading", "Carbon credits", "Hourly matching", "Peer-to-peer trading"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 260, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 240 });
        });
        body += stack(
          [
            { title: "Buyers, traders and auditors", sub: "Check ownership, transfers and retirements", kicker: "WHO READS THE RECORD" },
            { title: "Shared ledger", sub: "Tokens mirroring locked certificates, trades, retirements", kicker: "ON-CHAIN · NO CUSTOMER DATA", accent: true },
            { title: "Integration layer", sub: "Registry locking and write-back, signed meter data, payments", kicker: "INTEGRATION" },
            { title: "Registries and meters", sub: "Issuance, serial numbers, the retirement that counts", kicker: "AUTHORITATIVE · OFF-CHAIN" },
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
    // 2 ─ Project status
    {
      file: "energy-blockchain-projects-running-pilots-scaled-back.webp",
      placement: 'H2 "Where Energy Blockchain Projects Stand, and What Stopped"',
      alt: "Energy blockchain projects by status in December 2026: Powerledger TraceX and Energy Web running; Kinexys carbon tests, Brooklyn Microgrid and Vermont Green as pilots; Toucan and KlimaDAO scaled back after Verra stopped tokens based on retired credits",
      svg: () => {
        const cols = [
          {
            label: "RUNNING",
            col: C.green,
            items: [
              ["Powerledger TraceX", "REC marketplace connected to M-RETS, and to ERCOT from July 2025"],
              ["Energy Web", "Book-and-claim registries and grid data tools"],
            ],
          },
          {
            label: "TESTS AND PILOTS",
            col: C.amber,
            items: [
              ["Kinexys (J.P. Morgan)", "Carbon credit tokenization tests with registries, July 2025"],
              ["Brooklyn Microgrid", "Attribute trading only, in a state-approved sandbox"],
              ["Vermont Green", "REC auctions for local businesses, piloted from December 2019"],
            ],
          },
          {
            label: "SCALED BACK",
            col: C.red,
            items: [
              ["Toucan and KlimaDAO", "Verra stopped tokens based on retired credits in May 2022; BCT pool passed to KlimaDAO in 2024"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 200, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          const n = c.items.length;
          const bh = n === 3 ? 165 : n === 2 ? 220 : 260;
          c.items.forEach(([t, sub], j) => {
            body += box(x, 258 + j * (bh + 18), 460, bh, {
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
        body += text(80, 826, "Pattern: projects that lasted connect to the issuing registry; US peer-to-peer pilots traded certificates, not electricity.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What is running, what is in pilot, what scaled back", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "energy-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Energy Blockchain Projects"',
      alt: "Three failure modes of energy blockchain projects: a second registry that nobody recognizes, data the ledger cannot verify, and a market the law does not allow",
      svg: () => {
        const cards = [
          [
            "A second registry",
            [
              ["What happens", "A token trades while its certificate stays live in the registry, so one unit is claimed twice."],
              ["Example", "Retired Verra credits turned into tokens; Verra stopped it in May 2022.", C.red],
              ["Prevention", "Registry consent, locked certificates, write-back.", C.green],
            ],
          ],
          [
            "Data the ledger cannot verify",
            [
              ["What happens", "A wrong meter reading or inflated baseline becomes permanent and looks authoritative."],
              ["Example", "A ledger records what it is told; it measures nothing itself.", C.red],
              ["Prevention", "Revenue-grade or registry data, signed at source, reconciled.", C.green],
            ],
          ],
          [
            "A market the law bars",
            [
              ["What happens", "Neighbours sell power directly where only utilities or licensed suppliers may."],
              ["Example", "Brooklyn Microgrid needed a state sandbox and traded attributes only.", C.red],
              ["Prevention", "Map state law first; trade certificates or bill credits.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 235, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in energy blockchain projects", body });
      },
    },
    // 4 ─ Certificate flow
    {
      file: "rec-token-lock-trade-retire-flow.webp",
      placement: 'H2 "How a Tokenized Certificate Moves, Step by Step"',
      alt: "Seven steps of a tokenized renewable energy certificate: issued by the tracking system, locked in a marketplace account, mirrored by a token, bought through a payment provider, ownership written back to the registry, retired in the buyer's name, and checked by the buyer and auditor",
      svg: () =>
        frame({
          kicker: K,
          title: "How a tokenized certificate moves",
          subtitle: "The registry stays authoritative. The ledger mirrors a locked certificate and records each change.",
          body: timeline(
            [
              { kicker: "REGISTRY", title: "Issued", sub: "From meter data, with a serial number" },
              { kicker: "LOCK", title: "Moved and locked", sub: "Held in a marketplace account" },
              { kicker: "TOKEN", title: "Mirrored", sub: "Same serial number and attributes" },
              { kicker: "TRADE", title: "Bought", sub: "Payment provider; ledger records it", accent: true },
              { kicker: "WRITE-BACK", title: "Registry updated", sub: "New owner recorded or held" },
              { kicker: "RETIRE", title: "Claim made", sub: "Token burned; retired in buyer's name" },
              { kicker: "CHECK", title: "Auditor verifies", sub: "Registry and ledger records match" },
            ],
            { y: 330, cardH: 190 },
          ) + text(80, 640, "Without a lock in the registry, a token and its certificate can be claimed twice.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "energy-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Energy blockchain reference architecture: what goes on-chain and what stays off-chain for certificates and credits, generation data, trading, participants, claims and DER aggregation",
      svg: () => {
        const rows = [
          ["Certificates", "Token ID, serial range, lock status, owner, retirement", "Issuance and the authoritative registry record"],
          ["Generation data", "Hashes or signed summaries by interval", "Raw meter data, SCADA, settlement data"],
          ["Trading", "Orders, matched trades, transfer records", "Pricing, credit checks, invoices, payments"],
          ["Participants", "Account addresses with roles", "Company identity, KYC records, contracts"],
          ["Claims", "Retirement beneficiary, period and purpose", "Emissions inventories, disclosure reports"],
          ["DER aggregation", "Enrolment and settlement summaries", "Customer data, device telemetry, dispatch"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO CUSTOMER DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · REGISTRY AND YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what several parties must check. The registry and customer data stay off-chain.",
          body,
        });
      },
    },
    // 6 ─ Regulation dates
    {
      file: "energy-blockchain-us-rules-and-registry-dates.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "US rules and registry changes for energy attribute projects by date: FERC Order 2222 in 2020, Verra stops tokens based on retired credits in 2022, PJM-GATS hourly certificates in 2023, Section 45V final rules in 2025, Texas RPS mandate retired and CFTC carbon guidance withdrawn in 2025, first Article 6.4 credits in 2026, PJM full DER aggregation model in 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules and registry changes, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "SEP 2020", title: "FERC Order 2222", sub: "DER aggregations in wholesale markets" },
              { kicker: "MAY 2022", title: "Verra", sub: "No tokens based on retired credits" },
              { kicker: "MAR 2023", title: "PJM-GATS", sub: "Hourly, time-stamped certificates" },
              { kicker: "JAN 2025", title: "Section 45V rules", sub: "Hourly matching from 2030", accent: true },
              { kicker: "SEP 2025", title: "Texas and CFTC", sub: "RPS mandate retired; carbon guidance withdrawn" },
              { kicker: "FEB 2026", title: "Article 6.4", sub: "First UN mechanism credits approved" },
              { kicker: "FEB 2028", title: "PJM", sub: "Full DER aggregation model" },
            ],
            { y: 330, cardH: 190 },
          ) + text(80, 640, "Peer-to-peer power sales stay a state question: 13 states and DC have residential retail choice.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "energy-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The METER Delivery Method"',
      alt: "Five-stage energy blockchain delivery: market and obligations map; evidence and fit assessment; trust architecture; engineering and integration; review, parallel run and release",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Market and obligations", sub: "Market and Obligations Register" },
              { kicker: "WEEKS 2–5", title: "Evidence and fit", sub: "Data Trust Assessment, with a no-go option" },
              { kicker: "WEEKS 4–8", title: "Trust architecture", sub: "Solution Architecture and Registry Integration Plan" },
              { kicker: "WEEKS 8–24", title: "Engineering", sub: "Tested release and registry reconciliation", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Review and release", sub: "Audit Report, parallel run, Launch Runbook" },
            ],
            { y: 320, cardH: 185 },
          ) + text(80, 620, "Each stage can end with a written decision not to continue. Launch follows a parallel run reconciled against the registry.", { size: 18, fill: C.muted, maxWidth: 1440 }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-energy.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for energy: REC trading, carbon credits and peer-to-peer trading with the issuing registry kept authoritative",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Energy", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "RECs · Carbon credits · P2P trading", { size: 22, fill: C.muted });
        ["Generators", "Utilities", "Buyers"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Buyers and auditors", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "Registries and meters", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
