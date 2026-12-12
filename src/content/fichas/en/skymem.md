---
titulo: "Skymem"
descripcion: "Email database built from public web pages, searchable by domain and paid per address. Use it to see your own exposure. High risk."
actualizada: 2026-12-12
---

## What it is and what it is for

Skymem is a web service that stores **email addresses collected from public pages and profiles**. You query it by
domain (for example `company.com`) and it returns the addresses it has linked to that domain. According to its own
site, it also lets you search by first and last name, which is the riskiest use.

Its legitimate and useful use is **defensive**: checking which of your organisation's addresses circulate online.
That helps you spot mailboxes that should not be visible, or that attackers could use for phishing.

## Installation

Nothing to install. Use it at [skymem.info](https://www.skymem.info/) in the browser. According to the site, addresses
are charged per unit, and large lists are bought through a web shop that delivers a zip file.

## Worked example

Goal: review the exposure of your own domain. We use `ejemplo.test`, a reserved domain, so no real data is touched.

1. Open the domain search on Skymem.
2. Enter `ejemplo.test` and run the search.
3. Review which addresses appear. If you see generic mailboxes such as `info@` or `support@`, consider hiding them on the
   company website.
4. If an address that should not be public shows up, ask for its removal through the site's contact form. The site has
   privacy and contact pages you can read first.

**No output is shown:** we did not query the service with real data and did not pay for any address.

## Requirements and limits

- **Paid per address**. According to the site, the price drops as volume rises. We could not confirm the exact
  conditions of each plan.
- The data comes from **automated collection** of pages and profiles. It is not guaranteed to be correct or current.
- On removal, the site links privacy, spam and DMCA policies but does not explain the steps. Check with the site
  itself before sending a request.
- **High risk.** Email addresses are personal data. Do not search for people outside your organisation, and do not keep
  or sell results without a legitimate reason.

## Common errors

- **Your domain does not appear** → your organisation may have no public addresses on the web. That is a good sign,
  but it does not rule out other sources.
- **Addresses you no longer use** → the data is historical. Compare the dates with your own pages.
- **You want many results for free** → the service charges per address. The sheet cannot describe a complete free route.

## Alternatives

For the same kind of domain search, Hunter has a limited free plan and a documented API. Skymem charges per unit.
Choose based on whether you need a one-off search or a large volume with usage control.
