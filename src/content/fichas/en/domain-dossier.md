---
titulo: "Domain Dossier"
descripcion: "Web lookup of WHOIS, DNS and traceroute for a domain or IP, from CentralOps.net. Useful for reviewing the registration and setup of your own domain."
actualizada: 2026-12-12
---

## What it is and what it's for

Domain Dossier is a CentralOps.net page that brings three lookups for a domain or IP address into one form: the
domain's WHOIS (who registered it, through which registrar and on what dates), the WHOIS of the network an IP belongs
to, and the published DNS records. It also offers a traceroute and a service scan.

It gives you the basic profile of a domain at a glance: registration and expiry dates, registrar, name servers and DNS
records. For your own domain, it is a quick way to confirm the registration data is correct and that it will not expire
unnoticed.

The service is free for occasional use, but anonymous users get a query allowance. Paid accounts remove that limit.

## Installation

There is nothing to install. Open the [Domain Dossier page](https://centralops.net/co/DomainDossier.aspx), type the
domain or IP, tick the lookups you need (usually WHOIS and DNS) and submit the form.

## Practical example

Scenario: you want to check when your organisation's domain expires and which name servers it uses. We use
`example.com`, reserved for examples.

1. In the form, type `example.com`.
2. Tick the domain WHOIS and DNS lookups.
3. Submit the form and check the expiry date and registrar in the WHOIS block.
4. Review the NS and MX records in the DNS block. If you don't recognise a server, look it up in another tool before
   drawing conclusions.

The service limits anonymous queries, so no output is shown here; these are the steps.

## Requirements and limitations

- A browser is all you need. Frequent use runs through the anonymous allowance quickly; a paid account removes it.
- Many WHOIS records are hidden for privacy. Missing contact details prove nothing on
  their own.
- The information reflects the moment of the query; WHOIS can take time to update after a change.
- It does not run batch queries. For that, paid APIs exist.

## Common errors

- **A notice says no service units remain** → you have used up the anonymous allowance. Wait for it to renew or use
  another tool for the same lookup.
- **The WHOIS is empty or redacted** → the registration is protected by privacy. Check the registrar and the expiry
  date, which usually stay visible.
- **No DNS records appear** → the domain may have no published zone, or it may be misspelled. Check the spelling before
  assuming it is unconfigured.

## Alternatives

Robtex combines WHOIS, DNS and reputation for a domain with more network detail, and it is free for basic lookups.
ViewDNS has a separate utility for each query. For inspecting DNS with more control from the terminal, DNSRecon is the
natural choice.
