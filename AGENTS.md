# Saba Imtiaz website relaunch

## Purpose

This repository contains the work for relaunching Saba Imtiaz's personal website. The `data/` directory is a historical export of the current public site and should be treated as the content reference for the redesign.

## Working rules

- Read the root `README.md` before making changes.
- Preserve existing content and outbound URLs unless the task explicitly calls for a content change.
- Treat `data/` as generated reference data. If the source site is recaptured, use `python3 scripts/capture_site.py` rather than manually editing generated files.
- Keep changes focused on the requested relaunch work. Do not add dependencies without a clear need.
- Do not commit secrets, credentials, or private drafts.
- Before finishing, review `git diff`, check generated files for accidental changes, and run the most relevant available validation.

## The new site

- `site/` is the relaunched site: Jekyll 4.4 on Ruby 4.0, built and published by `.github/workflows/pages.yml` through GitHub Actions, not the built-in Pages builder.
- Content is one Markdown file per piece in `site/_writing/` and per audio item in `site/_audio/`. Article addresses go in the `link:` field, never `url:`, because Jekyll reserves `url` for a document's own address on the site.
- Lists Saba edits live in `site/_data/` (`written_for.yml`, `books.yml`) and in page front matter (book page reviews, fellowships).
- Saba edits on GitHub without code. Keep `site/README.md` (her editing guide) accurate when fields or files change.
- Build check: in `site/`, run `bundle exec jekyll build`. Every article link must point to an external `http(s)` address, and no internal link may be broken.
- Old Squarespace addresses redirect via files in `site/redirects/`. Keep them.
- Fonts are self-hosted in `site/assets/fonts/`. Don't add Google Fonts or other third-party requests.
- `prototypes/` holds design mockups from the review rounds. It is reference only and is not deployed.

## Content export

The export includes one JSON file and one standalone HTML snapshot per captured page. `data/site.json` records the crawl manifest and any unavailable links. External article and image URLs are recorded, not downloaded.

## Git

Use focused commits with clear messages. Do not push or open a pull request unless the user explicitly asks for it.
