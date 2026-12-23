import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-loan-management-system
// Images are written to public/images/blogs/blockchain-loan-management-system/.
// Diagrams only; numbers come from the article's tested reference code.
const K = "Guide · P2P Lending Platforms";

export default {
  slug: "blogs/blockchain-loan-management-system",
  contentDir: "blog-blockchain-loan-management-system-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-loan-management-system-hero.webp",
      placement: "Hero",
      alt: "Blockchain loan management system for P2P lending: a borrower payment enters the off-chain servicing engine, which applies it to fees, interest and principal and splits the lender share to the cent; the payout contract holds each posting until the bank return window passes, then lenders claim",
      svg: () => {
        let body = "";
        body += text(80, 200, "Loan management", { size: 50, weight: 700 });
        body += text(80, 262, "for P2P lending", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "From a borrower's payment to every lender, to the cent.",
          { size: 22, fill: C.muted },
        );
        ["Schedules", "Allocation", "Returns"].forEach((l, i) => {
          body += pill(80 + i * 190, 380, l, { size: 15, w: 172 });
        });
        body += text(80, 486, "The servicing engine calculates.", {
          size: 19,
          fill: C.muted,
        });
        body += text(80, 522, "The ledger records and settles.", {
          size: 19,
          fill: C.muted,
        });
        body += box(940, 130, 260, 90, {
          title: "Borrower payment",
          sub: "ACH · card · transfer",
          titleSize: 18,
          subSize: 14,
        });
        body += arrow(1070, 224, 1070, 266);
        body += box(900, 270, 340, 130, {
          kicker: "SERVICING ENGINE",
          title: "Fees → interest → principal",
          sub: "exact split per note",
          titleSize: 19,
          subSize: 14,
          accent: true,
        });
        body += arrow(1244, 335, 1296, 335);
        body += box(1300, 270, 220, 130, {
          kicker: "ON-CHAIN",
          title: "Hold until window",
          titleSize: 17,
          accent: true,
        });
        body += arrow(1410, 404, 1410, 466);
        ["Lender A", "Lender B", "Lender C"].forEach((t, i) => {
          body += box(940 + i * 200, 470, 180, 76, { title: t, titleSize: 17 });
        });
        body += arrow(1410, 404, 1030, 466, { color: C.muted });
        body += arrow(1410, 404, 1230, 466, { color: C.muted });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ On-chain / off-chain
    {
      file: "p2p-lending-on-chain-off-chain-split.webp",
      placement: 'H3 "What goes on-chain and what stays off-chain"',
      alt: "On-chain and off-chain split for a P2P lending platform: borrower identity, credit data, underwriting decisions and all schedule, interest and allocation calculations stay off-chain and encrypted; note ownership, payment events referenced by opaque IDs, lender payouts and a hash of each servicing period's ledger go on-chain",
      svg: () => {
        let body = "";
        body += box(80, 170, 680, 560, {
          kicker: "OFF-CHAIN · ENCRYPTED",
          title: "",
          titleSize: 10,
          top: true,
        });
        [
          ["Identity and KYC", "names, documents, bank accounts"],
          ["Credit data and decisions", "reports, models, adverse action"],
          ["Servicing engine", "schedules · allocation · payoffs"],
          ["Event-sourced loan ledger", "payments, returns, corrections"],
        ].forEach(([t, s], i) => {
          body += box(120, 240 + i * 118, 600, 96, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += box(840, 170, 680, 560, {
          kicker: "ON-CHAIN · NO PERSONAL DATA",
          title: "",
          titleSize: 10,
          top: true,
          accent: true,
        });
        [
          ["Note register", "which lender owns which share"],
          ["Payment postings", "opaque payment IDs and amounts"],
          ["Payouts", "hold · release · cancel · reverse"],
          ["Period hash", "anchor of the off-chain ledger"],
        ].forEach(([t, s], i) => {
          body += box(880, 240 + i * 118, 600, 96, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
          });
        });
        body += arrow(764, 450, 836, 450, {
          both: true,
          label: "Only IDs, hashes and amounts cross the boundary",
          ly: 322,
        });
        return frame({
          kicker: K,
          title: "Calculate off-chain, record and settle on-chain",
          body,
        });
      },
    },
    // 3 ─ Exact split
    {
      file: "p2p-lending-exact-lender-split.webp",
      placement: 'H2 "Paying Lenders: Exact Pro-Rata Splits"',
      alt: "Splitting a $328.70 payment across seven notes: rounding each share separately pays out $328.71 because two shares of exactly 8,217.5 cents both round up; the largest remainder method gives each note the floor of its share and hands the leftover cents to the largest remainders, with ties broken by note ID, paying exactly $328.70",
      svg: () => {
        let body = "";
        const notes = [
          ["n1 25%", "8,217.5", "8,218", "8,218"],
          ["n2 25%", "8,217.5", "8,218", "8,217"],
          ["n3 20%", "6,574.0", "6,574", "6,574"],
          ["n4 10%", "3,287.0", "3,287", "3,287"],
          ["n5 10%", "3,287.0", "3,287", "3,287"],
          ["n6 7.5%", "2,465.25", "2,465", "2,465"],
          ["n7 2.5%", "821.75", "822", "822"],
        ];
        const cols = [80, 420, 760, 1120];
        ["Note", "Exact share (¢)", "Round each", "Largest remainder"].forEach(
          (h, j) => {
            body += text(cols[j], 200, h, {
              size: 19,
              weight: 700,
              fill: j === 3 ? C.amber : C.text,
            });
          },
        );
        notes.forEach((r, i) => {
          r.forEach((v, j) => {
            const diff = j === 2 && i === 1;
            body += text(cols[j], 250 + i * 54, v, {
              size: 20,
              fill: diff ? C.red : j === 3 && i === 1 ? C.amber : C.muted,
              weight: diff || (j === 3 && i === 1) ? 700 : 400,
            });
          });
        });
        body += `<line x1="80" y1="636" x2="1520" y2="636" stroke="${C.stroke}" stroke-width="2"/>`;
        body += text(cols[0], 680, "Total", { size: 21, weight: 700 });
        body += text(cols[1], 680, "32,870", { size: 21, weight: 700 });
        body += text(cols[2], 680, "32,871  (+1¢)", {
          size: 21,
          weight: 700,
          fill: C.red,
        });
        body += text(cols[3], 680, "32,870  exact", {
          size: 21,
          weight: 700,
          fill: C.green,
        });
        return frame({
          kicker: K,
          title: "Rounding each share creates a cent",
          body,
        });
      },
    },
    // 4 ─ Returns and payouts
    {
      file: "p2p-lending-ach-return-payout-hold.webp",
      placement: 'H2 "When a Bank Payment Comes Back"',
      alt: "Lender payouts and ACH returns: a posting is held until the short return window has passed; an R01 insufficient-funds return inside the window cancels the posting and refunds the servicer; after release lenders can claim; an unauthorized-debit return up to 60 days later takes back unclaimed amounts and records the rest as a debt netted from the lender's next payout",
      svg: () => {
        let body = "";
        body += box(80, 190, 300, 120, {
          kicker: "POST",
          title: "Lender shares funded",
          titleSize: 18,
        });
        body += arrow(384, 250, 456, 250);
        body += box(460, 190, 320, 120, {
          kicker: "HOLD",
          title: "Return window",
          sub: "e.g. R01: 2 banking days",
          titleSize: 19,
          subSize: 14,
          accent: true,
        });
        body += arrow(784, 250, 856, 250);
        body += box(860, 190, 300, 120, {
          kicker: "RELEASE",
          title: "Claimable",
          titleSize: 19,
        });
        body += arrow(1164, 250, 1236, 250);
        body += box(1240, 190, 280, 120, {
          kicker: "CLAIM",
          title: "Lender wallet",
          titleSize: 19,
        });
        body += arrow(620, 314, 620, 396, { color: C.red });
        body += box(460, 400, 320, 130, {
          kicker: "RETURN INSIDE WINDOW",
          title: "Cancel → refund servicer",
          sub: "test: $328.78 back",
          titleSize: 17,
          subSize: 14,
        });
        body += arrow(1010, 314, 1010, 396, { color: C.red });
        body += box(860, 400, 660, 130, {
          kicker: "LATE RETURN · UP TO 60 DAYS",
          title: "Take back unclaimed · net the rest from next payout",
          sub: "test: $197.27 owed, $102.73 paid from next $300.00",
          titleSize: 17,
          subSize: 14,
        });
        body += text(
          800,
          640,
          "Hold length and who bears late returns are set by the note terms, not the code",
          { size: 18, anchor: "middle", fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Stablecoin payouts can't be pulled back. Hold first.",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-loan-management-system.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain loan management system for P2P lending: repayment schedules, payment allocation and lender payouts",
      svg: () => {
        let body = text(80, 200, "Blockchain loan", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "management system", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Repayment schedules, payment allocation and lender payouts",
          { size: 22, fill: C.muted },
        );
        ["Exact splits", "ACH returns", "Stablecoin payouts"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
