# Pathfinding on grids, navmeshes and flow fields

## Choose by cost and query shape

Write down the graph before choosing an algorithm. A vertex includes every property that changes future legal moves. A key, facing constraint or remaining fuel can turn one tile into several states. For a static tile field with four cardinal moves and one cost per destination, use the following rules.

| Query | Start with | Switch when |
| --- | --- | --- |
| Minimum hops, equal costs | BFS with a FIFO queue, O(V+E) | A costly tile can reverse the ordering of paths |
| Cheapest path with nonnegative edges | Dijkstra | One target and a useful conservative heuristic favor A* |
| One target with geometry | A* | Teleports make distance misleading, fall back to zero heuristic |
| Many actors, shared exit | Reverse Dijkstra plus a direction per reachable tile | Separate fields for distinct traversal rules or update changed sectors |
| Continuous walkable surface | Navmesh and local avoidance | A tile tactic needs exact movement points or footprint occupancy |

## Worked counterexample

Use the following two rows, start 0 and goal 2. The start is free. Entering cell 1 costs 9. All other entries cost 1.

```text
index   0 1 2      cost   1 9 1
        3 4 5             1 1 1
```

BFS can return 0 → 1 → 2 for 10. The four-step detour 0 → 3 → 4 → 5 → 2 costs 4. Any route avoiding cell 1 must go down and back up, so 4 is also a lower bound for such routes. A wall is absent from the graph. In the bundled representation 0 means blocked, never a free move.

## Invariants and implementation

Prioritize `f(n) = g(n) + h(n)`. Store the cheapest discovered cost g and that candidate's predecessor. Use `h = minimumPositiveCost × (|dx| + |dy|)`. Each cardinal step can reduce the distance by at most one and costs at least the multiplier. Thus h is consistent, zero at the goal and never overestimates. With diagonals, conveyors or teleport edges, prove a new bound or use Dijkstra.

1. Initialize start at zero. Only replace a candidate on strict improvement.
2. Push a new priority entry. Discard a popped entry when its stored g differs from the best known g. Break equal priorities by cell ID for replayable results.
3. Finish on a valid goal pop. Reconstruct to the start, or return null when exhausted. A valid start equal to the goal yields a singleton at cost zero.
4. For the consistent heuristic above and bounded degree, planning takes O(V log V) worst-case time and O(V) storage, including validation. Neither language version budgets work across frames.

From [the web module](../assets/web/pathfinding.mjs) in a Node module or browser with an appropriate relative import

```js
import {findPath} from './assets/web/pathfinding.mjs'
const costs = [1,9,1,1,1,1]
const route = findPath(costs,3,0,2)
const baseline = findPath(costs,3,0,2,'dijkstra')
console.log(route.cost, baseline.cost, route.path)
```

In [C#](../assets/unity/GridSearch.cs), use a flat int array and read the long cost. Both implementations cap cell count and weight at one million each. A valid but disconnected query returns null. Reject malformed input separately.

```csharp
var route = GameDevMaster.GridSearch.Find(new int[] {1,9,1,1,1,1}, 3, 0, 2);
if (route != null) foreach (int cell in route.Path) { /* map index to tile */ }
```

## Scaling and integration

For a shared goal propagate costs from the goal along reversed edges. Relax predecessor u through v with `D[v] + cost(u,v)`. Here that edge charges **v**, even while expanding backwards. At runtime choose the neighbor minimizing entry cost plus remaining distance. Never direct an actor through an infinite-distance tile. Version the field by obstacle revision and movement class. Check a sample of spawn costs against independent forward queries.

In Unity, check the request result, wait out pathPending and inspect complete, partial or invalid paths. Treat a partial path as a design decision. Check stopping distance and motion before declaring arrival. Replan on target displacement or stale topology, stagger agents, and discard a late answer from an older goal. Keep the last safe instruction while waiting.

## Verification

From the skill root, run `node --test tests/navigation.test.mjs`. The [suite](../tests/navigation.test.mjs) checks 7 named and 128 seeded grids against an independent relaxation oracle and compares C# and JavaScript routes. Requires pwsh for C#. Navmesh integration and crowd throughput still need a scene.

## Sources

Reviewed 2026-12-22.

- [Hart, Nilsson and Raphael, 1968 · minimum cost paths (paper)](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf)
- [Amit Patel · lower bounds and distance scales](https://theory.stanford.edu/~amitp/GameProgramming/Heuristics.html)
- [Red Blob Games · comparing frontier algorithms](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
- [Game AI Pro, chapter 23 · tiled flow fields](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter23_Crowd_Pathfinding_and_Steering_Using_Flow_Field_Tiles.pdf)
- [Unity 6000.0 · SetDestination contract](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/AI.NavMeshAgent.SetDestination.html)
