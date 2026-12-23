import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/agricultural-data-platform-sustainability
// Images are written to public/images/blogs/agricultural-data-platform-sustainability/.
// Diagrams only; numbers come from the article's tested reference code.
const K = "Guide · Agricultural Data Platforms";

export default {
  slug: "blogs/agricultural-data-platform-sustainability",
  contentDir: "blog-agricultural-data-platform-sustainability-seo",
  images: [
    // 1 ─ Hero
    {
      file: "agricultural-data-platform-sustainability-hero.webp",
      placement: "Hero",
      alt: "Agricultural data platform for sustainability: farm records such as practice logs, soil tests and field boundaries flow into the platform; a consent registry records which recipient may use which data for which purpose and whether sale is allowed; a release gate checks consent, aggregation rules and evidence before anything reaches a verifier, buyer or researcher",
      svg: () => {
        let body = "";
        body += text(80, 200, "Agricultural data", { size: 50, weight: 700 });
        body += text(80, 262, "for sustainability claims", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "The farm owns it. The evidence has to hold up.",
          { size: 22, fill: C.muted },
        );
        ["Consent", "Evidence", "Release gate"].forEach((l, i) => {
          body += pill(80 + i * 190, 380, l, { size: 15, w: 172 });
        });
        body += text(80, 486, "A ledger proves who recorded what, and when.", {
          size: 19,
          fill: C.muted,
        });
        body += text(
          80,
          522,
          "Only independent verification shows it is true.",
          { size: 19, fill: C.muted },
        );
        body += box(940, 150, 260, 110, {
          title: "Farm records",
          sub: "practices · soil tests · fields",
          titleSize: 19,
          subSize: 14,
        });
        body += box(1240, 150, 260, 110, {
          kicker: "CONSENT",
          title: "share ≠ sale",
          sub: "per recipient and purpose",
          titleSize: 19,
          subSize: 14,
          accent: true,
        });
        body += arrow(1070, 264, 1180, 336);
        body += arrow(1370, 264, 1260, 336);
        body += box(1000, 340, 440, 120, {
          kicker: "RELEASE GATE",
          title: "Consent · aggregation · evidence",
          titleSize: 19,
          accent: true,
        });
        ["Verifier", "Buyer", "Researcher"].forEach((t, i) => {
          const x = 940 + i * 200;
          body += box(x, 560, 180, 80, { title: t, titleSize: 18 });
          body += arrow(1220, 464, x + 90, 556, { color: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Evidence levels
    {
      file: "farm-sustainability-evidence-levels.webp",
      placement: 'H2 "Recording Data Is Not the Same as Proving It"',
      alt: "Four evidence levels for farm sustainability data: self-reported, where the farm states it; documented, supported by third-party records such as invoices or equipment logs; independently measured, such as a lab result from a sample taken under a committed sampling plan; independently verified, reviewed and accepted by a verifier or certifier; a blockchain record makes each level tamper-evident but does not raise its level",
      svg: () => {
        let body = "";
        const levels = [
          ["Self-reported", "The farm states it", "Cover crop planted 20 Oct"],
          ["Documented", "Third-party records", "Seed invoice · equipment log"],
          [
            "Independently measured",
            "No stake in the result",
            "Lab result, committed plan",
          ],
          [
            "Independently verified",
            "Reviewed and accepted",
            "Certification decision",
          ],
        ];
        levels.forEach(([t, s, e], i) => {
          const x = 80 + i * 370;
          const h = 200 + i * 70;
          body += `<rect x="${x}" y="${700 - h}" width="330" height="${h}" rx="14" fill="${i === 3 ? C.amber : C.card2}" opacity="${i === 3 ? 0.9 : 1}" stroke="${C.stroke}"/>`;
          body += text(x + 165, 700 - h + 50, t, {
            size: 21,
            weight: 700,
            anchor: "middle",
            fill: i === 3 ? C.bg1 : C.text,
          });
          body += text(x + 165, 700 - h + 84, s, {
            size: 16,
            anchor: "middle",
            fill: i === 3 ? C.bg1 : C.muted,
          });
          body += text(x + 165, 700 - h + 116, e, {
            size: 15,
            anchor: "middle",
            fill: i === 3 ? C.bg1 : C.muted,
          });
        });
        body += box(80, 750, 1440, 80, {
          title:
            "A ledger makes every level tamper-evident. It does not move a record up a level.",
          titleSize: 20,
          dash: "6 6",
        });
        return frame({
          kicker: K,
          title: "Who stands behind each record",
          body,
        });
      },
    },
    // 3 ─ Aggregation gate
    {
      file: "farm-data-aggregation-release-gate.webp",
      placement:
        'H2 "Aggregated Data Is Only Aggregated If No Farm Can Be Identified"',
      alt: "Aggregation release gate results from the article's tests: a two-farm total is withheld because either farm can subtract its own figure; a three-farm total where one farm supplies 81.8 percent is withheld because the total is effectively that farm's number; a three-farm total with no dominant farm is released; thresholds of three producers and a 60 percent maximum share are policy parameters",
      svg: () => {
        let body = "";
        const cases = [
          ["2 farms: 120 + 80", "Withheld", "too few producers", C.red],
          [
            "3 farms: one is 81.8%",
            "Withheld",
            "one producer dominates",
            C.red,
          ],
          ["3 farms: 120 + 80 + 120", "Released", "mean 106.7", C.green],
        ];
        cases.forEach(([t, v, r, col], i) => {
          const x = 80 + i * 490;
          body += box(x, 220, 450, 260, {
            title: t,
            sub: r,
            titleSize: 22,
            subSize: 16,
          });
          body += `<rect x="${x}" y="220" width="450" height="10" rx="4" fill="${col}"/>`;
          body += text(x + 225, 440, v, {
            size: 30,
            weight: 700,
            anchor: "middle",
            fill: col,
          });
        });
        body += text(
          800,
          590,
          "Rules: at least 3 producers · no producer above 60% of the total",
          { size: 22, anchor: "middle" },
        );
        body += text(
          800,
          632,
          "Thresholds are policy inputs set by counsel and data governance, not a legal standard",
          { size: 18, anchor: "middle", fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Before an aggregate leaves the platform",
          body,
        });
      },
    },
    // 4 ─ Reference architecture
    {
      file: "agricultural-data-platform-reference-architecture.webp",
      placement: 'H2 "Reference Architecture"',
      alt: "Reference architecture for an agricultural sustainability data platform: farm management software, labs, equipment and remote sensing feed records through APIs, file imports and oracles into encrypted off-chain storage; a permissioned ledger holds the evidence index of hashes and signers, the consent registry and credential status, with optional anchoring to a public chain; a release gate checks consent, aggregation rules and claim evidence before data or credentials reach verifiers, buyers and researchers",
      svg: () => {
        let body = "";
        [
          "Farm software",
          "Labs",
          "Equipment (ISOXML)",
          "Remote sensing",
        ].forEach((t, i) => {
          body += box(80, 190 + i * 140, 300, 110, { title: t, titleSize: 19 });
          body += arrow(384, 245 + i * 140, 476, 440, { color: C.muted });
        });
        body += box(480, 360, 320, 160, {
          kicker: "OFF-CHAIN",
          title: "Encrypted records",
          sub: "practice logs · soil results · documents",
          titleSize: 20,
          subSize: 14,
        });
        body += box(880, 190, 320, 170, {
          kicker: "PERMISSIONED LEDGER",
          title: "Evidence index · consents · credential status",
          titleSize: 18,
          accent: true,
        });
        body += box(880, 420, 320, 160, {
          kicker: "RELEASE GATE",
          title: "Consent · aggregation · claim checks",
          titleSize: 18,
          accent: true,
        });
        body += arrow(804, 400, 876, 290, { both: true });
        body += arrow(804, 460, 876, 490);
        body += arrow(1040, 364, 1040, 416, { both: true });
        body += box(880, 640, 320, 90, {
          title: "Optional public-chain anchor",
          titleSize: 17,
          dash: "6 6",
        });
        body += arrow(1040, 584, 1040, 636, { color: C.muted, dash: "6 6" });
        ["Verifier", "Buyer", "Researcher"].forEach((t, i) => {
          body += box(1280, 240 + i * 150, 240, 100, {
            title: t,
            titleSize: 19,
          });
          body += arrow(1204, 500, 1276, 290 + i * 150, { color: C.muted });
        });
        return frame({
          kicker: K,
          title: "Records off-chain, proofs and permissions on-chain",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-agricultural-data-platform-sustainability.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Agricultural data platforms for sustainability: farmer consent, evidence integrity and verification",
      svg: () => {
        let body = text(80, 200, "Agricultural data platforms", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "for sustainability", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Farmer consent, evidence integrity and verification",
          { size: 22, fill: C.muted },
        );
        ["Producer consent", "Comparable soil data", "Safe aggregates"].forEach(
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
