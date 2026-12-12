---
titulo: "IPVoid"
descripcion: "Checks whether an IP or domain appears on blacklists and shows its risk score, geolocation and network provider."
actualizada: 2026-12-12
---

## What it is and what it's for

IPVoid is a website for quick checks on the **reputation of IP addresses and domains**. You enter an IP or a domain and
the tool checks it against dozens of blacklists (DNSBL) and reputation services at the same time.

Besides each list's verdict, it shows network data that gives context: country, internet provider and autonomous system
(AS), plus a risk score. It also flags whether the IP looks like a proxy, a VPN, a Tor exit node or a data centre.

In an investigation it works as a first check: if an email, a link or a server log brings an unknown IP, IPVoid quickly
tells you whether others have flagged it and what kind of network it belongs to.

## Installation

There is nothing to install. Go to [ipvoid.com](https://www.ipvoid.com), open the **IP Blacklist Check** tool, type the
IP or domain and run the check.

The site offers other free network tools (DNS lookup, domain age, expanding shortened URLs). The API for automating
lookups is a separate product from the same company (APIVoid).

## Practical example

A suspicious email contains a link pointing to `203.0.113.10`, a documentation IP. You want to know whether that address
is on blacklists before doing anything else:

1. Open the **IP Blacklist Check** tool.
2. Type `203.0.113.10` in the IP field and run the check.
3. Review how many lists flag it and with what verdict.
4. Look at the risk score and the provider or autonomous system. An IP from a large hosting provider can be flagged
   only because it shares a network with other customers.
5. If you need more context, repeat the lookup with the domain from the link.

No output is shown here: the website blocks automated queries, so these are the steps.

## Requirements and limitations

- It is free. The website shows no sign-in for the basic lookups.
- IPVoid does not control the blacklists. If an IP is flagged, each list has its own delisting procedure, and the
  report links to it.
- A flagged IP is not automatically malicious. It may be a shared service, a legitimate proxy, or a network that was
  compromised and has since been cleaned up.
- The API is a separate service, with a 30-day free trial according to the website. It is not part of the web tool.

## Common errors

- **The IP comes back clean but the suspicion remains** → blacklists take time to reflect changes. Repeat the lookup
  later and cross-check with another source such as VirusTotal or Shodan.
- **A large provider's IP shows as risky** → the risk may come from other customers on that network. Look at the
  provider and do not conclude from the score alone.
- **You cannot find how to leave a list** → click the list's name in the result; it links to that list's removal form.

## Alternatives

**VirusTotal** checks IPs, domains and files against dozens of engines and also shows analysis history. **Shodan**
complements the check because it shows which services that IP has open.
