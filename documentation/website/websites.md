# Websites (CLI)

A **website** is the top-level container for funnel **landing pages**, **folders**, and **global** header/footer components. One business can own multiple websites; this workspace usually tracks **one** demo site.

---

## Commands

| Command | Purpose |
|---------|---------|
| `website list` | Paginated websites for this API key |
| `website create --name --slug` | Empty website |
| `website export <websiteId>` | Download app-pack JSON (pages, forms, globals) |
| `website import` | Create or update a site from app-pack JSON |
| `website capabilities <websiteId>` | Feature flags / webapp capabilities |
| `website set-home <websiteId> --page-id` | Home page |
| `website folder list\|create` | Folders |
| `website global list\|get\|create\|update\|slots` | [globals.md](./globals.md) |

```bash
set -a && source .env && set +a
```

---

## List websites

```bash
recallsync --api-key "$RECALL_API_KEY" website list --json
```

Optional: `--page`, `--page-size`.

Record `id`, `name`, `slug` in `websites/<slug>/website.yaml`.

---

## Export a website (backup / migration)

```bash
recallsync --api-key "$RECALL_API_KEY" website export <websiteId> \
  --out websites/flowline/site.export.json
```

Writes a **bundle** (draft page documents, forms, globals, metadata). Hostname is not exported.

Optional metadata flags: `--pack-id`, `--pack-version`.

---

## Import a website

### New website from bundle

```bash
recallsync --api-key "$RECALL_API_KEY" website import \
  --file websites/flowline/site.export.json \
  --name "Flowline Plumbing Co." \
  --slug flowline-plumbing \
  --publish-pages \
  --json
```

| Flag | Meaning |
|------|---------|
| `--file` | **Required** — app-pack JSON |
| `--name` | Website display name (new site) |
| `--slug` | URL slug segment for the site record |
| `--website-id` | If set, import **into** existing site instead of creating |
| `--publish-pages` | Publish pages after import |
| `--allow-schema-overwrite` | Webapp schema SQL overwrite (webapp bundles only) |
| `--seed-demo-products` | Webapp demo products |

### Import into existing website

```bash
recallsync --api-key "$RECALL_API_KEY" website import \
  --website-id <websiteId> \
  --file bundle.json \
  --json
```

**Form names** must stay unique per business — imports can fail on name collisions.

---

## Capabilities

```bash
recallsync --api-key "$RECALL_API_KEY" website capabilities <websiteId> --json
```

Use when a bundle includes **webapp** features (custom pages, actions). Native funnel-only marketing sites may return minimal capability info.

---

## Create website

```bash
recallsync --api-key "$RECALL_API_KEY" website create \
  --name "Flowline Plumbing Co." \
  --slug flowline-plumbing \
  --json
```

Save `id` in `websites/<slug>/website.yaml`.

### Folders

```bash
recallsync --api-key "$RECALL_API_KEY" website folder list <websiteId> --json
recallsync --api-key "$RECALL_API_KEY" website folder create <websiteId> \
  --name Services --slug services --json
```

### Home page

```bash
recallsync --api-key "$RECALL_API_KEY" website set-home <websiteId> --page-id <pageId> --json
```

Or `funnel page create … --home`.

## What you cannot do via CLI today

| Action | Workaround |
|--------|------------|
| Custom domain / DNS | Dashboard |
| Delete website / folder | Dashboard |

Flag missing commands to the human — do not use raw HTTP from this repo.

---

## Hierarchy (reference)

```text
Website
├── headerGlobalComponentId / footerGlobalComponentId  (ids on Website record)
├── WebsiteFolder[] (nested)
├── WebsiteGlobalComponent[] (HEADER | FOOTER | …)
└── LandingPage[]  → see [funnel-pages.md](./funnel-pages.md)
```

Slug uniqueness for pages is per **(websiteId, folderId)**. Home page public path is **`/`** when `isHomePage` is set (usually done in dashboard).

---

## Public URLs (for sharing with humans)

After publish, responses from `funnel page get` / list may include:

| Field | Meaning |
|-------|---------|
| `stagingPath` | `/sites/w/{websiteId}/path` |
| `livePath` | Custom domain when verified, else staging-style |
| `previewPath` | `/p/{pageId}/preview` (auth) |
| `editorPath` | Dashboard editor link |

**In page document JSON**, store links as site-canonical paths (`/contact`), not staging prefixes — see [page-document.md](./page-document.md).