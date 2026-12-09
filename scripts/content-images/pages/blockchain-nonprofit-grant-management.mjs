import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Grant Management";

export default {
  slug: "blockchain-nonprofit-grant-management",
  contentDir: "blockchain-nonprofit-grant-management-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-grant-management-shared-record.webp",
      placement: "Hero",
      alt: "Blockchain grant management for foundations and nonprofits: one shared, tamper-evident grant record that the funder, the grantee and their auditors can all check, holding tranches approved by a program officer and released by a separate finance signer, restricted funds tracked from award to release, reports to each funder generated from the same record, and an audit trail of signed entries and corrections; documents stay in your own systems and only their hashes go on the ledger",
      svg: () => {
        let body = "";
        body += text(80, 236, "One grant record", { size: 50, weight: 700 });
        body += text(80, 296, "funders can check", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Tranches released against evidence, restricted\nfunds tracked to release, funder reports and an\naudit trail for foundations and nonprofits.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Tranches", "Officer approves,\nfinance releases,\nunused funds return"],
          ["Restricted funds", "Each dollar tagged\nfrom award to\nrelease"],
          ["Funder reports", "Many reports from\none signed record"],
          ["Audit trail", "Hashes on-chain,\ndocuments stay in\nyour systems"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 650, "Your counsel and auditors decide; the system applies it", { size: 18, fill: C.muted });
        body += text(720, 686, "Rules checked 9 Dec 2026 · not legal or accounting advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Tranche flow
    {
      file: "grant-tranche-release-against-evidence.webp",
      heading: "Tranches Released Against Evidence",
      placement: 'H2 "Tranches Released Against Evidence"',
      alt: "Grant tranches released against evidence in five steps: award, where the signed agreement's hash, the tranche schedule and the grantee's account go into the record; evidence, where the grantee submits a report, invoices or a milestone and only their hashes go on the ledger; approval by the program officer against that evidence hash; release by a separate finance signer, by bank payment or on-chain transfer; and return of unreleased funds to the grantor if the grant ends early. Federal funds are advanced no faster than they are needed, so each tranche is funded when approved",
      svg: () => {
        let body = "";
        const steps = [
          ["Award", "Agreement hash,\ntranche schedule,\ngrantee account"],
          ["Evidence", "Report, invoices\nor milestone;\nhashes on-chain"],
          ["Approve", "Program officer\nsigns against\nthe evidence"],
          ["Release", "Separate finance\nsigner pays: bank\nor on-chain"],
          ["Return", "Grant ends early:\nunreleased funds\nback to grantor"],
        ];
        const w = 260, gap = 35;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 2 || i === 3 });
          if (i < 4) body += arrow(x + w + 4, y + 110, x + w + gap - 4, y + 110);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Two people, two keys: the officer approves, finance releases.", { size: 19, weight: 600 });
        body += text(110, 690, "Federal awards: advances timed to immediate cash needs (2 CFR 200.305), so fund each tranche when approved.", { size: 18, fill: C.muted });
        body += text(110, 726, "Agreements, invoices and reports stay in your grants system; the ledger keeps their fingerprints.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Each tranche: evidence, approval, release", body });
      },
    },
    // 3 ─ Restricted funds states
    {
      file: "restricted-grant-funds-award-to-release.webp",
      heading: "Restricted Funds From Award to Release",
      placement: 'H2 "Restricted Funds From Award to Release"',
      alt: "Restricted grant funds from award to release in four states: promised and conditional, where a barrier such as a match, milestone or report must be met and the funder keeps a right of return, so it is not yet revenue; received and restricted, held as net assets with donor restrictions with the purpose or time limit recorded; spent on purpose, where each expense meeting the restriction is linked to the grant with its approver; and released, where the amount moves to net assets without donor restrictions with the date and the expenses that satisfied it. Expenses that would overspend a restriction are refused, and accountants decide how each agreement is classified",
      svg: () => {
        let body = "";
        const steps = [
          ["Promised, conditional", "Barrier + right of\nreturn; not yet\nrevenue"],
          ["Received, restricted", "With donor\nrestrictions:\npurpose or time"],
          ["Spent on purpose", "Expense linked to\nthe grant, with\nits approver"],
          ["Released", "To without donor\nrestrictions, with\ndate + expenses"],
        ];
        const w = 320, gap = 53;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 290;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 230, { title: t, sub: s, titleSize: 22, subSize: 19, top: true, accent: i === 1 });
          if (i < 3) body += arrow(x + w + 5, y + 115, x + w + gap - 5, y + 115);
        });
        body += text(80, 600, "ASU 2018-08: a condition needs a barrier and a right of return or release.", { size: 19, weight: 600 });
        body += text(80, 640, "ASU 2016-14: net assets with and without donor restrictions.", { size: 18, fill: C.muted });
        body += text(80, 680, "The register refuses expenses that would overspend a restriction.", { size: 18, fill: C.muted });
        body += text(80, 720, "Your accountants classify each agreement; the record keeps who decided and when.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Following a restricted grant to release", body });
      },
    },
    // 4 ─ Reporting
    {
      file: "grant-reporting-audit-trail-one-record.webp",
      heading: "Reporting to Funders and the Audit Trail",
      placement: 'H2 "Reporting to Funders and the Audit Trail"',
      alt: "One grant record, many reports: awards, tranches, expenses and restriction releases are recorded once and signed by whoever approved them; from that record come each funder's report, with every funder seeing only its own grants, the auditor's view including federal expenditure per fiscal year against the $1,000,000 Single Audit threshold, Form 990 Schedule I recipient and purpose lines, and private foundation expenditure responsibility reports; documents stay in your systems with only hashes on the ledger, no beneficiary data goes on-chain, and wrong entries are reversed by new signed entries with a reason",
      svg: () => {
        let body = "";
        body += rect(80, 230, 560, 420, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(110, 280, "One signed record", { size: 26, weight: 700, fill: C.amber });
        ["Awards and agreement hashes", "Tranches approved and released", "Expenses linked to grants", "Restriction releases", "Corrections with a reason"].forEach((l, i) => {
          body += text(110, 340 + i * 56, "• " + l, { size: 20 });
        });
        const outs = [
          ["Funder A report", "Only its own grants"],
          ["Funder B report", "Its own form and schedule"],
          ["Auditor view", "Federal spend per year\nvs $1,000,000 threshold"],
          ["Form 990 Schedule I", "Recipient, EIN, amount,\nspecific purpose"],
        ];
        outs.forEach(([t, s], i) => {
          const y = 200 + i * 118;
          body += box(900, y, 620, 100, { title: t, sub: s, titleSize: 21, subSize: 17 });
          body += arrow(645, 440, 895, y + 50, { dash: "6 5" });
        });
        body += text(80, 720, "Hashes on the ledger, documents in your systems, no beneficiary data on-chain.", { size: 19, weight: 600 });
        body += text(80, 756, "Records kept three years from the final financial report (2 CFR 200.334).", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One record, many reports", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-nonprofit-grant-management.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain grant management for nonprofits: tranches, restricted funds, funder reports and audit trails",
      svg: () => {
        let body = text(80, 220, "Blockchain Grant", { size: 54, weight: 700 });
        body += text(80, 286, "Management", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Tranches, restricted funds and audit trails for nonprofits", { size: 22, fill: C.muted });
        ["Tranches", "Restricted funds", "Funder reports", "Audit trail", "2 CFR 200 rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
