---
titulo: "GHunt"
descripcion: "Command-line tool that queries public data about a Google account from an email address. Use it to review what Google exposes about your own account."
actualizada: 2026-12-12
---

## What it is and what it's for

GHunt is a Python command-line tool that queries Google services and returns information about an account from its email address, its internal identifier (the *Gaia ID*) or a Drive file. What comes back depends on what the account makes **public**, such as its name, profile picture or openly shared content. Its modules are `email`, `gaia`, `drive`, `geolocate` and `spiderdal`.

The most valuable use for you is **defensive**: run your own address and see what anyone can see without your consent. If your full name, a photo or content you didn't know was public shows up, tighten your Google account's privacy settings before someone else looks.

The author calls it an "offensive" Google framework, which is why you should only use it on your own accounts or your organisation's.

## Installation

GHunt needs Python 3.10 or newer. It installs with `pipx`, which keeps it in an isolated environment (the commands are listed above, copied from its README).

To run it you must **sign in** with a Google account:

```bash
ghunt login
```

Pick one of the assisted methods and finish the step with the **GHunt Companion** browser extension, which the README links from the Firefox and Chrome stores. The extension hands your session cookies to GHunt.

Because those cookies are equivalent to having the account open, it's wise to use a secondary account created for this and not your main one.

## Practical example

Scenario: review what Google shows about your account. Tested with version 2.3.4 on Linux. `ghunt --help` lists the modules: `login`, `email`, `gaia`, `drive`, `geolocate` and `spiderdal`.

1. Install GHunt and sign in with `ghunt login` (see Installation).
2. Run the query on your address. Without a session, GHunt queries nothing:

```bash
ghunt email osintbook_demo@example.com
```

Without a session it returns `GHuntInvalidSession: Please generate a new session by doing => ghunt login`. Once signed in, the command on your account (and its JSON export) is:

```bash
ghunt email your_address@gmail.com --json my_data.json
```

3. Read the report and note which data appears **without** you having chosen to publish it.
4. Adjust your Google account's privacy settings and repeat until only what you want shows.

## Requirements and limitations

- It needs Python 3.10+, a Google account to sign in and, in practice, the browser extension.
- The GitHub releases are old (the latest tag is 2.2.0, from 2024), although the PyPI package reaches 2.3.4 and the repository saw activity in 2026. Google changes its services often, so a module may stop working.
- The licence is AGPL; GitHub doesn't detect it automatically, so read the repository's `LICENSE` file before reusing its code.
- It only sees what the account left public.
- Don't use it on other people's accounts. The author reserves it for personal investigations or ones with permission.

## Common errors

- **`GHuntInvalidSession: Please generate a new session by doing => ghunt login`** → you haven't signed in yet or the session expired. Run `ghunt login` again.
- **`pip install ghunt` fails on a very new Python (Pillow won't build)** → the package pins an old Pillow with no build for Python 3.14. Use Python 3.10-3.13 with `pipx`.
- **`ghunt: command not found`** → run `pipx ensurepath` and open a new terminal.

## Alternatives

If you only want to know which websites your address is registered on, Holehe is simpler and needs no sign-in. Epieos offers a similar Google check from the browser with nothing to install. GHunt is the better pick when you want the detail of a Google account and can handle the sign-in step.
