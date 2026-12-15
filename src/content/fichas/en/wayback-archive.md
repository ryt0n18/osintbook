---
titulo: "Wayback-Archive"
descripcion: "Downloads a whole website from its Wayback Machine copies, so you can keep a local version even after the site goes offline."
actualizada: 2026-12-15
---

## What it is and what it is for

Wayback-Archive is a command-line tool, written in Python, that rebuilds a website from the copies the Wayback
Machine has saved. It walks the archived pages, downloads their files (HTML, stylesheets, images) and writes
them to a folder you can open without a connection.

It is useful to keep a site that no longer exists or is changing, and to have a local copy to compare with.
If you only need one archived page, the Wayback Machine itself is faster. This tool is for a set of pages or a
whole site.

When a capture is an archived error or a Cloudflare challenge page, the tool replaces it with the nearest good
capture.

## Installation

You need Python 3.10 or later. The recommended way is `pipx`, which keeps the tool apart from other Python
programs:

```bash
pipx install wayback-archive
```

The project also documents installing with `pip` and from source in its
[official getting started guide](https://geiserx.github.io/Wayback-Archive/getting-started/). To update an
older install, run `pipx upgrade wayback-archive`. Versions 1.4.6 and earlier have a bug that let an archived
page make the tool fetch hosts directly, so use **1.5.0 or later**.

## Practical example

The project suggests a short test first. We use a reserved domain, `example.com`, only to show the options:

```bash
wayback-archive --help
```

The help lists every option: the file limit (`--max-files`), the output folder and the date range, among
others. With `--max-files` you cap how many files are downloaded, so a first test is quick. Without it, the
tool downloads the whole site. The
[configuration page](https://geiserx.github.io/Wayback-Archive/configuration/) explains each environment
variable and each line of the `.env` file.

## Requirements and limitations

- Python 3.10 or later, and an internet connection during the download.
- You only get what the Wayback Machine captured. Pages nobody visited, pages excluded by `robots.txt`, or
  pages behind a login may be missing.
- On a large site, a short run can miss a stylesheet that is only loaded through `@import`, because the crawl
  follows files in the order it finds them.
- The result is a copy of static files. Forms and anything that needs a server will not work.

## Common errors

- **"pipx: command not found".** Install pipx with your system's package manager, or with
  `python -m pip install --user pipx`, then restart the terminal.
- **An old version with known bugs.** Run `pipx upgrade wayback-archive`. If it was installed with Python 3.9,
  reinstall it with Python 3.10 or later.
- **The copy is incomplete.** Expected with a limited run. Remove `--max-files` to download everything, or
  check whether the Wayback Machine has captures of those pages.

## Alternatives

To view one archived page, use the Wayback Machine directly. If you need to save a single page as one file, a
full-page saver such as Monolith is simpler.
