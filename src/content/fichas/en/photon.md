---
titulo: "Photon"
descripcion: "Website crawler for OSINT: it walks a site and collects its links, files, emails and JavaScript files. Free, command-line, no account needed."
actualizada: 2026-12-12
---

## What it is and what it's for

Photon is a command-line program that walks through a website link by link, the way a search engine would, and keeps what it finds: internal and external pages, addresses with parameters (`page.php?id=2`), files such as PDFs or images, email addresses and social media accounts. It also finds the JavaScript files and the paths (*endpoints*) written inside them.

In an investigation it is mostly useful to inventory what a website exposes to the public. If you run a site, it shows you what anyone can see: forgotten files, published emails or keys that ended up in the code. That is why the healthy use is on sites you manage or are authorised to review.

Photon does not search external databases on its own. It can, however, use as starting points the URLs that archive.org holds for that website (the `--wayback` option).

## Installation

You need Python 3 and Git. Clone the repository, enter the folder and install its dependencies from the `requirements.txt` file:

```bash
git clone https://github.com/s0md3v/Photon.git
cd Photon
pip install -r requirements.txt
```

To see every option, run `python3 photon.py -h`. On Windows the interpreter is usually called `python` instead of `python3`.

If your system does not let you install Python packages globally, create a virtual environment first with `python3 -m venv photon-venv` and activate it. There is also a Docker image: from the cloned folder, run `docker build -t photon .` and then `docker run -it --name photon photon:latest -u <URL>`.

## Practical example

Say you want to check which links and files the website of your project, `ejemplo.test`, publishes. You start from the first page, one level deep, with two threads, no delay, and save the result as JSON:

```bash
python3 photon.py -u https://ejemplo.test -l 1 -t 2 -d 0 --timeout 10 -e json -o revision --only-urls
```

For the test behind this page we used `example.com`, a domain reserved for documentation. Tested on Linux with Python 3.14 and the main branch of the repository (its start screen shows version 1.3.2). Summarised output:

```text
[~] Level 1: 1 URLs
[+] Internal: 1
[!] Total requests made: 2
[+] Results saved in revision directory
```

The `exported.json` file in that folder holds one list per category. In the test, the only internal URL found was the page itself (trimmed file):

```json
{
    "files": [],
    "intel": [],
    "internal": [
        "https://example.com"
    ],
    "keys": [],
    "scripts": []
}
```

With a real website, change `-l` to go deeper and review each category. The higher the level, the more pages you request from the server: raise `-d` to space the requests out and lower `-t` if the site starts to slow down.

## Requirements and limitations

- Python 3 and the dependencies in `requirements.txt` (among them the `requests` library).
- It only sees what any visitor without logging in can see. Content behind a login does not show up, unless you pass your own cookies with the `-c` option.
- Websites that build almost everything with JavaScript lose part of their content, because Photon reads the HTML it receives, not what the browser builds afterwards.
- It is a crawler: it makes many requests. Use it with controlled pacing and only on sites you manage or have permission to review.
- The last version published as a *release* dates from 2019 (1.3.0), but the repository still receives changes; the latest one is from December 2026.

## Common errors

- **`ModuleNotFoundError: No module named 'requests'`** → the dependencies are not installed for the Python you are using. Run `pip install -r requirements.txt` with that same interpreter.
- **`error: externally-managed-environment` when installing** → the system protects its Python installation. Use a virtual environment (`python3 -m venv`) and run `pip` from inside it.
- **`SyntaxWarning: "\/" is an invalid escape sequence`** at startup → a warning from the banner code on recent Python versions. It does not stop the program; we saw it in our test and the run completed normally.
- **Only the start page appears** → raise the level with `-l`, or check whether the site loads its links with JavaScript. If the site requires a session, try `-c`.
- **The site returns errors or blocks you** → lower the number of threads (`-t`) and add a delay between requests (`-d`).

## Alternatives

SpiderFoot automates queries to many external sources starting from a domain, an IP address or an email; it fits when your target is what is known *about* an organisation from outside. theHarvester gathers subdomains, emails and hosts from public sources. Photon is the choice when what you need is inside the website you are analysing: its links, its files and its published code.
