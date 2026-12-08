import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain for Real Estate Agents";

export default {
  slug: "blockchain-development-real-estate-agents",
  contentDir: "blockchain-development-real-estate-agents-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-for-real-estate-agents-hub.webp",
      placement: "Hero",
      alt: "Blockchain for real estate agents and brokerages: one tamper-evident record shared by the listing brokerage, the buyer's brokerage, the title or escrow holder and the client, covering wire instructions signed by the title company, earnest money receipt and deposit times, signed buyer and listing agreement versions, deal milestones and commission disbursements, while the funds stay in trust or escrow accounts and the listing stays in the MLS",
      svg: () => {
        let body = "";
        body += text(80, 236, "One record every firm", { size: 46, weight: 700 });
        body += text(80, 296, "on the deal can trust.", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 352, "For US brokerages, teams and agent software:\nshared deal records within state license law,\nRESPA and your MLS rules.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys, accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 320 });
        });
        const b = [
          ["Signed wire instructions", "Title company's key;\nchanges visible to all"],
          ["Earnest money record", "Received, delivered,\ndeposited, on time"],
          ["Agreement versions", "Hash of each signed\nbuyer or listing agreement"],
          ["Deal milestones", "Confirmed by the party\nresponsible for each"],
          ["Commission records", "Brokerage payments\nand the broker's splits"],
          ["Listing fingerprints", "Flag copied or altered\nlistings; MLS stays the source"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 23, subSize: 17, accent: i === 0 });
        });
        body += text(680, 690, "Funds stay in trust or escrow accounts. Listings stay in the MLS.\nWe are engineers, not a brokerage, escrow holder or law firm.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Rules timeline
    {
      file: "brokerage-rules-2024-2026.webp",
      heading: "Brokerage Rules That Shape the Design",
      placement: 'H2 "Brokerage Rules That Shape the Design"',
      alt: "US rules that shape brokerage software, 2024 to 2026: NAR settlement practice changes on 17 August 2024 requiring written buyer agreements before touring and removing compensation offers from the MLS; final court approval on 26 November 2024; NAR's Multiple Listing Options for Sellers policy effective 25 March 2025; the GENIUS Act signed on 18 July 2025 and effective 18 January 2027; FinCEN's residential real estate rule vacated on 19 March 2026 and under appeal; the FBI counting 24,768 business email compromise complaints and about 3.05 billion dollars in losses in 2025; a 2,000 dollar Form 1099-NEC threshold for tax years after 2025; and ALTA Best Practices 5.0 proposed on 14 July 2026, with version 4.2 still published",
      svg: () => {
        let body = "";
        const ev = [
          ["17 Aug 2024", "NAR settlement", "Written buyer agreement\nbefore touring; no pay\noffers on the MLS"],
          ["26 Nov 2024", "Final approval", "Federal court, W.D.\nMissouri"],
          ["25 Mar 2025", "Listing options", "Delayed marketing with\nseller disclosure; Clear\nCooperation stays"],
          ["18 Jul 2025", "GENIUS Act", "Stablecoin framework;\neffective 18 Jan 2027"],
          ["19 Mar 2026", "FinCEN rule vacated", "No filing for now;\ngovernment appealed"],
          ["2025 data", "FBI IC3 report", "24,768 email compromise\ncomplaints, ~$3.05B lost"],
          ["After 2025", "1099-NEC at $2,000", "Commission reporting\nthreshold raised"],
          ["14 Jul 2026", "ALTA 5.0 proposed", "Not final; version 4.2\nstill published"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 80 + col * 366;
          const y = 200 + row * 260;
          const hi = i === 0 || i === 5;
          body += rect(x, y, 342, 232, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 24, y + 46, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 24, y + 94, t, { size: 23, weight: 700, maxWidth: 300, lh: 28 });
          body += text(x + 24, y + 146, s, { size: 17, fill: C.muted, lh: 24 });
        });
        body += text(80, 760, "State license law, RESPA Section 8 and your MLS rules apply throughout. Status as of 8 December 2026.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "Brokerage rules that shape the design", subtitle: "Sources: NAR, federal court, Congress, FinCEN, FBI IC3, IRS, ALTA. Not legal advice.", body });
      },
    },
    // 3 ─ Earnest money: can / cannot
    {
      file: "earnest-money-smart-contract-can-cannot.webp",
      heading: "Earnest Money: What a Smart Contract Can and Cannot Do",
      placement: 'H2 "Earnest Money: What a Smart Contract Can and Cannot Do"',
      alt: "Earnest money on a ledger: the deposit is received by the agent, delivered to the broker and placed in a trust or escrow account within the state deadline, such as three business days in California and the end of the third business day in Florida, while the ledger records each timestamp, the holder's signed receipt and the parties' release signatures; the funds themselves stay with the broker, title company, escrow holder or attorney, and disputes follow state procedures and the purchase contract",
      svg: () => {
        let body = "";
        const steps = [
          ["Received", "Agent or broker\ngets the deposit"],
          ["Delivered", "Agent hands it\nto the broker"],
          ["Deposited", "Trust or escrow\naccount, on time"],
          ["Released", "Per the contract,\nsigned by parties"],
        ];
        const w = 320, gap = 46, y = 230;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 14, i + 1, { r: 21 });
          body += box(x, y + 22, w, 150, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 2 });
          if (i < steps.length - 1) body += arrow(x + w + 4, y + 97, x + w + gap - 4, y + 97, { sw: 2 });
        });
        body += rect(80, 460, 700, 280, { r: 14, stroke: C.green, fill: C.card });
        body += text(110, 500, "THE LEDGER CAN", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 544, "Timestamp each step and flag a missed\nstate deadline (CA: 3 business days;\nFL: end of the third business day)\nRecord the holder's signed receipt\nCollect the parties' release signatures", { size: 18, fill: C.text, lh: 30 });
        body += rect(820, 460, 700, 280, { r: 14, stroke: C.red, fill: C.card });
        body += text(850, 500, "THE LEDGER CANNOT", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 544, "Hold the dollars: they stay with the broker,\ntitle company, escrow holder or attorney\nReplace the licensed holder's duties\nSettle a disputed deposit: state procedures\nand the purchase contract decide", { size: 18, fill: C.text, lh: 30 });
        return frame({ kicker: K, title: "Earnest money: records on the ledger, funds in trust", subtitle: "State license law decides who holds deposits and how fast. Not legal advice.", body });
      },
    },
    // 4 ─ Wire instructions flow
    {
      file: "signed-wire-instructions-flow.webp",
      heading: "Wire Fraud: Signed Payment Instructions",
      placement: 'H2 "Wire Fraud: Signed Payment Instructions"',
      alt: "Signed payment instructions in four steps: the title or escrow holder publishes instructions signed with its registered key; the buyer's agent and client see a verified status in their portal instead of instructions in an email; any change to the account needs a new signature from the same key and is visible to every party; the client still calls the title company on an independently obtained number before sending money",
      svg: () => {
        let body = "";
        const steps = [
          ["Title signs", "Instructions signed\nwith the company's\nregistered key"],
          ["Portal shows", "Agent and client\nsee 'verified',\nnever an email"],
          ["Change = re-sign", "New signature from\nthe same key; every\nparty sees it"],
          ["Call to confirm", "Client phones a\nnumber found\nindependently"],
        ];
        const w = 320, gap = 46, y = 230;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 14, i + 1, { r: 21 });
          body += box(x, y + 22, w, 190, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 0 });
          if (i < steps.length - 1) body += arrow(x + w + 4, y + 117, x + w + gap - 4, y + 117, { sw: 2 });
        });
        body += rect(80, 500, 700, 230, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 540, "WHAT IT STOPS", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 582, "A fake email that quietly swaps the\naccount details. The swap has no valid\nsignature, and everyone on the deal sees it.", { size: 18, fill: C.text, lh: 29 });
        body += rect(820, 500, 700, 230, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(850, 540, "WHAT IT DOES NOT STOP", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 582, "A title company whose own systems or keys\nare compromised. It works only when the\ntitle companies you close with sign.", { size: 18, fill: C.text, lh: 29 });
        return frame({ kicker: K, title: "Signed payment instructions", subtitle: "FBI IC3 2025: 24,768 business email compromise complaints, about $3.05 billion lost", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-real-estate-agents.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for real estate agents and brokerages: signed wire instructions, earnest money records, agreement versions and commission records",
      svg: () => {
        let body = text(80, 220, "Blockchain for Real", { size: 54, weight: 700 });
        body += text(80, 286, "Estate Agents", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared deal records for US brokerages and agent software", { size: 22, fill: C.muted });
        ["Signed wire instructions", "Earnest money records", "Agreement versions", "Commission records", "Within state rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 330, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 310 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
