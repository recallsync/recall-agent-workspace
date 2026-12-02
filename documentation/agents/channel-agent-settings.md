# Channel agent settings

What each **channel agent** (`BaseAgent`) field means, what it requires, and how to set it with **`recallsync`**. Prompts and test chat still live in [`agents/README.MD`](../../agents/README.MD). CLI command list: [`README.md`](./README.md).

This is **not** an automation `opportunity` node and **not** `opportunity create`. Those are separate. Auto-connect is configuration **on the channel agent**; the **platform** attaches the agent and (optionally) creates the CRM opportunity when a new inbound thread connects.

---

## Fields

| Field | Meaning |
|--------|---------|
| `isActive` | Agent is allowed to run on live traffic. Test chat can still run while paused. |
| `agentMode` | Usually `AUTO` (agent replies) vs waiting for a human. |
| `prompt` | STANDARD (single-prompt) system prompt. FLOW agents keep the prompt in the flow graph instead. |
| `autoConnect` | When a **new** conversation starts on this agent’s channel/provider, attach this agent automatically. |
| `smartConnect` | Extra gate **on top of auto-connect**. Before attaching, classify the **first inbound message** with `smartConnectPrompt`. |
| `smartConnectPrompt` | Short instructions for that classifier (when to connect vs leave the thread for a human). |
| `autoConnectPipelineId` + `autoConnectStageId` | If both are set **and** auto-connect actually attaches for a **new lead**, create an opportunity on that stage (or reuse one already on that pipeline for the lead). |
| `instagramAccountId` / `whatsAppAccountId` | Native Instagram / WhatsApp only: which inbox/line this agent owns. Required if you turn **auto-connect** on for native IG/WA. Locked at create — do not change them on update. |

---

## Auto-connect

**On:** new inbound thread on this channel → this agent becomes the active agent (`replyMode` AUTO).

**Off:** someone (or another workflow) must assign the agent.

**Rules:**

- Only **STANDARD** or **FLOW** agents can auto-connect.
- For website **LIVE_CHAT** + **RECALLSYNC**, only **one** agent may hold auto-connect on that slot. Same idea for email/SMS/etc. (native IG/WA are scoped per account instead).
- Turning auto-connect **off** clears Smart Connect and pipeline/stage on save.

**Does not** by itself create an opportunity. Pipeline + stage must also be set.

---

## Pipeline + stage (opportunity on connect)

Set **both** ids, or **neither**. One without the other is rejected (`Pick both a pipeline and a stage, or leave both empty.`).

Ids come from `crm/<pipeline-slug>/pipeline.yaml` or:

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline get <pipelineId> --json
recallsync --api-key "$RECALL_API_KEY" stage list --pipeline-id <pipelineId> --json
```

**When an opportunity is created**

- Lead is **new**.
- Auto-connect **attaches** (Smart Connect did not skip).
- Both pipeline and stage ids are valid for this business.

Then: create an **OPEN** opportunity on that stage (`source: AUTO_CONNECT`), named from the lead. If the lead **already** has an opportunity on that pipeline, **reuse** it (do not duplicate). Journey logs the create.

**Website live chat + Smart Connect:** opportunity waits until the first inbound **passes** classification. If Smart Connect is off, it can be created when the new embed visitor/lead is created.

This is **not** the same as an automation that enrolls a lead and runs an `opportunity` step.

---

## Smart Connect

Requires **`autoConnect: true`**.

| Setting | Requirement |
|---------|-------------|
| `smartConnect: true` | Non-empty `smartConnectPrompt` (max 2000 chars). Save fails with *Smart Connect needs a short instruction prompt.* |
| `smartConnect: false` | Prompt is cleared. Agent auto-attaches without classifying the first message. |

**What the prompt does:** it is **not** the receptionist chat prompt. It tells a **classifier** whether this first inbound should auto-attach. Example: connect for plumbing jobs and quotes; skip spam, job-seekers, or “wrong number.”

- **Connect:** attach the agent; then opportunity rules above apply.
- **Skip:** thread stays **manual**; journey can note that Smart Connect skipped attach. No auto-connect opportunity from this path.

---

## CLI

```bash
# Inspect current flags (full row includes prompt + auto-connect fields)
recallsync --api-key "$RECALL_API_KEY" agent channel get <channelAgentId> --json

# Turn on auto-connect + Contacting stage (ids from crm YAML)
recallsync --api-key "$RECALL_API_KEY" agent channel update <channelAgentId> \
  --auto-connect true \
  --auto-connect-pipeline-id <pipelineId> \
  --auto-connect-stage-id <stageId> \
  --json

# Same via JSON (flags override --file when both are used)
recallsync --api-key "$RECALL_API_KEY" agent channel update <channelAgentId> \
  --file agents/.../channel.update.json --json
```

Example `channel.update.json`:

```json
{
  "autoConnect": true,
  "smartConnect": false,
  "autoConnectPipelineId": "<pipelineId>",
  "autoConnectStageId": "<contactingStageId>"
}
```

With Smart Connect:

```json
{
  "autoConnect": true,
  "smartConnect": true,
  "smartConnectPrompt": "Connect for plumbing repairs, installs, and quote requests. Skip spam, job applications, and unrelated chats.",
  "autoConnectPipelineId": "<pipelineId>",
  "autoConnectStageId": "<contactingStageId>"
}
```

`agent channel create --file` accepts the same keys (plus `primaryAgentId`, `name`, `channel`, `provider`). Native IG/WA auto-connect also needs `instagramAccountId` or `whatsAppAccountId` on **create**.

Turn off:

```bash
recallsync --api-key "$RECALL_API_KEY" agent channel update <channelAgentId> \
  --auto-connect false --json
```

---

## What to do when the human says…

> “Auto-connect the Web Receptionist and put a new opportunity in **Contacting** when it connects.”

1. Confirm the LIVE_CHAT channel agent id (`agent channel list` / `channel.yaml`).
2. Resolve pipeline + **Contacting** stage ids from `crm/`.
3. `agent channel update` with `autoConnect: true` and both ids. Set `isActive: true` if they want it live.
4. Only add `smartConnect` + prompt if they asked to filter first messages.
5. Do **not** add an automation opportunity node unless they asked for a **workflow** (form submit, tag, etc.).
