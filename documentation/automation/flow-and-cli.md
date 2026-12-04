# Automation flow & CLI

## Flow JSON (version 1)

```json
{
  "version": 1,
  "entryNodeId": "trigger-1",
  "nodes": [],
  "edges": []
}
```

### Validation rules

- **`version`** must be `1`.
- Exactly **one** node with `"type": "trigger"`.
- **`entryNodeId`** must match that trigger’s `id`.
- Every **`edges[]`** `source` and `target` must reference existing node ids.
- Each node has unique `id` (string, 1–120 chars).
- Node payloads must match the schema for their `type` — see [nodes/](./nodes/README.md).
- **Duplicate step names:** effective display names (trim, case-insensitive) must be unique to activate or to save while `ACTIVE`. Draft saves may warn only — see [expressions.md](./expressions.md).
- Optional **`position`** `{ "x": number, "y": number }` on each node — dashboard canvas only; safe to set via CLI. Use [canvas-layout.md](./canvas-layout.md) for workspace spacing rules (`Y_STEP` 300, IF branches ±`BRANCH_X`).

### Edges

```json
{
  "id": "e1",
  "source": "trigger-1",
  "target": "wait-1"
}
```

**IF node:** branch with `sourceHandle`:

- `"true"` → true branch
- `"false"` → false branch

### Default starter flow

The platform default is trigger → wait 1 day → send SMS. Use `automation get <id>` or copy from an existing automation before editing.

---

## Automation record (create / update body)

| Field | Create | Update |
|-------|--------|--------|
| `name` | Required | Optional |
| `primaryAgentId` | Required | Not in patch (set at create) |
| `description` | Optional | Optional |
| `status` | `DRAFT` default | Optional |
| `flow` | Optional full v1 graph | Optional full v1 graph |

**`primaryAgentId`:** the Recall **primary agent** that owns the workflow (channel credentials for `sendMessage`, business context). Use an id from `recallsync agent primary list`.

**Status:**

| Status | Meaning |
|--------|---------|
| `DRAFT` | Not enrollable in production |
| `ACTIVE` | Live enrollments |
| `PAUSED` | No new production enrollments |

---

## CLI commands

```bash
recallsync automation list [--status DRAFT|ACTIVE|PAUSED] --json
recallsync automation get <automationId> --json
recallsync automation create --name "…" --primary-agent-id <id> [--file flow.json] [--status] --json
recallsync automation update <automationId> [--file patch.json] [--name] [--status] --json
recallsync automation trigger <automationId> --lead-id <id> [--variables '{"key":"value"}'] [--test] --json
```

Lead resolution on trigger: exactly one of `--lead-id`, `--email`, or `--phone`.

### List

```bash
recallsync --api-key "$RECALL_API_KEY" automation list --status ACTIVE --json
```

### Get (reconcile before any flow edit)

```bash
recallsync --api-key "$RECALL_API_KEY" automation get <automationId> --json
```

Response includes `flow` — treat as source of truth.

### Create

**Metadata + flow in one file:**

```bash
recallsync --api-key "$RECALL_API_KEY" automation create \
  --file automations/new-lead/flow.create.json \
  --json
```

`flow.create.json`:

```json
{
  "name": "New website lead",
  "primaryAgentId": "<primary-agent-uuid>",
  "description": "Flowline — form submit to pipeline",
  "status": "DRAFT",
  "flow": {
    "version": 1,
    "entryNodeId": "trigger-1",
    "nodes": [],
    "edges": []
  }
}
```

Or flags + flow file (flow-only JSON):

```bash
recallsync --api-key "$RECALL_API_KEY" automation create \
  --name "New website lead" \
  --primary-agent-id <id> \
  --file automations/new-lead/flow.json \
  --json
```

When `--file` is **only** `{ version, entryNodeId, nodes, edges }`, combine with `--name` and `--primary-agent-id`.

### Update

```bash
recallsync --api-key "$RECALL_API_KEY" automation update <automationId> \
  --file automations/new-lead/flow.json \
  --json
```

Or patch metadata:

```bash
recallsync --api-key "$RECALL_API_KEY" automation update <automationId> \
  --name "New website lead v2" \
  --status ACTIVE \
  --json
```

When updating **flow**, merge your edits into the latest `automation get` output — see [agent-workflow.md](./agent-workflow.md).

After graph changes (especially from the dashboard), align coordinates before commit: [canvas-layout.md](./canvas-layout.md).

### Trigger (test enroll)

```bash
recallsync --api-key "$RECALL_API_KEY" automation trigger <automationId> \
  --lead-id "$TEST_LEAD_ID" \
  --variables '{"source":"website_form"}' \
  --test \
  --json
```

`--test` allows running when status is not `ACTIVE`. Use the business **test lead** from dashboard / `GET /api/rest/test-lead` (see `agents/README.MD`).

Production enrollments also happen from product events (form submit, manual enroll, webhook URL, other automations).

---

## Trigger types (on trigger node)

| `triggerType` | How enrollment starts |
|---------------|------------------------|
| `LEAD_ENROLLED` | Manual enroll, API trigger, campaigns, or upstream product rules |
| `WEBHOOK` | HTTP POST to automation webhook URL; optional lead mapping fields |

Webhook details: [nodes/trigger.md](./nodes/trigger.md).

---

## Webhook URL

`automation get` returns `webhookPath` (e.g. `/api/webhook/automation/<id>`) and `webhookSecret`. Full URL:

`{RECALL_HOST}{webhookPath}?token={webhookSecret}`

Do not invent paths. Wire as form `externalWebhookUrl` — [enquiry-path.md](../website/enquiry-path.md).

---

## Delete

```bash
recallsync --api-key "$RECALL_API_KEY" automation delete <automationId> --json
```

Cascades enrollments. Campaigns that pointed at this automation are set to null.

## What CLI cannot do

- List or cancel enrollments
- Change `primaryAgentId` after create (not on update — dashboard if needed)

---

## Cross-links

- Canvas `x`/`y`: [canvas-layout.md](./canvas-layout.md)
- Node catalogue: [nodes/README.md](./nodes/README.md)
- Expressions: [expressions.md](./expressions.md)
- Pipeline ids for opportunity node: [../pipeline/pipelines-and-stages.md](../pipeline/pipelines-and-stages.md)