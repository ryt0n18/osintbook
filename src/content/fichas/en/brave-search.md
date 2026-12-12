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

Case: you want to see which public PDFs exist on your domain `example.com` and check nothing has leaked.

1. Go to [search.brave.com](https://search.brave.com).
2. Search `site:example.com filetype:pdf` to list that domain's PDFs.
3. Refine with an exact phrase: `"internal report" site:example.com filetype:pdf`.
4. Look for pages with a word in the title: `intitle:contact site:example.com`.
5. Limit by language and country: `site:example.com lang:en loc:us`.
6. Cut noise with `-`: `site:example.com -inpage:blog`.

Other operators from its help: `ext:`, `inbody:`, `+`, and the logical `AND`, `OR` and `NOT`.

Brave rate-limits automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- It is a general search engine: for very specific topics, cross-check with another one.
- Brave also sells an API for programs; check its pricing on the site before relying on it.

## Common errors

- **An operator does nothing** → no space after the colon (`site:example.com`, not `site: example.com`).
- **Wrong language** → use `lang:` with the two-letter code (`lang:en`) and `loc:` for the country.
- **429 from a script** → too many requests; use the official API instead of the website.

## Alternatives

DuckDuckGo has a smaller syntax. Mojeek runs another independent
index, which makes it useful for cross-checking. Startpage puts the searcher's privacy first.
