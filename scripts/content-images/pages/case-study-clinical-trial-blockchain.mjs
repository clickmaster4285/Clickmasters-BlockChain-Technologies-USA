import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Clinical trial data integrity";

export default {
  slug: "case-studies",
  contentDir: "case-study-clinical-trial-blockchain-seo",
  images: [
    {
      file: "clinical-part11-requirements-map.webp",
      placement: 'H2 "What 21 CFR Part 11 Requires of an Audit Trail"',
      alt: "21 CFR Part 11 controls mapped to the system: section 11.10(e) secure time-stamped audit trail written by the system to a shared ledger, changes that do not obscure earlier entries, 11.10(a) validation, 11.10(d) and (g) access and authority checks, 11.50 signature name, time and meaning, and 11.70 signatures linked to the record version",
      svg: () => {
        const rows = [
          ["§ 11.10(e)", "Secure, computer-generated, time-stamped audit trail", "System writes every create, change and delete to a three-party ledger"],
          ["§ 11.10(e)", "Changes must not obscure earlier entries", "Corrections are new entries that point to the original"],
          ["§ 11.10(a)", "Validated system", "Validation package executed before go-live"],
          ["§ 11.10(d), (g)", "Access and authority checks", "Per-organization certificates; role checked on every transaction"],
          ["§ 11.50 · § 11.70", "Signature name, time, meaning; linked to record", "Signature event carries the fingerprint of the version signed"],
        ];
        let body = text(80, 215, "Part 11 requirement", { size: 17, weight: 700, fill: C.muted, ls: 1 });
        body += text(930, 215, "How the system meets it", { size: 17, weight: 700, fill: C.muted, ls: 1 });
        rows.forEach(([cite, req, how], i) => {
          const y = 240 + i * 112;
          body += box(80, y, 760, 96, { title: req, sub: cite, align: "left", titleSize: 21, subSize: 17, pad: 24, accent: i === 0 });
          body += arrow(846, y + 48, 924, y + 48);
          body += box(930, y, 590, 96, { title: how, align: "left", titleSize: 19, pad: 24, stroke: C.green });
        });
        return frame({ kicker: K, title: "Part 11 audit-trail controls, mapped", body });
      },
    },
    {
      file: "clinical-part11-admin-vs-ledger.webp",
      placement: 'H2 "Why the Database Audit Log Failed"',
      alt: "Before and after: in the old database the administrator account could edit or delete audit log rows, which FDA cited; in the new design the CRO, the sponsor and an independent auditor each hold a hash-chained copy of the audit history, so an edit at one node no longer matches the other two",
      svg: () => {
        let body = pill(80, 200, "BEFORE: DATABASE AUDIT LOG", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 200, "AFTER: THREE-PARTY LEDGER", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        body += box(80, 270, 680, 150, { title: "Clinical database + audit log table", sub: "One system, one copy of the audit history", align: "left", titleSize: 22, subSize: 19, pad: 28 });
        body += box(80, 470, 680, 150, { title: "Database administrator", sub: "Can edit or delete audit log rows: append-only by policy, not in practice", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.red });
        body += arrow(420, 464, 420, 426, { color: C.red });
        body += text(80, 680, "FDA inspection finding: audit trail alterable", { size: 20, weight: 600, fill: C.red });
        const nodes = [["CRO", "Peer + copy"], ["Sponsor", "Peer + copy"], ["Independent auditor", "Peer + copy"]];
        nodes.forEach(([t, s], i) => {
          body += box(840 + i * 233, 270, 213, 150, { title: t, sub: s, titleSize: 21, subSize: 17, accent: i === 2 });
        });
        body += box(840, 470, 680, 150, { title: "Same hash-chained audit history on all three", sub: "An edit at one node no longer matches the other two; corrections are new entries", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.green });
        body += text(840, 680, "Finding resolved; no single account can rewrite history", { size: 20, weight: 600, fill: C.green });
        body += arrow(770, 445, 830, 445);
        return frame({ kicker: K, title: "Why the old audit log failed, and what replaced it", body });
      },
    },
    {
      file: "clinical-part11-audit-event-flow.webp",
      placement: 'H2 "The Solution: A Three-Party Audit Ledger"',
      alt: "Audit event flow: a user enters, changes or queries data in the clinical database; the system creates an audit event with record ID, user, action, timestamp, reason and a SHA-256 hash of the record version; the CRO, sponsor and independent auditor all endorse it; it is added to each ledger copy, while patient data stays off the ledger",
      svg: () => {
        const steps = [
          ["1 · Data action", "Entry, change or data query in the clinical database"],
          ["2 · Audit event", "Record ID, user, action, time, reason + SHA-256 of the record version"],
          ["3 · Endorse", "CRO, sponsor and independent auditor all sign"],
          ["4 · Commit", "Appended to every copy of the ledger"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 370;
          body += box(x, 240, 330, 210, { title: t, sub: s, titleSize: 25, subSize: 19, accent: i === 3 });
          if (i < 3) body += arrow(x + 336, 345, x + 364, 345);
        });
        body += box(80, 540, 680, 170, { title: "Stays off the ledger", sub: "Clinical data and patient information remain in the CRO's database, under its existing privacy controls.", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.blue });
        body += box(840, 540, 680, 170, { title: "Proving a record is unchanged", sub: "Recompute the record's hash from the database and compare it with the ledger entry.", align: "left", titleSize: 22, subSize: 19, pad: 28, stroke: C.green });
        return frame({ kicker: K, title: "How an audit event reaches the ledger", body });
      },
    },
  ],
};
