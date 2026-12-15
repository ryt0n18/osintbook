---
titulo: "DNSdumpster"
descripcion: "Free web service listing a domain's subdomains and DNS records with IPs, networks and a map. Handy to see an organisation's visible footprint."
actualizada: 2026-12-12
---

## What it is and what it's for

DNSdumpster is a website for **passive DNS reconnaissance**. You type a domain and it returns what is already known
about it without touching its servers: **subdomains** (`mail.example.com`, `vpn.example.com`…), mail records (MX),
name servers (NS), configuration text (TXT, where SPF and other checks live), the IPs each name points to, and the
network and country of each one. It belongs to HackerTarget, a security company.

It gives you a quick picture of an organisation's **visible footprint**, which is usually the first thing you need
in an audit or an infrastructure investigation. Run it on your own domains to see what you may be exposing by
accident: a forgotten test server, a subdomain for an internal tool…

It has a free web version and an API for programs.

## Installation

There is nothing to install. Go to [dnsdumpster.com](https://dnsdumpster.com), type the domain and press the start
button. For the API you need a free account, which is where your key comes from.

## Practical example

Case: you want to know which subdomains of your organisation (here, `example.com`) are visible from outside. The
web search runs in the browser and the API requires a key, so no output is shown here; these are the steps.

1. On the website, type the domain and press the start button. Review the list of names with their IPs.
2. To do it from the terminal, create your free account, copy the key and run the query (swap in a domain of
   your own):

```bash
curl -H "X-API-Key: YOUR_KEY" https://api.dnsdumpster.com/domain/example.com
```

3. It returns JSON with the records found, grouped by type (`a`, `cname`, `mx`, `ns`, `txt`). Each name carries its
IPs and, for each IP, the network it belongs to (ASN and range), the country and sometimes the *banner* of web
services (the software that answers and the page title). The website also draws a map of the names and how they
relate.

4. To go further, feed the IPs to a device search engine such as Shodan, and the subdomains to crt.sh to see the
certificates issued.

## Requirements and limitations

- Web search is free. The API needs an account and a key; the free account retrieves up to 50 records per domain
  and the paid one (Plus) up to 200, plus extra pages and the map in the response, according to its documentation.
- The API allows one request every two seconds; go faster and it answers with a 429 error.
- It isn't exhaustive: it depends on the sources the service uses. A subdomain that doesn't show up may still
  exist.
- The data comes from passive sources and may be out of date.
- A name appearing doesn't mean you may test anything against it. Stick to your own domains or lawful research.

## Common errors

- **`{"error":"API key is missing"}` (401)** → the `X-API-Key` header is missing. Create the free account and copy
  the key from the dashboard.
- **`{"error":"Rate limit exceeded"}` (429)** → you're going too fast. Wait at least two seconds between requests.
- **Few subdomains come back** → the free account stops at 50 records. Cross-check with other sources before
  treating the result as complete.

## Alternatives

For subdomains drawn from certificates, crt.sh is free and needs no account. SpiderFoot automates many sources at
once, DNSdumpster among them (it has a module for it), and Shodan shows what sits behind each IP. The sensible
approach is to combine at least two sources: none sees everything.
