---
titulo: "HackerTarget Reverse DNS Lookup"
descripcion: "Web tool and API that returns the DNS name tied to an IP (PTR record), including for address ranges or for searching domains in reverse entries."
actualizada: 2026-12-12
---

## What it is and what it is for

HackerTarget's reverse DNS lookup returns, for an IP address, the **host name** configured in its PTR record (reverse DNS: from IP to name). It also accepts a range of addresses in CIDR notation, such as `1.1.1.0/24`, or a domain name to find which reverse entries mention it.

In an investigation it shows **how the machines of a network are named**. A reverse record can reveal the provider hosting a machine or a naming pattern used by an organization. Because PTR records are set by whoever administers the IP, the result shows what that person configured, not necessarily the true identity of the machine.

It is a free web service with usage limits. Basic queries need no account.

## Installation

There is nothing to install. Use it in the browser at `https://hackertarget.com/reverse-dns-lookup/`, or from the command line with the API, queried with `curl`.

## Practical example

We want to know which name is configured for the IP `8.8.8.8`, Google's public DNS:

```bash
curl -s "https://api.hackertarget.com/reversedns/?q=8.8.8.8"
```

Result of our test (December 12, 2026):

```
8.8.8.8 dns.google
```

For comparison, we query a documentation address (`192.0.2.1`, reserved for examples) with the same command:

```bash
curl -s "https://api.hackertarget.com/reversedns/?q=192.0.2.1"
# No PTR records found
```

If you have a list of IPs, you can query them one by one through the API. Keep in mind that the free plan has a daily query cap.

## Requirements and limitations

- **Usage cap**: according to its own page, the free plan allows 50 queries per day and up to 500 results per query. Higher use requires a paid membership.
- IP ranges are limited to 254 addresses (a `/24` or smaller).
- Domain searches use a precomputed database of reverse records, so they can be out of date. For a single IP, the lookup is live.
- A reverse name does not prove who owns the domain or that the machine belongs to that organization.

## Common errors

- **"No PTR records found"** → the IP has no reverse record configured. That is common and does not mean the machine does not exist.
- **A range returns few results** → check that the range does not exceed 254 addresses; larger ranges are not accepted.

## Alternatives

DNSDumpster discovers the DNS records of a domain, including subdomain names, which is a different task from checking the name of one IP. For a broader view of a domain, combine both lookups with the certificates shown by crt.sh.
