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

Case: you cross-check what Google shows for `example.com` against another index and look for recent content.

1. Go to [mojeek.com](https://www.mojeek.com).
2. Search `site:example.com` to see which pages of the domain it has indexed.
3. Add `since:year` to keep what changed in the past year: `site:example.com since:year`.
4. Search the title: `intitle:report site:example.com`.
5. Find pages linked with certain anchor text: `inanchor:example`.
6. Compare with another engine's results and note what appears in only one.

`since:` and `before:` take `YYYYMMDD`, `day`, `month` or `year`; `allintitle:` and similar apply the whole query to
that field.

Mojeek blocks automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- Its index is smaller than the big ones': for very specific searches you'll find less.
- It blocks automated queries. For programs it offers a paid API.
- Some operators that exist on Google (such as `filetype:`) aren't in its operator list.

## Common errors

- **403 from a command-line tool** → the engine blocks scraping; use the browser or its API.
- **Few results with `site:`** → try without operators, or the domain without `www`.
- **Old results** → add `since:year` or `since:month`.

## Alternatives

Brave Search has another own index and more operators. DuckDuckGo
mixes sources. Startpage focuses on privacy.
