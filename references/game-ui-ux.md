# HUD, input ownership and game feel

## Resolve who owns the next action

Render the HUD from a snapshot plus sequenced changes. The game owns health, wallet, phase and cooldowns. The input adapter owns device labels and held state. Ignore events from an old session or older revision. A button sends a request and waits for success or rejection before changing its balance display.

| Phase | Active input | Enter and exit checks |
| --- | --- | --- |
| Play | Movement, aim, use and pause | Require a new edge for fire after a modal closes |
| Shop | UI navigation, confirm and back | Clear charged attacks. Consume the closing edge. Restore previous focus |
| Paused | UI resume and settings | Suspend local ticks and keep menu time alive |
| Loading | Cancel when supported | Reject stale completions from a previous session |
| Defeat | Retry and exit | Allocate a new session and clear edges, timers and old subscriptions |

On transition close the old context first. Clear the buffered action, cancel pointer capture, change input maps, assign focus and synchronize the physical controls. Suppress a key still held until release. If a release was lost outside the window, use a fresh physical sample when possible, otherwise clear stale flags and ignore repeated keydowns. Reset stick state with a dead zone. A multiplayer modal changes local input ownership while the server continues.

## A timing test that catches two bugs

A press at tick 1 with a two-tick inclusive buffer is eligible on 1, 2 and 3, once. It expires by tick 4. A menu opened at tick 2 must invalidate it immediately. Sample [ActionGate](../assets/web/labs.mjs) once per action per monotonically increasing tick. Call enter(held) again on transition. A held button cannot become a second press. Keep hold-to-fire separate from press-to-confirm.

For hitstop, define which animation, camera, simulation and audio clocks freeze. Record an impact tick and trigger its visual and sound once. If simulation time is frozen, end the freeze using a clock that still advances. Decide whether buffered commands age during hitstop. Test overlapping pause and hitstop tokens releasing in both orders. Make shake and flashes reducible.

## Check users and screens

- Show a shape or label in addition to color. Pair important sounds with visual information. Test muted playback and reduced motion.
- Test small and ultrawide screens, safe areas, zoom, largest text setting, Arabic RTL with mixed numbers and long translations. Check clipping, focus order, modal exit and controller-only traversal.
- Compare two input buffer choices on the same obstacle. Count successful intended actions and accidental actions separately. Keep the action frequency and latency conditions stable. Document exact build and input device in the UI report.

Use web accessibility guidelines for surrounding controls and game-specific guidance for in-game behavior. A checklist alone cannot establish conformance.

## Verification

From the skill root, run `node --test tests/labs.test.mjs`. The action buffer is tested in isolation. Open tests/browser.html for the demo focus path. Real controller, touch and RTL checks require target UI.

## Sources

Reviewed 2026-12-22.

- [Microsoft Xbox Accessibility Guideline 103 · redundant cues](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103)
- [W3C WCAG 2.2 · focus, keyboard and non-color cues](https://www.w3.org/TR/WCAG22/)
- [W3C Pointer Events Level 3 · pointer capture](https://www.w3.org/TR/pointerevents3/)
- [GDC Vault · game feel and feedback, session description](https://www.gdcvault.com/play/1022759/Game-Feel-Why-Your-Death)
