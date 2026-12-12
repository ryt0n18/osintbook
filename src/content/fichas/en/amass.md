---
titulo: "OWASP Amass"
descripcion: "Finds an organization's subdomains and networks by combining public sources (passive) and, if you are authorized, direct queries (active)."
actualizada: 2026-12-12
---

## What it is and what it is for

OWASP Amass is a command-line tool for mapping an organization's **attack surface**: its subdomains, the IP addresses and the networks (ASNs) it uses. It gathers data from dozens of sources, such as certificates, historical DNS databases and infrastructure search APIs, and cross-references them to show what belongs to the same owner.

It has two modes. **Passive** mode only queries third-party sources and never touches the target's servers. **Active** mode makes direct queries: DNS zone transfer attempts and certificate name grabs. The second mode does send traffic to the target, so use it only on domains you administer or have permission to test.

It is an OWASP project under the Apache 2.0 license.

## Installation

On Linux and macOS, with Homebrew:

```bash
brew tap owasp-amass/amass
brew install amass
```

With Docker, the official image:

```bash
docker pull caffix/amass
```

On Windows, the project publishes executables on its releases page. The project's installation guide also describes installing it with Go, but it uses the version 4 module path, while the currently published version is 5.1.3. Prefer the Homebrew commands or the binaries.

For this article's test we used the official 5.1.3 release binary for Linux, verifying its SHA-256 checksum against the one the project publishes.

## Practical example

We want to find subdomains of `example.com`, a domain reserved for documentation, using passive sources only. We keep the database in a folder of our own so it does not fill your home directory:

```bash
amass enum -passive -d example.com -dir ./amass-datos -nocolor -timeout 2
```

Result of our test (Amass 5.1.3, Linux, December 12, 2026): the program queried the 426 configured sources, ran until the 2-minute limit, and **returned no subdomain names**. The output only shows the session scope:

```
Session Scope
FQDN:
example.com
```

Comparing with a related tool is useful: Subfinder returned about 25,000 names under that same domain in its own test. The differences come from which sources each tool uses and how it filters, so an empty or very long result says nothing by itself: cross-check it.

To enable active mode, add `-active`. Do it only on domains you manage or have written authorization for.

## Requirements and limitations

- Many sources require API keys to return full results. Without them, coverage is smaller.
- The passive result is an estimate: a name may be stale, and a name that does not appear may still exist.
- Active mode touches the target and leaves traces in its logs; do not use it on third parties without permission.
- A full run can take a long time. The `-timeout` option limits the run in minutes.

## Common errors

- **No subdomains appear** → common for small domains or with few public sources. Try more sources, or compare with another tool before drawing conclusions.
- **The run stays at one percentage without moving** → sources are slow. Use `-timeout` to bound the time.
- **`amass: command not found` after installing with Homebrew** → check that Homebrew is in your `PATH` and open a new terminal.

## Alternatives

Subfinder is lighter and passive only; it is a useful second source to cross-check. To see the certificates issued for a domain, crt.sh is a direct complement. DNSDumpster shows a domain's DNS records in a visual way.
