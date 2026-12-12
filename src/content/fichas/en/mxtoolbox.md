---
titulo: "MxToolbox"
descripcion: "Set of web-based DNS and email checks: MX, SPF, DKIM and DMARC records, blacklists and mail-server diagnostics for a domain."
actualizada: 2026-12-12
---

## What it is and what it's for

MxToolbox is a collection of **DNS and email checks** on the web. Its main tool, the *SuperTool*, puts into one search box what used to take several: you type a domain, an IP or a host name, and pick (or let it guess) what to check.

Queries it accepts include the `a`, `aaaa`, `cname`, `mx`, `txt`, `soa` and `ptr` records, a `whois` lookup, the mail policies `spf`, `dkim`, `dmarc`, `bimi` and `mta-sts`, a `blacklist` check (whether an IP or host appears on spam-reputation lists), `smtp` (mail-server test), plus `ping`, `trace`, `http` and `https`.

In an investigation and for defence it helps you to:

- See how a **domain's email** is set up: who receives it and what protections it has against spoofing.
- Check whether **your own IP or domain** is on blacklists.
- Understand why a legitimate email ends up in spam, or whether a domain similar to yours could be used to impersonate you.

## Installation

Nothing to install: use the website (https://mxtoolbox.com/). For programs there is a REST API, which needs an API key; according to its documentation a free account includes 68 starter DNS requests.

## Practical example

Scenario: you want to know whether the domain `example.com` can be spoofed in fake emails.

1. Open the SuperTool at https://mxtoolbox.com/SuperTool.aspx.
2. Type `mx:example.com` and press the button. It shows the MX records: the servers mail would be delivered to. Checked with `dig`, `example.com` publishes a null MX record (`0 .`), meaning it declares that it **receives no email**.
3. Type `spf:example.com`. Checked with `dig` it gives `v=spf1 -all`: no server is authorised to send email on its behalf.
4. Type `dmarc:example.com`. With `dig`, `_dmarc.example.com` publishes `v=DMARC1;p=reject;…`: it asks receivers to reject messages that fail the checks. With these three facts, a fake email using that domain should be rejected.
5. Repeat the same steps with **your own domain**. If SPF or DMARC is missing, or DMARC only has `p=none`, your domain is easier to spoof.
6. To check the status of your mail server's IP, use `blacklist:` followed by the IP.

The API also has a keyless test endpoint: `curl "https://mxtoolbox.com/api/v1/lookup/dns/example.com"`. It returned a JSON with the DNS server that answered (`elliott.ns.cloudflare.com`) and a list of passed tests and warnings. Among the warnings: the SOA serial number has an invalid format and its expire value is outside the recommended range.

## Requirements and limitations

- The website requires JavaScript.
- The API has a limited free quota and paid plans; the site also offers paid monitoring products.
- Being on a blacklist is not always your fault: each list has its own criteria and delisting process.
- It only shows public DNS and server data; it cannot see the contents of emails.

## Common errors

- **You change a DNS record and the lookup shows the old value** → some lookups use servers that keep temporary copies. Wait for the old value to expire (the TTL) and repeat.
- **`blacklist:` on a domain says "listed" but your mail gets through** → not every server checks every list. See which one lists you and the reason it gives.
- **An SPF with many `include:` entries fails at some receivers** → the standard limits SPF to 10 DNS lookups per check; simplify the record.
- **The API returns an authorization error** → the key is missing from the `Authorization` header.

## Alternatives

To see all the **certificates issued for a domain**, crt.sh. To find out whether an IP or domain is flagged as malicious by security engines, VirusTotal. For individual DNS records, `dig` in your terminal does the same without intermediaries.
