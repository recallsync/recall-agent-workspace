# Website agent workflow (CLI)

Runbook for creating or editing **websites, pages, forms, and globals** in this workspace. Same discipline as the platform SOP, but **only `recallsync` CLI**.

---

## Core rules

1. **Never bulk-sync a whole website** unless the human explicitly asks. List metadata; `get` only the pages/globals/forms you will change.
2. **Remote draft is source of truth** — always `funnel page get` (or `funnel form get`, `website global get`) **before** an update.
3. **Merge, then push the full body** — `funnel page update` expects a complete `document`/`blocks` when you pass JSON in `--file` (do not send partial sections unless you merged with the latest get).
4. **Canonical links** in page JSON: `/about`, `/contact` — never `/sites/w/{websiteId}/…`.
5. **Forms** — field definitions live on **FunnelForm**; page elements only store `formId` + optional copy overrides.
6. **Globals** — header/footer edits use `website global update`. **Copy/nav/structure** goes live without republishing every page. If you **add or change Tailwind classes** on the global, run `funnel page publish` on **any one** page on that site so compiled CSS updates (see [globals.md](./globals.md)).
7. **Publish** only when the human asked (or demo requires a live URL).

---

## Classify the task

| Human ask | Fetch first | CLI actions |
|-----------|-------------|-------------|
| New page on site X | `funnel page list --website-id`; forms if needed | `funnel page create` → `get` → edit → `update` → maybe `publish` |
| Edit copy on page Y | `funnel page get <id>` | merge → `funnel page update` → maybe `publish` |
| Change header/nav | `website global list` → `global get` | `website global update` |
| New or changed form fields | `funnel form get` or create | `funnel form create` / `update` |
| New site from template | bundle file | `website import` |
| Go live | publish summary from list/get | `funnel page publish` per page |

If the ask is vague (“fix the website”), ask for **website id or slug** and **page title or id**.

---

## Create a funnel page

1. Confirm `websiteId` from `website list` or `websites/<slug>/website.yaml`.
2. `funnel page list --website-id <id>` — avoid slug collisions on the same folder.
3. Ensure a **form** exists if the page needs enquiry capture ([funnel-forms.md](./funnel-forms.md)).
4. Create:

   ```bash
   recallsync --api-key "$RECALL_API_KEY" funnel page create \
     --website-id <websiteId> \
     --title "Contact" \
     --slug contact \
     --json
   ```

   Optional: `--folder-id`, `--home`, `--file` (see [page-document.md](./page-document.md)). Follow with `update` if create ignores document JSON.

5. `funnel page get <newPageId>` — baseline document.
6. Build **body sections only** when the site uses header/footer **globals** — do not duplicate full header/footer into every page.
7. `funnel page update <id> --file merged.json`
8. `funnel page publish <id>` only if requested.

If the new page should appear in nav, update the **header global** `navMenu` links ([globals.md](./globals.md)).

---

## Update a funnel page

1. Resolve `pageId` from list or workspace YAML.
2. `funnel page get <pageId> --json` → save or merge in editor.
3. Apply **surgical** edits (one section, CTA, form id swap) unless the human asked for a full redesign.
4. `funnel page update <pageId> --file` with merged payload:

   ```json
   {
     "title": "Contact",
     "slug": "contact",
     "document": { "version": 2, "sections": [] },
     "metaTitle": "…",
     "metaDescription": "…"
   }
   ```

   `document` and top-level `sections`+`version` are both accepted by the CLI helper when shaped correctly — prefer wrapping as `"document": { …PageDocumentV2 }`.

5. `funnel page publish <id>` if live site must change.

---

## Update a global (header / footer)

1. `website global list <websiteId>`
2. `website global get <websiteId> <globalId>`
3. Edit `section` JSON in file.
4. `website global update <websiteId> <globalId> --file global.json`

After a global **class** change, publish at least one page on the site for live CSS (not required for text/link-only global edits).

---

## Publish

| Change | Page publish needed? |
|--------|----------------------|
| Page body, slug, meta | Yes (`funnel page publish`) |
| Header/footer global — copy, links, nav labels | No (globals resolve live) |
| Header/footer global — new/changed Tailwind `className` | Yes — **one** `funnel page publish` on that website (rebuilds site CSS) |
| Form fields (`funnel form update`) | No — live pages pick up form entity; page must already be published with a `form` element |

Whole-site publish: run `publish` on each page that has unpublished changes (no single CLI “publish all” today — use dashboard or loop in a script the human approves).

---

## Anti-patterns

| Don’t | Do instead |
|-------|------------|
| Download every page “to be safe” | `list` + `get` one page |
| Edit from memory | `get` first |
| Paste header into each page | Update header global |
| Put field schemas inside page JSON | `funnel form update` |
| `curl` Recall REST | CLI only |
| Re-import whole site for one typo | `funnel page update` on that page |

---

## Checklist before finishing

- [ ] Touched only required pages/globals/forms  
- [ ] `get` before every `update`  
- [ ] Canonical hrefs in buttons/nav  
- [ ] `formId` points at an **active** form  
- [ ] Ids saved under `websites/<slug>/`  
- [ ] Published only when requested  
- [ ] Global **Tailwind class** edits → at least one `funnel page publish` on that website  