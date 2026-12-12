import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/how-to-evaluate-rwa-tokenization-platform-provider
// Images are written to public/images/blogs/how-to-evaluate-rwa-tokenization-platform-provider/.
const K = "Guide · RWA Tokenization Providers";

export default {
  slug: "blogs/how-to-evaluate-rwa-tokenization-platform-provider",
  contentDir: "blog-how-to-evaluate-rwa-tokenization-platform-provider-seo",
  images: [
    // 1 ─ Hero
    {
      file: "rwa-tokenization-provider-evaluation-hero.webp",
      placement: "Hero",
      alt: "How to evaluate an RWA tokenization platform provider: separate software from licensed roles, check the token standard, register of record, admin keys, servicing, audits and exit terms, then score 12 due-diligence questions",
      svg: () => {
        let body = "";
        body += text(80, 210, "Evaluating an RWA", { size: 50, weight: 700 });
        body += text(80, 272, "tokenization provider", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 330, "12 questions before you choose", {
          size: 22,
          fill: C.muted,
        });
        ["Licences", "Register", "Admin keys", "Exit terms"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 640, "Ask for evidence,\nnot adjectives.", {
          size: 18,
          lh: 27,
          fill: C.muted,
        });
        const steps = [
          [
            "Sort the provider type",
            "Software, custom build or licensed group?",
          ],
          ["Map who does what", "Which entity holds which licence"],
          ["Check the platform layers", "Standard, rules, register, keys"],
          [
            "Walk a full servicing cycle",
            "Distributions, redemptions, actions",
          ],
          ["Score the 12 questions", "Clear, partial or missing"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 4 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Provider types and responsibilities
    {
      file: "rwa-tokenization-provider-types-responsibilities.webp",
      placement: 'H2 "Technology Vendor or Regulated Service Provider?"',
      alt: "Four kinds of RWA tokenization provider (software vendor, custom development firm, regulated full-stack provider and infrastructure specialist) and which responsibilities each usually takes on versus the issuer and its counsel",
      svg: () => {
        let body = "";
        const cols = [
          [
            "SOFTWARE VENDOR",
            [
              "Platform you license",
              "(SaaS or white-label)",
              "Vendor owns the code",
              "Licensed roles: yours",
              "or your partners'",
            ],
          ],
          [
            "CUSTOM DEVELOPER",
            [
              "Builds to your spec",
              "on open standards",
              "You own the code",
              "Licensed roles: yours",
              "or your partners'",
            ],
          ],
          [
            "REGULATED GROUP",
            [
              "Software plus services",
              "under its own licences",
              "Usually its own code",
              "Covers only licensed",
              "roles and jurisdictions",
            ],
          ],
          [
            "INFRA SPECIALIST",
            [
              "Custody, identity,",
              "oracles or a venue",
              "One component",
              "of the platform",
              "",
            ],
          ],
        ];
        cols.forEach(([k, items], i) => {
          const x = 80 + i * 362;
          body += rect(x, 165, 340, 380, {
            r: 18,
            fill: C.card,
            stroke: i === 1 ? C.amber : undefined,
            sw: 2,
          });
          body += text(x + 26, 212, k, {
            size: 15,
            weight: 700,
            fill: i === 1 ? C.amber : C.blue,
            ls: 2,
          });
          items.forEach((it, j) => {
            body += text(x + 26, 270 + j * 52, it, { size: 18 });
          });
        });
        body += arrow(800, 552, 800, 598);
        body += box(80, 600, 1440, 200, {
          kicker: "ALWAYS STAYS WITH THE ISSUER AND ITS COUNSEL",
          title:
            "Legal structure and exemption · choice of licensed partners · approval of transfer rules · appointing the record-keeper",
          titleSize: 21,
          accent: true,
        });
        return frame({
          kicker: K,
          title: "Know which kind of provider you are buying",
          body,
        });
      },
    },
    // 3 ─ 12-question checklist
    {
      file: "rwa-tokenization-provider-12-question-checklist.webp",
      placement: 'H2 "The 12-Question Provider Due-Diligence Checklist"',
      alt: "Twelve due-diligence questions for an RWA tokenization platform provider grouped into roles and licences, token and rules, records and keys, servicing and markets, security, and exit and cost",
      svg: () => {
        let body = "";
        const groups = [
          [
            "ROLES AND TRACK RECORD",
            ["Entities and licences", "Assets in production"],
          ],
          [
            "TOKEN AND RULES",
            [
              "Standard and networks",
              "Eligibility data",
              "Transfer-rule process",
            ],
          ],
          ["RECORDS AND KEYS", ["Register of record", "Admin and agent keys"]],
          [
            "SERVICING AND MARKETS",
            ["Distributions, redemptions", "Venue connectivity"],
          ],
          ["SECURITY", ["Audits match deployment"]],
          [
            "EXIT AND COST",
            ["Leaving or provider failure", "Three-year total cost"],
          ],
        ];
        let n = 1;
        groups.forEach(([k, qs], gi) => {
          const col = gi % 3;
          const row = Math.floor(gi / 3);
          const x = 80 + col * 485;
          const y = 165 + row * 320;
          body += rect(x, y, 460, 300, {
            r: 18,
            fill: C.card,
            stroke: gi === 5 ? C.amber : undefined,
            sw: 2,
          });
          body += text(x + 26, y + 44, k, {
            size: 15,
            weight: 700,
            fill: gi === 5 ? C.amber : C.blue,
            ls: 2,
          });
          qs.forEach((q, j) => {
            const qy = y + 100 + j * 70;
            body += numCircle(x + 46, qy - 7, n++);
            body += text(x + 86, qy, q, { size: 19 });
          });
        });
        return frame({
          kicker: K,
          title: "12 questions to send every provider",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-how-to-evaluate-rwa-tokenization-platform-provider.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to evaluate an RWA tokenization platform provider: 12 due-diligence questions before you choose",
      svg: () => {
        let body = text(80, 200, "Evaluating an RWA", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "tokenization provider", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "12 questions before you choose", {
          size: 22,
          fill: C.muted,
        });
        ["Licences", "Register", "Keys", "Exit"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
