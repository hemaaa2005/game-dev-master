# Asset discovery, provenance and budgets

## Decide what to adapt

Write an art brief with a reference pose, dimensions in meters, camera distance, palette, material response, animation requirements and target format. Search for an existing authorized base before building generic props. Compare likely time for cleanup, UV repair, retargeting and rights verification with the cost of creating an original asset. Use a graybox until the visual and rights decisions are settled.

| Discovery link | Look for | Check before reuse |
| --- | --- | --- |
| [Kenney](https://kenney.nl/assets) | Readable sprites, icons and prototypes | Pack contents, size consistency and included license |
| [Quaternius](https://quaternius.com/) | Stylized character and prop sets | Rig conventions, material count and redistribution terms |
| [Poly Haven](https://polyhaven.com/) | HDR environments, textures and scans | Downloaded asset versus site artwork, resolution and memory |
| [Sketchfab](https://sketchfab.com/) | Specific downloadable models | Item-level download status, creator, license and third-party rights |
| [BlenderKit](https://www.blenderkit.com/) | Blender-native starting points | Dependencies, license category and source-sharing constraints |
| [OpenGameArt](https://opengameart.org/) | Art and audio | Record the chosen license option and required credits per file |

These are discovery destinations. No particular listing is pre-cleared. Never infer permission from a preview, price or a platform-wide label.

## Build a rights record

Capture the listing URL, creator, asset version, date, downloaded file identifier and a copy of applicable terms. Check modification, commercial distribution, bundling in a build and distribution of editable source separately. For a public repository, check rights to ship every source file. Isolate unresolved files from release builds. Ask the project owner before accepting terms or purchasing assets.

For CC BY 4.0 keep supplied attribution details, source and license links, existing notices and a clear note of changes. For CC0 retain provenance even when credit is not a condition. Confirm any separate trademark, model or third-party restrictions. If unclear, use a placeholder and request review. This workflow does not decide ownership.

## Budget against the scene

Test one representative asset **and** the busiest camera. If 40 visible copies share 120,000 candidate triangles for that prop family, an even starting allocation is 3,000 each. A hero prop near the player can borrow budget from distant variants. Track draw calls, unique materials, skeleton work and overdraw separately. Change silhouette, proportions and materials deliberately, then compare at gameplay size.

Complete the [asset register](../templates/asset-license-tracker.md), record the source-to-runtime mapping and rerun the import test after changing exporter settings.

## Verification

From the skill root, run `node scripts/studio.mjs scan assets/web 5000000`. The optional byte threshold is per recognized file. It cannot establish licensing or triangle cost. The procedural demo may have no external asset files.

## Sources

Reviewed 2026-12-22.

- [Creative Commons · CC BY 4.0 deed and full-license link](https://creativecommons.org/licenses/by/4.0/)
- [Creative Commons · CC0 1.0 deed](https://creativecommons.org/publicdomain/zero/1.0/)
- [Poly Haven · distinction between assets and website content](https://polyhaven.com/license)
