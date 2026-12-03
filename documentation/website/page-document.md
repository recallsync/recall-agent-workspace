# Page document (PageDocumentV2)

Funnel pages store a JSON document (**PageDocumentV2**, `version: 2`) in the draft `blocks` / `document` field. You edit this via `funnel page get` and `funnel page update`.

This is a **practical cheat sheet** for workspace agents — not a full schema listing.

---

## Top level

```json
{
  "version": 2,
  "googleFont": "Inter",
  "pageClassName": "",
  "pageEffects": {},
  "sections": []
}
```

`sections[]` contains:

- **`section`** nodes — rows → columns → elements (and nested rows)
- **`globalSectionRef`** — `{ "type": "globalSectionRef", "globalComponentId": "…" }`

When the site uses header/footer **globals**, keep **body sections** in the page; header/footer are injected at render time.

---

## Element types (common)

| `type` | Purpose |
|--------|---------|
| `heading` | `tag` h1–h4, `text`, `className` |
| `paragraph` | Body copy |
| `button` | `label`, `href`, `className` |
| `image` | `src`, `alt`, optional `assetId` |
| `spacer` | Vertical space via `className` |
| `form` | **`formId`** + optional headline / submit / success copy |
| `navMenu` | Links array + mobile behavior (use in **globals**, not every page) |
| `agentBlock` | Platform blocks (`blockKey` + `config`) — advanced; renderer must exist in deployed app |

Each element needs a unique string **`id`**.

---

## Tailwind classes (no registry)

Put utilities on any `className` field (page, section, row, column, element; form `headlineClassName`, `inputClassName`, etc.; nav `linkClassName` / `ctaClassName`).

- Any valid Tailwind token works — including arbitrary values (`bg-[#…]`), responsive/hover variants, and utilities you have not used elsewhere on the site.
- You do **not** register classes in the platform repo or ask for a safelist update.
- **Publish** (`funnel page publish` on at least one page on the site) so live/staging/Vercel get an updated compiled CSS artifact.
- Prefer **`style` / `responsiveStyle`** when you need exact px/hex without Tailwind, or for typography that is easier to express inline.
- **Not compiled:** classes assigned only at runtime in embed JavaScript; raw `<style>` blocks inside `agentBlock` embed HTML.

---

## Link rules (critical)

Store **site-canonical** paths in `button.href` and `navMenu` links:

```text
✅  "/"
✅  "/about"
✅  "/services/drain-cleaning"
✅  "https://…"
❌  "/sites/w/{websiteId}/about"
```

Staging prefix is added at render time.

---

## Minimal section skeleton

```json
{
  "version": 2,
  "sections": [
    {
      "id": "sec-hero",
      "type": "section",
      "className": "py-16",
      "rows": [
        {
          "id": "row-1",
          "type": "row",
          "className": "",
          "columns": [
            {
              "id": "col-1",
              "type": "column",
              "className": "w-full",
              "elements": [
                {
                  "id": "el-h1",
                  "type": "heading",
                  "tag": "h1",
                  "text": "Licensed plumbers in your area",
                  "className": ""
                },
                {
                  "id": "el-p1",
                  "type": "paragraph",
                  "text": "Leaks, drains, water heaters — same-day service available.",
                  "className": ""
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

Use real structure from `funnel page get` on an existing page as a template — prefer **surgical** edits over inventing ids from scratch when possible.

---

## Form element

```json
{
  "id": "el-form",
  "type": "form",
  "formId": "<funnel-form-uuid>",
  "headline": "Tell us what's going on",
  "subheadline": "",
  "submitLabel": "Request service",
  "successMessage": "Thanks — we'll be in touch shortly.",
  "className": ""
}
```

Field definitions live on **FunnelForm** — see [funnel-forms.md](./funnel-forms.md).

---

## Draft vs published

| | Draft | Published |
|---|--------|-----------|
| Storage | `blocks` | `publishedBlocks` |
| Edited by | `funnel page update` | `funnel page publish` copies draft → published |

Globals are **not** inside `publishedBlocks`.

---

## Gotchas

1. Home **`publishedPath`** is `/` even if slug is `home`.  
2. **`get`** before **`update`** — remote draft wins over local memory.  
3. Form **name** unique per business; **page slug** unique per website (+ folder).  
4. Inactive forms do not render publicly.  
5. Prefer **surgical** section edits; full rebuild only when the human requests a reset.

Full agent policy: [agent-workflow.md](./agent-workflow.md).