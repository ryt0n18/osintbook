---
titulo: "Pulsedive"
descripcion: "Threat intelligence platform that scores IPs, domains and URLs using scan data. What you can see without an account and what the API requires."
actualizada: 2026-12-12
---

## What it is and what it's for

Pulsedive is a threat intelligence platform. You look up an **indicator** (an IP, a domain or a URL) and see its risk level, the threats it is related to, and the data the platform has collected through scans: DNS records, WHOIS, HTTP headers, certificates.

Each indicator accumulates dated properties. That lets you see how a domain has changed over time, which helps spot infrastructure reused in campaigns.

## Installation

There is no software to install. You use it from the website, with searches such as `https://pulsedive.com/indicator/?ioc=example.com`, or through the API. The documentation is at `docs.pulsedive.com`. The indicator endpoint is `/api/indicator.php`, and the API requires a key obtained through your account.

## Practical example

You want to know what Pulsedive knows about a domain that appears in an email, `example.com` in this case:

1. Open `https://pulsedive.com/indicator/?ioc=example.com`.
2. Check the risk level and the date of the last scan.
3. Review the properties grouped by scan type: DNS, WHOIS, certificates.
4. Compare with a second source, for example VirusTotal or URLVoid.

We do not show output: the indicator page loads its data with JavaScript and we could not read its contents without a session. We documented the API but did not run it with a key.

## Requirements and limitations

- Most actions need an account. The free account lets you submit indicators and add comments.
- The API and exports depend on the plan. According to the website, the paid plan for non-commercial use costs 29 dollars a month at the time of this entry, and bulk export is in the feed plan, which is aimed at commercial use.
- The data comes from scans and third parties. A risk level is a clue, not a verdict.

## Common errors

- **The indicator has no data** → it may never have been scanned. Try submitting it for analysis if your account allows it, or check other sources.
- **The page appears empty or warns about an unsupported browser** → the site needs JavaScript and an up-to-date browser.
- **The API returns an authentication error** → the key is wrong, or your plan does not include that endpoint.

## Alternatives

VirusTotal has more analysis engines and a well-documented API, so it is the natural alternative. For automated incident enrichment flows, Cortex and IntelOwl let you connect several sources at once.
