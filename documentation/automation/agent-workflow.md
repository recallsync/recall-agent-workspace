# Automation agent workflow (CLI)

Same discipline as [website agent-workflow](../website/agent-workflow.md): **pull only what you need**, **`get` before `update`**, **full merged flow** on save.

---

## Core rules

1. `automation get <id>` before changing **flow** or assuming node ids.
2. Do not edit flow from memory or an old export.
3. When changing one node, merge into the **entire** `flow` object from `get`, then `automation update --file`.
4. Validate structurally: one trigger, valid edges, if-handles `true`/`false`.
5. Set `status: ACTIVE` only when the human wants production enrollments.
6. Test with `automation trigger --test` and `TEST_LEAD_ID` before going live.
7. For field-level node semantics, read the node page under [nodes/](./nodes/README.md) — do not guess required integrations.

---

## Task routing

| Human ask | Actions |
|-----------|---------|
| New automation | `agent primary list` → pick `primaryAgentId` → build flow → `create` |
| Change copy on a step | `get` → edit node in `flow.nodes` → `update` |
| Add branch | `get` → add `if` node + edges with handles → `update` |
| Go live | `update --status ACTIVE` after human confirms |
| Test on test lead | `trigger --test --lead-id` |
| Webhook from form | Configure `trigger` WEBHOOK + `leadMapping`; wire URL in form/webhook config (platform) |

---

## Classify flow edits

| Prefer surgical | Prefer full rebuild |
|-----------------|---------------------|
| One message text, wait duration, stage id | Human asked to redesign entire workflow |
| Add one node + two edges | Replacing trigger type WEBHOOK ↔ LEAD_ENROLLED |

When unsure, `get` and ask.

---

## Dependencies checklist

Before adding nodes, confirm:

| Node types | Need |
|------------|------|
| `sendMessage` | Channel connected on primary agent (SMS, email, etc.) |
| `slackMessage` | Slack integration for business |
| `notification` | Email delivery path / Twilio for SMS |
| `opportunity` | Valid `pipelineId` / `stageId` from [pipeline docs](../pipeline/pipelines-and-stages.md) |
| `triggerAutomation` | Target automation id; respect max chain depth (3) |
| `meeting` | Usually webhook payload from scheduling tool |

---

## Anti-patterns

| Don’t | Do instead |
|-------|------------|
| Ship flow without `get` baseline | `automation get` → merge → `update` |
| Two trigger nodes | Exactly one `trigger` |
| Orphan nodes (no path from trigger) | Every node reachable from `entryNodeId` |
| Invent pipeline/stage ids | `pipeline get` / workspace `crm/` YAML |
| `ACTIVE` before test | `DRAFT` + `trigger --test` |

---

## Workspace hygiene

After create/update, refresh `automations/<slug>/automation.yaml` and `flow.json` from CLI response so the repo matches remote.