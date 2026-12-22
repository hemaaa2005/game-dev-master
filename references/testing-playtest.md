# Deterministic tests, playtesting and visual regression

## Turn a symptom into a reproducible contract

Record the build, device, scene, initial save, difficulty, RNG seed, input order and first incorrect observation. Repeat from the same initial state. Report failures per attempts. Change one factor at a time until the shortest failing trace remains. Separate severity (impact) from scheduling priority. Keep logs and screenshots free of secrets.

Example: enter shop while charging, close on primary fire, hold for two ticks, release outside the window and return. Expected zero projectiles until a fresh press, then one. Trace raw input, context, action queue and projectile count. If the raw input is correct and two events are queued, investigate duplicate subscriptions before changing cooldown.

## Pick the cheapest meaningful test

| Scope | Oracles | Failure the layer misses |
| --- | --- | --- |
| Pure rules | Given inputs, assert exact state and invariants | Scene bindings and engine scheduling |
| Generated cases | Check legality, monotonicity or an independent small solver | An incorrect property shared by both implementations |
| Integration | Real state transitions, focus changes, save/load and reload | Device-specific latency |
| Visual | Stable image, semantic HUD state and manual review | Player intent and feel |
| Soak | Repeated retries, retained memory, p99 and exceptions | Experience of a first-time player |

Freeze clock and RNG. For generated failures retain the seed, shrink the map or input sequence, and commit a minimal regression. Test both success and rejection. An inventory transaction either fully succeeds or leaves both wallet and inventory unchanged. An extra lethal hit cannot produce another reward. For navigation compare path cost and legality rather than imposing an arbitrary route among ties.

## Compare images responsibly

Fix viewport, DPR, fonts, camera, seed, locale, OS and renderer. Wait for assets and a named state rather than a fixed sleep. Capture before, after and a difference image. Mask only approved nondeterministic areas and record the mask. Inspect the failure before replacing a baseline. Use the same browser engine for pixel comparisons. Test narrow screens, RTL and long labels with semantic assertions on visible controls too.

## Combine automation and player judgment

Reproduce first, add a failing test, make the smallest fix and rerun adjacent scenarios and the full applicable suite. Track skipped tests and stale result files. A retry that passes intermittently remains a flaky finding. Use a blind playtest to observe navigation, control mapping, readable feedback and timing. Ask what the player expected before explaining the intended behavior. Document the result in the [bug report](../templates/bug-report.md) and [playtest checklist](../templates/playtest-checklist.md).

The [browser harness](../tests/browser.html) disables automatic frames and invokes ticks directly. It checks a controlled input path. Also play a real loop to detect scheduling, graphics and audio problems.

## Verification

From the skill root, run `node scripts/studio.mjs test`. The suite exercises local samples and validation failures. It neither runs arbitrary project code nor automatically certifies the target build.

## Sources

Reviewed 2026-12-22.

- [Claessen and Hughes · QuickCheck, property-based testing](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf)
- [Playwright · visual comparisons and platform variability](https://playwright.dev/docs/test-snapshots)
- [Node 24 · test runner](https://nodejs.org/docs/latest-v24.x/api/test.html)
- [Unity Test Framework 1.4 · execution and result arguments](https://docs.unity3d.com/Packages/com.unity.test-framework@1.4/manual/reference-command-line.html)
