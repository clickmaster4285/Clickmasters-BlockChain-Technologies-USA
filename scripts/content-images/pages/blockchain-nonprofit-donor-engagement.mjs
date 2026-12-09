import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Donor Engagement";

export default {
  slug: "blockchain-nonprofit-donor-engagement",
  contentDir: "blockchain-nonprofit-donor-engagement-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-nonprofit-donor-engagement-crypto-gifts.webp",
      placement: "Hero",
      alt: "Blockchain for nonprofit donor engagement: three things donors see, connected to the nonprofit's CRM and accounting systems: crypto donations accepted with receipts that describe the gift without valuing it and the IRS paperwork handled, including Form 8283 above $5,000 and Form 8282 when a gift is sold within three years; impact updates fingerprinted on a ledger so reports cannot quietly change; and non-transferable giving badges that record taking part, not the amount; donor names stay off-chain",
      svg: () => {
        let body = "";
        body += text(80, 236, "Crypto gifts donors", { size: 50, weight: 700 });
        body += text(80, 296, "can trust", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Crypto donations with the right receipts,\nimpact updates donors can check and giving\nbadges, connected to your CRM.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Crypto donations", "Processor or your\nown wallet, screened\nand recorded"],
          ["Receipts + IRS forms", "Describe, don't value;\nForm 8283 and 8282\nhandled"],
          ["Impact updates", "Evidence hashed,\npartners sign,\ntotals not names"],
          ["Giving badges", "Non-transferable,\nno amount, not\na tax receipt"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 1 });
        });
        body += text(720, 650, "Your tax adviser and counsel decide; the system applies it", { size: 18, fill: C.muted });
        body += text(720, 686, "IRS rules checked 9 Dec 2026 · not tax or legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Gift flow
    {
      file: "crypto-donation-flow-without-holding-keys.webp",
      heading: "Accepting Crypto Donations Without Holding Keys",
      placement: 'H2 "Accepting Crypto Donations Without Holding Keys"',
      alt: "How a crypto donation moves through the system in six steps: the donor chooses a campaign and asset and gets a fresh deposit address; the sending address is screened against sanctions lists before the gift is credited; asset, quantity, date and time, sending address and transaction hash are recorded in the gift record and CRM; the donor receives an acknowledgment that describes the gift without valuing it, with a note on Form 8283 and appraisals above $5,000; the gift is sold or held under the gift acceptance policy, and selling a gift with a signed Section B within three years starts the 125-day Form 8282 clock; and the gift feeds year-end statements, Schedule M totals and impact updates. A processor that converts to dollars means the nonprofit never holds keys",
      svg: () => {
        let body = "";
        const steps = [
          ["Choose", "Campaign, asset,\nfresh deposit\naddress"],
          ["Screen", "Sending address\nvs sanctions lists;\nhold on a match"],
          ["Record", "Asset, quantity,\ntime, address,\ntransaction hash"],
          ["Receipt", "Describe the gift,\nno dollar value;\n8283 note > $5,000"],
          ["Hold or sell", "Per your policy;\nsale < 3 years:\nForm 8282"],
          ["Report", "Year-end letters,\nSchedule M,\nimpact updates"],
        ];
        const w = 220, gap = 24;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 3 || i === 4 });
          if (i < 5) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Simplest setup: a processor converts to dollars, so you never hold keys or price risk.", { size: 19, weight: 600 });
        body += text(110, 690, "Check who the legal donee is: if a partner charity takes the gift, it issues the receipt and signs Form 8283.", { size: 18, fill: C.muted });
        body += text(110, 726, "Holding crypto yourself needs several signers, screening and fair-value records.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One crypto gift, from wallet to receipt", body });
      },
    },
    // 3 ─ Paperwork by size
    {
      file: "crypto-donation-receipts-irs-paperwork.webp",
      heading: "Receipts and Tax Paperwork for Crypto Gifts",
      placement: 'H2 "Receipts and Tax Paperwork for Crypto Gifts"',
      alt: "IRS paperwork for crypto gifts by size: for every gift the nonprofit records asset, quantity, time, sending address and transaction hash; for gifts of $250 or more it sends a written acknowledgment that describes the gift but does not value it; for deductions over $500 the donor files Form 8283 Section A; over $5,000 the donor needs a qualified appraisal and Section B, and the charity signs the donee acknowledgment, which does not mean agreeing with the value; over $500,000 the appraisal is attached to the return; and if the charity sells a Section B gift within three years, even the same day, it files Form 8282 within 125 days and gives the donor a copy. IRS Chief Counsel Advice 202302012 says an exchange price does not replace the appraisal. Not tax advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Every gift", "Record asset, quantity, time, address, transaction hash", "You"],
          ["$250 or more", "Written acknowledgment: describe the gift, no dollar value", "You"],
          ["Over $500", "Form 8283 Section A", "Donor"],
          ["Over $5,000", "Qualified appraisal + Section B; you sign the donee part", "Donor + you"],
          ["Over $500,000", "Appraisal attached to the return", "Donor"],
          ["Sold within 3 years", "Form 8282 within 125 days, copy to donor", "You"],
        ];
        rows.forEach(([a, b, c], i) => {
          const y = 200 + i * 76;
          const hi = i === 3 || i === 5;
          body += rect(80, y, 1440, 64, { r: 10, stroke: hi ? C.amber : C.stroke, fill: C.bg2 });
          body += text(110, y + 41, a, { size: 21, weight: 700, fill: hi ? C.amber : C.text });
          body += text(420, y + 41, b, { size: 19 });
          body += text(1300, y + 41, c, { size: 19, fill: C.muted });
        });
        body += text(80, 700, "An exchange price does not replace the appraisal above $5,000 (IRS CCA 202302012, January 2023).", { size: 19, weight: 600 });
        body += text(80, 740, "Thresholds follow the donor's claimed deduction · Form 8283 instructions rev. 12/2025 · not tax advice", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Crypto gift paperwork by size", body });
      },
    },
    // 4 ─ Badges
    {
      file: "giving-badges-without-speculation.webp",
      heading: "Giving Badges and Impact Tokens Without Speculation",
      placement: 'H2 "Giving Badges and Impact Tokens Without Speculation"',
      alt: "Giving badge design choices: a badge stays a thank-you when it is bound to the donor's wallet and cannot be transferred, records only the campaign, has no market value, is called a badge rather than a receipt or investment, and is created behind an email login with the donor able to delete it; it turns into something else when it can be traded on marketplaces, puts the gift amount or the donor's name on a public chain, carries art, access or perks with real value that must be estimated on the receipt for gifts over $75, is called a receipt or a collectible that may rise in value, or requires a crypto wallet before anyone can give",
      svg: () => {
        let body = "";
        body += text(420, 215, "Keeps it a thank-you", { size: 22, weight: 700, fill: C.amber });
        body += text(980, 215, "Turns it into something else", { size: 22, weight: 700 });
        const rows = [
          ["Transfer", "Bound to the donor's wallet", "Tradeable on marketplaces"],
          ["Records", "The campaign only", "Amount or name on-chain"],
          ["Value", "None; insubstantial", "Perks with value (> $75 rule)"],
          ["Called", "A badge, a thank-you", "Receipt, investment, collectible"],
          ["Access", "Email login; donor can delete", "Wallet required to give"],
        ];
        rows.forEach(([a, b, c], i) => {
          const y = 240 + i * 86;
          body += text(80, y + 46, a, { size: 21, weight: 700 });
          body += rect(400, y, 520, 70, { r: 10, stroke: C.amber, fill: C.bg2 });
          body += text(425, y + 44, b, { size: 19 });
          body += rect(960, y, 560, 70, { r: 10, stroke: C.stroke, fill: C.bg2 });
          body += text(985, y + 44, c, { size: 19, fill: C.muted });
        });
        body += text(80, 715, "ERC-5192 soulbound badge: mint and burn only; no amount or name stored.", { size: 19, weight: 600 });
        body += text(80, 752, "A badge is never the tax receipt; the written acknowledgment is.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "A thank-you, not a collectible", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-nonprofit-donor-engagement.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for nonprofit donor engagement: crypto donations, receipts, impact updates and giving badges",
      svg: () => {
        let body = text(80, 220, "Nonprofit Donor", { size: 54, weight: 700 });
        body += text(80, 286, "Engagement", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Crypto donations, receipts, impact updates and giving badges", { size: 22, fill: C.muted });
        ["Crypto donations", "IRS receipts", "Form 8283 / 8282", "Impact updates", "Giving badges"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
