---
titulo: "dnstwist"
descripcion: "Generates look-alike variants of a domain (typos, similar letters) and checks which are registered, to spot impersonation of your brand."
actualizada: 2026-12-12
---

## What it is and what it's for

dnstwist takes a domain name and builds its **variants**: swapped, missing or doubled letters, hyphens, characters
that look alike at a glance (a `1` for an `l`, `rn` for `m`), other top-level domains (`.com`, `.net`…) and more.
It then queries DNS to see which of them are **registered** and which IP they point to.

The classic defensive use is finding domains that imitate yours or your organisation's, which can be used for
*typosquatting* (profiting from typing mistakes) or *phishing* (emails and sites impersonating a brand). With its
advanced options it also compares each variant's web page with the original and tells you if the domain has mail
servers set up, which would let it intercept misdirected email.

It's a free, open-source command-line tool written in Python. Its author also runs a web version at
[dnstwist.it](https://dnstwist.it) so you can try it without installing anything.

## Installation

The most portable route is `pip`, Python's installer. Use the `[full]` variant: the bare one works, but it lacks the
optional pieces (complete DNS queries, page comparison, GeoIP). On macOS there is a Homebrew package, and there is
also an official Docker image. The exact commands are in the installation section of this page.

Debian, Ubuntu, Kali and Fedora ship it in their own repositories; the version may lag behind `pip`.

## Practical example

Case: you watch your organisation's domain (here `example.com`, reserved for examples). Real output with version
20250130 on Linux (Python 3.14). To avoid touching DNS, start by
asking only for the variants, with no lookups:

```bash
dnstwist --fuzzers hyphenation,omission --format list example.com
```

Output (trimmed to the first lines; these two algorithms produced 13 variants in total):

```text
e-xample.com
ex-ample.com
exa-mple.com
exam-ple.com
examp-le.com
exampl-e.com
eample.com
examle.com
```

Without `--fuzzers` it uses every algorithm, and `example.com` yields almost two thousand variants. To see which
ones actually exist, drop `--format list` and add `--registered`:

```bash
dnstwist --registered --format csv example.com
```

Each row shows the algorithm that produced the variant (`hyphenation`, `omission`, `homoglyph`…), the domain and
its DNS records. A registered variant **is not necessarily malicious**: many belong to unrelated third parties.
What matters is whether it points to an IP serving a site that imitates yours, or has a mail server.

Other handy options, per its documentation: `--dictionary` adds typical phishing words (`login`, `secure`), `--tld`
tries other top-level domains and `--format json` exports the results.

## Requirements and limitations

- It needs Python 3 (or Docker). The bare install lacks features; use `[full]`.
- It fires **thousands** of DNS queries. A home or office DNS server may struggle: the documentation suggests
  setting another one with `--nameservers`.
- It only sees what exists **at the moment you run it**. To watch a brand you have to repeat it regularly.
- A registered variant is a clue, not proof. Check the site, the registrant and the registration date by hand.
- The project is marked "unmaintained" here: the latest release is from January 2025 and the last repository
  change from April 2025. It still works; don't expect new features.

## Common errors

- **`WARNING: DNS features are limited due to lack of DNSPython library`** → you installed the bare version.
  Run `pip install "dnstwist[full]"` and full DNS queries will work.
- **`error: externally-managed-environment` when using `pip`** → recent Linux distributions don't let you install
  Python packages system-wide. Create a virtual environment (`python3 -m venv`) and run `pip` inside it.
- **It's very slow or shows many DNS failures** → too many queries for your resolver. Try `--nameservers` with a
  public server, or cut the work down with `--fuzzers` or `--registered`.
- **Too many variants, most of them useless** → restrict the algorithms with `--fuzzers` (for example
  `homoglyph,hyphenation`) instead of running all of them.

## Alternatives

To keep an eye on your own domain, dnstwist is a good start because it is transparent: you see which variants it
generates and why. If you want certificates issued to similar-looking names rather than variants, look at crt.sh,
which logs public TLS certificates. To judge whether one specific site is suspicious, urlscan.io and VirusTotal
analyse it without you visiting it. Commercial brand-protection services cover more and monitor continuously, for
a fee.
