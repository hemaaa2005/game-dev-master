# Enemy choices, planning and crowd steering

## Identify the failing layer

Capture one decision as tick, actor, world revision, sensed facts with timestamps, eligible actions, scores, chosen intent and observed motion. A correct pursuit decision with a blocked path points to navigation. A late observation of a despawned actor points to perception. Fixing both by increasing think frequency usually wastes budget.

| Technique | Example | Failure to test |
| --- | --- | --- |
| Finite state machine | Patrol → alert → chase → recover | Re-entering a state leaves a timer active |
| Behavior tree | Interruptible patrol, heal or attack sequences | A running child owns animation or reservations after abort |
| Utility | Compare several valid abilities under changing conditions | Near-equal scores cause rapid switching |
| GOAP | Obtain tool, clear route, rescue ally | Action preconditions change while a plan is running |

Use an FSM for a small exclusive mode set. Give each transition an event, guard, exit cleanup and entry action. Separate life state from locomotion when a combined enum starts growing multiplicatively. In a behavior tree, specify whether a selector reevaluates higher priorities every tick. Let a sequence advance on success and stop on failure or running. On interrupt, cancel the running leaf and release claims before selecting a new one.

## Worked ability selection

First reject invalid actions such as a skill on cooldown or a heal with no ally. Normalize distance and missing health to [0,1]. As a starting hypothesis score heal at `0.7*missingHealth + 0.3*urgency`, then tune from recorded encounters. Compare only against actions with the same utility scale. Define stable ordering and a switch margin.

```js
import {choose} from './assets/web/labs.mjs'
const actions = [
  {id:'guard', score:0.60, allowed:true},
  {id:'heal', score:0.65, allowed:true}
]
choose(actions,'guard',0.10) // guard
actions[0].allowed=false
choose(actions,'guard',0.10) // heal immediately
```

The example scans O(actions) and allocates a filtered list. Profile before replacing it with a single pass. Use a cooldown or a minimum commitment if interruption itself is harmful. Always allow hard invalidation. No valid action should yield an explicit fallback, such as holding position and requesting fresh facts.

## Plan only when sequences matter

Encode each action as preconditions, effects, cost and runtime completion test. For a locked exit, acquiring a key changes hasKey, unlocking requires hasKey and sets doorOpen, and crossing requires doorOpen. Bound expansion count and depth. Check current facts at execution, discard stale plans and use bounded retries. Replan after a failed precondition instead of applying predicted effects unconditionally.

## Many agents

Spread perception across deterministic buckets. At 60 simulation ticks per second and six buckets, an actor normally samples every 100 ms. Handle critical interrupts immediately. Keep route planning separate from local separation, arrival and avoidance. Cap acceleration before integrating movement, and define what agents do when all exits are occupied. Measure stuck duration, worst reaction time, query count and frame tails together. Compare one moving target in an open field with a narrow doorway at the same population.

## Verification

From the skill root, run `node --test tests/labs.test.mjs`. The utility example tests hysteresis, hard invalidation and no eligible action. Behavior trees, planners and crowd handling are design procedures here, not shipped engines.

## Sources

Reviewed 2026-12-22.

- [Colledanchise and Ögren · behavior trees, research text](https://arxiv.org/abs/1709.00084)
- [Game AI Pro, chapter 9 · utility theory](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter09_An_Introduction_to_Utility_Theory.pdf)
- [Game AI Pro 2, chapter 13 · practical planning](https://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter13_Optimizing_Practical_Planning_for_Game_AI.pdf)
- [Craig Reynolds · steering behaviors for autonomous characters](https://www.red3d.com/cwr/steer/gdc99/)
