# Playtest record

Build / scene / tester alias / device and OS / locale / controls / date / goal.

Mark only observed passes. Record a failure ID, blocked reason or out-of-scope explanation for each remaining item.

- [ ] Launch cleanly, reach the first decision without prompting and explain what changed after the first action.
- [ ] Try remapped controls, disconnect the active input device while moving and switch to each supported alternative.
- [ ] Close a menu using the same action as gameplay. Hold, blur, release outside the game and return. Check for ghost actions and stuck controls.
- [ ] Press just before, inside, exactly on and just past the buffer boundary. Confirm each action consumes at most one edge.
- [ ] Interrupt an action during hitstop, overlap pause and release in both orders. Test muted audio, captions, high contrast and reduced motion.
- [ ] Check last HP, last round, exact reload boundaries, full inventory, repeated purchases and simultaneous win/loss.
- [ ] Check route reachability, retries, checkpoint restoration, optional paths and returning through a previously locked door.
- [ ] Resize, rotate where supported, change locale and test RTL, long strings, controller focus and safe areas.
- [ ] Resume from a previous build's save, retry after an interrupted write and observe failure messaging.
- [ ] Repeat scene transitions, measure memory after cleanup and capture p95, p99 and the worst frame on the target build.
- [ ] For online play, test reconnect, stale snapshots and duplicate event delivery.

## Debrief

Separate observed actions, voluntary comments and hypotheses. Record help requests, wrong turns, unexpected successes and input conflicts. Attach redacted evidence, assign follow-up owners and specify one change for the next trial.
