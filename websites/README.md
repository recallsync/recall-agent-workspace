# Websites (this business)

On-disk copies of **website ids**, **form** payloads, and **page** JSON used with the `recallsync` CLI.

**How-to:** [documentation/website/README.md](../documentation/website/README.md)

## Suggested layout

```text
websites/<website-slug>/
  website.yaml
  forms/
  pages/
  globals/
```

Example form JSON: [_examples/contact.create.json](./_examples/contact.create.json)

Ids always come from CLI `--json` output — never invented.