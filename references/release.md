# Release candidates, build evidence and rollback

## Identify exactly what is shipping

Record source revision and local diff, engine and package versions, build target, architecture, quality tier, data schema and release channel. Review tracked and untracked files. Separate project assets from private reports. Preserve metadata, rights evidence and the previous known-good build. Do not include signing secrets or player records in artifacts. A Git ignore rule does not remove an already tracked file.

## Build a repeatable pipeline

1. Start from a clean authorized checkout. Restore pinned dependencies with the project's lockfile workflow. Inspect unfamiliar scripts before executing them. Cache against platform, engine and dependency versions.
2. Validate data, rights and resources. Run pure logic and regression tests. Fail if the intended suite discovers zero cases, returns an error or fails to produce fresh results.
3. Run engine integration tests on the right runner. Build using the project's configured build method. Separate development instrumentation from release settings. Never invent a Unity build method or assume a web package includes a build script.
4. Retain versioned test reports, build logs, artifact digest and deployment notes. Restrict access and retention. Promote the tested artifact, not an untested rebuild.
5. Smoke-test the packaged result on a clean machine or production-like URL. Verify first launch, a complete start-to-retry loop, input changes, pause/resume, sound, persistence and upgrades from the previous version.

## Platform-specific traps

For a web deployment under a subpath, verify case-sensitive asset names, decoder URLs, MIME types and cache policies with a cold and warm visit. A cached HTML file pointing to deleted bundles can break only returning players. Test an interrupted update and rollback with an old cached page.

For a Unity player, examine scene inclusion and load order, stripping, input bindings, shader variants and platform-specific paths. Inspect the player log. A successful Editor PlayMode run cannot prove release player compatibility.

## Go or hold

Block an affected release for an unresolved crash on the required path, data loss, missing rights or a failed mandatory check. State the affected scope, evidence and project owner's decision. Record explicit exclusions rather than silently converting a skipped platform into a pass. External publishing requires user authorization.

Keep a compatible previous binary and a reversible data path. Rehearse restoring a **copy** of a migrated save. If the older reader cannot consume it, retain a backup or design a forward repair before rollout. After a permitted deployment, compare error rates by version and halt expansion on corruption. Record the first observable failure and retest after recovery.

## Verification

From the skill root, run `node scripts/studio.mjs build assets/web`. This preflight checks file references. No deployment, credentials, build runner or production release is configured by this guide.

## Sources

Reviewed 2026-12-22.

- [GitHub Actions · storing and sharing workflow artifacts](https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts)
- [GitHub Docs · managing published and draft releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Git · status and paths](https://git-scm.com/docs/git-status)
- [Git · ignore rules and tracked data](https://git-scm.com/docs/gitignore)
