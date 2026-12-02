# Node: `updateLead`

**Role:** Patch standard lead fields or **custom field definitions** on the enrolled lead.

## Fields

| Field | Notes |
|-------|-------|
| `updates` | Max 50 entries |

Each update:

| `kind` | Fields |
|--------|--------|
| `lead` | `field`, `value` |
| `custom` | `fieldDefId`, `value` |

Values support expressions.

## Dependencies

- `field` must be a valid lead column for `kind: lead`
- `fieldDefId` must exist for custom fields (dashboard / API)

## Plumbing demo

Set custom field “Service ZIP” from webhook: `{{Trigger.item.json.payload.zip}}`