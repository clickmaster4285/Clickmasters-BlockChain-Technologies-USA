import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · West Palm Beach, Florida";

export default {
  slug: "blockchain-development-company-west-palm-beach",
  contentDir: "blockchain-development-company-west-palm-beach-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-west-palm-beach-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for West Palm Beach-area family offices, wealth managers, trustees and the fund managers they invest with, delivered remotely by a US engineering firm with no local office that is not an investment adviser, fund administrator, trust company or custodian: one shared, tamper-evident record per fund commitment linking each capital call notice as sent and as received, the wire instruction check, the trustee's approval, the funding and the distributions and statements that follow; amounts, names and account details stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per commitment", { size: 40, weight: 700 });
        body += text(80, 282, "from capital call to distribution", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 340, "Notices signed by the fund's side,\nchecks and approvals signed by\nthe investor's side.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Call notice", "As sent and as received"],
          ["Check and approval", "Call-back, trustee sign-off"],
          ["Funding", "Bank payment reference"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, dates,\nreferences and\nsigner roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not moved by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Amounts, names, account details, money", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal, tax or investment advice · not an adviser, administrator, trust company or custodian", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "west-palm-beach-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the West Palm Beach Economy",
      placement: 'H2 "Where Blockchain Fits in the West Palm Beach Economy"',
      alt: "West Palm Beach economy and where a shared commitment record fits, from public data checked 10 December 2026: BLS counts 708.9 thousand nonfarm jobs in the West Palm Beach metropolitan division (Palm Beach County) in October 2026 (preliminary), 139.5 thousand of them in professional and business services, the largest supersector; Palm Beach County's securities, commodity contracts and investments industry had a location quotient of 1.87 in 2025 and average annual pay of $410,105; fits are family offices and wealth managers, trustees and fund administrators; aerospace and healthcare records stay off this design; an administrator's portal is better when it is the only channel",
      svg: () => {
        let body = "";
        const stats = [
          ["708.9k", "metro division nonfarm\njobs, Oct 2026 (BLS, p)"],
          ["139.5k", "professional and business\nservices jobs (BLS, p)"],
          ["1.87", "investment industry location\nquotient, Palm Beach 2025"],
          ["$410,105", "investment industry avg\nannual pay, 2025 (QCEW)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Family offices", "Notices received,\nchecks, funding"],
          ["Trustees", "Signed approval\nof each call"],
          ["Fund administrators", "Notices signed\nat the source"],
          ["Aerospace, health", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when the fund's side will not sign, one portal and one bank handle every call, or commitments are few.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Palm Beach County 2025. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "An investment economy: who must trust each notice", body });
      },
    },
    // 3 ─ Commitment record flow
    {
      file: "capital-call-commitment-record-west-palm-beach.webp",
      heading: "One Commitment, One Record From Capital Call to Distribution",
      placement: 'H2 "One Commitment, One Record From Capital Call to Distribution"',
      alt: "How one shared record follows an investor's commitment to a private fund in six steps: the family office or trustee opens a record with a commitment reference; the fund manager or administrator records the fingerprint of each capital call notice as sent and the investor's side records the fingerprint as received, so a mismatch shows before anyone acts; the person who confirms the wire instructions by calling a number already on file records who checked and when; the trustee or committee signs an approval naming the notice; the bank payment reference and the fund's receipt are recorded; distributions, statements and tax documents are recorded by fingerprint and date; amounts, names, account details and money stay off the ledger, and a ledger does not decide whether a notice is genuine",
      svg: () => {
        let body = "";
        const steps = [
          ["Commitment", "Reference and\nsubscription hash"],
          ["Notice", "Hash as sent\nand as received"],
          ["Wire check", "Call-back on a\nknown number"],
          ["Approval", "Trustee signs\nthe notice hash"],
          ["Funding", "Bank reference,\nfund receipt"],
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
        body += text(110, 548, "Notice hashes, commitment and\npayment references, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Amounts, investor names, account\nnumbers, the documents and the money", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Step 6 records distributions, statements and tax documents by hash and date. Money stays with banks. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One commitment, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "west-palm-beach-family-office-blockchain-rules-2026.webp",
      heading: "Federal and Florida Rules That Shape the Design",
      placement: 'H2 "Federal and Florida Rules That Shape the Design"',
      alt: "Federal and Florida rules that shape a blockchain design for fund commitment records, checked 10 December 2026: the SEC family office rule, 17 CFR 275.202(a)(11)(G)-1, says a family office with only family clients that does not hold itself out to the public is not an investment adviser; the SEC custody rule, 17 CFR 275.206(4)-2, keeps client funds with a qualified custodian and has audited pooled funds distribute statements within 120 days, so money stays with banks; the Florida Family Trust Company Act, chapter 662, requires fiduciary books kept separate and bars fiduciary services to the public; Chapter 560 adds payment stablecoin issuer licensing from 1 October 2026, which matters only if a project adds token payments; not legal, tax or investment advice",
      svg: () => {
        let body = "";
        const rows = [
          ["SEC family office rule (17 CFR 275.202(a)(11)(G)-1)", "Family clients only, not held out to the public", "Record gives no advice"],
          ["SEC custody rule (17 CFR 275.206(4)-2)", "Qualified custodian; audited statements in 120 days", "Money stays with banks"],
          ["Florida Family Trust Company Act (ch. 662)", "Fiduciary books separate; no services to the public", "Supports, not replaces, books"],
          ["Ch. 560 (2026 stablecoin law); Digital Bill of Rights", "Issuer license from 1 Oct 2026; Act from 1 Jul 2024", "Counsel first; names off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR (current to 8 Dec 2026) and the 2026 Florida Statutes. Not legal, tax or investment advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and Florida rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-west-palm-beach.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "West Palm Beach blockchain development company: remote, US-wide engineering for shared fund commitment records from capital call to distribution, for family offices, trustees and fund administrators",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for West Palm Beach Investors", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared capital call records, built remotely", { size: 22, fill: C.muted });
        ["Notices signed at source", "Wire checks recorded", "Trustee approvals", "Statement delivery", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
