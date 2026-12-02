# RecallSync CLI documentation (this workspace)

Guides for **coding agents and operators** in this business workspace. Each **topic folder** explains what RecallSync objects mean for this tenant and how to manage them with the global **`recallsync` CLI** — not raw REST and not `recallsync-app` code.

## Layout

```text
documentation/
  README.md           ← you are here
  pipeline/           ← CRM pipelines & stages
  website/            ← sites, pages, forms, globals
  automation/         ← workflows, CLI, node catalogue
  agents/             ← primary/channel agents, tools, test-lead
  integrations/       ← platform integration catalog + qualified handoff plan
```

## Prerequisites (every topic)

- API key in `.env` (`RECALL_API_KEY` or `RECALLSYNC_API_KEY`)
- Pass `--api-key "$RECALL_API_KEY"` on every command (see `.cursor/rules/recallsync-cli.mdc`)
- Prefer `--json` on mutating and list commands so ids and errors are machine-readable
- If a command or field is missing from the CLI, **stop** and ask the human to forward a gap to the platform agent — do not invent HTTP clients

## Topics

| Folder | Start here | CLI |
|--------|------------|-----|
| [pipeline/](./pipeline/) | [pipelines-and-stages.md](./pipeline/pipelines-and-stages.md) | `pipeline`, `stage` |
| [website/](./website/) | [README.md](./website/README.md) | `website`, `funnel page`, `funnel form`, `website global` |
| [automation/](./automation/) | [README.md](./automation/README.md) · [nodes/](./automation/nodes/README.md) | `automation` |
| [agents/](./agents/) | [README.md](./agents/README.md) · [channel-agent-settings.md](./agents/channel-agent-settings.md) | `agent`, `test-lead` |
| [integrations/](./integrations/) | [README.md](./integrations/README.md) · [qualified-handoff.md](./integrations/qualified-handoff.md) | — (preflight; tenant ledger: [INTEGRATIONS.md](../INTEGRATIONS.md)) |