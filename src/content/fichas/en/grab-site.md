---
titulo: "grab-site"
descripcion: "Open-source web crawler that copies a whole site into WARC files, with a dashboard to follow each crawl. Use it only on sites you are allowed to archive."
actualizada: 2026-12-15
---

## What it is and what it is for

grab-site is an open-source web crawler designed to archive websites. You give it a URL and it crawls the site
recursively, saving the responses in WARC files, a standard web-archive format. It includes a dashboard to follow
several crawls at once.

In an investigation it preserves a site that may change or disappear, such as an organisation's website or a public
blog, as it stood on a given date. A complete archive is stronger evidence than a loose screenshot, but you should
only do this with sites you have the right to archive.

## Installation

grab-site needs Python 3.12, 3.13 or 3.14, and the project recommends installing it with `uv`. On Linux:

```bash
uv tool install --python=3.12 --no-binary-package lxml git+https://github.com/ArchiveTeam/grab-site/
```

On macOS you first need the Homebrew dependencies:

```bash
brew install python@3.12 libxslt re2 pkg-config
```

and then the same `uv` command. The official repository explains the system dependencies for each distribution at
[github.com/ArchiveTeam/grab-site](https://github.com/ArchiveTeam/grab-site).

## Practical example

To try it, crawl a reserved example website:

```bash
grab-site https://example.com/
```

The crawl writes its results to WARC files, and the dashboard shows which URLs are being crawled while it runs.
When it finishes, check how many pages were saved before treating the archive as complete.

## Requirements and limitations

- Linux or macOS, Python 3.12 to 3.14, and uv.
- A large site can take a lot of disk space and many days to crawl.
- Archiving a site does not give you rights over its content. Respect copyright and the site's terms of use.
- Some sites block crawlers or limit requests, so the crawl may be incomplete.
- Do not archive private areas or third parties' account content.

## Common errors

- **The `lxml` installation fails.** Install the system dependencies your distribution's documentation lists.
- **The crawl stops early.** Review your exclusion rules and any pages the site blocks for crawlers.
- **It uses too much disk.** Limit the crawl to a specific path instead of the whole domain.

## Alternatives

To save a single page with all its resources, Monolith or SingleFile are simpler. grab-site is for archiving a
complete site.
