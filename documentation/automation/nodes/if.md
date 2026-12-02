# Node: `if`

**Role:** Branch on one to ten conditions (lead fields, trigger payload, prior node output).

## Fields

| Field | Default |
|-------|---------|
| `match` | `all` (AND) or `any` (OR) |
| `conditions` | 1–10 condition objects |

### Condition object

| Field | Notes |
|-------|-------|
| `id` | Unique string in this node |
| `left` | Expression/path, e.g. `{{lead.email}}` or `{{Trigger.item.json.payload.zip}}` |
| `operator` | See operators |
| `right` | Comparison value (omit for `exists` / `not_exists`) |
| `rightType` | `string` (default), `number`, `boolean`, `expression` |

### Operators

| `operator` | Meaning | Needs `right` |
|------------|---------|----------------|
| `eq` | equals | Yes |
| `neq` | not equal | Yes |
| `gt` / `gte` / `lt` / `lte` | numeric compare | Yes (`rightType: number` typical) |
| `contains` / `not_contains` | substring | Yes |
| `exists` / `not_exists` | left is present / empty | No |

## Canvas

On the builder, place the **`if` on the main spine** (`x = 0` in this workspace), **true** branch to the **left**, **false** to the **right**, both one `Y_STEP` below the IF. Details: [../canvas-layout.md](../canvas-layout.md).

## Edges

Two outbound edges from this node:

| `sourceHandle` | Branch |
|----------------|--------|
| `true` | Conditions matched |
| `false` | Else |

```json
{ "id": "e-true", "source": "if-1", "target": "send-yes", "sourceHandle": "true" },
{ "id": "e-false", "source": "if-1", "target": "send-no", "sourceHandle": "false" }
```

## Example

```json
{
  "id": "if-1",
  "type": "if",
  "name": "Has phone",
  "match": "all",
  "conditions": [
    {
      "id": "c1",
      "left": "{{lead.phone}}",
      "operator": "exists",
      "rightType": "string"
    }
  ]
}
```

## Dependencies

Operands must resolve at runtime. Empty `left` fails the condition.

## Plumbing demo

Branch on ZIP from webhook (`Trigger.item.json.payload.zip`) or tag presence after a **tags** step.