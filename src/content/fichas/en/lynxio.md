---
titulo: "Lynxio OSINT"
descripcion: "Paid investigation platform for identities, emails, phone numbers and companies, with access on request. Use it to review your own exposure. High risk."
actualizada: 2026-12-12
---

## What it is and what it is for

Lynxio is an online investigation platform for fraud, investigation and compliance teams. Its automated agent follows
leads and writes a report that gives a verdict first and, for each finding, the source it came from. It also has a
photo analysis tool, PixTrace, which assesses whether an image looks authentic and where it may have been taken.

According to its site, it searches **online identities** (emails, usernames, phone numbers and linked accounts),
**data breaches**, **companies and domains** in official registries, **blockchain activity**, and images.

The legitimate use the platform itself describes is investigating fraud or meeting due-diligence duties. For a person
or a small organisation, the most useful use is **checking your own exposure**: which emails, phone numbers or leaks
are tied to your organisation.

## Installation

Nothing to install. It is used in the browser at [lynxio.io](https://lynxio.io/). Access is **on request**: according to
the site, you go through a verification step and a trial before you get a quote.

## Worked example

Goal: find out which of your organisation's data appears in known leaks. We use `ejemplo.test`, a reserved domain.

1. Request access from the site and complete the verification they ask for.
2. With trial access active, enter your organisation's domain (`ejemplo.test` in the example).
3. Review the report: which emails appear, in which leaks, and with which source. For each one, decide whether
   passwords must change or affected people should be told.
4. Save the report with its date. If you repeat the search later, you can compare the two.

**No output is shown:** access requires a request and payment, and we used no real data.

## Requirements and limits

- **Paid**, with access **on request**. The site does not publish prices; it gives them after the trial.
- There is no public repository or technical documentation. The footer says "open-source", but it links no code, so we could not verify that claim.
- The site says it uses only public and lawful sources and asks for a legitimate reason to use it. That does not stop the
  results from containing third-party personal data.
- Reports can include emails, phone numbers and profiles of other people. If you keep them, you are processing personal data.
- **High risk.** What it shows can be sensitive. Do not use it to locate people outside your organisation, or to harass anyone.

## Common errors

- **You cannot get access** → access is granted after the request process. Ask their team directly.
- **A result is not yours** → it may be a namesake or a coincidence. Check the source before acting.
- **The report contains something that affects you** → the site offers a way to request removal of results. Use it before
  contacting third parties.

## Alternatives

To check leaks for your emails without paying, use Have I Been Pwned. If you need to link data in a graph, Maltego is the usual reference.
