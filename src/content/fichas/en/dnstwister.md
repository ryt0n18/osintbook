---
titulo: "dnstwister"
descripcion: "Generates variants of your domain (swapped letters, hyphens, other domain endings) and checks which are registered, to spot impersonation of your brand."
actualizada: 2026-12-12
---

## What it is and what it's for

dnstwister takes a domain and generates its variants: one-letter changes, missing or doubled letters, hyphens, other
top-level domains and look-alike combinations. It then reports which of those variants are registered, since a
registered lookalike can be used to impersonate your brand.

It is a clear defensive case: watching whether someone has registered a domain that imitates yours to deceive your
customers or to exploit typos. What you check is whether a variant points to a site that resembles yours, or whether
it has mail servers set up.

The dnstwister.report site offers a free check and paid plans for continuous monitoring. The project's original code
is open, but the current website is a separate service built on a fork of that code from 2019.

## Installation

There is nothing to install to use the service: open [dnstwister.report](https://dnstwister.report/), type your domain
into the check form and run it. The original code is in the project repository, which can run locally with Python,
but that route was not tested for this sheet.

## Practical example

Scenario: you want to check whether lookalikes of your organisation are registered. We use `example.com`, a domain
reserved for examples.

1. Open the dnstwister.report home page.
2. Type `example.com` into the check form and submit it.
3. Review the list of registered variants. For each one, see which IP it points to and whether its website imitates
   yours.
4. If a variant has a mail server and you do not manage it, record it and consider reporting impersonation to the
   registrar or to the authorities in your country.

The form does not accept automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- A browser is all you need. The free check may limit how many variants it reviews.
- Continuous monitoring, alerts and other features require a paid plan.
- A registered variant proves nothing by itself: many belong to third parties with no link to you.
- The original repository is marked as unmaintained: its last change dates from March 2025.

## Common errors

- **The check shows no results** → make sure you entered only the domain, without `https://` or slashes, and that it is
  spelled correctly.
- **Many irrelevant variants appear** → the service covers every possible combination. Focus on the ones with mail
  servers or an active website.
- **A variant appears as registered and later stops being so** → registrations change. Repeat the check periodically if
  you monitor your brand.

## Alternatives

dnstwist is the open-source tool doing the same job from the terminal, and it shows which algorithm generated each
variant. To check for certificates issued to similar names, crt.sh is the natural complement. urlscan.io analyses the
website of a variant without you having to visit it.
