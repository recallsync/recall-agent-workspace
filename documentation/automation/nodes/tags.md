# Node: `tags`

**Role:** Add or remove **tags** on the enrolled lead.

## Fields

| Field | Default | Notes |
|-------|---------|-------|
| `action` | `add` | or `remove` |
| `tagIds` | optional | **Preferred** — array of lead tag ids (builder multi-select) |
| `tagNames` | `""` | Comma/newline-separated names; synced from picker; also used for **legacy** flows and template expressions in names |

## Builder

Multi-select tags + **create tag**. Saving stores `tagIds` and keeps `tagNames` in sync for older tooling.

## Runtime

Execution **prefers `tagIds`**. If only `tagNames` is set (hand-edited JSON / templates), names are parsed at runtime and matched or created on add (same as before).

Validation requires at least one tag (`tagIds` non-empty or non-empty `tagNames`).

## Dependencies

Tags need not exist beforehand — platform may create on add.

## Example

```json
{
  "id": "tags-1",
  "type": "tags",
  "name": "Tag replied",
  "action": "add",
  "tagIds": ["clxTagId123"],
  "tagNames": "missed-call-text-back"
}
```

## Plumbing demo

Tag `website-lead`, `mctb-contacted`, or route with a downstream **if** tag condition.