# Funnel forms (CLI)

**Funnel forms** hold enquiry **fields** and **layout**. Pages reference a form by **`formId`**; submissions can create or attach to **leads** (platform behavior on submit).

Forms are **unique by name per business** (`@@unique([businessId, name])`).

---

## Commands

```bash
recallsync funnel form list --json
recallsync funnel form get <formId> --json
recallsync funnel form create --file form.json --json
recallsync funnel form update <formId> --file form.json --json
recallsync funnel form delete <formId> --json
```

---

## List / get

```bash
recallsync --api-key "$RECALL_API_KEY" funnel form list --json
recallsync --api-key "$RECALL_API_KEY" funnel form get <formId> --json
```

Always **`get`** before **`update`** when changing fields.

---

## Create form

Body shape (**funnelFormWriteSchema**):

| Field | Required | Notes |
|-------|----------|-------|
| `name` | Yes | Unique per business |
| `fields` | Yes | At least one |
| `layout` | Yes | `version: 1`, rows/columns reference field keys |
| `isActive` | No | Default true |
| `externalWebhookUrl` | No | Optional outbound webhook |

### Field types

`TEXT` | `EMAIL` | `PHONE` | `TEXTAREA` | `NUMBER`

### Field keys

- Start with a letter; letters, numbers, underscore only.
- Unique across the form.

### Layout rules

- Every field key must appear **exactly once** in `layout.rows[].columns[].fieldKey`.
- Use `fullWidth: true` on a column for full-row fields (e.g. textarea).

```bash
recallsync --api-key "$RECALL_API_KEY" funnel form create \
  --file websites/flowline/forms/contact.create.json \
  --json
```

Example: [../../websites/_examples/contact.create.json](../../websites/_examples/contact.create.json)

Save returned **`id`** to `websites/<slug>/forms/contact.yaml`.

---

## Update form

Merge changes into the object from `get` (especially when adding/removing fields — update **both** `fields` and `layout`).

```bash
recallsync --api-key "$RECALL_API_KEY" funnel form update <formId> \
  --file websites/flowline/forms/contact.update.json \
  --json
```

Changing fields on the form entity updates **all pages** that reference that `formId` without editing page JSON (element copy overrides on the page are unchanged).

---

## Shared vs per-page forms

| Pattern | When |
|---------|------|
| One **Contact** form sitewide | Default for plumbing demo (home + contact page) |
| Separate forms | Different webhooks, compliance, or field sets |

Do not create a new form for every page unless required.

---

## Page element (reference only)

Fields are **not** stored in the page document:

```json
{
  "type": "form",
  "formId": "<uuid>",
  "headline": "…",
  "submitLabel": "Send",
  "successMessage": "…",
  "className": ""
}
```

Public submit: `POST /api/funnels/forms/[formId]/submit` (handled by platform; agents do not call this for normal setup).

---

## Checklist

- [ ] Form exists and `isActive` before wiring `formId` on a published page  
- [ ] `get` before `update`  
- [ ] Layout includes every field key  
- [ ] Name unique — check `funnel form list`  
- [ ] Id persisted in workspace YAML  

---

## CLI gaps

None for CRUD. Prefer `isActive: false` instead of delete if pages still reference the form. Enquiry ingest: [enquiry-path.md](./enquiry-path.md).