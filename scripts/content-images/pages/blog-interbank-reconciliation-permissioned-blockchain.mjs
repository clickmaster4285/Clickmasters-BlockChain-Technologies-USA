import { C, frame, box, text, pill, arrow, path, sequence } from "../lib.mjs";

// Blog post: /blogs/interbank-reconciliation-permissioned-blockchain
// Images are written to public/images/blogs/interbank-reconciliation-permissioned-blockchain/.
// Diagrams only: no vendor logos. Bank names are fictional (Bank A, Bank B).
const K = "Guide · Interbank Reconciliation";

export default {
  slug: "blogs/interbank-reconciliation-permissioned-blockchain",
  contentDir: "blog-interbank-reconciliation-permissioned-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "interbank-reconciliation-permissioned-blockchain-hero.webp",
      placement: "Hero",
      alt: "Interbank reconciliation on a permissioned blockchain: Bank A and Bank B each keep their own record of a payment in their own private collection; only salted hashes of each field reach the shared ledger, where chaincode compares them and records matched, break or one-sided; the money still settles over the existing payment rail",
      svg: () => {
        let body = "";
        body += text(80, 200, "Interbank reconciliation", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "on a permissioned ledger", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "Both banks post their side. The ledger compares hashes.",
          { size: 22, fill: C.muted },
        );
        ["Post", "Hash", "Match", "Investigate"].forEach((l, i) => {
          body += pill(80 + i * 170, 380, l, { size: 15, w: 150 });
        });
        body += text(
          80,
          486,
          "No other bank, and not the operator, sees amounts.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          522,
          "The money still settles over Fedwire, CHIPS or correspondents.",
          { size: 19, fill: C.muted },
        );
        body += box(900, 150, 280, 120, {
          kicker: "BANK A",
          title: "Own record",
          sub: "Private collection",
          titleSize: 21,
          subSize: 15,
        });
        body += box(1240, 150, 280, 120, {
          kicker: "BANK B",
          title: "Own record",
          sub: "Private collection",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(1040, 274, 1150, 376, { label: "hashes", lx: -40 });
        body += arrow(1380, 274, 1270, 376, { label: "hashes", lx: 40 });
        body += box(960, 380, 500, 120, {
          kicker: "SHARED LEDGER",
          title: "Compare field by field",
          sub: "amount · currency · value date · agents",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += arrow(1210, 504, 1210, 566);
        body += box(960, 570, 500, 90, {
          title: "MATCHED · BREAK (amount) · ONE_SIDED",
          titleSize: 18,
        });
        body += box(900, 700, 620, 70, {
          kicker: "OFF-LEDGER",
          title: "Settlement rail · payment messages · case notes",
          titleSize: 17,
          dash: "6 6",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Reference architecture
    {
      file: "interbank-reconciliation-fabric-reference-architecture.webp",
      placement:
        'H2 "A Hyperledger Fabric Reference Architecture for Interbank Reconciliation"',
      alt: "Hyperledger Fabric reference architecture for interbank reconciliation: inside each member bank, the payment hub and booking system feed an integration adapter that normalizes ISO 20022 fields and submits through the Fabric Gateway to the bank's own peers, which hold the shared channel ledger and the bank's implicit private collection; a certificate authority with an HSM issues the bank's identities; the network operator runs ordering nodes and the participant registry; ledger events flow back to each bank's reconciliation workbench; an optional auditor peer has read access to statuses and hashes",
      svg: () => {
        let body = "";
        const bank = (x, name) => {
          let s = box(x, 190, 560, 470, {
            kicker: name,
            title: " ",
            titleSize: 10,
            top: true,
            dash: "6 6",
          });
          s += box(x + 24, 250, 240, 86, {
            title: "Payment hub",
            sub: "pacs.008 / pacs.009 · camt.054",
            titleSize: 18,
            subSize: 13,
          });
          s += box(x + 296, 250, 240, 86, {
            title: "Recon workbench",
            sub: "Exceptions, ageing, cases",
            titleSize: 18,
            subSize: 13,
          });
          s += box(x + 24, 380, 512, 86, {
            title: "Integration adapter",
            sub: "Normalize fields · outbox · Gateway client · event listener",
            titleSize: 18,
            subSize: 13,
            accent: true,
          });
          s += arrow(x + 144, 340, x + 144, 376);
          s += arrow(x + 416, 376, x + 416, 340, { color: C.muted });
          s += box(x + 24, 510, 330, 120, {
            title: "Peers (2+)",
            sub: "Channel ledger · own implicit collection · chaincode",
            titleSize: 18,
            subSize: 13,
          });
          s += box(x + 380, 510, 156, 120, {
            title: "Fabric CA",
            sub: "HSM-backed keys",
            titleSize: 17,
            subSize: 13,
          });
          s += arrow(x + 190, 470, x + 190, 506, {
            label: "Gateway",
            lx: 46,
            ly: 4,
          });
          return s;
        };
        body += bank(80, "MEMBER BANK A");
        body += bank(960, "MEMBER BANK B");
        body += box(660, 250, 280, 150, {
          kicker: "OPERATOR",
          title: "Ordering service",
          sub: "Raft or BFT nodes · participant registry",
          titleSize: 19,
          subSize: 14,
        });
        body += box(660, 450, 280, 110, {
          kicker: "OPTIONAL",
          title: "Auditor peer",
          sub: "Read-only: statuses and hashes",
          titleSize: 18,
          subSize: 14,
          dash: "6 6",
        });
        body += path(
          [
            [270, 634],
            [270, 690],
            [620, 690],
            [620, 330],
            [656, 330],
          ],
          { color: C.muted },
        );
        body += path(
          [
            [1150, 634],
            [1150, 690],
            [980, 690],
            [980, 330],
            [944, 330],
          ],
          { color: C.muted },
        );
        body += text(
          800,
          750,
          "Hashes, statuses and revision history are on the shared ledger. Amounts, references and messages stay inside each bank.",
          { size: 17, fill: C.muted, anchor: "middle" },
        );
        body += text(
          800,
          786,
          "Settlement itself runs over the existing payment rail, outside this network.",
          { size: 17, fill: C.muted, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "Reference architecture on Hyperledger Fabric",
          body,
        });
      },
    },
    // 3 ─ Privacy topology growth
    {
      file: "fabric-privacy-topology-scaling.webp",
      placement:
        'H2 "Choosing the Privacy Topology: Channels, Collections or Hashes"',
      alt: "Bar chart comparing how many private channels or collections a bank reconciliation network needs: with pairwise channels or pairwise collections the count is n times n minus one over two, which is 10 for 5 banks, 45 for 10 banks, 561 for 34 banks and 4,950 for 100 banks; with each bank's implicit collection and hash matching it equals the number of banks: 5, 10, 34 and 100, created automatically",
      svg: () => {
        let body = "";
        const rows = [
          [5, 10],
          [10, 45],
          [34, 561],
          [100, 4950],
        ];
        const x0 = 330;
        const maxW = 1080;
        const scale = (v) =>
          Math.max(6, (Math.log10(v + 1) / Math.log10(4951)) * maxW);
        rows.forEach(([n, pair], i) => {
          const y = 240 + i * 140;
          body += text(300, y + 44, `${n} banks`, {
            size: 24,
            weight: 700,
            anchor: "end",
          });
          body += `<rect x="${x0}" y="${y}" width="${scale(pair)}" height="40" rx="8" fill="${C.amber}" opacity="0.85"/>`;
          body += text(
            x0 + scale(pair) + 16,
            y + 28,
            pair.toLocaleString("en-US"),
            {
              size: 20,
              weight: 700,
            },
          );
          body += `<rect x="${x0}" y="${y + 52}" width="${scale(n)}" height="40" rx="8" fill="${C.blue}" opacity="0.85"/>`;
          body += text(x0 + scale(n) + 16, y + 80, String(n), {
            size: 20,
            weight: 700,
          });
        });
        body += `<rect x="330" y="808" width="18" height="18" rx="4" fill="${C.amber}"/>`;
        body += text(
          358,
          823,
          "Pairwise channels or pairwise collections: n(n−1)/2",
          {
            size: 17,
            fill: C.muted,
          },
        );
        body += `<rect x="900" y="808" width="18" height="18" rx="4" fill="${C.blue}"/>`;
        body += text(
          928,
          823,
          "Implicit collections + hash matching: n (automatic)",
          {
            size: 17,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "Private channels or collections needed as the network grows",
          subtitle:
            "Bar length on a log scale · 34 banks was the size of SWIFT's 2018 test",
          body,
        });
      },
    },
    // 4 ─ Matching sequence
    {
      file: "interbank-reconciliation-hash-matching-sequence.webp",
      placement: 'H2 "Matching Both Sides on Hashes"',
      alt: "Sequence diagram of hash matching: Bank A's adapter submits PostSide with the record in transient data, endorsed only by Bank A's peer, which writes each field to Bank A's implicit collection while the hashes go to the channel ledger; Bank B does the same with an amount that has charges deducted; Bank B calls Reconcile, chaincode compares the hashes field by field and records BREAK on amount; after investigation Bank B posts a corrected side as revision 2, Reconcile records MATCHED, and both workbenches close the item from the ledger events",
      svg: () => {
        const parts = [
          { id: "a", label: "Bank A adapter", sub: "Gateway client" },
          { id: "pa", label: "Bank A peer", sub: "Own collection" },
          {
            id: "l",
            label: "Shared ledger",
            sub: "Hashes + status",
            accent: true,
          },
          { id: "pb", label: "Bank B peer", sub: "Own collection" },
          { id: "b", label: "Bank B adapter", sub: "Gateway client" },
        ];
        const msgs = [
          { from: "a", to: "pa", label: "PostSide (transient)" },
          { from: "pa", to: "l", label: "field hashes only" },
          { from: "b", to: "pb", label: "PostSide, amount − charges" },
          { from: "pb", to: "l", label: "field hashes only" },
          { from: "b", to: "l", label: "Reconcile" },
          { from: "l", self: true, label: "BREAK: amount", color: C.red },
          {
            from: "l",
            to: "a",
            label: "event → workbench",
            dash: "6 6",
            color: C.muted,
          },
          { from: "b", to: "pb", label: "PostSide revision 2 (corrected)" },
          { from: "b", to: "l", label: "Reconcile" },
          { from: "l", self: true, label: "MATCHED", color: C.green },
          {
            from: "l",
            to: "b",
            label: "event → close item",
            dash: "6 6",
            color: C.muted,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 180,
          rowH: 50,
          headH: 76,
        });
        body += text(
          80,
          872,
          "Fictional banks · no amount, UETR or BIC is written to public state or events",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "A break and its correction, step by step",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-interbank-reconciliation-permissioned-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Interbank reconciliation on a permissioned blockchain: a Hyperledger Fabric design for banks",
      svg: () => {
        let body = text(80, 200, "Interbank reconciliation", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "on a permissioned ledger", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "A Hyperledger Fabric design for banks", {
          size: 22,
          fill: C.muted,
        });
        ["Private sides", "Hash matching", "ISO 20022"].forEach((l, i) => {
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
