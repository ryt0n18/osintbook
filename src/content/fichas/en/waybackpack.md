---
titulo: "Waybackpack"
descripcion: "Command-line program that lists and downloads, in one go, every copy the Wayback Machine holds of a URL. Handy for comparing how a page changed."
actualizada: 2026-12-12
---

## What it is and what it's for

Waybackpack is a command-line tool written in Python. Give it a URL and it **downloads every copy the Wayback
Machine holds of it**, each in its own folder named after the date. It can also just **list** the copies.

It's useful for:

- Having every version of a page on your machine, in order, so you can compare them with a diff program.
- Narrowing by dates (`--from-date`, `--to-date`) and keeping one copy a month (`--collapse`).
- Keeping evidence in case the online copy is lost or changes.

The project hasn't had updates since 2025 (the latest version is 0.6.4), but the tool still works.

## Installation

You need Python. Install it with `pip` (the command is listed on this page), preferably inside a virtual
environment. Check the version with `waybackpack --version` and see every option with `waybackpack --help`.

## Practical example

Scenario: you want to see how the `example.com` home page changed during 2025, one copy per month.

1. First look at what exists, without downloading anything:

   ```bash
   waybackpack example.com --list --from-date 2025 --to-date 2025
   ```

   It prints one Wayback Machine address per copy, with its timestamp (`20250101004557`…).

2. Download one per month, following redirects and asking for the file exactly as the archive stored it:

   ```bash
   waybackpack example.com -d copies --from-date 2025 --to-date 2025 \
     --collapse timestamp:6 --follow-redirects --raw --delay 1
   ```

3. One folder is created per copy, for example `copies/20250101004557/example.com/index.html`.
4. Compare two versions with `diff copies/20250101004557/example.com/index.html copies/20251201000848/example.com/index.html`.

That example produces 12 folders, from January to December 2025.

## Requirements and limitations

- It only downloads what the Wayback Machine has. If a page was never archived, there's nothing.
- It works per exact URL: `example.com` and `example.com/contact` are different.
- Be kind to the server: use `--delay` to space out requests. The program recommends putting the word `waybackpack`
  and a contact in `--user-agent`.
- Without `--raw`, the Wayback Machine rewrites the HTML (adds its toolbar and changes links).
- Each copy is data from whoever published the site: respect its terms of use.

## Common errors

- **Downloaded files are empty (0 bytes)** → the copy is a redirect (status 302) and you aren't following it. Add
  `--follow-redirects`.
- **`--uniques-only` fails** with an exception about `showDupeCount` → the Wayback Machine service doesn't honour
  that option. Remove it and filter with `--collapse` instead.
- **Many failed requests** → slow down with `--delay` and raise `--max-retries`.
- **Nothing happens with `--quiet`** → that's expected: it hides progress. Look in the destination folder.

## Alternatives

The Wayback Machine itself lets you browse copies without installing anything and is better for looking at one or
two. Use Waybackpack when you need **all** of them or a range. To watch a page going forward rather than backward,
Change Detection compares it at regular intervals.
