# Project history, evidence and skill evaluation

## Separate two decisions

A project log tracks what happened in one delivery. A skill evaluation compares outcomes under specified conditions. Repeated issue labels can suggest a missing check, but they cannot tell you what would have happened without the skill.

## Local history

Choose a stable writable directory outside the published repository for private records. Commands below assume a writable parent of the skill folder. Replace paths when needed. Before planning, read the existing report if present. Search for the subsystem, recurrence key and earlier evidence. Verify that versions still match before applying an old fix.

```sh
node scripts/evaluate.mjs init ../review-01.json
```

Fill the draft before running the following two commands. Use an unused filename per draft and a stable project slug. Dates use YYYY-MM-DD. Use lowercase letters, digits and hyphens for project, run and issue keys. Keep a consistent run identity. A duplicate record cannot overwrite a previous one.

```sh
node scripts/evaluate.mjs record ../game-dev-master-evaluations ../review-01.json
node scripts/evaluate.mjs report ../game-dev-master-evaluations
```

- Use an empty issues array if the skill introduced no identifiable mistake. Distinguish pre-existing problems. Count an incident once. Reuse a key for the same cause, not just a similar symptom.
- Use open for unresolved issues, unverified after an untested fix and verified after a successful retest with evidence. The tool checks field presence. Inspect the actual artifact yourself. Historical pending entries remain in the report. Link the original ID in follow-up lessons.
- Record scope, build, seed, device, sample count, unit, source and the preferred direction. For lower-is-better p95, 20 → 15 ms gives (20−15)/20 = +25%. If incomparable, mark comparable false. A zero baseline has no percentage. If unmeasured, leave metrics empty and explain in noMetrics.
- Add an actionable lesson. Example: a numeric LOD check missed band clipping, so compare all levels from a locked camera. Keep evidence links local and remove secrets. Propose changes for explicit review. Never edit the skill automatically.

## Evaluate the skill on a task

Freeze the prompt, fixture, model, reasoning effort, tools, budget, baseline and acceptance checks in advance. Use a clean working copy per run. Include explicit activation, implicit requests, tasks where the skill should remain inactive and adverse cases such as an unavailable editor. Randomize order across repetitions. Run the same validators against both outcomes, record false claims and compare the paired results. Separate solution correctness from tool use, speed and cost. Do not average away a data-loss failure.

The included retrieval exercise uses labeled queries for development. Comparing lexical search before and after shows index coverage under that metric. It cannot establish better game quality or model behavior. Reserve unseen tasks for an independent evaluation.

## Validation snapshot

On 2026-12-22 the local v2.2 copy had 15 subject guides and 5 contained HTTPS links. The v3.0 copy has 24 guides with dated source notes and verification sections. Source counts measure documentation coverage. They do not show that every URL is live or every instruction works on a particular engine version.

From the skill root, run `node scripts/knowledge-check.mjs`. To compare against a preserved directory with an earlier `references/` folder, append `--baseline ../v22` using its actual path. The checker reads Markdown only from that baseline and never executes its code.

The table reports the number of queries where the labeled guide appeared in the first three results. The last column counts first-place results for the combined scorer.

| English query set | Cases | Filename and title | Add index terms | Add guide text | Combined first |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Technical tasks](../tests/tasks.json) | 25 | 12 | 25 | 25 | 25 |
| [Development symptoms](../tests/symptoms.json) | 12 | 4 | 12 | 12 | 11 |
| [Additional probes](../tests/probes.json) | 12 | 0 | 5 | 10 | 6 |

The first two sets helped tune the index. The final set was written after freezing the tags. Its initial misses motivated full-text scoring. Treat all three as development evidence. Only the first two sets are regression gates. The remaining two misses concern unstable enemy decisions and collecting evidence for an intermittent crash. When results seem unrelated, paraphrase the issue in subsystem terms and consult the index. Reserve fresh, independently labeled queries for later releases.

For a historical comparison, the same filename-and-title scorer applied to v2.2 returned the intended guide in 3 of 16 technical cases and 2 of 6 symptom cases whose target file existed in both versions. The v3.0 combined scorer returned 16 of 16 and 6 of 6. The older version had no built-in search command. These results compare retrieval methods and corpora, not two model success rates.

In a separate one-task exercise, both versions supported the correct 10-versus-4 answer for the weighted grid. Only v3.0 supplied [an executable cross-language check](../tests/navigation.test.mjs) of that case. A single paired example cannot estimate general improvement. C# compilation here was standalone. Engine integration, player experience and device performance remain separate checks.

## Verification

From the skill root, run `node --test tests/evaluation.test.mjs`. Covers unsupported evidence claims, duplicate keys, recurrence, direction, zero baselines and incomparable results using temporary data. No external history is uploaded.

## Sources

Reviewed 2026-12-22.

- [Apache Lucene 9.12.3 · BM25 weighting defaults and inverse document frequency](https://lucene.apache.org/core/9_12_3/core/org/apache/lucene/search/similarities/BM25Similarity.html)
- [OpenAI · systematic skill evaluation and observable outcomes](https://developers.openai.com/blog/eval-skills/)
- [Claessen and Hughes · generated test cases and properties](https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf)
- [Git · patterns and the limits of ignoring previously tracked files](https://git-scm.com/docs/gitignore)
