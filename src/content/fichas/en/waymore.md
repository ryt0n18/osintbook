---
titulo: "WayMore"
descripcion: "Command-line tool that gathers a domain's URLs from the Wayback Machine and other archive sources, with controlled request rates."
actualizada: 2026-12-15
---

## What it is and what it is for

WayMore is an open-source tool that searches for a domain's URLs across several sources: the Wayback Machine, Common
Crawl, AlienVault OTX, URLScan, VirusTotal and others. Its goal is to find more links than tools that query a single
source, and it can download the archived responses to search inside them.

In an investigation it helps reconstruct which pages existed on a site over time: old routes, documents no longer
linked, or parameters that appeared in the past. The results are a list of addresses, not proof that each one is
still online.

## Installation

WayMore is installed with pip:

```bash
pip install waymore
```

The official repository, with the pipx and source-code installation options, is at
[github.com/xnl-h4ck3r/waymore](https://github.com/xnl-h4ck3r/waymore).

## Practical example

To list only the URLs of an example domain:

```bash
waymore -i example.com -mode U
```

`-i` sets the domain and `-mode U` asks for URLs only. Results are saved to the output location the tool indicates;
check the addresses before using them, because many may no longer exist.

## Requirements and limitations

- Python 3.9 or later, and pip.
- Some sources need API keys, such as VirusTotal. Without them, those sources return no results.
- The archive APIs rate-limit requests. On large domains the search can take a long time.
- An archived link does not mean the page is still online or contains what you are looking for.
- Use the tool only on domains you manage or are investigating for a legitimate purpose.

## Common errors

- **Few results.** Check which sources are queried and whether API keys are missing.
- **Too many requests or dropped connections.** Reduce the requests per source with the rate-limit option the tool's
  help describes (`-lr`).
- **Many results with no value.** Narrow the input to a domain and path instead of the whole domain.

## Alternatives

To query the Wayback Machine directly, its own search is enough. Wayback-Archive is another command-line tool for
exploring the archive.
