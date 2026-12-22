# Damage, reloads, progression and economy

## Define the timing convention

Take positive integer health H and damage D. For deterministic hits with no mitigation, the number of hits is `ceil(H / D)`. The first shot is immediate. For rate R in shots per second, capacity C and reload L seconds of **additional** downtime, let n = hits − 1. Time to defeat is `n/R + floor(n/C)*L`. If reload replaces the normal interval, replace the reload term by `floor(n/C)*(L − 1/R)` under that model. Decide which behavior is intended before comparing code and design.

| H | D | R | C | L | Expected seconds, additive model |
| --- | --- | --- | --- | --- | --- |
| 10 | 10 | 2 | 4 | 3 | 0 |
| 40 | 10 | 2 | 4 | 3 | 1.5 |
| 41 | 10 | 2 | 4 | 3 | 5 |

The extra point crosses a magazine boundary. Compare this discontinuity with a target encounter length before scaling an entire wave. The [killTime function](../assets/web/labs.mjs) implements the additive model. The demo starts its cooldown and reload together. For that rule use the longer interval at a reload boundary and measure quantization at the simulation tick rate. Do not use one model to certify the other.

## Evaluate real combat

Log input tick, accepted shot tick, impact, damage, target state and ammunition. Separate reaction time, travel time, missed shots, invulnerability and animation locks. Never expect an average accuracy multiplier to predict reload tails. Simulate the sequence using seeded hit outcomes or recorded encounters. Pair builds on the same seeds, preserve rare failures and report median plus p95 by enemy class.

## Test the economy as a ledger

For each wave compute `end = start + earned − purchases − upkeep`. Record currency, price table version, transaction ID and item grant together. Enforce nonnegative balances, unique grants and atomic debits. Replay a duplicate purchase and a full inventory. No partial debit is acceptable.

For a hypothetical 100-credit upgrade, a player earns 30 per wave and spends 10 on upkeep. With no savings, steady income and one purchase opportunity after each wave, affordability begins after wave five. Test a weaker run with occasional lost rewards and a stronger run saving everything. Compare the first purchase wave, mandatory spending share, useful alternatives and unused currency at the end.

For weighted drops require finite nonnegative weights and a positive total. Draw u in [0,total), choose the first cumulative sum strictly greater than u. Cover zero weights and threshold boundaries deterministically. A rare outcome missing in a handful of rolls does not prove a bug. Keep a fixed reward schedule for tests that are about combat rather than randomness.

## Verification

From the skill root, run `node --test tests/labs.test.mjs tests/web.test.mjs`. The timing equation is derived here and checked at boundaries. The ledger and sample thresholds are design examples. No economy telemetry is bundled.

## Sources

Reviewed 2026-12-22.

- [MDA · mechanics and resulting play dynamics](https://users.cs.northwestern.edu/~hunicke/MDA.pdf)
- [Game Studies · rarity and power, design context](https://gamestudies.org/1001/articles/ham)
- [Hunicke and Chapman · adjusting challenge over play](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf)
