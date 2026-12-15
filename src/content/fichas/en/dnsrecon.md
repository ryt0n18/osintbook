---
titulo: "DNSRecon"
descripcion: "Python script for enumerating a domain's DNS records: NS, MX, SOA, TXT, SRV, zone transfers and subdomains. A good way to review your own zone."
actualizada: 2026-12-12
---

## What it is and what it's for

DNSRecon is a command-line tool that queries a domain's DNS and returns what it publishes: name servers (NS), mail
servers (MX), the SOA record, text records (TXT, where SPF and DMARC policies live), service records (SRV) and the
addresses of each name (A and AAAA). It can also test whether a name server allows a full zone transfer, a classic
misconfiguration, and search for subdomains using a word list.

It is useful for reviewing your own DNS zone: confirming that only the names you intend are published, that mail is
protected by SPF and DMARC, and that name servers refuse zone transfers. Its author has maintained it for years; the
current version is 1.7.0.

It is free software under the GPL-2.0 licence.

## Installation

DNSRecon requires Python 3.14 or later and the `uv` tool, which you install following its own documentation. With `uv`
in place, clone the official repository and sync its dependencies:

```bash
git clone https://github.com/darkoperator/dnsrecon.git
cd dnsrecon
uv sync
uv run dnsrecon -d example.com -t std
```

The package published on PyPI under the same name is an older release (0.10.1 when this sheet was written), so the
repository route is the recommended one. Debian and Kali also package it, but their versions can lag behind.

## Practical example

Scenario: you want to see what your domain's DNS publishes. We use `example.com`, reserved for examples. The test ran
on Linux with DNSRecon 1.7.0 and Python 3.14.4 on 12 December 2026. Addresses may change over time.

```bash
uv run dnsrecon -d example.com -t std
```

Output (trimmed; timestamps and DNSSEC key records removed):

```text
Starting enumeration for domain: example.com
std: Performing General Enumeration against: example.com...
DNSSEC is configured for example.com
 SOA elliott.ns.cloudflare.com 172.64.35.228
 NS hera.ns.cloudflare.com 108.162.192.162
 A example.com 104.20.23.154
 TXT example.com v=spf1 -all
 TXT _dmarc.example.com v=DMARC1;p=reject;sp=reject;adkim=s;aspf=s
Enumerating SRV Records
No SRV Records Found for example.com
Completed enumeration for domain: example.com
```

What to look at: the SPF record `v=spf1 -all` says that no server may send mail for the domain; the DMARC policy
`p=reject` says that mail failing the check is rejected. If those records were missing from your domain, you would fix
them there. To export results, add `-j output.json` or `-c output.csv`.

## Requirements and limitations

- Python 3.14 or later, and `uv` to manage the environment.
- Zone transfer and brute-force checks should only run against domains you own or have written permission to test.
  Brute force sends many queries and can trigger alerts.
- Results reflect what DNS answers at that moment; records hidden from the public do not appear.
- Shodan-related options need your own key.

## Common errors

- **`uv: command not found`** → install `uv` following its documentation and open a new terminal.
- **Python version too old** → install a compatible version and run `uv sync` again.
- **`No SRV Records Found`** → this is not a failure: your domain does not publish the common SRV records. It only
  means none were found.
- **Enumeration is slow or shows resolution failures** → the local DNS resolver may be limiting queries. Try another
  server with the `-n` option.

## Alternatives

DNSdumpster offers something similar on the web with nothing to install: subdomain lists and records for a domain.
To find lookalike domains, dnstwist focuses on that task. crt.sh finds subdomains from public certificates.
