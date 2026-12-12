---
titulo: "urlscan.io"
descripcion: "Visits a website for you and records what it does: screenshot, requests, and the domains and IPs it contacts. Ideal for checking suspicious links."
actualizada: 2026-12-12
---

## What it is and what it's for

urlscan.io is a **sandbox for websites**: you give it an address, its browser visits the page the way a person
would, and it records everything that happens. The report includes a **screenshot**, every **request** the page
made, the domains and IPs it contacted, certificates, cookies and links.

In an investigation it helps you:

- See what's behind a **suspicious link** (a phishing page, say) without opening it on your own machine.
- Find out **where a site is hosted** and which other services it talks to.
- Search millions of earlier scans: who else has scanned a domain, which other sites use the same file or the same
  IP.
- Record **what a site looked like at a given moment**, as evidence.

It's run by a German company and offers a website, an API (the interface for programs) and an official
command-line tool.

## Installation

Nothing to install: go to [urlscan.io](https://urlscan.io), paste the address and pick the scan's **visibility**
before you submit. For more API headroom, create a free account and generate a key.

The `urlscan` command-line tool has executables for Linux, macOS and Windows on its releases page, and on macOS and
Linux you can also install it with Homebrew (the command is listed on this page). Then store your key with
`urlscan key set`.

## Practical example

Before scanning anything, check whether someone already has. Search works even without a key. We look for public
scans of `example.com`:

```bash
curl -s "https://urlscan.io/api/v1/search/?q=page.domain:example.com&size=3" \
  | jq '.total, .search_date_limit_days, (.results[] | {time: .task.time, visibility: .task.visibility, url: .page.url, ip: .page.ip, asn: .page.asnname})'
```

Trimmed output from our test (one result):

```text
2734
30
{
  "time": "2026-12-12T08:43:13.198Z",
  "visibility": "public",
  "url": "https://example.com/",
  "ip": "172.66.147.243",
  "asn": "CLOUDFLARENET - Cloudflare, Inc., US"
}
```

- `total` is how many scans match; `search_date_limit_days: 30` means that, without an account, the search only
  covered the last 30 days.
- `ip` and `asn` tell you where the page was served from: Cloudflare's network, here.
- Each result has an ID. Its full report lives at `https://urlscan.io/result/<id>/`, with the screenshot and the list
  of requests.
- Queries use `field:value` terms such as `page.domain:`, `page.ip:` or `hash:` (for a specific file).

## Requirements and limitations

- **Mind the visibility.** A **public** scan can be seen by anyone; an **unlisted** one only by you and paying
  customers; a **private** one only by you. If the URL contains personal data (a password-reset link, a token),
  don't scan it publicly.
- Actions have per-minute, per-hour and per-day quotas, which are lower without an account (30 searches a minute in
  our test).
- Some advanced searches (wildcards, regular expressions, filtering by verdict) are paid features.
- urlscan.io sees the site from **its** servers: a page that changes by country or device may show you something
  different.

## Common errors

- **The API returns `429`** → you've used up the quota for that action. Wait for the next minute, hour or day (resets
  at midnight UTC), or use your key.
- **The screenshot is blank or shows "access denied"** → the site blocks bots or the country urlscan.io scans from.
  Picking another scan country is a paid feature; otherwise, compare with the Wayback Machine.
- **macOS won't open `urlscan`** → Gatekeeper is blocking the executable. Run `xattr -c urlscan` or install it with
  Homebrew, as the official repository explains.
- **Search doesn't find an older scan** → without an account, search only covers the last 30 days.

## Alternatives

urlscan.io shines when you need to see **how a site behaves**: what it loads, where it connects and what it looks
like. For a quick verdict from many antivirus engines on a URL or file, VirusTotal complements it well. If you want
to see what a site looked like months or years ago, the Wayback Machine keeps historical copies.
