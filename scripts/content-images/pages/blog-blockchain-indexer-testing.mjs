import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/blockchain-indexer-testing
// Images are written to public/images/blogs/blockchain-indexer-testing/.
// Diagrams only: hypothetical block numbers and shortened hashes, no logos.
const K = "Guide · Blockchain Indexer Testing";

export default {
  slug: "blogs/blockchain-indexer-testing",
  contentDir: "blog-blockchain-indexer-testing-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-indexer-testing-hero.webp",
      placement: "Hero",
      alt: "Blockchain indexer testing: blocks and logs flow from the chain through the indexer, which decodes events and applies rules, into a database of entities and checkpoints that serves the API and app; tests cover reorg rollback, idempotent writes, gap detection and a clean-rebuild comparison",
      svg: () => {
        let body = "";
        body += text(80, 200, "Blockchain indexer", { size: 52, weight: 700 });
        body += text(80, 264, "testing", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Reorgs, event replay and data consistency", {
          size: 23,
          fill: C.muted,
        });
        [
          "Reorg rollback",
          "Idempotent writes",
          "Gap detection",
          "Clean-rebuild check",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "The chain is the source of truth. The indexer is a copy to verify.",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["Chain", "Blocks, receipts, logs"],
          ["Indexer", "Fetch, decode, apply rules"],
          ["Database", "Entities and checkpoint"],
          ["API and app", "What users actually see"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 1,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Reorg rollback and replay
    {
      file: "indexer-reorg-rollback-replay.webp",
      placement: 'H2 "What Can Go Wrong in a Blockchain Indexer"',
      alt: "Hypothetical reorg handled by an indexer: the indexer has stored blocks 97 to 100, with block 99 as hash 0xa1 and block 100 as hash 0xb2; the network switches to a branch where block 99 is 0xc3 and block 100 is 0xd4, both built on block 98; when block 101 arrives its parent hash does not match the stored block 100, so the indexer walks back to common ancestor 98, deletes rows from 0xa1 and 0xb2, replays 0xc3, 0xd4 and 101, and the test asserts that no rows reference the orphaned hashes and the database equals a clean rebuild",
      svg: () => {
        let body = "";
        const BW = 190;
        const blk = (x, y, n, h, o = {}) =>
          box(x, y, BW, 96, {
            title: `Block ${n}`,
            sub: h,
            titleSize: 20,
            subSize: 16,
            ...o,
          });
        // Rows
        body += text(80, 205, "Indexed (old branch)", {
          size: 18,
          weight: 700,
          fill: C.muted,
        });
        body += text(80, 395, "Canonical (new branch)", {
          size: 18,
          weight: 700,
          fill: C.green,
        });
        body += blk(80, 225, 97, "0x5e…");
        body += blk(310, 225, 98, "0x7f… ancestor");
        body += blk(560, 225, 99, "0xa1… orphaned", {
          stroke: C.red,
          dash: "6 5",
        });
        body += blk(790, 225, 100, "0xb2… orphaned", {
          stroke: C.red,
          dash: "6 5",
        });
        body += blk(560, 415, 99, "0xc3…", { accent: true });
        body += blk(790, 415, 100, "0xd4…", { accent: true });
        body += blk(1020, 415, 101, "parent 0xd4…", { accent: true });
        body += arrow(274, 273, 306, 273);
        body += arrow(504, 273, 556, 273);
        body += arrow(754, 273, 786, 273);
        body += path(
          [
            [405, 325],
            [405, 463],
            [556, 463],
          ],
          {},
        );
        body += arrow(754, 463, 786, 463);
        body += arrow(984, 463, 1016, 463);
        // Mismatch note
        body += rect(1020, 225, 420, 96, {
          r: 12,
          fill: "rgba(248,113,113,0.07)",
          stroke: C.red,
          sw: 1.5,
        });
        body += text(1040, 262, "Block 101 parent ≠ stored 100", {
          size: 19,
          weight: 700,
          fill: C.red,
        });
        body += text(1040, 294, "parent 0xd4…, stored 0xb2… → reorg", {
          size: 16,
          fill: C.muted,
        });
        // Steps
        const steps = [
          ["1  Detect", "Parent-hash mismatch"],
          ["2  Walk back", "Find ancestor 98"],
          ["3  Roll back", "Delete 0xa1, 0xb2 rows"],
          ["4  Replay", "Index 0xc3, 0xd4, 101"],
        ];
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 360, 580, 330, 96, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 16,
            accent: i === 3,
          });
          if (i < 3) body += arrow(414 + i * 360, 628, 436 + i * 360, 628);
        });
        body += text(
          80,
          760,
          "Test asserts: zero rows reference 0xa1 or 0xb2, and the database equals a clean rebuild to block 101.",
          { size: 19, fill: C.text },
        );
        body += text(
          80,
          800,
          "Hypothetical EVM example. Chains with deterministic finality, such as CometBFT, do not reorg committed blocks.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Reorg: roll back by hash, then replay",
          body,
        });
      },
    },
    // 3 ─ Test harness with clean-rebuild oracle
    {
      file: "indexer-test-harness-clean-rebuild.webp",
      placement: 'H2 "A Testing Strategy for Blockchain Indexers"',
      alt: "Indexer test harness: a local chain such as Anvil, which can reorganise blocks on demand, feeds a fault-injecting RPC proxy that drops connections, returns empty or range-limited responses and serves lagging data; the indexer under test reads through the proxy and writes database A, while a clean indexer reads the same chain with no faults and writes database B; a comparison of table hashes at the same block passes only if the two databases match",
      svg: () => {
        let body = "";
        const B = (x, y, w, t, s, o = {}) =>
          box(x, y, w, 110, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            ...o,
          });
        body += B(
          80,
          300,
          320,
          "Local chain",
          "e.g. Anvil: anvil_reorg, anvil_mine",
        );
        body += B(
          520,
          190,
          340,
          "Fault-injecting RPC proxy",
          "Drops, empty results, range limits",
          { stroke: C.red, dash: "6 5" },
        );
        body += B(
          960,
          190,
          300,
          "Indexer under test",
          "Same build as production",
          { accent: true },
        );
        body += B(960, 410, 300, "Clean indexer", "Same chain, no faults");
        body += B(1340, 190, 180, "Database A", "After faults");
        body += B(1340, 410, 180, "Database B", "Reference");
        // Flows
        body += path(
          [
            [400, 330],
            [460, 330],
            [460, 245],
            [516, 245],
          ],
          {},
        );
        body += path(
          [
            [400, 380],
            [460, 380],
            [460, 465],
            [956, 465],
          ],
          {},
        );
        body += arrow(864, 245, 956, 245);
        body += arrow(1264, 245, 1336, 245);
        body += arrow(1264, 465, 1336, 465);
        // Compare
        body += path(
          [
            [1524, 245],
            [1560, 245],
            [1560, 615],
            [1104, 615],
          ],
          {},
        );
        body += path(
          [
            [1430, 524],
            [1430, 615],
          ],
          { noHead: true },
        );
        body += box(520, 560, 580, 110, {
          title: "Compare table hashes at the same block",
          sub: "Pass only if A = B. Any diff is a defect.",
          titleSize: 21,
          subSize: 17,
          accent: true,
        });
        body += text(
          80,
          760,
          "Inject: reorgs, disconnects, duplicate delivery, crashes mid-batch, replays from old checkpoints.",
          { size: 19, fill: C.text },
        );
        body += text(
          80,
          800,
          "Ignore only fields that are legitimately non-deterministic, such as ingestion timestamps.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Clean rebuild as the test oracle",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-indexer-testing.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to test blockchain indexers: reorgs, event replay and on-chain data consistency",
      svg: () => {
        let body = text(80, 200, "Blockchain indexer", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "testing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Reorgs, event replay and data consistency", {
          size: 22,
          fill: C.muted,
        });
        ["Reorg rollback", "Idempotency", "Reconciliation"].forEach((l, i) => {
          body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
