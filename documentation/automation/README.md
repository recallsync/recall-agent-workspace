# Automations (overview)

**Recall automations** are lead-scoped workflows: a directed graph of **nodes** connected by **edges**. A lead **enrolls** (trigger), steps run in order (with waits and branches), and each step can message, update CRM, log journey, start another automation, or stop other automations for this lead.

This workspace manages automations only via **`recallsync automation`** — see [flow-and-cli.md](./flow-and-cli.md). Node behaviour and dependencies are documented under **[nodes/](./nodes/README.md)**.

## Mental model

```text
Automation (record)
├── name, description, status (DRAFT | ACTIVE | PAUSED)
├── primaryAgentId     ← owning agent (channels, branding for send-message steps)
└── flow
      version: 1
      entryNodeId      ← must be the single trigger node id
      nodes[]          ← discriminated by type (see nodes/)
      edges[]          ← source → target; if-node uses sourceHandle true/false
```

| Concept | Meaning |
|---------|---------|
| **Enrollment** | One lead running through this automation once (worker processes steps) |
| **Trigger node** | Exactly **one** per flow — `LEAD_ENROLLED`, `WEBHOOK`, or `CUSTOMER_REPLIED` |
| **Runtime flow** | What the executor runs (v1 graph). Dashboard may use canvas v2 internally; CLI/API persists **flow JSON** compatible with create/update. |
| **Expressions** | `{{lead.firstName}}`, `{{Trigger.item.json.payload...}}`, `{{Wait 1.item.json...}}` — see [flow-and-cli.md](./expressions.md) |

## Documentation map

| Doc | Contents |
|-----|----------|
| [flow-and-cli.md](./flow-and-cli.md) | Flow rules, CLI commands, statuses, trigger/test enroll |
| [canvas-layout.md](./canvas-layout.md) | Node `position` {x,y}, spine, IF branches, layout script workflow |
| [agent-workflow.md](./agent-workflow.md) | Get-before-update, when to edit flow vs metadata |
| [expressions.md](./expressions.md) | Template variables and prior-node outputs |
| [nodes/README.md](./nodes/README.md) | Index of every node type → per-node pages |

## Plumbing demo (typical uses)

| Goal | Nodes / pattern |
|------|------------------|
| New website lead → pipeline | `trigger` (WEBHOOK or enroll) → `opportunity` → `journey` |
| Follow-up SMS | `wait` → `sendMessage` (SMS) |
| Qualification branch | `if` on lead field or trigger payload |
| Hand off to sub-flow | `triggerAutomation` |
| Stop other workflows for this lead | `stopAutomations` |
| Team alert | `notification` or `slackMessage` — preflight [integrations](../integrations/README.md) |
| Chat → Qualified stage | Tool + `automation trigger` — see [qualified-handoff](../integrations/qualified-handoff.md) |

Primary agent for the automation should match the channel you use in **sendMessage** (often the same qualification / receptionist primary agent).

## Workspace files (recommended)

```text
.temp/                  # gitignored CLI buffers (<slug>.get.json, <slug>.layout.json)
automations/<automation-slug>/
  automation.yaml       # id, name, primaryAgentId, status
  flow.json             # committed harness (canonical flow)
  flow.create.json      # optional snapshot from first create
```

After dashboard or CLI graph edits, run the canvas layout workflow in [canvas-layout.md](./canvas-layout.md); use `.temp/` for ephemeral get/layout files.

Ids from CLI `--json` only — never invented.

## Prerequisites

```bash
set -a && source .env && set +a
recallsync --api-key "$RECALL_API_KEY" automation … --json
```

## CLI gaps

| Capability | CLI today |
|------------|-----------|
| list / get / create / update / **delete** / trigger | Yes |
| List enrollments / cancel enrollment | **No** |

`automation get` includes `webhookPath` (`/api/webhook/automation/<id>`). Authorize with `?token=` + `webhookSecret`.

Flag gaps to the human; do not call REST directly from this repo.

## Related docs

- Pipelines (opportunity node): [../pipeline/pipelines-and-stages.md](../pipeline/pipelines-and-stages.md)
- Agents (primaryAgentId): document when `documentation/agents/` exists
- Platform reference: `recallsync-app` → `src/modules/recall-automation/`