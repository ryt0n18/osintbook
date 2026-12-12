---
titulo: "BASE (Bielefeld Academic Search Engine)"
descripcion: "Academic search engine run by Bielefeld University Library that gathers papers, theses and data from thousands of repositories, many open access."
actualizada: 2026-12-12
---

## What it is and what it's for

BASE is a search engine for academic documents run by the library of Bielefeld University (Germany). It does not
store the texts: it collects records from university repositories, journals and digital collections through
OAI-PMH, a protocol those repositories use to share their metadata.

A library catalogue entry says it indexes more than 150 million documents from over 7,000 sources, with a large share
available in full text, open access. We could not confirm the current figure on BASE's own site.

It helps you to:

- Find theses, papers, reports and datasets that a general search engine doesn't surface.
- Locate a free version of a paywalled paper.
- Follow the public output of an institution or an author who publishes under a professional name.

## Installation

Nothing to install: go to [base-search.net](https://www.base-search.net). The advanced search is at
[base-search.net/Search/Advanced](https://www.base-search.net/Search/Advanced).

## Practical example

1. Open the advanced search.
2. In the title field, type an exact phrase in quotes, for example `"open source intelligence"`.
3. Filter by document type (thesis, article…) and keep only open-access items.
4. Open a result: BASE sends you to the original repository, which holds the file.

We show no output: BASE's site puts an anti-bot check (Anubis) in front of requests that a script can't pass, and we
don't work around it.

## Requirements and limitations

- It does not host the documents: if the source repository goes down, the link dies too.
- A hit doesn't mean you can read it in full. Some records have no link to the full text.
- Metadata comes from each repository and sometimes has mistakes (duplicate names, empty dates).
- The site may show a verification screen before letting you in.

## Common errors

- **"Making sure you're not a bot" appears** → it's a browser check; wait a few seconds with JavaScript enabled.
- **A link leads to a page that no longer exists** → the repository moved the copy. Search the title in the
  repository itself or on the [Wayback Machine](/en/tools/wayback-machine/).
- **Too many results** → quote the exact title and filter by year or language.

## Alternatives

BASE is the choice when you want open-access academic literature. For general websites, a custom engine such as
[Google Programmable Search](/en/tools/google-custom-search/) lets you limit searches to the sites you pick.
