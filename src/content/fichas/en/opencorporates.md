---
titulo: "OpenCorporates"
descripcion: "Open database of companies from over 140 jurisdictions, taken from official registers: name, number, status, address and officers."
actualizada: 2026-12-12
---

## What it is and what it's for

OpenCorporates is a **public database of companies** that gathers, in one place, the data from the official company
registers of over 140 jurisdictions (countries, US states, Canadian provinces…). Instead of visiting each
country's register, you search once and see where each piece of data comes from.

For a company it usually shows the name, registration number, incorporation date, whether it's active or dissolved,
the registered address, the company type and, where the register publishes them, its **officers** (directors,
managers). You can also search by person in the officers section.

It's useful to:

- Check that a company exists, and what state it's in, before hiring or paying it.
- Follow a company's trail to its subsidiaries or to other companies with the same directors.
- Match a trading name against the official register, which is the source of truth.

It comes from investigative journalism and compliance work. You use it on the web and through an API.

## Installation

There is nothing to install: go to [opencorporates.com](https://opencorporates.com) and search by company name. The
site has a login, and some searches may ask for an account. The API always needs a key.

## Practical example

Case: you are about to hire a foreign supplier and want to confirm it exists and what state it is in. No output is
shown here (the service blocks automated requests and the API requires a key); these are the steps.

1. Go to the site and search for the company's name.
2. Open a result. Note the **registration number** and the **jurisdiction** (for example `gb` for the United
   Kingdom): those two together identify the company unambiguously.
3. Look at the **source** that the OpenCorporates record itself lists and at the date of the last update. Then open
   the linked official register and confirm the data there.
4. Move on to the officers and check whether any appear in other companies. Two identical names are not the same
   person until another source confirms it.

With an API key, a company record lives at `https://api.opencorporates.com/companies/<jurisdiction>/<number>`
and returns the same data as JSON.

## Requirements and limitations

- The data is only as good as each country's register. Some publish a lot (officers, filing history) and others
  almost nothing; there is a list of registers showing how many companies and officers each has.
- The API always needs a key. According to its pricing page, paid plans start at £2,250 a year; free at-scale
  access is for journalists, NGOs, universities and public-interest projects that apply for it.
- The data can lag behind the official register. For anything important, confirm against the original.
- **Officers** are data about natural persons, even when they come from a public register. Use them to check who you
  are dealing with in a legitimate deal or investigation, not to profile people.
- It doesn't show **beneficial owners** (who really controls the company) unless the register publishes them.

## Common errors

- **I can't find the company** → try variants of the name (with or without "Ltd", "S.L."…) or search by
  registration number and jurisdiction. Its country may not be covered.
- **Two companies with the same name** → compare the registration number and the address, not just the name.
- **The API answers "Invalid Api Token"** → the key is missing or mistyped. It comes from your account.
- **The company shows as "Active" but looks abandoned** → the status is whatever the register says. A company can
  be active without any real activity.

## Alternatives

For a specific country, the official company register is the primary source and is often free. OpenCorporates is
for hopping between many countries from one place. If you already work with Maltego, it includes a connection for
querying OpenCorporates inside your graphs.
