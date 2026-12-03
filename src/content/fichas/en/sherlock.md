---
titulo: Sherlock
descripcion: "Check a username across 400+ websites and social networks from the terminal. Free, open source and quick to install."
actualizada: 2026-12-03
---

## What it is and what it's for

Sherlock is a command-line tool that checks whether a **username** is taken on hundreds of websites: social
networks, forums, video platforms, code hosts and more. You give it a handle and it returns the sites where
an account with that name seems to exist, with a link to each profile.

It covers the first step of many investigations: finding where a handle shows up before you look at
profiles one by one. It also works the other way round, as a **self-audit**: spotting old accounts of yours
that still use the same username.

It is written in Python, maintained by the Sherlock Project community, and its list of sites is updated
regularly. No accounts or API keys are needed.

## Installation

The project recommends **pipx**, which installs the tool in its own Python environment without touching the
rest of your system. If you don't have pipx yet, get it from your system's package manager first. After
that it's a single command, the same on Linux, macOS and Windows.

With **Docker** nothing is installed on your machine: you pull the official image and run it with the
username at the end. Each search starts a container that is removed when it finishes.

Run `sherlock --version` to check it works. This page was tested with version 0.16.2 on Linux, installed
from PyPI.

## Practical example

We want to see where the made-up handle `osintbook_demo` appears, limited to a few sites to keep it quick:

```bash
sherlock osintbook_demo --site GitHub --site Reddit --site Wikipedia --print-all
```

Trimmed output:

```text
[*] Checking username osintbook_demo on:
[-] GitHub: Illegal Username Format For This Site!
[+] Reddit: https://www.reddit.com/user/osintbook_demo
[+] Wikipedia: https://en.wikipedia.org/wiki/Special:CentralAuth/osintbook_demo?uselang=qqx
[*] Search completed with 2 results
```

- `[+]` means the site answered as if the account existed. **It is not proof**: open each link and check the
  profile is real and active.
- `[-]` means nothing was found, or the handle isn't valid there (GitHub doesn't allow underscores).
- Without `--site`, Sherlock checks every site on its list, which takes a few minutes.
- Results are saved to `osintbook_demo.txt` by default. Add `--csv` or `--xlsx` for a spreadsheet.

## Requirements and limitations

- Needs Python 3 (or Docker) and an internet connection.
- It only checks **exact usernames**. A handle with one different letter is a separate search. Try variants
  with `{?}`: `osintbook{?}demo` tests `_`, `-` and `.`.
- An account with that name tells you nothing about **who** runs it. Two people can share a handle.
- Some sites block automated checks or change their layout, which causes false positives and false negatives
  until the project updates its list.
- The current version prints a sponsor message at the end. It isn't part of the results.

## Common errors

- **`sherlock: command not found` after installing with pipx** → run `pipx ensurepath` and open a new
  terminal.
- **Lots of `[+]` hits that turn out not to exist** → those are false positives. Check every link by hand, and
  if a site always misfires, leave it out by listing the others with `--site`.
- **The search hangs on some sites** → lower the wait time with `--timeout 10`.
- **Your distro's package throws errors** → the project warns that some third-party packages (Ubuntu 24.04,
  ParrotOS) are broken. Use pipx or Docker instead.

## Legal and responsible use

Looking up a handle on public websites is legal in most countries, but **piecing profiles together to
monitor, harass or expose someone is not**. In the EU, collecting data about an identifiable person falls
under the GDPR even when that data is public. Use it to audit your own accounts, for investigations with a
legitimate purpose, or with the person's consent. Read our [ethics guide](/en/ethics/) before you look into
anyone.

## Alternatives

Pick Sherlock if you want something simple, free and independent of third-party services. If you need far
more sites or profile details (name, photo, links), look at fuller tools such as Maigret. If you'd rather not
install anything, web-based username checkers do a similar job from the browser.
