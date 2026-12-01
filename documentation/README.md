# RecallSync CLI documentation (this workspace)

Guides for **coding agents and operators** in this business workspace. Each page explains what a RecallSync object **means for this tenant** and how to manage it with the global **`recallsync` CLI** — not raw REST and not `recallsync-app` code.

**Prerequisites (every page):**

- API key in `.env` (`RECALL_API_KEY` or `RECALLSYNC_API_KEY`)
- Pass `--api-key "$RECALL_API_KEY"` on every command (see `.cursor/rules/recallsync-cli.mdc`)
- Prefer `--json` on mutating and list commands so ids and errors are machine-readable
- If a command or field is missing from the CLI, **stop** and ask the human to forward a gap to the platform agent — do not invent HTTP clients

## Topics

| Doc | CLI commands |
|-----|----------------|
| [Pipelines and stages](./pipelines-and-stages.md) | `pipeline`, `stage` |

More topics (agents, opportunities, automations, etc.) will be added here as this workspace grows.