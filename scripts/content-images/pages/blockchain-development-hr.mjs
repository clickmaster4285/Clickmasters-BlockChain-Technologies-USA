import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for HR and Workforce";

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
  slug: "blockchain-development-hr",
  contentDir: "blockchain-development-hr-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-hr-verification-payout-architecture.webp",
      placement: "Hero",
      alt: "HR blockchain stack: employers, staffing firms and screening providers on top; signed work, education and licence credentials held by workers; an optional ledger holding issuer registries, consent fingerprints and stablecoin payouts; and HR, payroll and screening systems holding worker data",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for HR and workforce", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Checkable work records, identity-bound\ncredentials and contractor payouts, with\nworker data kept in HR systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Work history checks", "Candidate identity", "Contractor payouts", "Portable records"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Employers, staffing, screening", sub: "Check credentials, identity, consents", kicker: "WHO VERIFIES" },
            { title: "Signed credentials", sub: "Work history, degrees, licences", kicker: "HELD BY THE WORKER" },
            { title: "Ledger (optional)", sub: "Issuer registry, consent hashes, payouts", kicker: "ON-CHAIN · NO WORKER DATA", accent: true },
            { title: "HR, payroll, screening", sub: "Reports, ID checks, tax forms, bank data", kicker: "RECORDS · OFF-CHAIN" },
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
      file: "hr-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Workforce Credential and Payroll Programs"',
      alt: "Workforce credential and payroll programs by status in December 2026: The Work Number and LinkedIn verification operating without blockchain; Velocity Network and the HR Open LER-RS standard for portable records; Deel stablecoin payouts and Visa USDC settlement operating; what lasted sits inside existing tools and regulated platforms",
      svg: () => {
        const cols = [
          {
            label: "VERIFICATION",
            col: C.green,
            items: [
              ["The Work Number", "Central FCRA database; no blockchain"],
              ["LinkedIn verification", "100M+ verified members by Dec 2025"],
              ["Velocity Network", "W3C credentials; no 2026 news found"],
            ],
          },
          {
            label: "PAYOUTS AND STANDARDS",
            col: C.amber,
            items: [
              ["Deel stablecoin payouts", "Inside a payroll platform, from 2026"],
              ["Visa USDC settlement", "Card settlement from Dec 2025"],
              ["HR Open LER-RS", "Portable work and learning records"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["Inside existing tools", "Networks, screening, HR platforms"],
              ["Open standards", "W3C credentials, not a new chain"],
              ["Regulated payouts", "Stablecoins as an option in payroll"],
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
        body += text(80, 826, "Status checked 3 December 2026. Platform figures are company-reported.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Workforce credential and payroll programs", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "hr-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in HR Blockchain Projects"',
      alt: "Three failure modes of HR blockchain projects: verifying the document but not the person, paying wages in a form the law does not allow, and running background checks outside the Fair Credit Reporting Act",
      svg: () => {
        const cards = [
          [
            "Verifying the document, not the person",
            [
              ["What happens", "A real credential, the wrong person."],
              ["Result", "Fake candidates pass the check.", C.red],
              ["Prevention", "Identity proofing bound to credentials.", C.green],
            ],
          ],
          [
            "Paying wages the law does not allow",
            [
              ["What happens", "Employees paid only in stablecoins."],
              ["Result", "Wage claims and tax exposure.", C.red],
              ["Prevention", "Dollars for employees; screened payouts.", C.green],
            ],
          ],
          [
            "A background check outside FCRA",
            [
              ["What happens", "Negative records written to a ledger."],
              ["Result", "No consent trail, no way to correct.", C.red],
              ["Prevention", "Reports off-chain; consents recorded.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in HR blockchain projects", body });
      },
    },
    // 4 ─ Hire flow
    {
      file: "verified-hire-to-first-payout-flow.webp",
      placement: 'H2 "How a Verified Hire Moves from Application to First Payout"',
      alt: "Seven steps of a verified hire: record FCRA consent; candidate shares credentials; verify signatures, issuers and status; confirm identity; screen through a consumer reporting agency; classify and onboard; pay employees in dollars and contractors by bank or screened stablecoin payout",
      svg: () =>
        frame({
          kicker: K,
          title: "How a verified hire moves to first payout",
          subtitle: "The weak points are confirming identity and classifying the worker correctly.",
          body:
            timeline(
              [
                { kicker: "CANDIDATE", title: "Consent", sub: "FCRA disclosure, authorization" },
                { kicker: "CANDIDATE", title: "Share", sub: "Credentials from a wallet" },
                { kicker: "EMPLOYER", title: "Verify", sub: "Signature, issuer, status" },
                { kicker: "EMPLOYER", title: "Confirm identity", sub: "ID proofing, bound to credentials", accent: true },
                { kicker: "SCREENING FIRM", title: "Screen", sub: "FCRA steps if adverse" },
                { kicker: "HR", title: "Classify", sub: "Employee or contractor; I-9" },
                { kicker: "PAYROLL", title: "Pay", sub: "Dollars or screened payout" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Reports, ID documents and tax data stay in HR and screening systems. A ledger holds consents, check results and payouts.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "hr-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "HR blockchain reference architecture: what goes on-chain and what stays off-chain for issuers, credentials, checks and consents, identity, payouts and work records",
      svg: () => {
        const rows = [
          ["Issuers", "Identifiers, public keys, trust registry", "Accreditation and licensing evidence"],
          ["Credentials", "Nothing about the worker; status lists", "Signed credentials held by the worker"],
          ["Checks, consents", "Fingerprints of consents and results", "Consent forms, background reports"],
          ["Identity", "Nothing", "ID images, biometrics, liveness results"],
          ["Payouts", "Stablecoin transfers; references", "Bank details, tax forms, screening"],
          ["Work records", "Nothing about the worker", "Employment records in the HRIS"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN (IF USED) · NO WORKER DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · HR AND SCREENING SYSTEMS", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 2 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "Worker data must be correctable and deletable, so it never goes on a ledger.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "hr-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules affecting HR blockchain projects by date: OFAC virtual currency guidance in October 2021, remote I-9 document examination from August 2023, the GENIUS Act in July 2025, the $2,000 Form 1099-NEC threshold from 2026, EEOC rescission of its conviction-records guidance in October 2026, and the Department of Labor contractor rule and GENIUS Act effective in January 2027",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules, by date",
          subtitle: "Current to 3 December 2026. Not legal or tax advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "OCT 2021", title: "OFAC", sub: "Virtual currency guidance" },
                { kicker: "AUG 2023", title: "Form I-9", sub: "Remote examination" },
                { kicker: "JUL 2025", title: "GENIUS Act", sub: "Signed into law" },
                { kicker: "2026", title: "1099-NEC", sub: "$2,000 threshold" },
                { kicker: "OCT 2026", title: "EEOC", sub: "2012 guidance rescinded" },
                { kicker: "JAN 2027", title: "DOL rule", sub: "Contractor test", accent: true },
                { kicker: "JAN 2027", title: "GENIUS Act", sub: "Takes effect" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "FCRA and federal wage-payment rules apply throughout. None of these rules requires a blockchain.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "hr-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The HIRED Delivery Method"',
      alt: "Five-stage HR blockchain delivery: hiring and payment map; inspect fit and architecture; realize the build; evaluate in a pilot; deploy and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Hiring and payment map", sub: "Checks, consents, payouts, rules" },
                { kicker: "WEEKS 2–7", title: "Inspect fit", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–20 WEEKS", title: "Realize the build", sub: "Tested release and integration test report", accent: true },
                { kicker: "8–12 WEEKS", title: "Evaluate in a pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Deploy and maintain", sub: "Runbook, quarterly compliance review" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Pilots are measured on time to verify and payout cost.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-hr.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for HR: verifiable work history and credentials, candidate identity checks, stablecoin contractor payouts and portable records, with worker data kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for HR", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Verification · Payroll · Work Records", { size: 22, fill: C.muted });
        ["Employers", "Workers", "Screeners"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Employers", titleSize: 18 },
            { title: "Signed credentials", titleSize: 18, accent: true },
            { title: "HR and payroll", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
