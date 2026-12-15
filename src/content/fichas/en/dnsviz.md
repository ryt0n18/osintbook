---
titulo: "DNSViz"
descripcion: "Analyses and draws a domain's DNS and DNSSEC setup: its chain of trust, the name servers that serve it and any errors. Free on the web and in the terminal."
actualizada: 2026-12-12
---

## What it is and what it's for

DNSViz is a set of tools for analysing and visualising how a domain's DNS is set up and, above all, its **DNSSEC** signing. DNSSEC adds cryptographic signatures to DNS answers so that nobody can alter them on the way. When one signature in that chain fails, resolvers that validate DNSSEC may be unable to resolve the domain. DNSViz draws the chain of trust from the root zone down to the domain and marks the errors it finds.

In an investigation it helps you understand how an organisation's DNS is put together: which name servers it uses, whether it signs its zones and which records it exposes. It is also useful for checking your own domain before and after a change.

Keep in mind that the analysis is active. DNSViz asks the domain's name servers directly, and the administrator can see those queries in their logs. You don't need an account to use the website.

## Installation

**On the web**, open [dnsviz.net](https://dnsviz.net), type the domain and wait for the analysis. There is nothing to install.

**In the terminal** (Linux), with Python 3.9 or later:

```bash
pip3 install dnsviz
```

The project README recommends doing this in a virtual environment. It also installs `dnspython`, `cryptography` and `pygraphviz`, and the last one needs **Graphviz** on the system. Graphviz is required for `dnsviz print` and `dnsviz graph`. The README says it can also be installed on macOS with Homebrew or MacPorts. There is a Docker image as well, `dnsviz/dnsviz`, with the same tool.

## Practical example

We want to analyse the reserved domain `example.com`. First we collect the answers from its authoritative servers, then we evaluate them:

```bash
dnsviz probe -A example.com > example.com.json
dnsviz grok -r example.com.json example.com > example.com.analysis.json
```

- `dnsviz probe` runs the queries. The `-A` option asks for the analysis from the domain's authoritative servers instead of recursive resolvers.
- `dnsviz grok` reads that JSON and evaluates the signature chain and each server's configuration.

Both commands produce JSON. For a readable report, use `dnsviz print` (requires Graphviz) or the dnsviz.net website, which shows the same analysis as a diagram. No sample output is shown here; these are the steps.

## Requirements and limitations

- Python 3.9 or later for the command-line version. Graphviz to produce reports and graphs.
- It is a snapshot: it shows the state of the zone when you query it, not its history.
- It only evaluates what can be queried from outside. A zone with private servers won't be fully visible.
- The queries reach the domain's own servers, so it is not a passive lookup.
- It is free software under the GPLv2 licence. The latest published version is 0.11.2, from October 2026.

## Common errors

- **`pygraphviz is required, but not installed`** → Graphviz is missing from the system. Install it with your package manager, then run `pip3 install pygraphviz`.
- **`dnspython does not appear to be installed`** → install the dependency with `pip3 install dnspython`.
- **The `probe` JSON comes out empty** → run the query again with `-A`, as in the example, and check the error messages on screen.
- **`CryptographyDeprecationWarning` messages about DSA** → warnings from the cryptography library. They don't affect the analysis.

## Alternatives

No other tool in this site analyses DNSSEC. To widen a DNS investigation, dnsdumpster helps list records and dnstwist finds domains that look like yours. Neither of them evaluates signatures: DNSViz is the choice when you need to check whether the signing setup is correct.
