# Slack on Lead Qualified

**Live:** `slackMessage` node on #leads — `channelId` `C0CNUANAXS8` (see `flow.json` / `automation.yaml`).

The API requires a real Slack **channel id** (`C…`). Add or change the step in **Automations → Lead Qualified** and use the channel picker.

After dashboard edits, sync and align canvas:

```bash
mkdir -p .temp
recallsync --api-key "$RECALL_API_KEY" automation get 4a572631-e926-4ec8-b883-e0bb562d2014 --json \
  > .temp/lead-qualified.get.json
node automations/lead-qualified/layout-flow-vertical.mjs .temp/lead-qualified.get.json \
  --layout-out .temp/lead-qualified.layout.json \
  --harness automations/lead-qualified/flow.json
recallsync --api-key "$RECALL_API_KEY" automation update 4a572631-e926-4ec8-b883-e0bb562d2014 \
  --file .temp/lead-qualified.layout.json --json
```

Canvas rules: [documentation/automation/canvas-layout.md](../../documentation/automation/canvas-layout.md).  
Integration status: [INTEGRATIONS.md](../../INTEGRATIONS.md) / `business.config.yaml` → `integrations.slackChannelId`.