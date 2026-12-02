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

recallsync test-lead get --json
```

**Create/update JSON** may include: `autoConnect`, `smartConnect`, `smartConnectPrompt`, `autoConnectPipelineId`, `autoConnectStageId` (see [settings](./channel-agent-settings.md)). Flags on create/update override the same keys in `--file`.

**Tools JSON:** `{ "tools": [ { "name", "description", "serverUrl", "headers?", "parameters?", "body?" } ] }` or a raw array. `set` **replaces** the full tool list on STANDARD agents.

Designated test lead: `test-lead get` (same as dashboard flag / `TEST_LEAD_ID`). Do not invent a lead id for `channel test` — the platform uses the designated test lead.

HTTP booking tools for plumbing (getServices / getAvailability / bookAppointment) still need **platform routes**; attach them here once URLs exist.
