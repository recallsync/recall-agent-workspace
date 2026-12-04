# Automations (this business)

| Slug | Name | Id | Status | Trigger |
|------|------|-----|--------|---------|
| lead-qualified | Lead Qualified | `4a572631-e926-4ec8-b883-e0bb562d2014` | ACTIVE | `LEAD_ENROLLED` (Web Receptionist `enrollQualified`) |
| miss-call-text-back | MISS CALL TEXT BACK | `9515472e-8ae1-4862-bff6-e6a3ee49b74d` | ACTIVE | `WEBHOOK` |
| mctb-sequence | MCTB Sequence | `fcfd5be2-2ea7-4af7-ab63-022f061dd36a` | ACTIVE | `LEAD_ENROLLED` |
| customer-replied-mctb | Customer Replied to MCTB | `706b29e0-3b06-427f-a514-25a5a54fd108` | ACTIVE | `CUSTOMER_REPLIED` |

**MCTB cluster:** missed-call webhook → enroll / SMS sequence → reply handler.

Docs: [documentation/automation/README.md](../documentation/automation/README.md)

## Sync from Recall

```bash
mkdir -p .temp
recallsync --api-key "$RECALL_API_KEY" automation list --json
recallsync --api-key "$RECALL_API_KEY" automation get <id> --json > .temp/<slug>.get.json
# refresh automations/<slug>/flow.json + automation.yaml from get (agent workflow)
```

Canvas layout (optional push): [documentation/automation/canvas-layout.md](../documentation/automation/canvas-layout.md) — script at `lead-qualified/layout-flow-vertical.mjs`.