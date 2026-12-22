# Tool commands, dependencies and reusable modules

The filename is retained for compatibility with v2 links. Commands below refer to the current checkout. Start at the skill root, outside any game project whose files you want to inspect. Quote absolute paths containing spaces. Node.js 24 and PowerShell 7 on PATH are the development baseline. No npm install is needed for the included samples.

## Choose a command

| Command | Output and boundaries |
| --- | --- |
| `node scripts/route.mjs "weighted grid pathfinding"` | Up to three English topic matches from the local index, no model or network |
| `node scripts/studio.mjs scan PROJECT 5000000` | File inventory, asset bytes, GLB header, Unity YAML and lockfile hints. Optional per-file threshold in bytes |
| `node scripts/studio.mjs build assets/web` | Checks index.html and directly referenced local scripts, images and links. Does not compile a build |
| `node scripts/studio.mjs frames trace.json 16.67` | Nearest-rank timing summary and optional p95 ceiling in ms |
| `node scripts/studio.mjs bench` | Simulation-only timings at three populations |
| `node scripts/studio.mjs test` | JavaScript tests and standalone C# checks, including intentional failure fixtures |
| `node scripts/evaluate.mjs report LOG_DIR` | Aggregation of previously recorded project results |
| `node scripts/knowledge-check.mjs` | Reference inventory, link checks and the routing exercise |

Replace uppercase arguments. The studio commands set a nonzero exit code for detected errors. The test command streams test logs followed by a JSON summary. Other studio commands print a single JSON object. Read the report, not just the exit code.

## Avoid false confidence

- The scanner skips symlinks and selected cache directories. It is read-only, but inventory names may be sensitive. An empty assets list can be valid for a procedural renderer.
- Web packages are compared to package-lock.json entries under packages. Unity packages use Packages/packages-lock.json. Exact numeric triplets are checked directly. A missing supported lock entry deserves investigation. Semver ranges, alternative lock formats, Git dependencies and API compatibility need a package-aware review.
- A GLB magic/version/length check does not parse its mesh. A Unity YAML check can flag a null script pointer. It cannot resolve the GUID graph. Use engine validation and a target launch.
- Dynamic imports, CSS dependencies, external URLs, response headers and case-sensitive hosting require a deployed or production-like test. The command name build is historical.

## Reuse deliberately

For the web example load core.js before arena.js and view.js. The two .mjs labs use ES modules independently. For Unity copy only the relevant runtime files from assets/unity, keep Editor scripts isolated and adapt storage and input. The inventory counts one resource, the profile stores best score and volume, and the object pool needs a full reset callback. Review these contracts before applying them to a different game.

## Verification

From the skill root, run `node --test tests/tools.test.mjs`. This intentionally submits a malformed GLB, a null script, an inconsistent dependency, a missing resource and a slow frame series. A pass means the bad inputs were detected.

## Sources

Reviewed 2026-12-22.

- [Node 24 · built-in test execution](https://nodejs.org/docs/latest-v24.x/api/test.html)
- [npm CLI 11 · package-lock structure](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)
- [Unity 6000.0 · package resolution lock files](https://docs.unity3d.com/6000.0/Documentation/Manual/upm-conflicts-auto.html)
- [Khronos glTF 2.0 · GLB container](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
