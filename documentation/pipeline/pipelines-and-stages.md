# Pipelines and stages

How pipelines work in RecallSync for **this business**, and how to create and maintain them with the **`recallsync` CLI**.

---

## What a pipeline is

A **pipeline** is your sales / job funnel: a named set of **stages** that opportunities (deals) move through — e.g. New Lead → Qualified → Estimate Sent → Job Completed → Paid.

- Scoped to **this business** (the API key’s tenant). You do not pass `businessId` on the CLI.
- **Stages** belong to exactly one pipeline. They have a **name** and an **order** (`order` field). Lower order = earlier in the funnel when listed via CLI.
- **Opportunities** sit on a stage (and pipeline). Moving leads through the funnel is done via opportunities — see future docs; this page focuses on pipeline + stage structure.

For this workspace, synced ids and names live under **`crm/<pipeline-slug>/`** — see [Workspace files](#workspace-files-in-this-repo) below.

---

## Prerequisites

```bash
set -a && source .env && set +a
export RECALL_API_KEY   # or RECALLSYNC_API_KEY — match your .env
```

Every command below should include:

```bash
recallsync --api-key "$RECALL_API_KEY" … --json
```

Before any **create**, **update**, or **delete**, run `--help` on the subcommand if you are unsure of flags:

```bash
recallsync pipeline create --help
recallsync stage create --help
```

---

## Pipeline commands

| Command | Purpose |
|---------|---------|
| `pipeline list` | Paginated list of pipelines |
| `pipeline get <id>` | One pipeline **including its stages** |
| `pipeline create` | Create a pipeline (name only) |
| `pipeline update <id>` | Rename a pipeline |
| `pipeline delete <id>` | Delete pipeline and **all** its stages and opportunities |

### List pipelines

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline list --json
```

Response shape: `{ pipelines, total, totalPages, hasNextPage }`.

Optional pagination / filters (same as other list commands): `--page`, `--page-size` (max 100), `--select`, `--gte` / `--lte` / etc. on `createdAt`.

### Get a pipeline (with stages)

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline get <pipelineId> --json
```

Use this to refresh local YAML after manual changes in the dashboard.

### Create a pipeline

**Option A — flag:**

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline create \
  --name "Flowline Plumbing Co. — Sales & Job Pipeline" \
  --json
```

**Option B — JSON file** (matches `crm/<slug>/pipeline.create.json`):

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline create \
  --file crm/flowline-plumbing-co/pipeline.create.json \
  --json
```

Body: `{ "name": "Your pipeline name" }` — **only `name` is supported**.

Save the returned **`id`** into `crm/<slug>/pipeline.yaml`.

### Rename a pipeline

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline update <pipelineId> \
  --name "New display name" \
  --json
```

Or `--file` / `--stdin` with `{ "name": "…" }`.

### Delete a pipeline

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline delete <pipelineId> --json
```

**Destructive:** deletes the pipeline, **all stages**, and **all opportunities** in that pipeline. Do not run on the production demo pipeline unless the human explicitly asks.

---

## Stage commands

Stages are managed under the top-level **`stage`** command (not `pipeline stage`).

| Command | Purpose |
|---------|---------|
| `stage list --pipeline-id <id>` | Stages for one pipeline, ordered by position |
| `stage get <id>` | One stage |
| `stage create` | Add a stage to a pipeline |
| `stage update <id>` | Rename a stage |
| `stage delete <id>` | Delete stage and **opportunities in that stage** |

### List stages

```bash
recallsync --api-key "$RECALL_API_KEY" stage list \
  --pipeline-id <pipelineId> \
  --json
```

Response: `{ stages, total, totalPages, hasNextPage }`. Stages are ordered by **`order`** ascending.

### Create a stage

Create stages **in the order you want the funnel to read**. Each new stage gets `order = current stage count` on the server — so create **first stage first**, then the next, and so on (same order as `crm/<slug>/stages.create-order.txt` when bootstrapping).

**Option A — flags:**

```bash
recallsync --api-key "$RECALL_API_KEY" stage create \
  --pipeline-id <pipelineId> \
  --name "New Lead" \
  --json
```

**Option B — JSON:**

```json
{ "name": "Qualified", "pipelineId": "<pipeline-uuid>" }
```

```bash
recallsync --api-key "$RECALL_API_KEY" stage create --file stage.create.json --json
```

Required fields: **`name`**, **`pipelineId`**. No other fields via CLI.

After each create, record **`id`** and **`order`** in `crm/<slug>/pipeline.yaml`.

### Rename a stage

```bash
recallsync --api-key "$RECALL_API_KEY" stage update <stageId> \
  --name "Updated stage name" \
  --json
```

### Delete a stage

```bash
recallsync --api-key "$RECALL_API_KEY" stage delete <stageId> --json
```

**Destructive** for opportunities currently in that stage.

---

## What the CLI cannot do (yet)

Use the Recall dashboard for anything outside this list, or request CLI/API support via the human.

| Capability | CLI today |
|------------|-----------|
| Create / rename / delete pipeline | Yes |
| Create / rename / delete stage | Yes |
| **Reorder** stages | No — order is set at create time only |
| Stage **color** | No |
| Mark stage as “outcome” (won/lost) | No — `outcome: true` in local YAML is **documentation only**, not sent to the API |
| Move opportunities between stages | Use `opportunity update --stage-id` (separate doc) |

---

## Recommended workflow: new pipeline from scratch

1. **Plan** stage names and order (e.g. `stages.create-order.txt` — one name per line).
2. **Create pipeline** → store `pipeline.id` in `crm/<slug>/pipeline.yaml`.
3. **For each stage name in order**, run `stage create` with the same `pipelineId` → append `{ order, name, id }` to `pipeline.yaml` as stages are returned (`order` from API).
4. **Verify:**

   ```bash
   recallsync --api-key "$RECALL_API_KEY" pipeline get <pipelineId> --json
   recallsync --api-key "$RECALL_API_KEY" stage list --pipeline-id <pipelineId> --json
   ```

5. Keep **`pipeline.create.json`** (and any `stages.create-order.txt`) as historical reference; **YAML with ids** is the source of truth for this repo after bootstrap.

### Example in this workspace

| Artifact | Role |
|----------|------|
| `crm/flowline-plumbing-co/pipeline.create.json` | One-time create payload `{ "name": "…" }` |
| `crm/flowline-plumbing-co/stages.create-order.txt` | Intended stage order when the pipeline was built |
| `crm/flowline-plumbing-co/pipeline.yaml` | Pipeline id + each stage’s `order`, `name`, `id` |

List / verify commands (ids from your YAML):

```bash
recallsync --api-key "$RECALL_API_KEY" pipeline get f0942f15-6678-41a2-93fd-e952d2cf90bc --json
recallsync --api-key "$RECALL_API_KEY" stage list --pipeline-id f0942f15-6678-41a2-93fd-e952d2cf90bc --json
```

---

## Workspace files in this repo

```
crm/<pipeline-slug>/
  pipeline.yaml          # id, slug, name, businessId, stages[{ order, name, id }]
  pipeline.create.json   # optional; { "name" } used at initial create
  stages.create-order.txt  # optional; human/agent checklist for stage create order
```

**Conventions:**

- **`slug`** — kebab-case folder name (e.g. `flowline-plumbing-co`); not sent to the API.
- **`stages[].order`** — mirror the API `order` field after `stage list` or each create response.
- Comments in YAML (e.g. “main path vs outcome stages”) are for operators only unless mirrored in stage **names**.

Do **not** call Recall REST directly from this repo. Do **not** invent pipeline or stage ids — always take them from CLI JSON output or existing YAML.

---

## Sync after dashboard edits

If someone changes names or stages in **app.recallsync.com**:

1. `pipeline get <id> --json` and/or `stage list --pipeline-id <id> --json`
2. Update `crm/<slug>/pipeline.yaml` to match ids and names
3. Do not assume local YAML is current without a fresh `get` / `list`

---

## Errors and guardrails

- **Missing API key** → do not run commands; set `.env` first.
- **CLI error JSON** → show the message to the human; do not retry via curl.
- **“Pipeline not found”** → wrong id or wrong business key.
- **Partial stage bootstrap** → list stages, compare to `stages.create-order.txt`, create only missing names in the right order (do not recreate existing stages).

---

## Related CLI (not covered here)

- **Opportunities** — deals on a stage: `opportunity list|create|update|delete` (requires `pipeline-id`, `stage-id`, etc.)
- **Channel agent auto-connect** — putting a **new** inbound lead on a stage when the channel agent connects is **not** `opportunity create`. Set `autoConnectPipelineId` + `autoConnectStageId` on the channel agent — [channel-agent-settings.md](../agents/channel-agent-settings.md)
- **Automations** — may reference pipeline stages in flows; see future documentation

Official command reference: `@recallsync/cli` package (`recallsync pipeline --help`, `recallsync stage --help`).