# Automation expressions

Many node fields accept **template strings** rendered at runtime with lead data, trigger payload, and **prior node outputs**.

## Lead fields

Common tokens (not exhaustive):

```text
{{lead.firstName}}
{{lead.lastName}}
{{lead.name}}
{{lead.email}}
{{lead.phone}}
```

Custom fields may appear when defined on the business — use dashboard or lead `get` to confirm keys.

## Trigger output

For **WEBHOOK** triggers, webhook JSON is exposed on the trigger node output:

```text
{{Trigger.item.json.payload.email}}
{{Trigger.item.json.payload.phone}}
```

Path style follows the webhook body. Configure `leadMapping` on the trigger node to bind email/phone/name for lead create/update.

For **LEAD_ENROLLED**, trigger output still exists but payload is enrollment context — prefer `{{lead.*}}` for messaging.

## Named steps

Any node **name** (or trigger **label**) can be referenced:

```text
{{Wait 1.item.json…}}
{{Send message 1.item.json…}}
{{Customer replied.item.json.reply.message}}
```

Resolution is case-insensitive on **effective display names** (`name` if set, otherwise the type default such as “Customer replied” for `customerReplied`).

### Unique step names

Every node (including the trigger) must have a **unique** effective name after trim and case fold. Otherwise `{{Step name.item.json…}}` is ambiguous (last match wins in the index).

| Automation status | Duplicate names |
|-------------------|-----------------|
| `DRAFT` / `PAUSED` | Save allowed; builder shows a warning |
| `ACTIVE` | Save blocked until names are unique |
| Activate | Blocked while duplicates exist |

Rename steps in the builder or use distinct `name` values in JSON before setting `ACTIVE`.

Prefer stable, unique `name` fields when building flows in JSON.

## Opportunity / task outputs

Downstream nodes may reference CRM step outputs, e.g. opportunity id from an earlier **opportunity** node — use the executing node’s output shape from a test run or builder preview when available.

## Rules for workspace agents

- Do not invent paths — copy patterns from `automation get` on a working automation or from node docs.
- Escape or keep JSON valid when embedding expressions inside `responseBody` strings.
- **IF** conditions use a separate condition model (expression + tag kinds) — see [nodes/if.md](./nodes/if.md).
- **Customer replied** trigger and branch outputs use `reply.*` — see [triggers/customer-replied.md](./triggers/customer-replied.md) and [nodes/customer-replied.md](./nodes/customer-replied.md).