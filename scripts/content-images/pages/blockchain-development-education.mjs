import { C, frame, box, arrow, text, pill, rect, numCircle, stack, timeline } from "../lib.mjs";

const K = "Blockchain for Education";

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
  slug: "blockchain-development-education",
  contentDir: "blockchain-development-education-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-education-credential-issuance-architecture.webp",
      placement: "Hero",
      alt: "Education credential stack: employers, schools and licensing boards verify on top; signed credentials held by learners; an optional ledger holding issuer registry entries, status lists and batch fingerprints; and the institution's student information, learning and registrar systems holding the records",
      svg: () => {
        let body = "";
        body += text(80, 260, "Blockchain development", { size: 44, weight: 700 });
        body += text(80, 314, "for education", { size: 44, weight: 700, fill: C.amber });
        body += text(
          80,
          368,
          "Signed diplomas, transcripts and badges\nthat anyone can check, with student\nrecords kept in the institution's systems.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Digital diplomas", "Learner records", "Badges and CE credits", "Research records"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 290, 500 + Math.floor(i / 2) * 56, l, { size: 15, w: 270 });
        });
        body += stack(
          [
            { title: "Employers, schools, licensing boards", sub: "Check signature, issuer and status", kicker: "WHO VERIFIES" },
            { title: "Signed credentials", sub: "W3C VC 2.0, Open Badges 3.0, CLR 2.0", kicker: "HELD BY THE LEARNER" },
            { title: "Ledger (optional)", sub: "Issuer registry, status lists, batch fingerprints", kicker: "ON-CHAIN · NO STUDENT DATA", accent: true },
            { title: "Institution systems", sub: "Student information system, LMS, registrar", kicker: "SOURCE RECORDS · OFF-CHAIN" },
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
      file: "education-blockchain-programs-status-board.webp",
      placement: 'H2 "What Happened to Education Blockchain Programs"',
      alt: "Education credential programs by status in December 2026: MIT digital diplomas, Blockcerts and Hyland Credentials, Malta certificates and Singapore OpenCerts operating with public-chain anchoring; the Learner Credential Wallet transferred and frozen; European Digital Credentials for Learning operating with no blockchain",
      svg: () => {
        const cols = [
          {
            label: "OPERATING · ANCHORED",
            col: C.green,
            items: [
              ["MIT digital diplomas", "Opt-in Blockcerts diplomas since 2017"],
              ["Hyland Credentials", "Blockcerts v3 on W3C VCs; verifier updated Dec 2026"],
              ["Malta and OpenCerts", "National certificates; Bitcoin and Ethereum anchoring"],
            ],
          },
          {
            label: "NO BLOCKCHAIN · CHANGED",
            col: C.amber,
            items: [
              ["European Digital Credentials", "Sealed under eIDAS; no ledger needed"],
              ["Learner Credential Wallet", "Moved to OpenWallet in 2025; code freeze 2026"],
              ["Lesson", "Signed credentials work without a ledger"],
            ],
          },
          {
            label: "WHAT LASTED",
            col: C.blue,
            items: [
              ["An owner of the problem", "A registrar, ministry or government ran it"],
              ["No student data on-chain", "The ledger proves who issued, not what"],
              ["Plain verification", "A web page any employer can use"],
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
        body += text(80, 826, "Status checked 3 December 2026 from program, government and project sources cited on the page.", {
          size: 17,
          fill: C.muted,
          maxWidth: 1400,
        });
        return frame({ kicker: K, title: "Education credential programs: what is running", body });
      },
    },
    // 3 ─ Failure modes
    {
      file: "education-blockchain-project-failure-modes.webp",
      placement: 'H2 "Three Failure Modes in Education Blockchain Projects"',
      alt: "Three failure modes of education blockchain projects: a valid signature on a false credential, student data written where it cannot be deleted, and credentials that stop verifying when a vendor or network goes away",
      svg: () => {
        const cards = [
          [
            "A valid signature on a false credential",
            [
              ["What happens", "A diploma mill or stolen key signs."],
              ["Result", "The check passes; the credential is false.", C.red],
              ["Prevention", "Issuer registry, hardware keys, revocation.", C.green],
            ],
          ],
          [
            "Student data that cannot be deleted",
            [
              ["What happens", "Names or IDs hashed onto a ledger."],
              ["Result", "Guessable, and still personal data.", C.red],
              ["Prevention", "No student data on-chain, hashed or not.", C.green],
            ],
          ],
          [
            "Credentials that outlive the vendor",
            [
              ["What happens", "One portal, token or wallet project."],
              ["Result", "Diplomas stop verifying years later.", C.red],
              ["Prevention", "Open standards; keys the school controls.", C.green],
            ],
          ],
        ];
        let body = "";
        cards.forEach(([t, secs], i) => {
          body += sectionCard(80 + i * 490, 250, 460, 500, i + 1, t, secs);
        });
        return frame({ kicker: K, title: "Three failure modes in education blockchain projects", body });
      },
    },
    // 4 ─ Issue and verify flow
    {
      file: "digital-diploma-issue-and-verify-flow.webp",
      placement: 'H2 "How a Digital Diploma Is Issued and Verified"',
      alt: "Seven steps of a digital diploma: register the issuer and its keys; confirm conferral in the student information system; build and sign the credential; deliver it to the graduate; the graduate shares it; the verifier checks signature, issuer and status; the registrar corrects or revokes",
      svg: () =>
        frame({
          kicker: K,
          title: "How a digital diploma is issued and verified",
          subtitle: "The weak points are the issuer's identity and keeping revocation working for decades.",
          body:
            timeline(
              [
                { kicker: "ONCE", title: "Register issuer", sub: "Hardware keys, trusted registry" },
                { kicker: "REGISTRAR", title: "Confirm record", sub: "Conferral in the SIS" },
                { kicker: "ISSUANCE", title: "Build and sign", sub: "VC or Open Badge; batch anchor", accent: true },
                { kicker: "GRADUATE", title: "Deliver", sub: "Claim link into a wallet" },
                { kicker: "GRADUATE", title: "Share", sub: "Link or presentation" },
                { kicker: "VERIFIER", title: "Verify", sub: "Signature, issuer, status" },
                { kicker: "WHEN NEEDED", title: "Correct or revoke", sub: "Status list update, reissue" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "Student data stays in the credential and the institution's systems. A ledger, if used, proves who issued and when.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 5 ─ On-chain vs off-chain
    {
      file: "education-blockchain-on-chain-vs-off-chain-data.webp",
      placement: 'H2 "Reference Architecture: What Goes On-Chain and What Stays Off-Chain"',
      alt: "Education blockchain reference architecture: what goes on-chain and what stays off-chain for issuer identity, credentials, revocation, learner records, continuing education and research",
      svg: () => {
        const rows = [
          ["Issuer identity", "Issuer ID, public keys, registry entry", "Accreditation evidence, key custody records"],
          ["Credentials", "No student data; at most a batch fingerprint", "Signed credential held by the learner"],
          ["Revocation", "Status list or pointer to it", "Reasons, correction history"],
          ["Learner records", "Nothing", "Grades, transcripts, ID documents"],
          ["Continuing ed", "Provider registry, course IDs", "Names, completions, board reports"],
          ["Research", "Fingerprints and times", "Data, consent forms, IRB records"],
        ];
        let body = "";
        body += pill(360, 192, "ON-CHAIN · NO STUDENT DATA", { size: 14, w: 560, ls: 2 });
        body += pill(960, 192, "OFF-CHAIN · LEARNER AND INSTITUTION", { size: 14, w: 560, color: C.blue, fill: "rgba(96,165,250,0.1)", ls: 2 });
        rows.forEach(([layer, on, off], i) => {
          const y = 246 + i * 92;
          body += box(80, y, 260, 80, { title: layer, titleSize: 19, align: "left", pad: 20 });
          body += box(360, y, 560, 80, { sub: on, subSize: 17, align: "left", pad: 22, accent: i === 0 });
          body += box(960, y, 560, 80, { sub: off, subSize: 17, align: "left", pad: 22, stroke: "rgba(96,165,250,0.45)" });
        });
        return frame({
          kicker: K,
          title: "What goes on-chain and what stays off-chain",
          subtitle: "The ledger tells verifiers whom to trust. Student records never go on it, not even hashed.",
          body,
        });
      },
    },
    // 6 ─ Rules by date
    {
      file: "education-blockchain-us-rules-by-date.webp",
      placement: 'H2 "US Regulatory and Compliance Requirements"',
      alt: "Rules and standards affecting education credential projects by date: the America Invents Act first-to-file rule in March 2013, Open Badges 3.0 in May 2024, W3C Verifiable Credentials 2.0 in May 2025, the COPPA amended rule compliance date in April 2026, the EU Digital Identity Wallet deadline in December 2026, and ADA Title II web accessibility dates in April 2027 and April 2028",
      svg: () =>
        frame({
          kicker: K,
          title: "US rules and standards, by date",
          subtitle: "Current to 3 December 2026. Not legal advice; confirm with your counsel.",
          body:
            timeline(
              [
                { kicker: "MAR 2013", title: "Patents", sub: "First inventor to file" },
                { kicker: "MAY 2024", title: "Open Badges 3.0", sub: "Badges as W3C credentials" },
                { kicker: "MAY 2025", title: "W3C VC 2.0", sub: "With Bitstring Status List" },
                { kicker: "APR 2026", title: "COPPA rule", sub: "Amended rule compliance" },
                { kicker: "DEC 2026", title: "EU wallets", sub: "Can hold diplomas", accent: true },
                { kicker: "APR 2027", title: "ADA Title II", sub: "Larger public entities" },
                { kicker: "APR 2028", title: "ADA Title II", sub: "Smaller public entities" },
              ],
              { y: 420, cardH: 150 },
            ) +
            text(80, 710, "FERPA applies throughout. None of these rules requires a blockchain; they shape formats, privacy and accessibility.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 7 ─ Delivery method
    {
      file: "education-blockchain-five-stage-delivery-method.webp",
      placement: 'H2 "The ISSUE Delivery Method"',
      alt: "Five-stage education blockchain delivery: inventory credentials and obligations; select standards and architecture; sign and build; use in a pilot; expand and maintain",
      svg: () =>
        frame({
          kicker: K,
          title: "Five stages, each ending with a document your team can review",
          body:
            timeline(
              [
                { kicker: "WEEKS 1–3", title: "Inventory credentials", sub: "Credential and Obligations Map" },
                { kicker: "WEEKS 2–7", title: "Select standards", sub: "Fit and Architecture Assessment, with a no-build option" },
                { kicker: "8–20 WEEKS", title: "Sign and build", sub: "Tested release, accessibility and integration reports", accent: true },
                { kicker: "ONE TERM", title: "Use in a pilot", sub: "Review report and pilot results" },
                { kicker: "ONGOING", title: "Expand and maintain", sub: "Operations Runbook, annual review" },
              ],
              { y: 420, cardH: 170 },
            ) +
            text(80, 730, "Each stage can end with a written decision not to continue. Pilots are planned back from a graduation date.", {
              size: 18,
              fill: C.muted,
              maxWidth: 1440,
            }),
        }),
    },
    // 8 ─ OG
    {
      file: "og-blockchain-development-education.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain development for education: verifiable diplomas, learner records, badges and continuing education credits, with student records kept off-chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Education", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Credentials · Records · Research", { size: 22, fill: C.muted });
        ["Registrars", "Learners", "Verifiers"].forEach((l, i) => {
          body += box(80 + i * 220, 400, 200, 64, { title: l, titleSize: 18, accent: i === 0 });
        });
        body += stack(
          [
            { title: "Employers and boards", titleSize: 18 },
            { title: "Signed credentials", titleSize: 18, accent: true },
            { title: "Institution systems", titleSize: 18 },
          ],
          { x: 790, y: 150, w: 330, h: 84, gap: 30, both: true },
        );
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
