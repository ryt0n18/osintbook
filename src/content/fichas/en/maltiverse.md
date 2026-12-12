---
titulo: "Maltiverse"
descripcion: "Threat intelligence platform: checks whether an IP, domain or URL appears in lists of malicious activity, with context and sources for each entry."
actualizada: 2026-12-12
---

## What it is and what it is for

Maltiverse is a **threat intelligence** platform. It gathers indicators of compromise (IoCs): IP addresses, domains, URLs and file hashes that have been seen tied to malicious activity such as botnets, phishing or malware distribution. For each indicator it shows its classification, when it was last seen and which source it came from.

In an investigation it helps you **put context** around an IP or domain that shows up in a log: whether any source links it to known activity, what kind of activity that is and since when it has been seen. It does not say by itself that something is malicious, so the sources need reading.

It is a commercial service with a limited free plan.

## Installation

There is nothing to install. Use it in the browser at maltiverse.com, with its IoC search. The API has its own documentation, and its free plan allows 25 requests per day, according to its plans page.

## Practical example

We have the IP `1.1.1.1` in a log and want to know whether it appears in malicious lists. We query the public IP endpoint of the API:

```bash
curl -s https://api.maltiverse.com/ip/1.1.1.1
```

Result of our test (December 12, 2026), with the most useful fields:

```
"as_number": "13335"
"country_code": "AU"
"classification": "whitelist"
"blacklist": [
  { "description": "Mirai", "source": "ThreatFox Abuse.ch", "first_seen": "2023-03-07 03:17:38" },
  { "description": "Phishing", "source": "OpenPhish", "first_seen": "2022-05-18 12:42:30" },
  ...
]
```

The correct reading: the IP belongs to a public DNS service and is classified as `whitelist` (a trusted list). Even so, some sources list it because of **domains** that resolved to that IP, dated 2022 and 2023. A blacklist entry points not to the IP itself but to something that passed through it at a given time. That is why you must look at the date and the source, not just whether it appears.

## Requirements and limitations

- The website shows more data to logged-in users. The free API plan is limited to 25 requests per day, according to its plans page.
- Data comes from the sources Maltiverse aggregates, each with its own dates; an old entry may not reflect the current situation.
- Being on a list does not prove malicious intent by a specific machine: a shared IP can serve many domains.
- Its API documentation is hosted on SwaggerHub, an external site.

## Common errors

- **An IP shows as malicious but belongs to a large provider** → this is what happens with shared IPs. Check which domains and dates sit behind it before drawing conclusions.
- **You cannot find a domain** → look up the IP it points to as well; some IoCs are recorded by address.

## Alternatives

VirusTotal also gathers detections and relationships for IPs, domains and files, with its own API. Shodan covers the exposure side (which services an IP has open) and complements Maltiverse: one tells you what has been seen as malicious, the other what answers today.
