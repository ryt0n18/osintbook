---
titulo: "Caselaw Access Project"
descripcion: "Free archive of US court decisions, digitised by Harvard Law School's library. Search and API are being retired; the bulk data stays available."
actualizada: 2026-12-12
---

## What it is and what it's for

The Caselaw Access Project is a project of the Innovation Lab at Harvard Law School's library. It digitised printed volumes of US case law, from state and federal courts, and makes them available to the public at no cost. The library describes more than six and a half million decisions.

In an investigation it helps you find court decisions. If a news story mentions a lawsuit, you can look up the ruling to see what the court decided and how it reasoned. It is also useful to check whether a person, company or issue appears in older court decisions from a particular state.

It is an archive of decisions, not a register of ongoing proceedings. For active federal court files, the official source is [PACER](https://pacer.uscourts.gov).

## Installation

There is nothing to install. The website is at [case.law](https://case.law) and needs no account. To work with many cases at once, the project publishes the raw data at [static.case.law](https://static.case.law/) for download.

The code used to load the data is in a GitHub repository that has been archived since 2024. You do not need it to search.

## Practical example

Imagine a news story mentions a lawsuit against a fictional company, "Example Logistics LLC", and you want to see whether earlier rulings dealt with the same kind of dispute in the same state:

1. Open case.law and use the website's search with the company's name in quotation marks, to look for the exact phrase.
2. If the website offers filters, narrow the results by jurisdiction (the state or the federal court) and by date.
3. Open each decision and note the court, the date and the citation (the reference of the type "123 F.3d 456").
4. If a decision is relevant, cite it by its citation, not by the name used in the news story.

This page has no output: the example uses a fictional company.

## Requirements and limitations

- Free, with no account.
- The decisions are digitised from printed volumes. Use them to find a ruling, and check it against the court's official version or the published report before citing it in a legal document.
- In 2024 the library announced that its search and API are being retired, because its cases are now in CourtListener. The API and search may stop working without notice.
- The repository holding the code is archived; its last change was in September 2024.

## Common errors

- **The search does not return what you expect** → according to the library's 2024 announcement, the website's search is being retired. Try [CourtListener](https://www.courtlistener.com), which includes this archive's decisions.
- **The API stops responding** → the library announced its retirement. For ongoing use, work from the raw data or from CourtListener.
- **You cannot find a decision by the parties' names** → search by citation or by words from the subject matter. Party names are spelled differently across editions.

## Alternatives

[CourtListener](https://www.courtlistener.com) is the natural successor: the same library states that it includes all of the project's cases, and it has its own search and API. For active federal files and case documents, [PACER](https://pacer.uscourts.gov) is the official source, although it charges fees.
