---
titulo: "Mojeek"
descripcion: "UK search engine with its own index and no tracking. Operators to search titles, URLs or text, and by date. Free on the web."
actualizada: 2026-12-12
---

## What it is and what it's for

Mojeek is a UK search engine with its own crawler and index: it doesn't reuse Google's or Bing's results. Its site says
it passed 9 billion indexed pages in 2025 and that it doesn't track people who search.

For OSINT it's worth it for two reasons: it gives **different results** to cross-check against the big engines, and
it has useful operators, including date filters.

## Installation

Nothing to install: go to [mojeek.com](https://www.mojeek.com). No account needed.

## Practical example

The official documentation describes these operators:

```text
intitle:report site:example.com
inurl:contact since:year
allintitle:annual report
```

- `intitle:`, `intext:`, `inurl:` and `inanchor:` search the title, body, URL and the anchor text of links pointing to
  the page.
- `allintitle:` and similar apply the whole query to that field.
- `since:` and `before:` take `YYYYMMDD`, `day`, `month` or `year` and filter by last modification.
- `site:` limits to one site.

We show no output: Mojeek answered 403 ("your network appears to be sending automated queries") to a test query sent
by a program.

## Requirements and limitations

- Its index is smaller than the big ones': for very specific searches you'll find less.
- It blocks automated queries. For programs it offers a paid API.
- Some operators that exist on Google (such as `filetype:`) aren't in its operator list.

## Common errors

- **403 from a command-line tool** → the engine blocks scraping; use the browser or its API.
- **Few results with `site:`** → try without operators, or the domain without `www`.
- **Old results** → add `since:year` or `since:month`.

## Alternatives

[Brave Search](/en/tools/brave-search/) has another own index and more operators. [DuckDuckGo](/en/tools/duckduckgo/)
mixes sources. [Startpage](/en/tools/startpage/) focuses on privacy.
