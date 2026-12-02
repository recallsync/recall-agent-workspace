# Node: `tags`

**Role:** Add or remove **tags** on the enrolled lead.

## Fields

| Field | Default |
|-------|---------|
| `action` | `add` — or `remove` |
| `tagNames` | Comma-separated tag names |

## Dependencies

Tags need not exist beforehand — platform may create on add (product behavior).

## Plumbing demo

Tag `website-lead`, `urgent`, or `service-area-unknown` for routing/reporting.