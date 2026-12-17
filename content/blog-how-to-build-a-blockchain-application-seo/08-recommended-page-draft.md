# 08 — Recommended Page Draft

Metadata and body are identical to `11-page-content.md` (the build source). Edit 11, then copy here.

- **SEO title:** How to Build a Blockchain Application | Clickmasters
- **Meta description:** How to build a blockchain application from scratch in 10 steps: one escrow dApp from idea to launch, with 2026 tools, tested code, timelines and costs.
- **URL:** /blogs/how-to-build-a-blockchain-application

---

<!--
PAGE METADATA (for implementation — not visible copy)
Source: 08-recommended-page-draft.md (research in 01–07; fact-check in 06)
Page type: blog post (step-by-step guide with a worked example), category Guides
SEO title: How to Build a Blockchain Application | Clickmasters
Meta description: How to build a blockchain application from scratch in 10 steps: one escrow dApp from idea to launch, with 2026 tools, tested code, timelines and costs.
URL: /blogs/how-to-build-a-blockchain-application
Breadcrumb: Home › Blog › Build a Blockchain Application
Primary keyword: how to build a blockchain application
Author: Clickmasters Blockchain Team · Published 5 December 2026
No [CONFIRM] items are in this file. Company claims are limited to the approved "since 2022" and "1,000+ projects". Every Clickmasters price and timeline is copied from a live cost page (file 05 §3). External facts are dated and sourced (file 06). The Solidity code compiles with solc 0.8.28 and both tests pass (Hardhat 3 Solidity test runner, 256 fuzz runs), 5 December 2026.
-->

# How to Build a Blockchain Application from Scratch

**To build a blockchain application from scratch, validate that the idea needs a shared ledger, choose a chain, design what lives on-chain and off-chain, write and test the smart contracts, build an indexer and a front end with wallet sign-in, get an independent audit, then deploy and monitor it. This guide follows one escrow app through all ten steps.**

"From scratch" here means building an application on an existing blockchain, which is what almost every product needs. Building a new blockchain network is a different, much larger project, covered briefly in Step 2. If you would rather hand the work to a team, our [blockchain application development services](/services/blockchain-development-services) follow the same steps. For background, see [what blockchain development is](/blogs/what-is-blockchain-development) and how it differs from [traditional software development](/blogs/blockchain-vs-traditional-software-development).

> - **Worked example:** a two-party escrow app. A buyer locks stablecoin payment, the seller delivers, and the money is released or refunded under rules everyone can verify.
> - **Ten steps,** each with the output you should have before moving on.
> - **Current tools (December 2026):** Foundry or Hardhat 3, OpenZeppelin Contracts 5.x, viem and wagmi, Sepolia testnets. Truffle, Ganache and Goerli are retired.
> - **Tested code:** the contract and tests below compile and pass.
> - **Typical effort:** an audited escrow contract takes 4–8 weeks; a full single-function app 10–16 weeks.

---

## The Worked Example: A Stablecoin Escrow App

Escrow is a good first blockchain application because the value of a blockchain is obvious: two parties who do not know each other want a neutral holder for the money, and a smart contract can be that holder without a bank or escrow agent in the middle.

Our app works like this:

1. A **buyer** and a **seller** agree a price, a delivery deadline and an **arbiter** who settles disputes.
2. The buyer creates the escrow and deposits the agreed amount of a US-dollar stablecoin.
3. When the goods or work arrive, the buyer releases the money to the seller.
4. If there is a dispute, the arbiter decides. If nothing happens by the deadline, the buyer can get a refund.

Everyone can see the escrow's state on the blockchain, and nobody, including us as the developer, can take the money or change the rules once it is funded. Each step below shows how that design turns into software.

## Step 1: Validate the Idea and Confirm You Need a Blockchain

Most products fail for business reasons, not technical ones. In CB Insights' analysis of 101 startup post-mortems, the most common reason for failure, cited by 42%, was no market need ([Fortune](https://fortune.com/2014/09/25/why-startups-fail-according-to-their-founders/), 2014). Check demand before you check chains.

Then ask whether the product needs a blockchain at all. It probably does if several parties who do not fully trust each other must share a record or move value, no neutral party can run that system cheaply, and public verifiability adds value. It probably does not if one company controls the data and users already trust it. Escrow passes the test: the whole point is that neither side has to trust the other or a middleman.

**Output:** a one-page brief covering the users, the problem, why a blockchain helps, what success looks like, and the rules of the escrow in plain language.

## Step 2: Choose the Blockchain

The chain decides your fees, speed, tools, wallet support and audience. For most new applications in 2026 the practical choice is an Ethereum layer-2 network (an L2), such as Base or Arbitrum, or Ethereum itself for high-value contracts. On 5 December 2026, 94% of daily Ethereum-ecosystem transactions ran on L2s rather than mainnet ([growthepie](https://www.growthepie.com/answers/percentage-of-ethereum-activity-on-l2s)). Solana and other chains are strong options with different languages and tools.

For the escrow we choose an EVM-compatible L2 because fees are low enough for small payments, major stablecoins are available, and the same Solidity tools work across many chains.

Two other routes exist. Companies sharing data with known partners may need a permissioned network instead of a public chain; that is the territory of [enterprise blockchain solutions](/services/enterprise-blockchain-solutions). And if you need your own fee rules, privacy or throughput, you may build an application-specific chain through [custom blockchain development](/services/cosmos-sdk-appchain-development), which is a much bigger project than an application. Our guide on [how to choose the right blockchain](/blogs/how-to-choose-the-right-blockchain) gives a scoring method.

**Output:** a short decision record naming the chain, the stablecoin, and why.

## Step 3: Design the Architecture

Decide what goes on-chain and what stays off-chain. On-chain storage and computation cost fees and are public and permanent, so keep only what must be trusted there.

| Component | Where it lives in the escrow app | Why |
|---|---|---|
| Escrow rules and funds | On-chain (smart contract) | The part both parties must trust |
| Deal descriptions, messages, files | Off-chain database or storage | Private, editable, too large for the chain |
| Personal data (names, emails) | Off-chain only | Must be deletable; never on a public ledger |
| Escrow history for screens | Off-chain indexer | Fast queries without reading the chain each time |
| User interface | Web app (later a mobile app) | Ordinary front-end engineering |
| Delivery or price data | Oracle, if needed | Brings outside facts on-chain |

Then settle the design questions that are expensive to change later:

- **Who can do what?** Only the buyer deposits; the buyer or arbiter releases; the arbiter or the deadline triggers a refund.
- **Upgradeable or immutable?** Our escrow is immutable: each deal is a small contract whose rules never change, so there is no admin key to steal. Larger systems often need upgrades; weigh the trade-off before you write code.
- **Which threats matter?** Stolen keys, a malicious arbiter, a token that behaves unexpectedly, and transactions sent in an unexpected order.

**Do you need an oracle?** Only if the contract must react to facts from outside the chain, such as a courier's delivery confirmation or an exchange rate. Our escrow uses a human arbiter instead, which is simpler and often fairer for disputes. When outside data is needed, [blockchain oracle integration](/process/blockchain-oracle-integration) brings it on-chain through services such as [Chainlink Data Feeds](https://docs.chain.link/data-feeds), and [Chainlink Automation](https://docs.chain.link/chainlink-automation) can trigger actions such as refunds at a deadline.

**Output:** an architecture document, a list of roles and permissions, and a short threat model. An architecture and scoping sprint for one product on one chain costs $8,000–$20,000 ([our process](/process)); see our [blockchain architecture design](/process/blockchain-architecture-design) guide.

## Step 4: Write the Smart Contracts

Set up a development framework. In 2026 the two main choices are Foundry, which reached version 1.0 in February 2025 ([Paradigm](https://paradigm.xyz/2025/02/announcing-foundry-v1-0)), and Hardhat 3, released in August 2025. See [Hardhat vs Foundry](/comparison/hardhat-vs-foundry) for the trade-offs. Build on audited libraries: OpenZeppelin Contracts 5.x provides tokens, access control and safe transfer helpers. Note that OpenZeppelin removed its old escrow contracts in version 5.0 ([changelog](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/CHANGELOG.md)), so tutorials that import them are out of date.

Here is the escrow contract. It is deliberately small, which makes it easier to test and audit.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @notice Two-party escrow paid in a stablecoin. Illustration only: not audited.
contract SimpleEscrow {
    using SafeERC20 for IERC20;

    enum State { AwaitingDeposit, Funded, Released, Refunded }

    IERC20 public immutable token;
    address public immutable buyer;
    address public immutable seller;
    address public immutable arbiter;
    uint256 public immutable amount;
    uint256 public immutable deadline;
    State public state;

    event Deposited(uint256 amount);
    event Released(address indexed seller, uint256 amount);
    event Refunded(address indexed buyer, uint256 amount);

    constructor(IERC20 token_, address seller_, address arbiter_, uint256 amount_, uint256 deadline_) {
        require(seller_ != address(0) && arbiter_ != address(0), "zero address");
        require(amount_ > 0 && deadline_ > block.timestamp, "bad terms");
        token = token_;
        buyer = msg.sender;
        seller = seller_;
        arbiter = arbiter_;
        amount = amount_;
        deadline = deadline_;
    }

    /// Buyer locks the funds (after approving this contract to spend them).
    function deposit() external {
        require(msg.sender == buyer, "only buyer");
        require(state == State.AwaitingDeposit, "wrong state");
        state = State.Funded;
        token.safeTransferFrom(buyer, address(this), amount);
        emit Deposited(amount);
    }

    /// Buyer confirms delivery, or the arbiter rules for the seller.
    function release() external {
        require(msg.sender == buyer || msg.sender == arbiter, "not allowed");
        require(state == State.Funded, "wrong state");
        state = State.Released; // update state before moving tokens
        token.safeTransfer(seller, amount);
        emit Released(seller, amount);
    }

    /// Arbiter rules for the buyer, or anyone can refund after the deadline.
    function refund() external {
        require(state == State.Funded, "wrong state");
        require(msg.sender == arbiter || block.timestamp > deadline, "not allowed");
        state = State.Refunded;
        token.safeTransfer(buyer, amount);
        emit Refunded(buyer, amount);
    }
}
```

A few things to notice, even if you do not write Solidity:

- **Every rule is a `require` check.** If a check fails, the whole transaction is reverted and nothing changes.
- **State changes before money moves.** This follows the checks-effects-interactions pattern that the Solidity documentation recommends, so that a token contract cannot call back in and act on an outdated state ([Solidity security considerations](https://docs.soliditylang.org/en/latest/security-considerations.html)).
- **Events** (`Deposited`, `Released`, `Refunded`) are the log the indexer in Step 5 reads.
- **No owner or admin.** Nobody can change the terms after deployment, which is the point of an escrow.

A production version would add more: support for many deals in one contract or a factory, fee handling, partial releases, dispute evidence and a policy on which tokens are allowed. Each addition is more code to test and audit, which is where experienced [smart contract development services](/services/smart-contract-development) earn their cost.

**Output:** contracts in a repository, with comments and a specification of each function's behaviour.

## Step 5: Build the Back End and Indexer

Reading data directly from the chain for every screen is slow and limited, so applications use an indexer: a service that listens for contract events and stores them in a database the app can query quickly.

- **Indexers:** subgraphs on The Graph Network (Subgraph Studio is the development sandbox; The Graph's old hosted service closed on 12 June 2024 ([The Graph](https://thegraph.com/blog/sunsetting-hosted-service/))), or self-hosted options such as [Ponder](https://ponder.sh), or managed services such as [Goldsky](https://goldsky.com).
- **Node access:** an RPC provider (Alchemy, Infura, QuickNode or your own node) to read the chain and send transactions. Use at least two providers so the app survives an outage.
- **Your own back end:** stores the off-chain parts of each deal (descriptions, messages, files), handles notifications and serves the front end.

For the escrow, the indexer turns `Deposited`, `Released` and `Refunded` events into a table of deals and their status, so a user's dashboard loads instantly.

**Output:** an indexer schema, an API for the front end, and monitoring for indexer lag.

## Step 6: Build the Front End and Wallet Flow

The front end is ordinary web engineering, usually React or Next.js, plus libraries that talk to wallets and the chain. In 2026 the common choice is [viem](https://viem.sh) for chain access and [wagmi](https://wagmi.sh) for React wallet hooks.

The wallet flow is where blockchain apps most often lose users. Depositing in our escrow takes two signatures: the buyer first approves the escrow contract to spend the stablecoin, then calls `deposit`. Explain each step on screen, show pending and confirmed states, and handle rejections gracefully.

Newer wallet technology can remove much of this friction:

- **Smart accounts (ERC-4337),** live on Ethereum since March 2023, allow batched actions and let the app pay users' gas fees through a paymaster.
- **EIP-7702,** activated with Ethereum's Pectra upgrade on 7 May 2025, lets ordinary wallet accounts gain smart-account features ([Ethereum Foundation](https://blog.ethereum.org/2025/04/23/pectra-mainnet)).
- **Embedded or social-login wallets** let users sign in with email or Google and never see a seed phrase. Our [web3 cost guide](/cost/web3-development-cost) prices this at $8,000–$20,000.

Many escrow users will be on phones. A responsive web app is enough at launch. Native apps, built through [Web3 mobile app development](/services/web3-mobile-app-development), add $60,000–$140,000 according to the same guide, so add them once the product has proven demand.

**Output:** a working web app connected to testnet contracts, with clear transaction states and error messages.

## Step 7: Test Thoroughly on Your Machine and a Testnet

A smart contract bug can be permanent and cost real money, so testing goes further than in most software. Start with unit tests, then add fuzz tests, which run a test with hundreds of random inputs. This fuzz test checks that, for any amount, releasing the escrow pays the seller exactly and leaves nothing behind:

```solidity
// Fuzz test: for any amount, release pays the seller exactly and empties the escrow.
function testFuzz_releasePaysSellerExactly(uint128 amount) public {
    vm.assume(amount > 0);
    SimpleEscrow escrow = _fundedEscrow(amount);
    vm.prank(buyer);
    escrow.release();
    assertEq(usd.balanceOf(seller), amount);
    assertEq(usd.balanceOf(address(escrow)), 0);
}

function test_strangerCannotRelease() public {
    SimpleEscrow escrow = _fundedEscrow(1_000e18);
    vm.prank(makeAddr("stranger"));
    vm.expectRevert("not allowed");
    escrow.release();
}
```

We ran these tests on 5 December 2026: both pass, and the fuzz test ran 256 random amounts. (`_fundedEscrow` is a helper that mints test stablecoins, creates the escrow and makes the deposit.)

Then broaden the testing:

- **Invariant tests:** properties that must hold after any sequence of actions, for example "the escrow never holds more or less than the agreed amount while funded".
- **Static analysis** in continuous integration, to catch common bug patterns automatically.
- **Testnet deployment:** Sepolia is "the recommended default testnet for application development" ([ethereum.org](https://ethereum.org/en/developers/docs/networks/)). L2s have their own, such as Base Sepolia and Arbitrum Sepolia. Goerli and Holesky are deprecated, and Hoodi is meant for validator testing, not apps.
- **User testing** with real people on the testnet, especially the approve-and-deposit flow.

Our [testing strategy](/services/blockchain-qa-testing-strategy) page shows how we structure this for larger systems.

**Output:** a passing test suite with high coverage, a testnet deployment and a list of fixed issues.

## Step 8: Get an Independent Audit

Before real money touches the contract, have it reviewed by a security firm that did not write it. Auditors check access control, business logic and the issues in the OWASP Smart Contract Top 10, whose 2026 edition starts with access control, business logic and price oracle manipulation ([OWASP](https://scs.owasp.org/sctop10/)).

Prepare by freezing the code, writing a short specification, and sharing your tests and threat model. Fix the findings, then have the auditor review the fixes. Our smart contract cost guide prices an escrow contract audit at $8,000–$18,000 ([cost guide](/cost/smart-contract-development-cost)). Our [audit process](/process/smart-contract-audit-process) page and [audit preparation checklist](/calculators/smart-contract-audit-preparation) explain what to send.

**Output:** an audit report with all critical and high findings fixed and re-checked.

## Step 9: Deploy to Mainnet

Deployment publishes the contract permanently, so treat it as a rehearsed release:

- **Use scripts,** not manual clicks, so the same steps run on testnet and mainnet.
- **Deploy from a secure key,** and move any admin or treasury rights to a multi-signature wallet such as Safe, which reported securing $35.25 billion across 61 million accounts in the first quarter of 2026 ([Safe Foundation](https://safefoundation.org/blog/safe-q1-2026-quarterly-report)). Our escrow has no admin, but a factory or fee contract would.
- **Verify the source code** on the block explorer so users can check it matches the audited version. Etherscan's API V2 verifies across dozens of EVM chains with one key ([Etherscan](https://docs.etherscan.io/etherscan-v2)); [Sourcify](https://sourcify.dev) is an open alternative.
- **Check the deployed contract** against the audited commit and run a small real transaction before announcing.

**Output:** verified mainnet contracts, a deployment record and a rollback plan for the off-chain parts.

## Step 10: Launch, Monitor and Maintain

A live blockchain application needs operations like any other service, plus a few extras:

- **Monitoring** of contract events, failed transactions and unusual activity, with alerts to someone on call.
- **RPC failover** and indexer-lag alerts, so the app keeps working when a provider has problems.
- **An incident runbook:** who decides what, how users are told, and what can be paused (our escrow cannot be paused, so the runbook focuses on the app and communications).
- **A bug bounty** once the contracts hold meaningful value.
- **Maintenance:** our cost guide's rule of thumb is 15–25% of the build cost per year ([blockchain development cost guide](/cost/blockchain-development-cost)).

Collect feedback, then plan the next version. For this escrow that might be multi-deal support, milestone payments or a mobile app.

**Output:** dashboards, alerts, a runbook and a roadmap.

## The Ten Steps at a Glance

| Step | Output | Who | Typical time |
|---|---|---|---|
| 1. Validate | One-page brief and escrow rules | Founder, product lead | 1–2 weeks |
| 2. Choose chain | Decision record | Solution architect | Days, within discovery |
| 3. Architecture | Architecture, roles, threat model | Architect, security engineer | 2–4 weeks with Step 2 |
| 4. Contracts | Contracts and specification | Smart contract engineers | Part of the 4–8 week contract build |
| 5. Back end and indexer | Indexer, API, monitoring | Back-end engineer | In parallel with Steps 4 and 6 |
| 6. Front end and wallets | Web app on testnet | Front-end engineer, designer | In parallel |
| 7. Testing | Tests, testnet deployment | Engineers, QA | Continuous; final pass before audit |
| 8. Audit | Audit report, fixes | External auditor | Typically several weeks including fixes |
| 9. Deploy | Verified mainnet contracts | Lead engineer, key holders | Days |
| 10. Operate | Monitoring, runbook, roadmap | DevOps, support | Ongoing |

Discovery (Steps 1–3) typically takes 2–4 weeks. An audited simple contract takes 4–8 weeks, and a complete focused dApp, including contracts, indexing, front end, wallet connection and audit, takes 10–16 weeks according to our cost guides.

## Recommended Tool Stack in 2026

| Job | Tools we would use today |
|---|---|
| Contract framework | [Foundry](https://getfoundry.sh) or [Hardhat 3](https://hardhat.org); [Remix](https://remix.ethereum.org) for quick experiments |
| Contract libraries | OpenZeppelin Contracts 5.x and the [OpenZeppelin Wizard](https://wizard.openzeppelin.com) |
| Front end | React or Next.js with viem and wagmi |
| Wallet sign-in | Browser and mobile wallets; embedded or social-login wallets for mainstream users; ERC-4337 smart accounts |
| Indexing | The Graph (Subgraph Studio and Network), Ponder or Goldsky |
| Node access | Two RPC providers, or your own node |
| Testing | Foundry fuzz and invariant tests or Hardhat 3 Solidity tests; static analysis in CI |
| Testnets | Sepolia, Base Sepolia, Arbitrum Sepolia |
| Verification | Etherscan API V2, Sourcify |
| Key management | Safe multi-signature wallets; hardware wallets for signers |
| Oracles | Chainlink Data Feeds and Automation, when outside data is needed |

**Tools and advice we no longer recommend.** Truffle and Ganache were sunset by Consensys in September 2023 and archived that December ([Consensys](https://consensys.com/blog/consensys-announces-the-sunset-of-truffle-and-ganache-and-new-hardhat)). Goerli and Holesky are deprecated testnets. The Graph's hosted service is closed. OpenZeppelin's `utils/escrow` contracts were removed in version 5.0. If a tutorial uses any of these, check its date. For a wider list, see our [blockchain development tools](/listicles/best-blockchain-development-tools) roundup.

## What It Costs and Who You Need

Figures from our published cost guides, for comparison only:

| Scope | Cost range | Timeline |
|---|---|---|
| Escrow contract only (development and audit) | $20,000–$48,000 | 4–8 weeks |
| Focused single-function dApp (contracts, indexing, front end, wallet, audit) | $52,000–$115,000 | 10–16 weeks |
| Add social-login wallets | +$8,000–$20,000 | |
| Add an indexing subgraph (if not already in scope) | +$10,000–$30,000 | |
| Add iOS and Android apps | +$60,000–$140,000 | |

A small team for the escrow app is a product lead, one or two smart contract engineers, a front-end engineer, a back-end or DevOps engineer, a designer for the transaction flows, and an external auditor. For budgets and pricing models, read [blockchain development cost factors](/blogs/blockchain-development-cost-factors), or get a first estimate from our [cost estimator](/calculators/blockchain-development-cost-estimator).

## Common Mistakes When Building a Blockchain App

1. **Starting with the chain, not the problem.** If nobody needs a neutral record, a database is cheaper.
2. **Putting too much on-chain,** including personal data, which cannot be deleted later.
3. **Following outdated tutorials** that use retired tools and testnets.
4. **Writing everything from scratch** instead of using audited libraries.
5. **Ignoring the wallet experience,** so users drop off at the first signature.
6. **Treating the audit as a formality,** or scheduling it the week before launch.
7. **Leaving admin keys on one laptop** instead of a multi-signature wallet.
8. **Launching without monitoring,** so problems are found by users first.

## Where a Development Partner Fits

You can build a blockchain application in-house if you have experienced smart contract engineers and security discipline. Many teams bring in a partner for the parts with the most risk. Clickmasters has built blockchain systems since 2022 and delivered more than 1,000 projects. Depending on the project, our teams cover:

- the whole build through our [blockchain development](/services/blockchain-development-services) and [dApp development](/services/dapp-development) services;
- [smart contracts and audit preparation](/services/smart-contract-development);
- [mobile apps for blockchain products](/services/web3-mobile-app-development);
- [permissioned networks for companies](/services/enterprise-blockchain-solutions);
- [oracles and integrations with existing systems](/process/blockchain-oracle-integration);
- [application-specific chains](/services/cosmos-sdk-appchain-development) when an existing network is not enough.

## Frequently Asked Questions

### How do I build a blockchain application from scratch?

Validate the idea, choose a chain, design what goes on-chain and off-chain, write smart contracts with audited libraries, build an indexer and a front end with wallet sign-in, test on your machine and a testnet, get an independent audit, then deploy verified contracts and monitor them. Each step should produce a clear output before you move on.

### How long does it take to build a blockchain app?

A simple audited smart contract takes about 4–8 weeks. A focused single-function app with contracts, indexing, a front end, wallet connection and audit takes about 10–16 weeks, according to our cost guides. Discovery adds 2–4 weeks at the start, and larger platforms take longer.

### How much does it cost to build a blockchain application?

An escrow contract with an audit costs about $20,000–$48,000 in our cost guide, and a focused dApp about $52,000–$115,000 including audit. Social-login wallets, extra chains and mobile apps add to that. Budget 15–25% of the build cost per year for maintenance.

### Which blockchain is best for building an app?

There is no single best chain. In 2026 most new consumer and business apps start on an Ethereum layer-2 such as Base or Arbitrum for low fees and wide tool support, or Ethereum itself for high-value contracts. Solana suits high-throughput apps. Companies sharing data with known partners may need a permissioned network.

### What programming language is used for blockchain applications?

Smart contracts on Ethereum and EVM chains are written in Solidity, with Vyper as an alternative. Solana programs use Rust, and Aptos and Sui use Move. The rest of the app, including the front end, back end and indexer, uses ordinary languages such as TypeScript.

### Do I need an audit for a small smart contract?

If it will hold real money, yes. Even small contracts can contain access-control or logic bugs, and mistakes are hard to undo once deployed. A single simple contract audit costs from about $5,000 in our cost guide. Thorough testing reduces audit findings but does not replace an independent review.

### Which testnet should I use instead of Goerli?

Use Sepolia for Ethereum application testing; ethereum.org calls it the recommended default for application development. Most L2s have their own Sepolia-based testnets, such as Base Sepolia and Arbitrum Sepolia. Goerli and Holesky are deprecated, and Hoodi is for validator and staking tests.

### Why does a blockchain app need an indexer?

Reading the chain directly for every screen is slow and cannot answer questions like "show all my open deals". An indexer listens for contract events and stores them in a database the app can query instantly. Options include The Graph, Ponder and managed services such as Goldsky.

### Can users use my app without a crypto wallet?

Yes. Embedded or social-login wallets let users sign in with email or a Google account, and smart accounts (ERC-4337) or EIP-7702 let your app pay gas fees on their behalf. These features add cost but greatly improve sign-up rates for mainstream users.

### Should I build in-house or hire a blockchain development company?

Build in-house if you have experienced smart contract engineers and the time to build security processes. Otherwise, a partner can deliver the contracts, audit preparation and launch while your team owns the product. Many companies combine both, keeping the front end in-house.

## Related Guides and Services

- [Blockchain development process](/process): the six phases we follow on every project
- [How to build a web3 app](/howto/how-to-build-web3-app): a process overview for web3 products
- [How to choose the right blockchain](/blogs/how-to-choose-the-right-blockchain): a scoring method for picking a platform
- [Blockchain vs traditional software development](/blogs/blockchain-vs-traditional-software-development): what changes in testing, release and security
- [Blockchain development cost factors](/blogs/blockchain-development-cost-factors): pricing models, budgets and running costs
- [Web3 development cost](/cost/web3-development-cost): dApp pricing by scope

## Plan Your Application With an Engineer

Book a 30-minute call with a solution architect. Tell us what your application should do and who will use it, and we will map it to these ten steps, tell you which parts belong on-chain, and outline a realistic first release.

**[Book a Free Strategy Call](/contact)** · [Estimate your project](/calculators/blockchain-development-cost-estimator)

*This guide is general information, current to 5 December 2026. The escrow code is an illustration that has not been audited; do not deploy it to hold real funds. Tool versions, network data and prices change often. Clickmasters Blockchain Technologies, building blockchain systems since 2022.*
