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

## Content export

The export includes one JSON file and one standalone HTML snapshot per captured page. `data/site.json` records the crawl manifest and any unavailable links. External article and image URLs are recorded, not downloaded.

## Git

Use focused commits with clear messages. Do not push or open a pull request unless the user explicitly asks for it.
