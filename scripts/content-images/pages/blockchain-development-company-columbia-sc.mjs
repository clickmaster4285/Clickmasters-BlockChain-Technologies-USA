import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Columbia, South Carolina";

export default {
  slug: "blockchain-development-company-columbia-sc",
  contentDir: "blockchain-development-company-columbia-sc-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-columbia-sc-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Columbia, South Carolina-area insurers, third-party administrators and self-funded plan sponsors, delivered remotely by a US engineering firm with no local office that is not an insurer, administrator, producer or law firm: one shared, tamper-evident record per administration account linking the written agreement, each premium received, each fiduciary account deposit and withdrawal with its permitted purpose, each claim batch the insurer or plan authorized, and the payment and remittance that settled it; member, claim and bank data stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per administrator", { size: 37, weight: 700 });
        body += text(80, 282, "from premium received to claim paid", { size: 37, weight: 700, fill: C.amber });
        body += text(80, 340, "Each movement signed by the administrator,\neach claim batch authorized by the insurer\nor plan, every payment matched.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Premium received", "Insurer, period, total"],
          ["Fiduciary account", "Purpose for every withdrawal"],
          ["Claim batch", "Authorized, paid, matched"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "References, hashes,\ntotals, purpose codes\nand signer roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Members, claims, bank details, whether a payment was proper", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or regulatory advice · not an insurer, administrator, producer or law firm", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "columbia-sc-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Columbia, SC Economy",
      placement: 'H2 "Where Blockchain Fits in the Columbia, SC Economy"',
      alt: "Columbia, South Carolina economy and where a shared administrator record fits, from public data checked 10 December 2026: BLS counts 443.1 thousand nonfarm jobs in the Columbia metro area in October 2026 (preliminary), 34.3 thousand of them in financial activities; in 2025 Richland County's insurance carriers had 13,342 jobs and a location quotient of 7.56, while Lexington County's sat below the national share at 0.45; fits are life and health insurers using outside administrators, third-party administrators and employers with self-funded plans; state agency, manufacturing and retail records stay off this design; the insurer's own systems are better when it administers its own business",
      svg: () => {
        let body = "";
        const stats = [
          ["443.1k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["34.3k", "financial activities\njobs, Oct 2026 (BLS, p)"],
          ["13,342", "insurance carrier jobs,\nRichland County 2025"],
          ["7.56", "insurance carriers\nlocation quotient 2025"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Insurers", "Agreement and\nclaim authorization"],
          ["Administrators", "Fiduciary account\nmovements, batches"],
          ["Plan sponsors", "Funding approval\nfor each batch"],
          ["Agencies, plants", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when the insurer administers its own business, the payer will not sign, or reconciliations already match.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Richland and Lexington 2025 (Lexington LQ 0.45). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "An insurance county: who holds the money and the authority", body });
      },
    },
    // 3 ─ Flow
    {
      file: "administrator-record-premium-to-claim-paid-columbia-sc.webp",
      heading: "One Account, One Record From Premium Received to Claim Paid",
      placement: 'H2 "One Account, One Record From Premium Received to Claim Paid"',
      alt: "How one shared record follows an administration account in six steps: the written agreement between the administrator and the insurer or plan sponsor is recorded as a fingerprint with its delegated functions; each premium received is recorded with its insurer or plan, period and total; each deposit to the fiduciary account is recorded with the bank reference and each insurer's share; each withdrawal carries one of the six purposes South Carolina law permits and a withdrawal without one is flagged; each claim batch is authorized by the insurer or funded by the plan sponsor before payment; and each payment trace number is matched to its remittance advice and batch, with agreements and books kept for the agreement's duration and five years after; member, claim and bank data stay off the ledger, and the ledger does not decide whether a payment was proper",
      svg: () => {
        let body = "";
        const steps = [
          ["Agreement", "Functions,\npurpose codes"],
          ["Premium in", "Insurer, period,\ntotal, receipt"],
          ["Deposited", "Bank reference,\neach insurer's share"],
          ["Withdrawn", "One of six\npermitted purposes"],
          ["Authorized", "Insurer or plan\nsigns the batch"],
          ["Paid", "Trace number\nmatched to 835"],
        ];
        const w = 212, gap = 33;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 16, top: true, accent: i === 4 });
          if (i < 5) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "References, totals, purpose codes,\nbatch hashes, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Members, claims, diagnoses,\nbank account numbers, agreements", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Any month exports as one chain; agreements and books kept for the agreement plus 5 years (S.C. Code 38-51-40, -60). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One administration account, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "columbia-sc-administrator-record-blockchain-rules-2026.webp",
      heading: "South Carolina and Federal Rules That Shape the Design",
      placement: 'H2 "South Carolina and Federal Rules That Shape the Design"',
      alt: "South Carolina and federal rules that shape a blockchain design for third-party administrator records, checked 10 December 2026: South Carolina Code Title 38 Chapter 51 licenses administrators, requires premiums to be held in a fiduciary capacity with six permitted withdrawals, bars paying claims from the fiduciary account and requires claims to be paid as the insurer authorizes, with records kept for the agreement plus five years; the Insurance Data Security Act, Chapter 99, lists audit trails that can reconstruct material financial transactions and keeps cybersecurity event records five years, a design input only; S.C. Code 39-1-90 requires breach notice without unreasonable delay; HIPAA business associate rules and the 835 remittance standard apply to group health plan work; the Uniform Money Services Act does not reach a record that moves no money; not legal or regulatory advice",
      svg: () => {
        let body = "";
        const rows = [
          ["S.C. Code 38-51 (administrators)", "Fiduciary account, six permitted withdrawals, insurer authority", "Purpose and authority"],
          ["S.C. Code 38-99 (data security)", "Audit trails to reconstruct transactions; events kept 5 years", "Design input only"],
          ["S.C. Code 39-1-90; HIPAA 164.314", "Breach notice; business associate contracts", "No identifiers on-chain"],
          ["HIPAA 835; money services act", "Trace number links payment to remittance", "Records, no money"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the S.C. Code of Laws, SC DOI, the SC Attorney General, the eCFR and CMS. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "South Carolina and federal rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-columbia-sc.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Columbia, SC blockchain development company: remote, US-wide engineering for shared third-party administrator records from premium received to claim paid, for insurers, administrators and plan sponsors",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Columbia, SC Insurers", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared administrator records, built remotely", { size: 22, fill: C.muted });
        ["Premiums", "Fiduciary accounts", "Claim authority", "Remittances", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
