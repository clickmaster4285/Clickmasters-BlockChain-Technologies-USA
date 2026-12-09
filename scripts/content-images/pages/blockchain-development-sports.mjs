import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain for Sports";

export default {
  slug: "blockchain-development-sports",
  contentDir: "blockchain-development-sports-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-for-sports-fan-products.webp",
      placement: "Hero",
      alt: "Blockchain for sports teams and leagues: four fan products behind a normal team app login: fan tokens and membership passes for votes on club questions and rewards; digital tickets with transfer and resale rules the club sets; collectibles and attendance badges; and memorabilia records linking a witnessed, tagged item to the game; sold as access and fandom, never as investments",
      svg: () => {
        let body = "";
        body += text(80, 236, "Fan products,", { size: 50, weight: 700 });
        body += text(80, 296, "not trading assets", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Fan tokens, tickets, collectibles and memorabilia\nrecords, behind a normal team app login.\nBuilt around the 2026 SEC, FTC and ticketing rules.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + fan data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Fan tokens + passes", "Votes on club questions,\nrewards, presales"],
          ["Digital tickets", "Transfer and resale\nrules the club sets"],
          ["Collectibles", "Highlights, badges\nfor attending"],
          ["Memorabilia records", "Witnessed, tagged item\nlinked to the game"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 640, "Fans sign in with email or phone; no crypto needed", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Fan token design
    {
      file: "fan-token-design-collectible-vs-investment.webp",
      heading: "Fan Tokens Without Turning Them Into Securities",
      placement: 'H2 "Fan Tokens Without Turning Them Into Securities"',
      alt: "Fan token design choices after the SEC and CFTC interpretive release of March 2026: a fan product is sold for access, votes and rewards, has published supply rules, gives holders experiences, merchandise and non-binding votes, and is sold as whole tokens; a token drifts toward an investment when it is sold on price gains, when buybacks or burns are described as supporting the price, when holders get a share of ticket, sponsorship or media revenue, when voting is presented as ownership, or when a valuable collectible is sold in fractions",
      svg: () => {
        let body = "";
        const rows = [
          ["How it is sold", "Access, votes, rewards", "Price charts, early-buyer gains"],
          ["Supply", "Published supply rules", "Buybacks 'to support the price'"],
          ["What holders get", "Experiences, merch, recognition", "Share of ticket or media revenue"],
          ["Voting", "Non-binding club questions", "Control presented as ownership"],
          ["Fractions", "Whole tokens", "Fractions of a valuable collectible"],
        ];
        body += text(380, 230, "KEEPS IT A FAN PRODUCT", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(960, 230, "PULLS IT TOWARD AN INVESTMENT", { size: 15, weight: 700, fill: C.muted, ls: 2 });
        rows.forEach(([q, good, bad], i) => {
          const y = 255 + i * 98;
          body += text(80, y + 50, q, { size: 21, weight: 700 });
          body += rect(380, y, 540, 78, { r: 12, stroke: C.amber, fill: "#1f2033" });
          body += text(404, y + 48, good, { size: 19, fill: C.text });
          body += rect(960, y, 560, 78, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
          body += text(984, y + 48, bad, { size: 19, fill: C.muted });
        });
        body += text(80, 790, "SEC/CFTC release 33-11412 (effective 23 March 2026) names fan tokens among digital collectibles. Team equity tokens are securities.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "What keeps a fan token a collectible", body });
      },
    },
    // 3 ─ Ticket lifecycle
    {
      file: "sports-blockchain-ticket-lifecycle.webp",
      heading: "How Blockchain Ticketing Works for Sports Events",
      placement: 'H2 "How Blockchain Ticketing Works for Sports Events"',
      alt: "Lifecycle of a blockchain ticket for a sports event in five steps: primary sale in the team app with the all-in price shown and a wallet created behind an email or phone login; holding, where the token carries seat, event and transfer rules while personal data stays off-chain; transfer and resale through the club's marketplace or approved partners with price caps and windows enforced in the transfer itself; entry with a rotating code generated from the current ticket record so screenshots do not get in; and after the game, the ticket becomes an attendance badge that feeds rewards; purchase limits are tied to verified fans, not wallets",
      svg: () => {
        let body = "";
        const steps = [
          ["Primary sale", "All-in price shown;\nwallet behind email\nor phone login"],
          ["Holding", "Seat, event and\ntransfer rules;\npersonal data off-chain"],
          ["Transfer + resale", "Club marketplace;\ncaps and windows\nenforced in transfer"],
          ["Entry", "Rotating code from\nthe current record;\nscreenshots fail"],
          ["After the game", "Attendance badge,\nrewards, collectible"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 2 });
          if (i < 4) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Royalty fields such as ERC-2981 are requests that open marketplaces can ignore.", { size: 19, weight: 600 });
        body += text(110, 690, "Resale rules hold only when the transfer itself checks them.", { size: 18, fill: C.muted });
        body += text(110, 726, "Purchase limits per verified fan, not per wallet: a bot can create wallets for free.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "A sports ticket on a blockchain, start to finish", body });
      },
    },
    // 4 ─ Memorabilia record
    {
      file: "sports-memorabilia-authentication-record.webp",
      heading: "Memorabilia Authentication on a Blockchain",
      placement: 'H2 "Memorabilia Authentication on a Blockchain"',
      alt: "How a blockchain memorabilia record works: an authenticator witnesses the item being used in a game or signed; a tamper-evident tag or NFC chip is attached to the item; the authenticator signs a record holding the tag ID, game, date and item type, with photos stored off-chain and linked by hash; the record's history then follows each sale, consignment or display, and a lost or stolen item can be flagged; the token proves the record, not the item, and no personal data or player identity is stored on-chain",
      svg: () => {
        let body = "";
        const steps = [
          ["Witness", "Authenticator sees\ngame use or signing"],
          ["Tag the item", "Tamper-evident tag\nor NFC chip"],
          ["Signed record", "Tag ID, game, date,\nitem; photos by hash"],
          ["History", "Sales, consignments,\nflags for lost items"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 290;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 190, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 2 });
          if (i < 3) body += arrow(x + w + 4, y + 95, x + w + gap - 4, y + 95);
        });
        body += rect(80, 560, 700, 190, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 610, "What the record proves", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 652, "Who authenticated the item, when,\nand every transfer since, checkable by any buyer", { size: 18, fill: C.text, lh: 28 });
        body += rect(820, 560, 700, 190, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 610, "What it cannot prove", { size: 22, weight: 700 });
        body += text(850, 652, "That the item in your hand is the item;\nthat needs the witness and the tag", { size: 18, fill: C.muted, lh: 28 });
        return frame({ kicker: K, title: "The token proves the record, not the item", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-sports.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for sports teams and leagues: fan tokens, ticketing, collectibles and memorabilia records",
      svg: () => {
        let body = text(80, 220, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 286, "Sports", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Fan tokens, ticketing and collectibles for teams and leagues", { size: 22, fill: C.muted });
        ["Fan tokens", "Digital tickets", "Collectibles", "Memorabilia", "2026 US rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
