import {
  C,
  frame,
  box,
  text,
  pill,
  arrow,
  path,
  rect,
  sequence,
} from "../lib.mjs";

// Blog post: /blogs/blockchain-data-sharing-marketplace
// Images are written to public/images/blogs/blockchain-data-sharing-marketplace/.
// Diagrams only: no vendor logos. The sequence diagram is the article's
// fictional "Harbourline Data Cooperative" example.
const K = "Guide · Blockchain Data Sharing";

export default {
  slug: "blogs/blockchain-data-sharing-marketplace",
  contentDir: "blog-blockchain-data-sharing-marketplace-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-data-sharing-marketplace-hero.webp",
      placement: "Hero",
      alt: "Blockchain data sharing for a data marketplace: datasets, catalog, access gateway and delivery stay off-chain, while the ledger records listing IDs, manifest hashes, licence terms, payments, revocations and anchored audit-log roots",
      svg: () => {
        let body = "";
        body += text(80, 200, "Blockchain data", { size: 54, weight: 700 });
        body += text(80, 266, "sharing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "Architecture for a data marketplace", {
          size: 23,
          fill: C.muted,
        });
        [
          "Data stays off-chain",
          "Licences as policy",
          "Short-lived access grants",
          "Anchored audit logs",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 360, 384 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 340,
          });
        });
        body += text(
          80,
          568,
          "A hash on a ledger proves a file has not changed. It does not prove who owns it.",
          { size: 19, fill: C.muted },
        );
        // right: off-chain stack over an on-chain strip
        body += rect(960, 130, 540, 470, {
          fill: "rgba(21,31,54,0.55)",
          stroke: C.stroke,
          dash: "6 6",
          r: 14,
        });
        body += text(984, 166, "OFF-CHAIN", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        [
          ["Encrypted datasets", "Provider or cloud storage"],
          ["Catalog + licences", "Metadata, policies, search"],
          ["Access gateway", "Identity, grants, revocation"],
          ["Delivery API", "Files, queries, compute jobs"],
        ].forEach(([t, s], i) => {
          body += box(990, 186 + i * 100, 480, 82, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 14,
          });
        });
        body += arrow(1230, 604, 1230, 646);
        body += box(960, 650, 540, 110, {
          kicker: "ON-CHAIN",
          title: "IDs, hashes, licences, payments",
          sub: "Revocations and audit-log roots",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ On-chain / off-chain architecture
    {
      file: "data-marketplace-on-chain-off-chain-architecture.webp",
      placement:
        'H2 "Reference Architecture: What Runs On-Chain and Off-Chain"',
      alt: "Data marketplace reference architecture: providers onboard through identity verification and dataset ingestion that builds a manifest; the catalog indexes metadata and machine-readable licence policies for search; buyers sign in through enterprise single sign-on; the access gateway checks the licence and issues short-lived grants; the delivery API serves files, queries or compute results from encrypted storage; an append-only access log is batched into Merkle roots. The ledger below records listing IDs, manifest hashes, licence terms hashes, licence start and expiry, payments and revenue shares, revocations and the anchored log roots",
      svg: () => {
        let body = "";
        const y1 = 230,
          h = 120;
        const cols = [
          [
            "Provider onboarding",
            "KYB, dataset ingestion, manifest of file hashes",
          ],
          [
            "Catalog + policy",
            "DCAT / schema.org metadata, ODRL licence offers, search",
          ],
          [
            "Access gateway",
            "SSO identity, licence check, 15-min grants, revocation",
          ],
          [
            "Delivery",
            "API, signed URLs or compute jobs from encrypted storage",
          ],
        ];
        cols.forEach(([t, s], i) => {
          const x = 80 + i * 365;
          body += box(x, y1, 330, h, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 15,
            accent: i === 2,
          });
          if (i < 3) body += arrow(x + 332, y1 + h / 2, x + 361, y1 + h / 2);
        });
        body += box(80, 410, 330, 100, {
          title: "Providers",
          sub: "Data stays in their storage or encrypted cloud",
          titleSize: 19,
          subSize: 14,
          dash: "6 6",
        });
        body += arrow(245, 406, 245, y1 + h + 4, { color: C.muted });
        body += box(810, 410, 330, 100, {
          title: "Buyers",
          sub: "Sign in with their company's identity provider",
          titleSize: 19,
          subSize: 14,
          dash: "6 6",
        });
        body += arrow(975, 406, 975, y1 + h + 4, { color: C.muted });
        body += box(1175, 410, 330, 100, {
          title: "Access log",
          sub: "Hash-chained entries, batched into Merkle roots",
          titleSize: 19,
          subSize: 14,
        });
        body += arrow(1340, y1 + h, 1340, 406, { color: C.muted });
        // ledger strip
        body += box(80, 600, 1425, 150, {
          kicker: "ON-CHAIN LEDGER: SHARED EVIDENCE, NOT STORAGE",
          title:
            "Listing ID · manifest hash · licence terms hash · start + expiry · payment + revenue shares · revocations · log roots",
          titleSize: 20,
          accent: true,
        });
        const lbl = (x, y, t) =>
          text(x, y, t, { size: 14, fill: C.amber, weight: 600 });
        body += arrow(610, y1 + h, 610, 596, { dash: "5 5" });
        body += lbl(622, 470, "listings + licences");
        body += arrow(1157, 596, 1157, y1 + h + 4, { dash: "5 5" });
        body += lbl(1169, 560, "reads licence state");
        body += arrow(1340, 510, 1340, 596, { dash: "5 5" });
        body += lbl(1352, 560, "log roots");
        body += text(
          80,
          808,
          "Personal data, dataset contents and descriptive labels stay off the chain in every design.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What runs on-chain and what stays off-chain",
          subtitle:
            "The ledger records agreements and evidence; conventional systems hold and serve the data",
          body,
        });
      },
    },
    // 3 ─ Access lifecycle
    {
      file: "data-access-grant-revocation-timeline.webp",
      placement: 'H2 "Time-Limited Access, Revocation and Expiry"',
      alt: "Timeline of a 90-day dataset licence: the licence is recorded on day 0; the gateway issues 15-minute access grants on request; on day 40 the licence is revoked, and a grant issued minutes earlier is refused at the delivery API because revocation is re-checked there; new grants are refused; day 90 would have been the expiry. Files downloaded before revocation cannot be recalled, so licence terms, watermarking and audits cover reuse",
      svg: () => {
        let body = "";
        const y = 430,
          x0 = 250,
          x1 = 1350;
        body += path(
          [
            [x0, y],
            [x1, y],
          ],
          { color: C.stroke, noHead: true, sw: 4 },
        );
        const X = (d) => x0 + ((x1 - x0) * d) / 90;
        // grants
        for (let d = 4; d < 40; d += 4) {
          body += rect(X(d) - 9, y - 36, 18, 28, {
            fill: C.amberDim,
            stroke: C.amber,
            r: 4,
          });
        }
        body += text(X(20), y - 58, "15-minute grants issued on request", {
          size: 16,
          anchor: "middle",
          fill: C.amber,
          weight: 600,
        });
        const mark = (d, t, s, col, up) => {
          body += `<circle cx="${X(d)}" cy="${y}" r="11" fill="${col}"/>`;
          body += box(X(d) - 150, up ? y - 250 : y + 40, 300, 120, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 14,
            stroke: col,
          });
        };
        mark(
          0,
          "Day 0: licence recorded",
          "Terms hash, version, start, expiry on-chain",
          C.green,
          false,
        );
        mark(
          40,
          "Day 40: revoked",
          "Revocation event indexed by the gateway",
          C.red,
          false,
        );
        mark(90, "Day 90: expiry", "Would have ended here", C.muted, false);
        body += box(X(40) + 40, y - 236, 420, 130, {
          title: "Grant issued at 10:52, used at 11:01",
          sub: "Refused: the delivery API re-checks revocation, not just the grant's expiry",
          titleSize: 18,
          subSize: 14,
          stroke: C.red,
        });
        body += path(
          [
            [X(40) + 250, y - 106],
            [X(40) + 250, y - 60],
            [X(40) + 12, y - 14],
          ],
          { color: C.red, dash: "5 5" },
        );
        body += box(80, 650, 1440, 120, {
          title: "What revocation cannot do",
          sub: "Recall copies already downloaded. Licence terms, watermarking, audits and compute-to-data cover reuse.",
          titleSize: 20,
          subSize: 16,
          dash: "6 6",
        });
        return frame({
          kicker: K,
          title: "Time-limited access and revocation",
          subtitle:
            "Illustrative 90-day licence; grant length and indexing delay are design choices",
          body,
        });
      },
    },
    // 4 ─ Sequence
    {
      file: "data-marketplace-hypothetical-sequence.webp",
      placement:
        'H2 "A Hypothetical Enterprise Data Marketplace, Step by Step"',
      alt: "Sequence diagram of the fictional Harbourline Data Cooperative example: a terminal operator registers a dataset version with a manifest hash; the catalog publishes searchable metadata and a licence offer; the buyer searches and requests a 90-day licence; the licence and payment confirmation are recorded on the ledger; the access gateway issues short-lived grants and the buyer downloads through the delivery API; access events are logged and their Merkle root anchored; revenue shares are recorded and paid out; the licence expires or is revoked and further grants are refused",
      svg: () => {
        const parts = [
          { id: "prov", label: "Provider", sub: "Terminal operator" },
          {
            id: "cat",
            label: "Catalog + policy",
            sub: "Search, licence offers",
          },
          { id: "ledger", label: "Ledger", sub: "Permissioned", accent: true },
          { id: "gw", label: "Access gateway", sub: "Grants + delivery" },
          { id: "buyer", label: "Buyer", sub: "Freight forwarder" },
        ];
        const msgs = [
          { from: "prov", to: "cat", label: "1 · Register version + manifest" },
          {
            from: "cat",
            to: "ledger",
            label: "Listing ID + manifest hash",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "buyer",
            to: "cat",
            label: "2–3 · Search, open listing, read offer",
          },
          {
            from: "buyer",
            to: "cat",
            label: "4 · Accept 90-day licence terms",
          },
          {
            from: "cat",
            to: "ledger",
            label: "5 · Licence + payment confirmation",
          },
          {
            from: "buyer",
            to: "gw",
            label: "6 · Request grant → download",
            color: C.green,
          },
          {
            from: "gw",
            self: true,
            label: "7 · Log access; anchor Merkle root",
          },
          {
            from: "ledger",
            to: "prov",
            label: "8 · Revenue shares → payout",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "gw",
            to: "buyer",
            label: "9 · Expired or revoked: grant refused",
            color: C.red,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 190,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          812,
          "Fictional cooperative · aggregated, non-personal data · illustrative terms",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Hypothetical flow: Harbourline Data Cooperative",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-data-sharing-marketplace.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain data sharing: architecture, access control and provenance for a data marketplace",
      svg: () => {
        let body = text(80, 200, "Blockchain data", { size: 54, weight: 700 });
        body += text(80, 266, "sharing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Architecture for a data marketplace", {
          size: 22,
          fill: C.muted,
        });
        ["Access control", "Provenance", "Licensing"].forEach((l, i) => {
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
