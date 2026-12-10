import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Data Marketplace";

export default {
  slug: "blockchain-data-marketplace-platform",
  contentDir: "blockchain-data-marketplace-platform-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-data-marketplace-licences-hub.webp",
      placement: "Hero",
      alt: "Blockchain data marketplace development: a shared ledger records four things, listings with a dataset manifest hash and licence terms hash, time-limited licences paid in a stablecoin, key release or compute jobs that run only after a licence check, and revenue shares owed to each seller; the datasets stay encrypted off-chain or in the seller's environment and no personal data goes on the chain",
      svg: () => {
        let body = "";
        body += text(80, 236, "Licences on the ledger,", { size: 50, weight: 700 });
        body += text(80, 296, "data off the chain", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Dataset listings, stablecoin payments\nand access checks that sellers, buyers\nand auditors can all verify.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        const b = [
          ["Listings", "Manifest hash and\nlicence terms hash"],
          ["Licences", "Paid in a stablecoin,\nwith an expiry date"],
          ["Access checks", "Key release or compute\njob after the check"],
          ["Revenue shares", "Amounts owed to each\nseller, withdrawn"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 2 });
        });
        body += text(720, 640, "Datasets stay encrypted off-chain or with the seller", { size: 18, fill: C.muted });
        body += text(720, 676, "No personal data on-chain · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "data-marketplace-architecture-key-release.webp",
      heading: "Architecture: Listings, Licences, Key Release and Compute-to-Data",
      placement: 'H2 "Architecture: Listings, Licences, Key Release and Compute-to-Data"',
      alt: "Blockchain data marketplace architecture in six parts: the seller is verified off-chain and lists a dataset with a manifest hash, licence terms hash, price and period; files are encrypted with a key per version and stored where the seller chooses, or stay with the seller for compute-only listings; the buyer pays in a stablecoin and confirms the terms hash, and the licence contract records the expiry and the amounts owed; a key service or compute gateway checks that the licence is valid, not revoked and not paused before releasing a short-lived key or running an approved job; the buyer checks the file against the manifest hash or receives only results; and an indexer builds seller reports while sellers withdraw what they are owed",
      svg: () => {
        let body = "";
        const steps = [
          ["List", "Manifest hash,\nterms hash,\nprice, period"],
          ["Encrypt + store", "Key per version;\nseller's storage\nor seller's node"],
          ["Buy licence", "Stablecoin paid;\nterms hash\nconfirmed"],
          ["Check licence", "Valid, not revoked,\nmarket not paused"],
          ["Deliver", "Short-lived key,\nor approved job\nresults only"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 290;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 3 });
          if (i < 4) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 580, 700, 180, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 628, "On the chain", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 668, "Listing IDs, manifest and terms hashes,\nprices, licence expiry, revocations,\namounts owed, pause state", { size: 18, fill: C.text, lh: 28 });
        body += rect(820, 580, 700, 180, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 628, "Off the chain", { size: 22, weight: 700 });
        body += text(850, 668, "Datasets, decryption keys, licence text,\nidentities, consent records, job logs,\nany personal data", { size: 18, fill: C.muted, lh: 28 });
        body += text(80, 820, "6. An indexer turns contract events into seller reports; sellers withdraw what they are owed.", { size: 18, fill: C.dim });
        return frame({ kicker: K, title: "The contract records the licence; services around it deliver", body });
      },
    },
    // 3 ─ Access models
    {
      file: "data-marketplace-access-models.webp",
      heading: "Three Access Models: Download, Compute-to-Data and Aggregated Results",
      placement: 'H2 "Three Access Models: Download, Compute-to-Data and Aggregated Results"',
      alt: "Three access models for a blockchain data marketplace: a licensed download, where the buyer gets an encrypted file and a short-lived key and checks it against the manifest hash, suited to non-personal data but unable to stop copying after decryption; compute-to-data, where an approved algorithm runs where the data sits and only checked results leave, suited to sensitive data; and aggregated or synthetic results prepared by the seller for wide distribution without record-level detail; the licence decides who may access a dataset and the access model decides what the buyer gets",
      svg: () => {
        let body = "";
        const cols = [
          ["Licensed download", "Encrypted file and a\nshort-lived key after\nthe licence check", ["Buyer checks manifest hash", "For non-personal data", "Watermarks trace leaks", "Cannot stop copying"]],
          ["Compute-to-data", "Approved algorithm runs\nwhere the data sits;\nonly results leave", ["Seller approves each job", "Output checks before release", "Isolated runs, no egress", "Still GDPR processing"]],
          ["Aggregated results", "Statistics or synthetic\nrecords prepared by\nthe seller", ["Wide distribution", "No record-level detail", "Minimum group sizes", "Seller controls the output"]],
        ];
        cols.forEach(([t, s, items], i) => {
          const x = 80 + i * 490;
          body += rect(x, 210, 460, 520, { r: 14, stroke: i === 1 ? C.amber : C.stroke, fill: i === 1 ? "#1f2033" : C.card });
          body += text(x + 30, 262, t, { size: 28, weight: 700, fill: i === 1 ? C.amber : C.text });
          body += text(x + 30, 302, s, { size: 18, fill: C.muted, lh: 27 });
          items.forEach((it, j) => {
            body += text(x + 30, 430 + j * 56, "•  " + it, { size: 19, fill: C.text });
          });
        });
        body += text(80, 790, "The licence decides who may access a dataset; the access model decides what they get.", { size: 19, weight: 600, fill: C.amber });
        body += text(80, 836, "Choose per dataset, not per marketplace. Checked 10 Dec 2026.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "What the buyer actually receives", body });
      },
    },
    // 4 ─ Personal data
    {
      file: "data-marketplace-personal-data-off-chain.webp",
      heading: "Personal Data, GDPR and US Privacy Laws",
      placement: 'H2 "Personal Data, GDPR and US Privacy Laws"',
      alt: "How a blockchain data marketplace keeps personal data off the chain: the ledger holds only listing IDs, hashes of non-personal manifests and licence terms, prices and dates; identities, consent records and datasets live in stores that can delete; a deletion request leads the seller to remove the records, publish a new dataset version with a new manifest hash and destroy the old version's keys; rules checked on 10 December 2026 include the GDPR and EDPB Guidelines 02/2025 version 2.0, under which keyed or salted hashes of personal data are still personal data, the California Consumer Privacy Act, the California Delete Act DROP platform and the DOJ data brokerage rules at 28 CFR Part 202",
      svg: () => {
        let body = "";
        body += rect(80, 210, 700, 250, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 262, "On the chain: never personal data", { size: 24, weight: 700, fill: C.amber });
        ["Listing IDs and licence expiry dates", "Hashes of non-personal manifests", "Hashes of licence terms", "Prices, payments, revocations"].forEach((s, j) => {
          body += text(110, 314 + j * 38, "•  " + s, { size: 19, fill: C.text });
        });
        body += rect(820, 210, 700, 250, { r: 14, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 262, "Off the chain: stores that can delete", { size: 24, weight: 700 });
        ["Seller and buyer identities, KYC", "Consent and opt-out records", "Datasets and their keys", "Hashes of personal data too"].forEach((s, j) => {
          body += text(850, 314 + j * 38, "•  " + s, { size: 19, fill: C.muted });
        });
        const steps = [
          ["Request", "A person asks\nfor deletion"],
          ["Remove", "Seller deletes\ntheir records"],
          ["New version", "New manifest\nhash published"],
          ["Destroy keys", "Old version can\nno longer release"],
        ];
        const w = 330, gap = 40;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 540;
          body += numCircle(x + 30, y - 24, i + 1);
          body += box(x, y, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 3 });
          if (i < 3) body += arrow(x + w + 4, y + 75, x + w + gap - 4, y + 75);
        });
        body += text(80, 770, "GDPR + EDPB Guidelines 02/2025 v2.0 · CCPA · Delete Act (DROP) · 28 CFR Part 202", { size: 18, fill: C.text });
        body += text(80, 812, "Checked 10 Dec 2026. Not legal advice; your counsel and DPO decide.", { size: 17, fill: C.dim });
        return frame({ kicker: K, title: "Personal data stays where it can be deleted", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-data-marketplace-platform.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain data marketplace development: dataset licences and stablecoin payments on a ledger, key release and compute-to-data access, with personal data kept off the chain",
      svg: () => {
        let body = text(80, 220, "Blockchain Data", { size: 54, weight: 700 });
        body += text(80, 286, "Marketplace", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Licences on the ledger, data off the chain", { size: 22, fill: C.muted });
        ["Dataset licences", "Stablecoin payments", "Key release", "Compute-to-data", "No personal data"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
