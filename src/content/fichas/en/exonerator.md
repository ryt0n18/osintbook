---
titulo: "ExoneraTor"
descripcion: "Tor Project service that tells you whether an IP address was a Tor relay on a given date. Useful for reading connection logs."
actualizada: 2026-12-12
---

## What it is and what it's for

ExoneraTor answers one specific question: was there a Tor **relay** at this IP address on this date? A relay is a node in the Tor network. The service keeps a history of the IP addresses that were part of the network and records whether that node allowed exits to the open Internet at the time.

Tor Metrics, the Tor Project's metrics area, runs it.

In an investigation it helps you read logs: if a server recorded a connection from an IP address, you can check whether that address was a Tor node on the day of the connection.

## Installation

There is nothing to install and no API key. Use it at `https://metrics.torproject.org/exonerator.html`, which asks for an IP address and a date.

## Practical example

A test server logged a connection from `192.0.2.1` on 1 December 2026. You want to know whether that IP was a Tor node on that day.

1. Open the lookup with the fields already filled in:

```text
https://metrics.torproject.org/exonerator.html?ip=192.0.2.1&timestamp=2026-12-01&lang=en
```

2. Read the result on the page. If a node appears for that IP and date, the address was part of the Tor network. If nothing appears, there is no record.

We do not show output: the answer is loaded into the page in the browser, and we could not read it with `curl`. We used a reserved IP, so the expected result is that there is no record.

## Requirements and limitations

- Free, with no account.
- It only answers about the past: the database stores records by day, not the current state of the network.
- A Tor node in a record suggests the connection probably came from a person using Tor, not from the node's operator. The service itself says so, and the Tor Project keeps no records of the traffic that passes through the network.
- Many people share the same IP through nodes or gateways. A positive result does not identify anyone on its own.

## Common errors

- **The node does not appear for an IP that did use Tor** → the service may store the exit IP and the registration IP separately. Check both if you know them.
- **The date is not accepted** → the field expects a date in `YYYY-MM-DD` format.
- **You treat the result as definitive proof** → it is supporting data. Before drawing conclusions about anyone, check it against other evidence.

## Alternatives

To see which services an IP exposes today, Shodan and Censys are the right approach, although they say nothing about Tor. For the current state of the Tor network, the project's public metrics are the natural complement.
