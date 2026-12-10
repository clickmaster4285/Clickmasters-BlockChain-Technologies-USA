import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Winston-Salem, North Carolina";

export default {
  slug: "blockchain-development-company-winston-salem",
  contentDir: "blockchain-development-company-winston-salem-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-winston-salem-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Winston-Salem-area hospitals, biorepositories, research labs and life sciences companies, delivered remotely by a US engineering firm with no local office that is not a CRO, IRB, biorepository or validation firm: one shared, tamper-evident record per research specimen linking the consent form version and choices the participant signed, the collection, every aliquot and derivative, each hand-off, each use checked against consent and any withdrawal; names, medical records and results stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per research specimen", { size: 37, weight: 700 });
        body += text(80, 282, "from signed consent to last aliquot", { size: 37, weight: 700, fill: C.amber });
        body += text(80, 340, "Consent recorded by the collecting site,\nhand-offs signed by each holder, every\nuse checked against the consent.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Consent", "Form version and choices"],
          ["Specimen, aliquots", "Parent links, custody"],
          ["Use or withdrawal", "Checked, then recorded"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Coded IDs, hashes,\ndates, scope flags\nand signer roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Names, record numbers, results, whether a use is allowed", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or regulatory advice · not a CRO, IRB, biorepository or validation firm", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "winston-salem-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Winston-Salem Economy",
      placement: 'H2 "Where Blockchain Fits in the Winston-Salem Economy"',
      alt: "Winston-Salem economy and where a shared research specimen record fits, from public data checked 10 December 2026: BLS counts 284.8 thousand nonfarm jobs in the Winston-Salem metro area in October 2026 (preliminary), 66.7 thousand of them in education and health services, the largest supersector; in 2025 Forsyth County's private hospitals had 25,208 jobs and a location quotient of 3.70, while scientific research and development services sat below the national share at 0.41; fits are collecting hospitals and clinics, biorepositories and core labs, and receiving labs and companies; banking, tobacco and apparel records stay off this design; a LIMS is better when one institution holds every specimen",
      svg: () => {
        let body = "";
        const stats = [
          ["284.8k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["66.7k", "education and health\nservices jobs (BLS, p)"],
          ["25,208", "private hospital jobs,\nForsyth County 2025"],
          ["3.70", "hospitals location\nquotient, Forsyth 2025"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Hospitals, clinics", "Consent and\ncollection"],
          ["Biorepositories", "Aliquots and\ncustody hand-offs"],
          ["Receiving labs", "Use, return or\ndestruction"],
          ["Banks, tobacco", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one institution holds every specimen, receiving labs will not sign, or no consent limits travel.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Forsyth County 2025 (R&D services LQ 0.41). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A hospital economy: who holds each specimen", body });
      },
    },
    // 3 ─ Specimen flow
    {
      file: "research-specimen-record-consent-to-aliquot-winston-salem.webp",
      heading: "One Specimen, One Record From Signed Consent to Last Aliquot",
      placement: 'H2 "One Specimen, One Record From Signed Consent to Last Aliquot"',
      alt: "How one shared record follows a research specimen in six steps: the collecting site records a coded participant ID, the signed form's fingerprint, the IRB-approved version and the choices it offered, including refusals of broad consent; the specimen is collected and recorded; the biorepository records receipt and every aliquot and derivative with a link to its parent; a release request is checked against the consent choices for each aliquot and a mismatch goes to a person; a withdrawal or re-consent lists every affected aliquot and its holder, who records the disposition; and the chain is exported for an IRB, sponsor, auditor or inspector, with IRB records kept at least three years after the research; names and results stay off the ledger, and the ledger does not decide whether a use is allowed",
      svg: () => {
        let body = "";
        const steps = [
          ["Consent", "Version, choices,\nrefusals"],
          ["Collected", "Specimen ID,\ntime, collector"],
          ["Divided", "Aliquots linked\nto the parent"],
          ["Released", "Use checked\nagainst consent"],
          ["Withdrawn", "Every holder\nrecords action"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 3 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Coded IDs, form and record hashes,\nscope flags, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Names, record numbers, diagnoses,\nsigned forms and results", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Step 6 exports one specimen's chain; IRB records kept at least 3 years after the research (45 CFR 46.115). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One research specimen, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "winston-salem-specimen-record-blockchain-rules-2026.webp",
      heading: "Federal and North Carolina Rules That Shape the Design",
      placement: 'H2 "Federal and North Carolina Rules That Shape the Design"',
      alt: "Federal and North Carolina rules that shape a blockchain design for research specimen records, checked 10 December 2026: the Common Rule, 45 CFR part 46, asks consent forms to state future use, commercial and genome sequencing choices for identifiable biospecimens and bars an IRB from waiving consent after a refused broad consent; FDA's rules in 21 CFR parts 50, 56 and 312 require signed, IRB-approved consent and keep records for set periods; 21 CFR part 11 asks for time-stamped audit trails that do not obscure earlier entries, a design input only, with validation left to your quality team; North Carolina's G.S. 75-65 requires breach notice without unreasonable delay; not legal or regulatory advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Common Rule (45 CFR part 46)", "Biospecimen choices in consent; refused broad consent not waivable", "Choices checked on release"],
          ["FDA consent, IRB, investigator rules", "Signed IRB-approved consent; IRB 3 yrs, investigator 2 yrs", "Consent before any event"],
          ["21 CFR part 11 (design input)", "Time-stamped audit trails; changes never obscure entries", "Validation stays with you"],
          ["NC G.S. 75-65; NC Money Transmitters", "Breach notice to people and the AG; virtual currency", "No identifiers, no money"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR (current to 8 Dec 2026), NC DOJ, the NC Commissioner of Banks and UNC SOG. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and North Carolina rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-winston-salem.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Winston-Salem blockchain development company: remote, US-wide engineering for shared research specimen records from signed consent to last aliquot, for hospitals, biorepositories and research labs",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Winston-Salem Research", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared research specimen records, built remotely", { size: 22, fill: C.muted });
        ["Consent versions", "Aliquot custody", "Use checks", "Withdrawals", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
