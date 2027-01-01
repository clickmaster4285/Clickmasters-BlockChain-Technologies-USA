// Impermanent loss for a two-asset pool where the second asset is the unit of account.
// ratio  = new price / entry price of the first asset
// weight = share of the pool held in the first asset (0.5 for a standard pool)
function impermanentLoss(ratio, weight = 0.5) {
  const pool = Math.pow(ratio, weight);
  const hold = weight * ratio + (1 - weight);
  return pool / hold - 1;
}

// Days of fee income needed to cover the gap to simply holding.
function breakEvenDays(depositUsd, ratio, feesPerDayUsd, weight = 0.5) {
  const holdUsd = depositUsd * (weight * ratio + (1 - weight));
  const gapUsd = -impermanentLoss(ratio, weight) * holdUsd;
  return gapUsd / feesPerDayUsd;
}

console.log(impermanentLoss(2).toFixed(4));          // -0.0572
console.log(impermanentLoss(2, 0.8).toFixed(4));     // -0.0327
console.log(breakEvenDays(10000, 2, 20).toFixed(1)); // 42.9
