/**
 * Canvas layout for automation flows.
 * Spec: documentation/automation/canvas-layout.md
 *
 * Usage:
 *   node layout-flow-vertical.mjs .temp/lead-qualified.get.json \
 *     --layout-out .temp/lead-qualified.layout.json \
 *     --harness automations/lead-qualified/flow.json
 */
import fs from "node:fs";
import path from "node:path";

const MAIN_X = 0;
const Y_STEP = 300;
const BRANCH_X = 320;

function parseArgs(argv) {
  let inputPath = null;
  let layoutOut = null;
  let harnessOut = null;
  for (const a of argv) {
    if (a.startsWith("--layout-out=")) layoutOut = a.slice("--layout-out=".length);
    else if (a.startsWith("--harness=")) harnessOut = a.slice("--harness=".length);
    else if (!a.startsWith("-")) inputPath = a;
  }
  return { inputPath, layoutOut, harnessOut };
}

const { inputPath, layoutOut: layoutOutArg, harnessOut } = parseArgs(
  process.argv.slice(2),
);

if (!inputPath) {
  console.error(
    "Usage: node layout-flow-vertical.mjs <get.json> " +
      "[--layout-out .temp/<slug>.layout.json] " +
      "[--harness automations/<slug>/flow.json]",
  );
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const flow = raw.flow ?? raw;
const { nodes, edges, entryNodeId, version } = flow;

const nodeById = new Map(nodes.map((n) => [n.id, n]));
const outEdges = new Map();
const inEdges = new Map();
for (const e of edges) {
  if (!outEdges.has(e.source)) outEdges.set(e.source, []);
  outEdges.get(e.source).push(e);
  if (!inEdges.has(e.target)) inEdges.set(e.target, []);
  inEdges.get(e.target).push(e);
}

const depthMemo = new Map();
function depth(id) {
  if (depthMemo.has(id)) return depthMemo.get(id);
  if (id === entryNodeId) {
    depthMemo.set(id, 0);
    return 0;
  }
  const ins = inEdges.get(id) ?? [];
  const d =
    ins.length === 0 ? 0 : Math.max(...ins.map((e) => depth(e.source) + 1));
  depthMemo.set(id, d);
  return d;
}
for (const n of nodes) depth(n.id);

const spine = new Set();
{
  let cur = entryNodeId;
  while (cur) {
    spine.add(cur);
    const outs = outEdges.get(cur) ?? [];
    const node = nodeById.get(cur);
    if (node?.type === "if") break;
    if (outs.length !== 1) break;
    cur = outs[0].target;
  }
}

const posX = new Map();
for (const id of spine) posX.set(id, MAIN_X);

const byDepth = [...nodes].sort(
  (a, b) => depth(a.id) - depth(b.id) || a.id.localeCompare(b.id),
);

for (const node of byDepth) {
  if (posX.has(node.id)) continue;
  const ins = inEdges.get(node.id) ?? [];
  if (!ins.length) {
    posX.set(node.id, MAIN_X);
    continue;
  }
  const e = ins[0];
  const parent = nodeById.get(e.source);
  const parentX = posX.get(e.source) ?? MAIN_X;
  if (parent?.type === "if") {
    if (e.sourceHandle === "true") posX.set(node.id, parentX - BRANCH_X);
    else if (e.sourceHandle === "false") posX.set(node.id, parentX + BRANCH_X);
    else posX.set(node.id, parentX);
  } else {
    posX.set(node.id, parentX);
  }
}

for (const n of nodes) {
  n.position = {
    x: posX.get(n.id) ?? MAIN_X,
    y: depth(n.id) * Y_STEP,
  };
}

const laidOutFlow = { version, entryNodeId, nodes, edges };

const base = path.basename(inputPath, path.extname(inputPath)).replace(
  /\.get$/,
  "",
);
const layoutOut =
  layoutOutArg ?? path.join(".temp", `${base}.layout.json`);
fs.mkdirSync(path.dirname(layoutOut), { recursive: true });
fs.writeFileSync(layoutOut, JSON.stringify(laidOutFlow, null, 2) + "\n");

if (harnessOut) {
  const harness = {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    status: raw.status,
    flow: laidOutFlow,
    primaryAgentId: raw.primaryAgentId,
    webhookPath: raw.webhookPath,
  };
  fs.mkdirSync(path.dirname(harnessOut), { recursive: true });
  fs.writeFileSync(harnessOut, JSON.stringify(harness, null, 2) + "\n");
}

console.log("Y_STEP:", Y_STEP, "BRANCH_X:", BRANCH_X);
console.log("spine:", [...spine].join(" → "));
for (const n of byDepth) {
  const p = n.position;
  console.log(`  ${n.id} (${n.type}) @ x=${p.x}, y=${p.y}`);
}
console.log("layout:", layoutOut);
if (harnessOut) console.log("harness:", harnessOut);