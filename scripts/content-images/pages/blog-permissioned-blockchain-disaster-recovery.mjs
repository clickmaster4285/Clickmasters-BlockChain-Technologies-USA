import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/permissioned-blockchain-disaster-recovery
// Images are written to public/images/blogs/permissioned-blockchain-disaster-recovery/.
// Diagrams only: no vendor logos. The consortium shown is illustrative, not a client network.
const K = "Guide · Permissioned Blockchain Disaster Recovery";

export default {
  slug: "blogs/permissioned-blockchain-disaster-recovery",
  contentDir: "blog-permissioned-blockchain-disaster-recovery-seo",
  images: [
    // 1 ─ Hero
    {
      file: "permissioned-blockchain-disaster-recovery-hero.webp",
      placement: "Hero",
      alt: "Permissioned blockchain disaster recovery: the shared ledger survives on other members' nodes, while each member must recover its own keys, certificate authority, private data, state databases and application records",
      svg: () => {
        let body = "";
        body += text(80, 200, "Permissioned blockchain", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "disaster recovery", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "The ledger survives. Your member data may not.",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Hyperledger Fabric",
          "Hyperledger Besu",
          "Raft · BFT · QBFT",
          "Consortium drills",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Recover identities and data without forking the chain.",
          {
            size: 19,
            fill: C.muted,
          },
        );
        // right: shared ledger vs member-only items
        body += box(900, 130, 600, 130, {
          kicker: "SHARED BY MEMBERS",
          title: "Blocks and channel configuration",
          titleSize: 21,
          stroke: C.green,
        });
        const own = [
          "Keys and TLS",
          "Certificate authority",
          "Private data",
          "State database",
          "Application records",
          "Runbooks",
        ];
        body += rect(900, 300, 600, 380, {
          fill: "rgba(245,165,36,0.05)",
          stroke: C.amber,
          dash: "6 6",
        });
        body += text(924, 334, "ONLY YOU HOLD", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        own.forEach((l, i) => {
          body += box(
            924 + (i % 2) * 290,
            356 + Math.floor(i / 2) * 104,
            266,
            84,
            {
              title: l,
              titleSize: 18,
            },
          );
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Consortium architecture
    {
      file: "consortium-recovery-architecture.webp",
      placement: "Disaster Recovery Architecture for a Consortium Network",
      alt: "Example consortium recovery architecture: three organizations each run two peers in two availability zones, a certificate authority and an application database; five Raft ordering nodes are split two, two and one across the organizations so that losing any one member's region leaves a majority",
      svg: () => {
        let body = "";
        const orgs = [
          ["ORG A", 2],
          ["ORG B", 2],
          ["ORG C", 1],
        ];
        orgs.forEach(([name, ord], i) => {
          const x = 80 + i * 490;
          body += rect(x, 190, 450, 520, {
            fill: "rgba(96,165,250,0.05)",
            stroke: C.blue,
            dash: "6 6",
          });
          body += text(x + 22, 222, name, {
            size: 14,
            weight: 700,
            fill: C.blue,
            ls: 2,
          });
          body += box(x + 22, 244, 190, 90, {
            title: "Peer",
            sub: "Zone 1",
            titleSize: 19,
            subSize: 14,
          });
          body += box(x + 238, 244, 190, 90, {
            title: "Peer",
            sub: "Zone 2",
            titleSize: 19,
            subSize: 14,
          });
          for (let k = 0; k < ord; k++) {
            body += box(x + 22 + k * 216, 360, 190, 90, {
              title: "Orderer",
              sub: "Raft consenter",
              titleSize: 19,
              subSize: 14,
              accent: true,
            });
          }
          body += box(x + 22, 476, 406, 90, {
            title: "Fabric CA + PostgreSQL",
            sub: "Keys backed up off-site",
            titleSize: 18,
            subSize: 14,
          });
          body += box(x + 22, 592, 406, 96, {
            title: "Application database",
            sub: "Stores transaction IDs for reconciliation",
            titleSize: 18,
            subSize: 14,
          });
        });
        body += text(
          800,
          770,
          "5 Raft nodes split 2 · 2 · 1: any one member can lose a region and 3 of 5 remain.",
          { size: 20, fill: C.text, anchor: "middle", weight: 600 },
        );
        body += text(800, 808, "Illustrative example, not a client network.", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "Spread consensus so no member holds the majority",
          body,
        });
      },
    },
    // 3 ─ What other members cannot restore
    {
      file: "what-other-members-cannot-restore.webp",
      placement: "What to Back Up: Ledger, Identities and Everything Else",
      alt: "Backup inventory: blocks and channel configuration can be fetched from other members, world state can be rebuilt from blocks, while private keys, certificate authority data, private data held only by you and application databases must be backed up by the member itself",
      svg: () => {
        let body = "";
        const cols = [
          {
            k: "FETCH FROM MEMBERS",
            col: C.green,
            items: [
              "Blocks",
              "Channel configuration",
              "Committed chaincode definitions",
              "Private data shared with others",
            ],
          },
          {
            k: "REBUILD",
            col: C.blue,
            items: [
              "World state (CouchDB / LevelDB)",
              "Peer from snapshot (no history)",
              "Nodes from infrastructure code",
            ],
          },
          {
            k: "BACK UP YOURSELF",
            col: C.amber,
            items: [
              "Node, admin and TLS keys",
              "CA keys and database",
              "Private data only you hold",
              "Application databases",
              "Chaincode packages and images",
              "Runbooks and contacts",
            ],
          },
        ];
        cols.forEach((c, i) => {
          const x = 80 + i * 490;
          body += rect(x, 190, 450, 600, {
            fill: "rgba(255,255,255,0.02)",
            stroke: c.col,
            dash: "6 6",
          });
          body += text(x + 22, 224, c.k, {
            size: 14,
            weight: 700,
            fill: c.col,
            ls: 2,
          });
          c.items.forEach((t, j) => {
            body += box(x + 22, 246 + j * 88, 406, 72, {
              title: t,
              titleSize: 18,
              accent: i === 2,
            });
          });
        });
        return frame({
          kicker: K,
          title: "Replication copies the ledger, not the member",
          body,
        });
      },
    },
    // 4 ─ Decision flow
    {
      file: "node-recovery-decision-flow.webp",
      placement: "Recovering Nodes Without Forking the Ledger",
      alt: "Node recovery decision flow: confirm whether consensus quorum is intact; if yes, fence the failed node and replace it, let it sync and verify block hashes; if no, restart original consensus nodes first, and restore from backups only after members agree on a common block height and hash",
      svg: () => {
        let body = "";
        body += box(600, 180, 400, 100, {
          kicker: "FIRST CHECK",
          title: "Is consensus quorum intact?",
          titleSize: 21,
          accent: true,
        });
        body += arrow(700, 282, 400, 356, { color: C.green });
        body += arrow(900, 282, 1200, 356, { color: C.red });
        body += text(450, 300, "YES", {
          size: 15,
          weight: 700,
          fill: C.green,
          anchor: "middle",
        });
        body += text(1150, 300, "NO", {
          size: 15,
          weight: 700,
          fill: C.red,
          anchor: "middle",
        });
        const yes = [
          "Fence the failed node",
          "Deploy replacement or restore volumes",
          "Join channel, sync blocks",
          "Verify height, hash and configuration",
        ];
        const no = [
          "Restart original consensus nodes",
          "Members agree on common height and hash",
          "Coordinated restore from backups",
          "Change membership one node at a time",
        ];
        yes.forEach((t, i) => {
          body += box(180, 360 + i * 108, 440, 86, {
            title: t,
            titleSize: 18,
            stroke: C.green,
          });
          if (i < 3)
            body += arrow(400, 448 + i * 108, 400, 466 + i * 108, {
              color: C.green,
            });
        });
        no.forEach((t, i) => {
          body += box(980, 360 + i * 108, 440, 86, {
            title: t,
            titleSize: 18,
            stroke: i === 2 ? C.red : C.stroke,
          });
          if (i < 3)
            body += arrow(1200, 448 + i * 108, 1200, 466 + i * 108, {
              color: C.red,
            });
        });
        body += text(
          800,
          830,
          "Never run a restored node while the original may still be signing.",
          {
            size: 19,
            fill: C.muted,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "Recover nodes without forking the ledger",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-permissioned-blockchain-disaster-recovery.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Permissioned blockchain disaster recovery: restoring Fabric and Besu networks without losing ledger trust",
      svg: () => {
        let body = text(80, 200, "Permissioned blockchain", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "disaster recovery", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Restoring Fabric and Besu networks without losing ledger trust",
          {
            size: 21,
            fill: C.muted,
          },
        );
        ["Backups and keys", "Quorum and rejoin", "Consortium drills"].forEach(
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
