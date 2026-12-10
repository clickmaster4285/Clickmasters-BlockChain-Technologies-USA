import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Tallahassee, Florida";

export default {
  slug: "blockchain-development-company-tallahassee",
  contentDir: "blockchain-development-company-tallahassee-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-tallahassee-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Tallahassee-area consulting, IT, engineering and professional services firms that act on behalf of Florida public agencies, delivered remotely by a US engineering firm with no local office that is not a records custodian, public records request service or law firm and claims no government contract: one shared, tamper-evident record per public records request linking the agency's notice, the contractor's search, the records produced and any exemption the custodian cites, plus a record of the transfer of records at the end of the contract; records, requesters' names and exempt material stay in your systems and the agency's",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per request", { size: 46, weight: 700 });
        body += text(80, 282, "from notice to production", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Agency notices, contractor searches and\nrecords produced, signed by each side\nfor public records held under contract.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Agency notice", "Request reference, date"],
          ["Contractor search", "Fingerprints of records"],
          ["Production", "Set produced, date, charge"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, dates,\nreferences and\nsigner roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Records, requesters' names, exemptions", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal advice · not a records custodian · no government contract claimed", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "tallahassee-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Tallahassee Economy",
      placement: 'H2 "Where Blockchain Fits in the Tallahassee Economy"',
      alt: "Tallahassee economy and where a shared public records request record fits, from public data checked 10 December 2026: BLS counts 206.1 thousand nonfarm jobs in the Tallahassee metro area in October 2026 (preliminary), 64.5 thousand of them in government, the largest supersector, and 47.8 thousand in state government; business and financial operations occupations were 11.3 percent of local employment in May 2025 against 6.8 percent nationally; fits are contractors acting for agencies, their subcontractors and contract-end transfers; student records and research data stay off this design; an agency's request system is better when it already covers the contractor",
      svg: () => {
        let body = "";
        const stats = [
          ["206.1k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["64.5k", "government jobs, the\nlargest supersector (BLS, p)"],
          ["47.8k", "state government jobs,\nOct 2026 (BLS, p)"],
          ["11.3%", "business and financial jobs,\nMay 2025; US 6.8% (BLS)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Contractors", "Requests the agency\nforwards to them"],
          ["Subcontractors", "Records held down\nthe contract chain"],
          ["Contract end", "Transfer and\nagency receipt"],
          ["Universities", "Not this design:\nsee education page"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when the agency's request system already covers the contractor, the custodian will not sign, or requests are rare.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance and CES series, Tallahassee FL (Oct 2026); BLS OEWS release (7 Jul 2026). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A capital-city economy: who must trust each request", body });
      },
    },
    // 3 ─ Request flow
    {
      file: "public-records-request-ledger-tallahassee.webp",
      heading: "One Request, One Record From Agency Notice to Production",
      placement: 'H2 "One Request, One Record From Agency Notice to Production"',
      alt: "How one shared record follows a public records request that reaches a contractor in five steps: the agency's custodian records a request reference, the date and the contract; the agency signs a notice to the contractor, which signs its acknowledgment, as Florida Statutes section 119.0701 requires the agency to notify the contractor immediately when it does not hold the records; the contractor and any subcontractor record fingerprints of the records located; the custodian's exemption statement is recorded with its statutory citation under section 119.07(1)(e); and the contractor records a fingerprint of the set produced, the date and any charge; records, requesters' names and exempt material stay where they are, and a ledger does not decide exemptions",
      svg: () => {
        let body = "";
        const steps = [
          ["Request", "Reference, date,\ncontract"],
          ["Notice", "Agency notifies;\ncontractor signs"],
          ["Search", "Fingerprints of\nrecords located"],
          ["Exemption", "Custodian's\ncitation, if any"],
          ["Production", "Set produced,\ndate, charge"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 1 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Document hashes, request and contract\nreferences, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "The records, requesters' names,\nexempt material and legal advice", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Steps from Florida Statutes s. 119.0701 and s. 119.07 (2026). The custodian decides exemptions, not the ledger. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One public records request, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "tallahassee-public-records-blockchain-rules-2026.webp",
      heading: "Florida Rules That Shape the Design",
      placement: 'H2 "Florida Rules That Shape the Design"',
      alt: "Florida rules that shape a blockchain design for contractor public records, checked 10 December 2026: Article I, Section 24 of the Florida Constitution and Chapter 119 reach records of persons acting on behalf of public bodies in any form, so ledger entries are likely public records; section 119.0701 sets contractor duties for contracts entered into or amended on or after 1 July 2016 and an 8-business-day notice before a suit for enforcement costs; section 119.01(2) and section 257.36(6) keep the ledger exportable and the records off-chain so they follow retention schedules; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026 and the Florida Digital Bill of Rights took effect 1 July 2024, which matter only if a project adds token payments or personal data; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Constitution Art. I s. 24; ch. 119 (s. 119.011)", "Records of persons acting for agencies, in any form", "Nothing exempt on-chain"],
          ["s. 119.0701 (contractor public records)", "Contracts from 1 Jul 2016; 8-business-day notice", "One record per request"],
          ["s. 119.01(2); s. 257.36(6)", "Access not eroded; disposal only by schedule", "Exportable; records off-chain"],
          ["Ch. 560 (2026 stablecoin law); Digital Bill of Rights", "Issuer license from 1 Oct 2026; Act from 1 Jul 2024", "No funds; names off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 1 ? C.amber : C.stroke, fill: i === 1 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the 2026 Florida Statutes and Florida Senate bill pages. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Florida rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-tallahassee.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Tallahassee blockchain development company: remote, US-wide engineering for contractor public records, request trails and end-of-contract transfers",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Tallahassee Contractors", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Public records request trails, built remotely", { size: 22, fill: C.muted });
        ["Request records", "Agency notices", "Exemption citations", "Contract-end transfers", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
