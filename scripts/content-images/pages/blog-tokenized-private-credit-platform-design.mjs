import { C, frame, box, text, pill, arrow, path } from "../lib.mjs";

// Blog post: /blogs/tokenized-private-credit-platform-design
// Images are written to public/images/blogs/tokenized-private-credit-platform-design/.
// Diagrams only: no lender, protocol or platform logos. Figures match the
// fictional loan example in the article.
const K = "Guide · Tokenized Private Credit Platform Design";

export default {
  slug: "blogs/tokenized-private-credit-platform-design",
  contentDir: "blog-tokenized-private-credit-platform-design-seo",
  images: [
    // 1 ─ Hero
    {
      file: "tokenized-private-credit-platform-design-hero.webp",
      alt: "Tokenized private credit platform design: borrowers are originated and underwritten off-chain, loans sit in a vehicle, borrower payments are booked in the loan ledger, the waterfall pays senior and junior tranche tokens, and investors claim distributions",
      placement: "Hero",
      svg: () => {
        let body = "";
        body += text(80, 200, "Tokenized private", { size: 52, weight: 700 });
        body += text(80, 264, "credit platform design", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Lending workflows, tranches and repayments", {
          size: 23,
          fill: C.muted,
        });
        [
          "Three platform models",
          "Loan-level accounting",
          "Tranche rights",
          "Redemptions and defaults",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Underwriting and servicing stay off-chain. The token records who is owed what.",
          { size: 19, fill: C.muted },
        );
        const steps = [
          ["Borrowers", "Originated and underwritten"],
          ["Vehicle holds the loans", "Fund or SPV"],
          ["Loan ledger", "Every payment booked per loan"],
          ["Waterfall", "Senior first, junior absorbs losses"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 130 + i * 118;
          if (i) body += arrow(1180, y - 42, 1180, y - 4);
          body += box(900, y, 560, 78, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            accent: i === 2,
          });
        });
        body += arrow(1050, 562, 1050, 600);
        body += arrow(1310, 562, 1310, 600);
        body += box(900, 604, 270, 78, {
          title: "Senior token",
          sub: "Paid first",
          titleSize: 18,
          subSize: 14,
        });
        body += box(1190, 604, 270, 78, {
          title: "Junior token",
          sub: "First loss",
          titleSize: 18,
          subSize: 14,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Platform models
    {
      file: "private-credit-platform-models.webp",
      placement:
        'H2 "Private Credit and Blockchain Lending: Three Platform Models"',
      alt: "Three blockchain lending platform models: in a lending marketplace investors fund individual loan notes and hold to maturity; in a tokenized private credit vehicle a fund or SPV lends and investors hold notes or tranche interests with redemption windows or permitted transfers; in an on-chain credit pool a manager lends pooled deposits and investors exit through a withdrawal queue",
      svg: () => {
        let body = "";
        const cols = [
          [
            "LENDING MARKETPLACE",
            "Investors fund loan notes",
            [
              ["Credit decision", "Platform policy, often a partner bank"],
              ["Token", "Note tied to one loan"],
              ["Exit", "Hold to maturity"],
            ],
          ],
          [
            "TOKENIZED VEHICLE",
            "A fund or SPV lends",
            [
              ["Credit decision", "Manager's credit committee"],
              ["Token", "Note, tranche interest or share"],
              ["Exit", "Redemption windows, permitted transfers"],
            ],
          ],
          [
            "ON-CHAIN CREDIT POOL",
            "A pool contract lends deposits",
            [
              ["Credit decision", "Pool manager"],
              ["Token", "Vault shares"],
              ["Exit", "Withdrawal queue"],
            ],
          ],
        ];
        cols.forEach(([k, t, rows], c) => {
          const x = 80 + c * 490;
          body += box(x, 190, 450, 110, {
            kicker: k,
            title: t,
            titleSize: 21,
            accent: c === 1,
          });
          rows.forEach(([rk, rv], i) => {
            body += box(x, 330 + i * 120, 450, 100, {
              kicker: rk.toUpperCase(),
              title: rv,
              titleSize: 18,
            });
          });
        });
        body += text(
          80,
          740,
          "Decide the model before the chain or token standard: it sets who owns credit risk and how investors exit.",
          { size: 18, fill: C.text },
        );
        body += text(
          80,
          774,
          "Models combine: a vehicle can buy marketplace loans, and a pool can lend to an SPV.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Three platform models",
          body,
        });
      },
    },
    // 3 ─ Lifecycle
    {
      file: "private-credit-lending-lifecycle.webp",
      placement: 'H2 "The Lending Lifecycle, End to End"',
      alt: "Private credit lending lifecycle in two lanes: on the borrower side, application, underwriting, credit decision, closing and funding; on the investor side, onboarding, eligibility claim, subscription request and token issuance; the lanes meet at funding, where investor capital is lent, and at distribution, where borrower repayments are paid to token holders",
      svg: () => {
        let body = "";
        body += text(80, 205, "BORROWER SIDE · OFF-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const b = [
          ["Application", "Identity, owners"],
          ["Underwriting", "Model version kept"],
          ["Credit decision", "Limits checked"],
          ["Closing", "Loan terms recorded"],
        ];
        b.forEach(([t, s], i) => {
          const x = 80 + i * 280;
          if (i) body += arrow(x - 36, 270, x - 4, 270);
          body += box(x, 225, 240, 90, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        body += text(80, 565, "INVESTOR SIDE · RESULTS RECORDED ON-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const v = [
          ["Onboarding", "KYC, investor type"],
          ["Eligibility claim", "Result and expiry"],
          ["Subscription", "Request, settles later"],
          ["Token issuance", "Reconciled register"],
        ];
        v.forEach(([t, s], i) => {
          const x = 80 + i * 280;
          if (i) body += arrow(x - 36, 630, x - 4, 630);
          body += box(x, 585, 240, 90, {
            title: t,
            sub: s,
            titleSize: 18,
            subSize: 14,
          });
        });
        body += box(1240, 385, 280, 110, {
          kicker: "THE LANES MEET",
          title: "Funding",
          sub: "Investor cash lent to borrower",
          titleSize: 20,
          subSize: 14,
          accent: true,
        });
        body += path([
          [1164, 270],
          [1380, 270],
          [1380, 381],
        ]);
        body += path([
          [1164, 630],
          [1380, 630],
          [1380, 499],
        ]);
        body += text(
          80,
          430,
          "Later, the same lanes meet again at distribution:",
          { size: 17, fill: C.text },
        );
        body += text(
          80,
          462,
          "borrower repayments → loan ledger → waterfall → token holders.",
          { size: 17, fill: C.muted },
        );
        body += text(
          80,
          760,
          "Borrower data stays in the origination system. The ledger gets results and hashes, not documents.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The lending lifecycle",
          body,
        });
      },
    },
    // 4 ─ Repayment accounting
    {
      file: "loan-repayment-accounting-example.webp",
      placement:
        'H2 "Repayment Accounting: From Borrower Payment to Investor Distribution"',
      alt: "Loan-level repayment accounting for a fictional $500,000 loan at 12% with $5,000 of monthly interest: a full $9,000 payment pays $5,000 interest and $4,000 principal, leaving $496,000; a partial $3,000 payment pays interest only, leaves $2,000 of interest in arrears and $500,000 of principal, and the loan becomes delinquent; booked payments then flow through the period dates to the waterfall and token holders",
      svg: () => {
        let body = "";
        body += box(80, 190, 420, 120, {
          kicker: "FICTIONAL LOAN",
          title: "$500,000 at 12% a year",
          sub: "Interest due this month: $5,000",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        const cases = [
          [
            "FULL PAYMENT · $9,000",
            "Interest $5,000 · principal $4,000",
            "Balance $496,000 · current",
            C.green,
          ],
          [
            "PARTIAL PAYMENT · $3,000",
            "Interest $3,000 · arrears $2,000",
            "Balance $500,000 · delinquent",
            C.red,
          ],
        ];
        cases.forEach(([k, t, s, col], i) => {
          const y = 190 + i * 160;
          body += arrow(504, 250, 576, y + 60, { color: col });
          body += box(580, y, 520, 120, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 15,
            stroke: col,
          });
        });
        const dates = [
          "Collection period end",
          "Determination date",
          "Record date",
          "Payment date",
        ];
        body += text(80, 560, "THEN, EACH PERIOD", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        dates.forEach((d, i) => {
          const x = 80 + i * 360;
          if (i) body += arrow(x - 40, 620, x - 4, 620);
          body += box(x, 580, 320, 80, { title: d, titleSize: 18 });
        });
        body += text(
          80,
          740,
          "The loan agreement sets the payment order. The waterfall can only be right if each payment was booked to the right loan first.",
          { size: 17, fill: C.text },
        );
        body += text(80, 774, "Figures are illustrative.", {
          size: 15,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "From borrower payment to distribution",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-tokenized-private-credit-platform-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to design a tokenized private credit platform: lending workflows, tranches and repayments",
      svg: () => {
        let body = text(80, 200, "Tokenized private", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "credit platform design", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Lending workflows, tranches and repayments", {
          size: 22,
          fill: C.muted,
        });
        ["Platform models", "Repayments", "Tranche rights"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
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
