import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Government";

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
  slug: "blockchain-development-government",
  contentDir: "blockchain-development-government-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-government-records-audit-architecture.webp",
      placement: "Hero",
      alt: "Government blockchain stack: auditors, inspectors general, courts and the public on top; a permissioned ledger of record fingerprints, signed decisions and credential trust lists; an integration layer for procurement, case management, recorder, motor vehicle and election systems; and agency systems holding the records under their retention schedules",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for government", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Tamper-evident records, audit trails and\ncredential trust lists, with the records\nkept in agency systems and schedules.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Public records integrity", "Procurement audit trails", "Benefits integrity", "Credentials and elections"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Auditors, IGs, courts, the public", sub: "Check that records match what was signed", kicker: "WHO CHECKS THE RECORD" },
            { title: "Permissioned ledger", sub: "Fingerprints, signed decisions, trust lists", kicker: "ON-CHAIN · NO PERSONAL DATA", accent: true },
            { title: "Integration", sub: "Procurement, case, recorder, DMV, election systems", kicker: "INTEGRATION" },
            { title: "Agency systems", sub: "Records under retention schedules and FOIA", kicker: "RECORDS · OFF-CHAIN" },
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
      file: "government-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Government Blockchain Programs"',
      alt: "Government blockchain programs by status in December 2026: Wyoming's stable token operating and Bergen County deed records under way; California DMV titles and DHS credential pilots without a confirmed rollout; Cook County, GSA FASt Lane and West Virginia's Voatz voting app not adopted or dropped",
      svg: () => {
        const cols = [
          {
            label: "OPERATING OR UNDER WAY",
            col: C.green,
            items: [
              ["Wyoming stable token", "State-issued, launched August 2025"],
              ["Bergen County, NJ deeds", "Agreement May 2025; no results yet"],
              ["DHS credential pilots", "Moved to W3C credentials; no rollout"],
            ],
          },
          {
            label: "NOT ADOPTED OR DROPPED",
            col: C.red,
            items: [
              ["Cook County recorder", "2017 report: digitize records first"],
              ["GSA FASt Lane", "2017 prototype; no production"],
              ["West Virginia, Voatz", "Mobile voting dropped for 2020"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["A narrow job", "Anchor records that are already clean"],
              ["A law written for it", "Wyoming's stable token statute"],
              ["Not for voting", "Custody and audit records only"],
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
        body += text(80, 826, "Status checked 3 December 2026 from agency, GAO and press sources cited on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Government blockchain programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "government-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Government Blockchain Projects"',
      alt: "Three failure modes of government blockchain projects: publishing information the law keeps confidential, writing records the law later requires the agency to change or destroy, and pilots that never reach production",
      svg: () => {
        const cards = [
          [
            "Publishing what the law keeps confidential",
            [
              ["What happens", "Bids or case data go on a ledger."],
              ["Result", "A disclosure that cannot be recalled.", C.red],
              ["Prevention", "Fingerprints only; release as law allows.", C.green],
            ],
          ],
          [
            "A record the law requires you to change",
            [
              ["What happens", "Records are written immutably."],
              ["Result", "Retention, expungement rules broken.", C.red],
              ["Prevention", "Records stay in scheduled systems.", C.green],
            ],
          ],
          [
            "A pilot that never reaches production",
            [
              ["What happens", "No authorization, budget or clean data."],
              ["Result", "The pilot ends, as GAO found.", C.red],
              ["Prevention", "Plan authorization and operations first.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in government blockchain projects", body });
      },
    },
    // 4 ─ Procurement flow
    {
      file: "procurement-audit-trail-flow.webp",
      placement: 'H2 "How a Procurement Audit Trail Works, Step by Step"',
      alt: "Seven steps of a procurement audit trail: publish the solicitation; receive bids with signed receipts; record opening and evaluation steps; sign the award; publish what the law allows after award; record contract changes and payments; audit or protest review",
      svg: () =>
        frame({
          kicker: K,
          title: "How a procurement audit trail works",
          subtitle: "Bid contents stay confidential until award. The ledger holds signed fingerprints and times.",
          body:
            timeline(
              [
                { kicker: "AGENCY", title: "Publish", sub: "Solicitation fingerprint" },
                { kicker: "E-PROCUREMENT", title: "Receive bids", sub: "Signed receipt and time" },
                { kicker: "EVALUATORS", title: "Evaluate", sub: "Signed score fingerprints" },
                { kicker: "OFFICER", title: "Award", sub: "Signed decision", accent: true },
                { kicker: "AFTER AWARD", title: "Publish", sub: "Release what law allows" },
                { kicker: "CONTRACT", title: "Manage", sub: "Changes and payments" },
                { kicker: "IG · AUDIT", title: "Audit", sub: "Check records vs trail" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "A ledger proves the trail was not edited. It does not stop a dishonest score from being recorded.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "government-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Government blockchain reference architecture: what goes on-chain and what stays off-chain for records, procurement, benefits, credentials, land records and elections",
      svg: () => {
        const rows = [
          ["Records", "Fingerprints, type, office, time", "Records under retention schedules"],
          ["Procurement", "Signed fingerprints of bids, scores, award", "Bid contents, evaluation files"],
          ["Benefits", "Signed check results, decision references", "Applicant identity, income, case data"],
          ["Credentials", "Issuer keys, trust lists, revocation", "Holder identity, photos, usage"],
          ["Land records", "Fingerprints of documents and index", "Recorded documents, official index"],
          ["Elections", "Custody, equipment and audit logs", "Ballots, voter records, poll books"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO PERSONAL DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · AGENCY SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger proves records are unchanged. The records stay where law and schedules can govern them.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "government-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules and standards affecting government blockchain projects by date: EAC voting guidelines 2.0 in February 2021, the TSA mobile driver's licence rule in October 2024, REAL ID enforcement in May 2025, NIST SP 800-63-4 in July 2025, CJIS Security Policy 6.1 in June 2026, FedRAMP consolidated rules mandatory in January 2027 and ADA Title II web accessibility from April 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "Rules and standards, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with counsel and authorizing officials.",
          body:
            timeline(
              [
                { kicker: "FEB 2021", title: "VVSG 2.0", sub: "Voting system guidelines" },
                { kicker: "OCT 2024", title: "TSA rule", sub: "Mobile driver's licences" },
                { kicker: "MAY 2025", title: "REAL ID", sub: "Enforcement begins" },
                { kicker: "JUL 2025", title: "NIST 800-63-4", sub: "Digital identity" },
                { kicker: "JUN 2026", title: "CJIS 6.1", sub: "Security policy" },
                { kicker: "JAN 2027", title: "FedRAMP", sub: "2026 rules mandatory", accent: true },
                { kicker: "APR 2027", title: "ADA Title II", sub: "Web accessibility" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "None of these rules requires a blockchain. They set the security, identity, records and access duties a design must meet.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "government-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The CIVIC Delivery Method"',
      alt: "Five-stage government blockchain delivery: catalogue records and obligations; inspect fit and architecture; validate controls and build; introduce a pilot; carry on and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–4", title: "Catalogue records", sub: "Records and Obligations Map" },
                { kicker: "WEEKS 3–10", title: "Inspect fit", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "12–28 WEEKS", title: "Validate and build", sub: "Tested release, control and accessibility reports", accent: true },
                { kicker: "8–16 WEEKS", title: "Introduce a pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Carry on", sub: "Operations Runbook, annual review" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Procurement and authorization time is planned separately.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-government.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for government: tamper-evident public records, procurement and benefits audit trails, credential trust lists and election custody logs, with personal data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Government", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Records · Credentials · Audits", { size: 22, fill: C.muted });
        ["Agencies", "Auditors", "The public"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Auditors and courts", titleSize: 18 },
            { title: "Permissioned ledger", titleSize: 18, accent: true },
            { title: "Agency systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
