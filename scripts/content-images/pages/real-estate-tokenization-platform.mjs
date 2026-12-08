import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Real Estate Tokenization Platform";

export default {
  slug: "real-estate-tokenization-platform",
  contentDir: "real-estate-tokenization-platform-seo",
  images: [
    // 1 ─ Hero
    {
      file: "real-estate-tokenization-platform-hub.webp",
      placement: "Hero",
      alt: "Real estate tokenization platform modules from offering to exit: property SPV setup with hashed documents; investor onboarding with KYC and accreditation checks; ERC-3643 transfer-restricted tokens with holder caps and lock-ups; the holder register reconciled with the chain; rent distributions net of expenses and reserves; and the final payout and token redemption when the property is sold",
      svg: () => {
        let body = "";
        body += text(80, 236, "Tokenize the entity.", { size: 48, weight: 700 });
        body += text(80, 296, "Service the investors.", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 352, "Platforms for property sponsors:\nonboarding, transfer rules, registers,\nrent payouts and exits.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Property SPV", "Entity · documents · factory"],
          ["Investors", "KYC · accreditation · wallets"],
          ["Token rules", "ERC-3643 · caps · lock-ups"],
          ["Register", "Transfer agent · reconciliation"],
          ["Distributions", "Rent net of costs + reserves"],
          ["Exit", "Sale · final payout · burn"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 4 });
        });
        body += text(680, 690, "Engineers, not a broker-dealer, transfer agent or law firm.\nYour counsel sets the rules; the platform enforces them.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ 2025–2026 changes
    {
      file: "real-estate-tokenization-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H2 "What Changed in 2025 and 2026"',
      alt: "Real estate tokenization changes in 2025 and 2026: SEC staff letter on 506(c) minimum investments on 12 March 2025; Dubai Land Department Prypco Mint pilot on 25 May 2025; Bergen County blockchain property records contract in May 2025; GENIUS Act signed on 18 July 2025; Detroit court bars RealT rent collection at non-compliant homes on 22 July 2025; SEC Project Crypto on 31 July 2025; SEC staff statement on tokenized securities on 28 January 2026; SEC interpretation naming digital securities on 17 March 2026; FinCEN residential real estate rule vacated on 19 March 2026; SEC transfer agent proposal on 1 September 2026",
      svg: () => {
        let body = "";
        const ev = [
          ["12 Mar 2025", "506(c) letter", "$200k / $1M minimums as verification"],
          ["25 May 2025", "Dubai Prypco Mint", "Land registry pilot, from AED 2,000"],
          ["May 2025", "Bergen County, NJ", "Property records on a blockchain"],
          ["18 Jul 2025", "GENIUS Act", "Payment stablecoin framework"],
          ["22 Jul 2025", "Detroit vs RealT", "Rent barred at non-compliant homes"],
          ["31 Jul 2025", "SEC Project Crypto", "Policy direction, not a rule"],
          ["28 Jan 2026", "SEC staff statement", "Tokenized securities are securities"],
          ["17 Mar 2026", "SEC interpretation", "\"Digital securities\" category"],
          ["19 Mar 2026", "FinCEN RRE rule", "Vacated; appeal pending"],
          ["1 Sep 2026", "Transfer agent proposal", "Ledger as master file: not final"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 260;
          const hi = i === 6 || i === 9;
          body += rect(x, y, 272, 220, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 22, y + 44, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 22, y + 92, t, { size: 21, weight: 700, maxWidth: 232, lh: 27 });
          body += text(x + 22, y + 160, s, { size: 16, fill: C.muted, maxWidth: 232, lh: 22 });
        });
        return frame({ kicker: K, title: "What changed in 2025 and 2026", subtitle: "Sources: SEC, WAM, Bergen County, White House, City of Detroit, FinCEN", body });
      },
    },
    // 3 ─ Three records
    {
      file: "real-estate-tokenization-three-records.webp",
      heading: "Three Records: the Deed, the Register and the Token",
      placement: 'H2 "Three Records: the Deed, the Register and the Token"',
      alt: "Three records in a real estate tokenization platform: the deed, recorded with the county in the name of the property-owning entity and unchanged by token transfers; the official register of investors, kept by the issuer or a registered transfer agent; and the token balances on the chain, which either are the register or mirror it; an indexer and daily reconciliation keep the register and the chain in agreement",
      svg: () => {
        let body = "";
        const cols = [
          { x: 80, k: "COUNTY RECORDER", t: "1. The deed", s: "Title held by the SPV\n(LLC, series or trust).\nToken transfers do not\nchange the deed." },
          { x: 600, k: "ISSUER OR TRANSFER AGENT", t: "2. The register", s: "Official record of who\nowns interests in the SPV.\nRecord-date snapshots\nfor distributions.", a: true },
          { x: 1120, k: "BLOCKCHAIN", t: "3. The token", s: "Transfer-restricted balances\n(ERC-3643). Either IS the\nregister or MIRRORS it." },
        ];
        cols.forEach(({ x, k, t, s, a }) => {
          body += box(x, 210, 400, 300, { kicker: k, title: t, sub: s, titleSize: 28, subSize: 18, accent: a });
        });
        body += arrow(480, 360, 596, 360, { color: C.muted });
        body += text(538, 340, "SPV on title", { size: 14, fill: C.dim, anchor: "middle" });
        body += arrow(1000, 330, 1116, 330, { color: C.amber });
        body += arrow(1116, 400, 1000, 400, { color: C.amber });
        body += text(1058, 310, "update", { size: 14, fill: C.dim, anchor: "middle" });
        body += text(1058, 440, "index + reconcile", { size: 14, fill: C.dim, anchor: "middle" });
        body += rect(80, 580, 1440, 150, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 625, "Decide the model before writing code", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 665, "Integrated: an on-chain transfer is the legal transfer (SEC staff statement, 28 Jan 2026).", { size: 18, fill: C.text });
        body += text(110, 700, "Mirrored: the off-chain register stays official; a token transfer instructs the issuer or agent to update it.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "A property token does not hold the building", body });
      },
    },
    // 4 ─ Distribution waterfall
    {
      file: "real-estate-tokenization-rent-distribution.webp",
      heading: "Rent Distributions, Reserves and Tax Data",
      placement: 'H2 "Rent Distributions, Reserves and Tax Data"',
      alt: "Rent distribution flow in a real estate tokenization platform: collect gross rent from the property manager's books; deduct operating expenses, management fee, property taxes, insurance and debt service; hold capital expenditure and vacancy reserves; sponsor approval through a multisig; record-date snapshot from the register; pro rata payout in USD by ACH or a payment stablecoin through claim-based withdrawals; and per-investor statements with year-end Schedule K-1 or Form 1099 data; a hold state can suspend payouts for a property",
      svg: () => {
        let body = "";
        const steps = [
          ["Collect", "Gross rent from\nmanager's books"],
          ["Deduct", "Opex, fees, taxes,\ninsurance, debt"],
          ["Reserve", "Capex and\nvacancy reserves"],
          ["Approve", "Sponsor signs\n(multisig)"],
          ["Snapshot", "Holders at the\nrecord date"],
          ["Pay", "ACH or stablecoin,\nclaim-based"],
          ["Report", "Statements,\nK-1 / 1099 data"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 207;
          const y = 260;
          const a = i === 3;
          body += rect(x, y, 185, 230, { r: 14, stroke: a ? C.amber : C.stroke, fill: a ? "#1f2033" : C.card });
          body += numCircle(x + 34, y + 38, i + 1);
          body += text(x + 18, y + 108, t, { size: 23, weight: 700 });
          body += text(x + 18, y + 152, s, { size: 16, fill: C.muted, lh: 23 });
          if (i < steps.length - 1) body += arrow(x + 186, y + 115, x + 205, y + 115, { color: C.amber });
        });
        body += rect(80, 560, 1440, 140, { r: 14, stroke: C.red, fill: C.card });
        body += text(110, 605, "Hold state per property", { size: 22, weight: 700, fill: C.red });
        body += text(110, 645, "Payouts can stop for reasons off the chain: in July 2025 a Detroit court barred rent collection at RealT-linked homes", { size: 18, fill: C.muted });
        body += text(110, 675, "without a Certificate of Compliance. Pause with a reason and an audit trail, not a contract that pays on a timer.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Rent is not the distribution", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-real-estate-tokenization-platform.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Real estate tokenization platform development: property SPVs, investor onboarding and rent payouts",
      svg: () => {
        let body = text(80, 220, "Real Estate Tokenization", { size: 54, weight: 700 });
        body += text(80, 286, "Platform Development", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Property SPVs, investor onboarding and rent payouts", { size: 22, fill: C.muted });
        ["ERC-3643", "Reg D / Reg A+", "Registers", "Distributions", "Exits"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
