---
titulo: "theHarvester"
descripcion: "Collects a domain's subdomains, emails, IPs and URLs from public sources such as certificates, search engines and DNS. Free command-line tool."
actualizada: 2026-12-12
---

## What it is and what it's for

theHarvester is a command-line program that **gathers public information about a domain or organisation**:
subdomains, email addresses, IPs, URLs, autonomous systems (ASNs) and more. It doesn't pull it from the target
itself but from dozens of **sources**: certificate logs (crt.sh, Certspotter), search engines, DNS datasets, code
repositories and threat-intelligence platforms.

It's a classic **reconnaissance** tool. It helps you:

- See which subdomains and email addresses of **your organisation** are visible to anyone.
- Prepare an authorised security assessment.
- Compare runs over time and spot new subdomains.

It separates three kinds of activity. **P0** only queries outside sources and never touches the target. **P1**
runs DNS queries about it, and **P2** connects to it directly. P1 and P2 only run when you ask for them; use them
only on domains you control or are allowed to assess.

Besides the command line, it ships **HarvestView**, a local web interface, and a REST API.

## Installation

It needs **Python 3.14** and [uv](https://docs.astral.sh/uv/), the Python project manager. Don't worry about the
Python version: `uv` downloads it for you if it's missing. The steps are:

1. Clone the repository.
2. Run `uv sync` to install the dependencies.
3. Launch the program with `uv run theHarvester`.

The exact commands are listed on this page.

Kali Linux packages it (`sudo apt install theharvester`), although the package can lag behind the repository.
Docker starts HarvestView rather than the command line, and you have to create an access key first, as the
commands show.

Tested on Linux with Python 3.14.4 and the main branch (the program reports 5.0.0; the latest published release is
4.11.1).

## Practical example

A passive (P0) search on `example.com` using two sources that need no key:

```bash
uv run theHarvester -d example.com -b crtsh,certspotter
```

Trimmed output from our test:

```text
[*] Activity: P0 passive collection
[*] Target: example.com
[*] Searching Certspotter.
[*] Searching Crtsh.
[*] No IPs found.
[*] No emails found.
[*] Hosts found: 1
---------------------
emudhra-lab.example.com
```

- `-d` is the domain and `-b` the sources, comma-separated.
- Instead of naming sources, you can ask for **result types**: `-b subdomains`, `-b emails`…
- `-f report` saves the results as JSONL, JSON and XML.
- A source returning zero results doesn't mean there's nothing to find: it may have failed or been overloaded.
  Always read each source's status.

## Requirements and limitations

- Python 3.14 and `uv`. Many sources work without a key, but others (Shodan, Hunter, GitHub…) need yours in
  `~/.theHarvester/api-keys.yaml`. The program creates that file, with no keys in it, the first time you run it.
- Free sources have limits and sometimes fail (crt.sh is often overloaded).
- Some sources are very noisy. Hackertarget, for example, gave us hundreds of IPs unrelated to `example.com`:
  review the results before drawing conclusions.
- It keeps a local run history in `~/.local/share/theHarvester/`.

## Common errors

- **`uv: command not found`** → install uv following its official documentation (or in a virtual environment with
  `pip install uv`).
- **`python3 theHarvester.py` doesn't exist** → older tutorials use that file, which is gone. The current command
  is `uv run theHarvester`.
- **A source shows as failed or rate-limited** → wait and retry, or add your API key to `api-keys.yaml`.
- **The Kali package lacks an option from the documentation** → the package is behind. Install from the repository.

## Alternatives

theHarvester is ideal for a quick, repeatable first snapshot from the terminal. For a broader analysis with a web
interface and hundreds of chained modules, SpiderFoot does similar work (though it's no longer maintained). To look
only at certificates, crt.sh is enough. For a program with relationship graphs, try Maltego.
