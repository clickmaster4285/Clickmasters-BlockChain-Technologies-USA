import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/tokenized-carbon-credits
// Images are written to public/images/blogs/tokenized-carbon-credits/.
// Diagrams only. Figures match the seeded simulation in the content package.
const K = "Guide · Tokenized Carbon Credits";
const heading = (y) =>
  text(80, y, "Tokenized", { size: 58, weight: 700 }) +
  text(80, y + 70, "carbon credits", { size: 58, weight: 700, fill: C.amber });

export default {
  slug: "blogs/tokenized-carbon-credits",
  contentDir: "blog-tokenized-carbon-credits-seo",
  images: [
    {
      file: "tokenized-carbon-credits-hero.webp",
      placement: "Hero",
      alt: "Tokenized carbon credits: evidence, registry lock, tokens, and two-step retirement, with a daily check between the registry and the blockchain",
      svg: () => {
        let body = heading(230);
        body += text(80, 364, "Keeping tokens and registries in sync", {
          size: 23,
          fill: C.muted,
        });
        ["Evidence", "Serials", "Retirement", "Checks"].forEach((l, i) => {
          body += pill(80 + i * 165, 530, l, { size: 15, w: 145 });
        });
        [
          ["Prove", "Evidence and independent verification"],
          ["Lock", "Credits held in the registry"],
          ["Mint", "One token per locked tonne"],
          ["Retire", "Registry first, then burn"],
        ].forEach(([t, s], i) => {
          body += box(900, 140 + i * 155, 600, 128, {
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 18,
            accent: i === 3,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "tokenized-carbon-credits-architecture.webp",
      placement:
        'H2 "An Illustrative Architecture for Tokenized Carbon Credits"',
      alt: "Illustrative architecture for tokenized carbon credits: an evidence store feeds verifiers and the registry, a registry connector reads serial numbers and sends requests, a token contract mints against locked serials and burns against a registry reference, a reconciler compares both records, and a marketplace shows project details and status; the registry stays the source of truth",
      svg: () => {
        let body = "";
        const cell = (x, y, t, s, accent) =>
          box(x, y, 400, 160, {
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 19,
            accent,
          });
        body += cell(80, 200, "Evidence store", "MRV files, versions,\nhashes");
        body += cell(
          600,
          200,
          "Verifier",
          "Independent check\nof the project data",
        );
        body += cell(
          1120,
          200,
          "Carbon registry",
          "Issues, locks, retires\nSource of truth",
          true,
        );
        body += cell(80, 480, "Marketplace", "Project, vintage\nand status");
        body += cell(
          600,
          480,
          "Token contract",
          "Mints on a lock, burns\non a reference",
        );
        body += cell(
          1120,
          480,
          "Registry connector",
          "Reads serials, sends\nrequests",
        );
        body += arrow(480, 280, 588, 280);
        body += arrow(1000, 280, 1108, 280);
        body += arrow(1320, 360, 1320, 468);
        body += arrow(1120, 560, 1012, 560);
        body += arrow(600, 560, 492, 560);
        body += text(
          80,
          700,
          "Reconciler: compares the registry with the token contract every day",
          { size: 21, fill: C.amber, weight: 600 },
        );
        body += text(80, 738, "Illustrative design", {
          size: 18,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "The registry stays the source of truth",
          body,
        });
      },
    },
    {
      file: "carbon-credit-retirement-lost-reply.webp",
      placement: 'H2 "What Happens When the Registry\'s Reply Is Lost"',
      alt: "Two-step carbon credit retirement: tokens move to escrow, the registry retires the credits, then the contract burns the tokens; if the reply is lost, sending again at once risks retiring twice, while waiting longer than the search delay, searching and then sending again does not",
      svg: () => {
        let body = "";
        [
          [
            190,
            "NORMAL RETIREMENT",
            [
              ["1. Escrow", "Tokens held, shown\nas pending"],
              ["2. Registry retires", "Returns a reference"],
              ["3. Burn", "Only with that\nreference"],
            ],
          ],
          [
            470,
            "REPLY LOST: RETIRED TWICE PER 10,000 (SIMULATED)",
            [
              ["Send again at once", "183 to 212", C.red],
              ["Search, then send", "171 to 201", C.red],
              ["Wait, search, send", "0", C.green],
            ],
          ],
        ].forEach(([y, label, items], row) => {
          body += text(80, y, label, {
            size: 17,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          items.forEach(([t, s, stroke], i) => {
            const x = 80 + i * 520;
            body += box(x, y + 30, 400, 160, {
              title: t,
              sub: s,
              titleSize: 24,
              subSize: row ? 26 : 19,
              stroke,
            });
            if (!row && i < 2)
              body += arrow(x + 400, y + 110, x + 508, y + 110);
          });
        });
        body += text(
          80,
          715,
          "Assumes 2% of requests lost, 2% of replies lost, up to 10 minutes before a record is searchable",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "A missing reply is not a refusal",
          body,
        });
      },
    },
    {
      file: "og-tokenized-carbon-credits.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Tokenized carbon credits: how to keep tokens and registries in sync",
      svg: () => {
        let body = heading(200);
        body += text(80, 336, "How to keep tokens and registries in sync", {
          size: 23,
          fill: C.muted,
        });
        ["MRV evidence", "Serial ranges", "Safe retirement"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
