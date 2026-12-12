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

The official help documents this syntax:

```text
"annual report" filetype:pdf site:example.com
intitle:contact inurl:team -site:example.org
```

- `site:` limits to a domain and `-site:` excludes it.
- `filetype:` accepts pdf, doc(x), xls(x), ppt(x) and html.
- `intitle:` and `inurl:` search the title and the address.
- `-` and `+` lower or raise the weight of a word.
- A `\` before the query opens the first result directly.
- `!w` followed by a topic searches Wikipedia; thousands of bangs are listed at [duckduckgo.com/bangs](https://duckduckgo.com/bangs).

We paste no output: the web version of DuckDuckGo returned a verification page to an automated query, and we don't
bypass it.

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

For fuller operators try [Brave Search](/en/tools/brave-search/); to cross-check against another index,
[Mojeek](/en/tools/mojeek/); for private search with different results, [Startpage](/en/tools/startpage/).
