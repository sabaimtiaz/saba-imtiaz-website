# Instructions for Claude

This is the repository for the relaunch of Saba Imtiaz's website.

Follow the repository guidance in [AGENTS.md](AGENTS.md). In particular:

- Use the captured material in `data/` as the reference for the existing site.
- Preserve content and outbound URLs unless a deliberate relaunch decision changes them.
- Regenerate the site export with `python3 scripts/capture_site.py`; do not hand-edit generated JSON or HTML snapshots.
- Keep changes scoped, avoid unnecessary dependencies, and inspect the final diff before handoff.
