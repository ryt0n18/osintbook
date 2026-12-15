---
titulo: "Aleph"
descripcion: "OCCRP's search platform for investigation documents and data. Its open-source code has been unmaintained since January 2026; hosted access needs approval."
actualizada: 2026-12-12
---

## What it is and what it is for

Aleph is a search platform for documents (PDF, Word, HTML) and structured data (CSV, spreadsheets, databases), built
by the investigative journalism organization OCCRP. It lets you search many documents at once and cross-check names
of people and companies against watchlists or other datasets.

In an investigation it helps to:

- Search for a name or a company across a document collection, including scanned PDFs thanks to OCR.
- Filter results by document type, date, country or source.
- Cross-check entities from your own data against other collections you have access to.

**Project status.** OCCRP has stopped maintaining the open-source code of Aleph: support ended on 31 December 2025,
and the organization has moved to a new platform, Aleph Pro. What we describe here follows the existing
documentation, which may not match the version you use.

## Installation

Aleph is not installed for normal use: you sign in to OCCRP's instance with an approved account. If you want your
own copy, the code is published on GitHub under the MIT licence, but its maintenance has ended. The installation
documentation for developers is at [docs.aleph.occrp.org](https://docs.aleph.occrp.org/).

## Practical example

You have a folder of documents from a fictional investigation into a company called `Ejemplo Comercial S.L.`
(an invented company), and you want to find every mention of a reference person, `Ana Ejemplo`, with the email
`ana@example.com`:

1. Type the name in quotes in the search bar at the top, to search for the exact phrase.
2. Use `+` to require another word and `-` to exclude one: `"Ana Ejemplo" +Madrid -Lisboa`.
3. In the side menu, filter by data type or by collection, and check the number of matches for each filter.
4. Open a result to see the matching text highlighted in yellow, and bookmark the relevant documents.
5. To follow the topic, create an alert from the button that appears when you type a term.

This example shows no output because it depends on having access to a collection.

## Requirements and limitations

- You need an account, and access to collections depends on the datasets assigned to you.
- The open-source software is unmaintained. Bugs and changes in OCCRP's version get no response from the code project.
- Bookmarks are stored only in the browser. To keep them, download them.
- The public documentation belongs to the earlier stage and may not match Aleph Pro.

## Common errors

- **No results at all** → try spelling variants of the name (with and without accents, abbreviations, different order).
- **Too many results** → use quotes for the exact phrase and filter by collection or data type.
- **A scanned document cannot be found** → OCR may not have processed it yet; search again later.
- **A documentation example does not work** → it probably describes the older version. Check the help available in
  your account.

## Alternatives

For companies, OpenCorporates and each country's official registers are more direct sources with verifiable data.
Maltego lets you link entities from several sources in one graph.
