---
titulo: "Who.is"
descripcion: "Domain lookup: who registered it, through which registrar, when it expires and which DNS servers it uses. Basic lookups need no account."
actualizada: 2026-12-12
---

## What it is and what it is for

Who.is is a website that looks up registration data for a domain name or an IP address. It uses the WHOIS and RDAP
protocols, which are the ones that hold public domain registration records, and adds DNS lookups and a history of
changes.

In an investigation it helps to:

- See which **registrar** a domain was registered through and when it was created, updated and due to expire.
- Find the **DNS servers** that serve it, which can point to the hosting provider.
- Compare the current record with its history: changes of registrar or name servers.

Basic lookups are free. The service also sells paid reports, extended history and alerts about newly registered
domains similar to one you care about.

## Installation

Nothing to install: open [who.is](https://who.is/), type the domain and search. For automated queries, the site
offers an API with a free plan, which you set up from your account.

## Practical example

You want to know who runs a domain that appears in an advert. We use `example.com`, the domain reserved for
examples, and look it up on Who.is. Summary of the lookup:

```text
Domain: example.com
Registrar: RESERVED-Internet Assigned Numbers Authority
Created: August 14, 1995
Expires: August 13, 2027
Nameservers: elliott.ns.cloudflare.com, hera.ns.cloudflare.com
Status: clientDeleteProhibited, clientTransferProhibited, clientUpdateProhibited
```

What each field tells you:

- The **registrar** and the dates show when the domain was created and when the registration expires. A very new
  domain, one that expires soon or one that changed recently deserves more checks.
- The **name servers** show the DNS provider. Here they belong to Cloudflare.
- The **statuses** (such as `clientTransferProhibited`) are locks that stop changes without the registrar's
  approval.

If the owner appears as "REDACTED FOR PRIVACY" or similar, the contact details are hidden by a privacy service.
In that case the history and the DNS records often give more clues than the registration record.

## Requirements and limitations

- Basic lookups do not ask for an account. Premium reports, extended history queries and the API are paid or have
  limits on the free plan.
- The registrant's contact details may be hidden or belong to a privacy service.
- The record shows what the registrar published. It does not prove who actually uses the domain.
- History depends on what the service has stored, and its dates may be incomplete.

## Common errors

- **"Redacted for privacy" instead of the owner** → the domain uses a privacy service. Check the history or the DNS
  servers and cross-check with other sources.
- **The domain does not show as registered** → it may be free, expired or misspelled. Check the spelling and the
  extension (`.com`, `.es`…).
- **Data that does not match the website you see** → the registration and the site can be run by different people
  or companies. Note the date of each lookup.
- **An IP lookup returns a block of addresses, not one machine** → IP addresses are managed by a provider, not by
  the domain owner. This is expected.

## Alternatives

DNSdumpster maps the DNS records of a domain, which complements the registration record. For certificates and
subdomains, crt.sh is more useful than the domain registration.
