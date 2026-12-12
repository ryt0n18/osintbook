---
titulo: "judyrecords: U.S. court case search"
descripcion: "Search engine for U.S. court cases with hundreds of millions of records. Useful for litigation research; mind the data about third parties."
actualizada: 2026-12-12
---

## What it is and what it's for

judyrecords is a search engine for U.S. court cases. It presents itself as an index of more than 700 million cases from
courts across the country. You can search by party name, case type, court or text, using operators such as quotes,
AND, OR, NOT and word proximity.

It helps with litigation research, following case law on a topic, or confirming that a public lawsuit exists. Lawyers,
journalists and investigators use it as a starting point and then go to the official court file.

The risk lies in names. Cases include plaintiffs, defendants, victims and witnesses, and appearing in a case does not
mean someone is guilty of anything. The site itself warns that a result does not mean the record belongs to the person
you searched for. It is not a background report either: do not use it to decide on employment, credit, insurance or
housing.

## Installation

There is nothing to install. Go to judyrecords.com and type your search. The /info page explains the operators and
syntax. The site also offers an API, described in its own documentation.

## Practical example

A defensive use is checking whether your company appears as a party in any case. We use a fictitious name:

1. Search for the exact name in quotes: `"Ejemplo Consulting LLC"`.
2. Narrow it with an exclusion, for example `"Ejemplo Consulting LLC" AND contract -patent`.
3. Review the case type, court and date of each result.
4. If a case affects you, check the file at the relevant court, not only on the aggregator.

## Requirements and limitations

- Only U.S. cases. Not every court publishes online, and some only allow in-person access.
- Data can be incomplete or out of date. A result is not the official court file.
- It does not replace court records and is not a background check.
- The site is in English.

## Common errors

- **Too many results** → use quotes, dates or the case type. Common names generate a lot of noise.
- **A case seems to belong to someone else** → compare details (city, date, case number) with the official file.
- **A case you know exists does not appear** → absence does not prove a case does not exist. It may not be digitized.

## Alternatives

PACER is the official federal system for case access, and CourtListener is another case file search. For case law,
the Caselaw Access Project. For any specific case, the valid source is always the court file itself.
