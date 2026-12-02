# Automations (this business)

| Slug | Name | Id | Status |
|------|------|-----|--------|
| lead-qualified | Lead Qualified | `4a572631-e926-4ec8-b883-e0bb562d2014` | ACTIVE |

Triggered from Web Receptionist via HTTP tool `enrollQualified` → `/api/agent-tools/trigger-automation`.

Docs: [documentation/automation/README.md](../documentation/automation/README.md)

**Canvas sync (Lead Qualified example):**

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

Spacing rules: [documentation/automation/canvas-layout.md](../documentation/automation/canvas-layout.md).