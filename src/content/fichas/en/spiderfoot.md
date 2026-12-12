---
titulo: "SpiderFoot"
descripcion: "Automates OSINT collection: give it a domain, IP, email or username and 200+ modules look for related data. Open source, with a local web UI."
actualizada: 2026-12-12
---

## What it is and what it's for

SpiderFoot **automates OSINT lookups**. You give it a target (a domain, an IP, an email address, a username…) and it
runs more than 200 **modules** at once, each querying a different source (DNS, certificates, search engines,
blocklists, API-based services…). Whatever one module finds is passed on to the others, so a domain leads to its
subdomains, those lead to their IPs, and so on.

In an investigation it helps you:

- Draw a **first map** of a domain's or organisation's internet footprint.
- Gather in one place data that would otherwise mean visiting dozens of websites by hand.
- Leave a scan running and review the results later, filtered by data type.

It's free software (MIT licence) and runs as a **web interface on your own machine** or from the command line. Note
that the open-source version **hasn't been updated since 2023** (the latest release is 4.0, from 2022), and the
project's old website now redirects to the company that bought the commercial version.

## Installation

You need Python and `git`. The official README offers two routes: download the packaged 4.0 release, or clone the
repository's main branch. **Only the second worked in our test**, and only with **Python 3.11**:

- The packaged 4.0 release fails to install its dependencies because it requires an old PyYAML that no longer
  builds.
- On Python 3.13 or 3.14, `lxml` fails, because the version it asks for has no prebuilt packages.

The cleanest way is to create a virtual environment with Python 3.11, clone the repository and install the
dependencies inside it (the commands are listed on this page). The last command starts the web interface at
`http://127.0.0.1:5001`: open it in your browser.

Tested on Linux with Python 3.11.17 and the main branch (SpiderFoot 4.0.0).

## Practical example

We run a small, **passive** scan of `example.com` from the command line with just two modules: DNS resolution
(`sfp_dnsresolve`) and crt.sh certificates (`sfp_crt`):

```bash
python3 ./sf.py -s example.com -m sfp_dnsresolve,sfp_crt -q -o tab
```

Trimmed output from our test:

```text
Source           Type                          Data
sfp_dnsresolve   IP Address                    172.66.147.243
sfp_dnsresolve   IP Address                    104.20.23.154
sfp_dnsresolve   Internet Name                 www.example.com
sfp_dnsresolve   Internet Name - Unresolved    dev.example.com
sfp_dnsresolve   Internet Name - Unresolved    support.example.com
sfp_crt          SSL Certificate - Raw Data    Subject: CN=example.com …
```

- `Source` is the module that found the item and `Type` is what kind of data it is.
- **"Unresolved"** names appear in certificates but don't resolve in DNS today: they existed or are reserved, but
  don't answer.
- In the web interface you'd do the same with **New Scan**: type the target and pick modules by use case (for
  instance, passive only, which never touches the target's servers).

## Requirements and limitations

- Python (3.11 in our test) and some patience with dependencies.
- **Unmaintained since 2023**: some modules rely on services that have changed or shut down, and may fail or return
  nothing.
- Many modules need an **API key** for the service they query; without keys, results are thinner.
- **Active** modules (port scans, requests to the target's website) do contact the target. Stick to passive ones if
  you don't want to leave traces.
- A full scan can take hours and produce thousands of results: start with a few modules.

## Common errors

- **`Error: Please make sure the libxml2 and libxslt development packages are installed`** → you're on Python 3.13
  or later and `lxml` is trying to build from source. Use Python 3.11 or install those development libraries on your
  system.
- **`AttributeError: 'build_ext' object has no attribute 'cython_sources'`** when installing 4.0 → that's the old
  PyYAML the release pins. Clone the main branch instead, which requires a modern PyYAML.
- **`error: externally-managed-environment`** on `pip3 install` → your Linux won't let you install packages
  system-wide. Create a virtual environment first (`python3.11 -m venv`).
- **A module returns nothing** → it's missing its API key or the service has changed. Check it under **Settings**.

## Alternatives

SpiderFoot is still handy for firing off many lookups at once for free, but bear in mind it's unmaintained. If you
want a maintained program with relationship graphs, Maltego does similar work with a limited free plan. For specific
jobs, dedicated tools such as crt.sh (subdomains) or Shodan (ports and services) usually give more reliable results.
