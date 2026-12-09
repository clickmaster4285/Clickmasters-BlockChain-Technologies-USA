import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain for Book Publishing";

export default {
  slug: "blockchain-development-publishing-ebooks",
  contentDir: "blockchain-development-publishing-ebooks-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-book-publishing-ebook-licences.webp",
      placement: "Hero",
      alt: "Blockchain for book publishing: a shared ledger holds three records: ebook licences, showing which reader holds which licence under which terms, with resale or lending only where the rights holder allows it; royalty splits, with signed shares for author, co-author, translator and agent and fingerprinted sales statements; and rights records, showing which rights the publisher holds in each title, format and territory, linked to the ISBN; the book file stays off-chain behind DRM or watermarking, and a token does not transfer copyright",
      svg: () => {
        let body = "";
        body += text(80, 236, "Books are licences,", { size: 48, weight: 700 });
        body += text(80, 294, "not just files", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 350, "Ebook licences, author royalty splits and\nrights records that publishers, authors and\nstores can all check.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Ebook licences", "Who holds which licence, under\nwhich terms; resale only if allowed"],
          ["Royalty splits", "Signed shares, fingerprinted\nstatements, recorded payouts"],
          ["Rights records", "Rights by title, format and\nterritory, linked to the ISBN"],
        ];
        b.forEach(([t, s], i) => {
          body += box(720, 170 + i * 150, 800, 128, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 652, "File off-chain · DRM or watermark · token ≠ copyright", { size: 18, fill: C.muted });
        body += text(720, 688, "Law checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Resale is a licensing question
    {
      file: "ebook-resale-first-sale-licensing.webp",
      heading: "Why Ebook Resale Is a Licensing Question",
      placement: 'H2 "Why Ebook Resale Is a Licensing Question"',
      alt: "Why ebook resale is a licensing question: a printed book is an owned copy, so under the first-sale rule in 17 U.S.C. section 109 its owner can resell it without permission; an ebook is usually sold as a licence, and the Second Circuit held in Capitol Records v. ReDigi (2018) that moving digital files between buyers makes new copies that first sale does not cover, and in Hachette v. Internet Archive (2024) that scanning and lending print books was not fair use; so resale or lending of an ebook is offered only where the rights holder licenses it, and the platform revokes the seller's access and delivers a fresh copy to the buyer",
      svg: () => {
        let body = "";
        // left: print
        body += rect(80, 210, 680, 300, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 260, "PRINTED BOOK", { size: 15, weight: 700, fill: C.muted, ls: 2 });
        body += text(110, 310, "An owned copy", { size: 28, weight: 700 });
        body += text(110, 360, "First sale (17 U.S.C. §109): the owner\nmay resell or give it away without\nthe publisher's permission.", { size: 19, fill: C.muted, lh: 30 });
        body += text(110, 480, "Resale: free", { size: 20, weight: 700, fill: C.text });
        // right: ebook
        body += rect(840, 210, 680, 300, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(870, 260, "EBOOK", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(870, 310, "Usually a licence", { size: 28, weight: 700 });
        body += text(870, 360, "Moving a file makes a new copy, which\nfirst sale does not cover\n(Capitol Records v. ReDigi, 2d Cir. 2018).", { size: 19, fill: C.muted, lh: 30 });
        body += text(870, 480, "Resale: only if the rights holder allows", { size: 20, weight: 700, fill: C.amber });
        // bottom: platform rule
        body += text(80, 580, "What the platform does when resale or lending is licensed", { size: 21, weight: 700 });
        const s = ["Check terms", "Buyer pays,\nroyalty paid", "Revoke seller's\nreading licence", "Fresh copy\nto buyer"];
        s.forEach((t, i) => {
          const x = 80 + i * 370;
          body += box(x, 610, 330, 110, { title: t, titleSize: 20, accent: i === 2 });
          if (i < 3) body += arrow(x + 332, 665, x + 368, 665);
        });
        body += text(80, 790, "Lending needs a licence too: Hachette v. Internet Archive (2d Cir. 2024). Not legal advice.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Print resale is a right; ebook resale is a licence term", body });
      },
    },
    // 3 ─ Purchase flow
    {
      file: "tokenized-ebook-licence-purchase-flow.webp",
      heading: "Tokenized eBook Licences: How a Purchase Works",
      placement: 'H2 "Tokenized eBook Licences: How a Purchase Works"',
      alt: "How a tokenized ebook licence purchase works in five steps: the publisher sets up the edition with its ISBN, licence terms, edition limit and resale setting, and hashes of the terms and catalogue record go on the ledger; the reader pays off-chain and the store issues a licence token to the reader's wallet, created behind a normal login if needed; the store checks the licence and delivers the EPUB, PDF or audiobook through DRM or a watermark; if resale is allowed, the seller's reading licence is revoked, the transfer recorded, the resale royalty paid and a fresh copy issued to the buyer; refunds burn the token and revoke the reading licence",
      svg: () => {
        let body = "";
        const steps = [
          ["Edition set up", "ISBN, terms,\nedition limit,\nresale on/off"],
          ["Purchase", "Payment clears\noff-chain; licence\ntoken issued"],
          ["Delivery", "EPUB, PDF or\naudio via DRM\nor watermark"],
          ["Resale (if allowed)", "Seller revoked,\nroyalty paid,\nfresh copy"],
          ["Refund", "Token burned,\nreading licence\nrevoked"],
        ];
        const w = 260, gap = 35;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 150, { title: t, sub: s, titleSize: 21, subSize: 17, top: true, accent: i === 3 });
          if (i < 4) body += arrow(x + w + 2, y + 75, x + w + gap - 2, y + 75);
        });
        body += rect(80, 580, 1440, 170, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 630, "On the ledger: licence holder, terms version (hash), catalogue record (hash), edition count.", { size: 19, weight: 600 });
        body += text(110, 670, "Off the ledger: the book file, reader names and emails, reading history, payment details.", { size: 18, fill: C.muted });
        body += text(110, 708, "EIP-2981 royalties are voluntary, so resale runs through the publisher's own flow.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "A licence token, from purchase to resale", body });
      },
    },
    // 4 ─ Royalty splits and rights records
    {
      file: "author-royalty-splits-rights-records.webp",
      heading: "Author Royalty Splits and Rights Records",
      placement: 'H2 "Author Royalty Splits and Rights Records"',
      alt: "Author royalty splits and rights records on a shared ledger: retailer and distributor sales statements are stored off-chain and fingerprinted on the ledger; the split signed by author, co-author, translator, illustrator and agent is applied after any advance earns out under the contract; each payout is recorded with the statement and rule behind it; a rights history shows which ebook, audio, translation and territory rights the publisher holds in each title, linked to its ISBN; tokens that pay holders a share of royalties may be securities and need securities counsel",
      svg: () => {
        let body = "";
        const cols = [
          ["Sales statements", "Stores and distributors;\nfile off-chain, hash\non the ledger"],
          ["Signed split", "Author, co-author,\ntranslator, agent;\nversioned"],
          ["Payout record", "Amount, statement,\nrule applied; after\nadvance earns out"],
        ];
        cols.forEach(([t, s], i) => {
          const x = 80 + i * 490;
          body += box(x, 220, 440, 160, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 1 });
          if (i < 2) body += arrow(x + 442, 300, x + 488, 300);
        });
        body += rect(80, 450, 1440, 150, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 500, "Rights history per title, linked to the ISBN", { size: 22, weight: 700 });
        body += text(110, 545, "Ebook · audio · translation · territory · term · licensed out · reverted", { size: 19, fill: C.muted });
        body += rect(80, 640, 1440, 120, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(110, 690, "Royalty-share tokens are a different product: rights to future income", { size: 20, weight: 600 });
        body += text(110, 726, "may make a token a security (SEC/CFTC release 33-11412, March 2026). Ask securities counsel.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Statements, splits and rights everyone can check", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-publishing-ebooks.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for book publishing: ebook licences, author royalty splits and rights records",
      svg: () => {
        let body = text(80, 220, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 286, "Book Publishing", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Ebook licences, author royalties and rights records", { size: 22, fill: C.muted });
        ["Ebook licences", "Licensed resale", "Royalty splits", "Rights records", "DRM + ISBN"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
