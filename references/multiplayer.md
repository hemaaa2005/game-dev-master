# Authoritative simulation, prediction and reconciliation

## Write the contract before choosing a library

Define the players per match, region, acceptable input delay, simulation and send rates, persistence boundary, reconnect grace and behavior when the host leaves. Choose a dedicated host if independent authority and availability justify operations cost. For a small trusted cooperative prototype a player-hosted session may suffice. Define migration or an explicit end condition. A lobby can form teams and negotiate protocol, build and content versions before a game server allocates slots.

| Message | Fields | Owner and handling |
| --- | --- | --- |
| Input | session, sequence, tick, bounded controls | Server validates membership, order, speed limits and allowed actions |
| Snapshot | session, tick, last processed input, state | Client accepts a newer tick for the same session |
| Purchase | transaction ID, item ID, version | Server validates and commits debit and grant once. Repeat returns the recorded outcome |
| Join | short-lived authorization, protocol and content version | Reject incompatible clients before allocating persistent game state |

Keep private keys on the service. Validate permissions per message and bound sizes, rate and queues. Log diagnostic counts with minimal identifying data. Do not let slow clients accumulate unbounded reliable traffic. Use ordered delivery for durable events as needed. For replaceable state discard stale snapshots and design a recovery path for missing baselines.

## Predict local movement

1. Assign sequential inputs, simulate locally and retain unacknowledged commands.
2. On a newer server snapshot, restore authoritative state, drop acknowledged commands and replay the rest in order. Reapply gameplay rules but suppress duplicate audiovisual and economic effects.
3. Smooth small visual corrections outside the simulation. Snap on teleports. Reset sequence state on a new session or explicit resync. If the retained history has a gap request a full snapshot.

Worked trace: local inputs +5 and +2 predict x=7. The server confirms only the first at x=4 after collision. Replay +2 to reach 6. A duplicated acknowledgment must not add +2 again. The [one-axis lab](../assets/web/labs.mjs) assumes a trusted ordered input queue, no sequence wrap and no packet transport.

## Show remote actors

Buffer authoritative snapshots. Render a short time behind the newest server estimate using the samples bracketing the presentation timestamp. Derive the interpolation fraction from those timestamps, guard against equal times, cap extrapolation and flush across a teleport. Record buffer underruns and correction distance together. Increasing buffer depth trades latency for smoother delivery.

For latency-compensated interaction, retain a bounded state history, validate the requested time against the server timeline, query historical positions and apply the accepted outcome to current state. Test high-latency and low-latency players together. Document whether a player can be hit just after entering cover.

## Adverse conditions

Run at least two clients on the same build. Compare a clean session with injected delay, jitter, loss, duplicate events, out-of-order snapshots and reconnect after a purchase. Verify convergence after input ceases, exactly one grant and bounded pending queues. Record bytes per player per second, p95 reconciliation distance and disconnects.

## Verification

From the skill root, run `node --test tests/labs.test.mjs`. The lab verifies a replay, duplicate, foreign session and invalid acknowledgment. This repository contains no production server, matchmaking service or network load test.

## Sources

Reviewed 2026-12-22.

- [Gabriel Gambetta · prediction and server reconciliation](https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html)
- [Glenn Fiedler · snapshot interpolation](https://gafferongames.com/post/snapshot_interpolation/)
- [Gabriel Gambetta · historical hit checks](https://www.gabrielgambetta.com/lag-compensation.html)
- [OWASP · WebSocket security guidance](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html)
