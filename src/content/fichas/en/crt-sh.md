---
titulo: "crt.sh"
descripcion: "Search every TLS certificate issued for a domain and discover its subdomains without touching its servers. Free, no sign-up."
actualizada: 2026-12-05
---

## What it is and what it's for

crt.sh is a search engine for **TLS certificates**, the ones that let a website run over `https`. For years now,
certificate authorities have had to publish every certificate they issue in public logs known as **Certificate
Transparency**. crt.sh collects those logs and lets you search them by domain, organisation or certificate
fingerprint.

In an investigation it helps you:

- **Discover an organisation's subdomains** (`dev.`, `vpn.`, `intranet.`…), many of which never show up in search
  engines.
- See **which authority** issued each certificate and the dates it's valid for.
- Spot **suspicious certificates** issued for your domain or for lookalike domains.

It's a **passive** lookup: you query public logs, not the domain's servers, so the owner sees no visit. It's run by
the certificate authority Sectigo, and the code behind its database is published as free software.

## Installation

Nothing to install and no account needed: type the domain into the search box at [crt.sh](https://crt.sh).

To use it from a terminal, add `&output=json` to the search URL and you'll get the results as JSON, a data format
that tools like `jq` process easily. No API key required.

## Practical example

We want the subdomains of `example.com`, a domain reserved for examples. `%` works as a wildcard:
`%.example.com` means "anything in front of `.example.com`" (in a URL it's written `%25`).

```bash
curl -s "https://crt.sh/?q=%25.example.com&output=json" | jq -r '.[].name_value' | sort -u
```

Trimmed output:

```text
*.example.com
dev.example.com
example.com
m.example.com
products.example.com
support.example.com
www.example.com
```

- Each line is a name found in some certificate. `*.example.com` is a wildcard certificate: it covers any
  subdomain, so it doesn't reveal specific names.
- Add `&exclude=expired` to keep only valid certificates: in this test it went from 85 to 10.
- On the website, each row links to the full certificate, with its issuer (`issuer_name`) and its `not_before` and
  `not_after` dates.

## Requirements and limitations

- It only sees names that have had a **public certificate**. A subdomain without `https`, or with an internal
  certificate, won't appear.
- Wildcard certificates hide the specific names behind them.
- A subdomain showing up doesn't mean it still exists: confirm it afterwards with a DNS lookup.
- The service is free and heavily loaded, so it's sometimes slow or returns errors. It isn't meant for bulk
  queries.
- Results can be noisy: test names or email addresses that someone put into a certificate.

## Common errors

- **`502 Bad Gateway` or the page won't load** → the service is overloaded. Wait a few minutes and try again.
- **`jq: parse error`** → crt.sh returned an error page instead of JSON. Run the `curl` without `jq` to see what came
  back.
- **No subdomains at all** → remember the wildcard: search `%.domain.com`, not just `domain.com`.
- **Searches on big domains take ages** → add `&exclude=expired` or search a specific subdomain.

## Alternatives

crt.sh is the most direct free way to query Certificate Transparency and covers most investigations. If you need a
stable API for lots of queries, commercial services index the same logs with clear limits. For a full subdomain
map, combine it with enumeration tools that merge several sources (DNS, search engines, web archives).
