# Agents (this business)

| Primary | Channel | Path |
|---------|---------|------|
| Qualification Agent | Web Receptionist | `primary-agents/qualification-agent/` |

**Roles:** The **primary** agent is the journey job (qualify → book/hand off). The **channel** agent is the surface (website live chat) that runs the prompt/tools for that job. Web Receptionist is not a separate primary—it sits under Qualification Agent.

## CLI

Global `recallsync` is npm-linked to `recallsync-cli`. If you see `Cannot find package 'commander'`, run `npm install` in that repo, then retry.

```bash
recallsync --api-key "$RECALL_API_KEY" agent channel get f1a67ae5-4004-41e9-ad99-a7b1e5bfe7ac --json
```

Sync from Recall → repo: save JSON snapshot to `channel-agents/<slug>/channel.remote.snapshot.json` and update `channel.yaml` + `prompt.md` from the response.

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
curl -sS -H "Authorization: Bearer $RECALL_API_KEY" -H "Accept: application/json" \
  https://app.recallsync.com/api/rest/test-lead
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

## Auto-connect, qualified handoff, integrations

- **Contacting on new chat:** `channel.autoconnect.update.json` + [channel-agent-settings](../documentation/agents/channel-agent-settings.md).
- **Qualified + Slack/email:** [qualified-handoff](../documentation/integrations/qualified-handoff.md) — read [INTEGRATIONS.md](../INTEGRATIONS.md) before building automations.