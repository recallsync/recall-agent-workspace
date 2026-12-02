# Integrations (RecallSync platform)

What **Integrations** in the RecallSync app are, what they **enable**, and how a **business workspace** should preflight before automations or channel features that depend on them.

**This tenant’s connection status:** [INTEGRATIONS.md](../../INTEGRATIONS.md) (root) — update that file after dashboard changes, not this catalog.

---

## Rules for coding agents in this repo

1. **Do not** connect OAuth, paste API secrets, or open `recallsync-app` to change integrations.
2. **Do** read [INTEGRATIONS.md](../../INTEGRATIONS.md) before adding `slackMessage`, `notification`, WhatsApp/IG/SMS channel agents, or voice.
3. If status is `unknown` or `not_connected` for a **required** integration, **stop** and ask the human to connect in **Settings → Integrations**, then update the ledger.
4. Record harness ids (Slack `channelId`, automation ids) in [business.config.yaml](../../business.config.yaml) — not in prompts.

---

## Integration catalog

Aligned with **Settings → Integrations** in the app (see `recallsync-app` integration manager). Provider enum names appear in channel/automation code.

### Agents and chat

| Dashboard / topic | Provider (typical) | What it does in the app |
|-------------------|--------------------|-------------------------|
| **LLM** | `LLM` | API keys for OpenAI, Anthropic, etc. Powers **channel agents**, Smart Connect classifier, in-automation agent turns. **Required** for `agent channel test` and live RECALLSYNC chat. |
| **RECALLSYNC** (built-in) | `RECALLSYNC` | Website **live chat** without a third-party inbox. No OAuth row — always available for LIVE_CHAT channel agents. |

### Team and ops notifications

| Dashboard / topic | Provider | What it does in the app |
|-------------------|----------|-------------------------|
| **Slack** | `SLACK` | Posts to a workspace channel. Automation node: [`slackMessage`](../automation/nodes/slack-message.md). Requires OAuth + **channel id** on the node. |
| **Email** (transactional) | `EMAIL` | Mailgun-style **transactional** send for automations. Node: [`notification`](../automation/nodes/notification.md) with `emailDelivery: EMAIL_INTEGRATION`. |
| **Business Email** | `GOOGLE` / `OUTLOOK` | Send (and Gmail read) as the business mailbox. Used for agent **email** channels and some `notification` paths (`BUSINESS_MAIL`). |

### Customer messaging channels

| Dashboard / topic | Provider | What it does in the app |
|-------------------|----------|-------------------------|
| **SMS** | `TWILIO` | Outbound SMS. Nodes: `sendMessage` (conversational), `notification` · SMS. |
| **WhatsApp Business** | `WHATSAPP` | WhatsApp Cloud inbox + agents. Channel `WHATSAPP` + native provider. |
| **Instagram** | `INSTAGRAM` | Instagram DM inbox + agents. Channel `INSTAGRAM` + native provider. |

Also available via **GoHighLevel** or **n8n** as delivery providers on some channels (`channelProviders` in the app) — not the default for this plumbing harness.

### CRM, automation, voice (often out of v1 scope here)

| Dashboard / topic | Provider | What it does in the app |
|-------------------|----------|-------------------------|
| **GoHighLevel** | `GHL` | Sync / send via GHL-connected channels. |
| **HubSpot** | `HUBSPOT` | Coming soon in UI. |
| **n8n** | `N8N` | External workflows as channel/automation backend. |
| **Payment** | `PAYMENT` | Stripe/Razorpay deposits in booking flows. |
| **Voice** | `VAPI`, `RETELL`, `ELEVEN_LABS`, … | Voice call channel agents — **v1 out of scope** in this workspace (`WORKSPACE.md`). |
| **Cal.com** | (calendar) | Meeting booking from workflows. |
| **DataForSEO**, **UploadThing** | — | SEO / media — not required for plumbing demo. |

---

## Automation nodes → integration dependencies

| Node | Needs connected |
|------|-----------------|
| `slackMessage` | **Slack** (`SLACK`), valid `channelId` |
| `notification` · EMAIL | **Business email** and/or **Email (transactional)** depending on `emailDelivery` |
| `notification` · SMS / WhatsApp | **SMS** / **WhatsApp** as configured on business |
| `sendMessage` | Provider for that **channel** on the automation’s primary agent (e.g. Twilio for SMS) |
| `opportunity` | **None** — uses pipeline/stage ids from `crm/` |
| `journey`, `updateLead`, `tags`, `task` | **None** (CRM-native) |
| Agent steps inside flows | Often **LLM** |

Full node reference: [automation/nodes/](../automation/nodes/README.md).

---

## Preflight checklist (human + agent)

Run before building **lead-qualified** (or any flow with Slack + email):

### 1. LLM

- [ ] **Settings → Integrations → LLM** — at least one active key  
- [ ] `recallsync test-lead get` returns a test lead  
- [ ] `agent channel test` succeeds  

Update [INTEGRATIONS.md](../../INTEGRATIONS.md): LLM → `connected`.

### 2. Slack (if flow includes `slackMessage`)

- [ ] Slack OAuth completed for this business  
- [ ] Human picks **channel** for alerts; copy **channel id** into `business.config.yaml` → `integrations.slackChannelId`  
- [ ] Update [INTEGRATIONS.md](../../INTEGRATIONS.md): Slack → `connected`  

**If not connected:** do not add `slackMessage` to ACTIVE automation. Ship email-only branch or wait.

### 3. Ops email (if flow includes `notification` · EMAIL to office)

- [ ] Confirm **Email** and/or **Business Email** connected  
- [ ] Send test from dashboard if available  
- [ ] Set `notifyEmail` in `business.config.yaml` (who receives qualified alerts)  

Update [INTEGRATIONS.md](../../INTEGRATIONS.md) for the path you use (`BUSINESS_MAIL` vs `EMAIL_INTEGRATION`).

### 4. CRM ids (no integration)

- [ ] Pipeline + stage ids in `crm/flowline-plumbing-co/pipeline.yaml`  
- [ ] Primary agent id on automation matches Qualification Agent  

### 5. After preflight

- [ ] Build automation DRAFT → `automation trigger --test` → then ACTIVE  
- [ ] Wire Web Receptionist HTTP tool → `automation trigger` (see [qualified-handoff.md](./qualified-handoff.md))  

---

## Channel auto-connect vs integrations

**Auto-connect + Contacting opportunity** is channel-agent config, not an integration row. See [channel-agent-settings.md](../agents/channel-agent-settings.md).

**Qualified stage + Slack + email** is an **automation** enrolled via API — depends on integrations above.

---

## Platform gap (forward to recallsync-app)

Desired CLI (not available today):

```bash
recallsync integrations list --json
```

Would return connected providers and safe metadata (no secrets) for API-key businesses. Until then, **INTEGRATIONS.md** is the source of truth.

---

## Related

- [Qualified handoff architecture](./qualified-handoff.md) — chat → tool → automation  
- [Automation agent workflow](../automation/agent-workflow.md) — flow edit discipline  
- [business.config.yaml](../../business.config.yaml) — harness constants for this tenant  