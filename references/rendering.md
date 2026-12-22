# Materials, lighting and GPU diagnosis

## Diagnose an asset that looks different in the game

Use the same model, camera, exposure, background and a neutral light. Place one neutral gray reference and one chrome sphere beside the prop. Isolate the problem in passes: silhouette, unlit base color, normals, roughness, direct lighting, environment lighting, shadows and post-processing. Record the first pass where images diverge. A dark metallic object in an empty environment may have nothing to reflect.

| Input | Expected interpretation for glTF 2.0 | Test |
| --- | --- | --- |
| Base color RGB and emissive texture | sRGB color decoded for lighting | Show as unlit with a defined output transform |
| Metallic-roughness | Linear data, roughness green and metallic blue | Preview one channel at a time |
| Tangent-space normal | Linear vector data | Rotate a grazing light and inspect mirrored islands |
| Occlusion | Linear red channel | Disable contribution and compare creases |

Apply color conversion exactly where the renderer expects it. Do not decode texture data twice. In a custom Three.js pass check working space, tone mapping and final output conversion. If the shape looks correct unlit but seams appear when lit, inspect tangent generation, split normals, UV discontinuities and mismatched normal-map conventions.

## Estimate the cost you can actually change

A 2048² RGBA8 base level uses 16 MiB before compression. A complete mip chain adds roughly one third for square textures. Include layers, cube faces and duplicates. Compressed transfer bytes are not runtime GPU memory. Identify supported native formats and transcoder costs before adopting KTX2. Check detail and aliasing under motion, especially UI edges and thin markings.

For repeated props count visible instances, material variants and passes. Compare repeated draws against compatible instancing in the actual render pipeline. A single huge batch can harm culling. Texture atlases need padding at lower mip levels. Measure both CPU submission and GPU time. For occlusion culling test interiors and wide views separately.

## Shader experiments

1. Fix camera, resolution and light count. Capture a warmed baseline after shader compilation.
2. Replace expensive fragments with a constant color while preserving geometry and depth behavior. If cost falls, restore texture fetches, lights and branches one group at a time.
3. Vary render scale while keeping simulation fixed. Compare transparent particle coverage, shadow distance and post-process passes. A timing change is a clue, not proof of a single bottleneck.
4. Restore visuals. Inspect specular shimmer, shadow acne, LOD transitions and banding. Decide on the change with measured deltas and identical comparison images.

## Verification

From the skill root, run `node scripts/studio.mjs scan assets/web`. The scanner only inventories recognized assets. Use renderer captures and GPU timings for these experiments. No PBR renderer is included in Night Shift.

## Sources

Reviewed 2026-12-22.

- [Khronos · glTF 2.0 material specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [Three.js · color management and working space](https://threejs.org/manual/pages/color-management.html)
- [Khronos · KTX file format](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html)
- [Unity 6000.0 · instancing](https://docs.unity3d.com/6000.0/Documentation/Manual/GPUInstancing.html)
- [Real-Time Rendering · authors’ resource index for deeper reading](https://www.realtimerendering.com/)
