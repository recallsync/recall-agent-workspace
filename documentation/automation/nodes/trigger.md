# Node: `trigger`

**Role:** Single entry point for the automation. **`entryNodeId` must equal this node’s `id`.**

## Fields

| Field | Required | Notes |
|-------|----------|-------|
| `id` | Yes | |
| `type` | `"trigger"` | |
| `triggerType` | Yes | `LEAD_ENROLLED` (default), `WEBHOOK`, or `CUSTOMER_REPLIED` |
| `name` | Recommended | Default display name |
| `label` | Optional | Shown in builder |
| `responseMode` | WEBHOOK only | `IMMEDIATELY` or `RESPOND_TO_WEBHOOK` |
| `leadMapping` | WEBHOOK optional | `emailPath`, `phonePath`, `namePath`, … — JSON paths into payload |

## `LEAD_ENROLLED`

Enrollment via:

- `recallsync automation trigger`
- Dashboard enroll
- Upstream rules (forms, campaigns, other automations)

## `CUSTOMER_REPLIED`

See [../triggers/customer-replied.md](../triggers/customer-replied.md).

**Current shape:** `customerRepliedFilters[]` — AND rows of type `tag` (operator `contain` | `not_contain`, `tagId`, optional `tagName`) or `replyChannel` (`channels[]`). Empty list = any inbound reply enrolls.

**Legacy** (`replyChannels`, `tagMatch`, `tagIds` on the trigger node) is migrated to filter rows on load in the dashboard; prefer `customerRepliedFilters` in new JSON.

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