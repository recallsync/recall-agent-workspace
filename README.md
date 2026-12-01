# Recall business workspace

Harness for **one** RecallSync business: prompts, agents, skills, transcripts, and CLI-driven CRM changes. Not the platform app (`recallsync-app`).

| Read this | For |
|-----------|-----|
| **[WORKSPACE.md](./WORKSPACE.md)** | Business, product, v1 scope — start here |
| **[AGENTS.md](./AGENTS.md)** | How coding agents work in this repo |
| **[documentation/](./documentation/)** | RecallSync CLI guides (pipelines, stages, …) |
| `.env` | `RECALLSYNC_API_KEY` (required; gitignored) |

```bash
recallsync --api-key "$RECALLSYNC_API_KEY" agent primary list --json
```
