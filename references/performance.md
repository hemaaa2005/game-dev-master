# Frame pacing, profiling and optimization decisions

## Decide the measurement before changing code

Choose a build, device class, resolution, refresh settings, thermal conditions, seed, actor count and replayable camera path. Record the exact build IDs. Define a target with units, such as a p95 frame interval at or below 16.67 ms on the chosen device. The ideal interval is 1000 / target FPS in milliseconds. It is one end-to-end target. CPU and GPU work can overlap. Adding their independent percentiles is not a measurement of the frame interval.

Separate cold launch, warmed steady state and the heaviest encounter. Example procedure for each build: warm up for 30 seconds, collect three 60-second runs, alternate order and preserve the traces. Repeat on a lower-end target. Report frame count, median, p95, p99, maximum, threshold exceedances and the per-run range. Treat isolated stalls as events with timestamps. If the difference is within run noise, call the result inconclusive.

## Compute a reproducible statistic

The supplied analyzer sorts n nonnegative finite millisecond values and picks one-based rank `ceil(p*n)`. That nearest-rank convention also applies to median. For [10,11,13,40] the p95 is 40. Four samples illustrate the rule and are inadequate for a stable tail estimate. Sorting costs O(n log n) time and O(n) copied data. Record the percentile convention before comparing different tools.

```sh
node scripts/studio.mjs frames measurements.json 16.67
```

Use an array of frame durations, never cumulative timestamps or FPS. A p95 above the threshold exits nonzero. Preserve the JSON and diagnose its outliers. Do not discard backgrounding or loading samples silently. Report them in named segments.

## Isolate the limiting resource

| Observation | Controlled change | Next evidence |
| --- | --- | --- |
| CPU main thread spikes | Freeze AI updates for the same recorded frame sequence | Profiler markers, path requests and worst reaction delay |
| Physics spikes | Compare contact counts and step debt | Active pairs, broadphase and solver time |
| GPU frame varies with resolution | Reduce pixel count without changing simulation | GPU capture for shadows, fill, transparency and shaders |
| GC spikes after wave starts | Compare warm pool versus identical spawn schedule | Allocation callsites, retained heap and peak live objects |
| Memory rises across retries | Repeat scene entry and exit ten times | Retained object owners and resource counts after cleanup |

In Unity capture a player on the target before extrapolating from the Editor. In a browser use the Performance timeline and memory tools, and separate animation callback intervals from GPU completion. Minimize profiling overhead and record instrumentation settings.

## Interpret the included benchmark narrowly

The benchmark warms 100 simulation ticks and samples 600 for each of 10, 100 and 1,000 enemies. It uses an invulnerable player and no firing, with many enemies starting together. It excludes rendering, engine physics, real input, networking and audio. Run independent repetitions. Do not infer playable FPS or a maximum crowd size. A full comparison needs the same visible scene, an actual combat loop and a rendering trace.

## Verification

From the skill root, run `node scripts/studio.mjs bench`. This is a Node microbenchmark. Run node --test tests/tools.test.mjs for a failing threshold fixture. Treat target device performance as unmeasured until a capture exists.

## Sources

Reviewed 2026-12-22.

- [Unity 6000.0 · profiler data collection on target](https://docs.unity3d.com/6000.0/Documentation/Manual/profiler-profiling-applications.html)
- [W3C · High Resolution Time draft, monotonic clock concepts](https://www.w3.org/TR/hr-time-3/)
- [MDN · animation callback timing](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN · WebGL performance guidance](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
