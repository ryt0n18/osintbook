---
titulo: "ONYPHE"
descripcion: "Internet exposure search engine: ports, certificates, software and vulnerabilities for IPs and domains, queried with its own query language."
actualizada: 2026-12-12
---

## What it is and what it's for

ONYPHE is a platform that **scans the internet** and stores what each IP address and domain responds with: open
ports, services, TLS certificates, detected software and some weaknesses. It works like Shodan in concept, but it
has its own index, its own query language and products aimed mostly at organisations.

In an investigation it helps to:

- See which **exposed services** an IP or domain has, without connecting to them yourself.
- Find **TLS certificates** linked to a domain or an organisation.
- Locate systems running a particular **software version**, for example to measure how many are still unpatched.
- Cross IPs with **known vulnerabilities**, such as those on CISA's list of actively exploited flaws.

According to its website, ONYPHE offers attack surface management (ASM) products, a threat intelligence dataset
(Ctiscan) and a REST API that returns JSON. The page we checked does not describe a free plan; its products require
an account, and the API requires a key.

## Installation

There is nothing to install. You work from the browser with an account, or call the API with a key.

Queries use **OQL** (ONYPHE Query Language): `FILTER:VALUE` pairs that you can combine. For example, `protocol:rdp`
looks for RDP services. When you combine domain filters, check the OQL documentation, because similar field names
mean different things.

For automation, the documentation describes the REST API. Third-party projects also show how to call it from
PowerShell.

## Practical example

You want to know whether an example domain (`ejemplo.test`, reserved for testing) has any remote-access service
visible from the internet:

1. Sign in and open the search.
2. Run a domain query, for example `domain:ejemplo.test`. If the domain is not in the index, you get no results,
   and that is also a finding.
3. Add a protocol filter, such as `protocol:rdp`, to see whether any host answers on that service.
4. For each result, check the ports, the date of the last observation and the vulnerability tags.
5. Note the date: the index is a snapshot of the past, not the current state of the machine.

We could not run these queries because they need an account, so no output is shown here; these are the steps.

## Requirements and limitations

- Most features need an account, and the API needs a key.
- Paid plans and query quotas change; check the official website before planning heavy use.
- The data reflects what the scanner saw on its last pass. A host may have changed since then.
- Seeing an exposed service does not give you permission to access it. Use it to measure your own exposure or to
  research infrastructure, not to enter systems that are not yours.

## Common errors

- **The query returns nothing** → check the filter syntax (`FILTER:VALUE`, no spaces around the colon) and test
  first with a domain or IP you know exists.
- **The data looks old** → normal: the index is refreshed in scan passes. Check the date on each result.
- **A result points to an IP that is not the organisation's** → certificates and shared names can point to
  third-party infrastructure such as hosting providers or CDNs. Confirm before attributing it.
- **You run out of quota** → queries consume credits depending on the product; check your usage in the account.

## Alternatives

Shodan is the best-known search engine of this kind and has the most tutorials. Censys focuses heavily on
certificates and internet-wide data. Since each search engine sees different parts of the internet, cross-check
at least two for a serious case.
