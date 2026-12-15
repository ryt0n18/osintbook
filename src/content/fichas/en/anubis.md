---
titulo: "Anubis"
descripcion: "Command-line tool that enumerates a domain's subdomains by combining several public and third-party sources. Currently in beta."
actualizada: 2026-12-15
---

## What it is and what it is for

Anubis is an open-source tool that enumerates the subdomains of a domain and gathers basic information about them. It
combines data from sources such as HackerTarget, x509 certificates, VirusTotal, Google, Shodan, Spyse and NetCraft.
The project describes itself as being in beta.

In an investigation it gives you an initial list of an organisation's services: mail, intranet or test subdomains that
were left public. It is a starting point. Each subdomain must be checked afterwards, and only on domains you manage or
are authorised to review.

## Installation

Anubis requires Python 3.10 or later. On Linux, the project asks you to install system dependencies first
(`python3-pip`, `python3-dev`, `libssl-dev` and `libffi-dev` on Debian and Ubuntu). Then:

```bash
pip3 install anubis-netsec
```

The official documentation, including installation from source, is at
[github.com/jonluca/Anubis](https://github.com/jonluca/Anubis).

## Practical example

To enumerate the subdomains of an example domain and save the result to a file:

```bash
anubis -t example.com -o subdominios.txt
```

`-t` sets the target and `-o` the output file. Review the list: some subdomains will belong to third parties or be
expired, and a result does not confirm that a subdomain responds.

## Requirements and limitations

- Python 3.10 or later, and pip.
- Nmap is optional, but it is needed for port scans and some certificate checks.
- Third-party sources have their own usage limits, and some require API keys.
- The project is in beta: it may change or fail without notice.
- Enumerating subdomains of a domain you do not manage, without authorisation, is not legitimate.

## Common errors

- **Dependencies are missing on Linux.** Install the system dependencies the documentation lists.
- **Very few results.** Some sources return nothing for small domains or domains without public certificates.
- **A subdomain appears but does not respond.** This is common. Check it with a DNS query before drawing conclusions.

## Alternatives

Subfinder is an open-source alternative that enumerates subdomains with passive sources. It is useful for comparing
results between two tools.
