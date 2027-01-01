// Structured page data for the "What We Do → Blockchain Engineering" and
// "Web3 & Digital Assets" and "Advisory & Security" pages.
// Generated from /content by `node scripts/content-pages/build.mjs`. Do not edit
// the JSON files by hand; edit the source markdown and rebuild.

export type Inline =
  | { t: "text"; v: string }
  | { t: "code"; v: string }
  | { t: "a"; href: string; c: Inline[] }
  | { t: "b" | "i"; c: Inline[] };

export type ListItem = { c: Inline[]; children?: ListBlock };
export type ListBlock = { t: "ul" | "ol"; items: ListItem[] };

export type Block =
  | { t: "h"; level: number; c: Inline[]; id: string }
  | { t: "p"; c: Inline[] }
  | ListBlock
  | { t: "table"; head: Inline[][]; rows: Inline[][][] }
  | { t: "code"; lang: string; v: string }
  | { t: "quote"; blocks: Block[] }
  | { t: "cta"; links: { label: string; href: string }[]; rest: Inline[] }
  | { t: "img"; src: string; alt: string; w: number; h: number }
  /** Placeholder filled by a live component passed to <ContentPage slots>. */
  | { t: "slot"; name: string };

export type ContentSection = {
  id: string;
  title: Inline[];
  blocks: Block[];
  kind?: "faq" | "cta" | "related";
};

export type ContentPageData = {
  key: string;
  path: string;
  breadcrumb: { name: string; path: string }[];
  kicker: string;
  navLabel: string;
  meta: { title: string; description: string };
  title: Inline[];
  titleText: string;
  hero: { blocks: Block[]; image: Extract<Block, { t: "img" }> };
  ogImage?: { src: string; w: number; h: number };
  /** Article pages only: shown as Published/Updated and added as Article schema. */
  dates?: { published: string; modified?: string };
  /** "article": editorial page (e.g. a listicle), so no Service schema is emitted. */
  schema?: "article";
  sections: ContentSection[];
  faq: { q: string; a: Block[]; text: string }[];
};

// Loaded with require() rather than `import x from "./x.json"` on purpose.
// With resolveJsonModule, every JSON import makes TypeScript build an exact
// literal type for the whole page (8 MB across 155 pages). That pushed the
// type-check in `next build` to ~2.6 GB and made the production build run out
// of memory (Dec 2026). require() is typed as `any`, so TypeScript skips that
// work, while the bundler still inlines each JSON file exactly as before.
// To add a page: generate its JSON, then add a require() line below.
/* eslint-disable @typescript-eslint/no-require-imports */
const pages: ContentPageData[] = [
  require("./blockchain-development-services.json"),
  require("./cosmos-sdk-appchain-development.json"),
  require("./web3-mobile-app-development.json"),
  require("./smart-contract-development.json"),
  require("./enterprise-blockchain-solutions.json"),
  require("./blockchain-oracle-integration.json"),
  require("./web3-development-company.json"),
  require("./dapp-development.json"),
  require("./nft-development-company.json"),
  require("./crypto-wallet-development.json"),
  require("./how-to-launch-a-token.json"),
  require("./crypto-exchange-development.json"),
  require("./asset-tokenization-platform.json"),
  require("./smart-contract-audit-process.json"),
  require("./blockchain-consulting.json"),
  require("./blockchain-solutions.json"),
  require("./blockchain-technologies.json"),
  require("./hire-blockchain-developers.json"),
  require("./blockchain-development-finance.json"),
  require("./blockchain-development-supply-chain.json"),
  require("./blockchain-development-healthcare.json"),
  require("./blockchain-development-insurance.json"),
  require("./blockchain-development-gaming.json"),
  require("./blockchain-development-energy.json"),
  require("./blockchain-development-real-estate.json"),
  require("./blockchain-development-retail.json"),
  require("./blockchain-development-agriculture.json"),
  require("./blockchain-development-education.json"),
  require("./blockchain-development-media.json"),
  require("./blockchain-development-logistics.json"),
  require("./blockchain-development-government.json"),
  require("./blockchain-development-hr.json"),
  require("./blockchain-development-proptech.json"),
  require("./blockchain-development-fintech.json"),
  require("./blockchain-development-legal.json"),
  require("./blockchain-for-small-business.json"),
  require("./blockchain-development-startups.json"),
  require("./defi-development-company.json"),
  require("./blockchain-architecture-design.json"),
  require("./blockchain-qa-testing-strategy.json"),
  require("./blockchain-development-process-hub.json"),
  require("./blockchain-case-studies-hub.json"),
  require("./blockchain-portfolio.json"),
  require("./blockchain-example-engagements.json"),
  require("./case-study-defi-lending-protocol.json"),
  require("./case-study-supply-chain-blockchain-pharma.json"),
  require("./case-study-manufacturing-supply-chain-blockchain.json"),
  require("./case-study-supply-chain-transparency-coffee.json"),
  require("./case-study-tokenized-real-estate-fund.json"),
  require("./case-study-real-estate-tokenization.json"),
  require("./case-study-smart-contract-escrow-real-estate.json"),
  require("./case-study-nft-loyalty-program-retail.json"),
  require("./case-study-nft-ticketing-music-festival.json"),
  require("./case-study-luxury-goods-authentication-blockchain.json"),
  require("./case-study-blockchain-government-procurement.json"),
  require("./case-study-clinical-trial-blockchain.json"),
  require("./case-study-carbon-credit-tokenization.json"),
  require("./case-study-blockchain-settlement-financial-services.json"),
  require("./case-study-stablecoin-payroll-protocol.json"),
  require("./case-study-cross-border-payment-blockchain.json"),
  require("./case-study-defi-protocol-launch-arbitrum.json"),
  require("./case-study-defi-yield-aggregator.json"),
  require("./case-study-token-launch-dao-governance.json"),
  require("./case-study-gamefi-tokenomics-bear-market.json"),
  require("./blockchain-engineering.json"),
  require("./web3-digital-assets.json"),
  require("./blockchain-advisory-security.json"),
  require("./blockchain-development-for-businesses.json"),
  require("./blockchain-industries-hub.json"),
  require("./blockchain-project-planning.json"),
  require("./clickmasters-difference.json"),
  require("./blockchain-quality-outcomes.json"),
  require("./why-choose-clickmasters.json"),
  require("./blockchain-expertise.json"),
  require("./blockchain-technology-stack.json"),
  require("./blockchain-development-benefits.json"),
  require("./blockchain-post-launch-support.json"),
  require("./crypto-exchange-aml-compliance.json"),
  require("./hardware-wallet-integration.json"),
  require("./real-estate-tokenization-platform.json"),
  require("./concentrated-liquidity-market-making.json"),
  require("./token-burn-mechanisms.json"),
  require("./healthcare-data-exchange-blockchain.json"),
  require("./gamefi-development-company.json"),
  require("./crypto-payment-gateway-development.json"),
  require("./blockchain-consulting-banks.json"),
  require("./blockchain-development-real-estate-agents.json"),
  require("./blockchain-development-pharmaceutical.json"),
  require("./blockchain-development-food-safety.json"),
  require("./biometric-wallet-authentication.json"),
  require("./crypto-exchange-kyc-aml.json"),
  require("./asset-tokenization-multi-tranche-architecture.json"),
  require("./blockchain-development-sports.json"),
  require("./crypto-tax-reporting-integration.json"),
  require("./blockchain-disaster-recovery-planning.json"),
  require("./blockchain-medical-device-manufacturer.json"),
  require("./blockchain-nonprofit-grant-management.json"),
  require("./blockchain-political-campaign-finance.json"),
  require("./sustainable-play-to-earn-design.json"),
  require("./smart-contract-design-patterns.json"),
  require("./smart-contract-upgrade-patterns.json"),
  require("./employee-stock-option-tokenization-esop.json"),
  require("./blockchain-development-publishing-ebooks.json"),
  require("./blockchain-nonprofit-donor-engagement.json"),
  require("./blockchain-regenerative-agriculture.json"),
  require("./blockchain-p2p-lending-platform.json"),
  require("./blockchain-reit-tokenization.json"),
  require("./nft-art-platform-development.json"),
  require("./nft-game-asset-royalties.json"),
  require("./defi-stablecoin-mechanisms.json"),
  require("./defi-staking-distribution-architecture.json"),
  require("./social-recovery-wallet.json"),
  require("./crypto-wallet-push-notifications.json"),
  require("./blockchain-development-company-fort-collins.json"),
  require("./blockchain-development-company-huntsville.json"),
  require("./blockchain-development-company-shreveport.json"),
  require("./blockchain-development-company-laredo.json"),
  require("./blockchain-development-company-corpus-christi.json"),
  require("./blockchain-development-company-knoxville.json"),
  require("./blockchain-development-company-chattanooga.json"),
  require("./blockchain-development-company-tallahassee.json"),
  require("./blockchain-development-company-fort-lauderdale.json"),
  require("./blockchain-development-company-augusta.json"),
  require("./blockchain-development-company-west-palm-beach.json"),
  require("./blockchain-development-company-greensboro.json"),
  require("./blockchain-development-company-winston-salem.json"),
  require("./blockchain-development-company-columbia-sc.json"),
  require("./blockchain-development-company-savannah.json"),
  require("./blockchain-development-company-brownsville.json"),
  require("./blockchain-development-company-huntington-beach.json"),
  require("./listicle-best-blockchain-platforms-enterprise.json"),
  require("./listicle-best-crypto-payment-gateways.json"),
  require("./resource-top-blockchain-conferences.json"),
  require("./comparison-hardhat-vs-foundry.json"),
  require("./blockchain-private-equity-venture-capital.json"),
  require("./digital-product-passport-software.json"),
  require("./defi-bridge-security-advanced.json"),
  require("./defi-impermanent-loss-deep-dive.json"),
  require("./defi-vesting-attack-vectors.json"),
  require("./blockchain-content-library.json"),
  require("./blockchain-data-marketplace-platform.json"),
  require("./blockchain-real-estate-crowdfunding.json"),
  require("./smart-contract-security-checklist.json"),
  require("./blog-what-is-blockchain-development.json"),
  require("./blog-how-to-choose-the-right-blockchain.json"),
  require("./blog-how-blockchain-is-transforming-industries.json"),
  require("./blog-blockchain-development-cost-factors.json"),
  require("./blog-blockchain-vs-traditional-software-development.json"),
  require("./blog-how-to-build-a-blockchain-application.json"),
  require("./blog-crypto-aml-red-flags.json"),
  require("./blog-integrate-ledger-trezor-web3-app.json"),
  require("./blog-tokenized-real-estate-liquidity.json"),
  require("./blog-uniswap-v3-price-range.json"),
  require("./blog-patient-consent-management-blockchain.json"),
  require("./blog-how-to-choose-a-blockchain-development-company.json"),
  require("./blog-smart-contract-admin-keys-multisig-governance.json"),
  require("./blog-how-to-scope-a-defi-protocol-mvp.json"),
  require("./blog-how-to-evaluate-rwa-tokenization-platform-provider.json"),
  require("./blog-enterprise-blockchain-proof-of-concept.json"),
  require("./blog-crypto-wallet-security-testing-checklist.json"),
  require("./blog-nft-marketplace-architecture.json"),
  require("./blog-web3-app-development-timeline.json"),
  require("./blog-gamefi-security.json"),
  require("./blog-does-my-business-need-blockchain.json"),
  require("./blog-crypto-payment-reconciliation.json"),
  require("./blog-blockchain-consortium-governance-for-banks.json"),
  require("./blog-blockchain-property-records.json"),
  require("./blog-pharmaceutical-traceability-drill.json"),
  require("./blog-ibc-relayer-troubleshooting.json"),
  require("./blog-food-cold-chain-temperature-excursions.json"),
  require("./blog-how-to-test-passkey-based-crypto-wallets.json"),
  require("./blog-crypto-travel-rule-implementation.json"),
  require("./blog-loan-tape-data-validation.json"),
  require("./blog-offline-blockchain-ticketing.json"),
  require("./blog-blockchain-indexer-testing.json"),
  require("./blog-cross-chain-crypto-transfer-reconciliation.json"),
  require("./blog-ethereum-validator-disaster-recovery.json"),
  require("./blog-walletconnect-deep-link-testing.json"),
  require("./blog-medical-device-traceability-data-validation.json"),
  require("./blog-nonprofit-grant-cost-allocation.json"),
  require("./blog-concentrated-liquidity-strategy-backtesting.json"),
  require("./blog-enterprise-blockchain-integration.json"),
  require("./blog-ethereum-account-abstraction-erc-4337.json"),
  require("./blog-hyperledger-fabric-endorsement-policy-design.json"),
  require("./blog-blockchain-grant-milestone-verification.json"),
  require("./blog-p2p-lending-backup-servicer-migration.json"),
  require("./blog-commodity-tokenization-warehouse-reconciliation.json"),
  require("./blog-break-glass-access-healthcare-data-exchange.json"),
  require("./blog-tokenized-fund-distribution-waterfall.json"),
  require("./blog-institutional-crypto-exchange-architecture.json"),
  require("./blog-tokenized-private-credit-platform-design.json"),
  require("./blog-how-to-build-a-real-estate-crowdfunding-platform.json"),
  require("./blog-pharmaceutical-serialization-blockchain.json"),
  require("./blog-token-burn-smart-contract-design.json"),
  require("./blog-on-chain-options-protocol-design.json"),
  require("./blog-blockchain-ticketing-system-sports.json"),
  require("./blog-tokenized-carbon-credits.json"),
  require("./blog-crypto-market-surveillance.json"),
  require("./blog-solidity-access-control.json"),
  require("./blog-blockchain-academic-credential-verification.json"),
  require("./blog-blockchain-in-clinical-trials.json"),
  require("./blog-blockchain-e-tendering-system.json"),
  require("./blog-blockchain-land-registry-development.json"),
  require("./blog-blockchain-telecom-roaming-settlement.json"),
  require("./blog-blockchain-trade-finance-letter-of-credit-automation.json"),
  require("./blog-blockchain-aviation-maintenance-records-mro.json"),
  require("./blog-blockchain-intellectual-property-patent-management.json"),
  require("./blog-blockchain-construction-project-management.json"),
  require("./blog-blockchain-digital-evidence-chain-of-custody.json"),
  require("./blog-blockchain-automotive-vehicle-history-management.json"),
  require("./blog-blockchain-renewable-energy-trading-certificates.json"),
  require("./blog-blockchain-insurance-claims-automation.json"),
  require("./blog-blockchain-digital-product-passport-development.json"),
  require("./blog-how-to-build-a-liquidation-bot.json"),
  require("./blog-liquid-staking-protocol-development.json"),
  require("./blog-decentralized-prediction-market-development.json"),
  require("./blog-dao-governance-platform-architecture.json"),
  require("./blog-seedless-crypto-wallet-architecture.json"),
  require("./blog-nft-royalty-smart-contracts.json"),
  require("./blog-cross-chain-yield-aggregator-architecture.json"),
  require("./blog-perpetual-dex-liquidation-engine.json"),
  require("./blog-blockchain-electronic-health-records.json"),
  require("./blog-permissioned-blockchain-disaster-recovery.json"),
  require("./blog-smart-contract-testing-before-deployment.json"),
  require("./blog-gamefi-tokenomics-economy-model.json"),
  require("./blog-application-specific-blockchain-architecture-cosmos.json"),
  require("./blog-how-tokenized-commodities-work.json"),
  require("./blog-defi-protocol-upgrades.json"),
  require("./blog-crypto-payment-processing.json"),
  require("./blog-blockchain-data-sharing-marketplace.json"),
  require("./blog-how-decentralized-identity-works.json"),
  require("./blog-blockchain-grant-management-process.json"),
  require("./blog-interbank-reconciliation-permissioned-blockchain.json"),
  require("./blog-automated-liquidity-management-concentrated-liquidity.json"),
  require("./blog-blockchain-transaction-lifecycle-mobile-dapps.json"),
  require("./blog-tokenized-equity-administration.json"),
  require("./blog-agricultural-data-platform-sustainability.json"),
  require("./blog-crypto-exchange-customer-risk-rating.json"),
  require("./blog-blockchain-loan-management-system.json"),
  require("./blog-permissioned-blockchain-governance-hyperledger-fabric.json"),
  require("./blog-crypto-exchange-custody-architecture.json"),
  require("./blog-food-provenance-tracking-blockchain.json"),
  require("./blog-tokenized-private-equity-architecture.json"),
];
/* eslint-enable @typescript-eslint/no-require-imports */

const byPath = new Map(pages.map((p) => [p.path, p]));

/** Returns the content-driven page for a site path, e.g. "/services/smart-contract-development". */
export function getContentPage(path: string): ContentPageData | undefined {
  return byPath.get(path);
}

/** Paths of every content-driven page, e.g. for generateStaticParams. */
export function getAllContentPagePaths(): string[] {
  return pages.map((p) => p.path);
}
