# Agents (CLI)

Primary and **channel** agents for this business. Full SOP lives in [`agents/README.MD`](../../agents/README.MD) (prompts, test chat).

**Settings (auto-connect, Smart Connect, pipeline/stage → opportunity):** [channel-agent-settings.md](./channel-agent-settings.md) — read that before configuring “when they connect, create an opportunity in Contacting.”

## Commands

```bash
recallsync agent primary list --json
recallsync agent primary get <id> --json
recallsync agent primary create --file primary.json --json

recallsync agent channel list --json
recallsync agent channel get <id> --json
recallsync agent channel create --file channel.json --json
recallsync agent channel update <id> --file patch.json --json
recallsync agent channel update <id> --auto-connect true \
  --auto-connect-pipeline-id <pipelineId> --auto-connect-stage-id <stageId> --json
recallsync agent channel test --agent-id <id> --message "…" --json
recallsync agent channel clear-test --agent-id <id> --lead-id <id> --json

recallsync agent channel tools get <channelAgentId> --json
recallsync agent channel tools set <channelAgentId> --file tools.json --json
recallsync agent tool list --json
recallsync agent tool create --file tool.json --base-agent-id <channelAgentId> --json

recallsync test-lead get --json
```

**Create/update JSON** may include: `autoConnect`, `smartConnect`, `smartConnectPrompt`, `autoConnectPipelineId`, `autoConnectStageId` (see [settings](./channel-agent-settings.md)). Flags on create/update override the same keys in `--file`.

**Tools** live in the **AgentTool catalog** (same as the dashboard Tools tab). `agent channel tools set` **creates/updates catalog rows and connects** them to the channel agent — live chat and the UI both see them.

**Tools JSON** for `channel tools set`: `{ "tools": [ { "name", "description", "serverUrl", "headers?", "parameters?" } ] }` or a raw array. `set` **replaces** tools connected to that agent (unlinked catalog tools used only by this agent are deleted). Static `body` is **not** stored on `AgentTool`; put constants (e.g. `automationId`) in a **parameter description** or the prompt.

**Create one tool and connect:**

```bash
recallsync agent tool create --file tool.json --base-agent-id <webReceptionistId> --json
```

`tool.json` example (Trigger automation):

```json
{
  "name": "enrollQualified",
  "description": "Enroll the lead in the Lead Qualified automation when intake is complete.",
  "serverUrl": "https://app.recallsync.com/api/agent-tools/trigger-automation",
  "parameters": [
    {
      "name": "automationId",
      "type": "string",
      "required": true,
      "description": "Always 4a572631-e926-4ec8-b883-e0bb562d2014"
    },
    {
      "name": "variablesJson",
      "type": "string",
      "required": true,
      "description": "JSON string: issue, address, name, phone, email"
    }
  ]
}
```

Designated test lead: `test-lead get` (same as dashboard flag / `TEST_LEAD_ID`). Do not invent a lead id for `channel test` — the platform uses the designated test lead.

HTTP booking tools for plumbing (getServices / getAvailability / bookAppointment) still need **platform routes**; attach them here once URLs exist.
