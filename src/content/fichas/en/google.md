---
titulo: "Google"
descripcion: "The most-used search engine. Its operators (site:, filetype:, quotes, dates) find specific documents and pages, such as what your own website exposes."
actualizada: 2026-12-12
---

## What it is and what it's for

Google is the standard general-purpose search engine. For OSINT, what matters isn't the search box but the
**operators**: small rules that sharpen a query. According to its official help, the most useful are:

- `"exact phrase"` in quotes: finds those words together and in that order.
- `site:domain.com`: limits results to one site or domain.
- `filetype:pdf`: only documents of that type.
- `-word`: excludes a word.
- `before:` and `after:`: limit by date (a year, or a full date such as `2025/11/01`).

Leave no space between the operator and the term: `site:example.com` works; `site: example.com` doesn't. You can
combine them. The **Advanced Search** page (under "Tools", below the search box) offers the same through a form.

## Installation

Nothing to install: go to [google.com](https://www.google.com). For research, use a browser or private window that
isn't signed in, so your history doesn't shape the results.

## Practical example

Defensive scenario: you want to know **which documents of your own organisation** (fictional: `example.com`) are
public.

1. Search `site:example.com filetype:pdf`. You'll see only the domain's PDFs that Google has in its index.
2. Narrow by topic: `site:example.com filetype:pdf "internal use"`. If something shows up that shouldn't be public,
   note its address.
3. Repeat with other types: `filetype:xlsx`, `filetype:docx`.
4. Limit to the most recent: add `after:2025`.
5. Cut noise: `-site:blog.example.com` removes one subdomain from the results.
6. Remove from the server what shouldn't be there, and keep a record of what it was and when you found it.

Save the queries that work: they're your template for the next review.

## Requirements and limitations

- Google only shows what it has indexed: it can't see content behind a login or pages that block its crawler.
- Results depend on your region, your language and, if you're signed in, your history.
- Results are a lead, not proof: confirm anything important at the original source.
- Don't count on Google's cached copies: to see older versions, use a web archive.

## Common errors

- **The operator does nothing** → there's a space between the operator and the term (`site: example.com`).
- **You get different results from someone else** → that's personalisation. Use a private window.
- **It asks you to prove you're not a robot** → you've sent many queries in a row. Wait a while and carry on by
  hand.
- **A document you deleted still shows up** → the index takes time to update; confirm it no longer responds at the
  original address.

## Alternatives

Use **Bing** and **Yandex** too: each engine indexes different things, and sometimes one finds what another
misses. For academic papers, Google Scholar.
