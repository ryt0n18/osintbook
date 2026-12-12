---
titulo: "Censys"
descripcion: "Search engine for hosts, websites and certificates exposed on the internet: which services an IP or domain runs. Free plan with monthly credits."
actualizada: 2026-12-12
---

## What it is and what it's for

Censys is a **search engine for the inside of the internet**. It continuously scans public IP addresses and records
which services answer on each one (web, mail, remote access, databases…), what software and version they run and
which **TLS certificates** they present (the ones behind the `https` padlock). You can then search that data like
any search engine.

In an investigation, or when defending your own organisation, it helps you:

- See which services an IP has open without connecting to it yourself.
- Discover which machines an organisation exposes, searching by its domain or its certificates.
- Find other hosts with the same configuration or the same certificate, useful for tracking infrastructure that
  repeats itself.
- See how an IP has changed over time, thanks to its history.

It's a commercial service with a free plan. You use it on the web (the "Platform"), through its API and with an
official command-line tool called `cencli`. A browser extension looks IPs up on the fly. Its query language is
called **CenQL**.

## Installation

For the web you install nothing: create a free account on the [Censys Platform](https://platform.censys.io). The
extension's single IP lookups don't need an account.

The `cencli` terminal tool installs with Homebrew on macOS and Linux. On Windows you download the binary from the
official repository's releases page and add it to your `PATH`. Then you authenticate with your account:

```bash
censys auth login
```

Mind the name: there is an old tool, installable with `pip install censys`, from the previous version of the
service ("Legacy Search"). The documentation says to uninstall it if it clashes with `cencli`.

There is also an official Chrome extension.

## Practical example

Case: you run your organisation's website (here, `example.com`) and want to know what an attacker sees from the
outside. Censys requires an account, so no output is shown here; these are the steps.

1. Sign in to the Platform with your free account.
2. Type the domain in quotes in the search box: `"example.com"`. It is a free-text search and finds the records
   that mention it in any field, including certificates issued to that name.
3. Open each host that comes up. You'll see its ports, services and versions, operating system, approximate
   location and WHOIS data. Note anything you didn't expect to find: an admin panel, an open database.
4. Narrow it down with field-value pairs, for instance `host.location.city="Ann Arbor"`, combined with `and`, `or`
   and `not`. The available fields are listed on the data definitions page inside the Platform.
5. To repeat it from the terminal, `censys view 8.8.8.8` shows a host's record (swap the IP for one of yours) and
   `censys search` runs a search.

Every query, search or record you open spends **credits**.

## Requirements and limitations

- An account is required. The free account includes 100 credits a month that expire at month end, and each search
  or record lookup costs one credit, according to its documentation.
- With the free account you see basic protocols and services and only part of the data. The rest (more data,
  regular expressions, threat modules) needs paid or enterprise plans.
- It's a snapshot from when Censys last visited that IP: it may be out of date. Some features let you rescan.
- Seeing an exposed service gives you no permission to get in. Use it to investigate and protect, not to access
  other people's systems.

## Common errors

- **You can't find what you saw in older tutorials** → many tutorials cover the previous version (Legacy Search,
  `search.censys.io`) and its syntax. The current Platform uses CenQL and the fields differ; the documentation has
  a guide to the differences.
- **`cencli` fails to authenticate or lacks permissions** → your account needs the "API Access" role in the
  organisation you're working with.
- **A padlock appears next to a field** → that data belongs to a higher plan than yours.
- **You run out of credits mid-month** → each extra results page also spends credits. Refine the search before you
  page through it.

## Alternatives

Shodan is the best-known competitor and has more tutorials; Censys stands out for certificates, history and its
field-based query language. Each sees different things, so in a serious investigation it pays to cross-check them.
If you only want an organisation's subdomains from its certificates, crt.sh is free and needs no account.
