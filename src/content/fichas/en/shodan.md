---
titulo: "Shodan"
descripcion: "Search engine for internet-connected devices and services: which ports an IP has open, what software it exposes and which version."
actualizada: 2026-12-12
---

## What it is and what it's for

Shodan is a **search engine for internet-connected devices**. Google crawls web pages; Shodan crawls IP addresses,
connects to their services (web, mail, databases, cameras, industrial systems…) and stores what each one answers.
That answer is called a **banner**: a short greeting that often includes the software, its version or the server's
name.

In an investigation it helps you:

- See which **open ports** and services an IP has without connecting to it yourself.
- Map an organisation's **exposed surface**: which of its machines answer from the internet.
- Find hosts running a **specific product or version**, for instance to measure how many are still unpatched after
  a vulnerability.
- Track recurring infrastructure, such as malware command-and-control servers.

It's a commercial service. You can use it on the website, through its API (the interface for programs) and with an
official, open-source command-line tool installed with Python.

## Installation

The website needs no installation: go to [shodan.io](https://www.shodan.io). To get much out of it you'll need an
account, since many searches and the API require one.

The command-line tool installs with `pip`, Python's package installer. Then set it up with the API key shown in
your account:

```bash
shodan init YOUR_API_KEY
```

There is also an official Chrome extension that shows what Shodan knows about the site you're visiting.

## Practical example

Shodan offers a free, keyless service called **InternetDB** that returns a quick summary of an IP: open ports,
detected software and known vulnerabilities. We tried it with `1.1.1.1`, Cloudflare's public DNS resolver (we use
a real IP from a large company because documentation IPs never show up in Shodan):

```bash
curl -s https://internetdb.shodan.io/1.1.1.1 | jq '{ip, ports, cpes, vulns}'
```

Result:

```json
{
  "ip": "1.1.1.1",
  "ports": [53, 80, 443, 2082, 2087, 2095, 2096, 8880],
  "cpes": ["cpe:/a:cloudflare:cloudflare"],
  "vulns": []
}
```

- `ports`: the ports that answered. 53 is DNS; 80 and 443 are web.
- `cpes`: standard identifiers for the detected software.
- `vulns`: known vulnerabilities (CVEs) tied to that software. None here.

With an account and key, the command-line tool gives the full picture of an IP with `shodan host 1.1.1.1`, and the
website supports **filters** in `filter:value` form, such as `port:22` or `country:ES`, which you can combine. Note
that from the command line or the API, using a filter or asking for the second page of results spends **query
credits**, which reset every month.

## Requirements and limitations

- Many features need a free account. The **membership** is a one-off payment that upgrades the account for life;
  higher-volume API access is a monthly subscription.
- Students, professors and university IT staff get the upgrade for free when they sign up with their academic
  email.
- What you see is what Shodan found **the last time** it visited that IP, so it may be out of date.
- Seeing an exposed service doesn't give you permission to access it. Use it to research, not to get into other
  people's systems.
- The command-line tool needs Python.

## Common errors

- **`error: externally-managed-environment` when installing** → recent Linux distributions block installing Python
  packages system-wide. Use a virtual environment (`python3 -m venv`) or `pipx install shodan`.
- **`ModuleNotFoundError: No module named 'pkg_resources'` when running `shodan`** → version 1.31.0 still relies on
  a module that new `setuptools` releases no longer ship. In the same environment, run
  `pip install "setuptools<81"` (tested with Python 3.14); with `pipx`, use `pipx inject shodan "setuptools<81"`.
- **`shodan: command not found`** → close and reopen the terminal; if it persists, pip's folder isn't on your
  `PATH`.
- **A filtered search fails with a credits error** → filters use query credits. Check what you have left with
  `shodan info`.

## Alternatives

Shodan is the best-known search engine of its kind and has the most tutorials, which makes it a good starting
point. Other infrastructure search engines have different indexes and prices; for serious work, compare several,
because each one sees different parts of the internet. If you're after an organisation's subdomains, start with
certificates on crt.sh and then use Shodan to see what runs on those machines.
