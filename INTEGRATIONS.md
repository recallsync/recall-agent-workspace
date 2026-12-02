# Integrations — this business (tenant ledger)

**Purpose:** What is **connected today** for this RecallSync tenant. Coding agents **read** this before building automations, channel tools, or nodes that depend on providers. Agents **do not** connect integrations here — humans use **Settings → Integrations** in the app.

**Catalog (what RecallSync supports and what each is for):** [documentation/integrations/README.md](./documentation/integrations/README.md)

**Harness values (notify email, pipeline ids, automation placeholders):** [business.config.yaml](./business.config.yaml)

---

## How to use this file

| Before you… | Do this |
|-------------|---------|
| Add `slackMessage` to an automation | Confirm **Slack** is `connected` below; record `slackChannelId` in `business.config.yaml` |
| Add `notification` · EMAIL | Confirm **Business email** and/or **Email (transactional)** below |
| Add `notification` · SMS / `sendMessage` · SMS | Confirm **SMS (Twilio)** |
| Run `agent channel test` or live chat | Confirm **LLM** |
| Run `automation trigger --test` | Confirm **LLM** if any agent step; confirm send paths for notification nodes |
| Wire WhatsApp / Instagram channel agents | Confirm **WhatsApp** / **Instagram** |

If status is `unknown` or `not_connected`, **stop** and ask the human to connect in the dashboard, then update this file.

---

## Tenant status

`businessId`: `59a0f4f5-44e1-42f4-9639-2c836c499877`  
Last reviewed: 2026-12-02

| Integration | Dashboard name | Status | Used for (this workspace) | Notes |
|-------------|------------------|--------|---------------------------|--------|
| **LLM** | LLM | **connected** | Web Receptionist, Smart Connect, automation agent steps | Required for `agent channel test`. See `agents/README.MD`. |
| **Designated test lead** | (Test chat flag) | **connected** | `agent channel test`, `automation trigger --test` | `TEST_LEAD_ID` in `.env`; `recallsync test-lead get` |
| **Slack** | Slack | **connected** | `lead-qualified` → `slackMessage` (#leads `C0CNUANAXS8`) | Node live; flow synced in `automations/lead-qualified/flow.json` |
| **Business email** | Business Email | **not_needed_v1** | — | Qualified alert uses Mailgun path below |
| **Email (transactional)** | Email | **connected** | Mailgun · `notification` · `EMAIL_INTEGRATION` on Lead Qualified | Ops email to `notifyEmail` in `business.config.yaml` |
| **SMS** | SMS | **not_needed_v1** | Optional later | v1 website chat demo does not require SMS |
| **WhatsApp** | WhatsApp Business | **not_needed_v1** | — | v1 website-only |
| **Instagram** | Instagram | **not_needed_v1** | — | v1 website-only |
| **GoHighLevel** | GoHighLevel | **unknown** | Optional CRM bridge | Not required for Flowline harness |
| **n8n** | n8n | **unknown** | Optional external workflows | Web Receptionist uses RECALLSYNC provider |
| **Payment** | Payment | **not_needed_v1** | Deposits / quotes later | — |
| **Voice (VAPI, etc.)** | Voice integrations | **out_of_scope_v1** | — | See `WORKSPACE.md` |

**Status vocabulary**

| Value | Meaning |
|-------|---------|
| `connected` | Human confirmed in dashboard; safe to rely on in flows |
| `not_connected` | Required for current task but missing — **block** until connected |
| `unknown` | Not verified — **ask human** before shipping dependent automation |
| `not_needed_v1` / `out_of_scope_v1` | Do not block v1 demo on this |

---

## Ops contact (not an “integration”)

| Field | Value |
|-------|--------|
| **Notify email (qualified handoff)** | `shubham.fusionsync@gmail.com` (see `business.config.yaml`) |

Used as `to` on operational `notification` emails (e.g. lead qualified). Not the same as transactional Mailgun **from** domain setup.

---

## CLI gap

There is **no** `recallsync integrations list` yet. Status in this file is **manual** until the platform exposes read-only integration health via API key. Do not curl private dashboard APIs from this workspace.

---

## Updating this ledger

After the human connects or disconnects something in **Settings → Integrations**:

1. Set status in the table above.
2. Set **Last reviewed** to today’s date.
3. Copy any ids the harness needs into `business.config.yaml` (Slack channel id, etc.).
4. If you added automation nodes that depend on it, note in `automations/<slug>/automation.yaml`.