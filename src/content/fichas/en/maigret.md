---
titulo: "Maigret"
descripcion: "Search a username across thousands of sites and pull the public data from each profile into a report. Free, open source, no API keys."
actualizada: 2026-12-05
---

## What it is and what it's for

Maigret checks a **username** across thousands of websites, like Sherlock, but goes a step further: when it
finds an account, it opens the profile and **extracts whatever public data is there** (name, photo, links to
other networks, IDs). It can then use that new data to launch follow-up searches.

Use it to:

- Map which services a handle appears on and **bundle everything into a report** (HTML, PDF, JSON, CSV or a
  graph).
- Discover **other handles** used by the same person through the links on their profiles.
- Audit your own digital footprint: what your open profiles say about you.

It's free software (MIT licence), maintained by the project community on GitHub, and its site database lists
more than 10,000 sites. No accounts or API keys are needed.

## Installation

You need **Python 3** and `pip`, Python's package installer. The same command works on Linux, macOS and
Windows. If you'd rather leave your Python setup alone, use the **Docker** image: the report is saved to the
folder you mount with `-v`.

On Windows there's also a no-Python option: the `maigret_standalone.exe` file on the repository's releases
page. Double-click it (it will ask for a username) or run it from a terminal.

The first run downloads the latest site database. Check it works with `maigret --version`. This page was
tested with version 0.6.7 on Linux, installed with `pip`.

## Practical example

We look up the made-up handle `osintbook_demo` on just four sites to keep it quick and see how it behaves:

```bash
maigret osintbook_demo --site GitHub --site Reddit --site Wikipedia --site DockerHub --print-not-found
```

Trimmed output:

```text
[*] Checking username osintbook_demo on:
[-] GitHub: Illegal Username Format For This Site!
[-] GitHubGist [GitHub]: Not found!
[!] Too many errors of type "Access denied" (40.0%).
[!] Too many errors of type "Rate limited" (20.0%). Try `-n 10` to lower parallelism...
[*] Short text report:
Search by username osintbook_demo returned 0 accounts.
```

- `[+]` is an account found; `[-]` means not found or an invalid format for that site.
- `Access denied` and `Rate limited` warnings mean some sites **blocked the check**, which isn't the same as "doesn't
  exist". Add `--print-errors` to see which ones.
- Without `--site` it checks the 500 most visited sites. `-a` checks all of them, and `--tags` filters by type or
  country (`--tags photo` or `--tags us`).
- Add `--html` or `--pdf` for a report, and `--web 5000` to open a browser interface at `http://127.0.0.1:5000`.

## Requirements and limitations

- Python 3 (or Docker) and an internet connection. PDF reports need an extra package: `pip install
  'maigret[pdf]'`.
- Many sites block automated checks or throttle them, so some results can't be verified.
- Like any username checker, it produces **false positives**: confirm every profile by hand.
- A handle doesn't identify a person: two people can share the same username.
- The AI analysis mode (`--ai`) is optional and needs a key for an OpenAI-compatible AI service.

## Common errors

- **Lots of "Rate limited"** → lower the number of parallel checks with `-n 10` or try again later.
- **Lots of "Access denied"** → those sites have anti-bot protection. Try the `--cloudflare-bypass` option described
  in the docs, or accept that those sites can't be checked.
- **A suspicious hit** → search that site for a name that can't exist (`maigret qzxvw93kfpl2 --site SiteName`). If it
  also shows as found, it's a false positive.
- **`maigret[pdf]` fails to install** → on Linux and macOS it needs system graphics libraries. Follow the install guide
  in the official docs, or use `--html` instead.

## Alternatives

Pick Maigret when you need wide coverage and profile data to keep pulling the thread. For a quick, lightweight
check of whether a handle exists, Sherlock is simpler and gives less noise. If you'd rather not install anything,
web-based username checkers do a basic check from the browser.
