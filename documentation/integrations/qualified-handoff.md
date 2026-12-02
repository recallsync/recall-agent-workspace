# Qualified handoff (website chat → automation)

Architecture for **phase 2** after auto-connect: move the deal to **Qualified**, alert the team (Slack + email). Implement only after [integration preflight](./README.md) and ids in [business.config.yaml](../../business.config.yaml).

---

## Two CRM moments

| Moment | Mechanism | Pipeline |
|--------|-----------|----------|
| Visitor opens chat | Channel **auto-connect** | Opportunity on **Contacting** (`4f4b89a0-…`) |
| Intake complete | **Automation** after agent tool | Opportunity → **Qualified** (`75756674-…`) |

Prompt text alone does **not** change stages or send Slack/email.

---

## End-to-end flow

```text
Visitor chats
  → auto-connect: Web Receptionist + opportunity @ Contacting
  → agent collects: issue, service area, name, phone (email if useful)
  → agent calls HTTP tool (e.g. enrollQualified)
       POST /api/rest/automation/{leadQualifiedAutomationId}/trigger
       { "leadId": "…", "variables": { "issue", "address", "phone", "name", … } }
  → automation (ACTIVE, trigger LEAD_ENROLLED):
       1. updateLead (optional — persist variables on lead)
       2. opportunity · update → stage Qualified (same pipelineId)
       3. journey — audit line
       4. slackMessage (if Slack connected)
       5. notification · EMAIL → business.config notifyEmail
```

---

## Repo artifacts (when built)

```text
automations/lead-qualified/
  automation.yaml    # id, primaryAgentId, status
  flow.json          # full flow from automation get

agents/.../web-receptionist/
  prompt.md          # checklist + “call tool only when complete”
  tools.yaml         # HTTP tool → automation trigger URL + auth pattern

business.config.yaml # automation ids, slack channel, notify email
INTEGRATIONS.md      # Slack/email connected before ACTIVE
```

---

## Suggested automation nodes

| Order | Node | Purpose |
|-------|------|---------|
| 1 | `trigger` · `LEAD_ENROLLED` | Enrolled via `automation trigger`, not form webhook |
| 2 | `updateLead` | Optional map `{{automation.*}}` from trigger variables |
| 3 | `opportunity` · `update` | `pipelineId` + `stageId` = **Qualified**; platform can target latest open deal on pipeline |
| 4 | `journey` | e.g. “Qualified via website chat” |
| 5 | `slackMessage` | Requires Slack + `integrations.slackChannelId` |
| 6 | `notification` · EMAIL | `to`: notify email from config |

**Primary agent id** on the automation record: **Qualification Agent** (`b73f85f7-174e-44e1-9ad5-9b0e5f15e9bf`) — same family as Web Receptionist.

---

## Qualification checklist (v1 default — confirm with human)

Before the agent calls the tool:

1. **Issue / reason** for contact  
2. **Location** — city or ZIP in service area  
3. **Name**  
4. **Phone** (email optional but useful)  

Tune in `prompt.md`; do not hardcode in platform.

---

## Design choices (lock before build)

| # | Question | Default for demo |
|---|----------|------------------|
| 1 | Minimum fields before tool? | Issue + area + name + phone |
| 2 | Persist on lead? | `updateLead` + trigger `variables` |
| 3 | Slack channel? | Human supplies id after OAuth |
| 4 | Email `to`? | `shubham.fusionsync@gmail.com` in `business.config.yaml` |
| 5 | Unqualified path? | Agent-only handoff v1; **Unqualified** stage later |

---

## Testing

1. `integrations` preflight — see [README](./README.md)  
2. Automation **DRAFT** → `automation trigger --test --lead-id $TEST_LEAD_ID --variables '{…}'`  
3. Multi-turn `agent channel test` until tool fires (once tool exists)  
4. Verify opportunity stage, journey, Slack/email (or document failure from enrollment run)

---

## Tool wiring

Use **`AgentTool` catalog** (dashboard Tools tab **or** CLI) — same store live chat uses. See [agents/README.md](../agents/README.md).

```bash
recallsync agent tool create --file tool.json --base-agent-id <webReceptionistId> --json
# or replace connected HTTP tools:
recallsync agent channel tools set <webReceptionistId> --file tools.json --json
```

---

## Anti-patterns

| Don’t | Do |
|-------|-----|
| Move to Qualified in the prompt | Tool + automation |
| Add `slackMessage` with Slack `unknown` in INTEGRATIONS.md | Preflight + update ledger |
| Invent automation id | `automation create` → save id in `business.config.yaml` |
| Use form WEBHOOK trigger for chat qualification | `LEAD_ENROLLED` + API trigger |