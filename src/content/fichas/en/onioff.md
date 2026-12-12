---
titulo: "ONIOFF"
descripcion: "Checks a list of .onion addresses and reports which ones answer and their page titles. A small utility for reviewing dark web links. Needs Tor."
actualizada: 2026-12-12
---

## What it is and what it is for

ONIOFF is a Python command-line program that checks **`.onion` addresses** on the Tor network. You give it a list
of addresses, and it tells you which ones answer and what title each page has. It does not look for new links; it
only works with the ones you supply.

In an investigation it helps you to:

- Check whether dark web links taken from a report are still live.
- Separate the sites that respond from the ones that do not before you spend time reviewing them.
- Save the result to a file, so you have a record of what was up on a given date.

It does one thing, and that keeps it easy to follow: the main program is a single Python file.

## Installation

Clone the repository and install its dependencies with `pip3`:

```bash
git clone https://github.com/k4m4/onioff.git
cd onioff
pip3 install -r requirements.txt
```

To confirm it starts, run `python3 onioff.py -h`. For the checks to work, Tor must be configured and running.

## Worked example

Suppose an internal report lists three `.onion` addresses to review. You save them to a file, one per line, using
placeholders instead of real addresses:

```text
http://<address-1>.onion/
http://<address-2>.onion/
http://<address-3>.onion/
```

Replace the placeholders with the addresses from your report, then run:

```bash
python3 onioff.py -f addresses.txt -o report.txt -a
```

With `-a`, only the addresses that respond are logged to the report. This sheet **does not show a checking output**:
we did not run it with Tor active. What we did test was the installation and the program start:

```text
$ python3 onioff.py --version
ONIOFF v2.1
```

Version 2.1 is what the repository code prints. The latest tagged release is 2.0.

## Requirements and limits

- **Python 3** and **Tor configured and running**. Without Tor there is no way to reach `.onion` addresses.
- It only checks the addresses you give it. It does not crawl pages or follow links.
- **Unmaintained.** The last change in the repository dates from 2019. In our test it installed and started on
  Python 3.14, but we did not verify its functions with Tor.
- **High risk.** Checking that an address responds already means connecting to an unknown dark web service. Do it
  from an isolated machine, such as a virtual machine, and never from your personal computer.

## Common errors

- **`externally-managed-environment` on install** → the system Python does not let you install packages outside an
  environment. Create one first: `python3 -m venv .venv`, then `source .venv/bin/activate`, then `pip3 install -r requirements.txt`.
- **Every address shows as down** → check that Tor is running and correctly configured on your machine. The README
  warns about this explicitly.
- **`ModuleNotFoundError` when running** → the dependencies from `requirements.txt` are missing. Repeat the install
  inside the active environment.

## Alternatives

If you need to **crawl** dark web pages and follow their links, see the TorBot sheet. If you are looking for content
by keyword, Ahmia is a search engine for `.onion` services. ONIOFF only tells you whether an address responds.
