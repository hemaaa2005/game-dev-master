# Versioned data, persistence and telemetry

## Keep tuning, state and derived values apart

Give items stable string IDs independent of display text or array order. Use JSON or read-only configuration assets for shared stats, a per-session copy for mutable values and a computed view model for formatted labels. A saved current HP and a generated bar width must not compete as two sources of truth.

Before content reaches a scene, validate the schema version, finite numbers, ranges, unique IDs, foreign keys, asset paths, and acyclic prerequisites where cycles are forbidden. Report a structured path such as `waves[2].spawns[0].enemyId` and a human-readable cause. Use the same validator in import tools, editor previews and CI. Add undo, preview and a batch dry run when data entry is repeated.

## Upgrade a save without losing a player's progress

1. Read and preserve the original bytes before transforming them. Reject unreadable data and unknown newer schemas without writing defaults over them.
2. Apply pure migrations in order. Example v1 uses integer volume 0–100, v2 uses normalized gain. Map 40 to 0.4 once. Do not apply the transform again when loading v2. This example is independent of the bundled profile formats.
3. Validate after each step. Check duplicate inventory IDs, missing items, negative balances and maximum health after a balance patch. Define a policy for retired items.
4. Write a fresh slot, close it, reopen and validate. Switch the active pointer with a supported atomic operation or transaction. Retain a known-good fallback. Inject failure before and after the switch.
5. On web storage failure preserve the live session and display a clear unsaved status. For multi-record IndexedDB updates include all dependent stores in one transaction, wait for completion and handle abort. Test quota exhaustion and a second tab writing an old revision.

The [web profile](../assets/web/core.js) and [C# profile](../assets/unity/GameCore.cs) only store best score and volume. One uses JSON and normalized gain, the other a delimited record and integer percentage. Neither is a general migration service. A fallback default for preferences is not a safe recovery policy for purchased inventory.

## Instrument a question

Define the hypothesis before recording events. Example: did checkpoint B reduce repeated failures? Count unique sessions reaching B, attempts after B, resumptions and completions within one declared window. Partition by build, control scheme and level seed. Deduplicate event IDs and surface missing data. A quit between checkpoint and goal is an observation, not evidence of a particular motive.

Prefer opt-in diagnostics and coarse aggregates. Avoid personal text, account secrets and raw player histories in logs. Keep private evidence outside the public skill directory. State the collection purpose, access and retention window. Verify that disabling collection does not block offline play.

## Verification

From the skill root, run `node --test tests/web.test.mjs`. Checks basic profile round trips, broken JSON and unavailable storage. Add fixture saves from each supported schema before shipping migrations.

## Sources

Reviewed 2026-12-22.

- [MDN · IndexedDB transactions, completion and abort](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction)
- [OWASP · validate messages and limit sensitive logging](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html)
- [Unity · separation with ScriptableObject event channels](https://unity.com/how-to/scriptableobjects-event-channels-game-code)
