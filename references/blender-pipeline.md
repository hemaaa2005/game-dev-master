# Blender inspection and selected-object export

## Prepare a working copy

Use a trusted copy of the source, save in Object Mode and select only the intended export hierarchy. Include necessary parents. Inspect hidden objects, instancing, applied modifiers and missing textures. Save the working copy with selection intact before using background mode. Keep the original rig and source geometry untouched.

1. Compare world size with a one-meter reference. Confirm the intended pivot, up axis and forward direction using an asymmetric marker. Correct orientation once, then check it in the destination.
2. Inspect local rotation and nonunit scale. Check world determinant for mirrored or singular transforms. Review parents, armatures, animation and scale-sensitive modifiers before applying transforms on the copy. Never blindly apply all transforms to a rig.
3. Inspect face orientation, non-manifold regions and degenerate triangles. Recalculate closed, consistently orientable shells as appropriate. A double-sided leaf or open panel may intentionally differ. Preserve hard edges and custom normals.
4. Apply a checker to the intended UV set. Inspect stretching, texel density, overlap and lightmap requirements. Matching UV layer names alone is insufficient. Verify material slot assignment, texture paths and data color spaces.

## Choose the export path

Run from the skill root. Replace blender with the executable path, copy.blend with the selected working copy, and use an existing empty destination directory. Each script expects one new output filename after the separator. Keep the Blender switches before the script invocation.

```sh
blender -b --factory-startup --disable-autoexec copy.blend --python-exit-code 1 -P scripts/blender-validate.py
blender -b --factory-startup --disable-autoexec copy.blend --python-exit-code 1 -P scripts/blender-export-glb.py -- export/prop.glb
blender -b --factory-startup --disable-autoexec copy.blend --python-exit-code 1 -P scripts/blender-export-fbx.py -- export/prop.fbx
```

Read the JSON line among Blender logs. Local scale, rotation, mirroring and missing UV are warnings. Missing selected mesh or wrong mode raises an error. The simple exporter blocks empty or degenerate faces and existing output paths. It does not preflight all referenced images or detect flipped but nonzero normals. Check that each release includes only intended objects.

Use GLB for a self-contained web delivery when the loader supports its extensions. Use FBX with the project importer in Unity or a verified glTF importer. The supplied FBX preset disables animation baking, uses -Z forward and Y up and disables added leaf bones. Package external textures separately. For an animated export define clip ranges, sample rate, rest pose and root motion in a dedicated preset.

## Round trip

Import into an empty file and the destination runtime. Compare dimensions, front marker, origin, triangle counts, UVs, material appearance and shadow response. For rigs inspect bind pose, first and last frames, a bent limb and loop continuity. Run a formal glTF validator if available. A successful file write alone proves no rendering behavior.

## Verification

From the skill root, run `blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P scripts/blender-validate.py`. This smoke-check uses the factory selection. For a real asset include the .blend path as shown above. The documented API editions differ from the tested Blender 5.3.1 fixture. Check the installed operator schema before changing presets.

## Sources

Reviewed 2026-12-22.

- [Blender 5.1 manual · command-line switches](https://docs.blender.org/manual/en/5.1/advanced/command_line/arguments.html)
- [Blender 5.0 Python API · exporter operators](https://docs.blender.org/api/5.0/bpy.ops.export_scene.html)
- [Blender 5.0 manual · glTF materials and geometry](https://docs.blender.org/manual/en/5.0/addons/import_export/scene_gltf2.html)
- [Khronos · glTF Validator project](https://github.com/KhronosGroup/glTF-Validator)
