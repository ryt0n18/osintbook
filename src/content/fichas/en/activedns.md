---
titulo: "ActiveDNS"
descripcion: "Web search for DNS data: subdomains of a domain, reverse IP lookup and autonomous system (ASN) queries. Presented as a free service."
actualizada: 2026-12-15
---

## What it is and what it is for

ActiveDNS is a web search engine for DNS information. Given a domain, it lists the subdomains registered under
it. It also runs reverse lookups: start from an IP address and see which domains point to it. And it answers
queries by ASN, the number that identifies a network or an internet provider.

In an investigation it helps you picture an organisation's infrastructure: which services it runs, which
networks host them and which other domains share a server. It is a starting point; check each fact at its
source afterwards.

## Installation

There is nothing to install. Use it in the browser at its official site, [activedns.net](https://activedns.net).
Type the domain, IP or ASN into the search box on the home page and review the results.

## Practical example

We search a reserved domain, `example.com`, as if it belonged to an organisation:

1. In the search box, type `example.com` and search.
2. Review the subdomains listed, for example `www.example.com` or `mail.example.com`.
3. For a documentation IP such as `192.0.2.10`, the reverse search shows the domains that reference it, if any.

The data is what ActiveDNS has indexed. A subdomain that does not appear may still exist.

## Requirements and limitations

- A browser. The site presents the service as free. The conditions of use are the ones the site itself states.
- Results depend on its sources and on when they were indexed, so they can be out of date.
- A subdomain that does not appear may exist anyway, and one that appears may have been unused for a long time.
- Bulk or automated searches may be limited; check the site's terms of use.
- The data is public, but using it about third parties should have a legitimate purpose, such as auditing your
  own domains.

## Common errors

- **A subdomain you know exists is missing.** The index does not have it. Check the DNS record directly with a
  tool such as `dig`.
- **The results look old.** The indexing date matters. Confirm the fact with the live service.
- **An IP returns unexpected domains.** Shared servers host many unrelated domains. Do not read that as a link
  without checking.

## Alternatives

To check one DNS record directly, `dig` or `nslookup` query DNS without going through a search engine. For
automated subdomain discovery, command-line enumeration tools are the usual alternative.
