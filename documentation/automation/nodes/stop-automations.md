# Node: `stopAutomations`

**Role:** Cancel this lead’s **ACTIVE** and **WAITING** enrollments in **other** automations you select. Does not stop the current workflow.

## Fields

| Field | Notes |
|-------|-------|
| `stopAutomationIds` | Required on activate — 1–40 automation ids (same business) |
| `stopAutomationNames` | Display cache only (`id` → name) |

This automation’s own id is omitted from the builder list and ignored at runtime if present in JSON.

## Runtime

- Cancels matching enrollments for **this lead** and **this business** only (`cancelReason`: `stopped_by_flow`, `nextRunAt` cleared).
- **DRAFT / COMPLETED / already CANCELLED** enrollments are left alone.
- Zero matching runs is still success (`cancelledCount: 0`). Empty `stopAutomationIds` **fails** the step.

## Output (`{{Stop automations.item.json}}`)

| Field | Notes |
|-------|-------|
| `ok` | `true` when the step ran |
| `cancelledCount` | Enrollments cancelled |
| `stopAutomationIds` | Ids that were targeted (current workflow excluded) |

## Dependencies

- Target ids from `recallsync automation list` / `get` — never invented.
- Targets do not need to be `ACTIVE`; there is simply nothing to cancel if the lead is not enrolled.

## Example

```json
{
  "id": "stop-1",
  "type": "stopAutomations",
  "name": "Stop automations",
  "stopAutomationIds": ["clxOtherAutomationId"],
  "stopAutomationNames": {
    "clxOtherAutomationId": "New-lead nurture"
  }
}
```

## Plumbing demo

Lead replies / qualifies → `stopAutomations` (nurture sequences) → `sendMessage` or `triggerAutomation` for the next path.
