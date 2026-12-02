# Node: `wait`

**Role:** Pause the enrollment until a duration elapses or until a datetime (with optional offset).

## Fields

| Field | Default | Notes |
|-------|---------|-------|
| `waitMode` | `DURATION` | `DURATION` or `UNTIL` |
| `delayAmount` | — | Integer 0–365 |
| `delayUnit` | `HOURS` | `MINUTES`, `HOURS`, `DAYS` (DURATION mode) |
| `untilAt` | `""` | Expression or ISO time (UNTIL mode) |
| `untilOffsetDirection` | `BEFORE` | `BEFORE` or `AFTER` (UNTIL mode) |

## Dependencies

None — scheduler is platform-managed.

## Plumbing demo

Follow-up cadence: wait 1 hour → `sendMessage`; wait 2 days → second follow-up.