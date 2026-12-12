---
titulo: "Bing"
descripcion: "Microsoft's search engine, with its own operators such as ip:, inbody: and contains:. Complements Google for seeing what else is hosted on an IP or domain."
actualizada: 2026-12-12
---

## What it is and what it's for

Bing is Microsoft's search engine. It has its own index, so it **doesn't always return what Google does**. For OSINT
it stands out for its operators, described in Microsoft's official help:

- `site:` limits to a site or domain; it can be grouped with `OR`.
- `filetype:` and `ext:` filter by file type or extension.
- `intitle:`, `inbody:` and `inanchor:` look for a word in the title, the body or the link text.
- `ip:` finds sites hosted at a specific IP address (in four-number format).
- `language:` and `loc:` limit by language and by country or region.
- `contains:` finds pages that link to a file type.
- Plus: quotes for an exact phrase, `NOT` or `-` to exclude, `OR` and parentheses to group.

`NOT` and `OR` must be **uppercase**, or Bing ignores them. And only the first 10 terms of the query are used.

## Installation

Nothing to install: go to [bing.com](https://www.bing.com). It works without an account.

## Practical example

Defensive scenario: your (fictional) company has a server at `192.0.2.1` and you want to know **which websites
share that IP**, for instance to spot a forgotten domain.

1. Search `ip:192.0.2.1`. Bing lists the pages it knows to be hosted at that address.
2. Look at the different domains that appear. Note the ones you don't recognise.
3. Combine with `site:` to check one: `ip:192.0.2.1 site:example.org`.
4. Restrict to documents: `ip:192.0.2.1 filetype:pdf`.
5. For each forgotten domain, decide whether to keep it, redirect it or drop it.

The example IP belongs to a range reserved for documentation, so it won't return anything real: use your own
server's.

## Requirements and limitations

- Bing only shows what it has indexed; a shared IP (for example behind a mass hosting service) will mix in sites
  unrelated to you.
- Operators may vary by country or region, according to Microsoft.
- A result means Bing saw a page at some point, not that it's still live or that it's yours.
- Confirm anything important at the original source.

## Common errors

- **`NOT` or `OR` don't filter** → write them in uppercase.
- **The operator is ignored** → attach it to the term with no space (`site:example.com`).
- **`ip:` returns nothing** → the address must be complete, four numbers. Try another IP, or `site:` if you know the
  domain.
- **Query too long** → only the first 10 terms are used: simplify.

## Alternatives

Google is the first engine to turn to and shares several operators (`site:`, `filetype:`). Yandex indexes
differently and has its own date and language operators. Always compare all three.
