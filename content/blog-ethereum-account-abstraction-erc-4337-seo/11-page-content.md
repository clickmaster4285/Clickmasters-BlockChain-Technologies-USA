<!--
PAGE METADATA (for implementation, not visible copy)
SEO title: Ethereum Account Abstraction & ERC-4337 | Clickmasters
Meta description: Ethereum account abstraction explained: how ERC-4337 smart accounts, UserOperations, bundlers and paymasters work, what fails, and how EIP-7702 differs.
URL: /blogs/ethereum-account-abstraction-erc-4337
Primary keyword: Ethereum account abstraction
Research: 00-research-report.md (this folder); audit: ETHEREUM_ACCOUNT_ABSTRACTION_BLOG_SEO_AUDIT.md (repo root)
-->

# Ethereum Account Abstraction: ERC-4337 Smart Accounts, Paymasters, and Bundlers

Ethereum account abstraction lets a smart contract act as a user's account, so the rules for authorizing an action, executing it and paying its gas are written in code instead of being fixed by the protocol. For applications, this means users can approve several steps at once, recover access without a seed phrase or have their fees sponsored, depending on how the account is built.

On Ethereum this works through ERC-4337, a Final standard that needed no protocol change. Accounts sign "UserOperations", bundlers carry them to a shared EntryPoint contract, and optional paymasters pay the gas. Since the Pectra upgrade on 7 May 2025, EIP-7702 adds a second route that lets an existing wallet address delegate to smart account code.

This guide, for developers, CTOs and product teams, explains how the pieces fit, who pays when an operation fails, which versions must match and how to plan an implementation. Sources are listed at the end.

---

## What Ethereum Account Abstraction Means

Ethereum has two kinds of accounts. An **externally owned account (EOA)** is controlled by one private key: the protocol checks that key's signature, the nonce and the ETH balance for gas, and nothing else can be changed. A **smart contract account** is a contract whose code decides what counts as valid authorization, whether that is one key, several keys, a passkey, a spending limit or a time delay.

Account abstraction means making that validation and execution programmable. Several terms are often used loosely:

| Term | What it is |
|---|---|
| Externally owned account | A key pair; the protocol defines its rules |
| Smart account (smart contract account) | A contract that holds assets and validates its own operations |
| Smart wallet | A product built around a smart account: signers, recovery and interface |
| Wallet application | The app or extension users see; it may manage an EOA, a smart account or both |
| Account abstraction infrastructure | Bundlers, paymasters and RPC services that carry and fund operations |

Account abstraction does not remove EOAs or ordinary transactions. EOAs still sign transactions, and every ERC-4337 operation ends up on-chain inside a normal transaction sent by a bundler.

---

## Why Traditional Wallet Experiences Create Friction

The EOA model is simple and universally supported, but it costs users and products:

- **Gas in the native token.** A user holding only stablecoins cannot act until they buy the right network's gas token.
- **Separate approve and execute steps.** A swap often needs two transactions.
- **All-or-nothing keys.** Losing the seed phrase loses the account; leaking it loses the funds.
- **No on-chain limits.** An EOA cannot enforce "no more than $500 a day" or "only this game contract".
- **Hard onboarding.** Seed phrases, network switching and gas tokens lose non-technical users.

Many wallets soften these problems off-chain. Account abstraction removes the protocol-level constraints; it does not fix a confusing interface or a product users do not need.

---

## How ERC-4337 Works

ERC-4337 runs above the consensus layer. Instead of sending a transaction, a smart account signs a **UserOperation** that describes what it wants to do, and a separate network of bundlers submits it through one shared contract. The standard's own title, "Account Abstraction Using Alt Mempool", describes the design.

The components:

1. **Smart account.** The user's contract. It implements `validateUserOp` and pays gas when no paymaster does.
2. **UserOperation.** The signed request: sender, nonce, call data, gas limits, fees, optional factory and paymaster data, and a signature.
3. **UserOperation mempool.** A peer-to-peer pool separate from the normal transaction pool. The ERC-4337 documentation lists a shared mempool live on Ethereum, Arbitrum and Optimism; many teams send operations straight to one provider's bundler instead.
4. **Bundler.** A node that simulates UserOperations and submits valid ones in one transaction, paying gas up front.
5. **EntryPoint.** A singleton contract that validates and executes every operation in a bundle and settles gas.
6. **Account factory.** A contract that deploys the account with `CREATE2` on its first operation, so its address is known before it exists.
7. **Paymaster.** An optional contract that agrees to pay an operation's gas under its own rules.
8. **On-chain execution.** The account's calls to target contracts, made through the EntryPoint.

---

## The UserOperation Lifecycle, Step by Step

1. **The user starts an action** in the application, such as "approve and deposit".
2. **The application builds a UserOperation** for the user's account and calls the bundler's `eth_estimateUserOperationGas` for its gas limits. Post-operation gas is not included; the bundler API specification (ERC-7769) says it cannot be estimated reliably.
3. **The paymaster, if any, approves sponsorship**, often by signing the operation off-chain.
4. **The account's signer approves it**: a key, a passkey or any scheme the account accepts.
5. **The application submits it** with `eth_sendUserOperation`.
6. **The bundler simulates validation** and enforces the shared validation rules (ERC-7562). It must drop any operation whose simulation reverts.
7. **The bundler builds a bundle** of valid operations and calls `handleOps` on the EntryPoint, naming a beneficiary address that receives the gas fees.
8. **The EntryPoint runs a verification loop** over every operation: deploy the account if needed, call `validateUserOp`, check the nonce, call the paymaster's validation, and confirm deposits cover the cost.
9. **The EntryPoint runs an execution loop**: each account executes its call data, then the paymaster's `postOp` runs if the paymaster asked for it.
10. **The application reads the result** with `eth_getUserOperationReceipt`, which reports `success`, `actualGasCost`, `actualGasUsed`, the revert reason and that operation's own logs.

Validation and execution are deliberately separate. Validation must be cheap and predictable so a bundler can trust its simulation; business logic belongs in execution.

---

## Inside a UserOperation

A UserOperation is not an Ethereum transaction and has no transaction type. It is a data structure the EntryPoint understands. The bundler API uses an unpacked form; since EntryPoint v0.7, contracts receive a packed one:

```solidity
// ERC-4337 (Final), on-chain struct used by EntryPoint v0.7, v0.8 and v0.9
struct PackedUserOperation {
    address sender;              // the smart account (may not exist yet)
    uint256 nonce;               // 192-bit key + 64-bit sequence
    bytes initCode;              // factory address + factoryData, empty, or EIP-7702 data
    bytes callData;              // what the account should execute
    bytes32 accountGasLimits;    // verificationGasLimit (16 bytes) | callGasLimit (16 bytes)
    uint256 preVerificationGas;  // extra gas to pay the bundler
    bytes32 gasFees;             // maxPriorityFeePerGas (16 bytes) | maxFeePerGas (16 bytes)
    bytes paymasterAndData;      // paymaster address, its gas limits and data, or empty
    bytes signature;             // format defined by the account, not the protocol
}
```

Tutorials written for EntryPoint v0.6 use an older struct that will not work against v0.7 or later.

Key points:

- **The signature covers more than the operation.** The `userOpHash` is computed over the operation (excluding the signature), the EntryPoint address and the chain ID, so a signature cannot be replayed on another chain or another EntryPoint. Since v0.8 it is an EIP-712 hash that wallets can display and sign as typed data.
- **Nonces are two-dimensional.** A 192-bit key plus a 64-bit sequence, tracked per key, so an application can run independent streams (say, trades and settings) without one blocking the other. Within a key, order is strict.
- **`initCode` deploys the account.** On the first operation the EntryPoint calls the factory to create the account at its precomputed address. In v0.9 it is ignored if the account already exists.
- **Gas fields are separate budgets.** Validation, execution and the bundler's own overhead are limited independently.

The account checks each operation here:

```solidity
// ERC-4337 account interface (v0.7+)
function validateUserOp(
    PackedUserOperation calldata userOp,
    bytes32 userOpHash,
    uint256 missingAccountFunds
) external returns (uint256 validationData);
```

On a bad signature the account should return a failure value rather than revert. It must pay the EntryPoint `missingAccountFunds` if its deposit does not cover the gas. `validationData` can also carry `validUntil` and `validAfter` timestamps, which is how time-limited approvals and session keys expire.

---

## When Operations Fail: Who Pays

Failures at different stages have different costs, and this decides how you estimate gas, design a paymaster and explain errors to users:

| Where it fails | What happens | Who pays |
|---|---|---|
| Bundler simulation | Operation is rejected before submission | Nobody; it never reaches the chain |
| Validation on-chain (state changed after simulation) | EntryPoint skips at least that operation and may revert the whole bundle | The bundler, which paid for the bundle transaction |
| Execution reverts | Operation is included; the receipt shows `success: false` | The account or paymaster still pays for the gas used |
| Paymaster `postOp` reverts | The account's call data is reverted too | The paymaster still pays for the execution |
| Gas limits set far too high | A 10% charge on unused execution gas, added in v0.7 (the current specification also covers unused `postOp` gas); since v0.8 only when 40,000 gas or more is unused | The account or paymaster |

A reverted call is not free, so simulate the user's intent before asking for a signature. Paymasters are charged for failing or inflated operations, which attackers exploit (see below).

---

## Bundlers, Validation Rules and the Bundler API

A bundler is not the same as an RPC provider, even when one company runs both. An RPC node relays any signed transaction. A bundler accepts only UserOperations that pass its simulation and validation rules, because it pays for the bundle before being reimbursed.

**Why the rules exist.** If validation could read state that changes between simulation and inclusion, an operation could pass simulation and then fail on-chain at the bundler's expense. ERC-7562, which is still in Review, defines the shared rules:

- **Banned opcodes** in validation, such as `TIMESTAMP`, `NUMBER`, `BLOCKHASH` and `ORIGIN`.
- **Storage limits.** Validation may touch only the account's own and "associated" storage, such as its token balances.
- **Reputation.** Factories and paymasters start at `OK` and can be throttled or banned if their operations keep failing.
- **Staking.** Staked entities get more room. An unstaked paymaster, for example, may not return a `postOp` context.

**How bundlers are paid.** The EntryPoint pays the fees collected from the bundle's operations to the bundler's beneficiary address, and `preVerificationGas` covers overhead the EntryPoint does not meter, such as the bundle's base cost and calldata.

**The API.** ERC-7769, still a Draft, standardizes `eth_sendUserOperation`, `eth_estimateUserOperationGas`, `eth_getUserOperationByHash`, `eth_getUserOperationReceipt` and `eth_supportedEntryPoints`. Libraries such as viem wrap these in a bundler client.

---

## EntryPoint Versions and Compatibility

There is more than one EntryPoint. Each version is a separate deployment, and the account, SDK, bundler and paymaster must all target the same one:

| Version | Released | What changed |
|---|---|---|
| v0.6 | April 2023 | Nonces managed by the EntryPoint; original unpacked struct |
| v0.7 | February 2024 | Packed on-chain struct; unused-gas penalty |
| v0.8 | March 2025 | Native EIP-7702 support; EIP-712 UserOperation hash; factory front-running protection |
| v0.9 | November 2025 | ABI-compatible with v0.8 and v0.7; separate paymaster signature; block-number validity; `initCode` ignored for existing accounts |

v0.9 is the latest reference release and the default in OpenZeppelin Contracts 5.6, but provider support varies by chain, sometimes for bundling and not for paymasters. Use the newest version every component supports, and take its address from the official release notes, checked against the audit report, never from a tutorial.

---

## Paymasters and Gas Sponsorship

A paymaster pays gas for the UserOperations it approves. It is not a wallet: it holds no user assets and only decides whether to fund an operation.

**How it works.** During validation the EntryPoint calls the paymaster's `validatePaymasterUserOp`. The paymaster checks its rules and approves, optionally returning context. After execution, `postOp` lets it settle, for example by charging the user in tokens. Gas comes from the paymaster's **deposit** in the EntryPoint. A **stake** is separate locked collateral that bundlers check before allowing a paymaster more freedom. ERC-7562 sets a minimum unstake delay of one day, and stake is never slashed.

### Common paymaster designs

- **Allowlist paymaster.** Sponsors listed users or operations.
- **Verifying paymaster.** An off-chain service signs approval per operation; the contract checks the signature and expiry.
- **ERC-20 paymaster.** The user pays in a token while the paymaster pays ETH; pricing needs protection against stale rates.
- **Hybrid.** Combinations, as long as validation stays bounded and deterministic.

### Sponsorship scenarios

- A **Web3 game** sponsors in-game moves for new players, but not marketplace trades.
- A **DeFi application** sponsors a user's first approval and deposit, then stops.
- A **business** sponsors operations only for customers who completed verification.
- An **application** sponsors only calls to its own contracts and to selected functions.

### Controls and known attacks

Documented attacks target the paymaster's deposit: inflated gas limits that trigger the unused-gas penalty, operations built to revert, and, with ERC-20 paymasters, a token allowance granted during simulation and revoked before the bundle lands, so `postOp` reverts but the paymaster still pays for the execution. Collect payment during validation where possible. The controls:

- **Budgets** per day, per user and per operation.
- **Eligibility checks** before signing approval: verified user, allowed contract, allowed function.
- **Short approval expiry** and rate limits, so one approval cannot be reused at scale.
- **Gas-limit caps** in the approval policy.
- **Deposit monitoring** with alerts and a top-up procedure.

Hosted providers offer spend caps and sender allowlists; restricting sponsorship to particular contracts or functions usually happens in a webhook or your own signing service. **Sponsorship changes who pays; it does not remove the cost.**

---

## Smart Account Features: Standard Infrastructure vs What You Build

ERC-4337 standardizes how operations are carried, validated and paid for. Everything users notice, such as recovery or session keys, comes from the account contract you choose or write. No ERC-4337 account has these features automatically:

| Feature | Where it lives | Main trade-off |
|---|---|---|
| Social recovery and guardians | Account logic or a recovery module | Guardian collusion; delays users must accept |
| Multisignature and role-based permissions | Account validation logic | Slower approvals; permission sprawl |
| Passkeys | Custom signature validation (P-256 / WebAuthn) | Verifier cost on networks without the precompile; device sync policies |
| Session keys | Validation logic with scope and `validUntil` | Over-broad scope is the main risk |
| Spending limits and automated policies | Account or module logic | Must cover every transfer path, including batches |
| Transaction batching | The account's execute function (for example ERC-7821) | One failure reverts the whole batch |
| Sponsored transactions | A paymaster, not the account | Cost and abuse management |

Ethereum mainnet gained a native P-256 verifier (EIP-7951) in the Fusaka upgrade on 3 December 2025, lowering passkey validation cost there. Modular accounts (ERC-7579, a Draft) install features as modules, and OpenZeppelin Contracts ships account, signer, batching and paymaster building blocks; assembling and reviewing them is still your job.

For deeper treatment, see our pages on [social recovery wallet design](/services/social-recovery-wallet) and [passkey signers for smart accounts](/services/biometric-wallet-authentication). For a full wallet build, from signers and recovery to key security, our [crypto wallet development](/services/crypto-wallet-development) team covers smart account wallets end to end.

---

## ERC-4337 vs EIP-7702

The two are often presented as rivals, but they work at different layers. EIP-7702 adds transaction type `0x04`: an EOA signs an authorization naming a contract, and the protocol writes a delegation indicator to the EOA's code, so calls to that address run the contract's code. ERC-4337 is an application-layer system for smart contract accounts.

| Feature | ERC-4337 | EIP-7702 |
|---|---|---|
| Main approach | UserOperations processed through an EntryPoint contract | Protocol transaction that sets delegated code on an EOA |
| Account model | Smart contract account, usually at a new address | Existing EOA address running delegate code |
| Transaction flow | UserOperation, bundler, EntryPoint, account | Type `0x04` transaction with an authorization list |
| Bundler requirement | Yes | Not for delegation itself; needed when combined with ERC-4337 |
| EntryPoint | Required | Not part of EIP-7702 |
| Gas sponsorship | Through paymasters | Through ERC-4337 bundlers and paymasters, or a relayer you run |
| Typical use cases | New smart wallets, recovery, multisignature, sponsored onboarding | Giving existing EOA users batching and delegated features without a new address |

**They are designed to work together.** ERC-4337 lists EIP-7702 as a requirement. A delegated EOA can be the sender of a UserOperation, and EntryPoint v0.8 and later accept the EIP-7702 authorization alongside it; the bundler includes it in a type `0x04` transaction. EIP-7702 does not replace ERC-4337.

**The control model is the main difference.** After delegation, the EOA's original key can still sign transactions directly and can sign a new authorization that changes or clears the delegation. Delegate code cannot take that power away, so a 7702 account cannot offer true multisignature or social recovery against a leaked key. EIP-7702's security notes add three cautions:

- A poorly written delegate can give an attacker near complete control of the account.
- Storage left by an old delegate can collide with a new one.
- `require(msg.sender == tx.origin)` checks no longer protect against sandwich attacks or reentrancy.

An authorization signed with chain ID 0 is valid on every chain, so treat it with extra care.

---

## Security Risks in Smart Account Implementations

ERC-4337 standardizes the flow; it does not make an account secure. Risk sits in account, factory and paymaster code and configuration:

- **Signature validation.** Weak parsing or the wrong hash lets someone else act as the account.
- **Replay and nonces.** Sign the `userOpHash`, rely on the EntryPoint's nonce checks, and assign nonce keys deliberately in your backend.
- **EntryPoint trust.** Allow execution only from the EntryPoint and the account itself; changing EntryPoint version is a security-relevant upgrade.
- **Initialization and factories.** An unprotected initializer lets an attacker claim a new account. Factories should accept calls only through the EntryPoint's sender creator, which EntryPoint v0.8 introduced to stop front-running.
- **Validation code.** Break ERC-7562 rules and bundlers reject your users' operations.
- **Upgradeability.** Whoever controls upgrades controls the accounts. Use multisignature and time delays, as described in our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance).
- **Recovery, session keys and limits.** Guardians can collude, scopes can be too broad, and limits can be bypassed through batches or approvals.
- **Infrastructure dependency.** A single bundler or paymaster provider is a single point of failure.

Reduce the risk with a threat model, explicit authorization rules, fuzz and invariant tests (Foundry supports both), tests on forks of each target network, independent review and monitoring. Audited libraries do not cover the code you add or how you configure it. Our [crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist) lists the smart account and paymaster tests to run, and our [smart contract audit process](/process/smart-contract-audit-process) explains the review stage.

---

## How to Implement Account Abstraction: A Seven-Phase Plan

Plan product, contracts and infrastructure together; each depends on what your providers support on each network.

1. **Product and UX requirements.** Measure where users drop off, decide what to sponsor and for whom, set recovery and authorization requirements, and design failure messages.
2. **Account architecture.** Choose an audited, modular or custom account; define signature schemes, permissions, nonce keys, deployment timing and recovery; decide between EIP-7702 upgrades and new accounts for existing users.
3. **Infrastructure selection.** Compare bundler and paymaster providers on networks, EntryPoint versions, policy controls and pricing; plan a fallback provider; pin one EntryPoint version.
4. **Smart contract development.** Implement the account, factory, validation and execution controls and any custom paymaster, within ERC-7562.

   Our [smart contract development](/services/smart-contract-development) team builds account contracts, validation and execution modules, and paymasters.
5. **Application integration.** Build, estimate, sign and submit UserOperations, then track receipts and show clear results for success, revert and drop.

   Our [DApp development](/services/dapp-development) work covers this onboarding and transaction layer.
6. **Testing and security.** On local and forked networks, test valid, invalid and expired signatures, nonce keys, sponsored and unsponsored operations, reverts, recovery, bundler outages and paymaster abuse.
7. **Production deployment.** Deploy and verify contracts, confirm EntryPoint configuration per network, monitor success rates, revert reasons and paymaster spend, and agree incident and upgrade procedures before launch.

---

## Costs and Operational Considerations

There is no fixed price. Cost depends on account design, networks, features and hosted versus self-run infrastructure. Our [Web3 development cost guide](/cost/web3-development-cost) gives typical ranges. The main drivers:

- **Execution overhead.** Each operation pays for validation, EntryPoint processing and its share of bundle overhead (`preVerificationGas`); batching offsets part of this.
- **Account deployment.** The first operation pays for creating the account unless you deploy accounts in advance.
- **Sponsorship.** Paymaster spending is an ongoing operating cost that grows with usage, including failed operations.
- **Multi-network setup.** A `CREATE2` address depends on factory address, salt and init code, so the same account address across networks needs identical factory deployments, and EntryPoint versions must match.
- **Providers and monitoring.** Hosted bundlers and paymasters save build time but add fees and dependencies; monitoring is ongoing work.

---

## When to Use Account Abstraction, and When Not To

It is usually worth it for consumer apps and games with first-time crypto users, DeFi apps wanting sponsored onboarding or one-step approve-and-act flows, NFT platforms with frequent small actions, enterprise wallets needing multisignature and roles, subscription-style flows with scoped permissions, and products where on-chain recovery or limits matter.

It may be unnecessary when users transact rarely, already hold gas and use standard wallets without trouble, need no programmable account behavior, or when the team cannot run and monitor the extra infrastructure.

A practical decision path:

1. **Is wallet friction measurably losing users or blocking a feature?** If not, standard wallet connections may be enough.
2. **New users or existing EOA users?** New users point to ERC-4337 smart accounts. Existing users point to EIP-7702, usually combined with ERC-4337 for sponsorship.
3. **Do you need protection against a leaked key, such as recovery or multisignature?** That needs a full smart account, not EIP-7702 delegation.
4. **Will you sponsor gas?** Budget for it and design the abuse controls first.
5. **Can you operate it?** You need monitoring, a fallback provider and an upgrade policy.

---

## Common Implementation Mistakes

- **Treating "gasless" as free.** Model sponsorship as a cost line with caps.
- **Launching a paymaster without abuse controls** such as eligibility, expiry, rate limits and gas caps.
- **Copying v0.6 examples.** Match the struct and interfaces to your EntryPoint version.
- **Mixing EntryPoint versions** between account, SDK, bundler and paymaster.
- **Skipping first-use tests** of `initCode` deployment and initializer protection.
- **Putting timestamps or external reads in validation.** Bundlers will reject the operations.
- **Using one nonce key for everything** when operations should run in parallel, or many keys without tracking them.
- **Issuing broad session keys.** Scope them by contract, function, value and time.
- **Recovery without delays** or a way for the owner to cancel.
- **Depending on one bundler** with no fallback.
- **Hiding failures.** Show reverted and dropped operations clearly.
- **Not monitoring paymaster deposits** until sponsorship stops.
- **Assuming every wallet, network and provider supports the same features.**
- **Treating EIP-7702 and ERC-4337 as interchangeable.** Their control models differ.

---

## How ClickMasters Can Help

Clickmasters, founded in 2022, has delivered 1,000+ projects. On account abstraction work, depending on the project, our teams cover:
- account and paymaster architecture
- validation and execution logic
- wallet signing and recovery flows
- DApp integration
- security testing before launch

We will also say when a standard wallet connection or an EIP-7702 upgrade is the simpler answer.

---

## Frequently Asked Questions

### What is Ethereum account abstraction in simple terms?
A smart contract acts as your account, so its code decides how actions are authorized, executed and paid for, enabling recovery, limits, batching and sponsored gas.

### Does ERC-4337 need a hard fork?
No. ERC-4337 works through contracts and off-chain bundlers. EIP-7702, by contrast, changed the protocol in the Pectra upgrade on 7 May 2025.

### Are gasless transactions actually free?
No. The fee is still paid, by the paymaster's sponsor instead of the user, including for failed operations.

### Is a UserOperation a type of Ethereum transaction?
No. It is a signed data structure that bundlers submit to the EntryPoint inside an ordinary transaction.

### Does the bundler pay the gas?
Up front, then the EntryPoint reimburses it from each account's or paymaster's deposit. If an operation fails validation on-chain, the bundler absorbs the loss, which is why it simulates first.

### Does EIP-7702 replace ERC-4337?
No. EIP-7702 lets existing EOAs run smart account code; ERC-4337 provides the UserOperation, bundler and paymaster system. Many setups use both.

### Can I keep my existing wallet address and use smart account features?
Yes, with EIP-7702. The original key keeps control, so it adds convenience but no protection against that key leaking.

### Which networks support ERC-4337?
It depends on whether your EntryPoint version is deployed there and your bundler and paymaster providers serve it. There is no single official list.

### How much does account abstraction development cost?
It depends on audited-versus-custom accounts, network count, whether you run your own paymaster and review scope. Sponsored gas is an ongoing cost on top.

### When should a DApp implement smart accounts?
When gas tokens, seed phrases or repeated approvals measurably cost you users, or you need recovery, limits or delegated permissions enforced on-chain.

---

## Related Guides and Services

- [Blockchain technical standards reference](/resources/blockchain-technical-specifications): ERCs and EIPs used in Ethereum development.
- [Web3 development technical FAQ](/faqs/web3-development-faq-technical): short answers to build questions.
- [How to integrate Ledger and Trezor into a Web3 app](/blogs/integrate-ledger-trezor-web3-app): hardware signers for EOA flows.
- [How to test passkey-based crypto wallets](/blogs/how-to-test-passkey-based-crypto-wallets): WebAuthn validation tests.
- [Smart contract upgrade patterns](/services/smart-contract-upgrade-patterns): safe designs for account contracts.
- [Hardhat vs Foundry](/comparison/hardhat-vs-foundry): a toolchain for fuzz and invariant tests.

---

## Plan Your Smart Account Architecture

Tell us what your users struggle with and which networks you target. In a free 30-minute call we will look at account design, sponsorship and security, and whether ERC-4337, EIP-7702 or neither fits.

**[Book a Free Strategy Call](/contact)**

---

## Sources

- Ethereum standards: [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337), [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702), [ERC-7562 validation rules](https://eips.ethereum.org/EIPS/eip-7562), [ERC-7769 bundler RPC](https://eips.ethereum.org/EIPS/eip-7769), [EIP-1014 (CREATE2)](https://eips.ethereum.org/EIPS/eip-1014), [EIP-7951 (P-256 precompile)](https://eips.ethereum.org/EIPS/eip-7951), [ERC-7579](https://eips.ethereum.org/EIPS/eip-7579)
- Ethereum.org: [Pectra upgrade](https://ethereum.org/en/roadmap/pectra/) and [Fusaka upgrade](https://ethereum.org/roadmap/fusaka/)
- Reference implementation: [eth-infinitism account-abstraction releases](https://github.com/eth-infinitism/account-abstraction/releases)
- ERC-4337 documentation: [bundler mempool](https://docs.erc4337.io/bundlers/userop-mempool-overview.html) and [paymaster types](https://docs.erc4337.io/paymasters/types.html)
- OpenZeppelin: [Contracts 5.x account abstraction](https://docs.openzeppelin.com/contracts/5.x/account-abstraction)
- Pimlico: [ERC-4337 vs EIP-7702](https://docs.pimlico.io/guides/eip7702/erc4337-vs-eip7702) and [supported chains](https://docs.pimlico.io/guides/supported-chains)
- Alchemy: [conditional sponsorship rules](https://www.alchemy.com/docs/wallets/transactions/sponsor-gas/conditional-sponsorship-rules)
- OtterSec: [paymaster security research](https://osec.io/blog/2025-12-02-paymasters-evm)
- Foundry: [fuzz testing](https://getfoundry.sh/forge/fuzz-testing) and [invariant testing](https://getfoundry.sh/forge/invariant-testing)

*This guide is general technical information, current to 17 December 2026. Standards and provider support change; check the linked specifications and your providers' documentation before building.*
