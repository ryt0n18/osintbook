---
titulo: "Unfurl"
descripcion: "Breaks a URL into its parts and shows what it carries: dates, identifiers and search terms. Open source, written in Python, with a visual output."
actualizada: 2026-12-12
---

## What it is and what it's for

Unfurl takes a web address and expands it into a graph: it separates the domain, the path and every parameter, and
extracts whatever it can from each piece. If a parameter is a timestamp, it converts it to a date. If it is an identifier
from a social network or a search engine, it explains it. The output shows each step, so you can see where every fact
comes from.

It helps you to:

- Understand a long URL, such as one from an email or a social network.
- Recover dates and identifiers hidden in links you collected during an investigation.
- Learn how platforms build their web addresses.

## Installation

You need Python 3.11 or newer. With Python's package manager:

```bash
pip install dfir-unfurl[all]
```

Then run `unfurl` with the URL in single quotes (otherwise the shell splits it at the `&`):

```bash
unfurl 'https://www.google.com/search?q=osintbook_demo&page=2'
```

The package also includes a local web app, `unfurl_app`, which runs on `localhost:5000`. The author also offers an
online version at dfir.blog/unfurl.

## Practical example

You receive a search link with several parameters and want to know what it contains. We use a fictional term,
`osintbook_demo`. Real output from the test (version 20261124, on Linux):

```text
[1] https://www.google.com/search?q=osintbook_demo&page=2
 ├─(u)─[2] Scheme: https
 ├─(u)─[3] www.google.com
 |  ├─(u)─[6] Subdomain: www
 |  ├─(u)─[7] Domain Name: google.com
 |  |  ├─(u)─[12] Domain is on list of known Google domains
 |  |  └─(u)─[13] Domain is extremely popular (found in "Top 1000" lists)
 |  └─(u)─[8] TLD: com
 ├─(u)─[4] /search
 |  └─(u)─[9] 1: search
 └─(u)─[5] q=osintbook_demo&page=2
    ├─(u)─[10] q: osintbook_demo
    |  └─(G)─[14] Search Query: osintbook_demo
    └─(u)─[11] page: 2
```

The `Search Query` line shows the term searched, and `page: 2` means it is the second page of results. Unfurl parses the
address; it does not open the page.

## Requirements and limitations

- Python 3.11 or newer. The local version needs the package with its extras.
- It analyses what the URL contains, not the page behind it. Anything not in the link will not appear.
- It covers many platforms, but not all. Some parameters are shown without interpretation.
- The online version processes the URL on another server. For links containing personal data, use the local version.

## Common errors

- **`unfurl: command not found`** → the package is not in the environment you have active. Install it into the same
  Python you run it with.
- **The URL gets cut short** → the shell reads the `&` as a separator. Put the URL in single quotes.
- **Installation fails** → check with `python --version` that you have Python 3.11 or newer.

## Alternatives

CyberChef decodes and transforms data in general, and can also split a URL into parts, with less detail than Unfurl.
