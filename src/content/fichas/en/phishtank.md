---
titulo: "PhishTank"
descripcion: "Community-driven register of phishing addresses, run by Cisco Talos. How to check a URL on its website and through its lookup API."
actualizada: 2026-12-12
---

## What it is and what it's for

PhishTank is a community-driven register of **phishing** addresses: pages that imitate a bank, a social network or a service to steal credentials. Anyone can submit a suspicious link, and the community can verify it. Cisco Talos runs it.

It helps you find out whether an address has already been reported as phishing, and it helps document pages that imitate a brand during an investigation.

Two things the service shows are worth keeping apart: a URL can be **in the database** (someone submitted it) and be **verified** (the community has confirmed it is phishing). A URL can be in the database without being verified.

## Installation

There is nothing to install. You can use it on the website (`https://www.phishtank.com`) or through its lookup API, which is what we show here with `curl`. The API key is optional, but without one the request limit is much lower. According to the documentation, the User-Agent should have the form `phishtank/<username>`. Registering is free and needed to verify submissions or report sites.

## Practical example

We checked `https://example.com/`, a reserved domain, through the API:

```bash
curl -s -A "phishtank/example_user" \
  --data-urlencode "url=https://example.com/" \
  "https://checkurl.phishtank.com/checkurl/"
```

Real output from 12 December 2026, without a key, trimmed:

```xml
<results>
  <url0>
    <url>https://example.com/</url>
    <in_database>true</in_database>
    <phish_id>7216639</phish_id>
    <verified>false</verified>
  </url0>
</results>
```

The reading: the domain is in the database because someone submitted it, but it is **not verified**. That does not confirm phishing. The `phish_detail_page` field links to the submission record, where you can see its history. Always cross-check the result with another source before concluding anything.

What you check is sent to the service. Do not put links containing tokens or personal data in the URL.

## Requirements and limitations

- Free. Checking needs no account; submitting or verifying does.
- The data comes from the community: a URL that does not appear is **not** proof that it is safe.
- The main website blocks automated requests. Use a browser for the website; the API still works with `curl`.
- The lists cover phishing, not other kinds of malware. For other risks, use an aggregator.

## Common errors

- **`You must supply a URL to use this function`** → the request has no `url` parameter, or it is empty. Use `--data-urlencode "url=..."`.
- **Error 509** → you have exceeded the request limit. Wait, or use an API key.
- **Response with `in_database` but no `verified`** → the URL is on the register but unverified. Treat it as a warning, not a confirmation.
- **No result for a malicious URL** → the database depends on submissions. If you suspect a link, analyse it with several tools.

## Alternatives

VirusTotal aggregates several lists and engines at once, so it is a good second opinion. URLVoid compares a domain against dozens of reputation lists. Neither replaces analysing the page itself.
