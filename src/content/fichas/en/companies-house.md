---
titulo: "Companies House"
descripcion: "Official UK company register: companies, status, registered office, officers and filed documents. Free to search, no account needed."
actualizada: 2026-12-12
---

## What it is and what it is for

Companies House is the official register of companies in the United Kingdom, published by the British government.
Limited companies and other company types are recorded there with their details and their filed accounts.

In an investigation it helps to:

- Confirm that a UK company exists, when it was incorporated and whether it is active or dissolved.
- Identify its current and former **officers** (directors and secretaries), and check disqualified directors.
- Review the **documents** it has filed, such as accounts or changes of officers or registered office.
- Follow a company's changes with email alerts, which requires creating an account.

Companies House does not check the accuracy of what companies file. What you see is what the company declared.

## Installation

Nothing to install. Open the [search service](https://find-and-update.company-information.service.gov.uk/), type
the company name or number and choose the companies or officers tab.

If you need automated queries, there is an official API. To use it you register an application and get a key,
as explained in the developer section of the site.

## Practical example

A supplier offers you a contract and says it is "Tesco PLC". You want to check that the company exists and that the
name matches the register. You search for "tesco plc" on the service. Result (from a real search, 12 December 2026):

```text
TESCO PLC
Matching previous names: TESCO STORES (HOLDINGS) PUBLIC LIMITED COMPANY
00445790 - Incorporated on 27 November 1947
```

With that information:

1. Compare the **company number** (00445790) with the one on the contract. If they differ, be suspicious.
2. Check the **status**: a dissolved company should not be signing new contracts.
3. Open the list of **officers** and check whether the signatory appears in it.
4. Review the **documents** filed if you need to see the accounts.

Tesco is a large listed company. We use it because it is a public example, not because of any investigation into it.

## Requirements and limitations

- Searching and viewing companies is free and needs no account. Following a company does.
- Pre-2003 documents that must be scanned carry a fee per document, according to the official guidance.
- Officer details may include only the month and year of birth.
- The register reflects what companies file. Errors and delays can occur, and pending filings do not appear until
  they are processed.

## Common errors

- **Too many results with the same name** → search by company number, which is unique.
- **The company shows as dissolved** → common for older companies. Its records are kept, but it can no longer
  operate as an active company.
- **A document is missing** → it may still be waiting to be processed. Check again in a few days.
- **An old name does not lead to the company** → use the search for previous and dissolved names.

## Alternatives

OpenCorporates brings company registers from many countries into one search, which helps when the company is not
British. For US companies, SEC EDGAR covers only listed companies.
