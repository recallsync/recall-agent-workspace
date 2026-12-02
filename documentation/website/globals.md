# Website globals (CLI)

**Global components** store reusable sections — typically **HEADER** and **FOOTER** — for a website. They are **not** copied into each page’s published snapshot; the platform **resolves** them when rendering.

---

## Commands

```bash
recallsync website global list <websiteId> --json
recallsync website global get <websiteId> <globalId> --json
recallsync website global create <websiteId> --file global.create.json --json
recallsync website global slots <websiteId> --header <id> --footer <id> --json
recallsync website global update <websiteId> <globalId> --file global.json --json
```

Optional: `--name <name>` on update, or include `name` in JSON.

---

## List globals

```bash
recallsync --api-key "$RECALL_API_KEY" website global list <websiteId> --json
```

Note each component’s `id`, `type` (HEADER, FOOTER, etc.), and name.

Store header/footer ids in `websites/<slug>/website.yaml`:

```yaml
id: "<website-uuid>"
slug: flowline-plumbing
name: Flowline Plumbing Co.
headerGlobalId: "<uuid>"
footerGlobalId: "<uuid>"
```

Assign slots after create:

```bash
recallsync --api-key "$RECALL_API_KEY" website global slots <websiteId> \
  --header <headerGlobalId> \
  --footer <footerGlobalId> \
  --json
```

`kind` on create: `HEADER`, `FOOTER`, `CTA`, or `CUSTOM`. JSON must include `name` and `section` (a SectionNode).

---

## Get global

```bash
recallsync --api-key "$RECALL_API_KEY" website global get <websiteId> <globalId> --json
```

The editable payload is usually under **`section`** — a full `SectionNode` (rows, columns, elements). Reconcile this JSON before edits.

---

## Update global

```bash
recallsync --api-key "$RECALL_API_KEY" website global update <websiteId> <globalId> \
  --file websites/flowline/globals/header.update.json \
  --json
```

Example file:

```json
{
  "name": "Site header",
  "section": {
    "id": "sec-header",
    "type": "section",
    "className": "",
    "rows": []
  }
}
```

**Nav menus:** use a `navMenu` element inside the header section. Use **canonical** link hrefs (`/`, `/contact`) — see [page-document.md](./page-document.md).

After a global-only change, **live** pages show the new header/footer without republishing each page. Republish pages only if **page drafts** also changed.

---

## Page documents vs globals

When the site uses header/footer **slots**:

- Page `document.sections` = **body only**
- Do **not** duplicate full header/footer into every `funnel page update`

Pages may still use `globalSectionRef` in the body for mid-page shared bands — less common in v1 plumbing demo.

---

## What CLI cannot do

| Action | Workaround |
|--------|------------|
| **Delete** global | Dashboard |
| Change global **kind** after create | Dashboard |

---

## Checklist

- [ ] `global get` before `update`  
- [ ] Nav links use `/path` not `/sites/w/…`  
- [ ] New top-level page added → update header `navMenu` if it should appear in nav  
- [ ] Spot-check via `funnel page get` on one page + human preview URL  