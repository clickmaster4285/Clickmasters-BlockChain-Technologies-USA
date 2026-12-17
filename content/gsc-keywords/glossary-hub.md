---
path: /glossary
keywords: blockchain keywords | blockchain glossary | blockchain terminology
title: Blockchain Terminology Explained: Web3 Terms A to Z
description: Blockchain terminology explained for builders and buyers: the blockchain keywords in proposals and specs, what they commit you to, and which term set to read.
label: Blockchain terminology in practice
---

## Which term set to read first

The collections above are grouped by audience. If you are not sure where to start, match your role to a set:

| Your role | Start with | Then read |
|---|---|---|
| Business leader or product owner | [100 essential terms](/glossary/blockchain-glossary-essential) | [Enterprise and regulatory terms](/glossary/enterprise-regulatory-glossary) |
| Smart contract developer | [Solidity language terms](/glossary/solidity-language-glossary) | [Advanced developer terms](/glossary/advanced-blockchain-glossary) |
| Security engineer or auditor | [DeFi security terms](/glossary/defi-security-glossary) | Incident response terms |
| Compliance or legal | [Regulatory and compliance terms](/glossary/regulatory-glossary) | Enterprise and regulatory terms |
| Infrastructure engineer | Layer 2 and scaling terms | Cryptography fundamentals |

Blockchain terminology builds on itself. Reading the essentials first makes the advanced definitions much faster to absorb.

## Blockchain keywords that appear in every proposal

Vendor proposals, RFPs and pitch decks reuse the same blockchain keywords, and each one hides a decision you should see before you sign. The table below lists the ones we see most and the question to ask when you meet them.

| Keyword | What it should mean | Question to ask |
|---|---|---|
| Decentralized | No single party can change the rules or halt the system | Who holds admin keys, and can they upgrade or pause contracts? |
| Immutable | Deployed code cannot be changed | Is the contract behind a proxy? If so, who controls upgrades? |
| Trustless | Users rely on code and cryptography, not a company | Which off-chain components (oracles, relayers, servers) still need trust? |
| Audited | An independent firm reviewed this exact code | Which firm, which commit, and were all critical findings fixed? |
| Interoperable | Assets or messages move between chains | Through which bridge or messaging protocol, and what is its security model? |
| Gasless | Users do not pay transaction fees directly | Who pays (a paymaster or relayer), and what limits apply? |
| Non-custodial | Users control their own keys | Can the operator freeze, recover or move user funds in any way? |
| Enterprise-grade | Fit for regulated or large-scale use | Which SLAs, certifications and support terms back the claim? |

These blockchain keywords are not red flags on their own. They become red flags when the vendor cannot answer the question in the third column precisely.

## Where blockchain terminology changes meaning

The same word can mean different things on different stacks, which causes real misunderstandings between teams. Common examples of blockchain terminology that shifts with context:

- **Finality:** probabilistic on proof-of-work chains, economic finality after a set number of epochs on Ethereum, immediate once a block is committed on BFT-based chains such as Cosmos networks and many permissioned networks.
- **Account:** a key pair on Ethereum (an externally owned account) or a smart contract wallet; on Solana, an account is also where programs store data.
- **Node:** a full or archive node on public chains; in Hyperledger Fabric, peers and ordering nodes play distinct roles.
- **Token:** a fungible ERC-20 balance, an NFT, or a native asset, depending on context and standard.
- **Validator:** a staker running consensus software on a public proof-of-stake chain, or a known organization's node in a consortium.

When a specification uses one of these words, define it in the document's own glossary section so engineers, auditors and lawyers read it the same way.

## How to build a shared vocabulary for your project

On every engagement we keep a one-page list of project terms next to the specification. It takes an hour to start and saves many meetings later:

1. List the blockchain keywords that appear in the specification, contracts and user interface.
2. Write a one-sentence definition for each, specific to your system (for example, "Vault: the ERC-4626 contract that holds user deposits on Base").
3. Note the role or contract that each term maps to in code.
4. Review the list when the architecture changes and before an audit, so auditors receive consistent blockchain terminology.

If you would like help turning a draft specification into precise, auditable language, our [smart contract development](/services/smart-contract-development) team reviews specifications as part of every project.

## FAQ

### What are the most important blockchain keywords for beginners?

Start with blockchain, block, transaction, wallet, private key, smart contract, gas, consensus, token and node. Once those are clear, most other blockchain terminology is a refinement of one of them.

### Why does blockchain terminology vary between sources?

The field is young, many terms started as community slang, and different chains use the same word for different mechanisms. Always read a definition in the context of the network and standard it refers to. That is also why the same blockchain keywords can mean slightly different things on Ethereum, Solana and Hyperledger Fabric.

### How should I use blockchain keywords in a job posting or RFP?

Use the specific term rather than a general one: name the chain, the token standard and the tools (for example "Solidity, Foundry, ERC-4626 on Arbitrum") instead of generic blockchain keywords such as "Web3 expert". Specific terms attract candidates and vendors who actually match.
