import { C, frame, box, text, pill, arrow, sequence } from "../lib.mjs";

// Blog post: /blogs/hyperledger-fabric-endorsement-policy-design
// Images are written to public/images/blogs/hyperledger-fabric-endorsement-policy-design/.
// Concept diagrams only: invented MSP IDs, no vendor logos, no client data.
const K = "Guide · Hyperledger Fabric Endorsement Policies";

export default {
  slug: "blogs/hyperledger-fabric-endorsement-policy-design",
  contentDir: "blog-hyperledger-fabric-endorsement-policy-design-seo",
  images: [
    // 1 ─ Hero
    {
      file: "hyperledger-fabric-endorsement-policy-design-hero.webp",
      placement: "Hero",
      alt: "Hyperledger Fabric endorsement policies at three levels: a chaincode-level policy covers all writes, a collection-level policy overrides it for one private data collection, and a key-level policy overrides both for a single state key",
      svg: () => {
        let body = "";
        body += text(80, 200, "Hyperledger Fabric", { size: 52, weight: 700 });
        body += text(80, 264, "endorsement policies", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Transaction approval rules for multi-organization networks",
          { size: 23, fill: C.muted },
        );
        [
          "Chaincode-level",
          "Collection-level",
          "Key-level",
          "Approval matrix",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "The policy names which organizations would have to collude.",
          { size: 19, fill: C.muted },
        );
        const levels = [
          ["Chaincode-level", "Every write by the chaincode"],
          ["Collection-level", "Writes to one private data collection"],
          ["Key-level (state-based)", "Writes to one key; set by chaincode"],
        ];
        levels.forEach(([t, s], i) => {
          const y = 170 + i * 190;
          const inset = i * 30;
          body += box(980 + inset, y, 480 - inset * 2, 130, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 2,
          });
          if (i < 2) body += arrow(1220, y + 134, 1220, y + 186);
        });
        body += text(1220, 735, "Narrower policy wins where it is set", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Transaction lifecycle
    {
      file: "hyperledger-fabric-endorsement-policy-design-transaction-flow.webp",
      placement: 'H2 "How Hyperledger Fabric Transaction Endorsement Works"',
      alt: "Hyperledger Fabric transaction flow with the Fabric Gateway: the client sends a signed proposal to the gateway peer, which simulates it and builds an endorsement plan from the chaincode, collection and key-level policies; endorsing peers of the required organizations simulate against their own world state and return signed read-write sets; the gateway checks the responses match, the client signs the transaction, and the gateway submits it to the ordering service; the orderer delivers a block to every peer, each peer validates endorsement policies and read versions, commits valid writes and marks failed transactions invalid, and the client receives the commit status. Simplified sequence",
      svg: () => {
        const parts = [
          { id: "app", label: "Client application", sub: "Org identity" },
          { id: "gw", label: "Gateway peer", sub: "Fabric Gateway" },
          {
            id: "end",
            label: "Endorsing peers",
            sub: "Orgs the policy needs",
            accent: true,
          },
          { id: "ord", label: "Ordering service", sub: "Orders, no execution" },
          { id: "all", label: "All channel peers", sub: "Validate + commit" },
        ];
        const msgs = [
          { from: "app", to: "gw", label: "1  Signed transaction proposal" },
          {
            from: "gw",
            self: true,
            label: "2  Simulate, collect policies, plan endorsers",
          },
          { from: "gw", to: "end", label: "3  Request endorsement" },
          { from: "end", self: true, label: "4  Simulate on own world state" },
          { from: "end", to: "gw", label: "5  Signed read-write sets" },
          {
            from: "gw",
            to: "app",
            label: "6  Responses match: transaction to sign",
            dash: "6 5",
          },
          { from: "app", to: "gw", label: "7  Signed transaction" },
          { from: "gw", to: "ord", label: "8  Submit for ordering" },
          { from: "ord", to: "all", label: "9  Block of ordered transactions" },
          {
            from: "all",
            self: true,
            label: "10  Check policies + read versions",
            color: C.green,
          },
          {
            from: "all",
            to: "app",
            label: "11  Commit status (via gateway)",
            dash: "6 5",
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 215,
          x1: 1385,
          y: 150,
          rowH: 50,
          headH: 76,
        });
        body += text(
          80,
          862,
          "Simplified. Invalid transactions stay in the block, marked invalid; only valid writes update world state.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Execute, order, validate",
          body,
        });
      },
    },
    // 3 ─ Key-level handover
    {
      file: "hyperledger-fabric-endorsement-policy-design-handover.webp",
      placement: 'H3 "Scenario A: Supply chain delivery confirmation"',
      alt: "Key-level endorsement handover for one shipment: the supplier creates the shipment, checked against the chaincode-level policy of any two of supplier, carrier and buyer; in state CREATED the key-level policy requires supplier and carrier peers, so the carrier confirms pickup; in state IN_TRANSIT it requires carrier and buyer peers, so the buyer confirms receipt; in state DELIVERED it requires supplier and buyer peers for corrections or disputes. Each transaction sets the policy for the next write. Illustrative example with invented organizations",
      svg: () => {
        let body = "";
        const states = [
          [
            "CREATED",
            "AND(Supplier, Carrier)",
            "Next: carrier confirms pickup",
          ],
          ["IN_TRANSIT", "AND(Carrier, Buyer)", "Next: buyer confirms receipt"],
          ["DELIVERED", "AND(Supplier, Buyer)", "Next: correction or dispute"],
        ];
        // creation
        body += box(80, 300, 250, 170, {
          kicker: "FIRST WRITE",
          title: "Supplier creates",
          sub: "Checked against the chaincode-level policy",
          titleSize: 22,
          subSize: 15,
          dash: "6 5",
        });
        states.forEach(([s, p, n], i) => {
          const x = 420 + i * 390;
          body += box(x, 250, 320, 110, {
            kicker: "STATE",
            title: s,
            titleSize: 26,
            accent: i === 1,
          });
          body += box(x, 400, 320, 140, {
            kicker: "KEY-LEVEL POLICY",
            title: p,
            sub: n,
            titleSize: 21,
            subSize: 15,
          });
          body += arrow(x + 160, 362, x + 160, 396, { color: C.muted });
        });
        body += arrow(334, 385, 416, 305);
        body += arrow(744, 305, 806, 305);
        body += arrow(1134, 305, 1196, 305);
        body += text(775, 285, "pickup", {
          size: 15,
          anchor: "middle",
          fill: C.muted,
        });
        body += text(1165, 285, "receipt", {
          size: 15,
          anchor: "middle",
          fill: C.muted,
        });
        body += text(
          80,
          640,
          "Authorization picks the actor: chaincode checks the caller is the named carrier or buyer.",
          { size: 19 },
        );
        body += text(
          80,
          676,
          "Endorsement picks the witnesses: the key's current policy says whose peers must agree.",
          { size: 19 },
        );
        body += text(
          80,
          712,
          "Each write is checked against the current policy, and sets the policy for the next write.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          862,
          "Illustrative. Policies use the peer role (one peer from each listed organization).",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Key-level policies that follow custody",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-hyperledger-fabric-endorsement-policy-design.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Hyperledger Fabric endorsement policies: designing transaction approval rules for multi-organization networks",
      svg: () => {
        let body = text(80, 200, "Hyperledger Fabric", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "endorsement policies", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Transaction approval rules for multi-organization networks",
          { size: 22, fill: C.muted },
        );
        ["Chaincode-level", "Collection-level", "Key-level"].forEach((l, i) => {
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
