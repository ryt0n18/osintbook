---
titulo: "urlDNA"
descripcion: "Analyzes a URL and its page: content, metadata and a snapshot, with its own query language and API access. Requires an account and an API key."
actualizada: 2026-12-12
---

## What it is and what it is for

urlDNA is a web service that analyzes an address and returns a report on the page behind it: its content, its
metadata and a capture taken at the moment of the scan. Security teams mostly use it to review suspicious links
without opening them in their own browser.

In an investigation it helps to:

- Check whether a link imitates a bank, a shop or a well-known brand, which is typical of phishing.
- Keep a record of how a page looked on a given date, in case it changes or disappears later.
- Find other scans that share features, using its own query language.

According to its official documentation, you can create a scan of a URL, search previous scans, read the results,
choose the device and browser the page is visited with, and run a quick check that answers "clean" or "malicious".
That quick check is in beta.

## Installation

The service requires an account and an **API key**. From Python, the official way to use it is the library
published by the project, installed with `pip`:

```bash
pip install urldna
```

Then create your account on urlDNA, copy the key it gives you and use it in your code without writing it into
files you share. We installed it on Linux with Python 3.14: version 0.0.21 installs and imports without errors.

## Practical example

Suppose you receive an email that claims to come from your bank, and the link points to `example.com`, a reserved
domain used here only as an example. You scan it with the library:

```python
from urldna import UrlDNA

client = UrlDNA("YOUR_API_KEY")
scan = client.create_scan("https://example.com")
print(scan.scan.id)
```

With the identifier it returns, you read the result from the website or with the library's function for reading
scans. To search later for other scans of the same domain, the documentation uses a query such as
`domain LIKE example.com`.

This example shows no output because it needs an API key.

## Requirements and limitations

- You need an account and an API key. The service sets its plans, limits and prices: check its website before
  you plan on a given volume.
- The "clean or malicious" check is in beta.
- The result describes the page as it was when it was scanned. A website may show different content depending on
  the device or the moment.
- A scan does not replace other sources: compare the result with other tools.

## Common errors

- **`externally-managed-environment` when running `pip`** → recent Linux distributions do not allow installing
  packages system-wide. Use a virtual environment: `python3 -m venv env`, then `env/bin/pip install urldna`.
- **The key is rejected** → check that you copied it in full and that it is still active in your account.
- **A search returns nothing** → review the query syntax and try the domain without `https://` in front.
- **Two scans of the same site differ** → this is normal if the page changes or serves content depending on the
  visitor. Compare the scan dates.

## Alternatives

urlscan.io and VirusTotal also analyze addresses, each with its own index and way of presenting results. For a
serious check, compare several. If you want to know who registered a domain, use Who.is instead of a page analyzer.
