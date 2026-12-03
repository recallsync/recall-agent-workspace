# Flowline Plumbing — premium design system

Visual language taken from [Plumbing Pro](https://www.framer.com/marketplace/templates/plumbing-pro/): **light, photographic, conversion-led**. Not a dark “SaaS” template.

## Surface

| Token | Value |
|-------|--------|
| Canvas | `#F3EEE6` warm cream |
| Paper | `#FFFcf7` / white |
| Ink | `#14181F` |
| Muted | `#5C6570` |
| Navy | `#0E2340` |
| Signal blue | `#2563EB` (Call Now / primary pills) |
| Overlay | `from-black/75 via-black/30 to-black/10` on heroes |

## Type

- **Page font:** `Cormorant Garamond` (display headlines)
- **UI / body:** `font-sans` (system) with generous tracking on labels
- **H1:** 56–80px, weight 500, tight leading, slightly italic on accent lines
- **Section titles:** 40–48px serif
- **Labels:** 11px uppercase tracking `[0.22em]`

## Layout rules

- Header: white floating bar, tight logo, text nav, two-tone pills
- Hero: **full-bleed photography** (`bgImageUrl`), overlay, type in the lower third
- Services: **image tiles**, not icon-in-a-card boxes
- Plenty of air: section padding 96–128px
- Grain on the page (`pageEffects: grain`)
- Forms sit on paper cards with 40–48px padding, not stacked in a gray box

## Photography

Cinematic, occupied rooms, real tradespeople — never clip-art. Unsplash sources live in page JSON `src` / `bgImageUrl`.