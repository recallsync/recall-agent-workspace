# Node: `task`

**Role:** Create or update a **note/task** on the lead or on an opportunity.

## Fields

| Field | Default |
|-------|---------|
| `action` | `create` / `update` |
| `text` | Body |
| `dueAt` | Optional datetime expression |
| `parent` | `lead` or `opportunity` |
| `opportunityId`, `noteId` | For update / opportunity parent |
| `status` | `NOTE_STATUS` when updating |

## Dependencies

For `parent: opportunity`, provide `opportunityId` (often from prior **opportunity** node output).

## Plumbing demo

Create callback task: “Call lead about kitchen leak — form submitted.”