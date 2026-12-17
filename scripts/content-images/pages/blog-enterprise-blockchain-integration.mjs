import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/enterprise-blockchain-integration
// Images are written to public/images/blogs/enterprise-blockchain-integration/.
// Reference-model diagrams only: no vendor logos, no client data.
const K = "Guide · Enterprise Blockchain Integration";

export default {
  slug: "blogs/enterprise-blockchain-integration",
  contentDir: "blog-enterprise-blockchain-integration-seo",
  images: [
    // 1 ─ Hero
    {
      file: "enterprise-blockchain-integration-hero.webp",
      placement: "Hero",
      alt: "Enterprise blockchain integration: existing ERP, CRM and legacy systems stay in place and connect through an integration layer of APIs, middleware, queues and a signing service to a shared ledger, with confirmed ledger events flowing back into business workflows",
      svg: () => {
        let body = "";
        body += text(80, 200, "Enterprise blockchain", { size: 52, weight: 700 });
        body += text(80, 264, "integration", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Connecting ERP, CRM and legacy systems", {
          size: 23,
          fill: C.muted,
        });
        ["APIs and middleware", "Event-driven sync", "Finality states", "Reconciliation"].forEach(
          (l, i) => {
            body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
              size: 15,
              w: 280,
            });
          },
        );
        body += text(80, 560, "Keep the systems you run. Add a shared record.", {
          size: 19,
          fill: C.muted,
        });
        const nodes = [
          ["ERP · CRM · legacy", "Systems of record stay in place"],
          ["Integration layer", "APIs, validation, queues, signing"],
          ["Shared ledger", "Contracts or chaincode, all parties"],
          ["Back into workflows", "Confirmed events update the ERP"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 2,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Reference architecture
    {
      file: "enterprise-blockchain-integration-architecture.webp",
      placement: 'H2 "How Enterprise Blockchain Integration Architecture Works"',
      alt: "Reference architecture for enterprise blockchain integration: ERP, CRM and legacy database events pass through an API gateway, a middleware layer that validates and maps data, a message queue with an outbox and dead-letter queue, and a signing service that submits transactions to smart contracts or chaincode on the ledger network; documents stay in off-chain storage with only hashes on-chain; an event listener tracks each transaction from submitted to final and updates the ERP; a reconciliation and monitoring job compares ledger state with ERP records and reports exceptions. Simplified reference model, not a complete production design",
      svg: () => {
        let body = "";
        const B = (x, y, w, h, t, s, o = {}) =>
          box(x, y, w, h, { title: t, sub: s, titleSize: 19, subSize: 14, ...o });
        // Column labels
        body += text(80, 200, "ENTERPRISE SYSTEMS", { size: 14, weight: 700, fill: C.blue, ls: 2 });
        body += text(410, 200, "INTEGRATION LAYER", { size: 14, weight: 700, fill: C.amber, ls: 2 });
        body += text(1100, 200, "LEDGER", { size: 14, weight: 700, fill: C.green, ls: 2 });
        // Enterprise systems
        [["ERP", "PO approved, invoice posted"], ["CRM", "Contract signed"], ["Legacy DB", "Change-data-capture"]].forEach(
          ([t, s], i) => {
            body += B(80, 220 + i * 118, 270, 96, t, s);
          },
        );
        // Integration layer (2 columns)
        body += rect(390, 214, 650, 470, { r: 16, fill: "rgba(245,165,36,0.04)", stroke: C.amberDim, sw: 1.5 });
        body += B(410, 230, 300, 92, "API gateway", "AuthN, rate limits, routing");
        body += B(410, 342, 300, 92, "Middleware", "Validate, map, business rules");
        body += B(410, 454, 300, 92, "Queue + outbox", "Retries, dead-letter queue");
        body += B(720, 454, 300, 92, "Signing service", "Service identity, HSM keys", { accent: true });
        body += B(720, 566, 300, 100, "Event listener", "Submitted → valid → final");
        body += arrow(560, 326, 560, 338);
        body += arrow(560, 438, 560, 450);
        body += arrow(714, 500, 716, 500);
        // ERP → gateway
        [268, 386, 504].forEach((y) => {
          body += path([[354, y], [380, y], [380, 276], [406, 276]], { noHead: y !== 268 });
        });
        // Ledger
        body += B(1100, 230, 420, 100, "Smart contracts / chaincode", "Agreed rules, duplicate checks");
        body += B(1100, 360, 420, 100, "Ledger network", "Order, validate, replicate", { accent: true });
        body += B(1100, 490, 420, 80, "Off-chain storage", "Documents; only hashes on-chain", { dash: "6 5" });
        body += path([[1024, 500], [1060, 500], [1060, 280], [1096, 280]], {});
        body += arrow(1310, 334, 1310, 356);
        body += path([[1310, 464], [1310, 476], [1070, 476], [1070, 616], [1024, 616]], {});
        // Listener → ERP update
        body += B(80, 574, 270, 92, "ERP workflow updated", "Pending → shared", { stroke: C.blue });
        body += arrow(716, 620, 356, 620);
        body += text(420, 650, "Updated only at the right state", { size: 14, fill: C.muted });
        // Reconciliation bar
        body += box(80, 712, 1440, 70, {
          title: "Reconciliation and monitoring: compare ledger state with ERP records by correlation ID, report and own every exception",
          titleSize: 18,
          stroke: C.green,
        });
        body += text(80, 830, "Simplified reference model. Production adds environments, high availability, partner gateways and security controls.", {
          size: 16,
          fill: C.muted,
          maxWidth: 1300,
        });
        return frame({ kicker: K, title: "A reference integration architecture", body });
      },
    },
    // 3 ─ OG
    {
      file: "og-enterprise-blockchain-integration.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Enterprise blockchain integration: connecting ERP, CRM and legacy systems",
      svg: () => {
        let body = text(80, 200, "Enterprise blockchain", { size: 54, weight: 700 });
        body += text(80, 266, "integration", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 326, "Connecting ERP, CRM and legacy systems", { size: 22, fill: C.muted });
        ["APIs and middleware", "Sync and finality", "Reconciliation"].forEach((l, i) => {
          body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
