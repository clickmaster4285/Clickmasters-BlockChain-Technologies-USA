import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Healthcare";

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
  slug: "blockchain-development-healthcare",
  contentDir: "blockchain-development-healthcare-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-healthcare-consent-audit-architecture.webp",
      placement: "Hero",
      alt: "Healthcare blockchain stack: EHR, trial and claims systems hold PHI, an integration layer sends events, and a permissioned ledger shares consent, access and integrity records",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for healthcare", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "A shared record of consent, access and\nrecord integrity between organizations,\nwith patient data kept in your own systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Consent registry", "Access audit trail", "Trial record integrity", "Credential status"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 250, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 230 });
        });
        body += stack(
          [
            { title: "Members, auditors and regulators", sub: "Hospitals, payers, sponsors, HIEs, inspectors", kicker: "WHO CHECKS" },
            { title: "Permissioned ledger", sub: "Consent states, access event fingerprints, record versions", kicker: "ON-CHAIN · NO PHI", accent: true },
            { title: "Integration layer", sub: "FHIR R4 APIs, HL7 v2 interface engine, X12, event gateway", kicker: "INTEGRATION" },
            { title: "Systems that hold PHI", sub: "EHR, master patient index, EDC, claims and document stores", kicker: "OFF-CHAIN · YOUR SYSTEMS" },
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
    // 2 ─ Running vs pivoted vs closed
    {
      file: "healthcare-blockchain-networks-running-pivoted-closed.webp",
      placement: 'H2 "Where Healthcare Blockchain Runs Today, and What Stalled"',
      alt: "Healthcare blockchain networks by status: MediLedger and Avaneer Health running, Synaptic quiet, ProCredEx and Hashed Health pivoted, Akiri closed",
      svg: () => {
        const cols = [
          {
            label: "RUNNING",
            col: C.green,
            items: [
              ["MediLedger (Chronicled)", "Contracts and chargebacks between drug makers, wholesalers and purchasing groups"],
              ["Avaneer Health", "Payer and provider coverage data; Coverage Direct launched May 2024"],
            ],
          },
          {
            label: "QUIET OR PIVOTED",
            col: C.amber,
            items: [
              ["Synaptic Health Alliance", "Provider directory pilot from 2018; no public updates found since 2022"],
              ["ProCredEx and Hashed Health", "Credentials exchange now serves medical transport; studio no longer leads with blockchain"],
            ],
          },
          {
            label: "CLOSED",
            col: C.red,
            items: [
              ["Akiri", "Health data network spun out of the AMA-backed Health2047 in 2018"],
              ["Offline", "Website taken down; domain listed for sale by April 2023"],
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
        body += text(80, 808, "Pattern: networks that attach to a cost members already pay for keep running; general data-sharing networks stall.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1240,
        });
        return frame({ kicker: K, title: "What is running, what went quiet, what closed", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "healthcare-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Healthcare Blockchain Projects"',
      alt: "Three failure modes of healthcare blockchain projects: PHI or guessable hashes on the ledger, a network no one pays to run, and treating a ledger as interoperability or compliance",
      svg: () => {
        const cards = [
          [
            "PHI on the ledger",
            [
              ["What happens", "Every node holds PHI, it cannot be disposed of, and plain hashes of small values can be guessed."],
              ["Effect", "Each node operator becomes a business associate and a leak cannot be contained.", C.red],
              ["Prevention", "PHI stays in your systems; pseudonymous IDs and keyed fingerprints only.", C.green],
            ],
          ],
          [
            "A network no one pays to run",
            [
              ["What happens", "A consortium launches with credible partners, then the pilot money runs out."],
              ["Examples", "Synaptic went quiet; ProCredEx and Hashed Health pivoted; Akiri closed.", C.red],
              ["Prevention", "Agree funding, cost sharing and member exit rules before the build.", C.green],
            ],
          ],
          [
            "Ledger mistaken for compliance",
            [
              ["What happens", "A ledger is sold as interoperability or as meeting FDA Part 11 on its own."],
              ["Effect", "Validation, signatures, procedures and data mapping are left out of scope.", C.red],
              ["Prevention", "Use FHIR, USCDI and TEFCA for data; map each control to a component.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 225, 460, 560, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in healthcare blockchain projects", body });
      },
    },
    // 4 ─ On-chain vs off-chain
    {
      file: "healthcare-blockchain-on-chain-vs-off-chain-phi.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Healthcare blockchain reference architecture: what goes on-chain and what stays off-chain for identity, consent, clinical records, access events, trial records and integration",
      svg: () => {
        const rows = [
          ["Identity", "Member roles; network-specific pseudonymous patient ID", "Names, birth dates, record numbers, SSNs"],
          ["Consent", "Consent ID, scope codes, purpose, status, version", "Signed consent forms, Part 2 documents"],
          ["Clinical records", "Record locator and keyed fingerprint of each version", "FHIR resources, documents and images"],
          ["Access events", "Batch fingerprint, organization, purpose, time", "Full access logs with user detail"],
          ["Trial records", "Fingerprints of protocol, analysis plan and data changes", "Case report form data and source documents"],
          ["Integration", "An event for every agreed state change", "EHR, claims and practice management records"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PHI", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · PHI IN YOUR SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 1 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger shares consent, access and integrity facts. Protected health information never goes on it.",
          body,
        });
      },
    },
    // 5 ─ Platform choice
    {
      file: "healthcare-blockchain-platform-choice.webp",
      placement: 'H2 "Choosing a Platform: Permissioned, Public Anchoring or No Ledger"',
      alt: "Healthcare platform options compared: a permissioned ledger, public anchoring of fingerprints and no ledger, with good fit and watch-outs for each",
      svg: () => {
        const cols = [
          {
            k: "PERMISSIONED",
            t: "Named members only",
            secs: [
              ["Examples", "Hyperledger Fabric; Hyperledger Besu in permissioned mode"],
              ["Good fit", "Consent registries, access audit and trial networks among known organizations", C.green],
              ["Watch-outs", "Members must agree who runs and pays for nodes", C.red],
            ],
          },
          {
            k: "PUBLIC ANCHORING",
            t: "Anyone can verify",
            secs: [
              ["Examples", "Fingerprints posted to a public network"],
              ["Good fit", "Proving a trial protocol or document existed on a given date", C.green],
              ["Watch-outs", "Never post PHI or guessable hashes; entries are permanent and public", C.red],
            ],
          },
          {
            k: "NO LEDGER",
            t: "Database or existing exchange",
            secs: [
              ["Examples", "Database with a signed audit log; HIE or TEFCA connection"],
              ["Good fit", "One trusted operator, or an exchange that already covers the need", C.green],
              ["Watch-outs", "Members must trust the operator; usually cheaper and faster", C.red],
            ],
          },
        ];
        let body = arrow(300, 205, 1300, 205, { both: true, sw: 2.2, color: C.muted });
        body += text(80, 211, "More control", { size: 16, fill: C.muted });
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
      file: "healthcare-data-regulation-dates-hipaa-tefca-cms.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "US health data rule dates: information blocking penalties 2023, TEFCA live 2023, Washington health data law 2024, Part 2 compliance 2026, CMS prior authorization APIs 2027, HIPAA access rule 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "Health data rules and the dates that matter",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body: timeline(
            [
              { kicker: "1 SEP 2023", title: "Information blocking", sub: "Penalties up to $1M per violation for developers and networks" },
              { kicker: "12 DEC 2023", title: "TEFCA", sub: "Nationwide exchange goes live with five QHINs" },
              { kicker: "31 MAR 2024", title: "Washington law", sub: "My Health My Data Act applies to most businesses" },
              { kicker: "16 FEB 2026", title: "42 CFR Part 2", sub: "Compliance date for the 2024 final rule", accent: true },
              { kicker: "1 JAN 2027", title: "CMS prior auth", sub: "Prior Authorization API required for impacted payers" },
              { kicker: "19 JUL 2027", title: "HIPAA Privacy Rule", sub: "Access requests answered within 15 days" },
              { kicker: "JUL 2027 TARGET", title: "HIPAA Security Rule", sub: "Proposed update; not final" },
            ],
            { y: 400, cardH: 215 },
          ),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "healthcare-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The PULSE Delivery Method"',
      alt: "Five-stage healthcare blockchain delivery: PHI boundary and obligations, use-case fit, ledger architecture and governance, systems integration and build, evaluate and go live",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your teams can review",
          body: timeline(
            [
              { kicker: "WEEKS 1–3", title: "PHI boundary and obligations", sub: "Data Boundary Map and Obligation Register" },
              { kicker: "WEEKS 2–5", title: "Use-case fit", sub: "Fit Assessment, with a written no-go option" },
              { kicker: "WEEKS 4–8", title: "Architecture and governance", sub: "Solution Architecture and Governance Rulebook" },
              { kicker: "WEEKS 8–20", title: "Integration and build", sub: "Tested release, Integration Test Report, validation documents", accent: true },
              { kicker: "FINAL 4–6 WEEKS", title: "Evaluate and go live", sub: "Audit Report, Privacy Review, Production Runbook" },
            ],
            { y: 400, cardH: 215 },
          ),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-healthcare.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for healthcare: consent, access audit and clinical trial records with PHI kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Healthcare", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Consent · Access audit · Trial records", { size: 22, fill: C.muted });
        ["Health systems", "Payers", "Research"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Members and auditors", titleSize: 18 },
            { title: "Ledger: no PHI", titleSize: 18, accent: true },
            { title: "Systems holding PHI", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
