---
titulo: "Brave Search"
descripcion: "Web search engine with its own index and clear search operators, plus Goggles to re-rank results. Free and no account needed."
actualizada: 2026-12-12
---

## What it is and what it's for

Brave Search is Brave's search engine. According to the company, its results come from its own index rather than
Google's or Bing's. It is built so that you aren't tracked, and it works in any browser.

Two things matter for OSINT:

- A set of **operators** (special commands you type inside the query) to narrow results.
- **Goggles**, rules that re-rank or filter results: for example, boost a list of trusted sites or drop ones you
  don't want.

## Installation

You don't install it. Open [search.brave.com](https://search.brave.com). You need neither an account nor the Brave
browser.

## Practical example

The operators Brave documents can be combined. These queries use reserved domains only:

```text
"annual report" site:example.com filetype:pdf
```

PDFs with the exact phrase, only inside `example.com`.

```text
intitle:contact inpage:"example" loc:us lang:en
```

US pages in English with "contact" in the title and "example" in the title or body.

Other operators: `ext:`, `inbody:`, `-` to exclude, `+` to require a word, and the logical `AND`, `OR` and `NOT`.
We don't paste output: Brave answered an automated query with error 429 (too many requests), so we ran no real tests.

## Requirements and limitations

- It is a general search engine: for very specific topics, cross-check with another one.
- We could not measure its coverage for this page, so don't assume it finds everything.
- Brave also sells an API for programs; check its pricing on the site before relying on it.

## Common errors

- **An operator does nothing** → no space after the colon (`site:example.com`, not `site: example.com`).
- **Wrong language** → use `lang:` with the two-letter code (`lang:en`) and `loc:` for the country.
- **429 from a script** → too many requests; use the official API instead of the website.

## Alternatives

[DuckDuckGo](/en/tools/duckduckgo/) has a smaller syntax. [Mojeek](/en/tools/mojeek/) runs another independent
index, which makes it useful for cross-checking. [Startpage](/en/tools/startpage/) puts the searcher's privacy first.
