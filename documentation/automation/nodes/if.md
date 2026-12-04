# Node: `if`

**Role:** Branch on one to ten conditions (expressions, trigger payload, prior node output, or **lead tags**).

## Fields

| Field | Default |
|-------|---------|
| `match` | `all` (AND) or `any` (OR) |
| `conditions` | 1–10 condition objects |

Each condition has `kind`: **`expression`** (default if omitted in legacy JSON) or **`tag`**.

### Expression condition (`kind: "expression"`)

| Field | Notes |
|-------|-------|
| `id` | Unique string in this node |
| `left` | Expression/path, e.g. `{{lead.email}}` or `{{Trigger.item.json.payload.zip}}` |
| `operator` | See operators below |
| `right` | Comparison value (omit for `exists` / `not_exists`) |
| `rightType` | `string` (default), `number`, `boolean`, `expression` |

### Tag condition (`kind: "tag"`)

Evaluated at step run time against the enrolled lead’s **current tag ids** (not a snapshot from enrollment).

| Field | Notes |
|-------|-------|
| `id` | Unique string |
| `operator` | `contain` or `not_contain` |
| `tagId` | Lead tag id (required to publish) |
| `tagName` | Optional display label in builder / exports |

Builder: **Add** → **Expression** or **Tag** (searchable tag picker + create tag, same pattern as Customer replied filters).

### Expression operators

| `operator` | Meaning | Needs `right` |
|------------|---------|----------------|
| `eq` | equals | Yes |
| `neq` | not equal | Yes |
| `gt` / `gte` / `lt` / `lte` | numeric compare | Yes (`rightType: number` typical) |
| `contains` / `not_contains` | substring | Yes |
| `exists` / `not_exists` | left is present / empty | No |

## Canvas

Place **`if` on the main spine** (`x = 0`), **true** left, **false** right. See [../canvas-layout.md](../canvas-layout.md).

## Edges

| `sourceHandle` | Branch |
|----------------|--------|
| `true` | Conditions matched |
| `false` | Else |

## Examples

**Expression:**

```json
{
  "id": "c1",
  "kind": "expression",
  "left": "{{lead.phone}}",
  "operator": "exists",
  "rightType": "string"
}
```

**Tag:**

```json
{
  "id": "c2",
  "kind": "tag",
  "operator": "contain",
  "tagId": "clx…",
  "tagName": "mctb-contacted"
}
```

**Mixed AND:**

```json
{
  "id": "if-1",
  "type": "if",
  "name": "Qualified",
  "match": "all",
  "conditions": [
    {
      "id": "c1",
      "kind": "expression",
      "left": "{{Trigger.item.json.reply.channel}}",
      "operator": "eq",
      "right": "SMS",
      "rightType": "string"
    },
    {
      "id": "c2",
      "kind": "tag",
      "operator": "not_contain",
      "tagId": "…",
      "tagName": "opted-out"
    }
  ]
}
```

## Dependencies

Expression operands must resolve at runtime. Tag conditions need a selected `tagId`. Empty expression `left` fails validation.