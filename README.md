# Saba Imtiaz website relaunch

This repository is the working space for the relaunch of [Saba Imtiaz's website](https://sabaimtiaz.com/).

## Current contents

The `data/` directory contains a point-in-time export of the existing public site. It is the reference material for the relaunch while the new information architecture, design, and implementation are developed.

- `data/site.json` is the export manifest and page index.
- `data/pages/*.json` contains structured page content, metadata, headings, visible text, links, image references, and source HTML.
- `data/html/*.html` contains standalone HTML snapshots that can be opened directly in a browser.
- `data/sitemap.xml` is the sitemap used to seed the export.
- `data/README.md` documents the export in more detail.
- `assets/images/books/` holds the book cover images, downloaded at full size from the Squarespace site so they survive the move.
- `prototypes/` holds three homepage design directions for Saba to compare. They render from the shared `prototypes/content.js` and are mockups, not the final site.

The export currently covers 19 reachable pages. It records external article and asset URLs but does not copy third-party resources. One obsolete internal link is retained as a recorded 404 in `data/site.json`.

## Re-capturing the current site

The export can be regenerated with the standard library only:

```sh
python3 scripts/capture_site.py
```

This updates the JSON, HTML, and sitemap files under `data/`.

## Relaunch guidance

- Treat the captured content as source material, not as a design specification.
- Preserve article titles, publication names, dates, descriptions, and outbound URLs unless a deliberate content decision changes them.
- Keep external links explicit and verify them before launch.
- Do not remove captured material merely because it is not yet represented in the new design.
- Keep generated exports and capture tooling reproducible.

See [AGENTS.md](AGENTS.md) and [CLAUDE.md](CLAUDE.md) for repository instructions.
