---
titulo: "CyberChef"
descripcion: "The 'Swiss Army knife' for transforming data in your browser: decode Base64, hash, defang URLs, extract IPs… Free and open source."
actualizada: 2026-12-12
---

## What it is and what it's for

CyberChef is a web app for **transforming data** without writing code. It was built by GCHQ, the UK's signals
intelligence agency, and released as open source. It offers hundreds of **operations**:

- encoding and decoding (Base64, hex, URL…);
- hashing;
- compression and decompression;
- encryption and decryption with keys you already have;
- date conversion;
- extracting IPs, emails or URLs from text, and much more.

Operations are chained into a **recipe**: the output of one feeds the next. You can save a recipe, or share it as a
link.

In OSINT and threat analysis it helps you:

- Decode suspicious parameters in a phishing link.
- Pull every URL or IP out of a long text.
- **Defang** (disarm) dangerous addresses before pasting them into a report.
- Work out how a piece of data is encoded with the **Magic** operation.

All processing happens **in your browser**: your data isn't sent to any server.

## Installation

Nothing to install: open the [official website](https://gchq.github.io/CyberChef/) and start.

If you'll handle sensitive data or work offline, you have two options:

- Download the packaged version from the releases page (a `.zip` you open in your browser).
- Run it with Docker using the official image: the command is listed on this page. Then open
  `http://localhost:8080`.

## Practical example

Say you receive a suspicious link: `https://login.example.com/?u=YW5hQGV4YW1wbGUuY29t`. That `u` parameter looks
like Base64.

1. Paste `YW5hQGV4YW1wbGUuY29t` into **Input**.
2. Drag the **From Base64** operation into the recipe.

Result from our test (the build live on the official site on 12/12/2026):

```text
Input:  YW5hQGV4YW1wbGUuY29t
Output: ana@example.com
```

The link carried the victim's email address, a classic sign of targeted phishing. To quote the address in a report
without anyone opening it by mistake, swap the recipe for **Defang URL**:

```text
Input:  https://login.example.com/?u=YW5hQGV4YW1wbGUuY29t
Output: hxxps[://]login[.]example[.]com/?u=YW5hQGV4YW1wbGUuY29t
```

The page address changes with every recipe (`#recipe=…&input=…`), so you can bookmark or share it. Remember,
though, that **the link includes your input data**.

## Requirements and limitations

- A modern browser. Very large files can be slow or exhaust the tab's memory.
- It doesn't "crack" encryption: to decrypt something with AES and the like, you need the key.
- **Magic** suggests likely transformations, but it gets things wrong. Check the result.
- There are so many operations that they're hard to find at first: use the search box in the left-hand panel.

## Common errors

- **The output is full of odd characters** → the input wasn't in that encoding, or another operation is needed
  first. Try **Magic** to get a suggested recipe.
- **The operation errors out or the output is empty** → there are stray spaces or line breaks, or the text uses the URL-safe variant
  (with `-` and `_`). Change the alphabet in the operation's options.
- **Someone opens your shared link and sees different input** → the link's `input` parameter is Base64-encoded. Copy
  the link from the site itself rather than typing it.
- **The downloaded version won't open** → extract the whole `.zip` and open the `.html` file from the folder, not from
  the archive viewer.

## Alternatives

Nothing beats CyberChef for manipulating data without code. To analyse a whole suspicious URL or file, pair it with
urlscan.io (what a page does when opened) or VirusTotal (what antivirus engines say).
