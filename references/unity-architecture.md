# Unity C# integration and engine tests

## Inventory first

Read ProjectSettings/ProjectVersion.txt, Packages/manifest.json, packages-lock.json, input settings, assembly definitions and the active render pipeline. List enabled scenes, prefab overrides and serialized fields on the object you will change. Preserve .meta files. A script that compiles can still leave a broken Inspector reference after a move or a field rename. Test migrations on a copy of a representative prefab and scene.

Place pure rules in a runtime assembly independent of UnityEditor. Create an adapter in the gameplay assembly and keep editor utilities under Editor or an editor-only assembly. The standalone [GameCore](../assets/unity/GameCore.cs) and [GridSearch](../assets/unity/GridSearch.cs) files are opt-in examples. Check namespace collisions before copying.

## Give each action a single owner

1. Read the installed Input System update mode. Capture press edges via one route, callbacks or polling. Avoid registering an action both through PlayerInput and a second global subscription.
2. Record continuous movement separately from edge commands. Assign each edge to a tick and consume it once. A render frame may contain zero or several fixed steps. A held value can be reused by several steps, a jump edge cannot.
3. Use automatic FixedUpdate physics for an engine-owned body. A velocity is distance per second. Multiply by dt when converting velocity to displacement, never when assigning the velocity itself. Follow the final target after movement, usually in LateUpdate. Compare interpolation settings before adding extra smoothing.
4. On pause cancel pending gameplay commands, change to the UI map and guard simulation. Restore the previous time scale only after every freeze owner releases it. Animate menus on unscaled time. Reconcile held inputs on return.

## Example of an executable contract

Place the following in an EditMode NUnit test assembly that references the runtime assembly. Assertion syntax is illustrative for the selected Unity Test Framework version.

```csharp
using NUnit.Framework;
using GameDevMaster;

public class HealthRules {
    [Test]
    public void FatalHitTransitionsOnce() {
        var hp = new Health(3);
        Assert.That(hp.Hit(4), Is.True);
        Assert.That(hp.Hit(1), Is.False);
        Assert.That(hp.Hp, Is.Zero);
    }
}
```

Then run a PlayMode test that loads the HUD, disables and reenables it, damages one actor and asserts exactly one notification. Run twice with the project's domain reload options. Remove listeners in OnDisable. Clear session statics on a new play session if domain reload is disabled. Store immutable tuning in assets and create per-session mutable state separately.

## Running the right tests

Use an editor matching the project. With an isolated project and fresh absolute result paths, invoke the appropriate executable, for example on Windows with the Test Framework installed.

```text
Unity.exe -batchmode -projectPath "PROJECT" -runTests -testPlatform EditMode -testResults "EDIT.xml" -logFile "EDIT.log"
Unity.exe -batchmode -projectPath "PROJECT" -runTests -testPlatform PlayMode -testResults "PLAY.xml" -logFile "PLAY.log"
```

Inspect process exit, compiler output, platform, fresh XML timestamps, nonzero discovered tests and failure/skip counts. A previous XML or an empty filtered suite is inconclusive. Also build a target player to catch platform-only behavior, stripping and asset omissions.

## Verification

From the skill root, run `pwsh -NoProfile -File tests/core.ps1`. Compiles and runs pure C# checks with Add-Type. Editor snippets, test assemblies and PlayerInput behavior require a matching project.

## Sources

Reviewed 2026-12-22.

- [Unity 6000.0 · fixed updates](https://docs.unity3d.com/6000.0/Documentation/Manual/fixed-updates.html)
- [Unity Input System 1.11 · PlayerInput maps](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.11/manual/PlayerInput.html)
- [Unity 6000.0 · disabled domain reload](https://docs.unity3d.com/6000.0/Documentation/Manual/domain-reloading.html)
- [Unity Test Framework 1.4 · command-line reference](https://docs.unity3d.com/Packages/com.unity.test-framework@1.4/manual/reference-command-line.html)
