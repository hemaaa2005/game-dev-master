# Level blockout, procedural generation and reachability

## Start from the player contract

Pick movement speed, collision footprint, jump envelope, camera visibility, checkpoint rules and inventory capabilities. Build a graybox with a safe introduction, a constrained exercise and a combination test. Mark critical paths, optional rewards and return routes. Time a walk before committing art. An impossible gap should be fixed in the layout or design contract before adding visual detail.

## Construct, validate, repair

1. Save the generator version, settings, RNG algorithm and seed. Separate layout from decoration RNG so changing a prop cannot move a key.
2. Generate rooms and candidate connections. Connect the graph with a spanning tree and add a limited number of shortcuts. Place the entrance and exit using traversable graph distance. Check one-way drops from the landing side.
3. Reserve a valid route and clearance for the agent. Place each prerequisite before its first mandatory lock. Put optional rewards behind detours. Prevent collisions from decoration on the reserved path.
4. Validate the **final** collision grid. Account for actor radius by expanding blocked geometry or shrinking walkable space. A valid room graph can still produce disconnected corridors after tiling.
5. On failure record a seed and witness, then perform bounded repair. Example policy: move a key into the reachable component, revalidate and fall back to a known valid seed after three failed attempts. Track rejection rates so a fallback does not hide a broken generator.

## Why a tile-only visited set fails

```text
S.DE
#K##
```

Walk right, down to the key, back up, through the door and to the exit. The junction after pickup is a new state. [reachable](../assets/web/labs.mjs) visits `(cell, hasKey)` via BFS, encoding a state as `2*index + bit`. A door is legal only when the bit is set. With one reusable key there are at most 2V states and O(V+E) work. With k independent keys the upper bound grows to V·2^k. For consumable keys include remaining inventory and opened doors. A plain visited flag can reject valid routes or accept impossible ones.

```js
import {reachable} from './assets/web/labs.mjs'
reachable(['S.DE','#K##']) // true
reachable(['SDK.E'])        // false, key behind its own lock
```

## Evaluate difficulty and streaming

For each seed record shortest feasible distance, forced damage, retry count and completion time by experience band. Reachability says nothing about fairness. Test a novice player and a player who knows the shortcut. Use landmarks or lighting before adding mandatory text. For streamed areas pin the current cell and its needed neighbors. Test reversing direction mid-load, stale asynchronous completion and restoring a checkpoint near a cell border.

## Verification

From the skill root, run `node --test tests/labs.test.mjs`. The validator covers backtracking, a self-locked key, row wrapping and malformed input. Generator construction and streamed loading are project-specific.

## Sources

Reviewed 2026-12-22.

- [PCG textbook, chapter 3 · constructive dungeon and level generation](https://www.pcgbook.com/chapter03.pdf)
- [Red Blob Games · breadth-first graph traversal](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
- [Claessen and Hughes · randomized property checks](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf)
