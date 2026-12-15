---
titulo: "FOCA"
descripcion: "Finds documents published on websites and analyses their metadata and hidden information: authors, software and internal data. Windows only, open source."
actualizada: 2026-12-12
---

## What it is and what it's for

FOCA is a tool for finding documents published on websites and analysing the metadata and hidden information they carry.
According to its repository, it works mainly with Microsoft Office, OpenOffice and PDF documents, and it also analyses
Adobe InDesign and SVG files. It can search for documents through Google, Bing and DuckDuckGo, and it can analyse files
you already have locally, including EXIF metadata in images.

Its most useful use is **defensive**: reviewing which documents your organisation publishes and what they contain before
anyone else sees them. In an audit it helps you to:

- Spot author names, software and versions that should not be public.
- Find old documents published without a review.
- Check that documents are cleaned of metadata before publication.

## Installation

There is no install command. FOCA runs only on **Windows**. Download the version you need from the
[releases page](https://github.com/ElevenPaths/FOCA/releases) of the original repository, published by ElevenPaths.

According to the README, you need:

- 64-bit Windows (versions 7, 8, 8.1 or 10, as listed in the repository).
- Microsoft .NET Framework 4.7.1.
- Microsoft Visual C++ 2010 x64 or later.
- A SQL Server 2014 instance or later. If none is found at startup, FOCA asks for a connection string.

It runs only on Windows, so no output is shown here; these are the steps.

## Practical example

You want to review the public documents of your own organisation, which in this example is `example.com`, a reserved domain.

1. Open FOCA and create a project with a clear name, for example `audit-example`, and `example.com` as the domain.
2. Start the document search. FOCA uses the search engines mentioned above and lists the files it finds.
3. Download the documents you are interested in and run them through the metadata analysis.
4. Review the author, the program used and the dates, and note which information should not be there.
5. Before publishing a new document, remove that metadata with the tools in your office suite.

## Requirements and limitations

- It is free software under the GPL-3.0 licence.
- The repository has had no activity since December 2022, and the latest release dates from 2021. It may not work well
  with recent versions of Windows or SQL Server.
- It depends on external search engines, so results change over time and between engines.
- Use it only on documents from your organisation or with permission. Analysing other people's files without
  authorisation is not a defensive use.

## Common errors

- **It asks for a SQL Server connection string** → install SQL Server or point it to an existing instance, as the README explains.
- **Dependencies are missing at startup** → install .NET Framework 4.7.1 and Visual C++ 2010 x64.
- **It finds no documents** → the search engines have not indexed the domain. Try other terms or check that the domain is correct.

## Alternatives

ExifTool analyses metadata from many formats from the command line and runs on several platforms, but it does not search
the internet for documents. For a full audit, FOCA and ExifTool complement each other: one locates the files and the
other analyses them in more detail.
