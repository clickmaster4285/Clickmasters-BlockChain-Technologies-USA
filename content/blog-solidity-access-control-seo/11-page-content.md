<!--
PAGE METADATA (for implementation — not visible copy)
Page type: blog post (/blogs/solidity-access-control). Research in 00-research-report.md; facts in 06-fact-check-and-evidence.md; tested code in code/.
SEO title: Solidity Access Control Design and Testing | ClickMasters
Meta description: Solidity access control beyond onlyOwner: choose Ownable, AccessControl or AccessManager, find privilege escalation, limit each role and test permissions.
Primary keyword: Solidity access control. Secondary: OpenZeppelin access control, smart contract permissions, smart contract access control vulnerability, role-based access control in Solidity, Ownable2Step, OpenZeppelin AccessManager.
Not targeted (owned elsewhere): "smart contract admin keys", multisig thresholds, timelock setup, signer security, key handover (/blogs/smart-contract-admin-keys-multisig-governance); "smart contract design patterns" (/services/smart-contract-design-patterns); "smart contract testing" (/blogs/smart-contract-testing-before-deployment); "smart contract upgrade patterns" (/services/smart-contract-upgrade-patterns); "smart contract development services" (/services/smart-contract-development).
Company claims: approved only ("since 2022", "1,000+ projects", client owns code and keys, independent audit before launch, free strategy call).
-->

# Solidity Access Control: How to Design and Test Smart Contract Permissions

Here is a contract with sensible-looking roles. A security team can remove minters in an emergency, so the security role was made the admin of the minter role. The security team cannot mint, and a role check on-chain agrees.

Then someone takes over the security key, grants themselves `MINTER_ROLE`, and mints. Every check in the contract worked as written. The mistake was in the design: a role admin can grant as well as revoke.

Most guides to Solidity access control show you how to add a modifier. This one is about the design around the modifier: which model to choose, how to see what each account can really reach, how to limit the damage a valid role can do, and how to prove it all in tests. It is for engineers, protocol teams and technical founders. The examples were compiled with Solidity 0.8.28 and OpenZeppelin Contracts 5.6.1 and pass 15 tests on a local network. They are teaching examples, not audited code.

## What Solidity Access Control Has to Decide

**Solidity access control is the set of checks that decide who may call a function, under which conditions and with which values.** Any account can call any external function of a deployed contract, so a function without a check is open to everyone.

OWASP ranks access control first in its [Smart Contract Top 10 for 2026](https://scs.owasp.org/sctop10/SC01-AccessControlVulnerabilities/). Its definition covers more than identity: who may invoke privileged behaviour, "under which conditions, and with which parameters". That gives four questions for every privileged function:

| Question | Weak answer | Stronger answer |
|---|---|---|
| **Who** may call it? | The owner | A role named after one job |
| **What values** may they use? | Any | A ceiling or an approved list in the contract |
| **When** does it work? | Always | Only while unpaused, or after a delay |
| **For how long** do they keep the power? | Until someone remembers | Until an expiry date, where access is temporary |

A modifier such as `onlyOwner` answers the first question only. The rest of this guide works through the other three.

## Ownable vs AccessControl vs AccessManager

OpenZeppelin provides three models. None of them is best everywhere.

| Model | Fits | Costs you |
|---|---|---|
| **`Ownable2Step`**: one owner, who must accept a transfer | One contract with a few admin functions, all held by the same multisig | No separation. Whoever holds the owner account holds everything |
| **`AccessControl`**: named roles in each contract | One contract, or a few, with different jobs held by different accounts | Roles are managed contract by contract, and the role hierarchy needs review |
| **`AccessManager`**: one contract holds the permissions for many | Systems with many contracts, or rules that change after launch | A central contract that becomes the most valuable target, plus configuration that lives outside the code |

A single owner is often the right choice for a small contract. Five roles all held by the same multisig add complexity without separating anything. Move to roles when two powers should belong to *different* people, or need different speeds, such as an instant pause and a slow upgrade.

### Details that surprise teams

We ran each of these against OpenZeppelin 5.6.1 to confirm it:

- **`Ownable2Step` protects transfers, not renouncing.** `renounceOwnership()` still takes effect in one call and leaves the contract with no owner. Override it to revert if you never intend to use it.
- **Removing an admin does not undo their grants.** If an admin's key was compromised, revoking the admin leaves every role they handed out in place. You have to find and revoke those separately.
- **With `AccessManager`, a missing modifier is still a hole.** The manager only controls functions marked `restricted`. In our test an unmarked function stayed open to anyone, even after the target contract had been "closed" in the manager.
- **Assigning a function to a role can lock out the manager's admin.** Restricted functions belong to the admin role by default. Once we mapped one to another role, the admin could no longer call it without that role.
- **A delayed role cannot call directly.** With an execution delay set, the call reverts until it has been scheduled and the delay has passed. Test your operations scripts for this before an emergency.

## Role Hierarchies and Hidden Privilege Escalation

In `AccessControl`, every role has an admin role that can grant and revoke it. By default that is `DEFAULT_ADMIN_ROLE`, which is also its own admin. OpenZeppelin's documentation says this role [carries significant risk](https://docs.openzeppelin.com/contracts/5.x/access-control) for that reason.

The result is two different lists for each account: what it can do **now**, and what it can do **after granting itself more roles**. Reviews usually cover the first list. Attackers use the second.

This short function works out both. Give it each role's admin and members, plus the role that guards each function.

```js
export function reach(roles, gates) {
  const accounts = new Set(Object.values(roles).flatMap((r) => r.members));
  const report = {};
  for (const account of accounts) {
    const direct = Object.keys(roles).filter((r) =>
      roles[r].members.includes(account),
    );
    const held = new Set(direct);
    let grew = true;
    while (grew) {
      grew = false;
      for (const [role, { admin }] of Object.entries(roles)) {
        if (!held.has(role) && held.has(admin)) {
          held.add(role); // it can grant itself this role
          grew = true;
        }
      }
    }
    const can = (set) =>
      Object.keys(gates).filter((fn) => set.includes(gates[fn]));
    const now = can(direct);
    report[account] = {
      now,
      afterSelfGrant: can([...held]).filter((fn) => !now.includes(fn)),
    };
  }
  return report;
}
```

For the contract in the introduction, it reports that the security account can call nothing now and `mint` after a self-grant. We then confirmed that on-chain: the first `mint` reverted, and the same call succeeded after one `grantRole`.

Build the input from the contract's `RoleGranted`, `RoleRevoked` and `RoleAdminChanged` events, and read `getRoleAdmin` for each role. Basic `AccessControl` has no function that lists members. The model covers role grants only, so review upgrades and arbitrary calls separately: an account that can replace the code can reach everything.

### Give security a revoke-only power

The security team in our example needed to *remove* access quickly. It never needed to grant it. So instead of making it a role admin, give it one narrow function:

```solidity
/// Security can remove a role quickly but can never grant one.
function emergencyRevoke(bytes32 role, address account)
    external
    onlyRole(SECURITY_ROLE)
{
    if (role == DEFAULT_ADMIN_ROLE) {
        revert AccessControlEnforcedDefaultAdminRules();
    }
    _revokeRole(role, account);
}
```

A stolen security key can still cause disruption by removing every operator. It cannot take funds or give itself more access, and the admin can restore the roles. That is a much better failure to plan for.

## Limiting What a Valid Role Can Do

Role checks assume the right person holds the key. Good design also asks what happens when that is no longer true. The answer is to put limits in the contract, so that a stolen role has a known maximum cost.

Our example is a vault that pays suppliers. The operator can trigger payments, but the contract decides where the money can go and how much can leave in a day.

```solidity
/// Who: an operator. Where to: approved payees. How much: the daily limit.
function pay(address to, uint256 amount)
    external
    onlyRole(OPERATOR_ROLE)
    whenNotPaused
{
    if (!isPayee[to]) revert NotAPayee(to);
    uint256 day = block.timestamp / 1 days;
    uint256 spent = spentOnDay[day];
    uint256 remaining = dailyLimit > spent ? dailyLimit - spent : 0;
    if (amount > remaining) revert OverDailyLimit(remaining);
    spentOnDay[day] = spent + amount;
    token.safeTransfer(to, amount);
    emit Paid(msg.sender, to, amount);
}

function setDailyLimit(uint256 limit) external onlyRole(LIMIT_ROLE) {
    if (limit > limitCeiling) revert OverCeiling(); // fixed at deployment
    dailyLimit = limit;
    emit DailyLimitSet(limit);
}
```

| If this key is stolen | The worst it can do alone |
|---|---|
| Operator | Pay approved suppliers, up to the daily limit |
| Limit manager | Raise the limit to the fixed ceiling, or cut it to zero |
| Pauser | Stop payments until the admin unpauses |
| Security | Remove roles until the admin restores them |
| Default admin | Approve a new payee and appoint a new operator and limit manager: the highest-impact key |

The daily window resets at midnight UTC, so an attacker could use two days' allowance on either side of it. Use a rolling window if that matters. The table also shows where protection should be concentrated. The default admin belongs behind a multisig and a delay, which our guide to [smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance) covers in detail.

## Temporary Roles That Expire on Their Own

Contractors, migration scripts and incident responders need access for days, not forever. Standard `AccessControl` has no expiry, so the access lasts until somebody revokes it. You can add one by overriding `hasRole`, which every `onlyRole` check uses:

```solidity
function hasRole(bytes32 role, address account)
    public
    view
    override(AccessControl, IAccessControl)
    returns (bool)
{
    uint48 expiry = roleExpiry[role][account]; // 0 = no expiry
    return (expiry == 0 || block.timestamp < expiry)
        && super.hasRole(role, account);
}

function _grantRole(bytes32 role, address account)
    internal
    override
    returns (bool)
{
    _clearIfExpired(role, account);
    delete roleExpiry[role][account]; // a plain grant is permanent
    return super._grantRole(role, account);
}
```

The second function is there because of a trap. After a role expires, OpenZeppelin's own storage still says the account is a member. Without the clean-up, granting the role again restores access but emits **no `RoleGranted` event**, because the library sees nothing to change. Your monitoring would miss it. `_clearIfExpired` revokes the old record first, so the log shows a revoke and then a grant.

Expiry itself emits nothing either, since no transaction happens at that moment. Have your monitoring read the expiry dates, and don't rely on events alone.

## Access Control Vulnerabilities a Modifier Won't Catch

### The confused deputy

A contract holds `OPERATOR_ROLE` so that it can automate payments. It also has a general `execute(target, data)` function that anyone can call. Now everyone has `OPERATOR_ROLE`, because the vault sees `msg.sender` as the trusted contract. We reproduced this in a test: a stranger called the forwarding contract and the vault paid out.

Arbitrary calls are a real source of loss. In January 2026 about $13.4 million was drained through SwapNet contracts that users had approved, and CertiK said the cause was [likely an arbitrary call vulnerability](https://www.theblock.co/news/defi/2026-01-26-matcha-meta-swapnet-incident-386986). Before granting a role to a contract, read every function that lets a caller choose the target or the calldata.

### Callbacks and hooks without a caller check

A callback is an external function that you expect one particular contract to call. OWASP's [2025 case studies](https://scs.owasp.org/sctop10/SC01-AccessControlVulnerabilities/) include Cork Protocol, which lost $11–12 million when attackers called a Uniswap v4 hook directly, because the hook did not check that the caller was the trusted pool manager. List callbacks alongside admin functions in your review.

### The wrong idea of the caller

- **`tx.origin`** is the account that started the transaction, not the one calling you. Solidity's documentation says [never to use it for authorization](https://docs.soliditylang.org/en/latest/security-considerations.html).
- **Relayed transactions** make the relayer the `msg.sender`. If you support them, use one method for reading the sender in every function, and trust only a forwarder you have reviewed.
- **External calls to yourself** (`this.f()`) change `msg.sender` to the contract's own address.

### Initializers and upgrades

A proxy's `initialize` function normally sets the first admin, so anyone who calls it before you do becomes the admin. Initialize in the deployment transaction and disable initializers on the implementation. The upgrade function needs the strictest role of all. See our guide to [planning a DeFi protocol upgrade](/blogs/defi-protocol-upgrades).

## Testing Smart Contract Permissions With a Matrix

Most test suites check that the right account succeeds, and that one stranger fails. That misses the case where the *pauser* can also unpause. Test every state-changing function against every type of account.

The most useful part is the first assertion below. It reads the function list from the contract's ABI, so adding a function without deciding who may call it breaks the build.

```js
import assert from "node:assert/strict";

const DENIED = new Set([
  "AccessControlUnauthorizedAccount",
  "AccessControlInvalidDefaultAdmin",
]);

// expected: { "pause()": { args: [], allowed: ["pauser"] }, … }
export async function checkMatrix(contract, accounts, expected) {
  const writes = contract.interface.fragments
    .filter((f) => f.type === "function" && !f.constant)
    .map((f) => f.format("sighash"));

  // A new function fails here until someone decides who may call it.
  assert.deepEqual(writes.sort(), Object.keys(expected).sort());

  for (const [fn, { args, allowed }] of Object.entries(expected)) {
    for (const [name, signer] of Object.entries(accounts)) {
      const call = contract.connect(signer)[fn];
      const error = await call.staticCall(...args)
        .then(() => null, (e) => e.revert?.name ?? e.message);
      const denied = DENIED.has(error);
      assert.equal(denied, !allowed.includes(name), `${name} ${fn} ${error}`);
    }
  }
}
```

It uses ethers 6. For our vault it checks 15 functions against 6 accounts, 90 combinations in all. Functions inherited from the library count too, and they are the ones teams tend to forget. The helper treats only the listed errors as "denied", so add your own custom errors to the set.

Then add these:

- **Role changes.** Grant, use, revoke, and confirm the next call fails. Test the moment of expiry, not only a day later.
- **Limits.** Try one unit over each limit, and lower a limit after part of it has been spent.
- **Random sequences.** Our test makes random payments, grants, revocations and limit changes, and checks after each one that no day's spending passes the ceiling. Check that enough calls *succeed*. Our first version rejected everything because of a faulty random number generator, and it passed while proving nothing.
- **Deliberate bugs.** Remove one check and see whether a test fails. We tried 11 such changes. One survived at first, which showed us a missing test for a permanent grant replacing a temporary one.

For fuzzing, invariants and fork tests more broadly, see [smart contract testing before deployment](/blogs/smart-contract-testing-before-deployment).

## Permissions in Enterprise and Multi-Team Protocols

Larger organizations usually have the separation on paper already: treasury approves payments, risk sets limits, operations runs the system, security responds. Copy those boundaries into roles rather than inventing technical ones.

1. **Write the permission table first.** List each function, its role, its limits, its holder and the reason it exists. If nobody can give a reason, remove the function.
2. **Keep incompatible jobs apart.** The account that raises a limit should not also spend against it. Check by holder, not only by role: two roles held by one person are one role.
3. **Match speed to impact.** Pausing and revoking should be quick. Granting, unpausing, upgrading and approving payees can be slow.
4. **Connect joiners and leavers.** When someone changes team, the on-chain role has to change too. Put it on the HR checklist, with a named owner.
5. **Watch the permission events.** Alert on every role grant, revocation, admin change and ownership transfer, and compare the current holders with the approved table each month.

Governance can hold the admin role once a protocol is ready for it, but a vote takes days. Keep the narrow pause and revoke powers with a team that can act in minutes.

## Access Control Review Checklist

- Every state-changing function, including inherited ones, is in the permission table.
- Each callback checks which contract is calling.
- The reach of every account has been worked out, including self-grants.
- No role can approve and carry out the same payment.
- Fund-moving roles have limits in the contract.
- Temporary access expires, or has a named person and date for removal.
- Contracts that hold roles do not forward arbitrary calls.
- `renounceOwnership` and the last admin's removal are blocked or intended.
- The deployer holds no roles after launch, checked on-chain.
- The matrix test fails when a new function is added.

None of this replaces an independent review. A second team will question assumptions that yours has stopped noticing; our [smart contract audit process](/process/smart-contract-audit-process) explains what to prepare.

## Frequently Asked Questions

### What is access control in Solidity?

It is the set of checks that decide who can call a contract's functions, when, and with which values. Contracts usually compare `msg.sender` with an owner or a role. Without such a check, anyone can call an external function.

### Should I use Ownable or AccessControl?

Use `Ownable2Step` when one account, ideally a multisig, should hold every admin power in a small contract. Use `AccessControl` when different powers belong to different people or need different speeds. Roles that all sit with one holder add complexity without adding security.

### What is DEFAULT_ADMIN_ROLE in OpenZeppelin?

It is the admin of every role unless you set another, including itself, so its holder can grant itself any role it administers. OpenZeppelin recommends the `AccessControlDefaultAdminRules` extension, which allows a single holder and a two-step, delayed transfer.

### When should I use OpenZeppelin AccessManager?

When one system has many contracts, or when permissions will change after launch. It keeps the rules in one contract and supports delays per role holder. Every protected function still needs the `restricted` modifier, and the manager itself becomes the most important contract to protect.

### What are the most common access control vulnerabilities?

Missing checks on sensitive functions, unprotected initializers, callbacks that don't verify the caller, use of `tx.origin`, role admins that can escalate, and trusted contracts that forward arbitrary calls. Stolen admin keys lead to the same result even when the code is correct.

### How do I test access control in a smart contract?

List every state-changing function from the ABI and call each one from every type of account, checking who is allowed and who is refused. Add tests for role changes, expiry and limits, then remove checks on purpose to confirm that the tests notice.

## Related Guides and Services

- [Smart contract development](/services/smart-contract-development): design, build and testing, including the admin powers table.
- [Smart contract design patterns](/services/smart-contract-design-patterns): how access control fits with pausing, payments, oracles and upgrades.
- [Blockchain advisory and security](/services/blockchain-advisory-security): architecture and permission reviews for systems being planned or already live.
- [Smart contract admin keys and multisig governance](/blogs/smart-contract-admin-keys-multisig-governance): who should hold the roles you design here.
- [Smart contract security checklist](/tools/smart-contract-security-checklist): wider checks before launch.

## Get Your Permission Design Reviewed

ClickMasters has built blockchain systems since 2022 and delivered more than 1,000 projects. In [smart contract development](/services/smart-contract-development) work we write the permission table before the code, build the limits into the contract and hand over the tests with it. You own the code and the keys, and we recommend an independent audit before launch.

Send us your contract or your list of admin functions. We will work out what each account can reach and show you which powers to split, limit or remove.

**[Book a Free Strategy Call](/contact)**

## Sources

- OpenZeppelin: [Access Control guide](https://docs.openzeppelin.com/contracts/5.x/access-control) and [access API reference](https://docs.openzeppelin.com/contracts/5.x/api/access).
- OWASP: [SC01:2026 Access Control Vulnerabilities](https://scs.owasp.org/sctop10/SC01-AccessControlVulnerabilities/).
- Solidity documentation: [Security considerations](https://docs.soliditylang.org/en/latest/security-considerations.html).
- The Block: [SwapNet contract exploit](https://www.theblock.co/news/defi/2026-01-26-matcha-meta-swapnet-incident-386986), 26 January 2026.
