# Node: `trigger`

**Role:** Single entry point for the automation. **`entryNodeId` must equal this node’s `id`.**

## Fields

| Field | Required | Notes |
|-------|----------|-------|
| `id` | Yes | |
| `type` | `"trigger"` | |
| `triggerType` | Yes | `LEAD_ENROLLED` (default) or `WEBHOOK` |
| `name` | Recommended | Default display name |
| `label` | Optional | Shown in builder |
| `responseMode` | WEBHOOK only | `IMMEDIATELY` or `RESPOND_TO_WEBHOOK` |
| `leadMapping` | WEBHOOK optional | `emailPath`, `phonePath`, `namePath`, … — JSON paths into payload |

## `LEAD_ENROLLED`

Enrollment via:

- `recallsync automation trigger`
- Dashboard enroll
- Upstream rules (forms, campaigns, other automations)

## `WEBHOOK`

HTTP POST hits the automation webhook URL (from `automation get` / dashboard).

- **`responseMode: IMMEDIATELY`** — ACK quickly; flow continues async.
- **`RESPOND_TO_WEBHOOK`** — add **`respondToWebhook`** node later in flow to set body/status.

**`leadMapping`:** maps payload paths to lead identity (create or match lead before steps run).

## Dependencies

- Valid webhook URL: `{host}/api/webhook/automation/{id}?token={webhookSecret}` from `automation get`
- For respond mode: a **`respondToWebhook`** node on the path

## Downstream references

```text
{{Trigger.item.json…}}
```

See [expressions.md](../expressions.md).

## Plumbing demo

- **Form submit webhook** → `WEBHOOK` + mapping for email/phone/name/ZIP.
- **Manual test** → `LEAD_ENROLLED` + `automation trigger --test`.