# Agents (this business)

| Primary | Channel | Path |
|---------|---------|------|
| Qualification Agent | Web Receptionist | `primary-agents/qualification-agent/` |

## Business setup (manual)

| Step | Status | Notes |
|------|--------|--------|
| **LLM integration** | **Done** | API key added under **Settings → Integrations**. Required for channel test and live chat. |
| **Designated test lead** | **Done** | Test Lead (`TEST_LEAD_ID` in `.env`) — matches `GET /api/rest/test-lead`. |

### LLM integration

Configured for this workspace (Dec 2025). If tests fail with “No active LLM API keys”, re-check **Settings → Integrations** and that a key is **active**.

### Designated test lead (not the same as `TEST_LEAD_ID`)

`agent channel test` always uses the **business test lead** flagged in the dashboard. It does **not** use `--lead-id` on the API (CLI flag may exist but the platform ignores it).

**This workspace expects:** Test Lead · `testlead@gmail.com` · id in `.env` as `TEST_LEAD_ID` (`ade27b4e-bfa4-4000-baf2-3e2db9eb4bb2`).

If designation breaks again, `GET /api/rest/test-lead` returns `testLead: null` and channel test fails — re-designate in the agent **Test chat** UI.

Check designation:

```bash
set -a && source .env && set +a
recallsync --api-key "$RECALL_API_KEY" test-lead get --json
```

Expect `"testLead": { "id": "...", ... }` matching `TEST_LEAD_ID`.

If no test lead exists yet, ask the human to create **Test Lead** / `testlead@gmail.com`, designate it as the business test lead, then set `TEST_LEAD_ID` in `.env`.

---

## Sync prompt from repo

```bash
node -e "
const fs=require('fs');
const p=fs.readFileSync('agents/primary-agents/qualification-agent/channel-agents/web-receptionist/prompt.md','utf8');
fs.writeFileSync('agents/primary-agents/qualification-agent/channel-agents/web-receptionist/channel.update.json',JSON.stringify({prompt:p}));
"
recallsync --api-key "$RECALL_API_KEY" agent channel update f1a67ae5-4004-41e9-ad99-a7b1e5bfe7ac \
  --file agents/primary-agents/qualification-agent/channel-agents/web-receptionist/channel.update.json --json
```

## Test channel agent

Prerequisites: **LLM done**, **designated test lead** set (see above). Channel may stay paused; CLI test still runs.

```bash
set -a && source .env && set +a
recallsync --api-key "$RECALL_API_KEY" agent channel test \
  --agent-id f1a67ae5-4004-41e9-ad99-a7b1e5bfe7ac \
  --message "Hi, I have a leak under my kitchen sink" \
  --json
```

`*.create.json` files are one-time create payloads kept for reference.

## Auto-connect and pipeline/stage

To auto-attach this agent on new website chat and (optionally) create an opportunity on a stage, see [`documentation/agents/channel-agent-settings.md`](../documentation/agents/channel-agent-settings.md). That is channel-agent configuration via `agent channel update`, not an automation.