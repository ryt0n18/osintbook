---
titulo: "ViewDNS.info"
descripcion: "Web toolbox for DNS records, IP history, WHOIS and HTTP headers of a domain, with nothing to install. Handy for checking your own infrastructure."
actualizada: 2026-12-12
---

## What it is and what it's for

ViewDNS.info is a website with dozens of small utilities for looking into domains and IP addresses. Each one has its
own page: check a domain's DNS records, see which domains have pointed to an IP in the past, read the headers a web
server returns, check whether a DNS change has spread, or look up WHOIS data.

It is meant for one-off lookups. When you want a quick view of how a domain is set up (mail servers, name servers,
the IPs it uses), each piece of data comes from a different page, and you don't need to write any code. The typical
defensive use is checking your own domain: which IP does it point to, what history does it have, which headers do
you expose?

It is an online service. The basic use is free, and it also has paid plans and an API for automating queries.

## Installation

There is nothing to install. Go to [viewdns.info](https://viewdns.info/), pick the utility from the menu and type the
domain or IP. If you need automated queries from a program, the API is documented on the official site (API section);
it requires a key.

## Practical example

Scenario: you want to know which IP your domain used in the past, for example to confirm that an old service no
longer points to a server you control. We use `example.com`, a domain reserved for examples.

1. Open the IP history utility from the site menu.
2. Type `example.com` in the field and submit the form.
3. Review the list of IPs and their approximate dates.
4. Compare the current IP with the one your organisation has on record. If an unknown IP appears, look it up in
   another tool such as Robtex before drawing conclusions.

The service blocks automated queries, so no output is shown here; these are the steps.

## Requirements and limitations

- A browser is all you need. Heavy or automated use requires the API and, depending on the plan, a key.
- The data is what the service has collected. A new or little-known domain may return few results.
- It cannot see your internal network or servers without a public name.
- WHOIS data may be hidden for privacy reasons, so missing data proves nothing on its own.

## Common errors

- **A verification page appears instead of the result** → the service asks you to prove you are a person. Wait a
  while, use your usual browser and avoid repeating queries in quick succession.
- **The IP list is empty** → the domain has no recorded history. Try the IP in the IP utility and compare with other
  sources.
- **The domain disappears when you switch pages** → type it again in each utility; every one is a separate form.

## Alternatives

For similar lookups with more network views, Robtex is the natural choice. If you need the domain owner and contact
records, Domain Dossier brings WHOIS and DNS together on one page. ViewDNS is most useful when you want one specific
quick utility.
