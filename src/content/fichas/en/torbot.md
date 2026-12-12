---
titulo: "TorBot"
descripcion: "Dark web crawler: follows links across .onion sites, saves the page tree and pulls out contact details. Needs Tor."
actualizada: 2026-12-12
---

## What it is and what it is for

TorBot is a terminal program. You give it a starting address, it follows the links to the depth you set and keeps
a record of what it finds. It is built mainly for the **dark web**, the `.onion` addresses that you can only reach
through the Tor network.

In an investigation it helps you to:

- Check the **title, domain and status** of a set of `.onion` sites that appear in a report.
- See **what links to what**: the page tree that starts from an address, saved as JSON or drawn in the terminal.
- Pull out contact details that show up on the pages (emails, phone numbers) so you can decide if they deserve a closer look.

Dark web sites change or disappear quickly. The real value is a tidy, dated record of each check.

## Installation

It needs **Python 3.11** (the README asks for 3.11.5 or newer). From the folder where you cloned the repository,
create a virtual environment so the dependencies stay apart from the system:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m pip install -e .
```

To reach `.onion` addresses you need **Tor running**, with its SOCKS5 proxy on `127.0.0.1:9050` (the defaults).
Without Tor, add `--disable-socks5` to your commands.

## Worked example

Say an internal report cites a site and you want to know whether it still answers and which pages it links to.
Before you touch a dark web address, practise on an ordinary website. We use `example.com`, a domain reserved for
documentation:

```bash
python main.py -u https://example.com --disable-socks5 --info
```

Output from our test (TorBot 4.4.0, Linux, Python 3.11, no Tor), trimmed:

| Title | URL | Status | Phone Numbers | Emails | Category |
|---|---|---|---|---|---|
| Example Domain | https://example.com | 200 OK | [] | [] | Streaming Services |

Look at the **Category** column. The program assigns it automatically, and here it is wrong: `example.com` is not
a streaming service. Read that column as a hint, not as a fact.

Then the link tree:

```bash
python main.py -u https://example.com --disable-socks5 --depth 1 --visualize tree
```

In this test the output was only the starting page. With a `.onion` address the steps are the same, but drop
`--disable-socks5` and keep Tor running. Swap in the address you are investigating. This sheet does not include
any dark web address.

## Requirements and limits

- **Python 3.11**, per the README (3.11.5 or newer). On Python 3.14 the install fails, because the requirements
  file pins `pyinstaller==6.8.0`, which has no package for that version.
- **Tor**, for the dark web. Without Tor it only works on ordinary sites, with `--disable-socks5`.
- Each crawl visits **up to 100 distinct pages**, according to the README, and accepts at most 1 MiB per response.
- Categories and contact detection are automatic. They can be wrong, as the example showed.
- It has an optional AI analysis step (`torbot analyze`) that defaults to a local model through Ollama. **We did not
  test it** for this sheet.
- **High risk.** The dark web holds malicious sites and illegal material, and a crawler requests pages without you
  looking at each one. Run it from an isolated machine, such as a virtual machine.
- The emails and phone numbers it extracts are **personal data**. If you keep them, you are processing personal
  data and need a legitimate reason. Use it to understand a threat or an exposure in your own organisation.

## Common errors

- **`No module named 'torbot'` when running `main.py`** → the install did not finish in the active environment.
  Activate `.venv` and run `python -m pip install -e .` again.
- **`Could not find a version that satisfies the requirement pyinstaller==6.8.0`** → your Python version has no
  package for that dependency. Build the environment with Python 3.11.
- **Proxy errors when you query a `.onion` site** → Tor is not running, or the proxy is not on the port TorBot
  expects. Start Tor, or set the right host and port with `--host` and `--port`.
- **`externally-managed-environment` on install** → do not install with the system `pip`; use the virtual environment.

## Alternatives

TorBot is for **crawling** and keeping a record. If you want to **search** the dark web by keyword, look at Ahmia,
a search engine for `.onion` services. If you only need to know whether some addresses still respond, ONIOFF does
less and is simpler.
