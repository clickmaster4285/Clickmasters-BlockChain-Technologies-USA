---
path: /howto/how-to-build-crypto-wallet
keywords: crypto wallet tutorial
title: Crypto Wallet Tutorial: Build a Wallet Step by Step
description: A crypto wallet tutorial in TypeScript: BIP-39 keys, signing with viem or ethers, ERC-4337 smart accounts, secure storage and testnet testing.
label: Crypto wallet tutorial
---

## Crypto wallet tutorial: what you will build

This crypto wallet tutorial turns the architecture above into working code. By the end you will have a minimal non-custodial EVM wallet core in TypeScript that can create a recovery phrase, derive accounts, sign messages and send a transaction on a testnet. It is the same core we start from on client wallets, before the mobile UI, secure storage and dApp connectivity go on top.

What you need:

- Node.js 20 or later and a TypeScript project
- `viem` (or `ethers` v6, shown as an alternative)
- An RPC endpoint for Sepolia from any provider, or a local `anvil` node from Foundry
- Testnet ETH from a Sepolia faucet

The steps below keep keys in memory to stay short. Step 5 covers where those keys must live in a real app. Do not paste a mainnet seed phrase into any code from this page.

## Step 1: generate a recovery phrase and derive accounts (BIP-39/32/44)

A wallet starts with entropy. BIP-39 turns 128 or 256 bits of it into a 12- or 24-word mnemonic, BIP-32 derives a tree of keys from the seed, and BIP-44 fixes the path, so `m/44'/60'/0'/0/0` is the first Ethereum account in every compatible wallet. That shared path is why a user can restore your wallet's phrase in another wallet and see the same address.

```ts
import { english, generateMnemonic, mnemonicToAccount } from "viem/accounts";

const mnemonic = generateMnemonic(english); // 12 words, from a CSPRNG
const account0 = mnemonicToAccount(mnemonic); // m/44'/60'/0'/0/0
const account1 = mnemonicToAccount(mnemonic, { addressIndex: 1 }); // m/44'/60'/0'/0/1

console.log(account0.address, account1.address);
```

With ethers v6 the equivalent is `Wallet.createRandom()` for a new phrase and `HDNodeWallet.fromPhrase(phrase, undefined, "m/44'/60'/0'/0/1")` for a specific path. Pick one library and use it everywhere; mixing them is a common source of path bugs.

Before you trust your derivation code, check it against the published BIP-39 and BIP-32 test vectors. If a known mnemonic does not produce the known address, nothing else in this crypto wallet tutorial matters.

## Step 2: sign messages and send a transaction

Signing is the core job of any wallet. Most dApps ask for three kinds of signature: a plain message (EIP-191, used for "Sign in with Ethereum"), typed data (EIP-712, used for permits and off-chain orders) and transactions.

```ts
import { createWalletClient, http, parseEther } from "viem";
import { sepolia } from "viem/chains";

const client = createWalletClient({
  account: account0,
  chain: sepolia,
  transport: http(process.env.SEPOLIA_RPC_URL),
});

const signature = await account0.signMessage({ message: "Sign in to Example" });

const hash = await client.sendTransaction({
  to: "0x000000000000000000000000000000000000dEaD",
  value: parseEther("0.001"),
});
```

viem fills in the nonce, gas limit and EIP-1559 fee fields from the RPC node. In a production wallet you show those values to the user before signing, decode the call data so they can see which contract function they are approving, and warn on unlimited token approvals. Typed-data requests deserve the same treatment: render the domain, the contract and every field, not a raw hex blob.

## Step 3: decide on account abstraction (ERC-4337 or EIP-7702)

A plain key pair (an externally owned account) is the simplest design, but it ties the user's funds to one seed phrase. Smart accounts move the rules into a contract, which makes these features possible:

| Feature | EOA from steps 1–2 | ERC-4337 smart account |
|---|---|---|
| Recovery | Seed phrase only | Guardians, social recovery, passkeys |
| Gas | User pays in the native token | A paymaster can sponsor gas or accept ERC-20 tokens |
| Batching | One call per transaction | Approve and swap in one operation |
| Spending rules | None | Daily limits, session keys, allowlists |
| Extra infrastructure | RPC node | Bundler, often a paymaster, an audited account contract |

With ERC-4337 the wallet signs a `UserOperation` instead of a transaction, sends it to a bundler, and the shared EntryPoint contract executes it. viem includes an account-abstraction module with a bundler client, and audited account implementations such as Safe's are available, so you rarely write the account contract yourself. EIP-7702, live on Ethereum mainnet since the 2025 Pectra upgrade, offers a middle path: an existing EOA can delegate to smart account code and keep its address.

Our rule of thumb in this crypto wallet tutorial: consumer wallets that target non-crypto users benefit most from smart accounts, while power-user and hardware-backed wallets often stay with EOAs. See [social recovery wallet architecture](/services/social-recovery-wallet) for how guardian recovery works in practice.

## Step 4: connect to dApps

A wallet that cannot talk to dApps has limited use. Implement EIP-1193 (the provider interface dApps call) if you ship a browser extension, announce it with EIP-6963 so it does not fight other extensions over `window.ethereum`, and integrate WalletConnect for mobile. Handle `eth_requestAccounts`, `personal_sign`, `eth_signTypedData_v4`, `eth_sendTransaction` and `wallet_switchEthereumChain` first; that set covers most dApps.

## Step 5: store keys securely

The code above holds the mnemonic in a JavaScript variable. That is acceptable in a crypto wallet tutorial and unacceptable in a product. Where keys should live:

- **Mobile:** generate the seed on the device and store it encrypted under a Secure Enclave or Android Keystore key, as described in the architecture section above, gated by biometrics.
- **Browser extension:** encrypt the vault with a key derived from the user's password using a memory-hard KDF (scrypt or Argon2), store only ciphertext, and lock the vault after a period of inactivity.
- **Server-side signing:** use an HSM or an MPC provider, never an environment variable.

Whatever the platform, never log, analytics-track or crash-report the mnemonic or private key, and never send it to your back end. Most wallet incidents we review trace back to one of those leaks rather than to broken cryptography.

## Step 6: test on a testnet before mainnet

Every crypto wallet tutorial should end with testing, because wallet bugs lose real money. A practical sequence:

1. **Unit tests** for derivation against BIP-39/32 test vectors, address checksums (EIP-55) and transaction encoding.
2. **Local chain:** run `anvil` and test sending, failed transactions, replaced transactions (same nonce, higher fee) and chain switching.
3. **Public testnet:** use Sepolia, plus the Sepolia testnets of any L2 you support (Base Sepolia, Arbitrum Sepolia, OP Sepolia). Test with slow RPC responses and dropped transactions, not only the happy path.
4. **Restore test:** wipe the app, restore from the phrase, and confirm every account and balance returns.
5. **Security review:** have someone outside the team review key handling before the first mainnet release.

When the core is solid, the remaining work is product: balances, token lists, history, push notifications and support flows. If you want a team that has shipped this before, our [crypto wallet development](/services/crypto-wallet-development) service covers mobile, extension and smart-account wallets, and our [custodial vs non-custodial wallet comparison](/comparison/custodial-vs-non-custodial-wallet) helps if the custody model is still open.

## FAQ

### Is this crypto wallet tutorial enough to launch a real wallet?

No. It covers the cryptographic core: key generation, derivation, signing and testing. A production wallet also needs hardware-backed key storage, transaction simulation, phishing protection, dApp connectivity, an independent security review and a support process for users who lose access.

### Should I use viem or ethers for a wallet?

Both are mature. viem is smaller, strongly typed and includes account-abstraction helpers; ethers v6 is widely documented and many existing codebases use it. For a new TypeScript wallet we usually choose viem.

### Can I build a wallet without account abstraction?

Yes. Most wallets in use today are still plain EOAs. Add ERC-4337 or EIP-7702 support when you need gas sponsorship, social recovery or batched calls, not by default.

### How long does it take to follow this crypto wallet tutorial?

An engineer comfortable with TypeScript can work through steps 1, 2 and 6 in a day on a local chain. Account abstraction, dApp connectivity and secure storage on each platform take longer, typically several weeks of work for a production-quality build.
