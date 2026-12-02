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
```

Resolution is case-insensitive on node display names. Prefer stable `name` fields when building flows in JSON.

## Opportunity / task outputs

Downstream nodes may reference CRM step outputs, e.g. opportunity id from an earlier **opportunity** node — use the executing node’s output shape from a test run or builder preview when available.

## Rules for workspace agents

- Do not invent paths — copy patterns from `automation get` on a working automation or from node docs.
- Escape or keep JSON valid when embedding expressions inside `responseBody` strings.
- **IF** conditions use a separate condition model — see [nodes/if.md](./nodes/if.md).