# Saba Imtiaz website relaunch

This repository is the working space for the relaunch of [Saba Imtiaz's website](https://sabaimtiaz.com/).

## Current contents

The new site is in `site/`: a Jekyll 4 site built and published by `.github/workflows/pages.yml`. Each article is one Markdown file in `site/_writing/` and each audio item one file in `site/_audio/`. [site/README.md](site/README.md) explains how to edit it. To preview it locally, run `bundle install` and then `bundle exec jekyll serve` inside `site/`.

The `data/` directory contains a point-in-time export of the existing public site. It is the reference material for the relaunch while the new information architecture, design, and implementation are developed.

- `data/site.json` is the export manifest and page index.
- `data/pages/*.json` contains structured page content, metadata, headings, visible text, links, image references, and source HTML.
- `data/html/*.html` contains standalone HTML snapshots that can be opened directly in a browser.
- `data/sitemap.xml` is the sitemap used to seed the export.
- `data/README.md` documents the export in more detail.
- `assets/images/books/` holds the book cover images, downloaded at full size from the Squarespace site so they survive the move.
- `prototypes/` holds homepage mockups for Saba to compare, not the final site. Round 1 (`a-`, `b-`, `c-` pages) renders from `prototypes/content.js`. Round 2 (`v1-`, `v2-`, `v3-` pages and `writing.html`) shares `warm.css` and `warm.js`; `writing-data.js` lists every article from the captured site. Round 3 (`r3-tiles.html`) and round 4 (`r4-` pages, the chosen design with inner pages, styled by `r4.css`) use the same files; featured pieces and the "Written for" list are set in `content.js`.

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
