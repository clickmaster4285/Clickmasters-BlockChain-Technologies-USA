import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Logistics";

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
  slug: "blockchain-development-logistics",
  contentDir: "blockchain-development-logistics-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-logistics-freight-document-architecture.webp",
      placement: "Hero",
      alt: "Logistics blockchain stack: shippers, brokers, carriers, banks and payers on top; a shared ledger of document fingerprints, eBL control records, carrier checks, shipment events and invoice status; an integration layer for TMS, EDI, ELD, eBL platforms and freight audit; and each company's own systems holding rates, contracts and driver data",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for logistics", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "One checkable record of freight documents,\ncarrier checks, events and charges, with\nrates kept in each company's systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Electronic bills of lading", "Carrier vetting", "Freight audit and payment", "Shipment events"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Shippers, brokers, carriers, banks", sub: "Check documents, carriers, events, invoices", kicker: "WHO CHECKS THE RECORD" },
            { title: "Shared ledger", sub: "Fingerprints, eBL control, checks, statuses", kicker: "ON-CHAIN · NO RATES OR DRIVER DATA", accent: true },
            { title: "Integration", sub: "TMS, EDI, ELD, eBL platforms, freight audit", kicker: "INTEGRATION" },
            { title: "Company systems", sub: "Rates, contracts, full documents, driver records", kicker: "MASTER RECORDS · OFF-CHAIN" },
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
      file: "logistics-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Logistics Blockchain Programs"',
      alt: "Logistics blockchain programs by status in December 2026: the DCSA eBL interoperability annex and CargoX with Egypt's cargo filing operating; TradeLens, ShipChain, Contour and Marco Polo closed; what lasted had a party that could require participation and used shared standards",
      svg: () => {
        const cols = [
          {
            label: "OPERATING",
            col: C.green,
            items: [
              ["DCSA eBL interoperability", "Five approved platforms connected, June 2026"],
              ["CargoX and Egypt's ACI", "Mandatory sea-freight filing since 2021"],
              ["Walmart Canada invoicing", "Reported live; current status unconfirmed"],
            ],
          },
          {
            label: "CLOSED",
            col: C.red,
            items: [
              ["TradeLens", "Closed early 2023; rivals would not join"],
              ["ShipChain", "SEC token settlement, Dec 2020"],
              ["Contour, Marco Polo", "Trade finance networks shut in 2023"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Someone can require it", "A large shipper or a customs authority"],
              ["Shared standards", "DCSA and EDI, not one company's network"],
              ["No token sale", "Funded by the users of the network"],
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
        body += text(80, 826, "Status checked 3 December 2026 from carrier, regulator and trade press sources cited on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Logistics blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "logistics-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Logistics Blockchain Projects"',
      alt: "Three failure modes of logistics blockchain projects: a token that is not a legal document of title, carrier data copied on-chain that goes stale, and a network that trading partners never join",
      svg: () => {
        const cards = [
          [
            "A token that is not a legal document",
            [
              ["What happens", "A bill of lading is issued as a token."],
              ["Result", "No law or rulebook gives it title effect.", C.red],
              ["Prevention", "Approved platforms, DCSA standard, rulebooks.", C.green],
            ],
          ],
          [
            "Copying carrier data, not checking it",
            [
              ["What happens", "FMCSA records are mirrored on-chain."],
              ["Result", "Stale data and driver privacy risk.", C.red],
              ["Prevention", "Record each check and its source; re-check.", C.green],
            ],
          ],
          [
            "A network nobody else joins",
            [
              ["What happens", "Rivals are asked to share their data."],
              ["Result", "Too few partners; the network closes.", C.red],
              ["Prevention", "A mandate, shared standards, existing tools.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in logistics blockchain projects", body });
      },
    },
    // 4 ─ Truckload flow
    {
      file: "truckload-tender-to-payment-flow.webp",
      placement: 'H2 "How a Truckload Moves from Tender to Payment"',
      alt: "Seven steps of a brokered truckload: vet the carrier against FMCSA data; tender and sign the rate confirmation; sign the electronic bill of lading at pickup; track milestones and condition; sign proof of delivery; audit the invoice against the rate and events; pay on terms, quick pay or factoring",
      svg: () =>
        frame({
          kicker: K,
          title: "How a truckload moves from tender to payment",
          subtitle: "The weak points are carrier identity and capturing the pickup record at the dock.",
          body:
            timeline(
              [
                { kicker: "BROKER", title: "Vet carrier", sub: "FMCSA check, time and source" },
                { kicker: "BROKER · CARRIER", title: "Tender", sub: "Signed rate confirmation" },
                { kicker: "DOCK", title: "Pick up", sub: "eBOL, seal, piece count" },
                { kicker: "ELD · LOGGERS", title: "Track", sub: "Milestones, condition, exceptions" },
                { kicker: "RECEIVER", title: "Deliver", sub: "Signed POD, exceptions" },
                { kicker: "AUDIT", title: "Audit", sub: "Invoice vs rate and events", accent: true },
                { kicker: "PAYER", title: "Pay", sub: "Terms, quick pay or factoring" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Rates and driver data stay in each company's systems. The ledger holds fingerprints, checks, events and statuses.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "logistics-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Logistics blockchain reference architecture: what goes on-chain and what stays off-chain for parties and carriers, documents, shipment events, condition, charges and invoices, and payments",
      svg: () => {
        const rows = [
          ["Parties, carriers", "USDOT, SCAC, LEI; check results and source", "Driver data, Clearinghouse, MVRs, contracts"],
          ["Documents", "Fingerprints; eBL control and transfers", "Full documents with each party or platform"],
          ["Shipment events", "Milestones, handover times, exceptions", "Continuous GPS traces, telematics"],
          ["Condition", "Excursions, summaries, logger signatures", "Raw sensor readings"],
          ["Charges, invoices", "Rate fingerprints, approvals, status", "Rates in clear, pricing, bank details"],
          ["Payments", "Instruction references; stablecoin if used", "Bank details, factoring terms, tax data"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO RATES OR DRIVER DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · EACH COMPANY'S SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 1 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger holds what partners must agree on. Rates and driver records stay private.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "logistics-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting logistics blockchain projects by date: UK Electronic Trade Documents Act in September 2023, FMC detention and demurrage billing rule in May 2024, de minimis suspension in August 2025, FMCSA broker financial security in January 2026, the Motus registration system in May 2026, the GENIUS Act effective by January 2027 and de minimis repeal in July 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "Rules that shape freight records, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "SEP 2023", title: "UK ETDA", sub: "Electronic trade documents" },
                { kicker: "MAY 2024", title: "FMC billing", sub: "Detention and demurrage" },
                { kicker: "AUG 2025", title: "De minimis", sub: "Suspended for all countries" },
                { kicker: "JAN 2026", title: "FMCSA", sub: "$75,000 broker security", accent: true },
                { kicker: "MAY 2026", title: "Motus", sub: "Registration identity checks" },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Stablecoin rules in effect" },
                { kicker: "JUL 2027", title: "De minimis", sub: "Repealed by statute" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "None of these rules requires a blockchain. They set the documents, checks, invoices and payments a design must support.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "logistics-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The LANES Delivery Method"',
      alt: "Five-stage logistics blockchain delivery: lay out lanes and documents; assess fit and architecture; network build; exercise a pilot; scale and support",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Lay out lanes", sub: "Lane and Document Map" },
                { kicker: "WEEKS 2–7", title: "Assess fit", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–24 WEEKS", title: "Network build", sub: "Tested release and integration test report", accent: true },
                { kicker: "8–16 WEEKS", title: "Exercise a pilot", sub: "Review report, parallel invoice run" },
                { kicker: "ONGOING", title: "Scale and support", sub: "Operations Runbook, dispute reports" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Pilots are measured on disputes and days to payment.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-logistics.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for logistics: electronic bills of lading, carrier vetting, freight audit and payment and shipment events, with rates and driver data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Logistics", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Documents · Carriers · Payments", { size: 22, fill: C.muted });
        ["Shippers", "Brokers", "Carriers"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Banks and payers", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "TMS and EDI", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
