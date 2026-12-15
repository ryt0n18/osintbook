---
titulo: "dnsReaper"
descripcion: "Open-source tool that finds dangling subdomains a third party could take over. Use it to review domains you own or are authorised to test."
actualizada: 2026-12-15
---

## What it is and what it is for

dnsReaper is an open-source tool for finding subdomain takeovers: a subdomain whose DNS record points to a
service that no longer exists, for example a site hosted on a platform that was shut down. If nobody reclaims
that resource, someone could register it and serve content under your domain name.

Its legitimate use is reviewing **the domains of your own organisation** before someone else exploits them. It
scans a list of subdomains quickly and compares each response with known service signatures. In an
investigation, it helps you understand the infrastructure of an organisation you run or have been asked to
audit.

## Installation

The simplest way is Docker, which needs no Python or dependencies:

```bash
docker run punksecurity/dnsreaper --help
```

The official repository also runs the tool directly with Python, after installing its dependencies:

```bash
pip install -r requirements.txt
python main.py --help
```

Both come from the [official README](https://github.com/punk-security/dnsReaper#usage), which lists every mode.

## Practical example

Scanning one reserved domain, `example.com`, shows how it works:

```bash
docker run -it --rm punksecurity/dnsreaper single --domain example.com
```

The tool looks up the DNS records of each subdomain and checks whether any points to a service that appears to
be free. The result gives the subdomain, the service it points to and whether the signature matches a possible
takeover. Confirm every finding by hand before acting: false positives are common.

## Requirements and limitations

- Docker, or Python with the repository's dependencies.
- It only scans the subdomains you give it, or those you export from a file or from a DNS provider with your own
  credentials. It does not discover subdomains by itself.
- Signatures live in the repository; a new service without a signature will not show up as a finding.
- Scanning domains you neither own nor are authorised to test is not legitimate. Keep the scope to what you
  manage, or to what you have written permission to test.

## Common errors

- **"permission denied" with Docker.** Your user cannot access the Docker daemon. Add it to the `docker` group
  or run the command with the right permissions.
- **Many results with no real risk.** Review each finding: a record may point to a live service that simply
  responds differently.
- **A known subdomain is not reported.** The tool only checks the ones you pass. Add that subdomain to the input
  list.

## Alternatives

To discover subdomains before checking them, enumeration tools such as subfinder are the usual first step. For
broader reviews, many security teams also use checks built into general-purpose scanners.
