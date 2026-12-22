# Canvas, TypeScript, Three.js and browser lifecycle

## Select the adapter

Canvas 2D suits sprite layers, text and a modest number of projected primitives. Three.js supplies scene, material and camera management. Use raw WebGL when the required buffers, shader passes or batching strategy justify owning resource management. Keep game rules independent of the rendering choice. The [Night Shift view](../assets/web/view.js) projects simple shapes onto Canvas and does not need Three.js.

## Drive one loop

Give one owner the active animation request and input listeners. Use the callback timestamp instead of counting frames. Convert milliseconds to seconds exactly once. Bound catch-up, record dropped steps and dispose the handle when leaving the scene. On blur or hidden visibility, release tracked inputs, pause gameplay and clear elapsed debt. Do not fast-forward through time spent away. Network games need a fresh authoritative snapshot.

Use discriminated states for optional UI and validate untrusted JSON at runtime. This TypeScript sketch shows how to make a newly added state a compile-time review point.

```ts
type Phase = {kind:"play"} | {kind:"shop", itemId:string} | {kind:"paused"}
function focus(p: Phase): string {
  switch (p.kind) {
    case "play": return "canvas"
    case "shop": return p.itemId
    case "paused": return "resume"
    default: { const missing: never = p; return missing }
  }
}
```

## Fix pointer drift after resize

For an untransformed, borderless canvas, subtract its client rectangle origin and scale to logical game units. A 960-wide canvas displayed at 480 CSS pixels maps a point 120 pixels from its left edge to game x=240. Remove border, padding and letterbox offsets before scaling. For rotated CSS transforms invert the transform. Do not multiply by device pixel ratio a second time.

Keep CSS size and backing size separate. For a logical CSS-pixel renderer set the buffer to CSS dimensions times a measured DPR cap, then restore setTransform after each size change. Cache static background layers only if their redraw cost dominates. In Three.js update renderer size, camera aspect and projection together.

## Diagnose a leak or blank scene

1. Reproduce on an HTTP build with the same base path and asset MIME types as deployment. Check network errors and decoder paths first. Treat a missing texture and a shader compile failure separately.
2. Record resource counts before and after repeated swaps. Dispose geometry, materials, textures and render targets at the last owner's release. Removing a node does not transfer ownership. Ignore a late loader completion from an old scene and release the orphan resources.
3. On WebGL context loss suspend draws and plan restoration. Recreate GPU resources from retained descriptors on restore. Test recovery or provide a reload affordance. Compare memory after several warmed transitions.
4. Test a background tab, context loss, muted audio, high DPR, slow asset fetch and rapid repeated scene changes. Check browser console and network before reporting success.

## Verification

From the skill root, run `node scripts/studio.mjs build assets/web`. This checks direct local references only. Open tests/browser.html for manual-tick behavior and assets/web/index.html for real rendering. The TypeScript sketch is not part of a compiled application.

## Sources

Reviewed 2026-12-22.

- [MDN · animation frame callbacks](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN · visibility changes](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event)
- [Three.js manual · graphics cleanup](https://threejs.org/manual/pages/cleanup.html)
- [MDN · WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
