---
titulo: "Netlas"
descripcion: "Internet search engine for services, certificates and WHOIS data of IPs and domains, to see what your organisation exposes. Needs an account."
actualizada: 2026-12-12
---

## What it is and what it's for

Netlas is an internet data search engine: it scans IP addresses and stores the services answering on each port, TLS
certificates, DNS records and WHOIS data for domains and IPs. With it you can search, for example, for every server
running a particular software version, or every certificate mentioning a name.

Its defensive use is as an exposure inventory: checking that your organisation has no visible services it should not,
and that its certificates and domains are under control. It is similar to Shodan in concept, with its own index and
query language.

It is an account-based service. The free plan allows a limited number of requests per day, and paid plans raise that
limit.

## Installation

To use the web you only need an account on [netlas.io](https://netlas.io/) (you create that yourself) and the API key
shown in your profile. If you prefer the terminal, the official package installs with Python:

```bash
pip install netlas
```

Then save your key with `netlas savekey` (the key is yours and should not be shared). The official SDK repository
documents the steps and commands.

## Practical example

Scenario: you want to see which visible services a domain of your organisation has. We use `example.com`, reserved for
examples. With the CLI, searching for the subdomains of a domain looks like this (SDK documentation syntax):

```bash
netlas search --datatype domain "domain:*.example.com"
```

1. Sign in to the website and search the domain in the domain WHOIS or DNS section.
2. Review the DNS records and associated certificates. A certificate naming hosts you do not recognise deserves a look.
3. If the domain points to your own IPs, search those IPs and check which ports and services respond.

The service requires an account and key to answer, so no output is shown here; these are the steps.

## Requirements and limitations

- An account and an API key. The free plan has a daily request limit.
- The data is a snapshot from when it was scanned; a service that has just shut down may still appear.
- Only query assets you own or have permission to review.
- The CLI runs on Python, so you need a Python version the SDK supports.

## Common errors

- **The CLI answers no query** → check that you saved the key with `netlas savekey` or pass it with the `-a` option.
- **The daily limit runs out** → wait until the next day or review your plan. Prepare your queries before running them.
- **`pip` cannot find the package** → upgrade `pip` or use a virtual environment with a recent Python.

## Alternatives

Shodan is the best-known search engine for exposed services and the usual point of comparison. Criminal IP adds risk
ratings for IPs and domains. To walk through domains and subdomains from a DNS zone, DNSRecon is more direct.
