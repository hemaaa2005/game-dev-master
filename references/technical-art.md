# Static LOD production and visual review

## Preconditions and scope

Use the [batch tool](../scripts/art-pipeline.py) in a disposable Blender background process. It clears the session during reimport. Use a fresh destination directory for each run. Require one selected, unparented mesh with identity transform at world origin, meter scale, assigned materials and usable UVs. Review and apply intended modifiers on a copy first. Exclude animated meshes, armatures, shape keys, instanced assemblies and constraints. Review the license and the intended camera budget before batch processing.

```sh
blender -b --factory-startup --disable-autoexec model.blend --python-exit-code 1 -P scripts/art-pipeline.py -- export01 5000
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P scripts/art-preview.py -- export01
```

Replace model.blend by `-P tests/art-fixture.py` to generate an original coolant canister. The last numeric parameter limits LOD0 triangles and is an example. The batch creates three copies with collapse targets 1, 0.55 and 0.25. Actual counts depend on topology. Use authored meshes if simplification destroys important seams, silhouettes or moving joints.

## Read the evidence

| Stage | Gate | Human review still needed |
| --- | --- | --- |
| Geometry | Active UV, nonzero triangle and UV areas, assigned material indices | Seams, stretching, texture links and intended winding |
| LOD | Strictly decreasing triangle counts, same used material count, bounds within 2% per axis with a small absolute floor | Silhouette, clipping and surface identity |
| Round trip | Reimport each GLB and FBX, check triangles, material count and bounds within 0.01% per axis or 0.00001 units | In-engine shader appearance and axis conventions |
| Preview | SHA-256 compared to manifest for the GLBs before rendering | One camera cannot reveal every defect |

Keep report.json and preview.png. Reject incomplete runs marked pending. An existing folder or preview is protected. Regenerate in a new folder instead of overwriting evidence.

## Case study

On Blender 5.3.1 the supplied fixture produced 3,376 → 1,856 → 844 triangles. During development the orange bands broke visually in the lightest model despite passing the numerical checks. Increasing the band radius from 0.453 to 0.471 exposed enough geometry to keep the markings visible from the comparison camera. Repeat at actual gameplay distances. A 75% triangle reduction is not a 75% frame-time saving.

## Unity handoff

Copy the three FBX files and report.json to the same test asset directory. Place [the checker](../assets/unity/Editor/GdmImportCheck.cs) under Assets/Editor. Select the JSON in Project and run Tools → Game Dev Master → Check selected LOD report. It expects one MeshFilter per file and checks UV0 presence, material slots and triangle counts. Inspect Console and the imported models. Add an LODGroup, assign renderers by level and test transitions by screen coverage at several FOVs. Watch for popping, duplicate shadows and overdraw during fades.

## Negative controls

Repeat the fixture with budget 100, a deleted UV layer and an existing directory in separate trials. Expect rejection in all three cases. Confirm previous outputs have not changed.

## Verification

From the skill root, run `blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P tests/art-fixture.py -P scripts/art-pipeline.py -- fixture-out 5000`. The static fixture was run with Blender 5.3.1. Inspect the preview with the second command, substituting fixture-out. Unity import remains unverified.

## Sources

Reviewed 2026-12-22.

- [Blender 5.0 · Decimate semantics](https://docs.blender.org/manual/en/5.0/modeling/modifiers/generate/decimate.html)
- [Unity 6000.0 · mesh level of detail](https://docs.unity3d.com/6000.0/Documentation/Manual/LevelOfDetail.html)
- [Blender 5.0 · export operators](https://docs.blender.org/api/5.0/bpy.ops.export_scene.html)
