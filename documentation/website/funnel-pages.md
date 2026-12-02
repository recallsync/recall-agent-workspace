# Funnel pages (CLI)

**Landing pages** are funnel pages: draft **PageDocumentV2** JSON plus title, slug, meta, and publish state.

---

## Commands

```bash
recallsync funnel page list --json
recallsync funnel page get <pageId> --json
recallsync funnel page create --website-id <id> --title "…" [--slug] [--file] --json
recallsync funnel page update <pageId> [--file|--stdin|flags] --json
recallsync funnel page publish <pageId> --json
recallsync funnel page unpublish <pageId> --json
recallsync funnel page delete <pageId> --json
```

Always pass `--api-key "$RECALL_API_KEY"`.

Workflow policy: [agent-workflow.md](./agent-workflow.md). Document shape: [page-document.md](./page-document.md).

---

## List pages

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page list \
  --website-id <websiteId> \
  --status DRAFT \
  --page 1 --page-size 50 \
  --json
```

`--status` optional: `DRAFT` or `PUBLISHED`.

Response includes `pages[]` with `id`, `title`, `slug`, `status`, `publishedPath`, path hints (`stagingPath`, `livePath`, …).

---

## Get page (reconcile before edit)

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page get <pageId> --json
```

The draft document is in **`blocks`** or **`document`** on the response (same content). Treat the latest **`get`** as truth before merging edits.

---

## Create page

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page create \
  --website-id <websiteId> \
  --title "Request a Plumber" \
  --slug request \
  --json
```

Optional initial document:

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page create \
  --website-id <websiteId> \
  --title "Home" \
  --slug home \
  --file websites/flowline/pages/home.document.json \
  --json
```

The `--file` for create should be either `{ "document": { … } }` or a raw PageDocumentV2 root (`version`, `sections`).

Optional: `--folder-id <id>`, `--home` (sets `isHomePage`).

**API note:** `--file` document on create may be ignored by the create schema — follow with `funnel page update --file` if the returned draft is still the default.

---

## Update page draft

**Preferred:** merge your edits into the full object from `get`, then:

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page update <pageId> \
  --file websites/flowline/pages/contact.update.json \
  --json
```

Example update file:

```json
{
  "title": "Contact",
  "slug": "contact",
  "metaTitle": "Contact Flowline Plumbing",
  "metaDescription": "24/7 service — tell us about your leak or clog.",
  "document": {
    "version": 2,
    "sections": []
  }
}
```

**Flags** (without `--file`): `--title`, `--slug`, `--meta-title`, `--meta-description`.

**Stdin:**

```bash
cat contact.update.json | recallsync --api-key "$RECALL_API_KEY" funnel page update <pageId> --stdin --json
```

`document` and `blocks` are interchangeable in the API. The CLI also maps a file whose root is only `sections`+`version` into `document` when needed.

---

## Publish / unpublish

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page publish <pageId> --json
recallsync --api-key "$RECALL_API_KEY" funnel page unpublish <pageId> --json
```

| Field | Meaning |
|-------|---------|
| Draft | `blocks` / current editor state |
| Published | `publishedBlocks`, `publishedPath`, `status=PUBLISHED` |
| `hasUnpublishedChanges` | Draft differs from last publish |

Publish requires draft changes worth publishing (API may reject if nothing to publish).

**Unpublish** sets status back toward draft; does not necessarily wipe all published snapshot fields.

---

## Delete page

```bash
recallsync --api-key "$RECALL_API_KEY" funnel page delete <pageId> --json
```

Destructive — confirm with human on production demo sites.

---

## Wire a form on a page

1. Create or update form → note `formId` ([funnel-forms.md](./funnel-forms.md)).
2. In `document`, add a `form` element:

```json
{
  "id": "el-form-1",
  "type": "form",
  "formId": "<funnel-form-uuid>",
  "headline": "Get a callback today",
  "subheadline": "Licensed plumbers — no obligation estimate",
  "submitLabel": "Send request",
  "successMessage": "Thanks — we'll call you shortly.",
  "className": ""
}
```

3. `update` then `publish` when going live.

Inactive forms do not render on the public site.

---

## Published paths

| Page type | Typical `publishedPath` |
|-----------|-------------------------|
| Home | `/` |
| Root slug `about` | `/about` |
| Folder `services` + slug `drain-cleaning` | `/services/drain-cleaning` |

Folder assignment is usually dashboard-managed. Changing folders may require republish to refresh paths.

---

## Workspace tracking

```yaml
# websites/flowline/pages/contact.meta.yaml
id: "<page-uuid>"
websiteId: "<website-uuid>"
title: Contact
slug: contact
status: DRAFT
```

Keep large JSON in `contact.document.json` or `contact.update.json` beside the meta file.