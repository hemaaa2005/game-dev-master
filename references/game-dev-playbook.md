# Production, discovery and decision records

## Pick a deliverable

For a new idea specify the player, target device, repeated action, interesting decision, success and failure conditions, control scheme and one excluded feature. Choose the smallest playable path that answers the riskiest question. For a maintenance request read the existing project before proposing a rewrite. For a review, lead with reproducible findings ordered by harm, file and line. For a teaching request explain one change, invite a prediction and run a test.

| Mode | Required evidence for that scope |
| --- | --- |
| Research | Primary source, version, alternatives, small experiment and unresolved assumptions |
| Rapid prototype | One playable decision and a reason to keep, change or drop it |
| Full production | Goal, dependencies, milestones, playable builds and acceptance criteria |
| Debug or recovery | Baseline, minimal failure, reversible repair and adjacent regression checks |
| Optimization | Same-scene trace before and after, with quality guardrails |
| Art | Rights record, working copy, import check and in-context view |
| QA or release | Tested build identity, failed and skipped checks, risks and rollback |

## Audit before editing

Read project instructions, Git status and local changes. Identify engine, package locks, scene entry, asset pipeline, test harness and build commands. Follow one input through simulation, save and UI. Find the single state owner, failing boundary and existing conventions. Avoid overwriting unrelated edits or importing unreviewed code. If the editor is unavailable, preserve a reproducible handoff. Never upgrade packages as a side effect of a narrow repair.

## Stage production by observed outcomes

1. **Concept and preproduction.** Write the [design brief](../templates/game-design-document.md), technical constraints and a risk register. Define an acceptance test for the biggest unknown.
2. **Prototype.** Build a graybox. Record a player decision and test the prediction. Remove experiments that did not earn their place.
3. **Vertical slice.** Ship one short start-to-retry path locally, including representative art, sound, input and target-device evidence. Estimate content throughput from this slice.
4. **Production and alpha.** Order backlog by dependency, player value, uncertainty and cost. Give each sprint a playable goal. Track debt explicitly. At alpha exercise a complete route with all core systems connected.
5. **Beta and candidate.** Freeze risky scope, collect compatibility and accessibility evidence, resolve blockers and retest migrations. Tie evidence to the exact candidate.
6. **Release and maintenance.** Confirm authorization and recovery path, monitor failures by build and record lessons after each cycle.

These are suggested milestones. A one-file bug fix needs a matching test and explanation, not an entire planning ceremony.

## Decision example

Question: should enemies repath every tick? Baseline on a fixed map with a moving target. Compare a threshold-triggered request plus periodic refresh using the same spawn and input trace. Record paths per second, p95 frame time, stuck duration and worst response latency. Decide budgets before measuring. Reject a faster candidate that loses pursuit at doorways.

Record an architecture decision with context, source edition and date, rejected alternative, trial, measured result, decision and reversal condition. Update the project's own documents instead of duplicating status. Keep the last working revision, next reproducible task, asset register, open bugs and benchmark evidence discoverable between sessions.

## Verification

From the skill root, run `node scripts/studio.mjs scan assets/web`. This supplies an example inventory. Milestones and risk choices above are workflow recommendations, not a certification standard.

## Sources

Reviewed 2026-12-22.

- [Agile Manifesto authors · frequent delivery and reflection](https://agilemanifesto.org/principles.html)
- [Git · working-tree status](https://git-scm.com/docs/git-status)
- [Game Engine Architecture · author resources and editions](https://www.gameenginebook.com/)
- [MDA · reasoning about design and player experience](https://users.cs.northwestern.edu/~hunicke/MDA.pdf)
