# State ownership, events and data layout

## Follow one command from input to evidence

Start with a concrete bug such as a duplicate reward. Trace the action from input binding to authoritative command, state mutation, saved result and HUD. Name exactly one writer per state. Before introducing an interface, identify what must be replaceable in a test or engine adapter.

| Layer | Owns | Dependency boundary |
| --- | --- | --- |
| Domain | Invariants, legal state transitions, outcomes | Plain data, no clock reads, scene references or DOM |
| Application | Command ordering, deduplication, tick and save boundaries | Inject clock, random source, persistence and event sinks |
| Engine adapter | Input maps, physics queries, scene lifecycle | Convert engine data into explicit commands or observations |
| Presentation | HUD, audio, particles, camera | Read snapshots and consume committed events |

Example order for a fatal hit: validate session and attack ID, apply damage once, clamp HP, commit death and reward, then publish a Death event carrying entity ID and tick. A hit animation must not grant currency. If the same command can arrive again, store the processed ID or acknowledged sequence with the outcome. A callback alone cannot guarantee exactly-once processing across a crash.

## Use the simplest communication model that fits

Use a direct function when the caller needs an immediate answer. Use an event channel when several observers need the same fact. Queue events when the consumer runs on a different clock or an observer might recursively trigger another mutation. Bound queue growth and explicitly decide what can coalesce. A health bar can skip intermediate values. A transaction ledger cannot.

```js
import './assets/web/core.js'
const deaths = new GDM.Bus()
const off = deaths.on(event => console.log(event.id))
const target = {hp: 2}
if (GDM.hit(target, 3)) deaths.emit({id: 7, tick: 30})
off()
```

The web bus iterates a listener snapshot and the C# channel invokes a synchronous delegate. Subscriber errors propagate. Keep callbacks short and handle recoverable presentation failures at the adapter boundary. Bind once and unsubscribe with the same delegate identity. Rehydrate a newly enabled HUD from the current snapshot before consuming events.

## Decide how to scale

A class per actor is easy to inspect. If a profile shows the same few fields being read across thousands of actors, test packed arrays of positions, velocities and active flags against the existing layout. Track cache-sensitive iteration time, allocations and conversion costs. Pool only if construction or collection is costly. Clear subscriptions, cooldowns, ownership and stale handles on reuse. The bundled pool assumes stable identity and successful reset. It is not thread-safe.

For jobs, create a read-only input snapshot, partition disjoint writes, express dependencies, then merge outputs in a stable order. Keep engine objects on their supported threads. Test single-worker and multi-worker results with the same recorded commands. Switching to ECS is justified only by measured net savings after synchronization and authoring cost.

## Refactor safely

Use one seam at a time. Capture old outputs on boundary cases. Extract the pure rule, call it behind the existing public API, compare the traces and retire the old path only when they match. Keep dependency injection explicit at construction. Avoid global locators that obscure object lifetime.

## Verification

From the skill root, run `node --test tests/web.test.mjs`. The bus, damage and pool examples are exercised. Run pwsh -NoProfile -File tests/core.ps1 for C# checks. These checks do not exercise scene reloads or jobs.

## Sources

Reviewed 2026-12-22.

- [Microsoft · C# subscriptions and lifetime](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/events/how-to-subscribe-to-and-unsubscribe-from-events)
- [Unity · ScriptableObject event channels](https://unity.com/how-to/scriptableobjects-event-channels-game-code)
- [Unity 6000.0 · jobs overview](https://docs.unity3d.com/6000.0/Documentation/Manual/job-system-jobs.html)
- [Robert Nystrom · Game Programming Patterns source repository, further reading](https://github.com/munificent/game-programming-patterns)
- [Jason Gregory · Game Engine Architecture, book resources](https://www.gameenginebook.com/)
