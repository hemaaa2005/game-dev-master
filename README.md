# Game Dev Master

**v2.2 · Unity C# · JavaScript · Blender**

An Arabic-language game development skill with reusable code, an offline survival demo, automated checks and a local project evaluation log.

مهارة لتطوير الألعاب وتقييمها. ابدأ من [دليل المهارة](SKILL.md) واختر المرجع المناسب للمشروع. لتجربة اللعبة افتح `assets/web/index.html` في المتصفح واضغط Enter ثم استخدم WASD للحركة وSpace للإطلاق.

## Quick start

Clone or download the repository. Open [SKILL.md](SKILL.md) in your coding assistant as project instructions. The demo works independently of the assistant.

Open `assets/web/index.html` locally. Press **Enter** to start, **WASD** or the arrow keys to move, **Space** to fire at the closest enemy and **Esc** to pause.

From the repository root with Node.js 24 and PowerShell 7 on PATH, run

```sh
node scripts/studio.mjs test
node scripts/studio.mjs build assets/web
node scripts/studio.mjs bench
```

The build check inspects local resource references. The benchmark measures simulation ticks without rendering. C# tests run independently of the Unity Editor.

## Guides

- [Production playbook](references/game-dev-playbook.md)
- [Unity architecture](references/unity-architecture.md) and [web architecture](references/web-game-architecture.md)
- [Tools and reusable code](references/studio-v2.md)
- [Blender LOD generation and export](references/technical-art.md) tested on a static mesh in Blender 5.3.1. Unity import still needs an Editor test.
- [Project evaluation](references/evaluation.md) keeps evidence, recurring issues and before/after measurements local. Keep real reports outside the repository.

The skill does not install engines, connect accounts or publish projects automatically.
