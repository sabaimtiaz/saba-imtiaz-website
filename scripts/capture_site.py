#!/usr/bin/env python3
"""Capture the public Saba Imtiaz site as JSON.

This intentionally uses only the Python standard library so the export can be
rerun without adding project dependencies.
"""

from __future__ import annotations

import json
import re
import sys
from datetime import UTC, datetime
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen
from xml.etree import ElementTree


ROOT = "https://sabaimtiaz.com"
SITEMAP_URL = f"{ROOT}/sitemap.xml"
OUTPUT = Path(__file__).resolve().parents[1] / "data"
USER_AGENT = "Mozilla/5.0 (compatible; site-content-export/1.0)"


def fetch(url: str) -> tuple[str, str]:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=30) as response:
        body = response.read().decode(response.headers.get_content_charset() or "utf-8", "replace")
        return body, response.geturl()


class Node:
    def __init__(self, tag: str = "root", attrs: dict[str, str] | None = None) -> None:
        self.tag = tag
        self.attrs = attrs or {}
        self.children: list[Node | str] = []


class PageParser(HTMLParser):
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.root = Node()
        self.stack = [self.root]

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = Node(tag, {key: value or "" for key, value in attrs})
        self.stack[-1].children.append(node)
        if tag not in self.VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        if tag not in self.VOID and len(self.stack) > 1:
            self.stack.pop()

    def handle_endtag(self, tag: str) -> None:
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data: str) -> None:
        self.stack[-1].children.append(data)


def descendants(node: Node, tag: str | None = None) -> list[Node]:
    found: list[Node] = []
    for child in node.children:
        if isinstance(child, Node):
            if tag is None or child.tag == tag:
                found.append(child)
            found.extend(descendants(child, tag))
    return found


def text_content(node: Node, include_hidden: bool = False) -> str:
    excluded = {"script", "style", "svg", "noscript", "template"}
    if not include_hidden and node.attrs.get("aria-hidden") == "true":
        return ""
    parts: list[str] = []
    for child in node.children:
        if isinstance(child, str):
            parts.append(child)
        elif child.tag not in excluded:
            parts.append(text_content(child, include_hidden))
    return " ".join("".join(parts).split())


def attr(node: Node, name: str) -> str | None:
    value = node.attrs.get(name)
    return unescape(value) if value else None


def parse_sitemap(xml: str) -> list[dict[str, str | None]]:
    root = ElementTree.fromstring(xml)
    entries = []
    for url in root.findall("{*}url"):
        entries.append({
            "url": (url.findtext("{*}loc") or "").strip(),
            "lastmod": (url.findtext("{*}lastmod") or "").strip() or None,
            "changefreq": (url.findtext("{*}changefreq") or "").strip() or None,
            "priority": (url.findtext("{*}priority") or "").strip() or None,
        })
    return entries


def canonical_internal(url: str, base: str) -> str | None:
    absolute = urljoin(base, url)
    parsed = urlparse(absolute)
    if parsed.scheme not in {"http", "https"} or parsed.netloc not in {"sabaimtiaz.com", "www.sabaimtiaz.com"}:
        return None
    if parsed.query or parsed.fragment:
        return f"{parsed.scheme}://{parsed.netloc}{parsed.path or '/'}"
    return f"{ROOT}{parsed.path or '/'}".rstrip("/") or ROOT


def slug_for(url: str) -> str:
    path = urlparse(url).path.strip("/")
    return path.replace("/", "__") or "root"


def main() -> int:
    captured_at = datetime.now(UTC).replace(microsecond=0).isoformat()
    sitemap_xml, sitemap_final_url = fetch(SITEMAP_URL)
    sitemap_entries = parse_sitemap(sitemap_xml)
    pages_by_url = {entry["url"]: entry for entry in sitemap_entries if entry["url"]}
    queue = list(pages_by_url)
    seen: set[str] = set()
    pages: list[dict[str, object]] = []
    errors: list[dict[str, str]] = []

    while queue:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        try:
            html, final_url = fetch(url)
            parser = PageParser()
            parser.feed(html)
            title_node = descendants(parser.root, "title")
            headings = [
                {"level": int(node.tag[1]), "text": text_content(node)}
                for node in descendants(parser.root)
                if re.fullmatch(r"h[1-6]", node.tag) and text_content(node)
            ]
            links = []
            for node in descendants(parser.root, "a"):
                href = attr(node, "href")
                if not href:
                    continue
                links.append({
                    "url": urljoin(final_url, href),
                    "text": text_content(node),
                    "rel": (attr(node, "rel") or "").split(),
                    "target": attr(node, "target"),
                })
                internal = canonical_internal(href, final_url)
                if internal and internal not in seen and internal not in queue and internal not in {"https://sabaimtiaz.com/search"}:
                    queue.append(internal)
            images = []
            for node in descendants(parser.root, "img"):
                src = attr(node, "src") or attr(node, "data-src")
                if src:
                    images.append({
                        "url": urljoin(final_url, src),
                        "alt": attr(node, "alt") or "",
                        "title": attr(node, "title"),
                        "width": attr(node, "width"),
                        "height": attr(node, "height"),
                    })
            metas = {}
            for node in descendants(parser.root, "meta"):
                key = attr(node, "name") or attr(node, "property") or attr(node, "itemprop")
                value = attr(node, "content")
                if key and value is not None:
                    metas[key] = value
            body_nodes = descendants(parser.root, "body")
            main_nodes = descendants(parser.root, "main") or [node for node in descendants(parser.root) if "content-wrapper" in (attr(node, "class") or "").split()]
            visible_text = text_content(body_nodes[0]) if body_nodes else text_content(parser.root)
            content_text = text_content(main_nodes[0]) if main_nodes else visible_text
            pages.append({
                "url": url,
                "final_url": final_url,
                "slug": slug_for(url),
                "captured_at": captured_at,
                "sitemap": pages_by_url.get(url),
                "title": text_content(title_node[0]) if title_node else None,
                "metadata": metas,
                "headings": headings,
                "content_text": content_text,
                "visible_text": visible_text,
                "links": links,
                "images": images,
                "source_html": html,
            })
            print(f"captured {url}", file=sys.stderr)
        except Exception as exc:  # Keep one unavailable page from losing the rest of the export.
            errors.append({"url": url, "error": f"{type(exc).__name__}: {exc}"})
            print(f"failed {url}: {exc}", file=sys.stderr)

    pages.sort(key=lambda page: str(page["url"]))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    pages_dir = OUTPUT / "pages"
    pages_dir.mkdir(parents=True, exist_ok=True)
    html_dir = OUTPUT / "html"
    html_dir.mkdir(parents=True, exist_ok=True)
    for page in pages:
        (pages_dir / f"{page['slug']}.json").write_text(json.dumps(page, ensure_ascii=False, indent=2) + "\n")
        (html_dir / f"{page['slug']}.html").write_text(str(page["source_html"]))

    manifest = {
        "schema_version": "1.0",
        "captured_at": captured_at,
        "site": ROOT,
        "sitemap_url": sitemap_final_url,
        "source": "public HTML pages listed in sitemap.xml, plus same-site links discovered during crawl",
        "page_count": len(pages),
        "error_count": len(errors),
        "pages": [
            {"url": page["url"], "slug": page["slug"], "title": page["title"], "file": f"pages/{page['slug']}.json"}
            for page in pages
        ],
        "errors": errors,
    }
    (OUTPUT / "site.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    (OUTPUT / "sitemap.xml").write_text(sitemap_xml)
    print(f"wrote {len(pages)} pages to {OUTPUT}", file=sys.stderr)
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
