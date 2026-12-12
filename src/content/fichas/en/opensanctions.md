---
titulo: "OpenSanctions"
descripcion: "Open database of sanctions, politically exposed persons and companies, with a web search and an API for name screening. Free for non-commercial use."
actualizada: 2026-12-12
---

## What it is and what it is for

OpenSanctions gathers sanctions lists, politically exposed persons (PEPs) and related entities from hundreds of
sources into one database. Each record shows which list it comes from and why it appears. Compliance teams,
journalists and researchers use it.

In an investigation it helps to:

- Check whether a person or company appears on any sanctions list.
- Find out whether a person holds a public office or has a link with someone who is sanctioned.
- Review an entity's history: former names, identifiers and relationships with other entities.

The code that generates the data is free software (MIT licence). The data have their own licence, CC BY-NC 4.0: free
for non-commercial use, and paid licences for companies.

## Installation

Nothing to install for the web search: open [opensanctions.org](https://www.opensanctions.org/) and use the entity
search or the screening tool. To integrate it into a program, the API is used with a key you get by registering.

## Practical example

A colleague asks you to check a possible partner, `Ana Ejemplo`, with the email `ana@example.com`, before signing an
agreement. You run a check on the website:

1. Open the screening tool and type the full name, without abbreviations.
2. Review each match: look at the date of birth, the country and the role, because namesakes are common.
3. Open the profile of the match you are interested in. You will see the source lists, the sanctions programmes and
   the related entities.
4. Note the source of each fact and the date of the check.

The API does the same from a program: the `/match` endpoint returns candidates with a score, and the `topics` field
explains why each one matched (sanction, public office `role.pep`, associate `role.rca`).

This example shows no output, because the result depends on the person checked.

## Requirements and limitations

- The web search needs no account. Commercial use requires paid licences, and the API works with paid credits.
- A result is a candidate, not a confirmation: there are namesakes and old records.
- Being a match does not mean a sanction is current. Always check the official source of the list.
- The example data are fictional. When you work with real people, keep the query to what you need.

## Common errors

- **Too many matches** → type the full name and add data such as date of birth or country to narrow it down.
- **No matches but you suspect an error** → try variants of the name, for example with the order reversed or without
  accents. An empty result does not prove that someone is clear.
- **The API returns an authentication error** → check that the key is copied correctly and still active.
- **Confusing a list entry with a PEP** → a PEP is not sanctioned. Look at the topics field to see why it appears.

## Alternatives

OFAC Sanctions List Search covers only the United States sanctions lists, without public-office holders. For
companies, OpenCorporates and each country's official registers give incorporation data and officers.
