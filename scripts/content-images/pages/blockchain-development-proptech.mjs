import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for PropTech";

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
  slug: "blockchain-development-proptech",
  contentDir: "blockchain-development-proptech-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-proptech-lease-building-data-architecture.webp",
      placement: "Hero",
      alt: "PropTech blockchain stack: landlords, tenants, lenders, appraisers, insurers and regulators on top; a shared ledger of lease, payment, deposit, inspection and building performance fingerprints; an integration layer for property management, payments, screening, benchmarking and building systems; and each party's systems holding tenant and property data",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for proptech", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 368, "Lease, rent, deposit and building records\nchecked by every party, with tenant data\nkept in property systems.", {
          size: 20,
          fill: C.muted,
          lh: 29,
        });
        ["Leases and rent", "Deposits", "Tenant history", "Building data"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Landlords, tenants, lenders, insurers", sub: "Check leases, deposits, reports, performance", kicker: "WHO CHECKS THE RECORD" },
            { title: "Shared ledger", sub: "Lease, payment, deposit, report fingerprints", kicker: "ON-CHAIN · NO TENANT DATA", accent: true },
            { title: "Integration", sub: "PMS, payments, screening, benchmarking, BMS", kicker: "INTEGRATION" },
            { title: "Property and tenant systems", sub: "Leases, payments, screening, meter data", kicker: "RECORDS · OFF-CHAIN" },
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
      file: "proptech-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to PropTech Blockchain Programs"',
      alt: "PropTech programs by status in December 2026: Rentberry, ShelterZoom and Roofstock onChain stalled or unconfirmed and RealT in liquidation; Fannie Mae and Freddie Mac rent reporting and ENERGY STAR Portfolio Manager operating without blockchain",
      svg: () => {
        const cols = [
          {
            label: "STALLED OR UNCONFIRMED",
            col: C.red,
            items: [
              ["Rentberry", "2018 token sale; blockchain leases not delivered"],
              ["ShelterZoom", "2017–2019 tools; no recent activity"],
              ["RealT", "Tokenized rentals in liquidation, July 2026"],
            ],
          },
          {
            label: "OPERATING · NO BLOCKCHAIN",
            col: C.green,
            items: [
              ["Rent reporting", "Fannie Mae and Freddie Mac programs"],
              ["Portfolio Manager", "Benchmarking tool; moved to DOE 2026"],
              ["Lesson", "Ledgers add a checkable layer on top"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Systems landlords use", "PMS, payments, screening, benchmarking"],
              ["Rules built in", "State law, FCRA, fair housing"],
              ["No token pitch", "Operations, not investment"],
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
        body += text(80, 826, "Status checked 3 December 2026 from program, agency and press sources cited on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "PropTech programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "proptech-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in PropTech Blockchain Projects"',
      alt: "Three failure modes of proptech blockchain projects: code that breaks landlord-tenant law, tenant records outside the Fair Credit Reporting Act and fair housing law, and building data from devices nobody can trust",
      svg: () => {
        const cards = [
          [
            "Code that breaks landlord-tenant law",
            [
              ["What happens", "Fees, deposits, payment rules hard-coded."],
              ["Result", "Violations happen automatically.", C.red],
              ["Prevention", "Rules per state and city; staff override.", C.green],
            ],
          ],
          [
            "Tenant records outside FCRA",
            [
              ["What happens", "Rental history sold for screening."],
              ["Result", "No disputes, no corrections, liability.", C.red],
              ["Prevention", "Consent; licensed screening providers.", C.green],
            ],
          ],
          [
            "Building data nobody can trust",
            [
              ["What happens", "Cheap sensors write to the ledger."],
              ["Result", "Wrong readings, permanently recorded.", C.red],
              ["Prevention", "Utility data first; signed gateways.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in proptech blockchain projects", body });
      },
    },
    // 4 ─ Lease flow
    {
      file: "lease-application-to-deposit-return-flow.webp",
      placement: 'H2 "How a Lease Moves from Application to Deposit Return"',
      alt: "Seven steps of a lease: apply with consent; sign the lease electronically; move in with the deposit and condition report; pay rent with fees only within legal limits; record maintenance; move out with itemized deductions and the deposit returned on time; carry a signed rental history",
      svg: () =>
        frame({
          kicker: K,
          title: "How a lease moves from application to deposit return",
          subtitle: "The weak points are screening data and returning the deposit on time.",
          body:
            timeline(
              [
                { kicker: "APPLICANT", title: "Apply", sub: "Consent; FCRA screening" },
                { kicker: "BOTH", title: "Sign", sub: "Lease fingerprint, state rules" },
                { kicker: "MOVE-IN", title: "Deposit", sub: "Held by law; condition photos" },
                { kicker: "MONTHLY", title: "Pay rent", sub: "Any method; capped fees", accent: true },
                { kicker: "ONGOING", title: "Maintain", sub: "Work orders, inspections" },
                { kicker: "MOVE-OUT", title: "Return deposit", sub: "Itemized, on deadline" },
                { kicker: "TENANT", title: "Carry history", sub: "Signed payment record" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Tenant data stays in property and screening systems. The ledger holds fingerprints, statuses and consents.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "proptech-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "PropTech blockchain reference architecture: what goes on-chain and what stays off-chain for leases, payments, deposits, tenant history, property data and building performance",
      svg: () => {
        const rows = [
          ["Leases", "Lease fingerprints, rule references", "Lease documents, tenant identity"],
          ["Payments", "Status and references; stablecoin if used", "Bank and card details"],
          ["Deposits", "Status, deadline, report fingerprints", "Photos, deductions, accounts"],
          ["Tenant history", "Nothing about the tenant", "Credentials held by tenant; reports"],
          ["Property data", "Fingerprints of appraisals, inspections", "The reports themselves"],
          ["Performance", "Signed meter and verification records", "Interval data, device telemetry"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO TENANT DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · PROPERTY AND TENANT SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 2 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Tenant data must be correctable, so it stays in property and screening systems.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "proptech-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting proptech projects by date: California deposit cap in July 2024, NYC Local Law 97 first reports in 2025, the FCC Cyber Trust Mark in January 2025, CFPB screening guidance withdrawn in May 2025, Washington building performance deadline in June 2026, UAD 3.6 mandatory in November 2026 and the GENIUS Act in January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "JUL 2024", title: "California", sub: "One-month deposit cap" },
                { kicker: "JAN 2025", title: "Cyber Trust Mark", sub: "IoT labeling launched" },
                { kicker: "2025", title: "Local Law 97", sub: "First reports due" },
                { kicker: "MAY 2025", title: "CFPB", sub: "Screening opinions withdrawn" },
                { kicker: "JUN 2026", title: "Washington", sub: "Building performance" },
                { kicker: "NOV 2026", title: "UAD 3.6", sub: "Appraisal data mandatory", accent: true },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Stablecoin rules apply" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "FCRA, fair housing and state landlord-tenant law apply throughout. None of these rules requires a blockchain.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "proptech-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The LEASE Delivery Method"',
      alt: "Five-stage proptech blockchain delivery: lay out properties and rules; evaluate fit and architecture; assemble the build; start a pilot; extend and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Lay out properties", sub: "Property Data and Obligations Map" },
                { kicker: "WEEKS 2–7", title: "Evaluate fit", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–20 WEEKS", title: "Assemble the build", sub: "Tested release and integration test report", accent: true },
                { kicker: "8–16 WEEKS", title: "Start a pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Extend and maintain", sub: "Runbook, quarterly rules review" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. State rule sets are reviewed every quarter.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-proptech.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for proptech: lease and rent records, deposits, tenant-consented rental history and building data, with tenant data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for PropTech", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Leases · Tenants · Building Data", { size: 22, fill: C.muted });
        ["Landlords", "Tenants", "Lenders"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Lenders and insurers", titleSize: 18 },
            { title: "Shared ledger", titleSize: 18, accent: true },
            { title: "Property systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
