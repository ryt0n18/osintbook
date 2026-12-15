---
titulo: "Yandex"
descripcion: "Russian search engine with date, language and file-type operators and its own image search. Shows results that Google and Bing sometimes don't."
actualizada: 2026-12-12
---

## What it is and what it's for

Yandex is a Russian search engine with its own index, so it can return different results from Google and Bing,
especially for Russian-language sites and neighbouring countries. Its official help documents these operators:

- `mime:` filters by file type: `pdf`, `xls`, `ods`, `rtf`, `ppt`, `odp`, `swf`, `odt`, `odg` and `doc`.
- `lang:` filters by language with the two-letter code (`lang:en`, `lang:fr`, `lang:ru`).
- `date:` filters by publication date: `date:20231001` (one day), `date:>20231001` (after),
  `date:20230101..20231001` (range), `date:202310*` (a month) or `date:2023*` (a year).
- `host:` and `url:` limit to a site or address; use the main name (`host:archive.org`, not
  `host:www.archive.org`).

Operators go after the search text and can be combined by separating them with spaces. **Yandex Images** is its
service for finding images and copies or similar versions of an image.

## Installation

Nothing to install: go to [yandex.com](https://yandex.com). The interface may change depending on your region.

## Practical example

Scenario: you want to locate PDF documents on a topic published in a specific year, in French.

1. Type the topic and add the operators: `passeport demande mime:pdf lang:fr date:2023*`.
2. Review the results and note each one's domain.
3. Limit to one site: `passeport mime:pdf host:example.org`.
4. For an image whose origin you want to find, open Yandex Images and upload it or paste its address; you'll see
   copies and similar versions.
5. Repeat the same search on Google and Bing and compare what each adds.

When comparing, note which engine found what, so you can reproduce the search later.

## Requirements and limitations

- Some results aren't shown in certain regions because of legal requirements, according to its help.
- The service may ask for an "I'm not a robot" check before showing results. Do it by hand; don't automate it.
- Images you upload to a search engine are received by an outside company: don't upload third parties' photos that
  shouldn't be circulated.

## Common errors

- **The operator doesn't filter** → place it after the text and separate it with a space. If the operator contains a
  space, replace it with `%20`.
- **`host:` returns nothing** → use the main address, without `www.`.
- **`date:` fails** → it must include the year; month and day can be replaced with `*`.
- **You're redirected to a check** → complete the check by hand, or try again later.

## Alternatives

Google and Bing cover the Western web better and have similar operators (`site:`, `filetype:`). Reverse image search
is also available in TinEye, which focuses only on that.
