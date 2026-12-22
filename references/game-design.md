# Game loops, onboarding and player evidence

## Start with one decision

Use a loop when a player can observe a situation, choose a meaningful action, receive feedback and face a changed situation. Identify the intended experience before selecting a mechanic. Mechanics, Dynamics and Aesthetics is a useful way to trace how a rule changes behavior and how that behavior might feel. Treat feelings as hypotheses to check with players.

For example, changing a reload from passive downtime to a movement choice might produce tension. Write the prediction first: players will move toward a safe lane before running out of ammunition. Counterexample: players kite continuously regardless of ammunition. In that case the reload is not creating the intended decision.

| Lens | Design question | Observation |
| --- | --- | --- |
| Autonomy | Can two distinct tactics succeed? | Route or loadout variety under comparable conditions |
| Competence | Can a novice explain a failure and act differently? | Change in the next attempt, paired with the player's explanation |
| Relatedness | Does cooperative help change a teammate's outcome? | Assistance events plus voluntary feedback |

These are prompts for inquiry. A high session length alone does not establish enjoyment. Separate uncertainty, frustration and deliberate challenge through observation and optional questions.

## Run an onboarding experiment

1. Record build, scene, control scheme and prior genre familiarity. Explain the goal without naming the solution. Let participants try before prompting.
2. Mark first intentional action, first independent success, help requests and abandonment. Keep attempts and individual players distinct. If four of five players succeed and one retries ten times, a per-attempt percentage answers a different question.
3. Change a single cue such as a door light or contextual hint. For genuinely first-time discovery, use separate comparable groups. For repeatable actions, rotate order and watch for learning effects.
4. Predefine a decision rule and a guardrail. For example, test whether a cue reduces wrong turns without increasing unintended activations. Report sample size and individual observations for a small pilot. Do not generalize an untested threshold.
5. Record what players did separately from your interpretation. If players reach the destination without knowing why, test transfer to a new layout.

## Progression and difficulty

Teach a verb in safety, combine two verbs under pressure, then test transfer. Ramp one variable at a time. Label whether a failure was execution, perception, route choice or unclear rules. Offer an explicit assist setting when appropriate. If using dynamic difficulty, smooth the signal over several encounters, bound the change and give the player a way to opt out. Never silently alter competitive fairness. Compare behavior by configuration.

Use a graybox to validate before final art. In the design document separate content assumptions, input timing, accessibility, success metrics and excluded scope. Archive the trial even if the hypothesis fails.

## Verification

From the skill root, run `node --test tests/web.test.mjs`. The demo checks its wave and reload logic. A human onboarding trial and motivation data are separate evidence, not included here.

## Sources

Reviewed 2026-12-22.

- [Hunicke, LeBlanc and Zubek · MDA framework](https://users.cs.northwestern.edu/~hunicke/MDA.pdf)
- [Ryan, Rigby and Przybylski · self-determination and player motivation](https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf)
- [Hunicke and Chapman · dynamic difficulty case study](https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf)
- [ACM · Esports and Expertise, context on skilled practice](https://dl.acm.org/doi/pdf/10.1145/3567954)
