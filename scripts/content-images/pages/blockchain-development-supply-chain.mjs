import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Supply Chain";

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
  slug: "blockchain-development-supply-chain",
  contentDir: "blockchain-development-supply-chain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-supply-chain-traceability-architecture.webp",
      placement: "Hero",
      alt: "Supply chain traceability stack: partner systems, EPCIS integration layer, shared ledger of event fingerprints, brand owner, regulators and customers",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for supply chain", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared, tamper-evident record of origin,\ncustody and compliance events that suppliers,\nplants and brand owners can all check.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["FSMA 204 records", "DSCSA verification", "UFLPA evidence", "Anti-counterfeiting"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 250, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 230 });
        });
        body += stack(
          [
            { title: "Regulators, customers and customs", sub: "FDA requests, recall queries, CBP detentions", kicker: "WHO ASKS" },
            { title: "Brand owner and manufacturers", sub: "Traceability plan, recall scoping, product passports", kicker: "OWNERS", accent: true },
            { title: "Shared ledger", sub: "Event fingerprints, lot links, certificate status", kicker: "ON-CHAIN" },
            { title: "Integration layer", sub: "GS1 EPCIS 2.0 events, APIs, supplier portal", kicker: "INTEGRATION" },
            { title: "Partner systems", sub: "Supplier ERP, WMS and MES, scanners, data loggers", kicker: "EXISTING SYSTEMS" },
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
    // 2 ─ Running vs transferred vs shut down
    {
      file: "supply-chain-blockchain-networks-running-and-shut-down.webp",
      placement: 'H2 "Where Supply Chain Blockchain Runs Today, and What Shut Down"',
      alt: "Supply chain blockchain networks by status: Walmart food traceability and Tracr running, MediLedger verification moved to NABP, TradeLens shut down",
      svg: () => {
        const cols = [
          {
            label: "RUNNING",
            col: C.green,
            items: [
              ["Walmart food traceability", "IBM Food Trust on Hyperledger Fabric; 2018 pilot traced mangoes in 2.2 seconds instead of about 7 days"],
              ["Tracr (diamonds)", "More than 5 million rough diamonds registered at source; GIA agreed a 30% stake in May 2026"],
            ],
          },
          {
            label: "CHANGED HANDS",
            col: C.amber,
            items: [
              ["MediLedger verification", "Product checks for DSCSA saleable returns between manufacturers and wholesalers"],
              ["Now run by NABP", "Acquired from Chronicled in June 2023; part of the Pulse DSCSA platform"],
            ],
          },
          {
            label: "SHUT DOWN",
            col: C.red,
            items: [
              ["TradeLens (Maersk and IBM)", "Shipping events and documents shared by more than 300 members"],
              ["Closed: not commercially viable", "Closure announced Nov 2022; planned offline by the end of March 2023"],
            ],
          },
        ];
        let body = "";
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += pill(x, 205, c.label, { size: 15, color: c.col, fill: "rgba(255,255,255,0.03)", w: 460, ls: 2 });
          c.items.forEach(([t, sub], j) => {
            body += box(x, 268 + j * 250, 460, 230, {
              title: t,
              sub,
              align: "left",
              titleSize: 22,
              subSize: 18,
              pad: 26,
              stroke: c.col === C.amber ? C.stroke : c.col,
            });
          });
        });
        body += text(80, 808, "Pattern: networks last when one party with a clear reason to pay sets the data rules; rival-owned platforms struggle.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What is running, what changed hands, what shut down", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "supply-chain-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Supply Chain Blockchain Projects"',
      alt: "Three failure modes of supply chain blockchain projects: a network owned by one competitor, bad data recorded permanently, and building to a moved deadline",
      svg: () => {
        const cards = [
          [
            "A network one competitor owns",
            [
              ["What happens", "Rivals are asked to share operating data on a platform one of them controls, and full industry participation never arrives."],
              ["Example", "TradeLens closed in 2023 despite more than 300 members.", C.red],
              ["Prevention", "Neutral governance, written cost and exit rules, and data in open standards.", C.green],
            ],
          ],
          [
            "Bad data, recorded permanently",
            [
              ["What happens", "A ledger proves a record has not changed. It does not prove it was true when written."],
              ["Example", "A mislabelled lot or misplaced sensor is preserved as faithfully as good data.", C.red],
              ["Prevention", "Signed device readings, validation at capture, physical checks and correction events.", C.green],
            ],
          ],
          [
            "Building to a deadline that moved",
            [
              ["What happens", "A ledger is rushed for a compliance date, but partners are not ready to send data."],
              ["Example", "FSMA 204 moved from January 2026; enforcement cannot start before 20 July 2028.", C.red],
              ["Prevention", "Start from the record the rule asks for. Neither FSMA 204 nor DSCSA requires blockchain.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 215, 460, 600, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in supply chain blockchain projects", body });
      },
    },
    // 4 ─ On-chain vs off-chain
    {
      file: "supply-chain-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Supply chain blockchain reference architecture: what goes on-chain and what stays off-chain for products, events, documents, partners, sensors and integration",
      svg: () => {
        const rows = [
          ["Product identity", "Lot or serial identifiers, hashed where needed", "Master data, bills of materials, formulations"],
          ["Events", "Event fingerprint, time, recording party, custody change", "Full event payloads, quantities and prices"],
          ["Documents", "Document hash, issuer signature, valid or revoked status", "PDFs, audit reports, lab results"],
          ["Partners", "Organization identity, role and permissions", "Contracts, contacts, onboarding files"],
          ["Sensor data", "Signed summaries and excursion alerts", "Raw temperature and location readings"],
          ["Integration", "An event for every state change", "ERP, WMS and MES records, regulatory reports"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · SHARED FACTS", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · COMMERCIAL DATA AND SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 1 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Partners share fingerprints, not prices or volumes. Personal data never goes on an immutable ledger.",
          body,
        });
      },
    },
    // 5 ─ Platform choice
    {
      file: "supply-chain-blockchain-platform-choice.webp",
      placement: 'H2 "Choosing a Platform: Permissioned, Public Anchoring or No Ledger"',
      alt: "Supply chain platform options compared: permissioned ledgers, public anchoring and a shared database with no blockchain, with good fit and watch-outs",
      svg: () => {
        const cols = [
          {
            k: "PERMISSIONED",
            t: "Known partners only",
            secs: [
              ["Examples", "Hyperledger Fabric, Hyperledger Besu in permissioned mode"],
              ["Good fit", "Consortia sharing confidential commercial data through channels or private collections", C.green],
              ["Watch-outs", "Partners must agree who runs and pays for nodes", C.red],
            ],
          },
          {
            k: "PUBLIC ANCHORING",
            t: "Outsiders can verify",
            secs: [
              ["Examples", "Hedera Consensus Service, Ethereum layer 2 networks"],
              ["Good fit", "Timestamped fingerprints that consumers, customs or auditors check without joining", C.green],
              ["Watch-outs", "Never post raw data; check governance, sequencer and upgrade controls", C.red],
            ],
          },
          {
            k: "NO LEDGER",
            t: "Shared database",
            secs: [
              ["Examples", "Central database with a signed audit log, or an existing EPCIS exchange"],
              ["Good fit", "One trusted operator, or an industry network that already meets the rule", C.green],
              ["Watch-outs", "Partners must trust the operator; usually cheaper and faster", C.red],
            ],
          },
        ];
        let body = arrow(300, 205, 1300, 205, { both: true, sw: 2.2, color: C.muted });
        body += text(80, 211, "More privacy", { size: 16, fill: C.muted });
        body += text(1520, 211, "Less to run", { size: 16, fill: C.muted, anchor: "end" });
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          let s = rect(x, 245, 460, 500, { r: 18, stroke: i === 0 ? C.amber : C.stroke, sw: i === 0 ? 2 : 1.5, filter: i === 0 ? "glow" : undefined });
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
        return frame({ kicker: K, title: "Permissioned, public anchoring or no ledger", body });
      },
    },
    // 6 ─ Regulatory dates
    {
      file: "supply-chain-traceability-regulation-dates-us-eu.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Supply chain traceability rule dates: UFLPA 2022, DSCSA 2023 and 2025, EUDR December 2026, EU battery passport 2027, DSCSA small dispensers 2027, FSMA 204 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "Traceability rules and the dates that matter",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "21 JUN 2022", title: "UFLPA", sub: "Forced-labor presumption at the US border" },
              { kicker: "27 NOV 2023", title: "DSCSA", sub: "Enhanced package-level tracing begins" },
              { kicker: "27 NOV 2025", title: "DSCSA", sub: "Last exemptions end for larger partners" },
              { kicker: "30 DEC 2026", title: "EUDR", sub: "Large and medium operators", accent: true },
              { kicker: "18 FEB 2027", title: "EU battery passport", sub: "EV, light-transport and industrial batteries" },
              { kicker: "27 NOV 2027", title: "DSCSA", sub: "Small dispenser exemption ends" },
              { kicker: "20 JUL 2028", title: "FSMA 204", sub: "Earliest FDA enforcement date" },
            ],
            { y: 400, cardH: 215 },
          ),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "supply-chain-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The TRACE Delivery Method"',
      alt: "Five-stage supply chain blockchain delivery: trading partners and rules, records design and fit, architecture and governance, connect and build, evaluate and expand",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "Trading partners and rules", sub: "Partner and Obligation Register" },
              { kicker: "WEEKS 2–5", title: "Records design and fit", sub: "Data Agreement and Fit Assessment, with a no-go option" },
              { kicker: "WEEKS 4–8", title: "Architecture and governance", sub: "Solution Architecture and Network Governance Rulebook" },
              { kicker: "WEEKS 8–20", title: "Connect and build", sub: "Tested release, Integration Test Report, Supplier Onboarding Kit", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Evaluate and expand", sub: "Audit Report, Mock Recall Report, Production Runbook" },
            ],
            { y: 400, cardH: 215 },
          ),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-supply-chain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for supply chain: traceability, provenance and compliance records for manufacturers, pharma and food",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Supply Chain", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Traceability · Provenance · Compliance", { size: 22, fill: C.muted });
        ["Manufacturing", "Pharma", "Food"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Brand owner", titleSize: 18, accent: true },
            { title: "Shared ledger", titleSize: 18 },
            { title: "Supplier systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
