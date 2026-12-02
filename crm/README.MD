# CRM config (this business)

Pipelines and related ids synced from Recall via `recallsync` CLI.

**How-to:** [documentation/pipeline/pipelines-and-stages.md](../documentation/pipeline/pipelines-and-stages.md)

| Pipeline | Path |
|----------|------|
| Flowline Plumbing Co. — Sales & Job Pipeline | `flowline-plumbing-co/pipeline.yaml` |

List / verify:

```bash
set -a && source .env && set +a
recallsync --api-key "$RECALL_API_KEY" pipeline get f0942f15-6678-41a2-93fd-e952d2cf90bc --json
recallsync --api-key "$RECALL_API_KEY" stage list --pipeline-id f0942f15-6678-41a2-93fd-e952d2cf90bc --json
```