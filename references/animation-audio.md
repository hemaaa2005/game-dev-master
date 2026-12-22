# Animation, retargeting, IK and audio events

## Synchronize presentation to one simulation

For a melee swing record an attack ID and three intervals: anticipation, active and recovery. Store the authoritative hit window in ticks. Feed normalized phase and speed to the animator. Use markers for presentation and gate repeat events by attack ID and marker index. A blend, seek or rollback must not produce a second damage grant. Cancel queued impacts, foot locks and looping sounds when interrupting an action.

| Symptom | Inspect first | Experiment |
| --- | --- | --- |
| Feet slide while turning | Root motion plus external position writes | Disable one writer and measure foot displacement in stance |
| Retargeted elbows twist | Rest pose, bone mapping and avatar scale | Compare one untouched source clip on both avatars |
| Foot pops off stairs | Ground probe, discontinuous IK weight, reach | Draw ground contacts and blend weights over the stance phase |
| A shot sounds twice | Both gameplay and animation play the cue | Log event IDs and count starts per accepted action |

## Rig and retargeting workflow

Inspect rest pose, bone orientations, nonuniform scale, skin influences and bind pose before baking. Validate a neutral pose and an extreme bend. For humanoid retargeting, check valid avatar mapping on both skeletons. Keep the transform owning navigation distinct from the animated hierarchy. For a non-humanoid rig, use its own compatible bindings instead of forcing a humanoid mapping.

Choose animation-driven displacement for a committed move or controller-driven displacement for responsive travel. For target speed v and measured clip stride speed u > 0, start with a playback ratio v/u. Avoid extreme ratios by blending clips. Measure drift after a full walk cycle and across a transition. For two-bone IK clamp the target between the difference and sum of segment lengths, avoiding singular endpoints. Preserve a stable bend hint. Reduce influence on missing ground. In Unity confirm the chosen layer, avatar and IK pass actually invoke the intended callback.

## Audio ownership

Create buses for music, effects, UI and dialogue. Keep settings separate from per-source attenuation. Convert a positive linear amplitude to decibels with `20 log10(gain)`. Use a mute state or defined mixer floor for zero. Limit simultaneous voices and discard low-priority distant sounds before important state cues. Test fast repeated impacts, overlapping footsteps, pauses and interrupted loops. Inspect distance falloff in the actual camera and listener configuration.

For the web, start or resume audio on a user gesture. Handle rejection without preventing play. The [tone sample](../assets/web/core.js) is a short synthetic cue. A full positional mixer or animation controller must be integrated into the target engine. Confirm localization and subtitles with sound disabled.

## Verification

From the skill root, run `node --test tests/web.test.mjs`. Mute handling and profile data are checked. Listen to real playback and inspect the animation in-engine before accepting audiovisual sync.

## Sources

Reviewed 2026-12-22.

- [Unity 6000.0 · humanoid retargeting](https://docs.unity3d.com/6000.0/Documentation/Manual/Retargeting.html)
- [Unity 6000.0 · OnAnimatorIK](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.OnAnimatorIK.html)
- [Unity 6000.0 · Audio Source](https://docs.unity3d.com/6000.0/Documentation/Manual/class-AudioSource.html)
- [MDN · Web Audio practices](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices)
