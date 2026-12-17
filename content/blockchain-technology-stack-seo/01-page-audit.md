# 01 — Page Audit

**Date:** 7 December 2026
**Target:** new URL `/services/blockchain-technology-stack`, inner page of the "Why ClickMasters › Our Difference" pillar. Last of its three inner pages.

## 1. Before

- Nav item "Technology Advantage" pointed to `/#tech-stack`, the homepage tool grid (`TechStack.tsx`).
- The pillar linked to the same anchor ("Our tools and networks").

## 2. Neighbouring pages

| Page | What it owns |
|---|---|
| /technologies | "Blockchain platforms compared: how to choose" (platform comparison hub) |
| /technologies/* | Each chain (Ethereum, Solana, Arbitrum, Base, Hyperledger, …) |
| /blogs/what-is-blockchain-development | Informational "blockchain development stack" H2 (generic layer table) |
| /listicles/best-blockchain-development-tools | "best blockchain development tools" |

This page is the **commercial, first-person** stack: what we use, why, how we choose and how we keep it current.

## 3. Constraints applied

- Only tools the live homepage lists (`TechStack.tsx`, `Dominate.tsx` standards, Cosmos from `Comparison.tsx` networks row).
- No tool the homepage doesn't list (e.g. Slither, Chainlink, viem) is claimed as ours.
- Approved claims only; no prices.
