# Ephemeral workspace (gitignored)

CLI pull/push buffers for agents — **not** committed.

| Pattern | Use |
|---------|-----|
| `.temp/<slug>.get.json` | `automation get` snapshot before merge/layout |
| `.temp/<slug>.layout.json` | Flow-only payload for `automation update --file` |

Sync workflow: [documentation/automation/agent-workflow.md](../documentation/automation/agent-workflow.md).

Committed harness: `automations/<slug>/flow.json` and `automation.yaml` only.