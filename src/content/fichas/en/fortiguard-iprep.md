---
titulo: "FortiGuard Reputation Service"
descripcion: "Fortinet search tool that shows the category and reputation of an IP, domain or URL in its threat and web-filtering databases."
actualizada: 2026-12-12
---

## What it is and what it's for

FortiGuard Labs is Fortinet's threat intelligence lab. Its search lets you look up an IP, a domain or a URL and see the category it is catalogued under and, with the reputation filter, whether it is linked to threats such as botnets.

It is a good first look at an IP address before a deeper investigation, especially when you want to know whether it is already classified as malicious.

## Installation

There is no software and no account for the basic lookup. Use it at `https://www.fortiguard.com/search`. For IP reputation, the search accepts the `engine=7` parameter, which, in our check, filtered to "IP Reputation/Anti-Botnet". The older address `https://www.fortiguard.com/iprep` now redirects to the web-filtering search, so use the URL with the parameter.

## Practical example

We looked up the reserved IP `192.0.2.1` with the reputation filter:

```text
https://www.fortiguard.com/search?q=192.0.2.1&engine=7
```

Result of the check (12 December 2026):

```text
Search Results | FortiGuard Labs
IP Reputation/Anti-Botnet
Total: 0 results ( 11ms )
No results
```

For a real IP, the procedure is the same: replace `192.0.2.1` with the address you are investigating. If it appears in the results, the page shows the category or the associated entry. If it does not, the IP is not catalogued in that database.

## Requirements and limitations

- Free. The lookup we tested needed no account and showed no captcha.
- An empty result does not mean the IP is clean: only that it is not catalogued in that database.
- The web-filtering database is aimed mainly at businesses, schools and homes. Its categories do not always fit an investigation.
- Beyond its release notes, the site does not detail how often each entry is updated.

## Common errors

- **You open `/iprep` and the page is not the one you expected** → the address redirects to the web-filtering search. Use the URL with `engine=7`.
- **No results for an IP you know is malicious** → it may not be catalogued. Fortinet has a form for requesting a review of a URL or IP; use it only with evidence.
- **Mixing up category and reputation** → the category describes the type of content or service; reputation reflects signs of abuse. Check both.

## Alternatives

VirusTotal aggregates many engines and shows the history of a domain or file, so it is the most complete option for a second opinion. Pulsedive scores indicators with its own risk model and is useful for cross-checking.
