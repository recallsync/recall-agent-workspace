# Node: `wait`

**Role:** Pause the enrollment until a duration elapses, until a rendered datetime (with optional offset), or until a **fixed local** date and time.

## Fields

| Field | Default | Notes |
|-------|---------|-------|
| `waitMode` | `DURATION` | `DURATION`, `UNTIL`, or `UNTIL_SPECIFIC` |
| `delayAmount` | — | Integer 0–365 (DURATION and UNTIL offset) |
| `delayUnit` | `HOURS` | `MINUTES`, `HOURS`, `DAYS` |
| `untilAt` | `""` | Expression or ISO time (`UNTIL` only) |
| `untilOffsetDirection` | `BEFORE` | `BEFORE` or `AFTER` (`UNTIL` only) |
| `untilSpecificDate` | optional | `YYYY-MM-DD` (`UNTIL_SPECIFIC` only) |
| `untilSpecificTime` | optional | `HH:mm` 24h (`UNTIL_SPECIFIC` only) |
| `untilSpecificTimezone` | optional | IANA, e.g. `Asia/Kolkata` (`UNTIL_SPECIFIC` only) |

## Modes

### `DURATION`

Resume after `delayAmount` × `delayUnit` from when the step runs.

### `UNTIL` (expression)

1. Render `untilAt` as a template (lead, trigger output, prior steps).
2. Parse ISO or epoch.
3. Apply optional offset: `delayAmount` / `delayUnit` **before** or **after** that instant.
4. If the resulting time is already past, the next step runs **immediately**.

Example `untilAt`: `{{Trigger.item.json.payload.startTime}}`

### `UNTIL_SPECIFIC` (calendar)

Builder: **Until specific date & time** — date, time, searchable IANA timezone (not free text).

Stored on the node: **local** `date` + `time` + `timezone` only. **UTC is computed when the step runs** and stored on the enrollment as `nextRunAt` (not in flow JSON).

1. Timezone-aware conversion (DST-safe — not concatenating date/time and appending a fixed offset).
2. Nonexistent local times (spring-forward gap) → step fails at save/activate and at runtime.
3. Past instant → continue immediately (same tolerance as other wait modes).

## Output (`{{Wait … .item.json}}`)

| Field | Notes |
|-------|-------|
| `waitedUntil` | ISO UTC resume time |
| `waitMode` | `DURATION`, `UNTIL`, or `UNTIL_SPECIFIC` |
| `skippedBecausePast` | `true` if wait was skipped |
| `untilSpecificDate`, `untilSpecificTime`, `untilSpecificTimezone` | When `waitMode` is `UNTIL_SPECIFIC` |

## Dependencies

Scheduler is platform-managed. Flows with **`respondToWebhook`** cannot include **wait** steps.

## Example (`UNTIL_SPECIFIC`)

```json
{
  "id": "wait-9am",
  "type": "wait",
  "name": "Wait until 9am",
  "waitMode": "UNTIL_SPECIFIC",
  "delayAmount": 0,
  "delayUnit": "HOURS",
  "untilSpecificDate": "2026-12-04",
  "untilSpecificTime": "09:00",
  "untilSpecificTimezone": "Asia/Kolkata"
}
```

## Plumbing demo

Cadence: `DURATION` 30 minutes → `sendMessage` → `UNTIL_SPECIFIC` next morning 9:00 in clinic timezone.