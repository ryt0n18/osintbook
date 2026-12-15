---
titulo: "Sucuri SiteCheck"
descripcion: "Free Sucuri scanner that checks a website from the outside for malware, blacklist listings and missing security headers."
actualizada: 2026-12-12
---

## What it is and what it's for

SiteCheck is a free scanner from Sucuri. You give it a URL and the service visits the site from the outside, the way a browser would, and looks for visible malicious code, presence on blacklists kept by search engines and security vendors, outdated software and missing security headers.

In an investigation it gives a first check of a site before you visit it or cite it, and it helps review sites that belong to your own organisation.

## Installation

There is no software and no account. Use it at `https://sitecheck.sucuri.net/`: enter the URL and press the scan button. You can also call it directly with the `scan` parameter, which is what the example does.

## Practical example

We scanned the reserved domain `example.com`:

```bash
curl -s "https://sitecheck.sucuri.net/?scan=example.com"
```

The response is JSON. This is an excerpt of real output from 12 December 2026, trimmed:

```json
{
  "SCAN": {
    "DOMAIN": ["example.com"],
    "IP": ["104.20.23.154"],
    "CDN": ["CloudFlare"]
  },
  "BLACKLIST": {
    "INFO": [
      ["Domain clean by Google Safe Browsing: example.com", "..."],
      ["Domain clean by URLHaus: example.com", "..."]
    ]
  },
  "RECOMMENDATIONS": [
    ["Security Header: X-Frame-Options", "..."]
  ]
}
```

The reading: each blacklist provider says whether the domain is clean, and `RECOMMENDATIONS` lists the security headers that are missing. A scanner that finds nothing does not mean the site is free of problems; it only means it saw none from the outside.

## Requirements and limitations

- Free, with no account.
- It is a remote scan: it reviews what is visible from outside. It does not analyse the server's files or database. Sucuri warns that remote scanners have limited access and that results are not guaranteed.
- For a full file-level review, Sucuri offers its paid platform.
- A clean result does not guarantee the site has no backdoors or injected content that only appears under certain conditions.

## Common errors

- **The result says the scanner had limited access** → it could not analyse everything. This is a limit of remote scanning, not a specific fault on the site.
- **Empty response or format error** → check that you wrote the domain without spaces or trailing slashes. For a full URL, include `https://`.
- **A blacklist listing is reported** → check the source that flags it before acting. If it is your own site, Sucuri publishes clean-up and delisting guides.

## Alternatives

URLVoid compares a domain against dozens of reputation lists, but does not review the page content. VirusTotal and urlscan.io analyse the page and keep screenshots, so they complement SiteCheck when it is not enough.
