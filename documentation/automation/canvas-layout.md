# Automation canvas layout (CLI + repo)

The Recall dashboard positions each step with **`position: { x, y }`** on every node in `flow.nodes[]`. Runtime execution **ignores** these fields — they are for humans and the builder only. After you edit a flow in the UI (or merge nodes via CLI), align the canvas so the graph is readable before you treat `flow.json` as canonical.

**Reference implementation:** [`automations/lead-qualified/layout-flow-vertical.mjs`](../../automations/lead-qualified/layout-flow-vertical.mjs) (Lead Qualified — linear spine + `if` branches).

---

## Default constants (this workspace)

| Constant | Default | Meaning |
|----------|---------|---------|
| `MAIN_X` | `0` | Center column — trigger through single-outbound chain |
| `Y_STEP` | `300` | Vertical gap between depth levels (increase for taller canvases) |
| `BRANCH_X` | `320` | Horizontal offset for `if` true/false branches from the IF column |

Tune at the top of the layout script when a flow has many steps or wide branch subtrees. Prefer **one** `Y_STEP` per automation so rows stay even.

---

## Depth (`y`)

Assign each node a **depth** = longest path length from `entryNodeId` (trigger) along **incoming** edges:

- Trigger → depth `0` → `y = 0`
- Each step downstream → `y = depth × Y_STEP`

If two branches re-merge (uncommon), the merge node gets the **max** depth of its parents + 1, so it sits on the lower row.

---

## Main spine (`x = MAIN_X`)

The **spine** is the chain you get by walking from the trigger and always taking the **only** outgoing edge, until you stop:

- No outgoing edges, or
- More than one outgoing edge **and** the current node is **not** yet an `if` (e.g. accidental fork — do not auto-spine past it), or
- You reach an **`if` node** — the IF stays **on the spine** at `MAIN_X`; branches use separate columns (below).

Typical demo spine:

```text
trigger → updateLead → opportunity → journey → notification → slackMessage → if
  x=0      y=0           300           600       900            1200         1500…
```

Every spine node: `position.x = MAIN_X`.

---

## `if` node branches (`x` and `y`)

Each `if` has two edges with `sourceHandle`:

| Handle | Target column | `x` (IF on spine at `MAIN_X`) |
|--------|----------------|--------------------------------|
| `true` | Left branch | `MAIN_X - BRANCH_X` |
| `false` | Right branch | `MAIN_X + BRANCH_X` |

Branch **targets** share the **same row**: `y = (depth(if) + 1) × Y_STEP`.

```text
                    [true branch]     x = -320, y = 2100
                          ↑
              [IF]  x=0, y=1800
                          ↓
                    [false branch]    x = +320, y = 2100
```

Edge shape (required):

```json
{ "source": "if-1", "target": "step-yes", "sourceHandle": "true" },
{ "source": "if-1", "target": "step-no", "sourceHandle": "false" }
```

See [nodes/if.md](./nodes/if.md) for condition fields.

### Steps after a branch

Any node whose **single** parent is **not** an `if` but is already on a branch column **inherits that parent’s `x`**. Stack further steps on that column with `y = depth × Y_STEP` (same depth rules).

Example: `if` → `tags` (true) → `journey` continues at `x = -320` with increasing `y`.

### Nested `if` on a branch

Place the nested IF on its branch column (`x` = parent branch). Its own true/false children offset by ±`BRANCH_X` **from that IF’s `x`**, not from `MAIN_X`.

---

## Multi-branch flows (beyond one IF)

| Pattern | Layout approach |
|---------|------------------|
| Linear only | Spine only — all `x = MAIN_X` |
| One `if`, two leaves | Spine + one row of left/right branches |
| `if` then more steps on each side | Inherit branch `x`, increase `y` per depth |
| Parallel paths that merge | Merge node at `y = max(parent depths)+1`; set `x` from the primary parent or center — human review in dashboard |
| `wait` / side paths | Treat as spine break if multiple edges; layout script may not spine past fork — fix edges or position manually |

When the graph is not a single spine + simple IF forks, run the layout script, open the dashboard, and nudge any merge or fan-out nodes the script could not infer.

---

## Agent workflow (sync + align + push)

Same discipline as [agent-workflow.md](./agent-workflow.md): **get before update**.

```bash
set -a && source .env && set +a
mkdir -p .temp

# 1) Pull remote (dashboard edits land here)
recallsync --api-key "$RECALL_API_KEY" automation get <automationId> --json \
  > .temp/<slug>.get.json

# 2) Compute positions (does not change edges or node payloads)
node automations/<slug>/layout-flow-vertical.mjs .temp/<slug>.get.json \
  --layout-out .temp/<slug>.layout.json \
  --harness automations/<slug>/flow.json

# 3) Push canvas (full flow graph — script merges positions into nodes from get)
recallsync --api-key "$RECALL_API_KEY" automation update <automationId> \
  --file .temp/<slug>.layout.json --json
```

Skip step 3 if you only needed to refresh the committed `flow.json` harness with new positions and remote already matches.

For **logic-only** edits (copy, stage id, new node), merge in the full `flow` from `get`, edit `nodes` / `edges`, then run steps 2–4 so positions stay consistent.

**New automation:** after `automation create`, save the response to `flow.json`, add the layout script (copy from `lead-qualified` or pass any `get` JSON path), run layout + `update` before setting `ACTIVE`.

---

## Workspace files

```text
.temp/                     # gitignored — get/layout buffers (see .temp/README.md)
  <slug>.get.json
  <slug>.layout.json

automations/<slug>/
  automation.yaml          # id, status, harness notes
  flow.json                # laid-out harness (id, name, flow) — repo canonical
  layout-flow-vertical.mjs # optional; copy per slug or reuse lead-qualified script
```

`automation update --file` accepts the **flow object only** (`version`, `entryNodeId`, `nodes`, `edges`) — use `.temp/<slug>.layout.json` from the layout script.

---

## Checklist after graph changes

1. Exactly one `trigger`; `entryNodeId` matches it.
2. Every edge `source` / `target` exists; `if` edges use `sourceHandle` `true` | `false`.
3. Spine readable: center column `x ≈ MAIN_X`, `y` steps of `Y_STEP`.
4. IF branches visibly left/right; no overlapping nodes at identical `x,y`.
5. Refresh `automation.yaml` / `flow.json` in the repo after push.

---

## Cross-links

- CLI flow rules: [flow-and-cli.md](./flow-and-cli.md)
- Edit discipline: [agent-workflow.md](./agent-workflow.md)
- IF semantics: [nodes/if.md](./nodes/if.md)