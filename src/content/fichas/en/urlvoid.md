---
titulo: "URLVoid"
descripcion: "Domain and URL reputation checker that queries dozens of blocklists and anti-malware services in a single lookup."
actualizada: 2026-12-12
---

## What it is and what it's for

URLVoid tells you whether a domain or URL appears on blocklists and reputation services. One report brings the checks together: how many lists flag it, the site's IP address, the domain's registration date and where the server is located.

It is a first filter: before opening a link you received or following a domain in an investigation, you see whether it is already flagged.

## Installation

There is nothing to install. Use it at `https://www.urlvoid.com/` by entering the domain in the form. To look up a domain directly, the URL has this form: `https://www.urlvoid.com/scan/example.com/`.

## Practical example

We looked up the reserved domain `example.com`. This is the report information as it appeared on 12 December 2026:

```text
Website Address:      example.com
Last Analysis:        23 hours ago | Rescan
Detections Counts:    0/36
IP Address:           104.20.23.154
Domain Registration:  1995-08-14
```

The reading: none of the 36 engines flags it. The `Last Analysis` line shows the result is almost a day old; if you need current data, press "Rescan". A `0/36` is not a security certificate: it means those lists did not have the domain at the time of analysis.

## Requirements and limitations

- Free for web use. We did not verify the exact limits of the free tier, which the main page does not detail.
- The API mentioned on the site belongs to APIVoid, a related company, and is paid.
- The data you submit is shared with security companies under their terms of use. Do not scan links that contain tokens or personal data.
- It measures one moment: a new or recently compromised domain may look clean on the lists.
- It does not analyse the page content in depth. Scanners such as SiteCheck do that.

## Common errors

- **The result is old** → the report keeps the last analysis. Press "Rescan" to run it again.
- **The domain is not found** → type only the domain, with no spaces, and without `https://` if the form rejects it.
- **Everything looks clean but the site is suspicious** → blocklists take time to catch new sites. Add another source and analyse the content itself.

## Alternatives

Sucuri SiteCheck reviews the visible page content and blacklist status, so it complements URLVoid. VirusTotal combines more engines and lets you see a domain's history.
