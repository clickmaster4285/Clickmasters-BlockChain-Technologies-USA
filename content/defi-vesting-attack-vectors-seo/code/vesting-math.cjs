// Checks every number quoted on the page. Run: node vesting-math.cjs
const DAY = 86400n;
const duration = 1460n * DAY; // four years of 365 days
console.log("duration seconds", duration.toString());

function divideFirst(total, elapsed) { return (total / duration) * elapsed; }
function multiplyFirst(total, elapsed) { return (total * elapsed) / duration; }

for (const [label, decimals] of [["18 decimals", 18n], ["6 decimals", 6n], ["2 decimals", 2n]]) {
  const total = 1000000n * 10n ** decimals;
  const a = divideFirst(total, duration);
  const b = multiplyFirst(total, duration);
  const stuck = total - a;
  console.log(label, "| divide-first pays", a.toString(), "| stuck units", stuck.toString(),
    "| stuck tokens", Number(stuck) / Number(10n ** decimals), "| multiply-first pays all:", b === total);
}

// Per-period truncation: 48 monthly unlocks of 1,000,000 whole units
const total0 = 1000000n, periods = 48n;
const per = total0 / periods;
console.log("per period", per.toString(), "paid after 48", (per * periods).toString(), "stuck", (total0 - per * periods).toString());

// Cliff: 4-year grant, 1-year cliff, 1,000,000 tokens
const t = 1000000n;
console.log("day 364", "0 (before cliff)");
console.log("day 365", multiplyFirst(t, 365n * DAY).toString());
console.log("day 730", multiplyFirst(t, 730n * DAY).toString());

// Top-up after start (OpenZeppelin VestingWallet rule): schedule applies to balance + released
// Wallet funded with 1,000,000 at start; at the half-way point another 1,000,000 arrives.
const half = duration / 2n;
const releasableBefore = multiplyFirst(1000000n, half);
const releasableAfter = multiplyFirst(2000000n, half);
console.log("releasable at half-way before top-up", releasableBefore.toString(), "after top-up", releasableAfter.toString(),
  "=> of the new 1,000,000,", (releasableAfter - releasableBefore).toString(), "is releasable at once");

// Share invariant: sum of position shares must equal total shares
let totalShares = 1000n; const positions = { attacker: 100n, others: 900n };
totalShares -= 60n; // buggy release: global total reduced, position record untouched
const sum = positions.attacker + positions.others;
console.log("total shares", totalShares.toString(), "sum of positions", sum.toString(), "invariant holds:", sum === totalShares);
