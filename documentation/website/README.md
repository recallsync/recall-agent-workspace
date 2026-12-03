# Websites and funnels (overview)

RecallSync **funnel websites** are how this business publishes marketing pages and **captures website enquiries** (forms). This workspace manages them only through the **`recallsync` CLI** — not the dashboard-only workflow unless the human does it manually.

## Mental model

```text
Business (this API key)
└── Website                    ← container: slug, optional custom domain
    ├── WebsiteGlobalComponent ← header / footer / shared sections (resolved live)
    ├── WebsiteFolder          ← optional path segments (not fully CLI-manageable yet)
    └── LandingPage (funnel page)
          ├── draft document   ← blocks / PageDocumentV2 (what you edit)
          ├── published snapshot + publishedPath + status
          └── meta (title, slug, SEO)

FunnelForm (business-scoped)   ← fields + layout; unique name per business
    └── referenced on pages via form element formId
```

| Object | Role for the plumbing demo |
|--------|----------------------------|
| **Website** | One demo site (e.g. Flowline Plumbing) |
| **Funnel page** | Home, services, contact — built from sections/elements |
| **Funnel form** | Contact / request service — submissions create or enrich **leads** |
| **Global header/footer** | Shared nav and CTA; update once, visible on all pages |

**Draft vs live:** You edit the **draft** (`document` / `blocks`). **Publish** copies draft → live snapshot and refreshes the site’s compiled Tailwind CSS. **Globals** (header/footer) resolve on each request for content; if you change **Tailwind classes** on a global, publish **one** page on that site so staging/deploy CSS matches (see [globals.md](./globals.md)).

**Tailwind:** Any valid utility on `className` in page or global JSON — no registry step. Details: [page-document.md](./page-document.md).

## Documentation map

| Task | Read |
|------|------|
| List/export/import a site bundle | [websites.md](./websites.md) |
| Create/edit/publish pages | [funnel-pages.md](./funnel-pages.md) |
| Create/edit forms, wire enquiry fields | [funnel-forms.md](./funnel-forms.md) |
| Edit header/footer JSON | [globals.md](./globals.md) |
| Page JSON structure, links, elements | [page-document.md](./page-document.md) |
| Agent discipline (get before update) | [agent-workflow.md](./agent-workflow.md) |
| Form submit → lead (enquiry path) | [enquiry-path.md](./enquiry-path.md) |

## Prerequisites

```bash
set -a && source .env && set +a
recallsync --api-key "$RECALL_API_KEY" … --json
```

## Quick start (existing website)

Typical plumbing-demo flow:

1. `website list` → note `websiteId`
2. `funnel page list --website-id <id>` → note page ids
3. `funnel form list` → create or update a contact form ([funnel-forms.md](./funnel-forms.md))
4. `funnel page get <pageId>` → reconcile draft
5. Edit JSON locally; `funnel page update <pageId> --file page.json`
6. `funnel page publish <pageId>` when the human asked to go live

## Quick start (new website from a bundle)

When there is no site yet:

1. Obtain or build a **website app pack** JSON (export from another env or a saved bundle).
2. `website import --name "…" --slug "…" --file bundle.json` **or** import into existing id ([websites.md](./websites.md)).
3. Continue with forms and page edits above.

Creating an **empty** website:

```bash
recallsync --api-key "$RECALL_API_KEY" website create \
  --name "Flowline Plumbing Co." \
  --slug flowline-plumbing \
  --json
```

## Workspace files (recommended)

Keep stable ids and large JSON on disk:

```text
websites/<website-slug>/
  website.yaml           # id, name, slug, headerGlobalId?, footerGlobalId?
  forms/
    contact.create.json  # one-time create payload
    contact.yaml         # id, name
  pages/
  home.document.json     # full update payload or raw PageDocumentV2
  home.meta.yaml         # pageId, title, slug, status (optional)
```

After every create, copy ids from CLI `--json` output into YAML. **Do not** invent ids.

## CLI coverage summary

| Capability | CLI |
|------------|-----|
| Website list / **create** / export / import / capabilities / **set-home** | Yes |
| Global list / get / **create** / update / **slots** | Yes |
| Folders list / create | Yes |
| Funnel page list / get / create (`--folder-id`, `--home`) / update / publish / unpublish / delete | Yes |
| Funnel form list / get / create / update / **delete** | Yes |

Creating an empty site: `website create --name --slug`. Header/footer: `website global create` then `website global slots`.

If something is **No**, stop and ask the human to use the dashboard or request platform/CLI work — **do not** call REST directly from this repo.

## Plumbing demo alignment

- Website enquiries → **form submit** on a live published page with an active form.
- Chat widget / receptionist agent is separate ([agents/](../../agents/)); the site must expose clear CTAs and forms.
- Quote/pricing stays human-controlled — the site form collects **problem, contact, location**, not dollar amounts.

## Related platform docs

Canonical product SOPs live in `recallsync-app/funnel/` (MCP-oriented). **This topic folder (`documentation/website/`) is the CLI-adapted source of truth for `recall-agent`.** When they diverge, trust the CLI command as implemented in `@recallsync/cli` and flag mismatches to the human.