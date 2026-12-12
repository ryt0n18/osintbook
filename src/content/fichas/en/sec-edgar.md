---
titulo: "SEC EDGAR"
descripcion: "US SEC public database of filings from listed companies and insiders, with search by name, ticker and full text. Free to use."
actualizada: 2026-12-12
---

## What it is and what it is for

EDGAR is the system through which the US Securities and Exchange Commission (SEC) publishes the documents that
companies and other obliged parties file with it: annual and quarterly reports, proxy statements, insider trades and
much more. Public access is free and covers more than twenty years of documents.

In an investigation it helps to:

- Find a **company profile** and its identification number at the SEC (CIK).
- Read its **annual report** (form 10-K) to see its business, risks and structure.
- Search the **full text** of all documents: a person's name, a subsidiary or a specific transaction.
- Review **trades by directors and large shareholders**, which are filed on dedicated forms.

## Installation

Nothing to install. Open [the EDGAR search](https://www.sec.gov/edgar/search/) in your browser. The SEC also offers
interfaces for programs; its access documentation is on its own website.

## Practical example

You want to see what a large listed company says about its risks. We use a large, public company as an example:

1. In the search, type the company name, for example `Apple`, and choose the companies option.
2. Open the company profile: you will see its CIK and the list of filings.
3. Filter by form type `10-K` to see the annual reports, and open the most recent one.
4. Inside the document, find the risk factors section and compare it with earlier years.
5. To look for a person across all documents, use full-text search with their name in quotes, and narrow it by date
   or form type.

This example shows no output: these are navigation steps over real documents that change with every filing.

## Requirements and limitations

- No account is needed. For filing and for programmatic use, the SEC sets its own access rules.
- Only companies and people who have an obligation to file with the SEC appear. A private company or a foreign
  company not listed in the US may not show up.
- The documents are what each party filed. The SEC does not verify their content.
- Recent filings may take some time to appear in search.

## Common errors

- **A person does not appear in the company search** → use full-text search, which looks inside the documents.
- **Too many results for a common term** → put the name in quotes and add a form type or a date range.
- **A form is not what you were looking for** → each type of filing has its own form code. Check which one matches
  what you are looking for.
- **A document looks incomplete** → filings have exhibits and can be split across several files within the same record.

## Alternatives

OpenCorporates and each country's company registers cover companies that are not listed in the US. For UK companies,
Companies House is the official source.
