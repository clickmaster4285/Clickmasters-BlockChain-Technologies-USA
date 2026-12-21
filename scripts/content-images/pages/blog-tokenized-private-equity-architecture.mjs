import { C, frame, box, text, pill, arrow, rect } from "../lib.mjs";

// Blog post: /blogs/tokenized-private-equity-architecture
// Images are written to public/images/blogs/tokenized-private-equity-architecture/.
// Diagrams only: no logos. The venture example is illustrative, not a client project.
const K = "Guide · Tokenized Private Equity Architecture";
const BLUE = { fill: "rgba(96,165,250,0.14)", color: C.blue };
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };

export default {
  slug: "blogs/tokenized-private-equity-architecture",
  contentDir: "blog-tokenized-private-equity-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "tokenized-private-equity-hero.webp",
      placement: "Hero",
      alt: "Tokenized private equity architecture: a fund register, an SPV register and a company stock ledger, each authoritative for its own instrument, linked by recorded events and governed by the legal agreements",
      svg: () => {
        let body = "";
        body += text(80, 200, "Tokenized private", { size: 50, weight: 700 });
        body += text(80, 262, "equity architecture", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "Fund interests, company equity and investor rights",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Fund vs company layer",
          "Investor rights mapping",
          "Transfer workflows",
          "Exit across registers",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The agreements decide ownership. The ledger records and enforces it.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        body += box(940, 150, 270, 110, {
          kicker: "FUND",
          title: "LP register",
          titleSize: 19,
        });
        body += box(1250, 150, 270, 110, {
          kicker: "SPV",
          title: "Interest tokens",
          titleSize: 19,
        });
        body += arrow(1075, 262, 1150, 396);
        body += arrow(1385, 262, 1310, 396);
        body += box(980, 400, 500, 120, {
          kicker: "COMPANY",
          title: "Stock ledger by share class",
          titleSize: 20,
          accent: true,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three registers
    {
      file: "three-register-architecture.webp",
      placement:
        "Reference Architecture: Registers, Identity and the Record of Truth",
      alt: "Reference architecture: one investor identity registry feeds compliance modules for every instrument; the fund register, SPV token and company class tokens each keep their own authoritative record, linked to off-chain documents by hash and reconciled daily against the legal register",
      svg: () => {
        let body = "";
        body += box(80, 190, 1440, 90, {
          kicker: "INVESTOR IDENTITY REGISTRY",
          title:
            "Investor ID, eligibility, jurisdiction, expiry: one file, many instruments",
          titleSize: 19,
          accent: true,
        });
        const cols = [
          [
            "FUND OR FEEDER",
            [
              "LPA and side letters",
              "Administrator register",
              "Commitments off-chain",
            ],
            BLUE,
          ],
          [
            "SPV",
            ["SPV documents", "Interest tokens", "Holder cap per exception"],
            GREEN,
          ],
          [
            "COMPANY",
            [
              "Charter and agreements",
              "Token per share class",
              "Option grants beside",
            ],
            {},
          ],
        ];
        cols.forEach(([h, rows, col], c) => {
          const x = 80 + c * 490;
          body += arrow(x + 220, 284, x + 220, 326);
          body += pill(x, 332, h, { size: 15, w: 440, ...col });
          rows.forEach((r, i) => {
            body += box(x, 384 + i * 96, 440, 76, { title: r, titleSize: 18 });
          });
        });
        body += rect(80, 690, 1440, 70, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          733,
          "Daily reconciliation per instrument: a mismatch pauses transfers until it is resolved.",
          {
            size: 18,
            weight: 600,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "One identity, three authoritative records",
          body,
        });
      },
    },
    // 3 ─ Rights treatment
    {
      file: "investor-rights-treatment.webp",
      placement: "Representing Investor Rights in Smart Contracts",
      alt: "Investor rights mapped to treatment: transfer consent, first refusal, eligibility and holder limits are enforced on-chain; distributions, votes and pro rata entitlements are recorded on-chain; information rights, board seats and protective provisions stay off-chain with outcomes recorded",
      svg: () => {
        let body = "";
        const cols = [
          [
            "ENFORCE ON-CHAIN",
            [
              "Transfer consent",
              "First refusal and co-sale windows",
              "Eligibility and holder limits",
              "Lockups and holding periods",
            ],
            GREEN,
          ],
          [
            "RECORD ON-CHAIN",
            [
              "Distribution payments",
              "Votes at a record date",
              "Pro rata entitlements",
              "Redemption requests",
            ],
            BLUE,
          ],
          [
            "KEEP OFF-CHAIN",
            [
              "Information rights",
              "Board seats",
              "Protective provisions",
              "Judgment calls",
            ],
            {},
          ],
        ];
        cols.forEach(([h, rows, col], c) => {
          const x = 80 + c * 490;
          body += pill(x, 190, h, { size: 15, w: 440, ...col });
          rows.forEach((r, i) => {
            body += box(x, 250 + i * 104, 440, 82, { title: r, titleSize: 18 });
          });
        });
        body += text(
          80,
          720,
          "Enforce what is mechanical and agreed. Record what needs shared history. Leave judgment to people and documents.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Which investor rights a contract should hold",
          body,
        });
      },
    },
    // 4 ─ Exit flow
    {
      file: "exit-distribution-layers.webp",
      placement: "Worked Example: One Venture Investment Across Three Records",
      alt: "Illustrative exit across layers: sale proceeds are allocated across the company's share classes by its charter, paid to the fund and the SPV; the SPV allocates to token holders at a record date, and the fund runs its waterfall to LPs; each layer reconciles before the next is paid",
      svg: () => {
        let body = "";
        body += box(80, 200, 400, 120, {
          kicker: "COMPANY",
          title: "Preference stack by class",
          titleSize: 19,
          accent: true,
        });
        body += arrow(482, 240, 596, 220);
        body += arrow(482, 290, 596, 450);
        body += box(600, 170, 400, 110, {
          kicker: "SPV",
          title: "Record-date snapshot",
          titleSize: 19,
        });
        body += box(600, 400, 400, 110, {
          kicker: "FUND",
          title: "LPA waterfall",
          titleSize: 19,
        });
        body += arrow(1002, 225, 1116, 225);
        body += arrow(1002, 455, 1116, 455);
        body += box(1120, 170, 400, 110, {
          kicker: "TOKEN HOLDERS",
          title: "Paid or claim, recorded once",
          titleSize: 18,
        });
        body += box(1120, 400, 400, 110, {
          kicker: "LIMITED PARTNERS",
          title: "Paid by the administrator",
          titleSize: 18,
        });
        body += rect(80, 600, 1440, 84, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          651,
          "Illustrative. Each layer calculates off-chain, publishes, pays and reconciles before the next.",
          {
            size: 19,
            weight: 600,
            anchor: "middle",
          },
        );
        return frame({ kicker: K, title: "One exit, three allocations", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-tokenized-private-equity-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Tokenized private equity architecture: fund interests, company equity and investor rights",
      svg: () => {
        let body = text(80, 200, "Tokenized private", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "equity architecture", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Fund interests, company equity, investor rights",
          { size: 22, fill: C.muted },
        );
        ["Fund vs company", "Investor rights", "Exit flows"].forEach((l, i) => {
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
