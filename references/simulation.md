# Time, transforms and continuous collision

## Decide which clock owns each effect

Sample input in wall time, advance gameplay on simulation ticks and interpolate presentation after stepping. Keep UI animations on an independent clock if pause must freeze game actions. Record tick-indexed commands and the RNG seed. Floating-point engine physics may diverge between builds even at the same step size.

Use an accumulator for a local simulation with variable rendering. [Clock](../assets/web/labs.mjs) accumulates integer microseconds multiplied by frequency. One tick costs a million scaled units. Subtract consecutive rounded absolute timestamps to avoid drift from rounding each interval. At 60 Hz a 255 ms interval represents 15.3 steps. With a six-step cap the example executes six, records nine dropped steps and retains 0.3 for blending.

```js
import {Clock} from './assets/web/labs.mjs'
const clock = new Clock(60, 6)
let last
function renderFrame(ms) {
  const now = Math.round(ms * 1000)
  const {steps, dropped, alpha} = clock.advance(last == null ? 0 : now - last)
  last = now
  for (let i=0; i<steps; i++) simulate(1 / clock.hz)
  recordSkipped(dropped)
  draw(previousState, currentState, alpha)
}
```

Supply the three project callbacks. Snapshot previous state before each tick. When paused or hidden reset last and the accumulator. Discarding debt slows local simulation under overload. Never silently drop authoritative commands in a replay or server. Choose backpressure, lower simulation load or resynchronization. In Unity let the engine own fixed stepping when using automatic physics.

## Motion and transforms

- For analog input divide by max(1, length). This preserves small deflections and limits diagonal speed. Convert local stick input to world-space using flattened, normalized camera axes. Guard the near-vertical forward vector with a stable fallback.
- Transform positions with translation (homogeneous w=1) and directions without it (w=0). Under nonuniform scale, transform surface normals by the inverse transpose of the linear part and normalize. Reject singular scale before inversion.
- In semi-implicit Euler update `v += a*dt` then `p += v*dt`. For a constant gravity projectile use `p(t)=p0+v0*t+g*t²/2` as a comparison. Halving dt should reduce accumulated integration error. Do not integrate an engine-owned body twice.
- For a fixed camera target use `a=1-exp(-k*dt)` with `k=ln(2)/halfLife`. Two half-lives leave 25% of the error. Interpolate unit orientations using Slerp. Check turns across +179° to −179° and zero-length look vectors.

## Fast colliders

When speed times dt exceeds obstacle thickness, sampling endpoints can miss a hit. For two discs subtract positions and velocities and sum radii. Solve `a*t² + 2*b*t + c = 0` with a = v·v, b = p·v and c = p·p − r². Return 0 for initial overlap. Reject stationary or separating pairs, negative discriminant and times beyond the interval. For an approaching pair the first root `c / (-b + sqrt(b² − a*c))` avoids cancellation. The sample assumes finite game-scale values and constant velocity. For rotating convex shapes or accelerating bodies use an engine sweep or validated substeps.

A spatial hash can reduce candidate pairs. Insert swept bounds in every crossed cell, floor negative coordinates, deduplicate unordered pairs and test exact contacts afterwards. Compare with brute force on small random scenes. Dense cells can still approach O(n²).

## Verification

From the skill root, run `node --test tests/labs.test.mjs`. Check equal tick counts, overload and six sweep cases. The clock and sweep are isolated samples. Test solver contacts and actual device input separately.

## Sources

Reviewed 2026-12-22.

- [Glenn Fiedler · accumulator and spiral of death](https://gafferongames.com/post/fix_your_timestep/)
- [Glenn Fiedler · explicit and semi-implicit integration](https://gafferongames.com/post/integration_basics/)
- [Box2D simulation · stepping and collision semantics](https://box2d.org/documentation/md_simulation.html)
- [Rory Driscoll · frame-rate independent damping](https://www.rorydriscoll.com/2016/03/07/frame-rate-independent-damping-using-lerp/)
- [Unity 6000.0 · Quaternion.Slerp](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Quaternion.Slerp.html)
- [Ericson · collision detection book, chapter map for further study](https://realtimecollisiondetection.net/books/rtcd/toc/)
