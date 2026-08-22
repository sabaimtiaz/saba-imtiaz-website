# Saba Imtiaz site export

This directory contains a point-in-time export of the public pages at [sabaimtiaz.com](https://sabaimtiaz.com/).

- `site.json` is the manifest and index.
- `pages/*.json` contains one page per file, including the page URL, title, metadata, headings, normalized visible text, links, image references, and the captured source HTML.
- `html/*.html` contains the standalone captured HTML response for each page, suitable for opening as a historical snapshot.
- `sitemap.xml` is the source sitemap used to seed the crawl.

The `source_html` field preserves the original page response inside each JSON file so the export can be parsed again if the schema needs to evolve. This export records URLs for linked external articles and image assets; it does not copy those third-party resources.
