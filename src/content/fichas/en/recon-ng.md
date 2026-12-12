---
titulo: "Recon-ng"
descripcion: "Python reconnaissance framework with a console interface and modules installed from a marketplace. Use it to map the public footprint of a domain."
actualizada: 2026-12-12
---

## What it is and what it's for

Recon-ng is a **reconnaissance framework** written in Python. You drive it from an interactive console, and the work is done by **modules**: each one queries a source (DNS, search engines, API services…) and stores what it finds in a local **database**, kept per *workspace*, one workspace per investigation.

The database has fixed tables (domains, hosts, contacts, IP addresses…). That lets you chain modules: one that returns hosts feeds another that resolves them to IP addresses.

Use it to:

- Build an inventory of the **subdomains and hosts** of your own domain or your organisation's.
- See which email addresses and services show up publicly tied to that domain.
- Keep everything in one place and export it later.

It's free software (GPL-3.0). The latest stable release is 5.1.2, and its repository received changes in October 2026.

## Installation

You need Python 3 and `git`. The official steps are to clone the repository, install the dependencies in `REQUIREMENTS` and run `./recon-ng`. Do it inside a Python virtual environment so you don't clutter the system:

```bash
git clone https://github.com/lanmaster53/recon-ng.git
cd recon-ng
pip install -r REQUIREMENTS
./recon-ng
```

The first time it starts, it **comes with no modules**: install them from the marketplace with `marketplace install`. Recon-ng keeps its data in `~/.recon-ng` (modules, API keys and workspaces).

Tested on Linux with Python 3.14.4 and Recon-ng 5.1.2.

## Practical example

Scenario: you want to know which hosts of `example.com` appear in a public source, without touching the domain's own server. We use a passive module that needs no API key. Inside the Recon-ng console:

```text
[recon-ng][default] > marketplace refresh
[recon-ng][default] > marketplace install recon/domains-hosts/hackertarget
[recon-ng][default] > workspaces create demo
[recon-ng][demo] > db insert domains example.com~
[recon-ng][demo] > modules load recon/domains-hosts/hackertarget
[recon-ng][demo][hackertarget] > run
[recon-ng][demo][hackertarget] > show hosts
```

Trimmed output from the test (12/12/2026):

```text
-----------
EXAMPLE.COM
-----------
[*] Host: example.com
[*] Ip_Address: 172.66.147.243
[*] Host: www.example.com
[*] Ip_Address: 104.20.23.154
[*] 2 total (2 new) hosts found.

| rowid | host            | ip_address     | module       |
| 1     | example.com     | 172.66.147.243 | hackertarget |
| 2     | www.example.com | 104.20.23.154  | hackertarget |
```

What each step does:

1. `marketplace refresh` downloads the module index, and `marketplace install` installs only the one you need.
2. `workspaces create demo` creates a separate workspace for this investigation.
3. `db insert domains example.com~` adds the starting domain to its table. The `~` separates the fields; the second one, notes, is left empty.
4. `modules load` picks the module, and `run` executes it against the domains in the table.
5. `show hosts` prints what was stored. This module queries the HackerTarget service, a third party, not the server of `example.com`.

## Requirements and limitations

- Python 3 and the dependencies in `REQUIREMENTS`. Some modules need their own packages too; the console tells you when you load them.
- Many modules need the **API key** of the service they query. Store keys with `keys add`.
- Without a connection to its marketplace you can't install modules.
- It's a console tool: it doesn't draw relationship graphs.
- Results depend on each module's source. Cross-check anything important with another source.

## Common errors

- **`No modules enabled/installed.`** at startup → normal the first time. Run `marketplace refresh`, then `marketplace install` for the module you want.
- **`Source contains no input.`** when running a module → its input table is empty. Add the domain with `db insert domains`, or set the module's `SOURCE` option.
- **`Columns and values length mismatch.`** with `db insert` → fields are missing. Give all values separated by `~`, ending with `~`.
- **A module returns nothing** → it may be missing its API key. Check with `keys list` and add it with `keys add`.
- **`error: externally-managed-environment`** when installing dependencies → your system blocks global installs. Create a virtual environment with `python3 -m venv`.

## Alternatives

Recon-ng fits when you want a reproducible console workflow with its own database. If you prefer launching sources in batches from a web interface, SpiderFoot is another option. If you want relationship graphs between entities, Maltego is the visual choice.
