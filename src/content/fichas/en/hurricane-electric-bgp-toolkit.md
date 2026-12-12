---
titulo: "Hurricane Electric BGP Toolkit"
descripcion: "Free website showing which network (AS) an IP or prefix belongs to, who announces it on the internet and which DNS names point to that address."
actualizada: 2026-12-12
---

## What it is and what it is for

The Hurricane Electric BGP Toolkit is a website that shows how the internet is **routed**: which autonomous system (AS, the identifier of a network or provider) an IP belongs to, which address blocks each network announces, and how networks relate to each other in the routes.

In an investigation it helps you find out **who administers an address**: the provider or organization that announces its block, the country it is registered in and the prefixes it controls. That information comes from public BGP announcements, the protocol networks use to tell each other how to reach each address.

It is a free service run by a connectivity company. No account is needed.

## Installation

There is nothing to install. Go to bgp.he.net and enter an IP, a prefix (for example `1.1.1.0/24`) or an AS number (for example `AS13335`). You can also query by URL, such as `https://bgp.he.net/ip/1.1.1.1`.

## Practical example

We want to know who announces the IP `1.1.1.1`, Cloudflare's public DNS resolver:

1. Open `https://bgp.he.net/ip/1.1.1.1`.
2. The header shows the DNS name tied to it (`one.one.one.one`) and the announcement: the IP is part of the prefix `1.1.1.0/24`, announced by AS13335, **Cloudflare, Inc.**
3. A notice says the address has more than 1,000 hosts associated with it. That hints it serves many sites at once, not a single machine.
4. The DNS tab lists the names that point back to that IP (PTR records).

The test shows an important point: the list of names in the DNS tab is huge and mixes domains with no relation to each other, many of them of doubtful reputation. Those names do not show that the organization controls them; they only show that someone configured that reverse record.

## Requirements and limitations

- Knowing who announces a prefix is a good starting point, but the actual holder of an address may appear in the WHOIS tab or in the regional registries (RIRs).
- Routing information reflects BGP's state at the time of the query; prefixes change.
- Reverse DNS (PTR) records are controlled by whoever administers the IP block, not by the owner of each domain. A reverse name can be false or outdated.
- It is a read-only tool: it does not scan or test the hosts it covers.

## Common errors

- **The WHOIS tab says the data is unavailable** → it is temporary; repeat the query later, or check the WHOIS of the regional registry.
- **An IP has no announcement of its own** → it sits inside a larger prefix. Look for the prefix that contains it.
- **The reverse name does not match the website's domain** → the PTR record is set by whoever administers the IP and may not match the web name. Check it with a forward DNS lookup.

## Alternatives

For the network and provider behind an IP, IP2Location's geolocation is also useful, though it gives an approximate location rather than the network that announces the address. To see which services are open on those addresses, Shodan is the complementary option.
