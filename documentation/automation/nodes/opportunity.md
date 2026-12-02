# Node: `opportunity`

**Role:** Create or update an **opportunity** (deal) on a **pipeline stage** for the enrolled lead.

## Fields

| Field | Default | Notes |
|-------|---------|-------|
| `action` | `create` | `create` or `update` |
| `pipelineId` | `""` | Required for create — use ids from [pipeline docs](../../pipeline/pipelines-and-stages.md) |
| `stageId` | `""` | Target stage |
| `opportunityName` | `{{lead.name}}` | |
| `description`, `value`, `source` | optional strings | |
| `opportunityId` | `""` | Required for `update` |

## Dependencies

- Valid **`pipelineId`** and **`stageId`** in this business
- Lead enrolled on automation

## Outputs

Downstream steps may reference opportunity id from this node’s output (test run to confirm path).

## Plumbing demo

Form webhook → opportunity on **New Lead** or **Contacting** stage in Flowline pipeline (`crm/flowline-plumbing-co/pipeline.yaml`).