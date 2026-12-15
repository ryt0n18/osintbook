---
titulo: "Robtex"
descripcion: "Free lookup of DNS, IP, WHOIS and reputation for domains and IP addresses, with a history of DNS records. Useful for seeing the network a domain sits on."
actualizada: 2026-12-12
---

## What it is and what it's for

Robtex is a web service that shows how domains, name servers, IP addresses and networks relate to each other. For a
domain it shows its DNS records, the mail and name servers it uses, the IPs it points to and which other domains share
those IPs. For an IP, it shows which names use it and which network it belongs to.

It helps you understand a domain's infrastructure at a glance: whether your website and your mail live with the same
provider, whether a name server is the one you expect, or whether an IP hosts many unrelated domains. Robtex also keeps
a history of DNS observations, so you can see how a setup changed over time.

Basic use is free and needs no account. The site also offers an API and an MCP server for programs, under its own terms.

## Installation

There is nothing to install. Open [robtex.com](https://www.robtex.com/), type the domain or IP into the search and review
the sections on the page: DNS, IP, WHOIS and reputation. For automated queries, the API documentation is on the site.

## Practical example

Scenario: you want to check which network and name servers your domain uses. We use `example.com`, reserved for
examples.

1. Open the lookup for `example.com` at `https://www.robtex.com/dns-lookup/example.com`.
2. Review the DNS records shown: name servers (NS), mail (MX) and the associated IPs.
3. Click one of the IPs to see the network it belongs to and which other domains use it.
4. Check the WHOIS section if you need the registration date or the registrar.

No text output is included: the page is visual and changes over time. What you compare is whether the mail and name
servers are the ones you expect.

## Requirements and limitations

- A browser is all you need. Basic lookups need no account.
- It shows what it has seen for each domain. A domain with little visibility may have little data.
- IPs shared by many domains (shared hosting, for example) do not mean those domains are related.
- WHOIS data may be hidden for privacy reasons.

## Common errors

- **Many domains appear next to an IP you don't recognise** → this is normal on shared hosting. Look at the name server
  and the network provider, not only the list.
- **The WHOIS section is empty** → the registration is protected by privacy, or the domain is very recent.
- **An old DNS record still shows up** → the history keeps past observations. Compare it with the current DNS before
  assuming a change has happened.

## Alternatives

DNSdumpster gives a similar view of subdomains and DNS records, with a network map. Domain Dossier brings WHOIS and DNS
together in one form. To check the same IP in a search engine for exposed services, Shodan is the usual alternative.
