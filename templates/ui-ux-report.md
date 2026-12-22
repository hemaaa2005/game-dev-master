# Screen and input report

Build / target device / aspect ratio / locale / input scheme / reviewer / date

## Example contract for a wave survival prototype

Status: proposed. Replace this example with the actual states and measured evidence.

| State | Display | Context and focus | Acceptance criterion |
| --- | --- | --- | --- |
| Menu | Start and settings | UI, first actionable item | Double activation starts one session |
| Play | Health, ammunition, wave | Gameplay and pause | One damage event updates the view once |
| Shop | Balance, price, rejection reason | UI, selected item | No duplicate debit or shot on close |
| Paused | Resume and settings | UI, resume | Local ticks freeze. UI remains usable |
| Defeat | Result and retry | UI, retry | Previous session events are ignored |

## Proposed read-only view model

```json
{"schema":1,"session":"demo","seq":42,"phase":"play","hp":70,"maxHp":100,"ammo":8,"wave":3,"credits":40,"input":"gamepad"}
```

The authoritative simulation owns resource values. The input adapter supplies the active device. Require maxHp > 0 and 0 ≤ hp ≤ maxHp. Ignore older sequence numbers within a session. On a new session request a fresh snapshot. Treat purchases as intents until acknowledged.

## Results

| Scenario | Resolution, input, locale | Expected feedback and timing | Observed result | Evidence and status | Owner and retest |
| --- | --- | --- | --- | --- | --- |
| Menu closes while held | | | | | |
| Audio muted and reduced motion | | | | | |
| Long localized label and RTL | | | | | |
| Controller disconnected | | | | | |

List remaining usability risks and distinguish automated checks from human feedback.
