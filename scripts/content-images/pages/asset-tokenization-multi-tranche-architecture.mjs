import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Multi-Tranche Tokenization";

export default {
  slug: "asset-tokenization-multi-tranche-architecture",
  contentDir: "asset-tokenization-multi-tranche-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "multi-tranche-tokenization-stack.webp",
      placement: "Hero",
      alt: "Multi-tranche tokenization: one pool of assets backs three classes of tokens; the senior tranche is paid first and absorbs losses last, the mezzanine tranche is paid next, and the junior or first-loss tranche is paid last and absorbs losses first; cash is paid from the top down and losses are allocated from the bottom up; each tranche is its own permissioned token with its own transfer rules",
      svg: () => {
        let body = "";
        body += text(80, 236, "Tranches are a", { size: 50, weight: 700 });
        body += text(80, 296, "payment order", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "One pool, several classes of tokens.\nCash flows down the stack; losses\nwork up from the bottom.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const tr = [
          ["Senior (Class A)", "Paid first · loses last"],
          ["Mezzanine (Class B)", "Paid next · loses next"],
          ["Junior / first loss", "Paid last · loses first"],
        ];
        tr.forEach(([t, s], i) => {
          body += box(760, 180 + i * 150, 480, 128, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += box(760, 640, 480, 90, { title: "Asset pool", sub: "Loans, receivables, fund assets", titleSize: 21, subSize: 16, dash: "6 5" });
        // cash down, losses up
        body += arrow(1280, 190, 1280, 600, { color: C.green });
        body += text(1296, 380, "Cash", { size: 18, weight: 700, fill: C.green });
        body += text(1296, 406, "top down", { size: 16, fill: C.muted });
        body += arrow(1400, 600, 1400, 190, { color: C.red });
        body += text(1418, 380, "Losses", { size: 18, weight: 700, fill: C.red });
        body += text(1418, 406, "bottom up", { size: 16, fill: C.muted });
        body += text(760, 780, "One permissioned token per tranche, each with its own transfer rules", { size: 17, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Waterfall
    {
      file: "tranche-payment-waterfall.webp",
      heading: "How a Payment Waterfall Works",
      placement: 'H2 "How a Payment Waterfall Works"',
      alt: "Example payment waterfall for a tokenized tranche structure, paid in order each period: first senior fees and expenses for the trustee, servicer, administrator and calculation agent; then senior interest including arrears; then mezzanine interest including arrears where deferral is allowed; then the reserve account top-up to its target; then principal, paid sequentially, pro rata, or redirected to senior principal when an OC, IC or loss trigger is breached; then junior or residual payments only after everything above is paid; a shortfall at any step is recorded as arrears for that class and paid first in a later period",
      svg: () => {
        let body = "";
        const steps = [
          ["Senior fees", "Trustee, servicer,\nadministrator, agent"],
          ["Senior interest", "Current interest\nplus arrears"],
          ["Mezzanine interest", "Plus arrears where\ndeferral is allowed"],
          ["Reserve top-up", "Back to the\ntarget balance"],
          ["Principal", "Sequential or pro rata;\ntrigger → senior first"],
          ["Junior / residual", "Only after all\nsteps above"],
        ];
        const w = 220, gap = 24;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 230 + i * 40;
          body += numCircle(x + 26, y - 28, i + 1);
          body += box(x, y, w, 170, { title: t, sub: s, titleSize: 20, subSize: 15, top: true, accent: i === 4 });
          if (i < 5) body += arrow(x + w + 2, y + 110, x + w + gap - 2, y + 140);
        });
        body += rect(80, 650, 1440, 130, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 694, "Shortfall at any step: recorded as arrears for that class, paid first next period.", { size: 19, weight: 600, fill: C.text });
        body += text(110, 732, "Interest and principal collections run in separate waterfalls when the documents say so.", { size: 18, fill: C.muted });
        body += text(110, 764, "Example order only: your deal documents define the exact steps.", { size: 16, fill: C.dim });
        return frame({ kicker: K, title: "Each period's cash, paid in order", body });
      },
    },
    // 3 ─ Off-chain calc / on-chain distribution
    {
      file: "tranche-waterfall-calculation-split.webp",
      heading: "Where the Waterfall Math Runs",
      placement: 'H2 "Where the Waterfall Math Runs"',
      alt: "Where the waterfall is calculated and paid: the servicer uploads a signed, versioned loan tape; the calculation agent or administrator runs a reproducible waterfall model off-chain and proposes the period's figures and holder entitlements as a hash; the trustee approves and funds exactly the proposed figures in stablecoin; the on-chain distribution contract rejects anything that differs from the proposal, pays principal beyond a class's balance, or writes down a class while a more junior class still has a balance; it stores arrears per class and holders pull their share with a Merkle proof; every step leaves an event log for auditors",
      svg: () => {
        let body = "";
        body += text(80, 210, "OFF-CHAIN", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(900, 210, "ON-CHAIN", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += box(80, 240, 300, 150, { title: "Servicer", sub: "Signed, versioned\nloan tape", titleSize: 22, subSize: 16 });
        body += arrow(380, 315, 440, 315);
        body += box(450, 240, 360, 150, { title: "Calculation agent", sub: "Reproducible model\nproposes figures (hash)", titleSize: 22, subSize: 16, accent: true });
        body += arrow(630, 390, 630, 470);
        body += box(450, 480, 360, 150, { title: "Trustee", sub: "Approves the same figures\nand funds stablecoin", titleSize: 22, subSize: 16 });
        body += arrow(810, 315, 900, 315);
        body += arrow(810, 555, 900, 470);
        body += box(910, 240, 610, 330, {
          title: "Distribution contract",
          sub: "Rejects figures that differ from the proposal\nNo principal beyond a class's balance\nLosses bottom-up only\nArrears stored per class\nClaims capped at the funded total",
          titleSize: 24, subSize: 17, accent: true,
        });
        body += arrow(1215, 570, 1215, 630);
        body += box(910, 640, 610, 90, { title: "Holders pull with a Merkle proof", sub: "Eligibility re-checked at claim", titleSize: 20, subSize: 15 });
        body += rect(80, 680, 730, 64, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 720, "Neither key alone can move cash · every step is logged", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Calculate off-chain, check and pay on-chain", body });
      },
    },
    // 4 ─ Token representation options
    {
      file: "tranche-token-representation-options.webp",
      heading: "Representing Tranches On-Chain: Separate Tokens or Partitions",
      placement: 'H2 "Representing Tranches On-Chain: Separate Tokens or Partitions"',
      alt: "Three ways to represent tranches on-chain, statuses checked 8 December 2026: one permissioned token per tranche using ERC-3643, a final standard, where each class has its own identity checks and transfer rules, our default; one token with partitions for each class following the ERC-1400 pattern, which was never finalized, where wallets may see only one balance; and one ERC-7540 asynchronous vault per tranche, a final standard, for subscriptions and redemptions with the class price set at fulfilment and senior redemptions met first",
      svg: () => {
        let body = "";
        const cols = [
          ["Token per tranche", "ERC-3643 · Final", "Own identity checks\nand transfer rules\nper class", "Our default", true],
          ["Partitions in one token", "ERC-1400 pattern\nnever finalized", "Classes as bytes32\npartitions; wallets\nmay see one balance", "If your platform\nrequires it", false],
          ["Vault per tranche", "ERC-7540 · Final", "Async subscribe and\nredeem; price set\nat fulfilment", "For ongoing\ndealing", false],
        ];
        const w = 450, gap = 45;
        cols.forEach(([t, std, how, fit, acc], i) => {
          const x = 80 + i * (w + gap);
          const y = 210;
          body += rect(x, y, w, 520, { r: 14, stroke: acc ? C.amber : C.stroke, fill: acc ? "#1f2033" : C.card });
          body += text(x + 28, y + 56, t, { size: 27, weight: 700, fill: acc ? C.amber : C.text });
          body += text(x + 28, y + 110, "STANDARD", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 28, y + 142, std, { size: 19, fill: C.text, lh: 27 });
          body += text(x + 28, y + 230, "HOW", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 28, y + 262, how, { size: 19, fill: C.text, lh: 27 });
          body += text(x + 28, y + 400, "FITS", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 28, y + 432, fit, { size: 19, fill: C.text, lh: 27 });
        });
        body += text(80, 780, "Statuses checked on eips.ethereum.org and GitHub, 8 December 2026", { size: 16, fill: C.dim });
        return frame({ kicker: K, title: "Three ways to put tranches on-chain", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-asset-tokenization-multi-tranche-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Multi-tranche tokenization: senior and junior tranche tokens, payment waterfalls, arrears and loss allocation",
      svg: () => {
        let body = text(80, 220, "Multi-Tranche", { size: 54, weight: 700 });
        body += text(80, 286, "Tokenization", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Waterfall smart contract architecture", { size: 22, fill: C.muted });
        ["Tranche tokens", "Waterfalls", "Arrears", "Bottom-up losses", "Pull payouts"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
