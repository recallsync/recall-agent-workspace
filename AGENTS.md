# Agent operating contract

This repository is the **business workspace** for one RecallSync tenant. Product code lives in `recallsync-app`. Here we keep prompts, flows, skills, transcripts, and instructions — and we drive the CRM with the CLI.

## Non-negotiable: CLI + API key

- **Prerequisite:** a business API key in `.env` (`RECALL_API_KEY`). No key → do nothing Recall-related.
- **Every** RecallSync read/write goes through the global `recallsync` CLI with `--api-key` from that file.
- Before create/update, check `--help`. If a required field, id, or payload is missing, **flag it and stop** — do not invent values or call APIs another way.

See `.cursor/rules/recallsync-cli.mdc` for the full rule.

## CLI how-to (read before CRM changes)

Use **`documentation/<topic>/`** for step-by-step CLI workflows — e.g. [pipeline](./documentation/pipeline/pipelines-and-stages.md), [website](./documentation/website/README.md), [automation](./documentation/automation/README.md), [agents](./documentation/agents/README.md), [channel agent settings](./documentation/agents/channel-agent-settings.md) (auto-connect, Smart Connect, opportunity on connect), [integrations](./documentation/integrations/README.md). Run `--help` on the command if the doc and CLI disagree; then flag a gap to the human.

## Integrations (read, do not connect)

- **Tenant status:** [INTEGRATIONS.md](./INTEGRATIONS.md) — what is connected for this business.
- **Catalog + preflight:** [documentation/integrations/README.md](./documentation/integrations/README.md).
- **Harness ids:** [business.config.yaml](./business.config.yaml).

Before adding `slackMessage`, `notification` (email/SMS), or customer messaging channel agents, confirm the integration is **connected** in `INTEGRATIONS.md`. If `unknown` or `not_connected`, stop and ask the human — do not ship automations that fail at runtime.

## Before testing agents

1. **LLM key** — **Settings → Integrations** (this business: configured).
2. **Designated test lead** — one lead flagged as business test lead in the dashboard (`GET /api/rest/test-lead` must not return `null`). `TEST_LEAD_ID` in `.env` documents which lead we use; CLI test does not accept `leadId` on the API.

Details: `agents/README.MD`.

## Layout (v1)

```
agents/primary-agents/<primary-slug>/
  primary.yaml
  channel-agents/<channel-slug>/
    channel.yaml
    prompt.md
    tools.yaml          # when tools exist

crm/<pipeline-slug>/
  pipeline.yaml         # pipeline + stage ids
```

Folder names are kebab-case. Display names live in YAML.

## Positioning

Sell: recover and convert website leads already paid for.
Do not sell: CRM replacement.
