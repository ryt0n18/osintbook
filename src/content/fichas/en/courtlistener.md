---
titulo: "CourtListener"
descripcion: "Free search engine for US court opinions and federal case files, with alerts and an API. Run by the non-profit Free Law Project."
actualizada: 2026-12-12
---

## What it is and what it's for

CourtListener is a free legal search engine run by the non-profit Free Law Project. It brings together opinions from US federal and state courts and, through its RECAP archive, documents from federal court case files that users have uploaded. It also has an alert system that tells you when new results appear.

In an investigation it helps you find lawsuits and rulings, follow whether something new appears about a company or an issue, and run repeatable searches from a program through its API. The Harvard library states that it includes all the cases of the [Caselaw Access Project](https://case.law), so CourtListener is the successor to that archive.

Case files contain personal data about the people involved. Keep that in mind before you store or share what you find.

## Installation

There is nothing to install to use the website, at [courtlistener.com](https://www.courtlistener.com). For programmatic access, the API needs a **token** from your profile. Creating the account and generating the token are steps you take yourself; this page does not do them for you.

With the token, the official documentation says the authentication header carries the word `Token`, a space and the key. An example query to the search endpoint, with a placeholder instead of a real key:

```bash
curl -H "Authorization: Token TU_TOKEN" "https://www.courtlistener.com/api/rest/v4/search/?q=%22Example%20Logistics%22"
```

This page has no output for that query: it has not been run with a real token. The paths and the header are the ones in the API documentation.

## Practical example

Suppose you want to follow whether new lawsuits appear against a fictional company, "Example Logistics LLC":

1. On the website, search for the name in quotation marks to match the exact phrase, and choose whether you want opinions (rulings) or case files.
2. Review the results and, if they are useful, create an alert on the same search to receive new cases.
3. If you need to repeat the search every week, do it through the API with your token, following the documentation so you stay within the request limits.

Use alerts to follow companies or subjects, not to watch a specific person.

## Requirements and limitations

- Web search needs no account. API access does, with a personal token.
- The API documentation sets request limits per minute, per hour and per day for users with a token. Check the current figures in the documentation before designing an automated process.
- Case-file documents (RECAP) depend on what other users have uploaded: part of a file may be missing, or a document may not be there at all.
- It covers US courts. For the official text of a federal case file, the source is [PACER](https://pacer.uscourts.gov).
- It contains personal data about parties and witnesses. Use it to investigate the public side of a case, not to harass anyone.

## Common errors

- **The API returns 401** → the token is missing or mistyped, or the header does not start with the word `Token`.
- **The API returns 429** → you have exceeded the request limit. Wait for the next period and slow down.
- **A case-file document is missing** → the RECAP archive only holds what someone uploaded. Check the official file in PACER if you need the complete version.
- **Too many results** → narrow the search with quotation marks, a court or a date range.

## Alternatives

[PACER](https://pacer.uscourts.gov) is the official source for federal case files, although it charges per page. The [Caselaw Access Project](https://case.law) holds older, free court decisions, but its search is being retired: for most queries, CourtListener is the starting point.
