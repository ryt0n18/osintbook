---
titulo: "DuckDuckGo"
descripcion: "Search engine that doesn't track you, with advanced syntax (site, filetype, intitle) and \"bang\" shortcuts to search other sites directly."
actualizada: 2026-12-12
---

## What it is and what it's for

DuckDuckGo is a general search engine built around not keeping your search history. According to its help pages,
results come from a variety of sources, not only its own index.

In OSINT it works as a second engine: you use it to cross-check what Google shows and to search without your own
history shaping the results. Two tools stand out:

- **Advanced syntax**: commands inside the query to narrow it.
- **Bangs**: shortcuts starting with `!` that send your search to another site.

## Installation

Nothing to install. Open [duckduckgo.com](https://duckduckgo.com). It also has apps and extensions, but you don't
need them to search.

## Practical example

Case: you are reviewing which documents of `example.com` are indexed and want to jump to a specific site quickly.

1. Go to [duckduckgo.com](https://duckduckgo.com).
2. Search `site:example.com filetype:pdf` (`filetype:` accepts pdf, doc(x), xls(x), ppt(x) and html).
3. Exclude another domain with `-site:`: `"annual report" -site:example.org`.
4. Search title and URL: `intitle:contact inurl:team site:example.com`.
5. To go straight to the first result, start the query with `\`: `\example.com`.
6. To search another site, use a bang, for example `!w osint` for Wikipedia (list at
   [duckduckgo.com/bangs](https://duckduckgo.com/bangs)).

DuckDuckGo warns that some of its syntax doesn't work perfectly, so if a query returns nothing, remove operators
one at a time.

DuckDuckGo shows a verification page to automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- DuckDuckGo itself warns that some of its advanced syntax doesn't work perfectly.
- With a bang, the search happens on the other site and follows its data policy.
- Automated queries from programs get a verification page.

## Common errors

- **No results with an operator** → when an advanced query finds nothing, DuckDuckGo shows related results; remove
  operators one at a time.
- **You need recent results** → its help explains how to sort results by date.
- **Different results when you change region** → set the region in the settings.

## Alternatives

For fuller operators try Brave Search; to cross-check against another index,
Mojeek; for private search with different results, Startpage.
