---
titulo: "GreyNoise"
descripcion: "Tells you whether an IP is mass-scanning the internet or is a known legitimate service, so you can separate background noise from real attacks."
actualizada: 2026-12-12
---

## What it is and what it's for

GreyNoise watches traffic crossing the internet and classifies the IP addresses that **scan at scale**. Many of the
hits in a server log are not targeted attacks: they are bots that sweep every address looking for open services. GreyNoise
calls this **noise**.

For each IP, the API gives three things: whether it was seen scanning the internet in the last 90 days (`noise`),
whether it belongs to a known legitimate service such as search engines or third-party services (`riot`), and a
classification (`classification`, with values such as `malicious` or `benign`).

In an investigation it helps you decide whether an IP in your logs is a generic scanner or deserves more attention. It
also has a web visualiser and an official Python library with a command-line tool.

## Installation

The API can be queried without installing anything. If you want the official library and its command, install it with
`pip`:

```bash
pip install greynoise
```

The `greynoise` command then becomes available in the terminal. For a quick lookup, use `greynoise quick` followed by
the IP.

## Practical example

Your server log shows hits from `192.0.2.1`. That address belongs to the range reserved for documentation, so it only
illustrates the response format. Query the community API without a key:

```bash
curl -s https://api.greynoise.io/v3/community/192.0.2.1
```

Real output from the 12/12/2026 test:

```json
{
    "ip": "192.0.2.1",
    "noise": false,
    "riot": false,
    "message": "IP not observed scanning the internet."
}
```

The response came back with HTTP status 404. The content is what matters: this address has no scanning
observations. With a real IP that does scan, `noise` would be `true` and a classification would appear.

To do the same from the library, use a public IP (the command rejects reserved addresses such as the one in the
example):

```bash
greynoise quick 203.0.113.0
```

## Requirements and limitations

- The community API works without a key, but with a low query quota. The documentation mentions a limited number of
  searches per day or per week, shared with the visualiser for free accounts.
- An IP with `noise: false` and `riot: false` is not a safe IP: it only means there are no scanning observations.
- The observation window is 90 days. An IP that scanned a year ago may show as not observed today.
- Paid plans, the full API and bulk data need an account and a key.

## Common errors

- **HTTP 429 or a query-limit message** → you have used up the keyless quota. Wait for the next period or sign up to use
  a key.
- **`greynoise quick` answers "Non-Routable IP address"** → you are querying a reserved address. Use a public IP.
- **You see a 404 with "IP not observed scanning the internet"** → this is not a fault. It is the normal answer for an
  IP with no recorded scans.

## Alternatives

**Shodan** searches for what a machine has open on the internet, not whether it is scanning others. They complement each
other: one tells you what an IP exposes, the other whether that IP is probing everyone. **Censys** also covers exposed
infrastructure.
