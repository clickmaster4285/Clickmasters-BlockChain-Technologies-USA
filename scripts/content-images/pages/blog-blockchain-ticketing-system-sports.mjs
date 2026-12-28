import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-ticketing-system-sports
// Images are written to public/images/blogs/blockchain-ticketing-system-sports/.
// Diagrams only: no team, league or vendor logos. Epochs and prices match the
// worked example in the article.
const K = "Guide · Blockchain Ticketing for Sports";

const heading = (y, size) =>
  text(80, y, "Blockchain ticketing", { size, weight: 700 }) +
  text(80, y + size * 1.22, "system for sports", {
    size,
    weight: 700,
    fill: C.amber,
  });

export default {
  slug: "blogs/blockchain-ticketing-system-sports",
  contentDir: "blog-blockchain-ticketing-system-sports-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-ticketing-system-sports-hero.webp",
      placement: "Hero",
      alt: "Blockchain ticketing system for sports: the chain records the holder, status and rules of each ticket; conventional systems keep seat maps, payments and personal data; the venue decides entry",
      svg: () => {
        let body = heading(220, 54);
        body += text(80, 344, "Season tickets, resale rules and fan identity", {
          size: 23,
          fill: C.muted,
        });
        ["Issue", "Resell", "Refund", "Admit"].forEach((l, i) => {
          body += pill(80 + i * 165, 530, l, { size: 15, w: 145 });
        });
        [
          [
            "ON-CHAIN",
            "Holder, status and rules",
            "Shared by the club, resale partners and fans",
            true,
          ],
          [
            "OFF-CHAIN",
            "Seats, payments and personal data",
            "Ticketing provider, payment provider, club systems",
            false,
          ],
          [
            "AT THE GATE",
            "Entry decision and scan log",
            "Venue access control, online or offline",
            false,
          ],
        ].forEach(([k, t, s, a], i) => {
          body += box(900, 150 + i * 200, 600, 165, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: a,
            top: true,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Chargeback after gift vs resale
    {
      file: "ticket-chargeback-after-resale.webp",
      placement: 'H2 "Refunds and Chargebacks After a Ticket Is Resold"',
      alt: "What happens to a ticket when the original payment is charged back: after a gift the payment reference is unchanged, so the ticket is cancelled; after a settled resale the reference has been replaced, so the new holder keeps the ticket and the loss is recovered from the seller's payout",
      svg: () => {
        let body = "";
        body += box(80, 370, 300, 150, {
          title: "Dana buys",
          sub: "Funded by payment A",
          titleSize: 24,
          subSize: 17,
        });
        [
          [
            200,
            "Given to a friend",
            "No new payment. Still funded by A.",
            "Ticket cancelled",
            "A matches. The seat can be sold again.",
            false,
          ],
          [
            560,
            "Resold to Eli",
            "Eli pays. Now funded by payment B.",
            "Eli's ticket stays valid",
            "A no longer matches. Recover the money from Dana's payout.",
            true,
          ],
        ].forEach(([y, t1, s1, t2, s2, a]) => {
          body += arrow(380, 445, 468, y + 75);
          body += box(480, y, 400, 150, {
            title: t1,
            sub: s1,
            titleSize: 24,
            subSize: 17,
          });
          body += arrow(880, y + 75, 1068, y + 75, {
            label: "A is charged back",
            lsize: 16,
          });
          body += box(1080, y, 440, 150, {
            title: t2,
            sub: s2,
            titleSize: 24,
            subSize: 17,
            accent: a,
          });
        });
        return frame({
          kicker: K,
          title: "A chargeback should only reach the ticket it paid for",
          body,
        });
      },
    },
    // 3 ─ Lifecycle
    {
      file: "sports-ticket-lifecycle.webp",
      placement: 'H2 "Worked Example: One Ticket From Issue to Final Whistle"',
      alt: "Lifecycle of one sports ticket: issued at epoch 1 when the season holder lists it, resold at epoch 2 with a new payment reference, kept valid through a postponement, recovered to a new phone at epoch 3, admitted at the gate, then closed after reconciliation. Codes from earlier epochs are rejected",
      svg: () => {
        let body = "";
        const steps = [
          ["EPOCH 1", "Issue and list", "Dana lists match 7 at $55"],
          ["EPOCH 2", "Resell", "Eli pays; Dana's code stops working"],
          ["EPOCH 2", "Postpone", "New date; the ticket stays valid"],
          ["EPOCH 3", "Recover", "New phone; the old phone's code fails"],
          ["EPOCH 3", "Admit", "Gate checks the code, logs the entry"],
          ["CLOSED", "Reconcile", "Batch written; ticket can't move"],
        ];
        steps.forEach(([k, t, s], i) => {
          const x = 80 + (i % 3) * 500;
          const y = i < 3 ? 210 : 470;
          body += box(x, y, 440, 170, {
            kicker: k,
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 18,
            top: true,
            accent: i === 1 || i === 3,
          });
          if (i % 3 < 2) body += arrow(x + 440, y + 85, x + 492, y + 85);
        });
        body += `<path d="M1300,380 L1300,425 L300,425 L300,462" stroke="${C.amberSoft}" stroke-width="2.5" fill="none" marker-end="url(#ah)"/>`;
        body += text(
          80,
          740,
          "The epoch rises each time the ticket changes hands, so codes made for an earlier holder are rejected.",
          { size: 20, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One ticket, from issue to final whistle",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-ticketing-system-sports.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain ticketing system for sports: season tickets, resale rules and fan identity",
      svg: () => {
        let body = heading(200, 54);
        body += text(80, 326, "Season tickets, resale rules and fan identity", {
          size: 22,
          fill: C.muted,
        });
        ["Resale rules", "Chargebacks", "Fan identity"].forEach((l, i) => {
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
